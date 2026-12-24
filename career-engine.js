(function () {
  const careers = [
    { id: "craftsperson", name: "手艺人", tier: 0, stat: "diligence", minimum: 30, monthlyIncome: 620, text: "工坊请你接下一批需要细心打磨的活。" },
    { id: "bookkeeper", name: "账房", tier: 0, stat: "commerce", minimum: 24, monthlyIncome: 660, text: "商号请你帮忙核对货单与账目。" },
    { id: "shop-manager", name: "商号掌柜", tier: 0, stat: "commerce", minimum: 35, monthlyIncome: 720, asset: "shop", text: "商号愿把一条新商路交你照看。" },
    { id: "estate-steward", name: "田庄管事", tier: 0, stat: "farming", minimum: 30, monthlyIncome: 640, text: "邻村田主请你安排农时与雇工。" },
    { id: "local-clerk", name: "地方吏员", tier: 0, stat: "intellect", minimum: 35, monthlyIncome: 700, text: "县衙缺人整理旧册，熟识的吏员提起了你。" },
    { id: "community-notable", name: "乡里名人", tier: 0, stat: "charm", minimum: 35, monthlyIncome: 600, reputation: 8, text: "乡邻推举你协调渡口轮值。" },
    { id: "teaching-assistant", name: "教谕助手", tier: 1, stat: "intellect", minimum: 36, monthlyIncome: 690, text: "先生请你协助教导初学的孩子。" },
    { id: "copy-editor", name: "书坊抄校", tier: 1, stat: "intellect", minimum: 25, monthlyIncome: 680, text: "书坊收到一批旧稿，托你校对。" },
    { id: "private-tutor", name: "私塾先生", tier: 2, stat: "intellect", minimum: 35, monthlyIncome: 760, text: "乡里几户人家商量请你开塾授课。" },
    { id: "academy-assistant", name: "书院助教", tier: 2, stat: "intellect", minimum: 43, monthlyIncome: 800, text: "先生向书院举荐你协助讲学。" },
    { id: "county-scribe", name: "县衙书吏", tier: 2, stat: "intellect", minimum: 42, monthlyIncome: 820, reputation: 8, text: "县衙要核对田册，邀你试办一季。" },
    { id: "academy-lecturer", name: "书院讲师", tier: 3, stat: "intellect", minimum: 50, monthlyIncome: 1100, reputation: 12, text: "书院山长读过你的文章，请你登堂讲学。" },
    { id: "local-adviser", name: "地方幕僚", tier: 3, stat: "intellect", minimum: 50, monthlyIncome: 1160, reputation: 12, text: "地方官拿来一份棘手公文，请你先试着拟议。" },
    { id: "office-trainee", name: "官署见习", tier: 4, stat: "intellect", minimum: 65, monthlyIncome: 1450, reputation: 16, text: "府中官署请你试核往年案牍。" },
    { id: "capital-editor", name: "京中馆阁候补", tier: 4, stat: "intellect", minimum: 66, monthlyIncome: 1550, reputation: 20, text: "馆阁来函，邀请你协助校理典籍。" },
    { id: "county-magistrate", name: "地方官", tier: 5, stat: "intellect", minimum: 80, monthlyIncome: 2200, reputation: 24, text: "官署请你先审一桩乡里争议，再议正式任命。" },
    { id: "ministry-officer", name: "部院官员", tier: 5, stat: "intellect", minimum: 80, monthlyIncome: 2400, reputation: 30, text: "部院需要熟悉文书的人，先生递来了荐函。" },
    { id: "prefect", name: "知府", tier: 5, stat: "intellect", minimum: 60, monthlyIncome: 4800, reputation: 24, growthOnly: true },
    { id: "chief-minister", name: "朝廷重臣", tier: 5, stat: "intellect", minimum: 70, monthlyIncome: 11000, reputation: 35, growthOnly: true },
    { id: "chief-manager", name: "总掌柜", tier: 0, stat: "commerce", minimum: 50, monthlyIncome: 3000, reputation: 12, growthOnly: true },
    { id: "guild-leader", name: "商会会首", tier: 0, stat: "commerce", minimum: 65, monthlyIncome: 9500, reputation: 25, growthOnly: true },
    { id: "academy-head", name: "书院山长", tier: 3, stat: "intellect", minimum: 58, monthlyIncome: 3600, reputation: 18, growthOnly: true },
    { id: "great-scholar", name: "一代大儒", tier: 3, stat: "intellect", minimum: 72, monthlyIncome: 9000, reputation: 32, growthOnly: true },
    { id: "farm-overseer", name: "农庄总管", tier: 0, stat: "farming", minimum: 42, monthlyIncome: 1700, reputation: 8, growthOnly: true },
    { id: "agricultural-officer", name: "地方农官", tier: 0, stat: "farming", minimum: 55, monthlyIncome: 3300, reputation: 18, growthOnly: true },
    { id: "agriculture-commissioner", name: "劝农使", tier: 0, stat: "farming", minimum: 68, monthlyIncome: 8500, reputation: 30, growthOnly: true },
    { id: "craft-apprentice", name: "手艺学徒", tier: 0, stat: "diligence", minimum: 18, monthlyIncome: 600, text: "工坊正在招收愿意从量尺、打磨做起的学徒。", minAge: 15 },
    { id: "workshop-master", name: "工坊师傅", tier: 0, stat: "diligence", minimum: 45, monthlyIncome: 1800, reputation: 8, growthOnly: true },
    { id: "master-artisan", name: "一方名匠", tier: 0, stat: "diligence", minimum: 58, monthlyIncome: 3500, reputation: 18, growthOnly: true },
    { id: "imperial-artisan", name: "御用工匠", tier: 0, stat: "diligence", minimum: 72, monthlyIncome: 9500, reputation: 32, growthOnly: true },
    { id: "elder-adviser", name: "乡里顾问", tier: 0, stat: "charm", minimum: 0, monthlyIncome: 3200, minAge: 60, growthOnly: true },
  ];
  const paths = window.CAREER_GROWTH_DATA ?? {};
  const craftSpecialties = ['木匠', '玉匠', '绣师', '陶匠', '铁匠'];
  const monthOf = state => state.economy?.calendar?.monthsElapsed ?? 0;
  function routeFor(state) {
    if (!state.careerId) return null;
    if (state.careerId === 'elder-adviser') return state.careerAdviserRoute ?? null;
    const alias = { "local-clerk": "official", "local-adviser": "official", "office-trainee": "official", "ministry-officer": "official", "teaching-assistant": "study", "copy-editor": "study", "academy-assistant": "study" };
    return Object.entries(paths).find(([, path]) => path.jobs.includes(state.careerId))?.[0] ?? alias[state.careerId] ?? null;
  }
  function migrate(state) {
    const now = monthOf(state);
    state.careerHistory = Array.isArray(state.careerHistory) ? state.careerHistory : [];
    const latest = state.careerHistory.at(-1);
    state.careerClock ??= {
      firstEligibleMonth: Math.max(0, (state.age ?? 15) >= 15 ? 0 : now),
      lastOfferMonth: Number.isFinite(latest?.month) && latest?.careerId ? latest.month : null,
      unemployedSinceMonth: state.careerId ? null : (latest?.careerId === null && Number.isFinite(latest.month) ? latest.month : 0),
      guaranteeCooldownUntil: 0,
      rejectedWhileUnemployed: false,
      careerStartMonth: state.careerId && latest?.careerId === state.careerId ? latest.month : now,
      careerId: state.careerId ?? null,
    };
    const clock = state.careerClock;
    clock.firstEligibleMonth ??= 0;
    clock.lastOfferMonth = Number.isFinite(clock.lastOfferMonth) ? clock.lastOfferMonth : null;
    clock.guaranteeCooldownUntil ??= 0;
    clock.rejectedWhileUnemployed ??= false;
    if (clock.careerId !== (state.careerId ?? null)) {
      clock.careerId = state.careerId ?? null;
      clock.careerStartMonth = state.careerId ? now : null;
      clock.unemployedSinceMonth = state.careerId ? null : now;
    }
    if (!state.careerId) clock.unemployedSinceMonth ??= now;
    else clock.unemployedSinceMonth = null;
    state.careerMerit ??= {};
    state.careerAchievements ??= [];
    state.careerPendingConsequences ??= [];
    state.craftedSequence ??= 0;
    state.careerRetired ??= false;
    if (state.careerId && paths.craft.jobs.includes(state.careerId)) state.craftSpecialty ??= '木匠';
    return clock;
  }
  function guaranteeDue(state) {
    const clock = migrate(state), now = monthOf(state);
    if (state.careerRetired && !state.careerId) return false;
    if (now < clock.guaranteeCooldownUntil) return false;
    return (clock.lastOfferMonth ?? clock.firstEligibleMonth) <= now - 36
      || (!state.careerId && clock.unemployedSinceMonth <= now - 36);
  }
  const rankTier = state => Math.max(0, Number.isInteger(state.examProgress?.rankIndex) ? state.examProgress.rankIndex + 1 : window.ExamEngine.ranks.findIndex(r => r.title === state.examProgress?.rank) + 1);
  function monthlyIncomeFor(state) {
    const base = window.ECONOMY_CONFIG.monthly.protagonistIncome;
    if (!state.careerId) return base;
    const job = careers.find(entry => entry.id === state.careerId);
    if (!job) return Number.isSafeInteger(state.householdMembers?.protagonist?.baseMonthlyIncome)
      ? state.householdMembers.protagonist.baseMonthlyIncome : base;
    const latest = [...(state.careerHistory ?? [])].reverse().find(entry => entry.careerId === job.id);
    if (latest && Number.isSafeInteger(latest.monthlyIncome) && latest.monthlyIncome >= 0) return latest.monthlyIncome;
    return window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome;
  }
  function available(state) {
    const tier = rankTier(state);
    return careers.filter(job => !job.growthOnly && job.tier <= tier && (state.age ?? 15) >= (job.minAge ?? 15) && (state[job.stat] ?? 0) >= job.minimum
      && ((state.reputation ?? 0) >= (job.reputation ?? 0) || (tier >= 3 && (state.connections ?? 0) >= 5) || (tier >= 3 && job.tier === tier))
      && (!job.asset || Object.values(state.assets ?? {}).some(asset => asset.type === job.asset))
      && state.careerId !== job.id);
  }
  function nextEvent(state) {
    if (state.careerRetired && !state.careerId) return null;
    const month = monthOf(state), clock = migrate(state), guaranteed = guaranteeDue(state);
    const due = state.careerOpportunityDue && !state.careerOpportunityDue.offered && month <= state.careerOpportunityDue.dueMonth;
    if (!due && !guaranteed && month < (state.careerOfferCooldown ?? 0)) return null;
    let pool = available(state);
    if (!pool.length) return null;
    const tier = rankTier(state);
    if (due && pool.some(job => job.tier === tier)) pool = pool.filter(job => job.tier === tier);
    if (guaranteed && !due && !state.careerId) pool = pool.filter(job => job.tier <= 1);
    if (!pool.length) pool = available(state);
    if (state.careerId && !due) {
      const current = careers.find(job => job.id === state.careerId);
      const better = pool.filter(job => (window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome) > monthlyIncomeFor(state));
      if (better.length) pool = better;
      else return poachEvent(state, guaranteed);
    }
    const weighted = pool.map(job => ({ job, weight: (job.tier === tier ? 6 : job.tier === tier - 1 ? 3 : 1)
      * (state.hiddenTendencies?.some(entry => month - entry.month < 24 && entry.key === (job.stat === 'intellect' ? 'study' : job.stat === 'commerce' ? 'business' : 'farming')) ? 1.5 : 1)
      * (job.asset ? 1.4 : 1)
      * ((state.identityKey === "merchant-branch" && job.stat === "commerce") || (state.identityKey === "freeholder" && job.stat === "farming") || (["fallen-gentry", "poor-scholar"].includes(state.identityKey) && job.stat === "intellect") ? 1.3 : 1) }));
    let roll = Math.random() * weighted.reduce((sum, item) => sum + item.weight, 0);
    const job = weighted.find(item => (roll -= item.weight) <= 0)?.job ?? weighted.at(-1).job;
    if (due) state.careerOpportunityDue.offered = true;
    clock.lastOfferMonth = month;
    clock.lastOfferGuaranteed = guaranteed && !due;
    if (clock.lastOfferGuaranteed) clock.guaranteeCooldownUntil = month + 12;
    const wage = window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome;
    const currentWage = state.householdMembers?.protagonist?.baseMonthlyIncome ?? 500;
    const difference = wage - currentWage;
    const needsTrial = !guaranteed && job.tier >= 3 && (state.reputation ?? 0) < (job.reputation ?? 0) && (state.connections ?? 0) < 5;
    return { id: `career-${job.id}-${state.demoYear}`, category: "谋生机会", title: state.careerId ? `另一家邀你转任${job.name}` : `有人邀你做${job.name}`,
      description: `${job.text} 月薪${window.MoneyUtils.formatWen(wage)}，比当前月收入${difference >= 0 ? "增加" : "减少"}${window.MoneyUtils.formatWen(Math.abs(difference))}。接任将替换当前工作。`, actorScope: "protagonist",
      options: [
        ...(!needsTrial ? (paths.craft.jobs.includes(job.id) && !state.craftSpecialty
          ? craftSpecialties.map(specialty => ({ id: `accept-${specialty}`, label: `接任并学习${specialty}手艺`, hint: '把握：高', result: `你接下差事，开始钻研${specialty}手艺。`, effects: {}, specialAction: { type: 'career-accept', careerId: job.id, specialty } }))
          : [{ id: "accept-career", label: `接任${job.name}`, hint: "把握：高", result: "你把差事接下来，约定了首月交接的日子。", effects: {}, specialAction: { type: "career-accept", careerId: job.id } }]) : []),
        ...(job.tier >= 3 && (state.socialState?.knownIds?.length ?? 0) ? [{ id: "refer-career", label: "请熟人递荐书", result: "熟人答应替你递上荐书，回信须等些时日。", effects: {}, specialAction: { type: "career-referral", careerId: job.id } }] : []),
        ...(job.tier >= 2 ? [{ id: "try-career", label: "先试任一季", result: "对方留下了三个月的试任安排。", effects: {}, specialAction: { type: "career-trial", careerId: job.id } }] : []),
        { id: "decline-career", label: "婉拒，保留眼下的工作", result: "你谢过来人，仍照原来的步子营生。", effects: {}, specialAction: { type: "career-decline" } },
      ] };
  }
  function poachEvent(state, guaranteed = false) {
    const job = careers.find(entry => entry.id === state.careerId);
    if (!job || state.careerRetired) return null;
    const month = monthOf(state), clock = migrate(state);
    if (!guaranteed && month < (clock.lastPoachMonth ?? -Infinity) + 24) return null;
    const oldWage = monthlyIncomeFor(state);
    const route = routeFor(state), step = paths[route]?.jobs.indexOf(job.id) ?? -1;
    const cap = step < 0 ? 6000 : [1000, 2500, 6000, 15000, 15000][step] ?? 15000;
    const newWage = guaranteed ? oldWage : Math.min(cap, Math.round(oldWage * 1.12 / 10) * 10);
    if (!guaranteed && newWage <= oldWage) return null;
    clock.lastOfferMonth = month;
    clock.lastOfferGuaranteed = guaranteed;
    clock.lastPoachMonth = month;
    if (guaranteed) clock.guaranteeCooldownUntil = month + 12;
    return { id: `career-poach-${job.id}-${state.demoYear}`, category: guaranteed ? '同业邀约' : '挖角邀约', title: `另一处想请你担任${job.name}`,
      description: `有人看过你在${job.name}任上的实绩，愿以月俸${window.MoneyUtils.formatWen(newWage)}聘你；比现职每月${guaranteed ? '持平' : `增加${window.MoneyUtils.formatWen(newWage - oldWage)}`}。接任将替换原工作。`,
      options: [
        { id: 'poach-accept', label: '核清职责后转任', result: '你核对新旧职责，谈妥交接日，正式转任。', effects: {}, specialAction: { type: 'career-poach', careerId: job.id, monthlyIncome: newWage } },
        { id: 'poach-decline', label: '谢绝，留在现职', result: '你谢过对方，仍把眼下的工作做好。', effects: {}, specialAction: { type: 'career-decline' } },
      ] };
  }
  function referralEvent(state) {
    const referral = state.careerReferral;
    if (!referral || monthOf(state) < referral.dueMonth) return null;
    const job = careers.find(item => item.id === referral.careerId);
    if (!job) return null;
    return { id: `career-referral-result:${job.id}:${referral.startedMonth}`, category: '荐书回音', title: `${job.name}的回函`,
      description: `熟人递去荐书后，主管读过你的履历，愿让你正式面谈${job.name}的差事。`, options: [
        { id: 'referral-accept', label: '面谈并接任', result: '面谈后双方说定了交接日期。', effects: {}, specialAction: { type: 'career-accept', careerId: job.id, referral: true } },
        { id: 'referral-decline', label: '谢过引荐，暂不接任', result: '你谢过熟人，保留了现有营生。', effects: {}, specialAction: { type: 'career-referral-end' } },
      ] };
  }
  function trialEvent(state) {
    const trial = state.careerTrial;
    if (!trial || monthOf(state) < trial.dueMonth) return null;
    const job = careers.find(item => item.id === trial.careerId);
    if (!job) return null;
    return { id: `career-trial-result:${trial.careerId}:${trial.startedMonth}`, category: '工作试任', title: `${job.name}试任期满`, description: `三个月里，你照约处理了交给你的事务。如今对方请你决定是否正式接任。`, options: [
      { id: 'trial-accept', label: '正式接任', result: '你接下这份长久差事。', effects: {}, specialAction: { type: 'career-accept', careerId: job.id, trial: true } },
      { id: 'trial-leave', label: '结束试任', result: '你交还文书，回到原来的营生。', effects: {}, specialAction: { type: 'career-trial-end' } },
    ] };
  }
  function promotionCandidate(state) {
    const route = routeFor(state), path = paths[route], clock = migrate(state);
    if (!path) return null;
    const step = path.jobs.indexOf(state.careerId);
    if (step < 0 || step >= path.jobs.length - 1) return null;
    const next = careers.find(job => job.id === path.jobs[step + 1]);
    if (!next) return null;
    const tenure = monthOf(state) - (clock.careerStartMonth ?? monthOf(state));
    const merit = state.careerMerit[route] ?? 0;
    const years = step < 1 ? 2 : step < 2 ? 3 : 4;
    const skill = Math.max(next.minimum - 8, 30);
    const reputation = Math.max(0, (next.reputation ?? 0) - 4);
    const exceptional = tenure >= 12 && tenure < years * 12 && merit >= (2 + step * 2) * 2
      && (state[path.stat] ?? 0) >= next.minimum && (state.reputation ?? 0) >= (next.reputation ?? 0) + 5;
    if ((!exceptional && tenure < years * 12) || merit < 2 + step * 2 || (state[path.stat] ?? 0) < skill || (state.reputation ?? 0) < reputation || rankTier(state) < next.tier) return null;
    return { route, step, next, tenure, merit, exceptional };
  }
  function scenePool(state) {
    const route = routeFor(state), path = paths[route], candidate = promotionCandidate(state);
    if (!path || state.age < 36 || state.age > 79) return [];
    const step = path.jobs.indexOf(state.careerId);
    return path.scenes.filter(scene => {
      if (scene.kind === 'promotion') return Boolean(candidate);
      if (scene.kind === 'achievement') return step >= 2 && (state.careerMerit[route] ?? 0) >= 6 && !state.careerAchievements.some(entry => entry.route === route);
      if (scene.kind === 'identity') return step >= 1;
      return true;
    }).map(scene => {
      const specialty = state.craftSpecialty ?? '木匠';
      const material = { 木匠: '木料', 玉匠: '玉料', 绣师: '绣布', 陶匠: '陶坯', 铁匠: '铁料' }[specialty] ?? '材料';
      let descriptions = scene.descriptions, results = scene.results, title = scene.title;
      if (route === 'craft') {
        if (scene.kind === 'craft' && specialty !== '玉匠') {
          title = `有纹路的${material}`;
          descriptions = [`东家送来一份带细纹的${material}，问你能否照约完成。`, `${material}有一道暗纹，按原样做容易留下缺口。`];
          results = ['你顺着纹理细做，成品没有留下缺口。', '你把暗纹化成图样，原本的缺陷成了特色。', '你把风险讲明，没有让东家白费材料。'];
        } else if (scene.id === 'commission' && specialty !== '木匠') {
          descriptions = [`客人带来一份${material}，盼你赶在节庆前完成。`, `铺子接了一件${specialty}的订单，掌柜先让你看样品。`];
          results = ['尺寸与用料记清，成品正合客人的要求。', '用途说定后，你选了更耐用的做法。'];
        } else if (scene.id === 'apprentice' && specialty !== '木匠') {
          descriptions = [`一个年轻${specialty}拿着自己的半成品，问能否在你身边学几日。`, '市集里的学徒抱着半成品，请你指出哪里最容易出错。'];
          results = ['你指出最需返工的一处，让他回去重试。', '小活做完，后生也知道每天该练什么。'];
        } else if (scene.id === 'swap-material') {
          descriptions = [`管事提出把上等${material}换成次料，省下的银钱与你平分。`, `账上写的是好${material}，库房却递来一份带暗伤的次料。`];
        } else if (scene.id === 'masterwork' && specialty !== '木匠') {
          descriptions = [`旧客户带来珍藏多年的${material}，盼你做一件能传给后人的作品。`, '几位匠人请你完成一件压轴作品，并把制作过程写下来。'];
        }
      }
      const options = scene.labels.map((label, index) => {
        const choice = { id: `${scene.id}-${index}`, label, result: results[index], effects: {} };
        if (scene.kind === 'promotion') choice.specialAction = index === 0
          ? { type: 'career-promote', careerId: candidate.next.id, route }
          : { type: 'career-merit', route, amount: 1 };
        else if (scene.kind === 'achievement') choice.specialAction = { type: 'career-achievement', route, sceneId: scene.id };
        else if (scene.kind === 'crisis') {
          const unethical = index === 2;
          const ambiguous = index === 1 && ['official', 'trade'].includes(route);
          choice.effects = unethical || ambiguous ? {} : { stats: { reputation: 1 } };
          choice.specialAction = unethical || ambiguous
            ? { type: 'career-risk', route, severity: unethical ? 'high' : 'medium', sceneId: scene.id, gainWen: unethical ? 3000 : 1000 }
            : { type: 'career-merit', route, amount: 1 };
        } else if (scene.kind === 'craft') {
          if (index < 2) choice.specialAction = { type: 'career-craft', route, design: index === 1 ? '巧用纹理' : '素面' };
          if (index === 1) choice.skillCheck = { stat: 'intellect', suggested: 40, baseChance: 0.58 };
          if (specialty !== '玉匠') choice.label = index === 0 ? '顺着材料细心制作' : index === 1 ? '以才学设计纹样' : '说明风险暂不接活';
        } else {
          choice.effects = { stats: { [path.stat]: 1 } };
          choice.specialAction = { type: 'career-merit', route, amount: 1 };
          if (index === 0 && scene.kind === 'practice') choice.skillCheck = { stat: path.stat, suggested: 38, baseChance: 0.65 };
        }
        return choice;
      });
      const echoes = {
        official: state.careerHistory.some(entry => /引荐/.test(entry.source ?? '')) ? '当年有人替你递过荐书，如今也有人来请你引荐。' : '',
        trade: state.economy?.pendingInvestments?.some(entry => Number.isFinite(entry.investedWen)) ? '你曾拿出本金入股买卖，如今有人带着自己的账册来请你看。' : '',
        study: state.examHistory?.length ? '你还记得当年求学与应试的日子，如今后生来问你怎样起步。' : '',
        farming: state.farm?.leases?.length ? '你曾按契书租田耕作，如今有人想请你帮忙看一份租约。' : '',
        craft: state.craftedSequence > 0 ? '你亲手做成的旧作品仍有人记得，如今又有后生来问手艺。' : '',
      };
      const firstCareer = state.careerHistory.find(entry => entry.careerId)?.name;
      const prefix = scene.kind === 'identity' ? (echoes[route] || (firstCareer && firstCareer !== state.careerIdentity
        ? `你从${firstCareer}一路做到了${state.careerIdentity}。` : '')) : '';
      return { id: `career-scene-${route}-${scene.id}`, title: scene.kind === 'promotion' && candidate?.exceptional ? `破格提拔 · ${title}` : title, category: `${path.label} · 职业经历`,
        tags: [path.label === '手艺' ? '经营' : path.label, scene.kind === 'crisis' ? '风险' : '人物'], primaryTag: path.label,
        minAge: 36, maxAge: 79, lifeStage: ['expansion'], baseWeight: scene.kind === 'promotion' ? 32 : scene.kind === 'achievement' ? 20 : 13, priority: 0,
        expansionAgeWeights: scene.kind === 'achievement' ? { growth: 0.75, peak: 1.1, stewardship: 1.25 }
          : scene.kind === 'promotion' ? { growth: 1.1, peak: 1.2, stewardship: 0.9 }
            : scene.kind === 'identity' ? { growth: 0.85, peak: 1, stewardship: 1.2 }
              : { growth: 1, peak: 1.1, stewardship: 1 },
        repeatable: scene.kind !== 'achievement', maxOccurrences: scene.kind === 'achievement' ? 1 : 10, cooldownMonths: scene.kind === 'promotion' ? 12 : 20,
        variants: descriptions.map((description, index) => ({ id: `${scene.id}-${index}`, description: prefix + description })),
        choices: options };
    });
  }
  function negotiationEvent(state) {
    const clock = migrate(state), job = careers.find(entry => entry.id === state.careerId);
    if (!job || state.age < 36 || monthOf(state) - (clock.careerStartMonth ?? monthOf(state)) < 24 || monthOf(state) - (clock.lastNegotiationMonth ?? -Infinity) < 36) return null;
    const wage = monthlyIncomeFor(state);
    const increase = Math.max(60, Math.round(wage * 0.08 / 10) * 10);
    return { id: `career-negotiation-${job.id}-${state.demoYear}`, category: '任职待遇', title: '议一议这些年的工钱',
      description: `你已担任${job.name}一段时日，手里有办成的账册与事务。东家愿听你谈月俸，现为${window.MoneyUtils.formatWen(wage)}。`,
      options: [
        { id: 'negotiate', label: `拿实绩商议月增${window.MoneyUtils.formatWen(increase)}`, result: '你拿出做成的事逐项说明，对方同意调整月俸。', failureResult: '对方认可你的实绩，但眼下账目紧，约定日后再议。', skillCheck: { stat: job.stat, suggested: 45, baseChance: 0.55 }, effects: {}, specialAction: { type: 'career-negotiate', increase } },
        { id: 'keep', label: '暂按原薪继续', result: '你决定先把手头职责做好，改日再谈。', effects: {}, specialAction: { type: 'career-negotiate', increase: 0 } },
      ] };
  }
  function specialOpportunity(state) {
    const clock = migrate(state), month = monthOf(state);
    if (state.age < 36 || month < (clock.nextSpecialOpportunityMonth ?? 0)) return null;
    const route = routeFor(state);
    if (state.age >= 60 && (route || state.careerRetired) && Math.random() < 0.18) {
      const oldJob = [...state.careerHistory].reverse().find(entry => entry.careerId);
      const rememberedRoute = route ?? (oldJob ? routeFor({ careerId: oldJob.careerId }) : null);
      if (rememberedRoute && (state.careerMerit[rememberedRoute] ?? 0) >= 3) {
        const wage = Math.max(2400, Math.round(monthlyIncomeFor(state) * 0.75 / 10) * 10);
        clock.lastOfferMonth = month;
        clock.nextSpecialOpportunityMonth = month + 36;
        return { id: `career-adviser-${state.demoYear}`, category: '晚年邀约', title: '有人请你做顾问',
          description: `乡里遇到${paths[rememberedRoute].label}上的难事，记得你做过的事，想请你按月给意见。月俸${window.MoneyUtils.formatWen(wage)}，比当前每月${wage >= monthlyIncomeFor(state) ? '增加' : '减少'}${window.MoneyUtils.formatWen(Math.abs(wage - monthlyIncomeFor(state)))}；接任会替换当前正式职业，产业照旧。`,
          options: [
            { id: 'adviser-accept', label: '听清职责后接任', result: '你只接下能亲自过目的事务，按月商定报酬。', effects: {}, specialAction: { type: 'career-accept', careerId: 'elder-adviser', advisory: true, advisoryRoute: rememberedRoute, monthlyIncome: wage } },
            { id: 'adviser-decline', label: '谢绝，按原计划生活', result: '你谢过乡里的信任，把这份时间留给自己。', effects: {}, specialAction: { type: 'career-decline' } },
          ] };
      }
    }
    if (!['trade', 'craft'].includes(route) || Math.random() >= 0.2) return null;
    const templateId = route === 'trade' ? 'shop' : 'workshop';
    if (Object.values(state.assets ?? {}).some(asset => asset.type === templateId)) return null;
    const quote = window.AssetEngine?.quote(state, templateId);
    if (!quote || state.moneyWen < quote.cost) return null;
    clock.nextSpecialOpportunityMonth = month + 36;
    return { id: `career-venture-${route}-${state.demoYear}`, category: '自立门户', title: route === 'trade' ? '熟客盼你开自己的铺子' : '旧客户盼你开自己的作坊',
      description: `你任职时积下的熟客愿意继续往来。若自立门户，现可付${window.MoneyUtils.formatWen(quote.cost)}购置${quote.template.name}；辞去当前正式职业后，产业收入按实际经营结算。`,
      options: [
        { id: 'venture-start', label: `购置${quote.template.name}并辞职`, result: '你办妥铺面与交接，开始以自己的名义接活。', effects: {}, specialAction: { type: 'career-venture', templateId, expectedCost: quote.cost } },
        { id: 'venture-wait', label: '先留在现职', result: '你记下客户的意向，暂时继续现有差事。', effects: {}, specialAction: { type: 'career-merit', route, amount: 0 } },
      ] };
  }
  function resolveDue(state) {
    migrate(state);
    const now = monthOf(state), notices = [];
    for (const entry of state.careerPendingConsequences) {
      if (entry.resolved || entry.dueMonth > now) continue;
      entry.resolved = true; entry.resolvedMonth = now;
      if (entry.revealed) {
        const reason = entry.severity === 'high' ? '先前的职业失信行为被查实' : '收礼记录被人查问';
        notices.push(window.ReputationEngine.change(state, entry.severity === 'high' ? -3 : -1, reason, entry.sourceEventId));
        notices.push(`${entry.title}的旧事有了回音：有人拿出当时的凭据，乡里已知此事。`);
      } else notices.push(`${entry.title}的旧事没有再起风波，但你仍记得当时承担的风险。`);
    }
    return notices.filter(Boolean);
  }
  function applyAction(state, action) {
    const month = monthOf(state), clock = migrate(state);
    if (action.type === 'career-merit') {
      if (!action.failed) state.careerMerit[action.route] = (state.careerMerit[action.route] ?? 0) + (action.amount ?? 1);
      return [action.failed ? '这次尝试未全然办妥，经验仍记在心里。' : '办成的事已记入任职经历。'];
    }
    if (action.type === 'career-risk') {
      const id = `career-risk:${action.route}:${action.sceneId}:${month}`;
      if (state.careerPendingConsequences.some(entry => entry.id === id)) return ['这件事已经记下，不能重复领取。'];
      state.careerPendingConsequences.push({ id, sourceEventId: `career-scene-${action.route}-${action.sceneId}`,
        title: paths[action.route]?.label ?? '职业', severity: action.severity, createdMonth: month,
        dueMonth: month + 6 + Math.floor(Math.random() * 31), revealed: Math.random() < (action.severity === 'high' ? 0.55 : 0.27), resolved: false });
      if (Number.isSafeInteger(action.gainWen) && action.gainWen > 0) {
        state.moneyWen = window.MoneyUtils.clampWen(state.moneyWen + action.gainWen);
        window.EconomyEngine.syncMoney(state);
        window.EconomyEngine.recordLedger(state, { type: 'career-risk', year: state.demoYear,
          month: state.economy.calendar.month, absoluteMonth: month, label: '职业危机中的私下所得',
          lines: [{ label: '收取礼金或价差', amount: action.gainWen }], income: action.gainWen, expense: 0, net: action.gainWen });
      }
      return ['眼下无人追问，账册与当事人的记忆却还在；往后数月可能有回音。'];
    }
    if (action.type === 'career-craft') {
      if (action.failed) return ['材料的暗纹仍在，你停手重想，没有把未成的活算作作品。'];
      const step = Math.max(0, paths.craft.jobs.indexOf(state.careerId));
      const score = (state.diligence ?? 0) + step * 9 + Math.round(Math.random() * 22);
      const quality = score >= 103 ? '传世' : score >= 83 ? '珍品' : score >= 57 ? '精良' : '普通';
      const price = { '普通': 900, '精良': 2400, '珍品': 6200, '传世': 18000 }[quality];
      const id = `crafted-${++state.craftedSequence}`;
      window.ItemActions?.addItem(state, { id, name: `${quality}${state.craftSpecialty ?? '木匠'}作品`, category: 'craft', quality,
        craftedBy: state.name, craftedMonth: month, baseSellPrice: price, purchasePrice: 0,
        giftable: true, sellable: true, usable: false, unique: true,
        description: `你在${state.age}岁亲手制作，材料细纹被处理成${action.design}。` });
      state.careerMerit.craft = (state.careerMerit.craft ?? 0) + 1;
      return [`${quality}作品已放入行囊，可保存、赠送或出售。`];
    }
    if (action.type === 'career-achievement') {
      if (state.careerAchievements.some(entry => entry.route === action.route)) return ['这项代表成果已经记录过。'];
      const path = paths[action.route];
      if (!path || routeFor(state) !== action.route || paths[action.route].jobs.indexOf(state.careerId) < 2 || (state.careerMerit[action.route] ?? 0) < 6) return ['仍需更多实际经历，才能完成这项成果。'];
      state.careerAchievements.push({ route: action.route, title: path.achievement, age: state.age,
        month, sourceEventId: `career-scene-${action.route}-${action.sceneId}`, result: path.achievement,
        impact: `作为${path.label}道路的代表成果，供后续人生回顾引用` });
      state.experiences.push({ id: `career-achievement-${action.route}`, label: path.achievement, age: state.age,
        year: state.demoYear, month, importance: 5 });
      if (action.route === 'craft') {
        window.ItemActions?.addItem(state, { id: `crafted-masterwork-${month}`, name: '传世匠作', category: 'craft', quality: '传世',
          craftedBy: state.name, craftedMonth: month, baseSellPrice: 18000, purchasePrice: 0,
          giftable: true, sellable: true, usable: false, unique: true,
          description: `你在${state.age}岁亲手制作，并留下了完整工序。` });
      }
      return [`人生代表成果：${path.achievement}。`];
    }
    if (action.type === 'career-negotiate') {
      clock.lastNegotiationMonth = month;
      if (action.failed || !action.increase || !state.careerId) return ['这次没有调整月俸，原有工作继续。'];
      const wage = monthlyIncomeFor(state) + action.increase;
      state.householdMembers.protagonist.baseMonthlyIncome = wage;
      state.careerHistory.push({ careerId: state.careerId, name: state.careerIdentity, month, age: state.age,
        source: '凭任职实绩议定新月俸', monthlyIncome: wage });
      return [`月俸调整为${window.MoneyUtils.formatWen(wage)}，下月起进入家庭账本。`];
    }
    if (action.type === 'career-venture') {
      if (!state.careerId || routeFor(state) !== (action.templateId === 'shop' ? 'trade' : 'craft')) return ['当前职业已变化，这次自立门户邀约失效。'];
      const result = window.AssetEngine?.purchase(state, action.templateId, undefined, false, false, action.expectedCost);
      if (!result?.ok) return [result?.message ?? '这处产业暂时无法购置。'];
      const former = state.careerIdentity;
      applyAction(state, { type: 'career-resign' });
      state.experiences.push({ id: `career-venture-${month}`, label: `从${former}自立门户，经营${result.asset.name}`, age: state.age, month, importance: 4 });
      return [`${result.asset.name}已记入家业；${former}一职已辞去，之后按实际经营收入结算。`];
    }
    if (action.type === 'career-poach') {
      if (!state.careerId || state.careerId !== action.careerId || !Number.isSafeInteger(action.monthlyIncome)) return ['这份转任邀约已经失效。'];
      state.householdMembers.protagonist.baseMonthlyIncome = action.monthlyIncome;
      state.careerHistory.push({ careerId: state.careerId, name: state.careerIdentity, month, age: state.age, source: '接受挖角并更换东家', monthlyIncome: action.monthlyIncome });
      clock.lastOfferGuaranteed = false;
      return [`已转任${state.careerIdentity}，月俸${window.MoneyUtils.formatWen(action.monthlyIncome)}；原工作同时结束。`];
    }
    if (action.type === 'career-resign') {
      if (!state.careerId) return ['当前没有正式职业。'];
      const former = state.careerIdentity;
      state.careerHistory.push({ careerId: null, name: former, month, age: state.age, source: '主动辞职', monthlyIncome: 0 });
      state.careerId = null; state.careerIdentity = null;
      state.householdMembers.protagonist.occupation = '家庭营生';
      state.householdMembers.protagonist.baseMonthlyIncome = window.ECONOMY_CONFIG.monthly.protagonistIncome;
      clock.careerId = null; clock.careerStartMonth = null; clock.unemployedSinceMonth = month;
      return [`已辞去${former}，月基础进项恢复为${window.MoneyUtils.formatWen(state.householdMembers.protagonist.baseMonthlyIncome)}。产业仍照常经营。`];
    }
    if (action.type === 'career-retire') {
      if (!state.careerId) return ['当前没有正式职业可告别。'];
      const message = applyAction(state, { type: 'career-resign' });
      state.careerRetired = true;
      state.experiences.push({ id: `career-retire-${month}`, label: '正式退下，转而照看家业与旧友', age: state.age, month, importance: 3 });
      return [...message, '已记为退休；普通职业保底停止，合适的顾问邀约仍可能出现。'];
    }
    if (action.type === 'career-promote') {
      const candidate = promotionCandidate(state);
      if (!candidate || candidate.next.id !== action.careerId) return ['当前任职年限或实绩尚不足以接下新职。'];
    }
    state.careerOfferCooldown = month + 12;
    if (action.type === "career-decline") {
      if (clock.lastOfferGuaranteed) clock.guaranteeCooldownUntil = month + 12;
      if (!state.careerId) clock.rejectedWhileUnemployed = true;
      clock.lastOfferGuaranteed = false;
      return ["这份差事暂时过去，现有职业照常继续。"];
    }
    if (action.type === "career-referral-end") { state.careerReferral = null; window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-referral"); return ["荐书回音已经处理，原有职业照常继续。"]; }
    if (action.type === "career-referral") { state.careerReferral = { careerId: action.careerId, startedMonth: month, dueMonth: month + 6 }; window.NotificationEngine?.add(state, "life", "career-referral", `${action.careerId}:${month}`); return ["荐书已经递出，约半年后会有具体回函。"]; }
    if (action.type === "career-trial-end") { window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-trial"); state.careerTrial = null; return ["试任结束，原有职业照常继续。"]; }
    if (action.type === "career-trial") { state.careerTrial = { careerId: action.careerId, startedMonth: month, dueMonth: month + 3 }; window.NotificationEngine?.add(state, "life", "career-trial", `${action.careerId}:${month}`); return ["已约定三个月试任；到期会收到正式答复。"]; }
    const job = careers.find((entry) => entry.id === action.careerId);
    if (!job || (!action.trial && !action.referral && !action.advisory && action.type !== 'career-promote' && !available(state).some((entry) => entry.id === job.id))) return ["当前条件不足，未能接下这份差事。"];
    const wage = action.advisory && Number.isSafeInteger(action.monthlyIncome) ? action.monthlyIncome : window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome;
    state.careerTrial = null;
    state.careerReferral = null;
    window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-referral");
    window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-trial");
    state.careerIdentity = job.name;
    state.careerId = job.id;
    if (action.advisory) state.careerAdviserRoute = action.advisoryRoute;
    state.careerRetired = false;
    if (paths.craft.jobs.includes(job.id)) state.craftSpecialty = action.specialty ?? state.craftSpecialty ?? '木匠';
    (state.careerHistory ??= []).push({ careerId: job.id, name: job.name, month, age: state.age,
      source: action.type === 'career-promote' ? '凭任职经历晋升' : action.referral ? '受熟人引荐并正式接任' : action.advisory ? '受邀担任晚年顾问' : '乡里邀约并正式接任', monthlyIncome: wage });
    const member = state.householdMembers?.protagonist;
    if (member) {
      member.occupation = job.name;
      member.baseMonthlyIncome = wage;
    }
    clock.careerId = job.id; clock.careerStartMonth = month; clock.unemployedSinceMonth = null; clock.lastOfferGuaranteed = false;
    clock.rejectedWhileUnemployed = false;
    state.experiences.push({ id: `career-${job.id}`, label: `开始担任${job.name}`, age: state.age, year: state.demoYear, importance: 3 });
    state.flags[`career:${job.id}`] = true;
    return [`职业：${job.name}；新的月度营生收入会进入家庭账本。`];
  }
  window.CareerEngine = { careers, paths, craftSpecialties, rankTier, routeFor, migrate, guaranteeDue, monthlyIncomeFor, available, nextEvent,
    promotionCandidate, scenePool, negotiationEvent, specialOpportunity, resolveDue, trialEvent, referralEvent, applyAction };
})();
