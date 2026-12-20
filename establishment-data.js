(function () {
  const COMMON_STAGE_WEIGHTS = { youth: 0.15, establishment: 1.8, expansion: 1, laterLife: 0.35, elder: 0.1 };
  const FOCUS = {
    farming: { farming: 2.1 }, learning: { learning: 2.1 }, trade: { trade: 2.1 },
    community: { community: 2.1 }, rest: { rest: 2.1 },
  };

  const config = {
    startAge: 22,
    summaryAge: 35,
    startDemoYear: 8,
    endDemoYear: 20,
    maxFocusChildren: 2,
    familyDevelopmentGuaranteeMonths: 24,
    majorExpenseProtectionMonths: 4,
    spouseIncomeByOccupation: {
      书生: 520, 同窗: 520, 商人: 720, 货商: 720, 工匠: 650, 木匠: 650,
      农户: 560, 自耕农: 560, 账房: 680, 伙计: 520, 行商伙计: 580,
      先生: 700, 县学先生: 700, 书商学徒: 560, 里正书吏: 620,
      小贩: 560, 乡邻: 500, default: 500,
    },
    spouseExpense: 280,
    childExpense: { infant: 190, earlyChildhood: 170, childhood: 210, youth: 240 },
    stageGoals: [
      { id: "study-career", icon: "📖", title: "求学立身", text: "把已有学识化作一条更宽的路。", target: 4, signals: ["study", "learning"] },
      { id: "trade-business", icon: "🧮", title: "商路初成", text: "让买卖不再只是一两次机会。", target: 4, signals: ["trade", "business"] },
      { id: "land-estate", icon: "🌾", title: "家业兴旺", text: "稳住田产与经营，让家中有长久进项。", target: 4, signals: ["farming", "asset"] },
      { id: "family-home", icon: "🏡", title: "安顿一家", text: "建立稳定的家庭关系，也照顾彼此的生活。", target: 3, signals: ["family", "relationship"] },
      { id: "family-secret", icon: "📜", title: "旧事寻根", text: "沿着旧物与故人，继续查明家族往事。", target: 3, signals: ["family-secret", "ancestral"] },
      { id: "reputation-network", icon: "⭐", title: "立足乡里", text: "让信誉与人脉成为家业的另一根梁柱。", target: 4, signals: ["community", "reputation"] },
    ],
  };

  function choice(id, label, result, effects = {}, extra = {}) {
    return { id, label, result, effects, ...extra };
  }

  function event({ id, title, category, tags, focus, variants, choices, ...extra }) {
    return {
      id, title, category, tags, primaryTag: tags[0], minAge: 21, maxAge: null, minMonth: 72,
      baseWeight: 10, focusWeightModifiers: focus ? FOCUS[focus] : {}, annualFocusWeights: focus ? FOCUS[focus] : {},
      lifeStage: ["youth", "establishment", "expansion", "laterLife"], lifeStageWeights: COMMON_STAGE_WEIGHTS,
      cooldownMonths: 12, demoMaxOccurrences: 1, lifetimeMaxOccurrences: 4,
      maxOccurrences: 4, repeatable: true, priority: 0, displayMode: "inline",
      actorScope: id.startsWith("est-child-") && id !== "est-child-arrival" ? "child" : id.startsWith("est-spouse-") || id === "est-anniversary" ? "spouse" : undefined,
      actorSelectionMode: id.startsWith("est-child-") && id !== "est-child-arrival" ? "choose" : "automatic",
      minActorAge: id === "est-child-enlightenment" ? 3 : undefined,
      maxActorAge: id === "est-child-enlightenment" ? 6 : id === "est-child-companionship" ? 14 : id.startsWith("est-child-") && id !== "est-child-arrival" ? 17 : undefined,
      variants: variants.map((description, index) => ({ id: `${id}-v${index + 1}`, description })),
      choices, ...extra,
    };
  }

  const events = [
    // 婚恋与伴侣：6类
    event({ id: "est-courtship-confirm", title: "把心意说清", category: "婚恋", tags: ["人物", "家庭"], focus: "community",
      requiredFamilyState: { unmarried: true, hasCourtshipCandidate: true }, cooldownMonths: 18, lifetimeMaxOccurrences: 3, displayMode: "important",
      variants: ["相识已久的人与你谈起往后的生活。眼前并非一句浪漫话，而是两家现实的安排。", "一封短笺没有催促，只问你是否愿意把彼此放进未来的打算。"],
      choices: [
        choice("courtship-accept", "愿意认真走下去", "你们约定先把现实条件一件件谈清。", {}, { specialAction: { type: "establishment-engage" } }),
        choice("courtship-delay", "再等半年", "你没有敷衍，只请求给彼此半年时间。", {}, { specialAction: { type: "establishment-delay-courtship" } }),
        choice("courtship-decline", "坦白婉拒", "你把话说清，也结束了这段悬而未决的心意。", {}, { specialAction: { type: "establishment-decline-courtship" } }),
      ] }),
    event({ id: "est-wedding-plans", title: "婚期与家计", category: "婚约", tags: ["家庭", "人物"], focus: "rest",
      requiredFlags: ["engaged"], excludedFlags: ["married"], cooldownMonths: 6, lifetimeMaxOccurrences: 3, displayMode: "important",
      variants: ["婚期可以定下了，但宴席、住处和两家的体面都需要取舍。", "双方长辈递来几个日子，也把婚后住处与家计摆上桌面。"],
      choices: [
        choice("wedding-simple", "从简成婚（5两）", "仪式不铺张，彼此却郑重地成了一家人。", {}, { conditions: { minStats: { money: 5 } }, specialAction: { type: "establishment-marry", costWen: 5000 } }),
        choice("wedding-family", "请亲友共办（2两）", "亲友分担了杂事，你们也欠下几份要记得回报的人情。", {}, { conditions: { minStats: { money: 2 } }, specialAction: { type: "establishment-marry", costWen: 2000, favor: true } }),
        choice("wedding-delay", "延期一次", "你们把婚期往后推了半年，约定不再无限拖延。", {}, { conditions: { lacksFlags: ["wedding-delayed-once"] }, specialAction: { type: "establishment-delay-wedding" } }),
        choice("wedding-end", "结束婚约", "现实条件始终无法达成，你们郑重结束了婚约。", {}, { specialAction: { type: "establishment-end-engagement" } }),
      ] }),
    event({ id: "est-spouse-shared-plan", title: "两人的家计", category: "伴侣", tags: ["家庭", "人物"], focus: "rest", requiredFlags: ["married"],
      variants: ["夜里清点家账时，伴侣提议把来年的积蓄用在一件真正长久的事上。", "伴侣把自己的收入与家中开销摊在桌上，想与你共同定一条路。"],
      choices: [choice("plan-save", "先积蓄应急", "你们留下了一笔更稳妥的家底。", { stats: { diligence: 1 } }), choice("plan-invest", "留意家业机会", "你们约定遇到合适资产再共同投入。", { addFlags: ["spouse-seeks-asset"] }), choice("plan-study", "支持一人继续学习", "共同承担让学习不再只是个人的事。", { stats: { intellect: 1 } })] }),
    event({ id: "est-spouse-work-change", title: "伴侣的营生", category: "伴侣", tags: ["家庭", "经商"], focus: "trade", requiredFlags: ["married"],
      variants: ["伴侣得到一份新的营生邀请，收入更高，却要承担更多往来。", "熟人愿意让伴侣参与一桩稳定买卖，但前几个月需要投入本钱。"],
      choices: [choice("work-steady", "继续原有营生", "家中收入没有骤变，胜在安稳。", {}, { specialAction: { type: "establishment-spouse-work", mode: "steady" } }), choice("work-change", "拿3两尝试新营生", "伴侣接下新差事，往后收入将随职业变化。", {}, { conditions: { minStats: { money: 3 } }, specialAction: { type: "establishment-spouse-work", mode: "upgrade", costWen: 3000 } }), choice("work-discuss", "先请熟人打听", "你们没有急着答应，先把风险问清。", {}, { specialAction: { type: "establishment-inquire-spouse-work" } })] }),
    event({ id: "est-spouse-care", title: "病中的照料", category: "伴侣", tags: ["疾病", "家庭"], focus: "rest", requiredFlags: ["married"], cooldownMonths: 24, displayMode: "important",
      variants: ["伴侣染了风寒，仍惦记着未做完的营生。", "几日劳累后，伴侣病倒在家，家中事情也慢了下来。"],
      choices: [choice("care-doctor", "请大夫诊治", "大夫开了药，也叮嘱这几日不要再硬撑。", {}, { specialAction: { type: "establishment-treat-member", treatment: "doctor" } }), choice("care-herbs", "使用家中药材", "存下的药材终于派上用场。", {}, { conditions: { hasItems: ["medicine-stock"] }, specialAction: { type: "establishment-treat-member", treatment: "herbs" } }), choice("care-rest", "分担事务让其休养", "你接下更多家事，伴侣得以安稳休息。", { stats: { diligence: 1 } }, { specialAction: { type: "establishment-treat-member", treatment: "rest" } })] }),
    event({ id: "est-anniversary", title: "旧日约定", category: "伴侣", tags: ["人物", "家庭"], focus: "community", requiredFlags: ["married"], cooldownMonths: 24,
      variants: ["收拾旧物时，你们翻到订亲时留下的短笺。", "忙完一年家事，伴侣提起你们当初共同许下的愿望。"],
      choices: [choice("anniversary-time", "留半日相伴", "这半日没有直接收益，却让两人的关系更稳。", { stats: { charm: 1 } }, { specialAction: { type: "establishment-spouse-relation", delta: 1 } }), choice("anniversary-gift", "买一份小礼（1两）", "礼物不算贵重，心意却没有被日子磨掉。", { stats: { money: -1 } }, { specialAction: { type: "establishment-spouse-relation", delta: 2 } }), choice("anniversary-busy", "先把家事做完", "伴侣理解眼下的忙碌，也希望下次不再错过。", { stats: { diligence: 1 } })] }),

    // 家业经营：10类
    event({ id: "est-first-business", title: "第一份家业机会", category: "家业机会", tags: ["经商", "资产"], focus: "trade", requiredFamilyState: { lacksOperatingAsset: true }, cooldownMonths: 18,
      variants: ["镇上一间小铺准备转手，可购买、合伙或短租。合伙需先投18两，经营有月维护与行情波动，两年后可续营或退出。", "一位工匠离乡，留下的小铺寻找接手人。合伙需投18两，此后分取经营收入，也共担维护成本；两年后再议。"],
      choices: [choice("business-buy", "购买一处小铺（45两）", "你付清价款，第一次拥有了能持续经营的铺面。", {}, { conditions: { minStats: { money: 45 } }, specialAction: { type: "establishment-buy-asset", templateId: "shop", costWen: 45000 } }), choice("business-partner", "与熟人合伙（18两）", "你以较少本钱入股，收益和决定都需要与人商量。", {}, { conditions: { minStats: { money: 18 }, connections: 1 }, specialAction: { type: "establishment-buy-asset", templateId: "shop", costWen: 18000, partnership: true } }), choice("business-lease", "先短租经营（8两）", "你用较低本钱取得经营权，先验证自己能否把铺面做起来。", {}, { conditions: { minStats: { money: 8 } }, specialAction: { type: "establishment-buy-asset", templateId: "shop", costWen: 8000, lease: true } }), choice("business-pass", "暂不接手", "你记下行情，没有为开业而勉强负债。", {})] }),
    event({ id: "est-shop-traffic", title: "铺面客流", category: "经营", tags: ["经商", "资产"], focus: "trade", requiredAssets: ["shop"],
      variants: ["新驿道带来一批过路客，铺面一时忙不过来。", "节庆临近，店门前的客流比往日多了不少。"],
      choices: [choice("traffic-stock", "加购货物（4两）", "货备得及时，旺季没有白白错过。", { stats: { commerce: 1, money: 2 } }, { conditions: { minStats: { money: 4 } } }), choice("traffic-help", "请熟人临时帮忙", "人情让忙乱变得可控，也记下了一份往来。", { stats: { connections: 1 } }), choice("traffic-steady", "维持原有规模", "你没有冒进，铺面稳稳接住了能做的买卖。", { stats: { diligence: 1 } })] }),
    event({ id: "est-goods-backlog", title: "货物积压", category: "经营风险", tags: ["风险", "经商"], focus: "trade", requiredAssets: ["shop"],
      variants: ["一批货迟迟卖不动，占住了铺面大半周转钱。", "季节已过，仓中的货再放下去只会继续贬值。"],
      choices: [choice("backlog-discount", "降价清货", "你收回大部分本钱，也腾出了周转空间。", { stats: { commerce: 1, money: -1 } }), choice("backlog-route", "托商路朋友代销", "熟人带走部分货，回款要再等一阵。", { stats: { connections: 1 }, addFlags: ["pending-consignment"] }, { specialAction: { type: "establishment-backlog-wait", mode: "consignment" } }), choice("backlog-hold", "继续等待行情", "你保留了货物，也承担价格继续变化的风险。", { addFlags: ["holding-backlog"] }, { specialAction: { type: "establishment-backlog-wait", mode: "hold" } })] }),
    event({ id: "est-partner-expansion", title: "合伙人谈扩张", category: "经营", tags: ["人物", "资产"], focus: "trade", requiredFamilyState: { hasPartneredAsset: true },
      variants: ["合伙人想添一间门面，希望你也拿出更多本钱。", "买卖渐稳，合伙人提出升级设备，扩大接单范围。"],
      choices: [choice("expand-pay", "梳理分工，稳步经营", "你们整理订单与分工，为经营改善打下基础。", {}, { specialAction: { type: "establishment-upgrade-asset" } }), choice("expand-negotiate", "重新商议分成", "你没有只看眼前收益，把权责也说清楚了。", { stats: { commerce: 1 } }), choice("expand-decline", "暂不扩张", "合伙人有些失望，但家业没有因此失控。", {})] }),
    event({ id: "est-workshop-breakdown", title: "作坊设备损坏", category: "经营风险", tags: ["资产", "支出"], focus: "trade", requiredAssets: ["workshop"],
      variants: ["作坊的主轴突然断裂，眼下只能停工。", "一套常用工具磨损严重，再硬撑可能伤人。"],
      choices: [choice("repair-full", "彻底修好（6两）", "设备恢复良好，往后停工风险也降低了。", {}, { conditions: { minStats: { money: 6 } }, specialAction: { type: "establishment-repair-asset", costWen: 6000, condition: "良好" } }), choice("repair-simple", "简单修补（2两）", "作坊先恢复了运转，但隐患还没有完全消失。", {}, { conditions: { minStats: { money: 2 } }, specialAction: { type: "establishment-repair-asset", costWen: 2000, condition: "尚可" } }), choice("repair-help", "请工匠熟人帮忙", "你省下部分钱，也欠下要回报的人情。", { stats: { connections: 1 } }, { specialAction: { type: "establishment-repair-asset", costWen: 500, condition: "尚可" } })] }),
    event({ id: "est-field-opportunity", title: "田地出售机会", category: "家业机会", tags: ["务农", "资产"], focus: "farming",
      variants: ["邻村田主准备迁居，愿意出售一亩水田。", "一块与家田相邻的薄田挂牌出售，整治后或许能连成一片。"],
      choices: [choice("field-buy", "购买一亩田（18两）", "田契写下你的名字，家中田产实实在在多了一亩。", {}, { conditions: { minStats: { money: 18 } }, specialAction: { type: "establishment-buy-asset", templateId: "field", costWen: 18000 } }), choice("field-bargain", "凭经商能力议价", "你把地况与价格谈明白，省下一部分价款。", {}, { conditions: { minStats: { commerce: 20, money: 15 } }, specialAction: { type: "establishment-buy-asset", templateId: "field", costWen: 15000 } }), choice("field-rent", "先租种一年（3两）", "你没有立刻买下，先用一季收成检验地力。", { stats: { money: -3, farming: 1 }, addFlags: ["rented-field"] }), choice("field-pass", "放弃", "你没有让扩地愿望冲破家中承受能力。", {})] }),
    event({ id: "est-rent-arrears", title: "租户拖欠", category: "经营", tags: ["资产", "人物"], focus: "community", requiredAssets: ["rental"],
      variants: ["小院租户迟迟没有交租，说家中刚遇到难处。", "租户只凑出一半租钱，请你宽限到秋收后。"],
      choices: [choice("rent-extend", "宽限半年", "你与租户写下半年后再核对欠租的约定，眼下没有收到这笔租金。", { stats: { reputation: 1 }, addFlags: ["rent-deferred"] }, { specialAction: { type: "establishment-rent-wait" } }), choice("rent-partial", "先收一半", "双方把数目写清，没有把体谅变成糊涂账。", { stats: { money: 1, commerce: 1 } }), choice("rent-end", "结束租约", "你收回小院，准备寻找更稳定的租户。", {}, { specialAction: { type: "establishment-asset-status", status: "空置" } })] }),
    event({ id: "est-warehouse-damp", title: "仓库受潮", category: "经营风险", tags: ["资产", "风险"], focus: "rest", requiredAssets: ["warehouse"],
      variants: ["连日阴雨后，仓墙渗水，几袋粮食已经发潮。", "仓库地面返潮，若不处理，存货会继续受损。"],
      choices: [choice("damp-repair", "铺石抬高地面（4两）", "仓库变得干燥，往后储存更可靠。", {}, { conditions: { minStats: { money: 4 } }, specialAction: { type: "establishment-repair-asset", costWen: 4000, condition: "良好" } }), choice("damp-move", "暂时转移货物", "你保住大部分存货，却耽误了几日营生。", { stats: { diligence: 1, money: -1 } }), choice("damp-ignore", "先搁置", "潮气没有自行散去，损耗风险继续存在。", { addFlags: ["warehouse-damp"] })] }),
    event({ id: "est-trade-interruption", title: "商路暂断", category: "经营风险", tags: ["传闻", "经商"], focus: "trade", requiredAssets: ["shop"],
      variants: ["渡口封了几日，常用货物送不进镇。", "外地关卡突然收紧，铺面的补货价涨了。"],
      choices: [choice("route-stock", "动用库存维持", "先前留下的货让铺面没有立刻断供。", { stats: { commerce: 1 } }), choice("route-local", "改收本地货", "利润薄了些，却结识了新的供货人。", { stats: { connections: 1, money: -1 } }), choice("route-close", "缩短营业", "你减少损失，也放弃了一部分客流。", { stats: { money: -1 } })] }),
    event({ id: "est-large-order", title: "一笔大订单", category: "经营机会", tags: ["经商", "机会"], focus: "trade", requiredFamilyState: { hasOperatingAsset: true },
      variants: ["一位远客想一次订走大批货，但交期很紧。", "乡绅家办喜事，询问你能否承接一笔超出平日规模的订单。"],
      choices: [choice("order-self", "依靠经营能力接下", "你把人手与货期安排妥当，订单成为家业的新口碑。", { stats: { commerce: 2, reputation: 1, money: 5 } }, { skillCheck: { stat: "commerce", suggested: 30, baseChance: 0.65 } }), choice("order-pay", "花5两雇人协助", "额外人手让交付更稳，利润也薄了一些。", { stats: { money: 2, diligence: 1 } }, { conditions: { minStats: { money: 5 } } }), choice("order-decline", "不冒险接单", "你保住现有经营，没有让一单生意拖垮全部周转。", {})] }),
    event({ id: "est-hire-helper", title: "是否雇人", category: "家业", tags: ["资产", "家庭"], focus: "rest", requiredFamilyState: { hasOperatingAsset: true },
      variants: ["家业事务渐多，一个人照看已经有些吃力。", "熟人推荐了一名可靠伙计，问你是否愿意长期雇用。"],
      choices: [choice("hire", "雇用伙计（每月增支）", "家业有人协助，往后经营更稳，也多了一项固定开销。", {}, { specialAction: { type: "establishment-hire-helper" } }), choice("family-manage", "与家人分担", "你们重新安排家中分工，省下钱却更忙碌。", { stats: { diligence: 1 } }), choice("stay-small", "维持现状", "你没有盲目扩大，仍按原有规模经营。", {})] }),

    // 子女与家庭：5类
    event({ id: "est-child-arrival", title: "家中添丁", category: "家庭", tags: ["家庭", "人物"], focus: "rest", requiredFamilyState: { canAddChild: true }, cooldownMonths: 24, lifetimeMaxOccurrences: 2, displayMode: "important",
      variants: ["家中迎来一个需要长期照料的孩子。你需要认真决定是否接下这份责任。", "亲族遭逢变故，希望将年幼的孩子托付到你家照料。"],
      choices: [choice("child-welcome", "接纳孩子，商量名字", "孩子来到家中，往后的日子多了一份牵挂。", {}, { specialAction: { type: "establishment-add-child" } }), choice("child-support", "帮忙寻找合适住处", "你承担一笔帮助，却没有草率改变家庭结构。", { stats: { money: -2, reputation: 1 } }), choice("child-decline", "说明眼下无力承担", "你把现实说清，没有许下做不到的承诺。", {})] }),
    event({ id: "est-child-illness", title: "孩子夜里发热", category: "家庭疾病", tags: ["疾病", "家庭"], focus: "rest", requiredFamilyState: { hasChild: true }, cooldownMonths: 18, displayMode: "important",
      variants: ["孩子夜里发热，哭声比平日虚弱。", "换季后孩子咳嗽不止，家中人都没睡安稳。"],
      choices: [choice("child-doctor", "请大夫（2两）", "大夫及时诊治，孩子很快安稳下来。", {}, { conditions: { minStats: { money: 2 } }, specialAction: { type: "establishment-child-care", mode: "doctor", costWen: 2000 } }), choice("child-herbs", "使用药材", "家中备药缓解了病势，也省下一笔诊金。", {}, { conditions: { hasItems: ["medicine-stock"] }, specialAction: { type: "establishment-child-care", mode: "herbs" } }), choice("child-watch", "轮流守夜照料", "你们付出几日时间，孩子也记住了被抱在怀里的安心。", { stats: { diligence: 1 } }, { specialAction: { type: "establishment-child-care", mode: "rest" } })] }),
    event({ id: "est-child-enlightenment", title: "第一次启蒙", category: "子女成长", tags: ["求学", "家庭"], focus: "learning", requiredFamilyState: { hasChildAge3: true }, cooldownMonths: 24,
      variants: ["孩子开始追问招牌上的字，你意识到启蒙的时候到了。", "孩子能安静坐一会儿了，常翻看家中的旧书和账本。"],
      choices: [choice("teach-self", "亲自教认字", "孩子把你的声音与最初几个字记在一起。", { stats: { intellect: 1 } }, { specialAction: { type: "establishment-child-growth", trait: "好学", growth: 2 } }), choice("teacher", "花3两请先生启蒙", "先生因材施教，孩子有了更系统的开端。", { stats: { money: -3 } }, { specialAction: { type: "establishment-child-growth", trait: "专注", growth: 3 } }), choice("craft", "先从生活手艺教起", "孩子从分辨粮种和工具开始认识世界。", { stats: { diligence: 1 } }, { specialAction: { type: "establishment-child-growth", trait: "务实", growth: 2 } })] }),
    event({ id: "est-child-companionship", title: "留一点陪伴", category: "子女成长", tags: ["家庭", "人物"], focus: "rest", requiredFamilyState: { hasChild: true }, cooldownMonths: 12,
      variants: ["你正忙着家业，孩子却拿着自己做的小东西等你看。", "孩子在门边等了很久，只想听你讲一段从前的故事。"],
      choices: [choice("child-time", "停下手中事陪一会儿", "这段时间没有进账，却成为孩子记得的片刻。", {}, { specialAction: { type: "establishment-child-growth", trait: "亲近", growth: 2, relation: 2 } }), choice("child-later", "约定忙完再陪", "你把约定记进心里，之后需要真正兑现。", { addFlags: ["owed-child-time"] }, { specialAction: { type: "establishment-child-growth", trait: "懂事", growth: 1 } }), choice("child-ignore", "让孩子自己玩", "孩子安静走开，也渐渐习惯不来打扰你。", {}, { specialAction: { type: "establishment-child-growth", trait: "独立", growth: 1, relation: -1 } })] }),
    event({ id: "est-family-disagreement", title: "养育的分歧", category: "家庭", tags: ["家庭", "人物"], focus: "community", requiredFamilyState: { spouseAndChild: true }, cooldownMonths: 18,
      variants: ["伴侣希望对孩子严格些，你却担心要求过早。", "孩子犯了小错，你和伴侣对该如何回应有不同想法。"],
      choices: [choice("discuss", "先听彼此理由", "你们没有当着孩子争执，最后定下共同做法。", { stats: { charm: 1 } }, { specialAction: { type: "establishment-spouse-relation", delta: 1 } }), choice("firm", "坚持自己的办法", "事情按你的意思处理，伴侣却保留了意见。", {}, { specialAction: { type: "establishment-spouse-relation", delta: -1 } }), choice("observe", "先观察孩子反应", "你们把判断延后，也更认真留意孩子的需要。", { stats: { intellect: 1 } })] }),

    // 人物与社会：5类
    event({ id: "est-old-friend-cooperation", title: "旧友再来", category: "人物", tags: ["人物", "合作"], focus: "community",
      variants: ["多年旧识带来一桩合作，言谈间也提起这些年的变化。", "一位故人从外地回来，手中正好有与你家业相合的门路。"], choices: [choice("friend-coop", "先共同试一笔小单", "你们写下小单的分工与交付日，先试着把货送到镇上。", { stats: { connections: 1, commerce: 1 } }), choice("friend-talk", "先叙旧，问清近况", "你问明对方如今做的营生，把合作留待以后再谈。", { stats: { charm: 1 } }), choice("friend-pass", "婉拒这笔合作", "你说明眼下无暇合伙，这笔小单由对方另找人手。", {})] }),
    event({ id: "est-relative-request", title: "亲族的请求", category: "人物", tags: ["家庭", "人情"], focus: "community",
      variants: ["族亲想借用你的名望为一件小事作保。", "远亲希望在家中暂住一个月，等找到营生再搬走。"], choices: [choice("relative-help", "在能力内帮忙", "这份帮助被亲族认真记下。", { stats: { reputation: 1, money: -1 } }), choice("relative-exchange", "提出互相帮忙", "人情有来有往，也没有变成单方面负担。", { stats: { connections: 1 } }), choice("relative-decline", "说明困难婉拒", "请求没有答应，边界却说得清楚。", {})] }),
    event({ id: "est-neighbor-mutual-aid", title: "乡邻互助", category: "乡里", tags: ["人物", "务农"], focus: "farming",
      variants: ["几户人家商量合力清理公共水渠。", "邻里准备共同修一段损坏的道路。"], choices: [choice("aid-work", "亲自出力", "你与乡邻一起把事情做完。", { stats: { diligence: 1, reputation: 1 } }), choice("aid-money", "出2两请人", "你虽未到场，也承担了该承担的一份。", { stats: { money: -2, reputation: 1 } }), choice("aid-skip", "暂不参与", "这次公共事务没有你的身影。", {})] }),
    event({ id: "est-mentor-return", title: "旧师来信", category: "人物", tags: ["求学", "人物"], focus: "learning",
      variants: ["旧日先生来信，问你这些年是否还在读书。", "曾指点过你的长辈路过本地，愿意抽半日看看你的进境。"], choices: [choice("mentor-study", "带上近作请教", "几句点拨让你重新看清学问上的短处。", { stats: { intellect: 2 } }), choice("mentor-family", "请教家业与读书如何兼顾", "先生没有给标准答案，只提醒你别忘了最初为何读书。", { stats: { diligence: 1 } }), choice("mentor-miss", "事务繁忙，不去打扰", "机会过去，先生只留下简短问候。", {})] }),
    event({ id: "est-trade-honesty", title: "货物的成色", category: "经商", tags: ["经商", "声望"], focus: "trade", cooldownMonths: 24,
      variants: ["一批货的成色略有瑕疵，买家尚未发现。", "交货前发现货单把次品记作了上品。"],
      choices: [choice("trade-disclose", "如实说明并补足差价", "你把瑕疵说清，买家愿意继续往来。", { stats: { reputation: 2, money: -1 } }), choice("trade-conceal", "隐瞒瑕疵照价交货", "买家核验时发现了问题，乡里开始质疑你的诚信。", { stats: { reputation: -3, money: 2 } })] }),
    event({ id: "est-delivery-debt", title: "交货后的尾款", category: "经商", tags: ["经商", "声望"], focus: "trade", cooldownMonths: 24,
      variants: ["货已送到，约好的尾款仍握在你手里，伙计等着结清。", "合伙人按期交货，你却发现账上还有一笔该付的工钱。"],
      choices: [choice("debt-pay", "按约结清", "你核对货单后付清尾款，双方继续按约往来。", { stats: { money: -2, reputation: 1 } }), choice("debt-delay-honest", "说明难处并约定新日期", "你把账目摊开，对方答应再宽限几日。", {}), choice("debt-evade", "恶意拖欠", "伙计拿着欠条找到里正，乡里知道你故意拖欠。", { stats: { money: 2, reputation: -3 } })] }),
    event({ id: "est-public-duty", title: "公事与私情", category: "乡里", tags: ["声望", "人物"], focus: "community", cooldownMonths: 24,
      variants: ["乡里托你分配修路用度，熟人私下请你偏袒自家。", "公共水渠迟迟未修，有人请你先把工钱拨给亲友。"],
      choices: [choice("duty-fair", "按账公平办理", "你把账目公开，众人虽有争议却认可规矩。", { stats: { reputation: 2, diligence: 1 } }), choice("duty-favor", "利用关系偏袒熟人", "偏袒的账目被人查出，你须当众解释。", { stats: { reputation: -3, connections: 1 } }), choice("duty-ignore", "接下后又搁置不办", "修缮延误，乡邻不再放心把公事交给你。", { stats: { reputation: -2 } })] }),
    event({ id: "est-community-reputation", title: "乡里的评价", category: "乡里", tags: ["声望", "人物"], focus: "community",
      variants: ["里正想请你协助调解一桩小纠纷。", "乡邻推举你替大家与外来货商谈一次价格。"], choices: [choice("reputation-help", "出面协助", "事情未必尽善，却让人看见你愿意负责。", { stats: { reputation: 2, charm: 1 } }), choice("reputation-expert", "请更合适的人出面", "你没有贪图名声，而是找到了真正擅长的人。", { stats: { connections: 1, reputation: 1 } }), choice("reputation-decline", "不贸然承担", "你避开一件超出能力的事。", {})] }),

    // 疾病、风险与意外：4类
    event({ id: "est-business-strain", title: "经营压力", category: "疾病与风险", tags: ["疾病", "经商"], focus: "trade", requiredFamilyState: { hasOperatingAsset: true }, cooldownMonths: 18,
      variants: ["连续几个月操心账目，你常在夜里醒来。", "家业与家事叠在一起，劳损开始影响白日营生。"], choices: [choice("strain-rest", "休养一个月", "你放慢脚步，避免把小病拖成大病。", {}, { specialAction: { type: "establishment-start-disease", diseaseId: "strain", rest: true } }), choice("strain-doctor", "花2两请大夫", "大夫开药并要求减少劳作。", { stats: { money: -2 } }, { specialAction: { type: "establishment-start-disease", diseaseId: "strain", treated: true } }), choice("strain-push", "继续硬撑", "眼前事务没有停，身体却把代价记了下来。", {}, { specialAction: { type: "establishment-start-disease", diseaseId: "strain", push: true } })] }),
    event({ id: "est-family-emergency", title: "突发家事", category: "家庭风险", tags: ["家庭", "风险"], focus: "rest", cooldownMonths: 24,
      variants: ["长辈忽然需要一笔应急花费。", "一场意外让家中几日无法照常营生。"], choices: [choice("emergency-pay", "花4两妥善处理", "事情被稳稳接住，没有继续扩大。", { stats: { money: -4, reputation: 1 } }), choice("emergency-help", "请亲友分担", "关系网替你分担了眼前压力，也留下要回报的人情。", { stats: { connections: 1 } }), choice("emergency-minimum", "只处理最紧要部分", "你保住基本生活，也承担了后续不便。", { stats: { money: -1 }, addFlags: ["family-emergency-unresolved"] })] }),
    event({ id: "est-storm-damage", title: "风雨伤及家业", category: "资产风险", tags: ["资产", "风险"], focus: "rest", requiredFamilyState: { hasAnyAsset: true }, cooldownMonths: 24,
      variants: ["一夜风雨后，家业中有一处需要紧急修补。", "河水上涨，临近水边的田地和房屋都受了影响。"], choices: [choice("storm-repair", "花5两及时修缮", "损坏没有继续扩大。", { stats: { money: -5 } }, { specialAction: { type: "establishment-repair-asset", costWen: 0, condition: "良好" } }), choice("storm-self", "亲自组织修补", "你省下钱，却花去许多时间。", { stats: { diligence: 2 } }, { specialAction: { type: "establishment-repair-asset", costWen: 0, condition: "尚可" } }), choice("storm-delay", "暂时封住破损处", "眼前还能使用，之后仍需彻底处理。", { addFlags: ["asset-repair-deferred"] }, { specialAction: { type: "establishment-asset-status", status: "待修" } })] }),
    event({ id: "est-tax-review", title: "田契与税册", category: "风险", tags: ["资产", "传闻"], focus: "community", requiredFamilyState: { hasAnyAsset: true }, cooldownMonths: 24,
      variants: ["官差重新核对田契和铺面税册。", "乡里传出重丈家业的消息，你需要决定是否提前整理文书。"], choices: [choice("tax-organize", "花2两请人整理", "文书齐整，核验时没有多生波折。", { stats: { money: -2, reputation: 1 } }), choice("tax-self", "自己核对账册", "你从旧账中找出几处差错，也更熟悉家业。", { stats: { intellect: 1, commerce: 1 } }), choice("tax-wait", "等通知再说", "你没有提前花钱，也承担临时补材料的风险。", { addFlags: ["tax-records-unprepared"] })] }),
  ];

  window.ESTABLISHMENT_CONFIG = config;
  window.ESTABLISHMENT_EVENT_POOL = events;
})();
