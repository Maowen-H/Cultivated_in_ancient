window.ECONOMY_CONFIG = {
  development: {
    purchaseMultipliers: [1, 1.25, 1.55, 1.9], extraAssetIncrement: 0.35,
    holdingLimits:{field:20,rental:4,shop:4,workshop:3,warehouse:3},
    levels: [{months:0,income:1},{months:18,income:1.3},{months:42,income:1.7},{months:72,income:2.2}],
    abilityGrowthCap:0.35, managerGrowthBonus:0.15,
    stageNames:{field:['初整田畦','灌溉渐稳','地力充实','良田丰产'],shop:['初开张','经营稳定','熟客盈门','口碑远扬'],workshop:['初接订单','工艺渐熟','订单稳定','匠作有名'],rental:['初次招租','租住稳定','维护周全','口碑小院']},
    housing:{
      upgradeDurationMs:180000, expansionDurationMs:600000,
      order:['bare','renovated','courtyard','garden','mansion'],
      types:{
        bare:{name:'简陋毛坯',maxLevel:3,capacity:3,maintenance:50,lifeRelief:0,reliefPerLevel:5,upgradeCosts:[1800,2800],expandCost:5000,requiredReputation:0,facilities:['遮风屋顶','加固门窗','防潮地面']},
        renovated:{name:'整修小院',maxLevel:5,capacity:5,maintenance:60,lifeRelief:20,reliefPerLevel:5,upgradeCosts:[3500,4500,5500,6500],expandCost:22000,requiredReputation:0,facilities:['排水沟','整洁灶间','读书角','收纳厢房','修葺院墙']},
        courtyard:{name:'四进院落',maxLevel:7,capacity:7,maintenance:85,lifeRelief:50,reliefPerLevel:10,upgradeCosts:[9000,11000,13000,15000,17000,19000],expandCost:80000,requiredReputation:20,facilities:['前院会客','独立书房','通风后院','宽敞起居','庭中水井','完善排水','整修廊道']},
        garden:{name:'园林大宅',maxLevel:9,capacity:12,maintenance:150,lifeRelief:120,reliefPerLevel:8,upgradeCosts:[26000,30000,34000,38000,42000,46000,50000,54000],expandCost:180000,requiredReputation:45,facilities:['园中步道','花木庭院','分区起居','客房','静读轩','储物楼','庭中水景','夏日廊亭','整修园门']},
        mansion:{name:'华贵府邸',maxLevel:10,capacity:18,maintenance:220,lifeRelief:190,reliefPerLevel:5,upgradeCosts:[70000,80000,90000,100000,110000,120000,130000,140000,150000],expandCost:null,requiredReputation:null,facilities:['宽阔正厅','独立客院','藏书楼','花厅','宽敞厨院','完善水路','修葺园景','长辈居所','家宴厅','整修宅门']},
      },
      legacyLevels:{1:{typeId:'bare',level:1},2:{typeId:'renovated',level:3},3:{typeId:'courtyard',level:3},4:{typeId:'garden',level:1},5:{typeId:'mansion',level:1}},
    },
    marketStock:{consumable:6,durable:3,unique:1,upgrade:1,investment:1,asset:1},
    cashMilestones:[5000,20000,60000,150000], assetMilestones:[30000,100000,250000],
    diseaseCooldownMonths:8,
    careerIncome:{'private-tutor':950,'bookkeeper':1000,'shop-manager':1250,'estate-steward':950,'craftsperson':900,'local-clerk':1100,'teaching-assistant':1050,'community-notable':800},
    wealthRewards:{daily:900,skill:2600,partial:700,friend:2200,rare:12000,orderMonthly:100}
  },
  longProjects: {
    supply: { durationMonths:12, deliveryIntervalMonths:3, deliveryCostWen:100, deliveryPaymentWen:400, latePaymentChance:0.18 },
    partnership: { durationMonths:24, normalNoticeMonths:[6,12] },
    tradeRoute: { preparationDelayMonths:2, travelDelayMonths:2, returnDelayMonths:2,
      optionalPreparationCostWen:1000, normalProfitWen:1600, smallLossWen:900, rareLossWen:2600,
      rareLossChance:0.04, baseLossChance:0.25, findItemChance:0.16, meetPersonChance:0.12 },
  },
  currency: { wenPerLiang: 1000, liangPrecision: 2, label: "文" },
  monthly: {
    protagonistIncome: 500,
    capableAdultIncome: 500,
    adultExpense: 260,
    minorExpense: 180,
    elderExpense: 360,
    otherExpense: 300,
    houseMaintenance: 50,
  },
  memberRoles: {
    protagonist: { relation: "主角", laborCapable: true, isMinor: false, occupation: "家庭营生" },
    partner: { relation: "伴侣", laborCapable: true, isMinor: false, occupation: null },
    minorChild: { relation: "子女", laborCapable: false, isMinor: true, occupation: null },
    adultChild: { relation: "成年子女", laborCapable: true, isMinor: false, occupation: null },
    elder: { relation: "长辈", laborCapable: false, isMinor: false, occupation: null },
  },
  diseases: {
    cold: {
      id: "cold", name: "风寒", duration: [2, 2], incomePenalty: 150,
      monthlyMedicalCost: 100, canWorsen: true,
      doctorCost: 2000, folkRemedyCost: 500, restIncomePenalty: 200,
      description: "风寒未愈，营生收入减少，并需每月购药。",
    },
    strain: {
      id: "strain", name: "劳损", duration: [1, 2], incomePenalty: 100,
      monthlyMedicalCost: 60, canWorsen: true,
      doctorCost: 2000, folkRemedyCost: 500, restIncomePenalty: 200,
      description: "劳损期间不宜承担高强度行动。",
    },
  },
  diseaseTreatment: {
    doctorSuccessChance: 0.95,
    folkRemedySuccessChance: 0.5,
    selfRecoveryAdverseChance: 0.6,
    rewardedRecovery: { enabled: false, successChance: 1, provider: null },
  },
  diseaseIncidence: { seasonalCold: 0.14, focusedStrain: 0.1 },
  assets: {
    home: {
      id: "home", name: "自住房屋", type: "house", purchasePrice: 0,
      baseIncome: 0, maintenance: 50, incomeCycle: "monthly", sellable: false,
      risks: ["roof-leak", "storm"],
    },
    field: {
      id: "field", name: "一亩田地", type: "field", purchasePrice: 18000,
      baseIncome: 900, maintenance: 25, incomeCycle: "quarterly", sellable: true,
      risks: ["drought", "blocked-irrigation"],
    },
    rentalRoom: {
      id: "rental-room", name: "可出租小院", type: "rental", purchasePrice: 30000,
      baseIncome: 650, maintenance: 120, incomeCycle: "monthly", sellable: true,
      risks: ["roof-leak", "vacancy"],
    },
    shop: {
      id: "shop", name: "街边小铺", type: "shop", purchasePrice: 45000,
      baseIncome: 950, maintenance: 180, incomeCycle: "monthly", sellable: true,
      variance: 0.12, risks: ["trade-break", "shop-damage"],
    },
    workshop: {
      id: "workshop", name: "小作坊", type: "workshop", purchasePrice: 38000,
      baseIncome: 760, maintenance: 190, incomeCycle: "monthly", sellable: true,
      variance: 0.08, risks: ["tool-breakage", "fire"],
    },
    warehouse: {
      id: "warehouse", name: "旧仓库", type: "warehouse", purchasePrice: 24000,
      baseIncome: 0, maintenance: 90, incomeCycle: "none", sellable: true,
      risks: ["damp"], benefit: "降低储粮和囤货损失",
    },
    routeRight: {
      id: "route-right", name: "商路合伙权益", type: "route", purchasePrice: 6000,
      baseIncome: 0, maintenance: 0, incomeCycle: "none", sellable: false, risks: ["route-delay"],
    },
  },
  marketCatalog: [
    { id: "seed-pack", name: "耐旱种子", purchaseType: "consumable", price: 900, keepMonths: 5, baseWeight: 20, tags: ["farming", "rumor"], item: { id: "drought-seeds", label: "耐旱种子", important: true } },
    { id: "grain-sack", name: "十袋陈粮", purchaseType: "consumable", price: 1800, keepMonths: 3, baseWeight: 24, tags: ["farming", "rumor"], resource: { grain: 6 } },
    { id: "herbs", name: "常用药材", purchaseType: "consumable", price: 450, keepMonths: 4, baseWeight: 24, tags: ["rest"], item: { id: "medicine-stock", label: "常用药材" } },
    { id: "gift-box", name: "体面礼盒", purchaseType: "consumable", price: 350, keepMonths: 3, baseWeight: 18, tags: ["community"], item: { id: "gift-box", label: "体面礼盒" } },
    { id: "old-book", name: "一箱旧书", purchaseType: "durable", price: 800, keepMonths: 4, baseWeight: 22, tags: ["learning"], maxQuantity: 4, item: { id: "old-books", label: "一箱旧书" } },
    { id: "farm-tools", name: "结实农具", purchaseType: "durable", price: 2800, keepMonths: 6, baseWeight: 21, tags: ["farming"], maxQuantity: 3, item: { id: "farm-tools", label: "结实农具" } },
    { id: "bookcase-upgrade", name: "添置书架", purchaseType: "upgrade", price: 5000, keepMonths: 6, baseWeight: 14, tags: ["learning", "home"], upgradeId: "bookcase", maxLevel: 4, levelNames: ["无书架", "简陋书架", "木制书架", "藏书柜", "小型书房"] },
    { id: "special-seed", name: "异乡新作种", purchaseType: "unique", price: 4500, keepMonths: 5, baseWeight: 7, tags: ["farming", "rare"], item: { id: "special-crop-seeds", label: "异乡新作种", important: true } },
    { id: "cargo-investment", name: "短途运货入股", purchaseType: "investment", price: 6000, keepMonths: 3, baseWeight: 15, tags: ["trade"], returnAfterMonths: 5, returnMoney: 9 },
    { id: "grain-investment", name: "收购一批余粮", purchaseType: "investment", price: 5000, keepMonths: 3, baseWeight: 14, tags: ["trade", "rumor"], returnAfterMonths: 6, returnMoney: 8 },
    { id: "field-offer", name: "邻村一亩薄田", purchaseType: "asset", price: 18000, keepMonths: 6, baseWeight: 12, tags: ["farming"], assetTemplate: "field", holdingLimit: 20 },
    { id: "rental-offer", name: "可出租小院", purchaseType: "asset", price: 30000, keepMonths: 8, baseWeight: 9, tags: ["home", "trade"], assetTemplate: "rentalRoom", holdingLimit: 4 },
    { id: "shop-offer", name: "街边小铺", purchaseType: "asset", price: 45000, keepMonths: 8, baseWeight: 8, tags: ["trade"], assetTemplate: "shop", holdingLimit: 4 },
    { id: "workshop-offer", name: "旧木工作坊", purchaseType: "asset", price: 38000, keepMonths: 7, baseWeight: 8, tags: ["trade"], assetTemplate: "workshop", holdingLimit: 3 },
    { id: "warehouse-offer", name: "旧仓库", purchaseType: "asset", price: 24000, keepMonths: 7, baseWeight: 9, tags: ["trade", "rumor"], assetTemplate: "warehouse", holdingLimit: 3 },
  ],
  rumor: {
    id: "late-rain", title: "春雨迟迟未到",
    text: "井水下降，粮商开始打听陈粮。有人说只是雨季来得晚，也有人担心今年会旱。",
    revealAfterMonth: 24,
    losses: { mild: 3500, severe: 9000 },
    mitigation: { saveCash: 1000, storeGrain: 3500, repairChannel: 4000, warehouse: 1500, seeds: 1500, grain: 1000, connections: 800 },
    preparations: [
      { id: "save-cash", label: "保留现银，不急着投资", cost: 0 },
      { id: "store-grain", label: "花 5 两提前囤粮", cost: 5000, grain: 8 },
      { id: "repair-channel", label: "花 4 两修整田间水渠", cost: 4000 },
      { id: "ignore-rumor", label: "不作准备，照常经营", cost: 0 },
    ],
  },
  repairIncident: {
    id: "old-roof-leak", title: "暴雨损坏了旧宅屋顶",
    text: "几处瓦片被风掀落，雨水顺着梁柱滴下。眼下还能住，却不能一直拖着。",
    delayMonthlyCost: 60,
    options: [
      { id: "patch", label: "简单修补（3 两）", cost: 3000, condition: "尚可", flag: "roof-patched" },
      { id: "renovate", label: "彻底翻修（7 两）", cost: 7000, condition: "良好", level: 1, flag: "roof-renovated" },
      { id: "ask-help", label: "请乡邻帮忙（1 两）", cost: 1000, condition: "尚可", flag: "owe-neighbor-repair-favor" },
    ],
  },
  market: {
    baseTriggerChance: 0.08, tradeFocusBonus: 0.1, festivalBonus: 0.05,
    harvestBonus: 0.05, relationshipBonus: 0.04, rumorBonus: 0.05,
    festivalMonths: [1, 8], harvestMonths: [10], minOffers: 2, maxOffersPerVisit: 3,
    normalOfferMonths: 3, assetOfferMonths: 5, cooldownMonths: 2,
    maxTriggerChance: 0.35, guaranteedByMonth: 10,
  },
  assistance: { enabled: false, maxUsesPerStage: 2, maxReward: 300, provider: null },
};

