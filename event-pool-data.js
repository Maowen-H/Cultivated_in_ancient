(function () {
  const defaults = {
    minAge: 15, maxAge: 79, baseWeight: 20,
    focusWeightModifiers: {}, requiredOrigin: null, requiredFamily: null,
    requiredFlags: [], excludedFlags: [], requiredRelations: {}, requiredAssets: [],
    cooldownMonths: 12, maxOccurrencesPerRun: 2, repeatable: true,
    demoMaxOccurrences: 2, lifetimeMaxOccurrences: 4, lifeStage: ["youth"],
    currentBeat: 1, maxBeats: 1, followUpDelay: 0, resolved: false,
    displayMode: "inline",
    followUpEvents: [], expirationMonths: null, priority: 0,
    requiredWorldStates: [], excludedWorldStates: [],
  };
  const event = (data) => ({ ...defaults, ...data });

  window.EVENT_SCHEDULER_CONFIG = {
    phaseEventLimits: { yearStart: [0, 1], midyear: [1, 2], yearEnd: [1, 2] },
    mix: { focus: 40, relationship: 25, life: 20, rumor: 10, rare: 5 },
    focusTags: {
      farming: ["务农", "农时", "资产"], learning: ["求学", "书籍"],
      trade: ["经商", "投资", "市集"], community: ["人情", "人物", "乡邻"],
      rest: ["家庭", "疾病", "生活"],
    },
    lifeStageMoneyScale: [
      { minAge: 15, maxAge: 24, multiplier: 1 },
      { minAge: 25, maxAge: 39, multiplier: 1.5 },
      { minAge: 40, maxAge: 59, multiplier: 2.2 },
      { minAge: 60, maxAge: 100, multiplier: 2.8 },
    ],
    lowMoneyThreshold: 8,
    largeExpenseThresholdWen: 5000,
    largeExpenseProtectionMonths: 4,
    genericPeople: ["邻居周婶", "族亲陈二叔", "货郎唐七", "村塾方先生", "行商苏娘子"],
  };

  window.GENERAL_EVENT_POOL = [
    event({
      id: "general-old-book-stall", title: "旧书摊", category: "市井见闻",
      tags: ["求学", "书籍", "市集", "物品", "奇遇"], primaryTag: "书籍", baseWeight: 24,
      focusWeightModifiers: { learning: 3, trade: 1.2 }, cooldownMonths: 10, maxOccurrencesPerRun: 3,
      variants: [
        { id: "medical-notes", description: "巷口旧书摊摆着几册药方和农书，书页间似乎夹着一张旧票据。", item: "旧农书" },
        { id: "merchant-ledger", description: "外地书贩带来一箱蒙尘账册，其中几页写着早年的货价和人名。", item: "旧账册" },
        { id: "poetry-letter", description: "散摊上有几册诗文，夹页露出一角未署名的家书。", item: "旧诗文" },
      ],
      choices: [
        { id: "choose-practical", label: "花 2 两挑选实用书籍", conditions: { minStats: { money: 2 } }, result: "你只挑真正用得上的几册，带回去慢慢研读。", effects: { stats: { money: -2, intellect: 2 }, addItems: [{ id: "practical-books", label: "实用旧书" }] } },
        { id: "buy-whole-box", label: "花 6 两整批买下", conditions: { minStats: { money: 6 } }, result: "大半只是普通旧书，却真从夹页中翻出一条可追查的线索。", effects: { stats: { money: -6, intellect: 2 }, addFlags: ["old-book-clue"], addItems: [{ id: "old-book-clue", label: "旧书夹页线索", important: true }] }, delayedConsequences: [{ afterMonths: 8, text: "旧书里的名字再次出现在一张来信上。", effects: { stats: { reputation: 1 } } }] },
        { id: "ask-friend-books", label: "请懂书的朋友帮忙判断", conditions: { relations: { "shen-yan": { min: 2 } } }, result: "沈砚替你剔去滥竽充数的册子，还认出一页旧手迹。", effects: { stats: { intellect: 2 }, relations: [{ characterId: "shen-yan", delta: 1, addSharedEvents: ["general-old-book-stall"] }] } },
        { id: "leave-books", label: "暂不购买", result: "你记下摊位位置，把银钱留给更紧要的事。", effects: {} },
      ],
    }),
    event({
      id: "general-neighbor-borrow", title: "邻里借物", category: "乡邻往来",
      tags: ["家庭", "人情", "乡邻", "务农"], primaryTag: "人情", baseWeight: 25,
      focusWeightModifiers: { community: 2.5, farming: 1.3 }, cooldownMonths: 12, maxOccurrencesPerRun: 3,
      variants: [
        { id: "tools", description: "{person}来借农具，说自家的木柄突然断了，农时却不等人。", item: "农具" },
        { id: "grain", description: "{person}想借几袋粮周转到秋收，语气恳切，却没有说准何时归还。", item: "粮食" },
        { id: "room", description: "{person}家中修屋，想借一间空房暂住几日。", item: "房间" },
      ],
      choices: [
        { id: "lend-free", label: "免费借出", result: "你没有计较眼前得失，这份情被对方记了下来。", effects: { stats: { reputation: 2, grain: -1 }, addFlags: ["neighbor-favor-earned"] }, delayedConsequences: [{ afterMonths: 10, text: "曾受你帮助的邻里送来一份回礼。", effects: { stats: { money: 2 } } }] },
        { id: "lend-fee", label: "收取少量费用", result: "双方把话说清，东西借出，你也得到一点补偿。", effects: { stats: { money: 2, reputation: -1 } } },
        { id: "exchange-help", label: "请对方日后来帮一次忙", result: "你们立下口头约定，把借物变成一次互助。", effects: { addFlags: ["neighbor-help-promised"], stats: { connections: 1 } } },
        { id: "refuse-borrow", label: "婉言拒绝", result: "东西保住了，邻里间却显得生分一些。", effects: { stats: { charm: -1 } } },
      ],
    }),
    event({
      id: "general-house-repair", title: "房屋小修", category: "家业维护",
      displayMode: "important",
      tags: ["资产", "家庭", "支出"], primaryTag: "资产", baseWeight: 20,
      focusWeightModifiers: { rest: 2, community: 1.2 }, cooldownMonths: 14, maxOccurrencesPerRun: 3,
      requiredAssets: ["house"], variants: [
        { id: "windows", description: "连日风雨后，旧屋门窗松动，夜里总有冷风钻进来。", damage: "门窗损坏" },
        { id: "wall", description: "院墙裂开一道长缝，眼下不碍居住，雨季再来却难说。", damage: "墙体开裂" },
        { id: "insects", description: "梁柱下落了细碎木屑，木匠说是虫蛀，越拖越难处理。", damage: "梁柱虫蛀" },
      ],
      choices: [
        { id: "minor-patch", label: "简单修补（2 两）", conditions: { minStats: { money: 2 } }, result: "破损暂时压住了，但未必经得住下一场大雨。", effects: { stats: { money: -2 }, addFlags: ["house-minor-patch"] }, assetEffects: [{ type: "house", status: "尚可" }] },
        { id: "full-repair", label: "彻底修缮（6 两）", conditions: { minStats: { money: 6 } }, result: "工钱花得心疼，房屋却真正稳固下来。", effects: { stats: { money: -6 }, removeFlags: ["house-minor-patch"] }, assetEffects: [{ type: "house", status: "良好", levelDelta: 1 }] },
        { id: "ask-repair-help", label: "请熟人帮忙", result: "熟人替你省下大半工钱，你也欠下了一份要还的人情。", effects: { stats: { money: -1 }, addFlags: ["owe-repair-favor"] }, assetEffects: [{ type: "house", status: "尚可" }] },
        { id: "delay-repair", label: "暂时搁置", result: "银钱留住了，破损也继续留在那里。", effects: { addFlags: ["house-damage-delayed"] }, delayedConsequences: [{ afterMonths: 8, text: "先前搁置的小破损变得更严重。", effects: { stats: { money: -2 } } }] },
      ],
    }),
    event({
      id: "general-short-partnership", title: "短期合伙", category: "买卖机会",
      tags: ["经商", "人物", "投资", "风险"], primaryTag: "经商", baseWeight: 21,
      focusWeightModifiers: { trade: 3, community: 1.2 }, cooldownMonths: 12, maxOccurrencesPerRun: 3,
      variants: [
        { id: "cloth", description: "{person}准备运一批布匹去邻县，想找人共同垫付脚钱。", goods: "布匹" },
        { id: "tea", description: "{person}得到一批价低的茶砖，但商路近来消息不明。", goods: "茶砖" },
        { id: "timber", description: "{person}看中一批木料，若新屋开建便能获利，否则本钱会压很久。", goods: "木料" },
      ],
      choices: [
        { id: "small-share", label: "小额参与（4 两）", conditions: { minStats: { money: 4 } }, result: "你只拿出承担得起的本钱，留下继续观察的余地。", effects: { stats: { money: -4 }, addFlags: ["small-partnership"] }, delayedConsequences: [{ afterMonths: 6, text: "短期合伙结清账目，小份本钱带回了利润。", effects: { stats: { money: 6, commerce: 1 } } }] },
        { id: "large-share", label: "投入大部分本钱（10 两）", conditions: { minStats: { money: 12, commerce: 25 } }, result: "你押下重注，也把自己的名字写进了合伙账册。", effects: { stats: { money: -10 }, addFlags: ["large-partnership"] }, delayedConsequences: [{ afterMonths: 6, text: "合伙买卖到了结账的时候。", effects: { stats: { money: 15, commerce: 2 } } }] },
        { id: "investigate-first", label: "先调查行情", result: "你向渡口和铺户核对了货价，决定看清行情后再答复。", effects: { stats: { intellect: 1, commerce: 1 }, addFlags: ["investigated-partnership"] }, specialAction: { type: "general-investigate-partnership" } },
        { id: "decline-partnership", label: "拒绝合作", result: "你避开了风险，也放过了可能的利润。", effects: {} },
      ],
    }),
    event({
      id: "general-house-guest", title: "家中来客", category: "来客",
      tags: ["家庭", "人物", "传闻", "奇遇", "求学", "经商"], primaryTag: "人物", baseWeight: 24,
      focusWeightModifiers: { community: 2.4, rest: 1.3 }, cooldownMonths: 10, maxOccurrencesPerRun: 4,
      demoMaxOccurrences: 3, lifetimeMaxOccurrences: 7,
      variants: [
        { id: "old-friend", description: "一位长辈旧友途经此地，带着行囊来问能否借住两晚。", guest: "旧友" },
        { id: "merchant", description: "一名外地商旅错过宿头，希望在你家借住，并愿分享沿途消息。", guest: "商旅" },
        { id: "teacher", description: "村塾先生来访，似乎有话想单独与你谈。", guest: "先生" },
      ],
      choices: [
        { id: "warm-welcome", label: "热情接待（2 两）", conditions: { minStats: { money: 2 } }, result: "你备下饭食和干净房间，来客临走前也留下了有用消息。", effects: { stats: { money: -2, reputation: 2, connections: 1 }, addFlags: ["guest-shared-news"] } },
        { id: "simple-welcome", label: "普通招待", result: "招待不算铺张，礼数却没有缺。", effects: { stats: { charm: 1 } } },
        { id: "ask-purpose", label: "先询问来意", result: "你谨慎问清对方身份，避开了不必要的麻烦。", effects: { stats: { intellect: 1 }, addFlags: ["verified-guest"] } },
        { id: "decline-guest", label: "婉言拒绝", result: "来客另寻住处，你也没有把未知麻烦带回家。", effects: { stats: { reputation: -1 } } },
      ],
    }),
    event({
      id: "general-study-opportunity", title: "临时求学机会", category: "求学机会",
      tags: ["求学", "人物", "机会"], primaryTag: "求学", baseWeight: 22,
      focusWeightModifiers: { learning: 3.5, community: 1.2 }, cooldownMonths: 9, maxOccurrencesPerRun: 4,
      variants: [
        { id: "lecture", description: "县学先生临时开讲三日，只收少量旁听弟子。", opportunity: "先生开讲" },
        { id: "essay-meeting", description: "镇上文会缺一名抄录者，帮忙的人可以旁听评文。", opportunity: "文会旁听" },
        { id: "exam-entry", description: "书院补录一个试学名额，需在五日内缴费报名。", opportunity: "试学报名" },
      ],
      choices: [
        { id: "pay-study", label: "支付 4 两参加", conditions: { minStats: { money: 4 } }, result: "你花去一笔钱，也把难得的讲授真正听进心里。", effects: { stats: { money: -4, intellect: 3 }, addExperiences: [{ id: "temporary-study", label: "临时求学", importance: 3 }] } },
        { id: "friend-introduction", label: "请沈砚代为引荐", conditions: { relations: { "shen-yan": { min: 2 } } }, result: "沈砚带你见了县学先生，你得以旁听这次讲学；这份引荐并不等于取得考试资格。", effects: { stats: { intellect: 2 }, relations: [{ characterId: "shen-yan", delta: 1, addSharedEvents: ["general-study-opportunity"] }] } },
        { id: "drop-other-work", label: "放下手头事务参加", focusOnly: ["learning"], result: "你错过一点眼前收入，却完整跟完了这次讲学。", effects: { stats: { money: -1, intellect: 3, diligence: 1 } } },
        { id: "skip-study", label: "暂时不去", result: "你把名额让给旁人，留在家中处理原有事务；这次讲席已经结束。", effects: {} },
      ],
    }),
    event({
      id: "general-farm-anomaly", title: "农事异常", category: "田间异状",
      tags: ["务农", "资产", "天气", "风险"], primaryTag: "务农", baseWeight: 23,
      focusWeightModifiers: { farming: 3.4, rest: 1.1 }, cooldownMonths: 8, maxOccurrencesPerRun: 4,
      requiredAssets: ["field"], variants: [
        { id: "pests", description: "田边叶片出现密密麻麻的虫卵，若扩散开来会伤及整片庄稼。", anomaly: "虫害" },
        { id: "dry-soil", description: "沟渠水位下降，向阳处的泥土已经开始发白开裂。", anomaly: "缺水" },
        { id: "strong-crop", description: "一小片作物长势格外好，似乎比往年的种子更耐贫瘠。", anomaly: "异株" },
      ],
      choices: [
        { id: "pay-farm", label: "花 3 两及时处理", conditions: { minStats: { money: 3 } }, result: "你请来人手和工具，把风险压在扩散之前。", effects: { stats: { money: -3, grain: 5, farming: 1, diligence: 1 } } },
        { id: "inspect-farm", label: "亲自查看并试着处理", result: "你找准了问题所在，也从田里的变化中学到经验。", effects: { stats: { grain: 3, farming: 2, diligence: 1 } }, skillCheck: { stat: "farming", suggested: 18, baseChance: 0.65 }, failureResult: "你花了不少工夫，却没能完全判断变化的原因。好在这次试错也留下了经验。", failureEffects: { stats: { grain: -1, farming: 1 } } },
        { id: "use-tools", label: "使用改良农具", conditions: { hasItems: ["farm-tools"] }, result: "趁手的工具让处理快了许多，损失也更小。", effects: { stats: { grain: 6, farming: 1 } } },
        { id: "observe-farm", label: "先观察几日", result: "你省下眼前费用，也承担了变化继续扩大的可能。", effects: { addFlags: ["farm-risk-observed"] }, delayedConsequences: [{ afterMonths: 4, text: "先前观望的田间异状造成了少量损失。", effects: { stats: { grain: -3 } } }] },
      ],
    }),
    event({
      id: "general-personal-loan", title: "亲友借钱", category: "人情债",
      tags: ["人物", "人情", "银钱", "承诺"], primaryTag: "人物", baseWeight: 20,
      focusWeightModifiers: { community: 2.8, trade: 1.2 }, cooldownMonths: 16, maxOccurrencesPerRun: 3,
      excludedFlags: ["open-personal-loan"], variants: [
        { id: "medical", description: "{person}家中有人急需看病，开口借一笔药钱。", reason: "看病" },
        { id: "exam", description: "{person}想赴外地应试，盘缠尚差一截。", reason: "应试" },
        { id: "turnover", description: "{person}说生意周转不开，却不肯细讲货物去向。", reason: "周转" },
      ],
      choices: [
        { id: "loan-full", label: "借出 6 两", conditions: { minStats: { money: 8 } }, result: "你把银钱交到对方手里，也留下了一张简单借据。", effects: { stats: { money: -6 }, addFlags: ["open-personal-loan"] }, specialAction: { type: "social-loan", amountWen: 6000, dueAfterMonths: 10 } },
        { id: "loan-part", label: "只借 2 两", conditions: { minStats: { money: 2 } }, result: "钱不算多，至少解了对方一时之急。", effects: { stats: { money: -2, reputation: 1 } }, specialAction: { type: "social-loan-small", amountWen: 2000 } },
        { id: "ask-loan-purpose", label: "先查问具体用途", result: "你没有立刻答应，而是把含糊之处问清楚。", effects: { stats: { intellect: 1 }, addFlags: ["checked-loan-purpose"] }, specialAction: { type: "social-participant-memory", delta: 0, memory: "借钱时你曾谨慎查问用途" } },
        { id: "help-without-money", label: "不借钱，改为帮忙找门路", result: "你没有拿出现银，却替对方联系了可行的办法。", effects: { stats: { connections: 1, charm: 1 } }, specialAction: { type: "social-participant-memory", delta: 1, memory: "你没有借钱，但曾帮忙寻找门路" } },
      ],
    }),
    event({
      id: "general-illness", title: "身体不适", category: "疾病",
      displayMode: "important",
      tags: ["疾病", "家庭", "支出"], primaryTag: "疾病", baseWeight: 14,
      focusWeightModifiers: { rest: 0.4, farming: 1.2, trade: 1.2 }, cooldownMonths: 18, maxOccurrencesPerRun: 2,
      demoMaxOccurrences: 2, lifetimeMaxOccurrences: 5,
      variants: [
        { id: "cold-weather", description: "天气骤冷，你起身时头重鼻塞，像是染上了风寒。", disease: "cold" },
        { id: "overwork", description: "连续奔波后肩背酸痛，连抬手都觉得吃力，显然是劳损。", disease: "strain" },
      ],
      choices: [
        { id: "illness-doctor", label: "花 2 两请大夫", conditions: { minStats: { money: 2 } }, result: "你请来大夫诊治。", effects: {}, specialAction: { type: "disease-treatment", treatment: "doctor" } },
        { id: "illness-folk-remedy", label: "花 500 文试偏方", conditions: { minStats: { money: 0.5 } }, result: "你决定试一试流传的偏方。", effects: {}, specialAction: { type: "disease-treatment", treatment: "folk-remedy" } },
        { id: "illness-self-recovery", label: "不花钱，任其自愈", result: "你决定先靠身体慢慢熬过去。", effects: {}, specialAction: { type: "disease-treatment", treatment: "self-recovery" } },
      ],
    }),
    event({
      id: "general-found-property", title: "意外来财或失物", category: "偶然所得",
      displayMode: "important",
      tags: ["奇遇", "银钱", "人物", "道德选择"], primaryTag: "奇遇", baseWeight: 6,
      focusWeightModifiers: { community: 1.3, trade: 1.2 }, cooldownMonths: 30, maxOccurrencesPerRun: 2,
      demoMaxOccurrences: 1, lifetimeMaxOccurrences: 3,
      variants: [
        { id: "money-pouch", description: "回家路上，你在石桥边发现一个沉甸甸的钱袋，内侧绣着陌生商号。", item: "钱袋" },
        { id: "cargo-ticket", description: "旧货堆里夹着一张尚未兑付的货票，落款已经有些模糊。", item: "货票" },
        { id: "old-dividend", description: "远亲托人送来一笔旧账分红，说是多年以前就该结清。", item: "旧账分红" },
      ],
      choices: [
        { id: "find-owner", label: "寻找失主", result: "你费了一番周折找到线索，失主没有让你空手而归。", effects: { stats: { money: 2, reputation: 3 }, addFlags: ["returned-found-property"] }, delayedConsequences: [{ afterMonths: 12, text: "曾找回失物的人给你介绍了一条新门路。", effects: { stats: { connections: 1 } } }], specialAction: { type: "social-found-property", resolution: "returned" } },
        { id: "hold-property", label: "暂时保管并等候消息", result: "你把东西封存起来，决定先看看是否有人寻找。", effects: { addItems: [{ id: "unclaimed-property", label: "待认领失物" }] }, specialAction: { type: "social-found-property", resolution: "held" } },
        { id: "keep-property", label: "据为己有", result: "你得到一笔意外之财，也要承担日后被认出的风险。", effects: { stats: { money: 8, reputation: -2 }, addFlags: ["kept-found-property"] }, specialAction: { type: "social-found-property", resolution: "kept" } },
        { id: "trusted-handler", label: "交给可信人物处理", conditions: { relations: { "shen-yan": { min: 2 } } }, result: "你与沈砚共同查验出处，避开了贸然处置的风险。", effects: { stats: { intellect: 1, reputation: 2 }, relations: [{ characterId: "shen-yan", delta: 1, addSharedEvents: ["general-found-property"] }] } },
      ],
    }),
  ];
})();
