window.ADDITIONAL_MAINLINE_EVENTS = [
  {
    id: "stone-home-01", chainId: "stone-and-home", chainStep: 1,
    category: "异石与旧宅", title: "墙后的旧匣",
    description: "整理旧宅时，你在松动的墙砖后发现一只木匣，里面除了家书，还有一块带金属光泽的异石。",
    conditions: {}, once: true, options: [
      { id: "keep-stone", label: "留下异石与家书慢慢查验", result: "你把木匣收好，决定先弄清它们与旧宅的关系。", effects: { addItems: [{ id: "strange-stone", label: "墙中异石", important: true }, { id: "old-family-letter", label: "墙中家书" }], addFlags: ["kept-strange-stone"], chainProgress: { "stone-and-home": 1 } } },
      { id: "sell-stone", label: "把异石卖给过路行商", result: "行商爽快付钱，却刻意不谈异石来历。", effects: { stats: { money: 8 }, addFlags: ["sold-strange-stone"], chainProgress: { "stone-and-home": 1 } } },
      { id: "ask-craftsman", label: "请老工匠辨认", result: "老工匠认不出材质，却说它像是从高热炉中凝成。", effects: { stats: { connections: 1, intellect: 1 }, addFlags: ["craftsman-saw-stone"], chainProgress: { "stone-and-home": 1 } } },
    ],
  },
  {
    id: "stone-home-02", chainId: "stone-and-home", chainStep: 2,
    category: "异石与旧宅", title: "家书中的地契",
    description: "家书提到旧宅后院曾借给一位匠人，并留下一张边角残缺的地契。如今有人来询问那块地方。",
    conditions: { chainProgress: { "stone-and-home": 1 } }, once: true, options: [
      { id: "verify-deed", label: "花 3 两查验地契", conditions: { minStats: { money: 3 } }, result: "你查清旧契仍有几分效力，也发现来人隐瞒了部分旧事。", effects: { stats: { money: -3, intellect: 2 }, addFlags: ["verified-old-deed"], chainProgress: { "stone-and-home": 2 } } },
      { id: "negotiate-yard", label: "与来人谈一笔使用旧院的交易", result: "你没有急着争所有权，而是换来一份持续租用的约定。", effects: { stats: { money: 5, commerce: 2 }, addFlags: ["leased-old-yard"], chainProgress: { "stone-and-home": 2 } } },
      { id: "protect-old-home", label: "拒绝交出后院，先守住旧宅", result: "你暂时守住院落，也让对方记住了你的态度。", effects: { stats: { reputation: 1 }, addFlags: ["old-yard-dispute"], chainProgress: { "stone-and-home": 2 } } },
    ],
  },
  {
    id: "stone-home-03", chainId: "stone-and-home", chainStep: 3,
    category: "异石与旧宅", title: "识石之人",
    description: "一位游学者听说旧宅异石，愿用自己的见闻交换查验机会；此前的买家也再次出现。",
    conditions: { chainProgress: { "stone-and-home": 2 } }, once: true, options: [
      { id: "study-stone", label: "让游学者共同研究", result: "异石并非宝物，却记录着罕见的冶炼痕迹，家书中的匠人也有了身份线索。", effects: { stats: { intellect: 3, reputation: 2 }, addExperiences: [{ id: "studied-strange-stone", label: "研究异石", importance: 4 }], chainProgress: { "stone-and-home": 3 } } },
      { id: "resell-stone", label: "重新议价出售线索", result: "你没有只卖一块石头，而是把整段线索谈成了更好的价钱。", effects: { stats: { money: 12, commerce: 2 }, addFlags: ["sold-stone-clue"], chainProgress: { "stone-and-home": 3 } } },
      { id: "seal-stone-story", label: "封存木匣，不再让外人介入", result: "秘密仍留在旧宅，但至少没有被旁人拿走。", effects: { addFlags: ["sealed-old-home-secret"], chainProgress: { "stone-and-home": 3 } } },
    ],
  },
  {
    id: "stone-home-finale", chainId: "stone-and-home", chainStep: 4,
    category: "主线回响", title: "旧宅新匾",
    description: "旧宅、家书与异石的线索终于可以告一段落。你需要决定这段旧事如何留在今后的家业中。",
    conditions: { chainProgress: { "stone-and-home": 3 } }, once: true, options: [
      { id: "restore-study-room", label: "修整旧屋，留作书房与陈列", result: "旧宅没有恢复昔日规模，却第一次有了真正属于你的新用途。", effects: { stats: { money: -6, reputation: 3 }, addItems: [{ id: "old-home-plaque", label: "旧宅新匾", important: true }], chainProgress: { "stone-and-home": 4 } } },
      { id: "use-home-business", label: "把旧院改作家业场所", result: "你把旧事化成一份能继续经营的家业。", effects: { stats: { money: 8, commerce: 3 }, addFlags: ["old-home-business"], chainProgress: { "stone-and-home": 4 } } },
      { id: "preserve-family-record", label: "只保存家书与记录", result: "你没有为旧名耗尽家财，却把来龙去脉完整保存下来。", effects: { stats: { intellect: 2, diligence: 1 }, chainProgress: { "stone-and-home": 4 } } },
    ],
  },
  {
    id: "trade-acquaintance-01", chainId: "trade-and-acquaintance", chainStep: 1,
    category: "商路与旧识", title: "旧识的货单",
    description: "家族旧识顾伯川带来一张短途货单。他需要本地人协助，也坦言这条商路近来并不安稳。",
    conditions: {}, once: true, options: [
      { id: "small-trade", label: "小额参与，先看一次结果", result: "你没有重押，却正式踏入这条商路。", effects: { stats: { money: -4, commerce: 1 }, addFlags: ["joined-old-route"], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-01"] }], chainProgress: { "trade-and-acquaintance": 1 } } },
      { id: "investigate-route", label: "先查货价与沿途消息", result: "你暂缓出钱，换来一份更可靠的路线笔记。", effects: { stats: { intellect: 1, commerce: 2 }, addItems: [{ id: "route-notes", label: "商路调查札记" }], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-01"] }], chainProgress: { "trade-and-acquaintance": 1 } } },
      { id: "decline-route", label: "拒绝货单，但保留联系", result: "顾伯川没有勉强，只说以后还有别的机会。", effects: { stats: { charm: 1 }, addFlags: ["declined-first-route"], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-01"] }], chainProgress: { "trade-and-acquaintance": 1 } } },
    ],
  },
  {
    id: "trade-acquaintance-02", chainId: "trade-and-acquaintance", chainStep: 2,
    category: "商路与旧识", title: "迟到的货队",
    description: "约定日期已过，货队仍未到达。顾伯川主张继续等待，另一位合伙人却想立刻止损。",
    conditions: { chainProgress: { "trade-and-acquaintance": 1 } }, once: true, options: [
      { id: "wait-caravan", label: "相信旧识，再等几日", result: "货队终于抵达，但延误让利润少了一截。", effects: { stats: { money: 5, commerce: 1 }, addFlags: ["trusted-gu-bochuan"], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-02"] }], chainProgress: { "trade-and-acquaintance": 2 } } },
      { id: "cut-loss", label: "及时止损，收回能收的本钱", result: "你避开更大风险，也让顾伯川觉得你不够信任他。", effects: { stats: { money: 2 }, addFlags: ["cut-route-loss"], relations: [{ characterId: "gu-bochuan", delta: -1, addSharedEvents: ["trade-acquaintance-02"] }], chainProgress: { "trade-and-acquaintance": 2 } } },
      { id: "find-caravan", label: "亲自沿路寻找货队", result: "你查出延误原因，也第一次独自处理商路事故。", effects: { stats: { commerce: 3, diligence: 1 }, addExperiences: [{ id: "handled-route-delay", label: "处理商路延误", importance: 4 }], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-02"] }], chainProgress: { "trade-and-acquaintance": 2 } } },
    ],
  },
  {
    id: "trade-acquaintance-03", chainId: "trade-and-acquaintance", chainStep: 3,
    category: "商路与旧识", title: "账目上的缺口",
    description: "货款结算时，账目出现一处缺口。它可能是无心错漏，也可能有人故意把损失推给你。",
    conditions: { chainProgress: { "trade-and-acquaintance": 2 } }, once: true, options: [
      { id: "audit-ledger", label: "逐笔核对账目", result: "你核对货票，发现同一笔脚钱被重复记在你的分账上。顾伯川同意更正账目，此事没有另添一笔损失。", effects: { stats: { intellect: 2, commerce: 2 }, addFlags: ["audited-route-ledger"], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-03"] }], chainProgress: { "trade-and-acquaintance": 3 } } },
      { id: "accept-small-loss", label: "承担小部分损失，保住合作", result: "你花钱保住商路关系，但这份退让会被人记住。", effects: { stats: { money: -4, connections: 2 }, addFlags: ["accepted-route-loss"], relations: [{ characterId: "gu-bochuan", delta: 1, addSharedEvents: ["trade-acquaintance-03"] }], chainProgress: { "trade-and-acquaintance": 3 } } },
      { id: "public-dispute", label: "公开追究责任", result: "你追回部分货款，也与其中一名商人彻底交恶。", effects: { stats: { money: 6, reputation: -1 }, addFlags: ["route-feud"], relations: [{ characterId: "gu-bochuan", delta: -2, addSharedEvents: ["trade-acquaintance-03"] }], chainProgress: { "trade-and-acquaintance": 3 } } },
    ],
  },
  {
    id: "trade-acquaintance-finale", chainId: "trade-and-acquaintance", chainStep: 4,
    category: "主线回响", title: "是否长久合伙",
    description: "这条商路已经走过数次。顾伯川提出立一份长期契约，也允许你就此退出。",
    conditions: { chainProgress: { "trade-and-acquaintance": 3 } }, once: true, options: [
      { id: "sign-route-contract", label: "出6两签约；途中可能另需脚钱", conditions: { minStats: { money: 6 } }, result: "你与顾伯川签下长期商路契约，先投入6两；途中是否追加脚钱仍由你决定。", effects: { stats: { money: -6, commerce: 3, reputation: 2 }, addItems: [{ id: "route-contract", label: "长期商路契约", important: true }], relations: [{ characterId: "gu-bochuan", delta: 2, addAgreements: ["长期商路合伙"], addSharedEvents: ["trade-acquaintance-finale"] }], chainProgress: { "trade-and-acquaintance": 4 } }, specialAction: { type: "long-project-start-route", partnerId: "gu-bochuan", alreadyPaidWen: 6000 } },
      { id: "independent-route", label: "保留往来，但独立经营", result: "你不再依附旧识，却仍保留可以互通消息的关系。", effects: { stats: { commerce: 2, diligence: 2 }, addFlags: ["independent-trader"], relations: [{ characterId: "gu-bochuan", delta: 1, addAgreements: ["互通商路消息"], addSharedEvents: ["trade-acquaintance-finale"] }], chainProgress: { "trade-and-acquaintance": 4 } } },
      { id: "leave-route", label: "结清账目，退出商路", result: "你收回本钱，把这段经历留作以后判断风险的尺度。", effects: { stats: { money: 8, intellect: 1 }, relations: [{ characterId: "gu-bochuan", delta: 0, addSharedEvents: ["trade-acquaintance-finale"] }], chainProgress: { "trade-and-acquaintance": 4 } } },
    ],
  },
];

window.MAINLINE_CATALOG = [
  {
    id: "spring-and-study", title: "春耕与求学",
    eventIds: ["spring-study-01", "spring-study-favor", "spring-study-notes", "spring-study-crossroads", "spring-study-finale-friend", "spring-study-finale-rival"],
    baseWeight: 10,
    identityWeights: { "poor-scholar": 7, freeholder: 4, "fallen-gentry": 3 },
    focusWeights: { learning: 7, farming: 4 },
    abilityWeights: { intellect: [20, 4], farming: [20, 3], diligence: [20, 3] },
  },
  {
    id: "stone-and-home", title: "异石与旧宅",
    eventIds: ["stone-home-01", "stone-home-02", "stone-home-03", "stone-home-finale"],
    baseWeight: 10,
    identityWeights: { "fallen-gentry": 9 },
    familyWeights: { shen: 3, gu: 4, lu: 3, xie: 3 },
    focusWeights: { learning: 3, rest: 3 },
    abilityWeights: { intellect: [20, 3], charm: [20, 2] },
  },
  {
    id: "trade-and-acquaintance", title: "商路与旧识",
    eventIds: ["trade-acquaintance-01", "trade-acquaintance-02", "trade-acquaintance-03", "trade-acquaintance-finale"],
    baseWeight: 10,
    identityWeights: { "merchant-branch": 9, "fallen-gentry": 3 },
    focusWeights: { trade: 8, community: 3 },
    abilityWeights: { commerce: [20, 5], charm: [20, 2] },
  },
];