(function (config) {
  const commonPreparations = [
    { id: "save-cash", label: "保留现银，暂缓大额投资", cost: 0 },
    { id: "store-supplies", label: "花 5 两储备粮食和药材", cost: 5000, grain: 6 },
    { id: "reinforce-assets", label: "花 4 两提前整修家业", cost: 4000 },
    { id: "ignore-rumor", label: "不作准备，照常经营", cost: 0 },
  ];
  const mitigation = { saveCash: 1000, storeSupplies: 3500, reinforceAssets: 4000, warehouse: 1500, matchingItem: 1500, resources: 1000, connections: 800 };
  config.rumorPool = [
    {
      id: "late-rain", title: "春雨迟迟未到", tags: ["farming", "weather"], crisis: true,
      texts: { vague: "有人说今年雨水来得晚。", general: "井水下降，粮商开始打听陈粮，乡间担心今年会旱。", reliable: "熟悉农时的人查看沟渠后判断，若两月内仍无雨，秋粮会明显减产。" },
      losses: { mild: 3500, severe: 9000 }, mitigation, preparations: commonPreparations,
      results: { false: "雨季虽迟，最终仍落下足够的雨。", mild: "旱情比传闻轻，但粮价仍涨了一阵。", severe: "旱情持续到秋初，田地与粮价都受到影响。" },
    },
    {
      id: "trade-road-break", title: "商路可能中断", tags: ["trade", "route"], crisis: true,
      texts: { vague: "外地商旅似乎比往日少。", general: "几支货队改走远路，沿途关卡正在收紧。", reliable: "常跑商路的人确认，两处渡口可能封闭半年，外货价格将上涨。" },
      losses: { mild: 3000, severe: 8000 }, mitigation, preparations: commonPreparations,
      results: { false: "关卡很快恢复，商路并未真正中断。", mild: "商路短暂停滞，部分货物价格上涨。", severe: "主要商路封闭数月，买卖和铺面都承受了损失。" },
    },
    {
      id: "epidemic-whisper", title: "邻县疫病传闻", tags: ["rest", "medicine"], crisis: true,
      texts: { vague: "药铺忽然开始收购常用药材。", general: "邻县出现多人发热，来往客商也谨慎起来。", reliable: "大夫确认病症会随人群传播，备药与减少来客能降低影响。" },
      losses: { mild: 2500, severe: 7500 }, mitigation, preparations: commonPreparations,
      results: { false: "邻县病情很快平息，没有扩散到本地。", mild: "零星病患出现，药价短暂上涨。", severe: "疫病波及本地，家中花费了额外药钱。" },
    },
    {
      id: "tax-rise", title: "税赋可能增加", tags: ["community", "government"], crisis: false,
      texts: { vague: "里正最近频繁核对户册。", general: "乡里传言明年会重丈田亩，税赋可能增加。", reliable: "熟悉衙门文书的人说，新增税赋主要落在田地和铺面上。" },
      losses: { mild: 2000, severe: 5000 }, mitigation, preparations: commonPreparations,
      results: { false: "重丈田亩暂缓，税赋维持原状。", mild: "只增加了少量杂税。", severe: "新税如期落地，持有家业越多，支出越明显。" },
    },
    {
      id: "new-post-road", title: "附近可能修建驿道", tags: ["trade", "opportunity"], crisis: false,
      texts: { vague: "测量道路的人在镇外停留了几日。", general: "官府似乎计划修一条新驿道，沿线铺面可能受益。", reliable: "旧识拿到初步路线图，新驿道经过镇东的可能很高。" },
      losses: { mild: -2500, severe: -6000 }, mitigation, preparations: commonPreparations,
      results: { false: "驿道最终改线，镇上没有明显变化。", mild: "驿道只修到邻镇，本地仍多了些过路客。", severe: "新驿道经过镇外，铺面和货运机会明显增加。" },
    },
    {
      id: "new-crop", title: "丰收与新作物消息", tags: ["farming", "opportunity"], crisis: false,
      texts: { vague: "外乡带来一种没见过的新作物。", general: "据说新作物耐旱，但产量和销路还没人说得准。", reliable: "有经验的老农试种后确认，新作物适合薄田，但种价不低。" },
      losses: { mild: -2000, severe: -5000 }, mitigation, preparations: commonPreparations,
      results: { false: "新作物并不适合本地，热闹很快过去。", mild: "少量试种取得收成，收益不算惊人。", severe: "新作物在本地长势很好，提前准备的人获益明显。" },
    },
  ];
})(window.ECONOMY_CONFIG);
