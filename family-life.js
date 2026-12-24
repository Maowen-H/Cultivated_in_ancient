(function () {
  const livelihoodConfig = Object.freeze({ shortageMonths: 3, minimumReserveWen: 1500, emergencyAidWen: 1000, maxAidClaimsPerYear: 2 });
  const month = s => s.economy?.calendar.monthsElapsed ?? 0;
  const thresholds = window.SOCIAL_DATA.config.heartThresholds;
  const relationshipValueToHearts = value => thresholds.filter(n=>value>=n).length;
  function renderHeartMeter(value){
    const n=relationshipValueToHearts(value);
    return "♥".repeat(n)+"♡".repeat(5-n)+" "+n+"/5";
  }
  function migrate(s){
    window.SocialEngine?.migrateProfiles(s);
    s.activeProtagonistId ??= "protagonist";
    s.generation ??= 1;
    s.familyBranchId ??= "main";
    s.heirCandidateIds ??= [...(s.childIds ?? [])];
    s.inheritedFromId ??= null;
    s.familyGraph ??= {};
    s.hiddenTendencies = Array.isArray(s.hiddenTendencies) ? s.hiddenTendencies : [];
    s.actorEventHistory = Array.isArray(s.actorEventHistory) ? s.actorEventHistory : [];
    s.attentionDebt ??= {};
    s.relationshipHearts ??= {};
    Object.entries(s.relationships??{}).forEach(([id,relation])=>{s.relationshipHearts[id]=relationshipValueToHearts(relation.value??0);});
    s.milestoneHistory ??= [];
    s.unlockedTitles ??= [];
    s.careerIdentity ??= null;
    s.examProgress ??= { rank: null, attempts: {} };
    if (!s.careerId && window.CareerEngine?.careers && s.careerIdentity) {
      const matched=window.CareerEngine.careers.find(job=>job.name===s.careerIdentity);
      if(matched)s.careerId=matched.id;
    }
    if(!s.careerId&&s.careerIdentity){
      const rankIndex=window.ExamEngine?.ranks?.findIndex(rank=>rank.title===s.careerIdentity)??-1;
      if(rankIndex>=0){s.examProgress.rank??=s.careerIdentity;s.examProgress.rankIndex??=rankIndex;s.careerIdentity=null;}
    }
    s.careerHistory??=[];
    s.examHistory??=[];
    s.examEligibility ??= null;
    s.referrals ??= [];
    s.researchProgress ??= {};
    s.discoveredClues ??= [];
    s.delayedConsequences ??= [];
    s.rewardedAdClaims ??= [];
    s.giftHistory ??= [];
    s.livelihoodCooldown ??= 0;
    s.lastFamilyEventMonth ??= null;
    s.pendingChildNodes ??= [];
    for(const m of Object.values(s.householdMembers??{})){
      const child=s.childIds?.includes(m.id);
      const node=s.familyGraph[m.id]??={parentIds:child?[s.activeProtagonistId,...(s.spouseId?[s.spouseId]:[])]:[],spouseIds:[],childIds:[],familyBranchId:s.familyBranchId,inheritedFromId:null,deceased:false};
      node.familyBranchId??=s.familyBranchId;
      node.inheritedFromId??=null;
      node.deceased??=false;
      if(m.id===s.activeProtagonistId){node.spouseIds=s.spouseId?[s.spouseId]:[];node.childIds=[...(s.childIds??[])];}
      if(m.id===s.spouseId){node.spouseIds=[s.activeProtagonistId];node.childIds=[...(s.childIds??[])];}
      if(child){
        m.childAbilities??={intelligence:1,charm:1,diligence:1,vitality:1};m.parentIds??=node.parentIds;
        m.childInterests??=[];m.childEventTitles??=[];
        const previousTitles={"抓周小物":"birthday-choice","孩子学说话":"first-words","学步":"first-steps","第一次启蒙":"enlightenment"};
        m.childEventTitles=[...new Set(m.childEventTitles.map(title=>previousTitles[title]??title))];
      }
    }
    s.heirCandidateIds=[...new Set([...(s.heirCandidateIds??[]),...(s.childIds??[])])];
    s.saveVersion=5;
    window.MilestoneEngine?.migrate(s);
    return s;
  }
  function eligibleActors(s,event){
    const scope=event.actorScope??"protagonist";
    const household=Object.values(s.householdMembers??{});
    const contacts=Object.values(s.socialPeople??{}).filter(p=>s.socialState?.knownIds?.includes(p.id));
    const people=scope==="importantContact"?contacts:household;
    return people.filter(p=>{
      const role=p.role??(p.id===s.activeProtagonistId?"protagonist":null);
      if(scope==="protagonist"&&p.id!==s.activeProtagonistId)return false;
      if(["spouse","child","relative"].includes(scope)&&role!==scope)return false;
      if(scope==="household"&&p.id===s.activeProtagonistId)return false;
      if(event.requiredActorRole&&!([].concat(event.requiredActorRole)).includes(role))return false;
      if(event.id==="est-child-enlightenment" && p.childEventTitles?.includes("enlightenment"))return false;
      if(Number.isFinite(event.minActorAge)&&(p.age??0)<event.minActorAge)return false;
      if(Number.isFinite(event.maxActorAge)&&(p.age??0)>event.maxActorAge)return false;
      if(event.requiredActorStatus&&p.status!==event.requiredActorStatus)return false;
      if(event.excludedActorStatus?.includes(p.status))return false;
      if(Object.entries(event.requiredActorAbilities??{}).some(([key,value])=>(p.childAbilities?.[key]??p.abilities?.[key]??s[key]??0)<value))return false;
      return true;
    });
  }
  function attachActors(s,event){
    if(!event)return null;
    const eligible=eligibleActors(s,event);
    if(!eligible.length)return null;
    event.actorIds=event.actorIds?.filter(id=>eligible.some(p=>p.id===id))??eligible.map(p=>p.id);
    if(!event.actorIds.length)return null;
    if(event.actorSelectionMode!=="choose"||event.actorIds.length===1)event.selectedActorId=event.actorIds[0];
    event.schedulerMeta ??={type:"family",primaryTag:event.category??"家庭",variantId:event.id,participant:event.selectedActorId?(s.householdMembers?.[event.selectedActorId]?.name??s.socialPeople?.[event.selectedActorId]?.name):null,participantId:event.selectedActorId??null};
    return event;
  }
  function successChance(s,e,o){
    const check=o.skillCheck;
    if(!check)return 1;
    const actor=s.householdMembers?.[e.selectedActorId];
    const ability=actor?.childAbilities?.[check.stat]??actor?.abilities?.[check.stat]??s[check.stat]??0;
    const ratio=ability/Math.max(1,check.suggested??30);
    const illness=actor?.disease ? -0.12 : 0;
    const support=(s.reputation??0)>=10 ? 0.05 : 0;
    return Math.max(0.1,Math.min(0.95,(check.baseChance??0.5)*ratio+illness+support));
  }
  function leadingTendency(s){
    const recent=(s.hiddenTendencies??[]).filter(entry=>month(s)-entry.month<48);
    const counts={};
    recent.forEach(entry=>{counts[entry.key]=(counts[entry.key]??0)+1;});
    const [key,count]=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]??[];
    if(!key||count<2)return null;
    return ({study:"求学",business:"商事",farming:"农事",social:"人情往来",family:"家庭",stability:"安稳生活"})[key]??null;
  }
  function noteTendency(s,key){
    if((s.age??0)<22)return;
    if(!["study","business","farming","social","family","stability"].includes(key))return;
    s.hiddenTendencies??=[];
    s.hiddenTendencies=s.hiddenTendencies.filter(entry=>month(s)-entry.month<48);
    s.hiddenTendencies.push({key,month:month(s)});
  }
  const topics=[
    ["study","intellect","书坊校稿","逐页核对讲义"],
    ["business","commerce","商行盘库","替掌柜核对货单"],
    ["farming","farming","田间看苗","替邻人辨认稻苗病斑"],
    ["social","charm","乡邻议事","替两岸人家协调渡船轮值"],
    ["stability","diligence","雨前修屋","查验屋梁松动的榫头"]
  ];
  const jobs=[
    ["书坊抄写旧稿","intellect"],["替乡邻收粮","farming"],["替铺面记账","commerce"],
    ["照料病中邻人","charm"],["帮人修补房屋","diligence"]
  ];
  function livelihood(s){
    const forecast=window.EconomyEngine.calculateMonthlySettlement(s);
    if((s.moneyWen??0)>=Math.max(livelihoodConfig.minimumReserveWen,(forecast.expense??0)*livelihoodConfig.shortageMonths))return null;
    const pool=[...jobs];
    const available=[];
    while(available.length<2)available.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    return attachActors(s,{id:`livelihood-${s.demoYear}`,category:"谋生",title:"眼下的进项",description:"家中现银只够支撑一阵子，有两份短活可以接。",actorScope:"protagonist",options:[
      ...available.map(([label,stat],index)=>({id:`job-${index}`,label,result:"你做成了这份活，拿到约定的工钱。",skillCheck:{stat,suggested:30,baseChance:0.72},effects:{stats:{money:3,[stat]:1}},failureResult:"活计只完成一半，仍领到一点报酬，也知道下次该如何做。",failureEffects:{stats:{money:1,[stat]:1}}})),
      {id:"leave",label:"暂不接活，先料理家事",result:"你决定把眼前的家事处理好，下一份活计再慢慢找。",effects:{}}
    ],rewardedAid:"emergency_money"});
  }
  function personal(s){
    migrate(s);
    window.CareerEngine?.migrate(s);
    const trial = window.CareerEngine?.trialEvent(s);
    if (trial) return attachActors(s, trial);
    const referral = window.CareerEngine?.referralEvent(s);
    if (referral) return attachActors(s, referral);
    if (s.careerOpportunityDue && !s.careerOpportunityDue.offered) {
      const promised = window.CareerEngine?.nextEvent(s);
      if (promised) return attachActors(s, promised);
    }
    if (window.CareerEngine?.guaranteeDue(s)) {
      const promised = window.CareerEngine.nextEvent(s);
      if (promised) return attachActors(s, promised);
    }
    if (s.age >= 36 && s.careerId && Math.random() < 0.18) {
      const negotiation = window.CareerEngine?.negotiationEvent(s);
      if (negotiation) return attachActors(s, negotiation);
    }
    if (s.age >= 36) {
      const special = window.CareerEngine?.specialOpportunity(s);
      if (special) return attachActors(s, special);
    }
    const urgent=livelihood(s);
    if(urgent)return urgent;
    const studyYears=s.hiddenTendencies.filter(entry=>entry.key==="study"&&month(s)-entry.month<48).length;
    if(s.examEligibility || (studyYears>=2 && Math.random()<0.55)){
      const exam=window.ExamEngine?.nextEvent(s);
      if(exam)return attachActors(s,exam);
    }
    const careerClock=window.CareerEngine?.migrate(s);
    const now=s.economy?.calendar?.monthsElapsed??0;
    const longNoOffer=careerClock && now-(careerClock.lastOfferMonth??careerClock.firstEligibleMonth)>=24;
    const longUnemployed=careerClock && !s.careerId && careerClock.rejectedWhileUnemployed && now-careerClock.unemployedSinceMonth>=24;
    if(Math.random()<(longNoOffer||longUnemployed?0.62:0.3)){
      const career=window.CareerEngine?.nextEvent(s);
      if(career)return attachActors(s,career);
    }
    const weights=topics.map(([key])=>1+Math.min(3,s.hiddenTendencies.filter(x=>x.key===key&&month(s)-x.month<48).length));
    let roll=Math.random()*weights.reduce((a,b)=>a+b,0);
    const [key,stat,title,label]=topics[weights.findIndex(w=>(roll-=w)<0)]??topics[0];
    return attachActors(s,{id:"development-"+key+"-"+s.demoYear,category:"乡里委托",title,description:"有人登门请你帮忙，愿按做成的活计付酬。",actorScope:"protagonist",options:[
      {id:key,label,result:"活计办妥，你收下约定的工钱。",skillCheck:{stat,suggested:32,baseChance:0.6},effects:{stats:{[stat]:1,money:2}},failureResult:"你完成了其中一部分，领到半份工钱。",failureEffects:{stats:{[stat]:1,money:1}}},
      {id:"stability",label:"谢过来人，先照看家中",result:"你把这份差事让给了旁人。",effects:{}}]});
  }
  function childEvent(s, child, requiredSceneId=null){
    const ageMonths=Math.max(0,month(s)-(child.birthMonth??month(s)));
    const age=Math.floor(ageMonths/12);
    if(age>=18)return null;
    child.childEventTitles??=[];
    child.childInterests??=[];
    const act=(id,label,result,ability,interest,relation=1)=>({id,label,result,effects:{},familyAction:{ability,interest,relation,memory:result}});
    const scenes=age<3?[
      {id:"first-words",title:"第一次开口",once:true,minAge:1,description:`${child.name}指着窗前的鸟，第一次把想说的话说清了。`,options:[act("answer","蹲下来，教孩子说鸟的名字",`${child.name}一遍遍念着鸟的名字。`,"intelligence","言语"),act("listen","抱起孩子，听那句稚嫩的话",`${child.name}靠在你怀里，又说了一遍。`,"charm","亲近",2)]},
      {id:"birthday-choice",title:"周岁抓周",once:true,minAge:1,maxAge:1,description:`周岁宴上，${child.name}伸手探向桌上的书、木尺和种子。`,options:[act("book","把书放在孩子够得到的地方",`${child.name}翻开书页，留下了爱书的兴致。`,"intelligence","读书"),act("wood","让孩子摸摸木尺",`${child.name}握着木尺不肯松手。`,"diligence","手艺"),act("seed","把种子递到孩子掌心",`${child.name}仔细看着掌心的种子。`,"vitality","农事")]},
      {id:"first-steps",title:"学步",once:true,minAge:1,description:`${child.name}扶着门框尝试迈步。`,options:[act("support","扶住孩子，陪着走到院门",`${child.name}稳稳走过了院子。`,"vitality","活动"),act("wait","在前面张开双手等候",`${child.name}跌了一跤，又笑着站起来。`,"diligence","活动")]}
    ]:age<7?[
      {id:"playmate",title:"新玩伴",description:`${child.name}和邻家孩子争一只木陀螺，回来向你诉苦。`,options:[act("mediate","带孩子把事情说清楚",`${child.name}学着与玩伴轮流玩。`,"charm","交友"),act("make","一起做一只新陀螺",`${child.name}亲手做出了玩具，也不再争抢。`,"diligence","手艺")]},
      {id:"enlightenment",title:"启蒙的机会",once:true,maxAge:6,description:`${child.name}开始问字从哪里来，乡塾先生也愿收年幼学生。`,options:[act("school","带孩子去见乡塾先生",`${child.name}认得了第一个字。`,"intelligence","读书"),act("craft","先带孩子看家中的手艺",`${child.name}对工具和做法问个不停。`,"diligence","手艺"),act("home","先在家中慢慢教",`${child.name}在你的陪伴下认识了身边的事物。`,"charm","亲近")]},
      {id:"small-accident",title:"庭前跌倒",description:`${child.name}奔跑时跌破了膝盖，仍想继续与玩伴游戏。`,options:[act("care","清洗伤口，叮嘱孩子歇一歇",`${child.name}记住了受伤时要先照料自己。`,"vitality","活动"),act("talk","听孩子说为何急着追上玩伴",`${child.name}说出了自己的委屈，你们一起想了办法。`,"charm","交友")]}
    ]:age<11?[
      {id:"competition",title:"一场小比赛",description:`${child.name}想参加乡里的识字与手工比试，却担心出丑。`,options:[act("practice","陪孩子认真练习",`${child.name}完成了比试，也知道自己还需练习。`,"intelligence","读书"),act("encourage","告诉孩子输了也能交到朋友",`${child.name}结识了同龄伙伴，不再怕上场。`,"charm","交友")]},
      {id:"family-help",title:"帮家里做事",description:`${child.name}想替家中分担一件小事。`,options:[act("ledger","教孩子整理简单账目",`${child.name}把几笔数目核对清楚。`,"intelligence","账目"),act("garden","带孩子照看院中苗圃",`${child.name}学会了辨认苗叶和泥土。`,"diligence","农事")]},
      {id:"craft-lesson",title:"试学手艺",description:`${child.name}看见匠人修木凳，站在一旁看了许久。`,options:[act("ask","请匠人让孩子试着打磨木料",`${child.name}打磨出第一块平整的木片。`,"diligence","手艺"),act("observe","让孩子先记下匠人的做法",`${child.name}回家后画下了木凳的结构。`,"intelligence","手艺")]}
    ]:age<15?[
      {id:"aspiration",title:"少年志向",once:true,maxAge:14,description:`${child.name}说想认真学${child.childInterests[0]??"一门本领"}，又怕家里不赞成。`,options:[act("support","听完打算，支持孩子试一年",`${child.name}记下了你对这份志向的支持。`,"diligence",child.childInterests[0]??"手艺",2),act("guide","请孩子先打听师傅和花费",`${child.name}查明了学习的门路，打算稳妥准备。`,"intelligence",child.childInterests[0]??"读书"),act("delay","请孩子先帮家中料理眼前事务",`${child.name}暂缓了打算，但仍盼以后再谈。`,null,null,0)]},
      {id:"mentor",title:"师长赏识",description:`${child.name}做的${child.childInterests[0]??"习作"}被一位师长看见，对方愿给些指点。`,options:[act("visit","带孩子登门请教",`${child.name}得了具体指点，回来又练了一遍。`,"intelligence","读书"),act("practice","先照着意见自己多练",`${child.name}把先前的疏漏一一改正。`,"diligence","手艺")]}
    ]:[
      {id:"apprentice",title:"成年前的准备",once:true,description:`${child.name}已${age}岁，想把这些年喜欢的${child.childInterests[0]??"本领"}学得更扎实。`,options:[act("introduce","替孩子寻一位可靠的师傅",`${child.name}见过师傅，约定继续试学。`,"diligence",child.childInterests[0]??"手艺"),act("exam","陪孩子整理所学，准备应试",`${child.name}列出了接下来要补的功课。`,"intelligence","读书"),act("work","让孩子跟着家里学营生",`${child.name}开始熟悉家中经营的账目。`,"diligence","家业")]},
      {id:"future",title:"自己的去向",once:true,minAge:17,description:`临近成年，${child.name}希望把多年所学用在${child.childInterests[0]??"自己擅长的事"}上。`,options:[act("respect","认真听完孩子的打算",`${child.name}愿意先试一试自己的方向。`,"charm",child.childInterests[0]??"家业",2),act("prepare","一起核算外出或拜师的用度",`${child.name}知道了下一步需要准备什么。`,"intelligence",child.childInterests[0]??"手艺")]}
      ,{id:"practice",title:"试着独立做事",description:`${child.name}想独自完成一件与${child.childInterests[0]??"家事"}有关的小差事。`,options:[act("trust","让孩子先做，再一起复盘",`${child.name}做成了力所能及的一部分，也看清了不足。`,"diligence",child.childInterests[0]??"家业"),act("guide","先示范要紧的步骤",`${child.name}记下了方法，准备下次自己试。`,"intelligence",child.childInterests[0]??"读书")]}
    ];
    const suitable=scenes.filter(x=>(x.minAge??0)<=age&&(x.maxAge??99)>=age&&(!x.once||!child.childEventTitles.includes(x.id)));
    if(!suitable.length)return null;
    const due=suitable.filter(x=>x.once&&((x.maxAge??99)<=age||age>=17));
    const pool=requiredSceneId?suitable.filter(x=>x.id===requiredSceneId):(due.length?due:suitable);
    if(!pool.length)return null;
    const scene=pool[Math.floor(Math.random()*pool.length)];
    return attachActors(s,{id:`family-child-${scene.id}-${child.id}-${s.demoYear}`,category:"家庭近况",title:scene.title,description:scene.description,childSceneId:scene.id,
      actorScope:"child",actorIds:[child.id],selectedActorId:child.id,options:scene.options});
  }
  const childNodes=[{id:"birthday-choice",age:1},{id:"enlightenment",age:5},{id:"aspiration",age:12},{id:"future",age:17}];
  function captureChildNodes(s){
    s.pendingChildNodes??=[];
    for(const id of s.childIds??[]){
      const child=s.householdMembers?.[id];if(!child)continue;
      const age=Math.floor(Math.max(0,month(s)-(child.birthMonth??month(s)))/12);
      const joinedAge=Math.floor(Math.max(0,(child.joinedHouseholdMonth??child.birthMonth??month(s))-(child.birthMonth??month(s)))/12);
      for(const node of childNodes){
        if(age<node.age||child.childEventTitles?.includes(node.id)||s.pendingChildNodes.some(p=>p.childId===id&&p.nodeId===node.id))continue;
        if(joinedAge>node.age+1)continue;
        // Older adopted children do not receive missed infant scenes.
        if(node.id==="birthday-choice"&&age>2)continue;
        if(node.id==="enlightenment"&&age>10)continue;
        if(node.id==="aspiration"&&age>=18)continue;
        s.pendingChildNodes.push({id:`child-node:${id}:${node.id}`,childId:id,nodeId:node.id,createdMonth:month(s),status:"pending"});
      }
    }
  }
  function urgentChildEvent(s){
    captureChildNodes(s);
    if(month(s)-(s.lastChildNodeShownMonth??-999)<4)return null;
    for(const pending of s.pendingChildNodes.filter(p=>p.status==="pending")){
      const child=s.householdMembers?.[pending.childId];
      if(!child){pending.status="closed";pending.reason="人物已离开家庭";continue;}
      const age=Math.floor(Math.max(0,month(s)-(child.birthMonth??month(s)))/12);
      if(child.childEventTitles?.includes(pending.nodeId)){pending.status="resolved";continue;}
      if(age>=18){pending.status="closed";pending.reason="已成年";continue;}
      const event=childEvent(s,child,pending.nodeId);
      if(event){event.pendingChildNodeId=pending.id;return event;}
      const recap=pending.nodeId==="birthday-choice"?"周岁时的小事已过去，家人仍记得孩子最爱翻看什么。":pending.nodeId==="enlightenment"?"这些年家里忙碌，启蒙稍晚，如今可以从孩子现在喜欢的事入手。":pending.nodeId==="aspiration"?"孩子的志向渐渐清楚，想与你认真谈谈下一步。":"临近成年，孩子想自己试一条路。";
      const choice={id:"recap",label:"听孩子说说现在的打算",result:`${child.name}说出了眼下最想学的事，你们约好往后再谈。`,effects:{},familyAction:{relation:1,interest:child.childInterests?.[0]??"家业",memory:"曾与你谈过自己的志向"}};
      return attachActors(s,{id:`child-recap-${pending.id}`,category:"家庭近况",title:`${child.name}的近况`,description:recap,childSceneId:pending.nodeId,pendingChildNodeId:pending.id,actorScope:"child",actorIds:[child.id],selectedActorId:child.id,options:[choice]});
    }
    return null;
  }
  function household(s){
    const adultChild=Object.values(s.householdMembers??{}).find(m=>m.role==="child"&&m.age>=18&&month(s)-(m.lastAdultEchoMonth??-999)>=24);
    if(adultChild&&Math.random()<0.2){
      return attachActors(s,{id:`adult-child-echo-${adultChild.id}-${s.demoYear}`,category:"家书",title:`${adultChild.name}的近况`,description:`${adultChild.name}来信说近来正${adultChild.adultOutcome??"寻找自己的方向"}，还问起家中的事。`,actorScope:"child",actorIds:[adultChild.id],selectedActorId:adultChild.id,options:[
        {id:"reply",label:"回信说说家中的近况",result:`你回信叮嘱${adultChild.name}照顾好自己。`,effects:{},familyAction:{relation:1,memory:"成年后仍保持书信往来"}},
        {id:"keep",label:"收好来信，待有空再回",result:`你把${adultChild.name}的信收在箱中，暂未回音。`,effects:{},familyAction:{relation:0,memory:"成年后曾寄来家书"}}
      ]});
    }
    const members=Object.values(s.householdMembers??{}).filter(m=>m.id!==s.activeProtagonistId&&(m.role!=="child"||m.age<18));
    if(!members.length)return null;
    const actorIds=members.map(m=>m.id).sort((a,b)=>(s.attentionDebt[b]??0)-(s.attentionDebt[a]??0));
    for(const id of actorIds){
      const child=s.householdMembers[id];
      if(child?.role==="child"){
        const event=childEvent(s,child);
        if(event)return event;
      }
    }
    const spouse=members.find(member=>member.id===s.spouseId);
    if(spouse)actorIds.splice(0,actorIds.length,spouse.id);
    else if(actorIds.every(id=>s.householdMembers[id]?.role==="child"))return null;
    return attachActors(s,{id:"hearth-"+s.demoYear,category:"家庭",title:"檐下半日",description:"忙完家务，家里有人想与你坐一坐。",actorScope:"household",actorSelectionMode:"choose",actorIds,options:[
      {id:"family",label:"留半日相伴",result:"这半日的陪伴被记在心里。",effects:{}},
      {id:"stability",label:"先做完手头的活",result:"你先安顿好手上的家事。",effects:{}}]});
  }
  function record(s,e,o){
    const id=e.selectedActorId;
    const tagMap={"求学":"study","经商":"business","务农":"farming","人情":"social","人物":"social","家庭":"family","疾病":"stability","资产":"business"};
    const key=o.tendency??(o.id==="stability"?"stability":o.id==="family"?"family":e.tags?.map(tag=>tagMap[tag]).find(Boolean));
    noteTendency(s,key);
    if(!id)return [];
    s.actorEventHistory.push({id,event:e.id,choice:o.id,month:month(s)});
    for(const k of Object.keys(s.householdMembers))s.attentionDebt[k]=k===id?0:(s.attentionDebt[k]??0)+1;
    const notices=[];
    if(o.familyAction){
      const m=s.householdMembers[id];
      if(!m)return notices;
      if(e.id?.startsWith("adult-child-echo-"))m.lastAdultEchoMonth=month(s);
      m.relationshipWithProtagonist=(m.relationshipWithProtagonist??0)+(o.familyAction.relation??0);
      s.relationshipHearts[id]=relationshipValueToHearts(m.relationshipWithProtagonist);
      if(o.familyAction.ability){m.childAbilities??={};m.childAbilities[o.familyAction.ability]=Math.min(100,(m.childAbilities[o.familyAction.ability]??0)+1);}
      if(o.familyAction.interest){m.childInterests??=[];if(!m.childInterests.includes(o.familyAction.interest))m.childInterests.push(o.familyAction.interest);}
      if(e.childSceneId==="aspiration")m.childWish={interest:o.familyAction.interest??m.childInterests?.[0]??null,choice:o.id,month:month(s)};
      const memory={id:e.id,month:month(s),text:o.familyAction.memory};
      (m.memories??=[]).push(memory);
      const discovered=window.PersonalityEngine?.discover(m,o.familyAction.memory,{child:true});
      if(discovered)notices.push(`从这次经历里，你看见${m.name}${discovered}的一面。`);
      (m.childEventTitles??=[]).push(e.childSceneId??e.title);
      if(e.pendingChildNodeId){const node=s.pendingChildNodes?.find(p=>p.id===e.pendingChildNodeId);if(node){node.status="resolved";node.resolvedMonth=month(s);s.lastChildNodeShownMonth=month(s);}}
      notices.push(`${m.name}记住了这件事。`);
    }
    if(o.id==="family"&&!o.familyAction){
      const m=s.householdMembers[id];
      (m.memories??=[]).push({month:month(s),text:"曾在檐下一起度过半日"});
      if(m.role==="child")m.relationshipWithProtagonist=(m.relationshipWithProtagonist??0)+1;
      else if(id===s.spouseId)window.SocialEngine.changeRelation(s,id,1,"伴侣");
    }
    if(e.id?.startsWith("hearth-")&&o.id==="stability"){
      const member=s.householdMembers[id];
      (member.memories??=[]).push({month:month(s),text:"那年你先处理了家中急事"});
    }
    return notices;
  }
  function giftChild(s,childId,item){
    const child=s.householdMembers?.[childId];
    if(child?.role!=="child")return {ok:false,message:"当前没有这位家庭成员。"};
    if((child.age??0)>=18)return {ok:false,message:"孩子已成年，童年培养到此为止；往后仍可在家族树中查看近况。"};
    migrate(s);
    const year=Math.floor(month(s)/12);
    const previous=s.giftHistory.filter(entry=>entry.personId===childId&&entry.year===year);
    const repeated=previous.some(entry=>entry.category===item.category);
    const full=previous.length<2;
    const growth={book:"intelligence",tool:"diligence",seed:"diligence",food:"vitality",gift:"charm"}[item.category];
    const gain=full?(repeated?1:2):0;
    child.relationshipWithProtagonist=(child.relationshipWithProtagonist??0)+gain;
    s.relationshipHearts[childId]=relationshipValueToHearts(child.relationshipWithProtagonist);
    if(growth&&gain)child.childAbilities[growth]=Math.min(100,(child.childAbilities[growth]??0)+1);
    (child.memories??=[]).push({month:month(s),text:`你送过${item.name}`});
    s.giftHistory.push({personId:childId,itemId:item.id,category:item.category,year,month:month(s)});
    noteTendency(s,"family");
    return {ok:true,message:gain?`${child.name}高兴地收下${item.name}，后来还常常提起这份礼物。`:`${child.name}收下${item.name}。比起反复送礼，孩子更盼着你抽空陪伴。`};
  }
  function interactChild(s,childId,action){
    const child=s.householdMembers?.[childId];
    if(child?.role!=="child")return {ok:false,message:"找不到这位孩子。"};
    if((child.age??0)>=18)return {ok:false,message:"孩子已经成年，不再进行童年培养。"};
    const year=Math.floor(month(s)/12);
    const used=(child.interactions??[]).filter(entry=>entry.year===year);
    if(used.length>=2)return {ok:false,message:"今年已陪孩子做过两次特别安排，往后仍可在日常事件中相处。"};
    if(used.some(entry=>entry.action===action))return {ok:false,message:"这项安排今年已经做过。"};
    const tuition=action==="tutor"?1000:0;
    if(tuition && s.moneyWen<tuition)return {ok:false,message:"现银不足，暂时请不起先生。"};
    if(tuition){
      s.moneyWen=window.MoneyUtils.clampWen(s.moneyWen-tuition);
      window.EconomyEngine.syncMoney(s);
      window.EconomyEngine.recordLedger(s,{type:"family",year:s.demoYear,month:s.economy.calendar.month,absoluteMonth:month(s),label:"孩子启蒙",lines:[{label:"请先生指点",amount:-tuition}],income:0,expense:tuition,net:-tuition});
    }
    child.interactions??=[];
    child.interactions.push({action,year,month:month(s)});
    const ability=action==="tutor"?"intelligence":action==="play"?"vitality":"charm";
    child.childAbilities[ability]=Math.min(100,(child.childAbilities[ability]??0)+1);
    child.relationshipWithProtagonist=(child.relationshipWithProtagonist??0)+(action==="tutor"?1:2);
    s.relationshipHearts??={};
    s.relationshipHearts[childId]=relationshipValueToHearts(child.relationshipWithProtagonist);
    const text=action==="tutor"?"请先生指点孩子":action==="play"?"一起玩耍半日":"认真听孩子说话";
    (child.memories??=[]).push({month:month(s),text});
    noteTendency(s,"family");
    return {ok:true,message:`你与${child.name}${text}。这段经历留在了彼此心里。`};
  }
  window.FamilyLife={migrate,personal,household,captureChildNodes,urgentChildEvent,record,eligibleActors,attachActors,successChance,relationshipValueToHearts,renderHeartMeter,giftChild,interactChild,leadingTendency,noteTendency,livelihoodConfig};
})();
