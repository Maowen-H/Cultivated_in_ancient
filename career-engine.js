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
  ];
  const rankTier = state => Math.max(0, Number.isInteger(state.examProgress?.rankIndex) ? state.examProgress.rankIndex + 1 : window.ExamEngine.ranks.findIndex(r => r.title === state.examProgress?.rank) + 1);
  function available(state) {
    const tier = rankTier(state);
    return careers.filter(job => job.tier <= tier && (state[job.stat] ?? 0) >= job.minimum
      && ((state.reputation ?? 0) >= (job.reputation ?? 0) || (tier >= 3 && (state.connections ?? 0) >= 5) || (tier >= 3 && job.tier === tier))
      && (!job.asset || Object.values(state.assets ?? {}).some(asset => asset.type === job.asset))
      && state.careerId !== job.id);
  }
  function nextEvent(state) {
    const month = state.economy?.calendar?.monthsElapsed ?? 0;
    const due = state.careerOpportunityDue && !state.careerOpportunityDue.offered && month <= state.careerOpportunityDue.dueMonth;
    if (!due && month < (state.careerOfferCooldown ?? 0)) return null;
    let pool = available(state);
    if (!pool.length) return null;
    const tier = rankTier(state);
    if (due && pool.some(job => job.tier === tier)) pool = pool.filter(job => job.tier === tier);
    const weighted = pool.map(job => ({ job, weight: (job.tier === tier ? 6 : job.tier === tier - 1 ? 3 : 1)
      * (state.hiddenTendencies?.some(entry => month - entry.month < 24 && entry.key === (job.stat === 'intellect' ? 'study' : job.stat === 'commerce' ? 'business' : 'farming')) ? 1.5 : 1)
      * (job.asset ? 1.4 : 1)
      * ((state.identityKey === "merchant-branch" && job.stat === "commerce") || (state.identityKey === "freeholder" && job.stat === "farming") || (["fallen-gentry", "poor-scholar"].includes(state.identityKey) && job.stat === "intellect") ? 1.3 : 1) }));
    let roll = Math.random() * weighted.reduce((sum, item) => sum + item.weight, 0);
    const job = weighted.find(item => (roll -= item.weight) <= 0)?.job ?? weighted.at(-1).job;
    if (due) state.careerOpportunityDue.offered = true;
    const wage = window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome;
    const currentWage = state.householdMembers?.protagonist?.baseMonthlyIncome ?? 500;
    const difference = wage - currentWage;
    const needsTrial = job.tier >= 3 && (state.reputation ?? 0) < (job.reputation ?? 0) && (state.connections ?? 0) < 5;
    return { id: `career-${job.id}-${state.demoYear}`, category: "谋生机会", title: `有人邀你做${job.name}`,
      description: `${job.text} 月薪${window.MoneyUtils.formatWen(wage)}，比当前月收入${difference >= 0 ? "增加" : "减少"}${window.MoneyUtils.formatWen(Math.abs(difference))}。接任将替换当前工作。`, actorScope: "protagonist",
      options: [
        ...(!needsTrial ? [{ id: "accept-career", label: `接任${job.name}`, hint: "把握：高", result: "你把差事接下来，约定了首月交接的日子。", effects: {}, specialAction: { type: "career-accept", careerId: job.id } }] : []),
        ...(job.tier >= 3 && (state.socialState?.knownIds?.length ?? 0) ? [{ id: "refer-career", label: "请熟人递荐书", result: "熟人答应替你递上荐书，回信须等些时日。", effects: {}, specialAction: { type: "career-referral", careerId: job.id } }] : []),
        ...(job.tier >= 2 ? [{ id: "try-career", label: "先试任一季", result: "对方留下了三个月的试任安排。", effects: {}, specialAction: { type: "career-trial", careerId: job.id } }] : []),
        { id: "decline-career", label: "婉拒，保留眼下的工作", result: "你谢过来人，仍照原来的步子营生。", effects: {}, specialAction: { type: "career-decline" } },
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
  const monthOf = state => state.economy?.calendar?.monthsElapsed ?? 0;
  function applyAction(state, action) {
    const month = state.economy?.calendar?.monthsElapsed ?? 0;
    state.careerOfferCooldown = month + 12;
    if (action.type === "career-decline") return ["这份差事暂时过去，现有职业照常继续。"];
    if (action.type === "career-referral-end") { state.careerReferral = null; window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-referral"); return ["荐书回音已经处理，原有职业照常继续。"]; }
    if (action.type === "career-referral") { state.careerReferral = { careerId: action.careerId, startedMonth: month, dueMonth: month + 6 }; window.NotificationEngine?.add(state, "life", "career-referral", `${action.careerId}:${month}`); return ["荐书已经递出，约半年后会有具体回函。"]; }
    if (action.type === "career-trial-end") { window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-trial"); state.careerTrial = null; return ["试任结束，原有职业照常继续。"]; }
    if (action.type === "career-trial") { state.careerTrial = { careerId: action.careerId, startedMonth: month, dueMonth: month + 3 }; window.NotificationEngine?.add(state, "life", "career-trial", `${action.careerId}:${month}`); return ["已约定三个月试任；到期会收到正式答复。"]; }
    const job = careers.find((entry) => entry.id === action.careerId);
    if (!job || (!action.trial && !action.referral && !available(state).some((entry) => entry.id === job.id))) return ["当前条件不足，未能接下这份差事。"];
    job.monthlyIncome=window.ECONOMY_CONFIG.development.careerIncome[job.id]??job.monthlyIncome;
    state.careerTrial = null;
    state.careerReferral = null;
    window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-referral");
    window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === "career-trial");
    state.careerIdentity = job.name;
    state.careerId = job.id;
    (state.careerHistory ??= []).push({ careerId: job.id, name: job.name, month, age: state.age, source: "乡里邀约并正式接任", monthlyIncome: job.monthlyIncome });
    const member = state.householdMembers?.protagonist;
    if (member) {
      member.occupation = job.name;
      member.baseMonthlyIncome = job.monthlyIncome;
    }
    state.experiences.push({ id: `career-${job.id}`, label: `开始担任${job.name}`, age: state.age, year: state.demoYear, importance: 3 });
    state.flags[`career:${job.id}`] = true;
    return [`职业：${job.name}；新的月度营生收入会进入家庭账本。`];
  }
  window.CareerEngine = { careers, rankTier, available, nextEvent, trialEvent, referralEvent, applyAction };
})();
