(function () {
  const definitions = {
    "medicine-stock": { name: "常用药材", category: "medicine", purchasePrice: 900, baseSellPrice: 520, usable: true, giftable: true, sellable: true, consumable: true, unique: false, maxQuantity: 8, preferredByTags: ["务实", "重情"], description: "寻常风寒与劳损都用得上的药材。" },
    "household-grain": { name: "家庭储粮", category: "food", purchasePrice: 300, baseSellPrice: 180, usable: true, giftable: true, sellable: true, consumable: true, unique: false, maxQuantity: 99, preferredByTags: ["务农", "务实", "重情"], description: "既是家中口粮，也是灾年最可靠的准备。", virtualResource: "grain" },
    "old-books": { name: "一箱旧书", category: "book", purchasePrice: 1600, baseSellPrice: 950, usable: true, giftable: true, sellable: true, consumable: false, unique: false, maxQuantity: 4, preferredByTags: ["爱书"], dislikedByTags: ["务实"], description: "内容驳杂，耐心翻找总能有些收获。" },
    "practical-books": { name: "实用旧书", category: "book", purchasePrice: 2000, baseSellPrice: 1100, usable: true, giftable: true, sellable: true, consumable: false, unique: false, maxQuantity: 3, preferredByTags: ["爱书", "务实"], description: "记着农事、算账和日用知识。" },
    "gift-box": { name: "体面礼盒", category: "gift", purchasePrice: 1200, baseSellPrice: 650, usable: false, giftable: true, sellable: true, consumable: true, unique: false, maxQuantity: 6, preferredByTags: ["好面子", "重情"], dislikedByTags: ["清廉"], description: "包装周全，适合郑重登门时赠送。" },
    "drought-seeds": { name: "耐旱种子", category: "seed", purchasePrice: 2200, baseSellPrice: 1350, usable: true, giftable: true, sellable: true, consumable: true, unique: false, maxQuantity: 6, preferredByTags: ["务农", "务实"], description: "用于下一次播种，可降低天气不利时的收成风险。" },
    "special-crop-seeds": { name: "异乡新作种", category: "seed", purchasePrice: 4500, baseSellPrice: 2600, usable: true, giftable: true, sellable: true, consumable: true, unique: true, maxQuantity: 1, preferredByTags: ["务农", "喜欢冒险"], description: "少见作物的种子，可能引出新的种植机会。", unlockedEvents: ["special-crop"] },
    "farm-tools": { name: "结实农具", category: "tool", purchasePrice: 2800, baseSellPrice: 1650, usable: true, giftable: true, sellable: true, consumable: false, unique: false, maxQuantity: 3, preferredByTags: ["务农", "务实"], description: "投入田间后，可小幅提高田地产出。" },
    "lecture-notes": { name: "县学讲义", category: "book", purchasePrice: 0, baseSellPrice: 700, usable: true, giftable: true, sellable: true, consumable: false, unique: true, maxQuantity: 1, preferredByTags: ["爱书"], description: "县学旁听时留下的讲义，记录着先生的批注。" },
    "shared-notes": { name: "与沈砚合抄的笔记", category: "special", purchasePrice: 0, baseSellPrice: 0, usable: true, giftable: false, sellable: false, consumable: false, unique: true, maxQuantity: 1, preferredByTags: [], description: "共同求学的见证，不适合拿去变卖。" },
    "recommendation-letter": { name: "陆先生的荐书", category: "special", purchasePrice: 0, baseSellPrice: 0, usable: true, giftable: false, sellable: false, consumable: false, unique: true, maxQuantity: 1, description: "可用于下一阶段的求学机会。", unlockedEvents: ["academy-entry"] },
    "strange-stone": { name: "墙中异石", category: "special", purchasePrice: 0, baseSellPrice: 6000, usable: true, giftable: true, sellable: true, consumable: false, unique: true, maxQuantity: 1, preferredByTags: ["爱书", "喜欢冒险"], description: "材质难辨，与旧宅家书有一段未完的线索。", unlockedEvents: ["stone-and-home"], closesEventsOnSale: ["stone-and-home"] },
    "old-family-letter": { name: "墙中家书", category: "special", purchasePrice: 0, baseSellPrice: 0, usable: true, giftable: true, sellable: false, consumable: false, unique: true, maxQuantity: 1, preferredByTags: ["重情", "爱书"], description: "字迹已旧，记着一段家族往事。", unlockedEvents: ["family-secret"] },
    "old-book-clue": { name: "旧书夹页线索", category: "special", purchasePrice: 0, baseSellPrice: 800, usable: true, giftable: true, sellable: true, consumable: false, unique: true, maxQuantity: 1, preferredByTags: ["爱书", "谨慎"], description: "一张写有人名和旧账的纸片。", unlockedEvents: ["old-book-clue"] },
    "route-notes": { name: "商路调查札记", category: "book", purchasePrice: 0, baseSellPrice: 1200, usable: true, giftable: true, sellable: true, consumable: false, unique: true, maxQuantity: 1, preferredByTags: ["经商", "谨慎"], description: "记录货价、渡口和沿途风险的札记。" },
    "route-contract": { name: "长期商路契约", category: "special", purchasePrice: 0, baseSellPrice: 0, usable: false, giftable: false, sellable: false, consumable: false, unique: true, maxQuantity: 1, description: "你与旧识共同承担商路风险的凭据。" },
    "route-trade-sample": { name: "远行货样", category: "special", purchasePrice: 0, baseSellPrice: 500, usable: false, giftable: true, sellable: true, consumable: false, unique: true, maxQuantity: 1, preferredByTags: ["经商", "喜欢冒险"], description: "商路交易时留下的一件异乡货样。" },
    "partnership-deed": { name: "与沈砚的合伙契", category: "special", purchasePrice: 0, baseSellPrice: 0, usable: false, giftable: false, sellable: false, consumable: false, unique: true, maxQuantity: 1, description: "一份尚待未来兑现的共同约定。" },
    "shen-promise": { name: "沈砚的回信与承诺", category: "special", purchasePrice: 0, baseSellPrice: 0, usable: true, giftable: false, sellable: false, consumable: false, unique: true, maxQuantity: 1, description: "信中写着他对未来的打算。" },
    "unclaimed-property": { name: "待认领失物", category: "special", purchasePrice: 0, baseSellPrice: 1800, usable: false, giftable: false, sellable: true, consumable: false, unique: true, maxQuantity: 1, description: "尚未找到失主，贸然出售可能留下麻烦。", closesEventsOnSale: ["lost-property-return"] },
  };

  const fallbackDefinition = (item) => ({
    name: item.name ?? item.label ?? "未命名物品", category: "special",
    purchasePrice: item.purchasePrice ?? 0, baseSellPrice: item.baseSellPrice ?? 0,
    usable: false, giftable: false, sellable: false, consumable: false,
    unique: true, maxQuantity: 1, preferredByTags: [], dislikedByTags: [],
    requiredFlags: [], unlockedEvents: [], salePriceModifiers: {},
    effects: item.effects ?? {},
    description: item.description ?? "这件物品与一段经历有关。",
  });

  function definitionFor(itemOrId) {
    const item = typeof itemOrId === "string" ? { id: itemOrId } : itemOrId;
    return { ...fallbackDefinition(item), ...(definitions[item.id] ?? {}), ...item, id: item.id, label: item.label ?? definitions[item.id]?.name ?? item.name };
  }

  function addItem(state, item, quantity = 1) {
    const definition = definitionFor(item);
    const owned = state.items[definition.id];
    const nextQuantity = Math.min(definition.maxQuantity ?? 99, (owned?.quantity ?? 0) + quantity);
    const added = nextQuantity - (owned?.quantity ?? 0);
    const paid = item.paidPurchase === true && Number.isSafeInteger(item.purchasePrice) && item.purchasePrice > 0;
    const oldUnits = owned?.purchaseUnits ?? 0;
    const oldCost = owned?.purchaseCostTotalWen ?? 0;
    state.items[definition.id] = { ...definition, ...owned, quantity: nextQuantity, acquiredYear: owned?.acquiredYear ?? state.demoYear,
      purchaseUnits: oldUnits + (paid ? added : 0), purchaseCostTotalWen: oldCost + (paid ? added * item.purchasePrice : 0),
      averagePurchaseWen: oldUnits + (paid ? added : 0) ? Math.round((oldCost + (paid ? added * item.purchasePrice : 0)) / (oldUnits + (paid ? added : 0))) : null };
    return state.items[definition.id];
  }

  function normalizeInventory(state) {
    Object.entries(state.items).forEach(([id, item]) => {
      state.items[id] = { ...definitionFor({ ...item, id }), quantity: item.quantity ?? 1 };
    });
  }

  function inventory(state) {
    normalizeInventory(state);
    const items = Object.values(state.items).filter((item) => (item.quantity ?? 0) > 0);
    if (state.grain > 0) items.unshift({ ...definitionFor("household-grain"), quantity: state.grain });
    return items;
  }

  function changeQuantity(state, item, delta) {
    if (item.virtualResource === "grain") state.grain = Math.max(0, state.grain + delta);
    else {
      const owned = state.items[item.id];
      if (!owned) return;
      owned.quantity = Math.max(0, (owned.quantity ?? 1) + delta);
      if (owned.quantity === 0) delete state.items[item.id];
    }
  }

  function useItem(state, itemId) {
    const item = definitionFor(state.items[itemId]??itemId);
    if(item.virtualResource!=="grain"&&!(state.items[itemId]?.quantity>0))return {ok:false,message:"行囊中没有这件物品。"};
    if (item.requiredFlags?.some((flag) => !state.flags[flag])) return { ok: false, message: "目前还不能使用这件物品。" };
    if (item.category === "medicine") {
      const member = state.householdMembers?.protagonist;
      if (!member?.disease) return { ok: false, message: "眼下无人患病，不必无意义地消耗药材。" };
      member.disease.remainingMonths -= 1;
      const diseaseName = member.disease.name;
      if (member.disease.remainingMonths <= 0) { member.disease = null; member.status = "康健"; }
      changeQuantity(state, item, -1);
      window.FamilyLife?.noteTendency(state, "stability");
      return { ok: true, message: member.disease ? `${diseaseName}的病程缩短了一个月。` : `${diseaseName}已经痊愈。`, important: true };
    }
    if(item.category==='food'&&!item.virtualResource){
      changeQuantity(state,item,-1);state.economy.nextMonthExpenseRelief=(state.economy.nextMonthExpenseRelief??0)+(item.householdRelief??0);
      return {ok:true,message:`家人分享了${item.name}，下月伙食开销可少用${window.MoneyUtils.formatWen(item.householdRelief??0)}。`};
    }
    if (item.category === "food") {
      if (state.grain < 2) return { ok: false, message: "至少需要两份储粮才能安排家庭使用。" };
      changeQuantity(state, item, -2);
      state.economy.nextMonthExpenseRelief = (state.economy.nextMonthExpenseRelief ?? 0) + 300;
      return { ok: true, message: "你取出储粮改善家中伙食，下个月生活支出将减少 300 文。" };
    }
    if (item.category === "book") {
      if (state.flags[`read:${item.id}`]) return { ok: false, message: "这件物品的主要内容你已经读过了，可以收藏、赠送或出售。" };
      state.flags[`read:${item.id}`] = true;
      state.intellect = Math.min(100, state.intellect + 1);
      window.FamilyLife?.noteTendency(state, "study");
      state.experiences.push({ id: `read-${item.id}`, label: `读过${item.name}`, importance: 2, year: state.demoYear, age: state.age });
      return { ok: true, message: `你仔细读完${item.name}，记下了几处真正有用的内容。才学小幅提升。` };
    }
    if (item.category === "seed") {
      if ((window.FarmEngine?.owned(state) ?? state.land) + (window.FarmEngine?.leased(state) ?? 0) <= 0) return { ok: false, message: "家中没有可播种的田地，暂时无法使用种子。" };
      changeQuantity(state, item, -1);
      state.flags["seeded-next-harvest"] = true;
      if (item.id === "special-crop-seeds") state.flags["special-crop-planted"] = true;
      window.FamilyLife?.noteTendency(state, "farming");
      return { ok: true, message: `你把${item.name}投入田地，下一次田地产出将获得加成。`, important: item.unique };
    }
    if (item.category === "tool") {
      if ((window.FarmEngine?.owned(state) ?? state.land) + (window.FarmEngine?.leased(state) ?? 0) <= 0) return { ok: false, message: "家中没有田地，农具暂时无处投入。" };
      if (state.flags["farm-tools-equipped"]) return { ok: false, message: "家中已经有一套农具投入使用。" };
      state.flags["farm-tools-equipped"] = true;
      window.FamilyLife?.noteTendency(state, "farming");
      return { ok: true, message: "农具已经投入田间，今后的田地产出会小幅提高。" };
    }
    if (item.category === "special" && item.usable) {
      const result = window.ResearchEngine.study(state, item);
      if (result.ok) state.intellect = Math.min(100, state.intellect + 1);
      return result;
    }
    return { ok: false, message: "这件物品不能直接使用。" };
  }

  function rumorSaleModifier(state, item) {
    const active = state.economy?.rumors?.filter((rumor) => rumor.revealed && rumor.severity !== "false") ?? [];
    if (item.category === "medicine" && active.some((rumor) => rumor.id === "epidemic-whisper")) return 1.25;
    if (["food", "seed"].includes(item.category) && active.some((rumor) => rumor.id === "late-rain")) return 1.3;
    if (active.some((rumor) => rumor.id === "trade-road-break")) return 0.9;
    return 1;
  }

  function calculateSellPrice(state, itemOrId) {
    const item = definitionFor(itemOrId);
    const base = item.baseSellPrice || Math.round((item.purchasePrice ?? 0) * 0.58);
    const commerceModifier = 1 + Math.max(-0.05, Math.min(0.18, ((state.commerce ?? 50) - 50) * 0.0035));
    const market = state.economy?.market;
    const quote = () => Math.max(1, Math.round(base * commerceModifier * rumorSaleModifier(state, item) * (market?.active ? 0.9 : 1)));
    if (!market?.active) return quote();
    market.marketPriceSnapshot ??= { visit: market.triggeredCount, items: {} };
    if (market.marketPriceSnapshot.visit !== market.triggeredCount) market.marketPriceSnapshot = { visit: market.triggeredCount, items: {} };
    if (market.marketPriceSnapshot.items[item.id] == null) {
      const buyOffer = market.offers.find(offer => offer.item?.id === item.id);
      const buyPrice = buyOffer ? window.EconomyEngine.offerQuote(state, buyOffer, window.ECONOMY_CONFIG) : Infinity;
      market.marketPriceSnapshot.items[item.id] = Math.min(quote(), buyPrice);
    }
    return market.marketPriceSnapshot.items[item.id];
  }

  function sellItem(state, itemId, quantity = 1) {
    const item = definitionFor(state.items[itemId]??itemId);
    const ownedQuantity = item.virtualResource === "grain" ? state.grain : (state.items[itemId]?.quantity ?? 0);
    if(!Number.isSafeInteger(quantity)||quantity<1||quantity>ownedQuantity)return {ok:false,message:"出售数量不合法或库存不足。"};
    const amount = quantity;
    if (!item.sellable || amount <= 0) return { ok: false, message: "这件物品不能出售。" };
    const unitPrice = calculateSellPrice(state, item);
    const owned = state.items[itemId];
    if (owned?.purchaseUnits) {
      const units = Math.min(amount, owned.purchaseUnits);
      const consumed = Math.round((owned.purchaseCostTotalWen ?? 0) * units / owned.purchaseUnits);
      owned.purchaseUnits -= units; owned.purchaseCostTotalWen -= consumed;
      owned.averagePurchaseWen = owned.purchaseUnits ? Math.round(owned.purchaseCostTotalWen / owned.purchaseUnits) : null;
    }
    changeQuantity(state, item, -amount);
    state.moneyWen += unitPrice * amount;
    window.EconomyEngine.syncMoney(state);
    window.EconomyEngine?.recordLedger(state, {
      type: "item-sale", year: state.demoYear, month: state.economy.calendar.month,
      absoluteMonth: state.economy.calendar.monthsElapsed, label: `售出${item.name}`,
      lines: [{ label: `${item.name} ×${amount}`, amount: unitPrice * amount }],
      income: unitPrice * amount, expense: 0, net: unitPrice * amount,
    });
    (item.closesEventsOnSale ?? []).forEach((line) => { state.flags[`closed-item-line:${line}`] = true; });
    if (item.category === "special" && !state.items[item.id] && state.researchProgress?.[item.id]) {
      state.researchProgress[item.id].resolved = true;
      state.researchProgress[item.id].closedReason = "物品已出售";
      state.eventSchedule.stageQueue = state.eventSchedule.stageQueue.filter((event) => event.id !== `research-followup-${item.id}`);
    }
    window.SocialEngine?.addTagProgress(state, "买卖精明", 1);
    return { ok: true, message: `售出 ${item.name} ×${amount}，得到 ${window.MoneyUtils.formatWen(unitPrice * amount)}。`, unitPrice, total: unitPrice * amount, closedLines: item.closesEventsOnSale ?? [] };
  }

  function giftItem(state, itemId, personId) {
    const item = definitionFor(state.items[itemId]??itemId);
    const ownedQuantity = item.virtualResource === "grain" ? state.grain : (state.items[itemId]?.quantity ?? 0);
    if (!item.giftable || ownedQuantity < 1) return { ok: false, message: "这件物品不能赠送。" };
    const result = state.householdMembers?.[personId]?.role === "child"
      ? window.FamilyLife.giftChild(state, personId, item)
      : window.SocialEngine.giveGift(state, personId, item);
    if (!result.ok) return result;
    changeQuantity(state, item, -1);
    if (state.householdMembers?.[personId]?.role !== "child") window.FamilyLife?.noteTendency(state, "social");
    return result;
  }

  window.ITEM_DEFINITIONS = definitions;
  window.ItemActions = { definitionFor, addItem, normalizeInventory, inventory, useItem, calculateSellPrice, sellItem, giftItem };
})();
