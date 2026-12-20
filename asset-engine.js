(function () {
  const cfg=()=>window.ECONOMY_CONFIG.development;
  const housing=()=>cfg().housing;
  const now=s=>s.economy?.calendar.monthsElapsed??0;
  const wen=n=>window.MoneyUtils.clampWen(n);
  const template=a=>Object.values(window.ECONOMY_CONFIG.assets).find(t=>t.id===a.templateId)||Object.values(window.ECONOMY_CONFIG.assets).find(t=>t.type===a.type);
  const owned=a=>!a.flags?.some(f=>['leased','partnership'].includes(f));
  function houseInfo(s){
    const residence=s.residence??{typeId:'bare',level:1};
    const typeId=housing().types[residence.typeId]?residence.typeId:'bare';
    const type=housing().types[typeId];
    const level=Math.min(type.maxLevel,Math.max(1,residence.level??1));
    const occupants=Object.keys(s.householdMembers??{}).length;
    const crowded=occupants>type.capacity;
    return {typeId,level,name:type.name,capacity:type.capacity,occupants,crowded,
      facility:type.facilities[level-1],facilities:[...new Set([...(residence.facilities??[]),...type.facilities.slice(0,level)])],
      lifeRelief:crowded?0:type.lifeRelief+(level-1)*type.reliefPerLevel,
      potentialRelief:type.lifeRelief+(level-1)*type.reliefPerLevel,
      maintenance:type.maintenance};
  }
  function quoteKey(q){return `${q.fromTypeId}:${q.fromLevel}->${q.targetTypeId}:${q.targetLevel}:${q.cost}`;}
  function migrateResidence(s){
    s.residence??={level:1};s.constructionProjects??={};s.constructionSequence??=0;
    if(s.residence.housingVersion===2)return;
    const former=Math.min(5,Math.max(1,s.residence.level??1));
    const mapped=housing().legacyLevels[former];
    s.residence={...s.residence,typeId:mapped.typeId,level:mapped.level,housingVersion:2,legacyLevel:former,facilities:s.residence.facilities??[]};
    for(const project of Object.values(s.constructionProjects)){
      if(project.assetId!=='home'||project.targetTypeId)continue;
      const target=housing().legacyLevels[Math.min(5,Math.max(1,project.targetLevel??former))];
      project.legacyTargetLevel=project.targetLevel;
      project.targetTypeId=target.typeId;project.targetLevel=target.level;
      project.kind='legacyExpansion';
      // Keep the original paid amount and real-world completion time unchanged.
    }
  }
  function normalizeAsset(a,s){
    a.id??=a.instanceId;a.instanceId??=a.id;a.flags??=[];a.history??=[];
    a.ownership??=a.flags.includes('leased')?'lease':a.flags.includes('partnership')?'partnership':'owned';
    a.operatingMonths??=0;a.operatingIncomeWen??=0;a.operatingCostWen??=0;a.trackingSinceMonth??=now(s);
    a.growthLevel??=Math.min(cfg().levels.length,Math.max(1,a.level??1));
    a.growthBaseIncome??=Math.round((a.baseIncome??0)*(1+Math.max(0,(a.level??1)-1)*0.08)/cfg().levels[a.growthLevel-1].income);
    if(a.type==='field'&&a.growthLevel!==1){
      // 旧田地已有产能保留为收益基数；不再展示或继续积累逐块等级。
      const currentIncome=Math.round(a.growthBaseIncome*cfg().levels[a.growthLevel-1].income);
      a.growthBaseIncome=Math.round(currentIncome/cfg().levels[0].income);
      a.growthLevel=1;a.level=1;
    }
    // Older maintenance amounts were configuration-derived; only a known hired helper is an extra cost.
    a.additionalMaintenance??=a.flags.includes('has-helper')?180:0;
    a.acquisitionCost=wen(a.acquisitionCost??a.purchasePrice??0);a.totalInvestedWen??=a.acquisitionCost;
    a.costVerified??=a.history.some(h=>Number.isSafeInteger(h.costWen)&&h.costWen>0);
    a.quantity=a.type==='field'?Math.max(1,Math.floor(Number(a.quantity)||1)):1;return a;
  }
  function migrate(s){
    if(!s.economy||!s.assets)return s;
    s.economy.assetSequence??=0;s.economy.purchaseClaims??=[];s.economy.wealthClaims??=[];s.economy.contracts??=[];s.economy.notices??=[];
    if(!s.economy.independentAssets){
      for(const [id,a] of Object.entries(s.assets)){
        const count=Math.max(1,Math.round(a.quantity??1));
        if(a.type!=='house'&&count>1){
          const unitCost=wen(a.acquisitionCost??a.purchasePrice??0);
          for(let i=0;i<count;i++){
            const key=i===0?id:`${id}-legacy-${i+1}`;
            s.assets[key]={...a,id:key,instanceId:key,quantity:1,name:a.type==='field'?'家田':a.name,baseIncome:a.type==='field'?Math.round((a.baseIncome??0)/count):a.baseIncome,maintenance:a.type==='field'?Math.round((a.maintenance??0)/count):a.maintenance,acquisitionCost:unitCost,history:[...(a.history??[])]};
          }
        }
      }
      s.economy.independentAssets=true;
    }
    Object.values(s.assets).forEach(a=>normalizeAsset(a,s));
    migrateResidence(s);
    s.homeReputationWaivers??=[];
    if(s.economy.balanceVersion!==2){
      const hero=s.householdMembers?.protagonist;
      if(hero&&s.careerId)hero.baseMonthlyIncome=Math.max(hero.baseMonthlyIncome??500,window.ECONOMY_CONFIG.development.careerIncome[s.careerId]??500);
      for(const offer of s.economy.market?.offers??[])offer.stock??=cfg().marketStock[offer.purchaseType]??1;
      if((s.spouseId||s.childIds?.length)&&s.residence.typeId==='bare'&&!s.flags?.['home-space-seen']){s.flags??={};s.flags['home-space-opportunity']=true;}
    }
    s.economy.balanceVersion=2;
    applyFees(s);syncLand(s);return s;
  }
  function applyFees(s){
    const c=window.ECONOMY_CONFIG,e=window.ESTABLISHMENT_CONFIG;
    for(const m of Object.values(s.householdMembers??{})){
      let fee=c.monthly.adultExpense;
      if(m.role==='child'){
        m.ageMonths=Math.max(0,now(s)-(m.birthMonth??now(s)));m.age=Math.floor(m.ageMonths/12);m.isMinor=m.age<18;
        fee=m.isMinor?e.childExpense[m.age<3?'infant':m.age<7?'earlyChildhood':m.age<15?'childhood':'youth']:c.monthly.adultExpense;
        if(!m.isMinor&&!m.occupationIncomeWen)m.laborCapable=false;
      } else if(m.role==='spouse'||m.roleType==='partner')fee=e.spouseExpense;
      else if(m.roleType==='elder')fee=c.monthly.elderExpense;
      m.baseMonthlyExpense=fee;m.monthlyExpense=fee;
    }
    for(const a of Object.values(s.assets??{})){
      const t=template(a);if(t)a.maintenance=t.maintenance*(a.type==='field'?Math.max(1,a.quantity??1):1)+(a.additionalMaintenance??0);
      if(a.type==='house'){
        const info=houseInfo(s);a.baseIncome=0;a.maintenance=info.maintenance;
        a.name=s.flags?.['ancestral-home-redeemed']?`赎回的祖宅 · ${info.name}`:info.name;
        a.residenceLevel=info.level;
      }
    }
  }
  function syncLand(s){s.land=Object.values(s.assets??{}).filter(a=>a.type==='field'&&(a.ownership??'owned')==='owned').reduce((total,a)=>total+Math.max(1,a.quantity??1),0);}
  function count(s,type){return Object.values(s.assets).filter(a=>a.type===type&&owned(a)).length;}
  function quote(s,templateId,baseCost,partnership=false,lease=false){
    const t=window.ECONOMY_CONFIG.assets[templateId];if(!t)return null;
    const n=count(s,t.type),table=cfg().purchaseMultipliers;
    const limit=cfg().holdingLimits[t.type];if(!partnership&&!lease&&Number.isFinite(limit)&&n>=limit)return null;
    const multiplier=partnership||lease?1:(table[n]??table.at(-1)+(n-table.length+1)*cfg().extraAssetIncrement);
    return {cost:wen((baseCost??t.purchasePrice)*multiplier),count:n,multiplier,template:t};
  }
  function ledger(s,label,amount,type='asset'){
    window.EconomyEngine.recordLedger(s,{type,year:s.demoYear,month:s.economy.calendar.month,absoluteMonth:now(s),label,lines:[{label,amount}],income:Math.max(0,amount),expense:Math.max(0,-amount),net:amount});
  }
  function purchase(s,templateId,baseCost,partnership=false,lease=false,expectedCost=null){
    migrate(s);const q=quote(s,templateId,baseCost,partnership,lease);
    if(!q||!Number.isFinite(q.cost)||q.cost<=0)return {ok:false,message:'购置资料不可用。'};
    if(expectedCost!==null&&expectedCost!==q.cost)return {ok:false,message:'持有数量改变，请查看更新后的报价。'};
    if(s.moneyWen<q.cost)return {ok:false,message:'现银不足。'};
    let id;do{id=`${q.template.id}-${now(s)}-${++s.economy.assetSequence}`;}while(s.assets[id]);
    const a=window.EconomyEngine.createAsset(q.template,id,{acquisitionCost:q.cost,acquiredMonth:now(s)});
    if(partnership)a.flags.push('partnership');if(lease){a.flags.push('leased');a.sellable=false;}
    a.ownership=lease?'lease':partnership?'partnership':'owned';
    a.costVerified=true;
    a.baseIncome=Math.round(a.baseIncome*(lease?0.62:partnership?0.5:1));
    normalizeAsset(a,s);a.history.push({month:now(s),label:lease?'取得租赁经营权':partnership?'购入合伙权益':'购入自有资产',costWen:q.cost});
    s.moneyWen=wen(s.moneyWen-q.cost);s.assets[id]=a;s.expandedAssets??={};s.expandedAssets[id]=true;
    window.EconomyEngine.syncMoney(s);syncLand(s);ledger(s,`购置${a.name}`, -q.cost,'purchase');
    return {ok:true,message:`${a.name}已购入，支付${window.MoneyUtils.formatWen(q.cost)}。`,asset:a};
  }
  function operating(a){return !a.isRepairing&&!['损坏','停业','空置','关闭'].includes(a.status);}
  function incomeBase(a){return Math.round((a.growthBaseIncome??a.baseIncome??0)*cfg().levels[(a.growthLevel??1)-1].income);}
  function stage(a){return cfg().stageNames[a.type]?.[(a.growthLevel??1)-1]??'持续经营';}
  function preview(a){const income=incomeBase(a);return `${a.type==='field'?'田地经营':stage(a)} · 预计${a.incomeCycle==='quarterly'?'季度':'月'}收益 ${window.MoneyUtils.formatWen(income)} · 月维护 ${window.MoneyUtils.formatWen(a.maintenance??0)}`;}
  function trackMonth(s,settlement){
    for(const a of Object.values(s.assets)){
      normalizeAsset(a,s);
      a.operatingIncomeWen+=settlement.lines.filter(l=>l.key===`asset-income:${a.id}`).reduce((v,l)=>v+Math.max(0,l.amount),0);
      a.operatingCostWen+=settlement.lines.filter(l=>l.key===`asset-cost:${a.id}`).reduce((v,l)=>v+Math.max(0,-l.amount),0);
      if(a.type==='field'||!cfg().stageNames[a.type]||!operating(a)||now(s)<(a.incomePausedUntil??0))continue;
      const stat=a.type==='field'?'farming':a.type==='rental'?'charm':'commerce';
      const manager=s.householdMembers?.[a.managerCharacterId];
      a.operatingMonths+=1+Math.min(cfg().abilityGrowthCap,(s[stat]??0)/200)+(manager&&manager.id!=='protagonist'?cfg().managerGrowthBonus:0);
      const next=cfg().levels[a.growthLevel];
      if(next&&a.operatingMonths>=next.months){
        const before=incomeBase(a);a.growthLevel++;a.level=a.growthLevel;
        a.history.push({month:now(s),label:`经营改善：${stage(a)}`});
        s.economy.notices.push(`${a.name}：${stage(a)}，预计收益由${window.MoneyUtils.formatWen(before)}增至${window.MoneyUtils.formatWen(incomeBase(a))}。`);
      }
    }
  }
  function saleQuote(a,s){return Math.min(Math.floor(a.acquisitionCost*0.9),Math.round(a.acquisitionCost*(0.55+Math.min(0.12,(s.commerce??0)*0.002)+Math.min(0.12,((a.growthLevel??1)-1)*0.04))*(a.status==='良好'?1:a.status==='尚可'?0.9:0.7)));}
  function sell(s,id){const a=s.assets[id];if(!a||a.type==='house'||a.sellable===false)return {ok:false,message:'这份家业不能出售。'};const value=saleQuote(a,s);s.moneyWen=wen(s.moneyWen+value);delete s.assets[id];delete s.expandedAssets?.[id];syncLand(s);window.EconomyEngine.syncMoney(s);ledger(s,`出售${a.name}`,value,'asset-sale');window.LongProjectEngine?.onAssetSold(s,id,value);return {ok:true,message:`收回${window.MoneyUtils.formatWen(value)}。`};}
  function activeProject(s){return Object.values(s.constructionProjects??{}).find(p=>p.status==='building'&&!p.settled);}
  function homeQuote(s){
    const current=houseInfo(s),type=housing().types[current.typeId];
    if(current.level<type.maxLevel){
      const targetLevel=current.level+1,q={kind:'upgrade',name:type.name,fromTypeId:current.typeId,fromLevel:current.level,targetTypeId:current.typeId,targetLevel,cost:type.upgradeCosts[current.level-1],durationMs:housing().upgradeDurationMs,requiredReputation:0,effect:type.facilities[targetLevel-1],nextRelief:type.lifeRelief+(targetLevel-1)*type.reliefPerLevel,capacity:type.capacity};
      return {...q,quoteKey:quoteKey(q)};
    }
    const nextId=housing().order[housing().order.indexOf(current.typeId)+1];if(!nextId)return null;
    const next=housing().types[nextId],q={kind:'expand',name:next.name,fromTypeId:current.typeId,fromLevel:current.level,targetTypeId:nextId,targetLevel:1,cost:type.expandCost,durationMs:housing().expansionDurationMs,requiredReputation:type.requiredReputation,effect:next.facilities[0],nextRelief:next.lifeRelief,capacity:next.capacity};
    return {...q,quoteKey:quoteKey(q)};
  }
  function grantHomeReputationWaiver(s,quoteSignature,rewardId){
    const q=homeQuote(s);if(!q||q.kind!=='expand'||!q.requiredReputation||q.quoteKey!==quoteSignature||!rewardId)return false;
    s.homeReputationWaivers??=[];
    if(s.homeReputationWaivers.some(claim=>claim.rewardId===rewardId))return false;
    s.homeReputationWaivers.push({rewardId,assetId:'home',quoteKey:q.quoteKey,targetTypeId:q.targetTypeId,targetLevel:q.targetLevel,used:false});
    return true;
  }
  function startHome(s,options={}){
    migrate(s);checkConstruction(s);const q=homeQuote(s);
    if(!q||activeProject(s))return {ok:false,message:'住宅已达最终等级或正在施工。'};
    if(s.moneyWen<q.cost)return {ok:false,message:'现银不足，可继续积蓄。'};
    const waiver=(s.homeReputationWaivers??[]).find(claim=>!claim.used&&claim.assetId==='home'&&claim.quoteKey===q.quoteKey&&claim.rewardId===options.waiverRewardId);
    if((s.reputation??0)<q.requiredReputation&&!waiver)return {ok:false,message:`名望不足：本次扩建需要名望${q.requiredReputation}，当前${s.reputation??0}。`};
    const id=`home-project-${++s.constructionSequence}`;const start=Date.now();
    s.constructionProjects[id]={id,assetId:'home',fromTypeId:q.fromTypeId,fromLevel:q.fromLevel,targetTypeId:q.targetTypeId,targetLevel:q.targetLevel,kind:q.kind,quoteKey:q.quoteKey,startedAt:start,endsAt:start+q.durationMs,status:'building',settled:false,costWen:q.cost,waiverRewardId:waiver?.rewardId??null};
    if(waiver)waiver.used=true;s.flags['home-space-seen']=true;s.moneyWen=wen(s.moneyWen-q.cost);window.EconomyEngine.syncMoney(s);
    ledger(s,`${q.kind==='upgrade'?'升级':'扩建'}：${q.name}`,-q.cost,'construction');
    return {ok:true,message:`${q.name}正在${q.kind==='upgrade'?'升级':'扩建'}，现实工期约${q.durationMs/60000}分钟。`,projectId:id};
  }
  function complete(s,id,accelerated=false){const p=s.constructionProjects?.[id];if(!p||p.settled||p.status!=='building'||(!accelerated&&Date.now()<p.endsAt))return false;
    if(!s.assets[p.assetId]){p.status='closed';p.settled=true;p.closedReason='住宅已不存在';return true;}
    const currentIndex=housing().order.indexOf(s.residence.typeId),targetIndex=housing().order.indexOf(p.targetTypeId);
    if(targetIndex>currentIndex||targetIndex===currentIndex&&p.targetLevel>s.residence.level){
      const retained=houseInfo(s).facilities;
      s.residence.typeId=p.targetTypeId;s.residence.level=p.targetLevel;
      s.residence.facilities=[...new Set([...retained,...housing().types[p.targetTypeId].facilities.slice(0,p.targetLevel)])];
    }
    p.status='complete';p.settled=true;p.completedAt=Date.now();
    const a=s.assets[p.assetId],info=houseInfo(s);a.residenceLevel=info.level;a.history.push({month:now(s),label:`住宅${p.kind==='upgrade'?'升级':'扩建'}完工：${info.name} Lv.${info.level} · ${info.facility}`});applyFees(s);s.economy.notices.push(`🏡 ${info.name} Lv.${info.level}已完工，添置${info.facility}。`);return true;}
  function checkConstruction(s){let changed=false;for(const p of Object.values(s.constructionProjects??{}))if(complete(s,p.id))changed=true;return changed;}
  window.AssetEngine={migrate,applyFees,syncLand,quote,purchase,operating,incomeBase,stage,preview,trackMonth,saleQuote,sell,activeProject,homeQuote,houseInfo,grantHomeReputationWaiver,startHome,complete,checkConstruction,ledger,normalizeAsset};
})();
