(function () {
  const leads = {
    "strange-stone": { first: "石纹像高热炉中凝成，边缘刻着一枚旧印。", second: "旧印指向城外一位曾为旧宅做工的匠人。", place: "城外旧炉坊", chain: "stone-and-home" },
    "old-family-letter": { first: "家书末尾的落款与旧契上的姓名相同。", second: "信中提到一位仍可能记得当年旧事的人。", place: "旧宅", chain: "stone-and-home" },
    "old-book-clue": { first: "夹页上的货票写有一处渡口。", second: "货票与一桩早年的家族旧账相连。", place: "渡口", chain: "family-secret" },
    "shared-notes": { first: "笔记里夹着一段沈砚留下的批注。", second: "批注记下了县学近期的一次讲席。", place: "县学", chain: "study" },
    "shen-promise": { first: "回信里提到一个尚未兑现的约定。", second: "沈砚留下了再次联络的地点。", place: "县学", chain: "relationship" },
  };
  function study(state, item) {
    state.researchProgress ??= {};
    state.discoveredClues ??= [];
    const month = state.economy?.calendar?.monthsElapsed ?? 0;
    if (item.id === "recommendation-letter") {
      if (state.examEligibility) return { ok: false, message: "荐书已经用于应试资格，往后可等正式考试机会。" };
      state.examEligibility = { eligibleExamId: "county", referralSourceId: "lu-xiansheng", referralMonth: month };
      state.referrals ??= [];
      state.referrals.push({ referralSourceId: "lu-xiansheng", eligibleExamId: "county", referralMonth: month });
      return { ok: true, important: true, message: "你递交荐书，取得县试资格。往后会出现正式应试机会。" };
    }
    const lead = leads[item.id];
    if (!lead) return { ok: false, message: "这件物品目前没有更多可追查的线索。" };
    const progress = state.researchProgress[item.id] ??= {
      researchStage: 0, researchProgress: 0, discoveredClues: [], relatedCharacters: [],
      relatedLocations: [], relatedEventChainId: lead.chain, resolved: false, closedReason: null,
    };
    if (progress.resolved) return { ok: false, message: "这条线索已经查明，可在本局经历中回顾。" };
    if (progress.researchStage === 1) {
      progress.researchStage = 2;
      progress.researchProgress = 2;
      progress.discoveredClues.push(lead.second);
      progress.relatedLocations.push(lead.place);
      state.discoveredClues.push({ itemId: item.id, text: lead.second, month });
      const eventId = `research-followup-${item.id}`;
      if (!state.eventSchedule.stageQueue.some((event) => event.id === eventId)) {
        state.eventSchedule.stageQueue.push({ id: eventId, displayMode: "inline", category: "旧物线索", title: `${item.name}的来历`,
          description: `${lead.second} 你想继续追查，还是把线索暂时收好？`,
          options: [
            { id: "pursue", label: `前往${lead.place}追查`, result: "你把人名与地点记在行程里，旧线索有了新的去处。", effects: {}, specialAction: { type: "research-resolve", itemId: item.id, pursue: true } },
            { id: "archive", label: "把线索收好，暂不追查", result: "你没有丢掉这份记录，只是决定先处理眼前的生活。", effects: {}, specialAction: { type: "research-resolve", itemId: item.id, pursue: false } },
          ] });
      }
      return { ok: true, important: true, message: `${lead.second} 新的追查选择已加入后续事件。` };
    }
    progress.researchStage = 1;
    progress.researchProgress = 1;
    progress.discoveredClues.push(lead.first);
    state.discoveredClues.push({ itemId: item.id, text: lead.first, month });
    state.flags[`research-lead:${item.id}`] = true;
    return { ok: true, important: true, message: `${lead.first} 再查验一次，或许能找到可去的地点。` };
  }
  function resolve(state, action) {
    const progress = state.researchProgress?.[action.itemId];
    if (!progress || progress.resolved) return ["这条线索已经处理。"];
    progress.resolved = true;
    progress.researchStage = 3;
    progress.closedReason = action.pursue ? null : "暂存记录";
    if (action.pursue) {
      state.flags[`research-pursued:${action.itemId}`] = true;
      const place=leads[action.itemId]?.place??"旧址";
      state.eventSchedule.pendingConsequences.push({
        id: `research-echo-${action.itemId}`, dueMonth: (state.economy?.calendar?.monthsElapsed ?? 0) + 8,
        sourceEventId: `research-followup-${action.itemId}`,
        sourceChoiceId:"pursue",createdMonth:state.economy?.calendar?.monthsElapsed??0,status:"pending",
        facts:{place,itemId:action.itemId},
        text: `你从${place}收到了关于${window.ItemActions.definitionFor(action.itemId).name}的回音：${leads[action.itemId]?.second??"线索尚需核对"}`,
        effects: { stats: { reputation: 1 } }, resolved: false,
      });
    }
    const itemName = window.ItemActions.definitionFor(action.itemId).name;
    const relatedPersonId = ["shared-notes", "shen-promise"].includes(action.itemId) ? "shen-yan"
      : ["old-family-letter", "strange-stone"].includes(action.itemId) ? "gu-bochuan" : null;
    if (relatedPersonId && state.relationships?.[relatedPersonId]) {
      progress.relatedCharacters.push(relatedPersonId);
      window.SocialEngine.addMemory(state, relatedPersonId, `research:${action.itemId}`, `你追查过${itemName}的来历`, 3);
    }
    state.experiences.push({ id: `research-${action.itemId}`, label: action.pursue ? `追查${itemName}的来历` : `保存${itemName}的线索`, year: state.demoYear, age: state.age, importance: 3 });
    return [action.pursue ? `你决定前往${leads[action.itemId]?.place??"旧址"}继续查问；约八个月后将收到回音。` : `你把${itemName}的线索收好，这条追查暂时结束。`];
  }
  window.ResearchEngine = { study, resolve };
})();
