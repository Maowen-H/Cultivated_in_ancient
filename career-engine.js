(function () {
  const careers = [
    { id: "private-tutor", name: "私塾先生", stat: "intellect", minimum: 30, monthlyIncome: 650, text: "乡里请你定期教孩子识字。" },
    { id: "bookkeeper", name: "账房", stat: "commerce", minimum: 28, monthlyIncome: 660, text: "一家商号请你照看账目。" },
    { id: "shop-manager", name: "商号掌柜", stat: "commerce", minimum: 35, monthlyIncome: 720, asset: "shop", text: "熟人愿把一处铺面的日常买卖交给你打理。" },
    { id: "estate-steward", name: "田庄管事", stat: "farming", minimum: 30, monthlyIncome: 640, text: "邻村田主请你帮忙安排农时与雇工。" },
    { id: "craftsperson", name: "手艺人", stat: "diligence", minimum: 32, monthlyIncome: 620, text: "工坊愿让你接下稳定的手艺活。" },
    { id: "local-clerk", name: "地方吏员", stat: "intellect", minimum: 38, monthlyIncome: 700, reputation: 12, text: "县里有人听说你办事稳妥，递来一份差事。" },
    { id: "teaching-assistant", name: "教谕助手", stat: "intellect", minimum: 40, monthlyIncome: 690, reputation: 10, text: "县学缺少协助整理讲义的人。" },
    { id: "community-notable", name: "乡里名人", stat: "charm", minimum: 35, monthlyIncome: 600, reputation: 15, text: "乡邻常请你居中协调事务。" },
  ];
  function available(state) {
    return careers.filter((job) => (state[job.stat] ?? 0) >= job.minimum
      && (state.reputation ?? 0) >= (job.reputation ?? 0)
      && (!job.asset || Object.values(state.assets ?? {}).some((asset) => asset.type === job.asset))
      && state.careerId !== job.id);
  }
  function nextEvent(state) {
    const month = state.economy?.calendar?.monthsElapsed ?? 0;
    if (month < (state.careerOfferCooldown ?? 0)) return null;
    const pool = available(state);
    if (!pool.length) return null;
    const job = pool[Math.floor(Math.random() * pool.length)];
    return { id: `career-${job.id}-${state.demoYear}`, category: "谋生机会", title: `有人邀你做${job.name}`,
      description: `${job.text} 职业：${job.name}；月薪${window.MoneyUtils.formatWen(window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome)}；条件：${job.stat}至少${job.minimum}${job.reputation ? `、声望至少${job.reputation}` : ""}${job.asset ? "、须有铺面" : ""}；比当前月收入${(window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome) >= (state.householdMembers?.protagonist?.baseMonthlyIncome ?? 500) ? "增加" : "减少"}${window.MoneyUtils.formatWen(Math.abs((window.ECONOMY_CONFIG.development.careerIncome[job.id] ?? job.monthlyIncome) - (state.householdMembers?.protagonist?.baseMonthlyIncome ?? 500)))}；接受后替换当前工作。`, actorScope: "protagonist",
      options: [
        { id: "accept-career", label: `接受${job.name}的差事`, result: "你把这份工作接了下来，往后的日常营生有了新安排。", effects: {}, tendency: job.stat === "farming" ? "farming" : job.stat === "intellect" ? "study" : "business", specialAction: { type: "career-accept", careerId: job.id } },
        { id: "decline-career", label: "婉拒，继续眼下的生活", result: "你谢过来人，仍照原来的步子经营家事。", effects: {}, specialAction: { type: "career-decline" } },
      ] };
  }
  function applyAction(state, action) {
    const month = state.economy?.calendar?.monthsElapsed ?? 0;
    state.careerOfferCooldown = month + 12;
    if (action.type === "career-decline") return ["这份差事暂时过去，往后仍可能有其他机会。"];
    const job = careers.find((entry) => entry.id === action.careerId);
    if (!job || !available(state).some((entry) => entry.id === job.id)) return ["当前条件不足，未能接下这份差事。"];
    job.monthlyIncome=window.ECONOMY_CONFIG.development.careerIncome[job.id]??job.monthlyIncome;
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
  window.CareerEngine = { careers, nextEvent, applyAction };
})();
