(function () {
  const labels = { farming: '务农', learning: '读书', trade: '经商', community: '经营人脉', rest: '休养与家事' };
  const month = s => s.economy?.calendar?.monthsElapsed ?? 0;
  const money = n => window.MoneyUtils.formatWen(n);
  function migrate(s) {
    s.focusHistory = Array.isArray(s.focusHistory) ? s.focusHistory : [];
    s.focusPlan ??= null;
    if (!s.focusPlan && labels[s.annualFocus] && (s.activeEventResolved || s.eventSchedule?.stageState !== 'year_start_focus')) {
      s.focusPlan = { year: s.demoYear, focus: s.annualFocus, branch: 'legacy', selectedMonth: month(s), chosen: s.age <= 21, completed: false };
    }
  }
  function inspect(s, focus) {
    const farm = window.FarmEngine?.migrate(s);
    const batches = (farm?.batches ?? []).filter(b => !b.harvested);
    const mature = batches.find(b => window.FarmEngine.stage(b, month(s)) === 'mature');
    const growing = batches.find(b => window.FarmEngine.stage(b, month(s)) !== 'mature');
    const acres = (window.FarmEngine?.owned(s) ?? 0) + (window.FarmEngine?.leased(s) ?? 0);
    const seeds = Object.values(farm?.seeds ?? {}).reduce((n, value) => n + value, 0);
    const rank = s.examProgress?.rankIndex ?? -1;
    const businesses = Object.values(s.assets ?? {}).filter(a => ['shop', 'workshop'].includes(a.type));
    const projects = Object.values(s.longProjects ?? {}).filter(p => p.status !== 'completed');
    const known = s.socialState?.knownIds ? (window.SocialEngine?.knownPeople(s) ?? []) : [];
    const children = Object.values(s.householdMembers ?? {}).filter(m => m.role === 'child' && m.age < 18);
    if (focus === 'farming') {
      if (mature) return { branch: 'harvest', title: '喜迎丰收', note: `${window.FarmEngine.crops[mature.cropId]?.name ?? '作物'}已经成熟；可安排收割`, batchId: mature.id };
      if (growing) return { branch: 'care', title: '精耕细作', note: '田里正在生长；照料可改善预计收成', batchId: growing.id };
      if (!acres) return { branch: 'no-land', title: '寻田谋生', note: `尚无可耕田地；首亩约${money(window.FarmEngine.landUnitPrice(s))}，也可租田或帮耕` };
      if (!seeds) return { branch: 'no-seeds', title: '备耕置种', note: `${acres}亩田空着；寻找种子或托人照看` };
      return { branch: 'ready', title: '春耕播种', note: `有${acres}亩田与${seeds}份种子；可从行囊播种` };
    }
    if (focus === 'learning') {
      const next = window.ExamEngine?.ranks?.[rank + 1];
      return next ? { branch: 'exam', title: rank < 0 ? '拜师求学' : `准备${next.name}`, note: `现有${s.examProgress?.rank ?? '无功名'}；积累才学并争取${next.name}机会` }
        : { branch: 'scholar', title: '仕途与讲学', note: '已有较高功名；讲学、著书与引荐更受重视' };
    }
    if (focus === 'trade') {
      if (businesses.length >= 2) return { branch: 'manage', title: '扩大经营', note: `${businesses.length}份产业在手；可改善周转并寻找管事` };
      if (projects.length) return { branch: 'route', title: '拓展商路', note: `${projects.length}项合作在途；争取新订单与客源` };
      if (businesses.length) return { branch: 'business', title: '改善经营', note: '已有店铺或作坊；照看经营与熟客' };
      if ((s.moneyWen ?? 0) < 3000) return { branch: 'low-capital', title: '小本谋生', note: '本金不多；先找低成本差事与合伙机会' };
      return { branch: 'first-trade', title: '寻找第一笔买卖', note: '尚无产业；先看行情，再决定是否投入' };
    }
    if (focus === 'community') {
      if (!known.length) return { branch: 'neighbors', title: '走访乡邻', note: '熟人尚少；多参加乡里往来' };
      if (s.spouseId || Object.values(s.relationships ?? {}).some(r => ['mutual', 'considering', 'engaged'].includes(r.romanceStatus))) return { branch: 'affection', title: '相处与往来', note: '亲近之人需要陪伴，也可结识新朋友' };
      if (rank >= 0) return { branch: 'peers', title: '结识同科', note: '已有功名；同窗和地方人士可能带来引荐' };
      if (businesses.length || projects.length) return { branch: 'business-network', title: '拓展商圈', note: '已有买卖往来；可寻找合作伙伴' };
      return { branch: 'friends', title: '增进交情', note: `${known.length}位熟人在册；继续来往可获得帮助` };
    }
    if (s.householdMembers?.protagonist?.disease) return { branch: 'ill', title: '调养身体', note: '眼下有病在身；静养有助恢复' };
    if (s.economy?.repairIncident || (s.assets?.home?.status && !['良好', '尚可'].includes(s.assets.home.status))) return { branch: 'repair', title: '整理家业', note: '屋舍需要照看；优先处理修缮' };
    if (children.length) return { branch: 'children', title: '陪伴子女', note: `${children.length}名未成年孩子在家；留出相处时间` };
    if (s.spouseId) return { branch: 'spouse', title: '共同料理家事', note: '与伴侣商量家中事务，维系亲近关系' };
    return { branch: 'quiet', title: '休整身心', note: '放慢脚步；今年患病风险较低' };
  }
  function choiceEvent(s) {
    migrate(s);
    return { id: `annual-focus-${s.demoYear}`, displayMode: 'inline', category: '年度方向', title: '这一年，想把心力放在哪里？', description: '选择方向会改变今年的机会；具体花费只在实际行动时支付。', options: Object.keys(labels).map(focus => {
      const info = inspect(s, focus);
      return { id: `focus-${focus}`, focus, focusBranch: info.branch, label: `${labels[focus]} · ${info.title}`, shortNote: info.note, result: `你决定先从${info.title}着手。年中会遇到与眼下情况相符的事。`, effects: { addFlags: [`focus:${focus}`] } };
    }) };
  }
  function infer(s) {
    const recent = (s.hiddenTendencies ?? []).filter(entry => month(s) - entry.month <= 24);
    const scores = { farming: 0, learning: 0, trade: 0, community: 0, rest: .1 };
    for (const entry of recent) scores[({ farming: 'farming', study: 'learning', business: 'trade', social: 'community', family: 'rest', stability: 'rest' })[entry.key] ?? 'rest'] += 2;
    for (const experience of (s.experiences ?? []).slice(-6)) {
      const label = experience.label ?? '';
      if (/田|耕|收成/.test(label)) scores.farming += .25;
      if (/读书|科举|应试|书院/.test(label)) scores.learning += .25;
      if (/买卖|商路|经商|合伙/.test(label)) scores.trade += .25;
      if (/相识|帮助|来往|朋友/.test(label)) scores.community += .25;
      if (/家事|伴侣|孩子|休养/.test(label)) scores.rest += .25;
    }
    if (window.FarmEngine?.owned(s) + window.FarmEngine?.leased(s)) scores.farming += 1;
    if ((s.examProgress?.rankIndex ?? -1) >= 0 || (s.intellect ?? 0) >= 35) scores.learning += 1;
    if (Object.values(s.assets ?? {}).some(a => ['shop', 'workshop'].includes(a.type)) || Object.values(s.longProjects ?? {}).some(p => p.status !== 'completed')) scores.trade += 1;
    if ((s.socialState?.knownIds?.length ?? 0) >= 2) scores.community += 1;
    if (s.spouseId || s.childIds?.length || s.householdMembers?.protagonist?.disease) scores.rest += 1;
    if (s.careerId) {
      const job = window.CareerEngine?.careers.find(c => c.id === s.careerId);
      if (job) scores[({ farming: 'farming', intellect: 'learning', commerce: 'trade', charm: 'community' })[job.stat] ?? 'rest'] += 1;
    }
    const recentChoice = s.focusHistory?.at(-1)?.focus;
    if (recentChoice) scores[recentChoice] += 1;
    return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  }
  function activate(s, focus, branch, chosen = true) {
    migrate(s);
    const plan = { year: s.demoYear, focus, branch, selectedMonth: month(s), chosen, completed: false };
    s.focusPlan = plan;
    s.focusHistory.push({ ...plan });
    s.focusHistory = s.focusHistory.slice(-24);
    return `${labels[focus]}：${inspect(s, focus).note}。相关剧情会在今年出现。`;
  }
  function makeEvent(s, title, description, focus, options) {
    return { id: `focus-scene:${s.demoYear}:${focus}`, category: labels[focus], title, description, tags: { farming: ['务农'], learning: ['求学'], trade: ['经商'], community: ['人情'], rest: ['家庭'] }[focus], options,
      schedulerMeta: { type: 'system', primaryTag: labels[focus], variantId: s.focusPlan?.branch ?? 'current', participant: null } };
  }
  const option = (id, label, result, action, extra = {}) => ({ id, label, result, effects: {}, specialAction: { type: `focus-${action}`, ...extra } });
  function guaranteedEvent(s) {
    if (!s.focusPlan || s.focusPlan.year !== s.demoYear || s.focusPlan.completed) return null;
    const focus = s.focusPlan.focus, info = inspect(s, focus);
    if (focus === 'farming') {
      if (info.branch === 'no-land') return makeEvent(s, '田边问路', '牙人开出田价，邻村也缺帮耕的人手。你可以先选一条路。', focus, [
        option('buy', `购买首亩薄田 · ${money(window.FarmEngine.landUnitPrice(s))}`, '你核对了田契与价钱。', 'buy-land'),
        option('rent', `租1亩一年 · ${money(window.FarmEngine.rentQuote(1, 1))}`, '你向田主预付了一年租金。', 'rent-land'),
        option('help', '替人帮耕，挣一份工钱', '你替邻家整畦、除草，按日领了工钱。', 'help-farm'),
        option('leave', '先去做别的事', '这次没有取得田地，也没有扣款。', 'none'),
      ]);
      if (info.branch === 'no-seeds') return makeEvent(s, '春畦待种', '田已经空出来，货郎带着种子路过；邻里也愿借出一点。', focus, [
        option('buy-seed', `向货郎买青菜种 · ${money(window.FarmEngine.crops.greens.seedWen)}`, '你当面点清种子，收进行囊。', 'buy-seed'),
        option('ask-seed', '向邻里讨一份种', '邻里匀出一份青菜种，嘱咐你种得好时再来讲讲。', 'ask-seed'),
        option('delegate', '暂托邻人照看空田', '邻人应下代看空田，田里没有因此凭空长出作物。', 'delegate'),
      ]);
      if (info.branch === 'ready') return makeEvent(s, '播种时节', '种子已经在行囊，田也空着。你可以自己决定何时下种。', focus, [option('go-seeds', '去行囊挑选种子', '你带上种子，查看可以使用的田亩。', 'open-inventory'), option('wait', '再看一看天时', '你将种子好好收起，等合适的时机。', 'none')]);
      if (info.branch === 'care') return makeEvent(s, '田渠水浅', '田渠水位低了些，幼苗还在长。你可以亲自疏渠，或请人帮忙。', focus, [
        { ...option('dig', '亲自疏通田渠', '你清掉淤泥，田水重新缓缓流过苗根。', 'care', { batchId: info.batchId, bonus: .15 }), skillCheck: { stat: 'farming', suggested: 25, baseChance: .72 }, failureResult: '田渠疏通了些，但水流仍不够稳。', failureEffects: {} },
        option('hire', `雇人引水 · ${money(300)}`, '邻里帮你把水引到田头。', 'care', { batchId: info.batchId, bonus: .15, costWen: 300 }),
        option('ask', '请教老农', '老农教你在田埂留浅槽，少走了弯路。', 'care', { batchId: info.batchId, bonus: .1 }),
        option('wait', '顺其自然', '你记下水位变化，暂时没有额外投入。', 'none'),
      ]);
      const situation = window.FarmEngine.harvestEncounter(s, info.batchId);
      const descriptions = { ordinary: '天气平稳，田里的作物已经成熟。', bumper: '田里的穗实比往年饱满，收割时节到了。', storm: '天边乌云渐近，得赶在暴雨前收割。', birds: '鸟兽在田边出没，成熟作物需要尽快收下。', neighbors: '邻里正好经过田头，愿意来搭把手。', quality: '这批作物品相出众，收割时需多加留心。' };
      return makeEvent(s, '收成在望', descriptions[situation], focus, [
        option('harvest', '亲自组织收割', '你下田安排收割，仔细照看成熟作物。', 'harvest', { batchId: info.batchId, method: 'self' }),
        ...(situation === 'ordinary' ? [] : [option('hire', `雇人抢收 · ${money(300)}`, '有人帮你及时收妥庄稼。', 'harvest', { batchId: info.batchId, method: 'hire' }), option('neighbors', '请邻里搭把手', '乡邻帮你运回收成，你记下这份人情。', 'harvest', { batchId: info.batchId, method: 'neighbors' })]),
        option('normal', '照常收割', '你按平日的办法收下庄稼。', 'harvest', { batchId: info.batchId, method: 'normal' }),
        option('later', '稍后到田产收获', '庄稼仍在田里，等你亲自去收。', 'none'),
      ]);
    }
    if (focus === 'learning') {
      const exam = window.ExamEngine?.nextEvent(s);
      if (exam) return exam;
      if (info.branch === 'scholar') {
        const appointment = window.CareerEngine?.nextEvent(s);
        if (appointment) return appointment;
      }
      return makeEvent(s, info.title, '先生摊开旧卷，邀你把疑难处逐条讲清。', focus, [option('study', '与先生核对旧卷', '你把错处重新誊写，才学更扎实了。', 'study'), option('teach', '把所学讲给后辈听', '讲到一半，你也发现自己尚有不明白之处。', 'study')]);
    }
    if (focus === 'trade') return makeEvent(s, info.title, info.branch === 'low-capital' ? '货栈缺人核对短途货单，工钱虽少，却能摸清行情。' : '货栈传来新报价，熟客也问起你是否愿意多接一单。', focus, [
      { ...option('work', '先帮货栈核账，领取工钱', '你核过货单，拿到约定工钱，也记下新的行情。', 'trade-work'), skillCheck: { stat: 'commerce', suggested: 25, baseChance: .7 }, failureResult: '有一处货单对不上，货栈只付了部分工钱。', failureEffects: {} },
      option('market', '去市集看看货价', '你到市集逐项查看报价，是否买卖由你决定。', 'open-market'),
      ...(Object.values(s.assets ?? {}).some(a => ['shop', 'workshop'].includes(a.type)) ? [option('improve', '整理店铺与熟客订单', '你把交货日期写清，几位熟客愿意继续往来。', 'improve-business')] : []),
      ...(Object.values(s.longProjects ?? {}).some(p => p.status === 'active' && (p.type !== 'tradeRoute' || p.outcomeWen === undefined)) ? [option('project', '与合作人核对在途项目', '你与合作人逐项确认货期，接下来的周转更稳妥。', 'support-project')] : []),
    ]);
    if (focus === 'community') {
      const people = s.socialState?.knownIds ? (window.SocialEngine?.knownPeople(s) ?? []) : [];
      const preferred = info.branch === 'business-network' ? people.find(({ person }) => /商|账|货/.test(person.occupation ?? '')) : info.branch === 'peers' ? people.find(({ person }) => /书|先生|文书/.test(person.occupation ?? '')) : null;
      const person = (preferred ?? people[0])?.person;
      const scene = makeEvent(s, info.title, person ? `${person.name}邀你同去走访，路上恰好能把近况说开。` : '乡里有人邀你同去走访，路上恰好能结识新朋友。', focus, [option('visit', '登门走访', '你认真听完近况，也答应以后互通消息。', 'visit', { personId: person?.id }), option('help', '帮忙处理一件小事', '你替对方解决了眼前的小难处，交情更近了些。', 'visit', { personId: person?.id }), option('leave', '改日再见', '你礼貌说明缘由，往来仍可继续。', 'none')]);
      scene.options[1].skillCheck = { stat: 'charm', suggested: 25, baseChance: .7 };
      scene.options[1].failureResult = '事情没能完全办妥，你仍与对方说清了难处。';
      scene.options[1].failureEffects = {};
      if (person) { scene.personProfileId = person.id; scene.schedulerMeta.participant = person.name; scene.schedulerMeta.participantId = person.id; }
      return scene;
    }
    return makeEvent(s, info.title, info.branch === 'ill' ? '药汤尚温，家人劝你先把身体养好。' : '家中事务渐多，趁今日空闲可以一起理顺。', focus, [option('rest', info.branch === 'ill' ? '安心调养' : '整理家事', info.branch === 'ill' ? '你照嘱休息，身体恢复得快了一些。' : '你理顺家中杂事，接下来可以从容些。', 'rest'), ...(info.branch === 'repair' ? [option('repair', '查看房屋修缮', '你查看屋舍损坏处，实际修缮费用会单独确认。', 'open-home')] : []), ...(s.spouseId ? [option('spouse', '与伴侣商量', '你们把各自的难处说开，约好分担家事。', 'spouse')] : []), ...(Object.values(s.householdMembers ?? {}).some(m => m.role === 'child' && m.age < 18) ? [option('children', '去家族树陪伴孩子', '你留出时间与孩子相处，具体互动由你选择。', 'open-family')] : [])]);
  }
  function ledger(s, label, amount) { window.EconomyEngine.recordLedger(s, { type: 'focus', year: s.demoYear, month: s.economy.calendar.month, absoluteMonth: month(s), label, lines: [{ label, amount }], income: Math.max(0, amount), expense: Math.max(0, -amount), net: amount }); }
  function applyAction(s, action) {
    const farm = window.FarmEngine;
    if (action.type === 'focus-none') return ['今年仍可照常安排其他事务。'];
    if (action.type === 'focus-buy-land') return [farm.buyLand(s, 1, farm.landUnitPrice(s)).message];
    if (action.type === 'focus-rent-land') return [farm.rent(s, 1, 1).message];
    if (action.type === 'focus-help-farm' || action.type === 'focus-trade-work') {
      const wage = action.type === 'focus-help-farm' ? 350 : action.failed ? 150 : 300;
      s.moneyWen += wage; window.EconomyEngine.syncMoney(s); ledger(s, action.type === 'focus-help-farm' ? '替人帮耕工钱' : '货栈核账工钱', wage);
      const stat = action.type === 'focus-help-farm' ? 'farming' : 'commerce'; s[stat] = Math.min(100, (s[stat] ?? 0) + 1);
      return [`领得工钱${money(wage)}，${stat === 'farming' ? '务农' : '经商'}经验小幅增长。`];
    }
    if (action.type === 'focus-buy-seed' || action.type === 'focus-ask-seed') {
      const cost = action.type === 'focus-buy-seed' ? farm.crops.greens.seedWen : 0;
      if (s.moneyWen < cost) return ['现银不足，尚未购得种子。'];
      s.moneyWen -= cost; window.EconomyEngine.syncMoney(s); if (cost) ledger(s, '购买青菜种子', -cost);
      farm.grantSeeds(s, 'greens', 1, cost, cost ? '临时种子商贩' : '邻里赠种');
      return [`青菜种子1份已收入行囊${cost ? `，支付${money(cost)}` : '，这是邻里赠种'}。`];
    }
    if (action.type === 'focus-delegate') return [farm.owned(s) ? '自有空田继续按原有托管规则结算；没有生成作物。' : '租田暂时空着，不产生收成；可以以后购种再播。'];
    if (action.type === 'focus-open-inventory' || action.type === 'focus-open-market' || action.type === 'focus-open-family' || action.type === 'focus-open-home') return [action.type === 'focus-open-market' ? '市集报价已经备好，实际交易再付款。' : action.type === 'focus-open-family' ? '请在家族树选择孩子并完成互动。' : action.type === 'focus-open-home' ? '请查看房屋状态，再决定是否支付修缮费用。' : '请在行囊选择种子与播种亩数。'];
    if (action.type === 'focus-care') {
      const batch = farm.migrate(s).batches.find(b => b.id === action.batchId && !b.harvested && farm.stage(b, month(s)) !== 'mature');
      if (!batch || s.moneyWen < (action.costWen ?? 0)) return ['田况或银钱已变化，本次没有扣款。'];
      if (action.costWen) { s.moneyWen -= action.costWen; window.EconomyEngine.syncMoney(s); ledger(s, '雇人引水', -action.costWen); }
      batch.careBonus = Math.max(batch.careBonus ?? 0, action.failed ? .05 : (action.bonus ?? 0)); batch.careYear = s.demoYear;
      batch.disasterMitigation = Math.max(batch.disasterMitigation ?? 0, action.failed ? .05 : .15);
      s.farming = Math.min(100, (s.farming ?? 0) + 1);
      return [`精心照料；这批${farm.crops[batch.cropId].name}预计收成+${Math.round(batch.careBonus * 100)}%，遇到缺水也会少受些损失。`];
    }
    if (action.type === 'focus-harvest') {
      const method = action.method ?? (action.costWen ? 'hire' : action.bonus ? 'neighbors' : 'self');
      return [farm.settleHarvest(s, action.batchId, method).message];
    }
    if (action.type === 'focus-study') { s.intellect = Math.min(100, (s.intellect ?? 0) + 1); return ['这一回核卷让才学增长；后续考试仍须按资格报名。']; }
    if (action.type === 'focus-improve-business') { s.focusBusinessBonusUntil = Math.max(s.focusBusinessBonusUntil ?? 0, month(s) + 12); s.commerce = Math.min(100, (s.commerce ?? 0) + 1); return ['熟客订单理顺，接下来一年的店铺与作坊收益小幅提高。']; }
    if (action.type === 'focus-support-project') {
      const project = Object.values(s.longProjects ?? {}).find(p => p.status === 'active' && (p.type !== 'tradeRoute' || p.outcomeWen === undefined));
      if (!project) return ['在途项目已经结束，这次没有形成新的合约收益。'];
      project.focusSupportUntil = Math.max(project.focusSupportUntil ?? 0, month(s) + 12);
      if (project.type === 'tradeRoute' && project.outcomeWen === undefined) project.focusNegotiated = true;
      if (project.type === 'partnership' && s.assets?.[project.assetId]) s.assets[project.assetId].focusPartnerBonusUntil = Math.max(s.assets[project.assetId].focusPartnerBonusUntil ?? 0, month(s) + 12);
      project.history ??= []; project.history.push({ id: `focus-support:${s.demoYear}:${project.id}`, month: month(s), text: '你与合作人核对了交货日期和沿途报价。' });
      s.commerce = Math.min(100, (s.commerce ?? 0) + 1);
      return [`${project.name}已核对；后续供货回款或商路风险会按这次准备计算。`];
    }
    if (action.type === 'focus-visit') {
      let personId = action.personId;
      if (!personId) {
        const candidate = window.SOCIAL_DATA?.peoplePool?.find(person => !s.relationships?.[person.id]);
        if (candidate) { const relation = window.SocialEngine.introducePerson(s, candidate.id, 1); if (relation) personId = candidate.id; }
      }
      if (personId) { window.SocialEngine.changeRelation(s, personId, action.failed ? 0 : 1); window.SocialEngine.addMemory(s, personId, `focus-visit:${s.demoYear}`, '曾一同走访乡邻', 1); }
      s.connections = Math.min(100, (s.connections ?? 0) + 1);
      return [personId ? `认识并走近了${s.socialPeople?.[personId]?.name ?? '这位乡邻'}；人脉与后续往来机会有所增加。` : '乡里往来更熟络，人脉与引荐机会有所增加。'];
    }
    if (action.type === 'focus-rest') { const illness = s.householdMembers?.protagonist?.disease; if (illness) illness.remainingMonths = Math.max(1, illness.remainingMonths - 1); else s.diligence = Math.min(100, (s.diligence ?? 0) + 1); return [illness ? '静养使恢复时间缩短约一个月。' : '家务理顺，今年仍享有较低的患病风险。']; }
    if (action.type === 'focus-spouse') { if (s.relationships?.[s.spouseId]) window.SocialEngine.changeRelation(s, s.spouseId, 1); return ['你与伴侣的亲密度小幅增加，家事也有了分工。']; }
    return [];
  }
  function yearEnd(s) { return { result: s.focusPlan?.year === s.demoYear && s.focusPlan.completed ? `这一年你围绕${labels[s.focusPlan.focus]}做了具体安排，收支与收获均已按实际行动入账。` : '这一年的收支与经历已经记入账本。', effects: {} }; }
  window.FocusEngine = { labels, migrate, inspect, choiceEvent, infer, activate, guaranteedEvent, applyAction, yearEnd };
})();
