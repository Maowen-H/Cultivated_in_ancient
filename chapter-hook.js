(function () {
  function focusCount(state, focus) {
    return state.eventSchedule.stageHistory.filter((entry) => entry.type === "focus" && entry.choiceId === `focus-${focus}`).length;
  }

  function hasItem(state, ids) {
    return ids.some((id) => Boolean(state.items[id]));
  }

  function bestRelation(state) {
    return window.SocialEngine.knownPeople(state)
      .sort((a, b) => b.relation.internalRelationValue - a.relation.internalRelationValue)[0] ?? null;
  }

  function assetOfType(state, types) {
    return Object.values(state.assets).find((asset) => types.includes(asset.type));
  }

  function scoreHooks(state, context) {
    const relation = bestRelation(state);
    const activeMainline = state.eventSchedule.activeMainline?.id;
    const completedPromises = state.socialState.promises.filter((promise) => promise.status === "fulfilled");
    const hooks = [
      {
        id: "learning", title: "求学：府城来信",
        score: focusCount(state, "learning") * 3 + Math.max(0, state.intellect - 20) / 5 + (hasItem(state, ["recommendation-letter", "lecture-notes"]) ? 6 : 0)
          + (state.relationships["lu-xiansheng"]?.internalRelationValue > 2 ? 3 : 0),
        build: () => {
          const source = state.items["recommendation-letter"] ? "你一直珍藏的荐书终于有了回音" : relation?.person.tags?.includes("爱书") ? `${relation.person.name}替你带来了书院消息` : "县学传来新的旁听消息";
          return `${source}。府城书院愿意给你一次试学机会，但必须在来年春天前备好盘缠。`;
        },
        goals: ["前往府城试学", "准备下一次县试", "筹集求学费用"],
      },
      {
        id: "trade", title: "经商：更远的商路",
        score: focusCount(state, "trade") * 3 + Math.max(0, state.commerce - 20) / 5 + (assetOfType(state, ["shop", "workshop"]) ? 5 : 0)
          + (activeMainline === "trade-and-acquaintance" ? 6 : 0) + (hasItem(state, ["route-contract", "route-notes"]) ? 4 : 0),
        build: () => {
          const partner = state.relationships["gu-bochuan"]?.relationStage !== "陌生" ? "顾伯川" : relation?.person.tags?.includes("经商") ? relation.person.name : "镇上一名货商";
          const asset = assetOfType(state, ["shop", "workshop"]);
          return `${partner}准备组织一支远行商队。${asset ? `你名下的${asset.name}也需要决定由谁照看。` : "他愿意为你留一个位置。"}`;
        },
        goals: ["加入远行商队", "筹备独立开铺", "留乡扩大现有买卖"],
      },
      {
        id: "farming", title: "家业：田价与新作",
        score: focusCount(state, "farming") * 3 + Math.max(0, state.farming - 20) / 5 + state.land * 0.8 + (assetOfType(state, ["warehouse"]) ? 5 : 0)
          + (hasItem(state, ["drought-seeds", "special-crop-seeds"]) || state.flags["special-crop-planted"] ? 4 : 0),
        build: () => {
          const crop = state.flags["special-crop-planted"] ? "你试种的异乡作物已经抽出新苗" : state.items["special-crop-seeds"] ? "手中的异乡种子仍等着一块合适的田" : "附近田价因新驿道消息开始波动";
          const holding = assetOfType(state, ["warehouse"]) ? `你已有${assetOfType(state, ["warehouse"]).name}可以周转储粮。` : `家中现有${state.land}亩田，扩地仍需谨慎。`;
          return `${crop}。${holding}`;
        },
        goals: ["扩大田产", "试种新的作物", "添置仓库应对税赋"],
      },
      {
        id: "family-secret", title: "家族：旧宅来信",
        score: context.identityKey === "fallen-gentry" || activeMainline === "stone-and-home" || hasItem(state, ["old-family-letter", "strange-stone", "old-book-clue"])
          ? (context.identityKey === "fallen-gentry" ? 5 : 0) + (activeMainline === "stone-and-home" ? 7 : 0)
            + (hasItem(state, ["old-family-letter", "strange-stone", "old-book-clue"]) ? 6 : 0) + (state.relationships["gu-bochuan"]?.internalRelationValue > 1 ? 3 : 0)
          : -999,
        build: () => {
          const evidence = state.items["old-family-letter"]?.name ?? state.items["strange-stone"]?.name ?? state.items["old-book-clue"]?.name;
          return `${evidence ? `你保存的${evidence}与一封远方来信相互印证` : `你出身的旧宅仍有几处从未整理的旧柜与契纸`}。家族当年的衰落，似乎并不像长辈所说的那样简单。`;
        },
        goals: ["调查家族往事", "寻找家族旧人", "设法赎回旧产"],
      },
      {
        id: "relationship", title: "人物：往后的路",
        score: relation ? relation.relation.internalRelationValue + (relation.relation.relationStage === "有意之人" ? 8 : 0)
          + completedPromises.length * 3 + focusCount(state, "community") * 2 : -999,
        build: () => {
          const personName = relation?.person.name ?? "与你并肩走过一段路的人";
          const memory = relation?.relation.memories?.[0]?.text;
          return `${personName}${memory ? `仍记得“${memory}”` : "在六年的往来中逐渐走近你"}。对方问你，下一段路是否愿意继续彼此照应。`;
        },
        goals: ["进一步了解彼此", "处理双方家庭关系", "尝试共同经营家业"],
      },
    ];
    return hooks.sort((a, b) => b.score - a.score);
  }

  function generate(state, context) {
    const ranked = scoreHooks(state, context);
    const primary = ranked[0];
    const closeChoices = ranked.filter((hook, index) => index < 2 && primary.score - hook.score <= 2);
    return {
      primary: { ...primary, text: primary.build() },
      choices: closeChoices.map((hook) => ({ id: hook.id, title: hook.title, text: hook.build(), goals: hook.goals })),
      secondary: ranked.slice(1, 3).map((hook) => ({ id: hook.id, title: hook.title })),
    };
  }

  window.ChapterHook = { generate, scoreHooks };
})();
