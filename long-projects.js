(function () {
  const cfg = () => window.ECONOMY_CONFIG.longProjects;
  const month = state => state.economy?.calendar.monthsElapsed ?? 0;
  const wen = value => window.MoneyUtils.clampWen(value);
  const format = value => window.MoneyUtils.formatWen(value);
  const list = state => Object.values(state.longProjects ?? {});
  const personName = (state, id) => state.socialPeople?.[id]?.name ?? state.householdMembers?.[id]?.name ?? window.CHARACTER_DATA?.[id]?.name ?? null;
  function migrate(state) {
    if (!state.economy) return state;
    state.longProjects ??= {};
    state.longProjectSequence ??= 0;
    // A version-5 order remains paid by its original monthly income line.
    // Only receipts found in the surviving ledger are imported; older history is unknown.
    for (const old of state.economy.contracts ?? []) {
      if (old.migratedProjectId) continue;
      const id = `legacy-order:${old.id}`;
      const receipts = (state.economy.ledger ?? []).flatMap(entry => (entry.lines ?? [])
        .filter(line => line.key === `contract:${old.id}`)
        .map(line => ({ id:`legacy-receipt:${old.id}:${entry.absoluteMonth}`, amountWen:wen(line.amount), kind:'receipt' })));
      state.longProjects[id] = {
        id, type:'legacySupply', name:'旧版固定订单', sourceEventId:old.sourceEventId ?? null,
        partnerId:null, assetId:old.assetId ?? null, startedMonth:old.startMonth,
        dueMonth:old.endMonth, completedMonth:month(state)>=old.endMonth?old.endMonth:null, status:month(state)>=old.endMonth?'completed':'active',
        stage:'按原合约履行', cycle:1, investedWen:0, paidCostsWen:0,
        receivedWen:receipts.reduce((sum,entry)=>sum+entry.amountWen,0),
        transactions:receipts, rewards:[], history:[{id:`legacy:${old.id}`,month:month(state),text:'旧存档合约已接入家业；更早的收支记录未被推算。'}],
        processedNodes:[], legacySourceId:old.id, lastProcessedMonth:month(state)-1,
      };
      old.migratedProjectId=id;
    }
    return state;
  }
  function choosePartner(state, preferredId=null) {
    if (preferredId && personName(state, preferredId)) return preferredId;
    const known=window.SocialEngine?.knownPeople(state) ?? [];
    const suitable=known.find(({person})=>person.tags?.includes('经商')||/商|掌柜|账房/.test(person.occupation??'')) ?? known[0];
    if (suitable) return suitable.person.id;
    const introduced=window.SocialEngine?.introducePerson(state,'tang-yansheng',1);
    return introduced?'tang-yansheng':null;
  }
  function history(state, project, text, kind='news', id=null) {
    const entryId=id??`${project.id}:${kind}:${month(state)}:${project.history.length}`;
    if(project.history.some(entry=>entry.id===entryId))return false;
    project.history.push({id:entryId,month:month(state),kind,text});
    project.stage=text;
    state.economy.notices.push(`${project.name}：${text}`);
    return true;
  }
  function post(state,project,id,amountWen,label,{alreadyApplied=false,existingLedger=false}={}) {
    if(project.transactions.some(entry=>entry.id===id))return false;
    const amount=window.MoneyUtils.normalizeWen(amountWen);
    if(amount<0&&!alreadyApplied&&state.moneyWen<-amount)return false;
    project.transactions.push({id,month:month(state),amountWen:amount,kind:amount>=0?'receipt':'cost',label});
    if(amount>=0)project.receivedWen+=amount;else project.paidCostsWen+=-amount;
    if(!alreadyApplied){state.moneyWen=wen(state.moneyWen+amount);window.EconomyEngine.syncMoney(state);}
    if(!existingLedger)window.EconomyEngine.recordLedger(state,{
      type:'long-project',projectId:project.id,transactionId:id,year:state.demoYear,month:state.economy.calendar.month,
      absoluteMonth:month(state),label:`${project.name}：${label}`,lines:[{key:`project:${project.id}:${id}`,label,amount}],
      income:Math.max(0,amount),expense:Math.max(0,-amount),net:amount,
    });
    return true;
  }
  function makeProject(state,type,name,partnerId,assetId,sourceEventId,sourceChoiceId,startedMonth=month(state)) {
    migrate(state);
    const sourceKey=`${sourceEventId}:${sourceChoiceId}:${startedMonth}:${assetId??''}`;
    const existing=list(state).find(p=>p.sourceKey===sourceKey);
    if(existing)return {ok:true,project:existing,duplicate:true};
    if(!partnerId||!personName(state,partnerId))return {ok:false,message:'尚未确定真实合作人，本次没有建立长期项目。'};
    const id=`project-${++state.longProjectSequence}`;
    const project={id,sourceKey,type,name,partnerId,assetId,sourceEventId,sourceChoiceId,startedMonth,
      dueMonth:null,nextTickMonth:null,status:'active',stage:'已经订约',cycle:1,investedWen:0,
      receivedWen:0,paidCostsWen:0,transactions:[],history:[],rewards:[],processedNodes:[],
      pendingReceivables:[],pendingDecision:null,lastProcessedMonth:startedMonth-1};
    state.longProjects[id]=project;
    return {ok:true,project};
  }
  function startSupply(state,{assetId,partnerId,sourceEventId,sourceChoiceId='accept'}={}){
    const asset=state.assets?.[assetId];
    if(!asset||!['shop','workshop'].includes(asset.type))return {ok:false,message:'没有可承接供货的铺面或作坊。'};
    const partner=choosePartner(state,partnerId);
    const created=makeProject(state,'supply',`${asset.name}供货合约`,partner,asset.id,sourceEventId,sourceChoiceId);
    if(!created.ok||created.duplicate)return created;
    const p=created.project;p.dueMonth=month(state)+cfg().supply.durationMonths;p.nextTickMonth=month(state)+cfg().supply.deliveryIntervalMonths;p.deliveries=0;
    history(state,p,`与${personName(state,partner)}订下一年供货：每三个月交货，单次需${format(cfg().supply.deliveryCostWen)}周转，约收${format(cfg().supply.deliveryPaymentWen)}。`);
    return {ok:true,project:p,message:`已建立${p.name}，合作人${personName(state,partner)}。`};
  }
  function startPartnership(state,{assetId,partnerId,sourceEventId,sourceChoiceId,investedWen}={}){
    const asset=state.assets?.[assetId];
    if(!asset?.flags?.includes('partnership'))return {ok:false,message:'找不到这份合伙资产。'};
    const partner=choosePartner(state,partnerId);
    const created=makeProject(state,'partnership',`${asset.name}合伙经营`,partner,asset.id,sourceEventId,sourceChoiceId);
    if(!created.ok||created.duplicate)return created;
    const p=created.project;p.investedWen=wen(investedWen??asset.acquisitionCost);p.dueMonth=month(state)+cfg().partnership.durationMonths;
    asset.partnerCharacterIds??=[];if(!asset.partnerCharacterIds.includes(partner))asset.partnerCharacterIds.push(partner);
    post(state,p,`${p.id}:initial`,-p.investedWen,'取得合伙权益',{alreadyApplied:true,existingLedger:true});
    history(state,p,`与${personName(state,partner)}共同经营；已投入${format(p.investedWen)}，约两年后商议续营或退出。`);
    return {ok:true,project:p,message:`${p.name}已记入家业，合作人${personName(state,partner)}。`};
  }
  function startRoute(state,{partnerId='gu-bochuan',sourceEventId,sourceChoiceId='sign-route-contract',alreadyPaidWen=6000}={}){
    const partner=choosePartner(state,partnerId);
    if(!partner)return {ok:false,message:'商路合作人尚未记录，契约暂未建立项目。'};
    const created=makeProject(state,'tradeRoute',`${personName(state,partner)}商路合伙`,partner,null,sourceEventId,sourceChoiceId);
    if(!created.ok||created.duplicate)return created;
    const p=created.project;const assetId=`route-right:${p.id}`;
    const asset=window.EconomyEngine.createAsset(window.ECONOMY_CONFIG.assets.routeRight,assetId,{acquisitionCost:alreadyPaidWen,acquiredMonth:month(state),status:'筹备中',flags:['project-right'],sellable:false});
    state.assets[assetId]=window.AssetEngine.normalizeAsset(asset,state);p.assetId=assetId;p.investedWen=alreadyPaidWen;
    p.nextTickMonth=month(state)+cfg().tradeRoute.preparationDelayMonths;p.outcomeRoll=Math.random();p.routeStage='筹备';
    post(state,p,`${p.id}:initial`,-alreadyPaidWen,'商路合伙本钱',{alreadyApplied:true});
    history(state,p,`你与${personName(state,partner)}签下契约，投入${format(alreadyPaidWen)}；途中可能需要另付脚钱，是否追加由你决定。`);
    return {ok:true,project:p,message:`${p.name}已记入家业，合作人${personName(state,partner)}。`};
  }
  function observeAsset(state,p,settlement){
    const txId=`${p.id}:asset-month:${settlement.absoluteMonth}`;
    if(p.transactions.some(entry=>entry.id===txId))return;
    const income=settlement.lines.filter(line=>line.key===`asset-income:${p.assetId}`).reduce((sum,line)=>sum+Math.max(0,line.amount),0);
    const cost=-settlement.lines.filter(line=>line.key===`asset-cost:${p.assetId}`).reduce((sum,line)=>sum+Math.min(0,line.amount),0);
    p.transactions.push({id:txId,month:settlement.absoluteMonth,kind:'asset-settlement',incomeWen:income,costWen:cost,ledgerRef:`monthly:${settlement.absoluteMonth}`});
    p.receivedWen+=income;p.paidCostsWen+=cost;
  }
  function settleReceivables(state,p){
    for(const receivable of p.pendingReceivables??[]){
      if(receivable.paid||receivable.dueMonth>month(state))continue;
      if(post(state,p,receivable.id,receivable.amountWen,'迟到的货款')){
        receivable.paid=true;history(state,p,'先前未到的货款已经入账。','receipt',`${receivable.id}:news`);
      }
    }
  }
  function supplyTick(state,p,random){
    if(p.pendingDecision)return;
    const asset=state.assets?.[p.assetId];
    if(!asset){
      if(p.pendingReceivables.some(x=>!x.paid)){p.status='windingDown';return;}
      p.status='completed';p.completedMonth=month(state);p.closedReason='合作资产已出售';history(state,p,summary(state,p),'closed');return;
    }
    if(!window.AssetEngine.operating(asset)){p.nextTickMonth=month(state)+1;history(state,p,'铺面暂不能交货，合作人同意先等复业。','delay',`${p.id}:closed:${month(state)}`);return;}
    if(month(state)>=p.nextTickMonth&&p.deliveries<4){
      const delivery=p.deliveries+1,cost=cfg().supply.deliveryCostWen;
      if(state.moneyWen<cost){p.pendingDecision={id:`${p.id}:shortfall:${delivery}`,type:'shortfall',createdMonth:month(state)};p.status='awaitingDecision';history(state,p,'本次交货缺少周转钱，等你决定如何处理。');return;}
      post(state,p,`${p.id}:cycle:${p.cycle}:delivery-cost:${delivery}`,-cost,`第${p.cycle}期第${delivery}次交货用度`);
      const payment=cfg().supply.deliveryPaymentWen+(p.focusSupportUntil>month(state)?100:0);
      if(random()<cfg().supply.latePaymentChance){
        p.pendingReceivables.push({id:`${p.id}:cycle:${p.cycle}:delivery-payment:${delivery}`,amountWen:payment,dueMonth:month(state)+1,paid:false});
        history(state,p,`第${delivery}次货已交付，${format(payment)}货款约下月到账；这是待收款，不是损失。`,'delay');
      }else{
        post(state,p,`${p.id}:cycle:${p.cycle}:delivery-payment:${delivery}`,payment,`第${p.cycle}期第${delivery}次供货回款`);
        history(state,p,`第${delivery}次交货顺利，${format(payment)}已入账。`,'receipt');
      }
      p.deliveries=delivery;p.nextTickMonth=month(state)+cfg().supply.deliveryIntervalMonths;
    }
    if(month(state)>=p.dueMonth&&p.deliveries>=4&&p.pendingReceivables.every(x=>x.paid)){
      p.pendingDecision={id:`${p.id}:renew:${p.cycle}`,type:'renewSupply',createdMonth:month(state)};p.status='awaitingDecision';
      history(state,p,'这一年交货已结清，合作人来问是否续约。');
    }
  }
  function partnershipTick(state,p){
    if(p.pendingDecision)return;
    const asset=state.assets?.[p.assetId];
    if(!asset){p.status='completed';p.closedReason='合伙权益已出售';history(state,p,'合伙权益已售，项目留在家业往事中。');return;}
    for(const offset of cfg().partnership.normalNoticeMonths){
      if(month(state)>=(p.cycleStartMonth??p.startedMonth)+offset&&month(state)<p.dueMonth){
        const id=`${p.id}:notice:${p.cycle}:${offset}`;
        if(!p.processedNodes.includes(id)){p.processedNodes.push(id);history(state,p,`与${personName(state,p.partnerId)??'合作人'}核对分账，已到账与维护支出都记在家庭账本。`,'news',id);}
      }
    }
    if(month(state)>=p.dueMonth){p.pendingDecision={id:`${p.id}:renew:${p.cycle}`,type:'renewPartnership',createdMonth:month(state)};p.status='awaitingDecision';history(state,p,'约定期限已到，合伙人请你决定续营或退出。');}
  }
  function routeOutcome(state,p){
    if(p.outcomeWen!==undefined)return p.outcomeWen;
    const c=cfg().tradeRoute,relation=state.relationships?.[p.partnerId]?.value??0;
    const informed=state.flags?.['audited-route-ledger']||state.items?.['route-notes'];
    const disrupted=state.economy.rumors?.some(r=>r.id==='trade-road-break'&&r.revealed&&r.severity==='severe');
    const lossChance=Math.max(0.08,Math.min(0.5,c.baseLossChance-(state.commerce??0)*0.002-relation*0.01-(informed?0.07:0)-(p.prepared?0.08:0)-(p.focusNegotiated?0.03:0)+(disrupted?0.13:0)));
    const rare=p.outcomeRoll<c.rareLossChance* (p.prepared?0.5:1);
    const small=!rare&&p.outcomeRoll<lossChance;
    p.outcomeKind=rare?'rareLoss':small?'smallLoss':'profit';
    p.outcomeWen=p.investedWen+(rare?-c.rareLossWen:small?-c.smallLossWen:c.normalProfitWen+Math.min(800,Math.round((state.commerce??0)*10))+(p.focusNegotiated?200:0));
    return p.outcomeWen;
  }
  function routeTick(state,p,random){
    if(p.pendingDecision||month(state)<p.nextTickMonth)return;
    const c=cfg().tradeRoute;
    if(p.routeStage==='筹备'){
      p.pendingDecision={id:`${p.id}:prepare`,type:'routePrepare',createdMonth:month(state)};p.status='awaitingDecision';
      history(state,p,'货队将要启程；可自愿追加脚钱查验货物，也可按原计划出发。');return;
    }
    if(p.routeStage==='启程'){
      p.routeStage='交易';p.nextTickMonth=month(state)+c.returnDelayMonths;
      const gross=routeOutcome(state,p),advance=Math.round(gross*0.45);
      post(state,p,`${p.id}:trade-advance`,advance,'途中首笔货款');
      history(state,p,p.outcomeKind==='profit'?`沿途交易顺利，首笔${format(advance)}货款已入账。`:`行情不如预期，先收回${format(advance)}，余款仍待返程结清。`,'receipt');
      if(random()<c.findItemChance&&!state.items?.['route-trade-sample']){
        window.ItemActions.addItem(state,{id:'route-trade-sample',label:'远行货样'},1);
        p.rewards.push({id:`${p.id}:sample`,itemId:'route-trade-sample',name:'远行货样'});
        history(state,p,'货商留下一件异乡货样，已收入行囊。','item');
      }
      if(random()<c.meetPersonChance){
        const relation=window.SocialEngine?.introducePerson(state,'xu-zhiwei',1);
        if(relation)history(state,p,'途中与书商许知微有了往来，往后可以在关系记录中找到她。','person');
      }
      return;
    }
    if(p.routeStage==='交易'){
      p.routeStage='返程';const rest=Math.max(0,routeOutcome(state,p)-(p.transactions.find(t=>t.id===`${p.id}:trade-advance`)?.amountWen??0));
      post(state,p,`${p.id}:final-receipt`,rest,'返程结清尾款');
      p.pendingDecision={id:`${p.id}:review`,type:'routeReview',createdMonth:month(state)};p.status='awaitingDecision';
      history(state,p,p.outcomeKind==='profit'?'货队平安返程，尾款已收齐；这一路的谨慎也换来新门路。':p.outcomeKind==='rareLoss'?'途中遇到突发阻路，货物折价转手；损失已体现在实际回款里。':'沿途行情转弱，货物只能小幅折价；损失已体现在实际回款里。');
    }
  }
  function advanceMonth(state,settlement,random=Math.random){
    migrate(state);let income=0,expense=0;
    for(const p of list(state)){
      if(p.status==='completed'||p.status==='closed')continue;
      if(p.type==='partnership')observeAsset(state,p,settlement);
      if(p.type==='legacySupply'){
        for(const line of settlement.lines.filter(line=>line.key===`contract:${p.legacySourceId}`)){
          const id=`${p.id}:receipt:${settlement.absoluteMonth}`;
          post(state,p,id,line.amount,'旧版订单月入',{alreadyApplied:true,existingLedger:true});
        }
        if(month(state)>=p.dueMonth){p.status='completed';p.completedMonth=month(state);history(state,p,'旧版订单依原约期满，已到账金额保留在家庭账本。');}
        continue;
      }
      const beforeReceived=p.receivedWen,beforeCosts=p.paidCostsWen;
      if(p.type==='supply')settleReceivables(state,p);
      if(p.pendingDecision){income+=p.receivedWen-beforeReceived;continue;}
      if(p.type==='supply')supplyTick(state,p,random);
      else if(p.type==='partnership')partnershipTick(state,p);
      else if(p.type==='tradeRoute')routeTick(state,p,random);
      income+=p.receivedWen-beforeReceived;expense+=p.paidCostsWen-beforeCosts;
    }
    return {income,expense,net:income-expense};
  }
  function summary(state,p){
    const partner=personName(state,p.partnerId)??'未记名合作人';
    const net=p.receivedWen-p.paidCostsWen;
    const keyNews=p.history.filter(h=>['delay','receipt','item','person'].includes(h.kind)).slice(-2).map(h=>h.text).join('');
    const story=p.type==='tradeRoute'
      ?`${partner}与你走完了这段商途。${keyNews||'货队按约返乡，双方核清了每笔货款。'}`
      :p.type==='partnership'?`你与${partner}核过了合伙账目。${keyNews||'经营所得与维护费用均已记入家庭账本。'}`
      :`你与${partner}完成了约定的供货。${keyNews||'每次交货与回款都留有记录。'}`;
    return `${story} 总收款${format(p.receivedWen)}，总成本${format(p.paidCostsWen)}，净${net>=0?'盈':'亏'}${format(Math.abs(net))}。${p.rewards.length?`额外获得：${p.rewards.map(r=>r.name).join('、')}。`:''}`;
  }
  function nextDecisionEvent(state){
    migrate(state);
    const p=list(state).filter(x=>x.status==='awaitingDecision'&&x.pendingDecision).sort((a,b)=>a.pendingDecision.createdMonth-b.pendingDecision.createdMonth)[0];
    if(!p)return null;
    const d=p.pendingDecision;
    const options=d.type==='routePrepare'?
      [{id:'prepare',label:`花${format(cfg().tradeRoute.optionalPreparationCostWen)}查验货物并雇人护送`,conditions:{minStats:{money:cfg().tradeRoute.optionalPreparationCostWen/1000}},result:'你补足准备，货队按约启程。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'prepare'}},
        {id:'set-out',label:'不追加投入，按原计划启程',result:'你保留现银，货队照原计划出发。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'set-out'}}]
      :d.type==='shortfall'?
      [{id:'pay',label:`同意下月支付${format(cfg().supply.deliveryCostWen)}继续交货`,conditions:{minStats:{money:cfg().supply.deliveryCostWen/1000}},result:'你为下月交货留出了周转钱。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'pay'}},
        ...(p.shortfallDelays<2||!p.shortfallDelays?[{id:'delay',label:'请合作人宽限一个月',result:'合作人同意暂缓交货，没有把未到账的钱算作损失。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'delay'}}]:[]),
        {id:'close',label:'说明困难，结束这份订单',result:'双方核过已经发生的款项，合约就此结束。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'close'}}]
      :d.type==='renewSupply'?
      [{id:'renew',label:'按原条件再续约一年',result:'双方重新写下交货日期。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'renew'}},
        {id:'settle',label:'到期结清，暂不续约',result:'这一年的货款与成本已经核清。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'settle'}}]
      :d.type==='renewPartnership'?
      [{id:'renew',label:'保留原股份，继续合伙两年',result:'双方继续使用原来的铺面与合伙权益。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'renew'}},
        {id:'exit',label:'卖出合伙权益，结束合作',result:'你把权益交还合伙人，双方结清往来。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'exit'}}]
      :[{id:'review',label:'收好商路账目',result:'这趟商路已有阶段性落点。',effects:{},specialAction:{type:'long-project-choice',projectId:p.id,decisionId:d.id,choice:'review'}}];
    return {id:`project-decision:${d.id}`,category:'家业项目',title:p.name,description:d.type==='routeReview'?summary(state,p):`${p.stage} 合作人：${personName(state,p.partnerId)??'未记名'}。已投入${format(p.investedWen)}，已收${format(p.receivedWen)}，已付${format(p.paidCostsWen)}。`,displayMode:'inline',options,schedulerMeta:{type:'system',primaryTag:'经商',variantId:d.type,participant:personName(state,p.partnerId),participantId:p.partnerId}};
  }
  function choose(state,action){
    const p=state.longProjects?.[action.projectId],d=p?.pendingDecision;
    if(!d||d.id!==action.decisionId)return {ok:false,message:'这项决定已经处理，未重复结算。'};
    let message='';
    if(d.type==='routePrepare'){
      if(action.choice==='prepare'){
        const cost=cfg().tradeRoute.optionalPreparationCostWen;
        if(!post(state,p,`${d.id}:cost`,-cost,'查验与护送用度'))return {ok:false,message:'现银不足，尚未追加费用。'};
        p.prepared=true;message='货物查验妥当，额外脚钱已记入项目成本。';
      }else message='没有追加投入，原有本钱继续在途。';
      p.routeStage='启程';p.nextTickMonth=month(state)+cfg().tradeRoute.travelDelayMonths;
    }else if(d.type==='shortfall'){
      if(action.choice==='pay'){
        if(state.moneyWen<cfg().supply.deliveryCostWen)return {ok:false,message:'现银不足，尚未扣款。'};
        p.nextTickMonth=month(state);
        message='你留出本次交货用度，下个月继续履约。';
      }else if(action.choice==='delay'){
        p.shortfallDelays=(p.shortfallDelays??0)+1;p.nextTickMonth=month(state)+1;message='交货已约好延期一个月，暂未产生亏损。';
      }else{p.status='completed';message=summary(state,p);}
    }else if(d.type==='renewSupply'){
      if(action.choice==='renew'){
        p.cycle+=1;p.deliveries=0;p.shortfallDelays=0;p.cycleStartMonth=month(state);p.dueMonth=month(state)+cfg().supply.durationMonths;p.nextTickMonth=month(state)+cfg().supply.deliveryIntervalMonths;
        message='新一年的交货安排已写入原项目，旧收支保留。';
      }else{p.status='completed';message=summary(state,p);}
    }else if(d.type==='renewPartnership'){
      if(action.choice==='renew'){
        p.cycle+=1;p.cycleStartMonth=month(state);p.dueMonth=month(state)+cfg().partnership.durationMonths;
        message='原资产与原合作人继续经营，没有重复购置。';
      }else{
        const value=window.AssetEngine.saleQuote(state.assets[p.assetId],state);
        p.exiting=true;
        const sale=window.AssetEngine.sell(state,p.assetId);
        delete p.exiting;
        if(!sale.ok)return {ok:false,message:sale.message};
        post(state,p,`${d.id}:sale`,value,'退出合伙收回权益',{alreadyApplied:true,existingLedger:true});
        p.status='completed';message=summary(state,p);
      }
    }else{p.status='completed';message=summary(state,p);if(state.assets[p.assetId]?.flags?.includes('project-right'))delete state.assets[p.assetId];}
    p.pendingDecision=null;if(p.status!=='completed')p.status='active';else p.completedMonth=month(state);
    history(state,p,message,'decision',d.id);
    return {ok:true,message};
  }
  function onAssetSold(state,assetId,value){
    for(const p of list(state).filter(p=>p.assetId===assetId&&p.status!=='completed'&&!p.exiting)){
      if(p.type==='partnership')post(state,p,`${p.id}:external-sale:${month(state)}`,value,'出售合作权益',{alreadyApplied:true,existingLedger:true});
      p.pendingDecision=null;
      if(p.type==='supply'&&p.pendingReceivables.some(x=>!x.paid)){
        p.status='windingDown';history(state,p,'用于交货的铺面已出售；未到的旧货款仍会按约追收，之后结清。','closed');
      }else{p.status='completed';p.completedMonth=month(state);history(state,p,summary(state,p),'closed');}
    }
  }
  window.LongProjectEngine={migrate,list,personName,choosePartner,startSupply,startPartnership,startRoute,advanceMonth,nextDecisionEvent,choose,onAssetSold,summary};
})();
