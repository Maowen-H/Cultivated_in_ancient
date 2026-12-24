(function () {
  const event = (id, title, tags, variants, choices, extra = {}) => ({
    id: `exp-${id}`, title, category: "兴业与守成", tags, primaryTag: tags[0],
    minAge: 36, maxAge: 79, lifeStage: ["expansion"], baseWeight: 14, priority: 0,
    expansionAgeWeights: tags.some(tag => ["经商", "务农"].includes(tag))
      ? { growth: 1.25, peak: 1.15, stewardship: 0.85 }
      : tags.some(tag => ["家庭", "人物"].includes(tag))
        ? { growth: 0.95, peak: 1, stewardship: 1.2 }
        : { growth: 1, peak: 1.15, stewardship: 1.1 },
    repeatable: true, maxOccurrences: 12, cooldownMonths: 18,
    variants: variants.map((description, index) => ({ id: `${id}-${index + 1}`, description })),
    choices, ...extra,
  });
  const choice = (id, label, result, effects = {}, extra = {}) => ({ id, label, result, effects, ...extra });
  window.EXPANSION_EVENT_POOL = [
    event("household-accounts", "旧账与新账", ["家庭", "生活"],
      ["家中账册堆了两季，几笔小额开支已记不清来处。", "年末对账时，你发现同一笔修缮费用被记在两页。"], [
        choice("check", "亲自核对凭据", "你逐项理清来龙去脉，往后的家账更有章法。", { stats: { diligence: 1 } }),
        choice("ask", "请家人共同核对", "家人分头查证，漏记的一页也补齐了。", { stats: { charm: 1 } }),
      ]),
    event("neighbors-water", "共修水渠", ["务农", "人情"],
      ["上游水渠淤住，几户人家约在清晨一起疏通。", "田边旧渠渗水，邻里拿来木桩商量修补。"], [
        choice("work", "带上工具亲自出力", "渠口通了水，乡邻记得你也出过力。", { stats: { farming: 1, reputation: 1 } }),
        choice("coordinate", "替大家安排轮值", "各家分工清楚，修渠没有拖到农忙时。", { stats: { charm: 1, reputation: 1 } }),
      ]),
    event("shop-ledger", "商号来问行情", ["经商", "人物"],
      ["邻镇铺户带来新货样，想知道本地是否有人愿意收。", "渡口货商拿着价单，问你近来哪类货物走得快。"], [
        choice("inspect", "先核对货样与价单", "你指出几项易压价的细节，对方愿意按实价谈。", { stats: { commerce: 1 } }),
        choice("introduce", "介绍合适的买家", "双方见面把品相说清，这次人情落在实处。", { stats: { connections: 1 } }),
      ]),
    event("study-notes", "整理旧稿", ["求学", "书籍"],
      ["书院送来一册抄本，几处批注与正文互相矛盾。", "一位后生拿着旧讲义求教，问其中一段为何有两种解释。"], [
        choice("compare", "对照旧稿细查", "你找出了抄写时漏掉的一行，讲义终于说得通。", { stats: { intellect: 1 } }),
        choice("discuss", "请来同道一起商议", "几人各引一例，后生也学会了自己辨析。", { stats: { intellect: 1, connections: 1 } }),
      ]),
    event("old-acquaintance", "多年后的一封信", ["人物", "人情"],
      ["旧识托人捎来短笺，问你近来是否安好，也说起镇上的变化。", "有位熟人路过门前，停下来问候家中的近况。"], [
        choice("reply", "认真回信问候", "你把眼下的生活写给对方，也听到了几件真实近况。", { stats: { charm: 1 } }),
        choice("visit", "择日登门相见", "一趟走访让旧日联系没有断在忙碌里。", { stats: { connections: 1 } }),
      ], { requiredRelationshipStage: ["熟识", "朋友", "知己", "有意之人"] }),
    event("asset-repair", "铺面与屋舍", ["资产", "家庭"],
      ["常用的门轴松了，伙计提醒你早些修好。", "秋雨后院墙留下一道湿痕，家人怕冬天再渗水。"], [
        choice("repair", "亲自查看并修补", "你找到松动处，趁问题还小先处理妥当。", { stats: { diligence: 1 } }),
        choice("record", "记下损耗再安排", "维修顺序写入账册，紧要处先得到照看。", { stats: { commerce: 1 } }),
      ]),
    event("family-visit", "家中来客", ["家庭", "人物"],
      ["族亲从远处赶来，在门前歇下，想听你说说近年的生活。", "一位晚辈带着家书来访，问家中旧事该向谁请教。"], [
        choice("host", "泡茶细谈近况", "来客说清了自己的境况，你也把家里的近况告诉了他。", { stats: { charm: 1 } }),
        choice("share", "翻出旧册一起看", "旧册里有几处被忘记的名字，家人一一认了出来。", { stats: { intellect: 1 } }),
      ]),
    event("public-work", "乡里公事", ["人情", "声望"],
      ["乡里要重新定渡口轮值，几户人家各有难处。", "里正请大家商量修路次序，先修哪一段意见不一。"], [
        choice("fair", "听完各家意见再定", "众人未必都满意，却知道你按同一规矩办事。", { stats: { reputation: 1, charm: 1 } }),
        choice("delegate", "请熟悉地形的人领头", "懂行的人画出险处，修路安排因此更稳妥。", { stats: { connections: 1 } }),
      ]),
    event("field-harvest", "农时商量", ["务农", "资产"],
      ["邻家正准备收割，想借你家用过的晒场经验。", "今年雨水来得早，几户人家商议先收哪片田。"], [
        choice("advise", "按成熟先后排农时", "你把先后次序说清，几户人家少走了一趟空路。", { stats: { farming: 1 } }),
        choice("help", "帮邻家搭起晒架", "晒架赶在雨前立好，邻里记下了这份照应。", { stats: { diligence: 1, reputation: 1 } }),
      ]),
    event("market-route", "远路货讯", ["经商", "市集"],
      ["商队从北边带回一张价单，几项货价与往年不同。", "渡口有人谈起新开的山路，货物或许能少绕半日。"], [
        choice("verify", "向两家铺户核价", "两家报价互相印证，你把差额记入自己的行情册。", { stats: { commerce: 1 } }),
        choice("wait", "记下消息，等下一场市集", "你没有凭一句传闻付本钱，仍留意后续货讯。", {}),
      ]),
  ];
})();
