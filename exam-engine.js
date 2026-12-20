(function () {
  const ranks = [
    { id: "county", name: "县试", title: "童生", recommended: 25, costWen: 1000 },
    { id: "academy", name: "院试", title: "生员", recommended: 35, costWen: 1500 },
    { id: "provincial", name: "乡试", title: "举人", recommended: 50, costWen: 2500 },
    { id: "metropolitan", name: "会试", title: "贡士", recommended: 65, costWen: 4000 },
    { id: "palace", name: "殿试", title: "进士", recommended: 80, costWen: 6000 },
  ];
  const month = (state) => state.economy?.calendar?.monthsElapsed ?? 0;
  function nextEvent(state) {
    const progress = state.examProgress ?? { rankIndex: -1, attempts: {} };
    const index = Math.max(-1, Number.isFinite(progress.rankIndex) ? progress.rankIndex : ranks.findIndex((rank) => rank.title === progress.rank));
    if (index >= ranks.length - 1 || month(state) < (progress.nextEligibleMonth ?? 0)) return null;
    const next = ranks[index + 1];
    if (state.examEligibility?.eligibleExamId === next.id) {
      return {
        id: `exam-${next.id}-${state.demoYear}`, category: "应试", title: `${next.name}将至`,
        description: `报名处已开，往日读书的工夫到了检验之时。`, actorScope: "protagonist",
        options: [
          { id: "sit-exam", tendency: "study", label: `备好行装参加${next.name}（${next.costWen / 1000}两）`, result: "你认真完成了这一场考试。", effects: {}, conditions: { minStats: { money: next.costWen / 1000 } }, skillCheck: { stat: "intellect", suggested: next.recommended, baseChance: 0.76 }, specialAction: { type: "exam-attempt", examId: next.id, costWen: next.costWen } },
          { id: "study-more", tendency: "study", label: "再读一年，暂缓应试", result: "你把眼前的不足记了下来，继续准备。", effects: { stats: { intellect: 1 } }, specialAction: { type: "exam-delay" } },
        ],
      };
    }
    const teacherId = Object.keys(state.relationships ?? {}).find((id) => id === "lu-xiansheng" && state.relationships[id]?.value >= 1)
      ?? Object.keys(state.socialPeople ?? {}).find((id) => /先生|书商/.test(state.socialPeople[id]?.occupation ?? "") && state.relationships?.[id]?.value >= 1);
    if (!teacherId && !state.items?.["recommendation-letter"]) return null;
    const sourceName=teacherId ? (state.socialPeople?.[teacherId]?.name??window.CHARACTER_DATA?.[teacherId]?.name??"熟识的先生") : "手中的荐书";
    return {
      id: `exam-referral-${next.id}-${state.demoYear}`, category: "求学机会", title: "一封引荐", actorScope: "protagonist",
      description: `${sourceName}愿替你说明往日的学业，引荐你取得${next.name}报名资格；考试仍须自己参加。`,
      options: [
        { id: "ask-referral", tendency: "study", label: `请${sourceName}递交引荐`, result: `${sourceName}递上引荐，报名处认可了你的${next.name}资格。`, effects: {}, specialAction: { type: "exam-referral", examId: next.id, sourceId: teacherId ?? "recommendation-letter" } },
        { id: "decline-referral", label: "先把家中事务理顺", result: "你暂时留下这次机会，来年仍可继续求学。", effects: {} },
      ],
    };
  }
  function applyAction(state, action, option) {
    state.examProgress ??= { rankIndex: -1, attempts: {} };
    const rank = ranks.find((entry) => entry.id === action.examId);
    if (!rank) return ["应试资料暂不可用。"];
    if (action.type === "exam-referral") {
      state.examEligibility = { eligibleExamId: rank.id, referralSourceId: action.sourceId, referralMonth: month(state) };
      state.referrals ??= [];
      state.referrals.push({ referralSourceId: action.sourceId, eligibleExamId: rank.id, referralMonth: month(state) });
      return [`已取得${rank.name}资格；以后会出现正式应试机会。`];
    }
    if (action.type === "exam-delay") {
      state.examProgress.nextEligibleMonth = month(state) + 6;
      return ["再准备半年，资格会继续保留。"];
    }
    if (state.moneyWen < action.costWen) return ["现银不足，未能报名。"];
    state.moneyWen = window.MoneyUtils.clampWen(state.moneyWen - action.costWen);
    window.EconomyEngine.syncMoney(state);
    window.EconomyEngine.recordLedger(state, { type: "exam", year: state.demoYear, month: state.economy.calendar.month, absoluteMonth: month(state), label: `${rank.name}用度`, lines: [{ label: "报名与往返", amount: -action.costWen }], income: 0, expense: action.costWen, net: -action.costWen });
    state.examProgress.attempts[rank.id] = (state.examProgress.attempts[rank.id] ?? 0) + 1;
    state.examProgress.nextEligibleMonth = month(state) + 12;
    if (option.skillSucceeded) {
      state.examProgress.rankIndex = ranks.findIndex((entry) => entry.id === rank.id);
      state.examProgress.rank = rank.title;
      // 功名与正在担任的职业分别保存；旧字段仅供旧存档迁移。
      state.examEligibility = null;
      const reputationNotice = window.ReputationEngine.change(state, 2, `通过${rank.name}`, `exam:${rank.id}`);
      state.careerOpportunityDue = { rankIndex: state.examProgress.rankIndex, dueMonth: month(state) + 12, offered: false };
      (state.examHistory ??= []).push({ rank: rank.title, examId: rank.id, month: month(state), age: state.age, source: rank.name });
      const protagonist = state.householdMembers?.protagonist;
      return [`${rank.name}通过，取得${rank.title}身份。`, reputationNotice];
    }
    return [`${rank.name}未能通过，资格仍在；一年后可以再试，备考经验使才学略有增长。`];
  }
  window.ExamEngine = { ranks, nextEvent, applyAction };
})();
