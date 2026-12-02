(function () {
  const clampMoney = (value) => Math.max(0, Math.round(value));
  const randomInteger = ([min, max], random = Math.random) => Math.floor(random() * (max - min + 1)) + min;

  function syncMoney(state) {
    state.moneyWen = clampMoney(state.moneyWen);
    const precision = window.ECONOMY_CONFIG?.currency?.liangPrecision ?? 2;
    state.money = Number((state.moneyWen / 1000).toFixed(precision));
    if (state.stageGoal) {
      state.stageGoal.peaks = state.stageGoal.peaks ?? {};
      state.stageGoal.peaks.money = Math.max(state.stageGoal.peaks.money ?? 0, state.money);
    }
  }

  function createMember({ id, name, roleType, age, config }) {
    const role = config.memberRoles[roleType];
    const expense = roleType === "minorChild" ? config.monthly.minorExpense
      : roleType === "elder" ? config.monthly.elderExpense : config.monthly.adultExpense;
    return {
      id, name, roleType, relation: role.relation, age,
      laborCapable: role.laborCapable,
      baseMonthlyIncome: role.laborCapable ? config.monthly.capableAdultIncome : 0,
      baseMonthlyExpense: expense,
      status: "康健", isMinor: role.isMinor,
      occupation: role.occupation, familyDuty: null, disease: null,
    };
  }

  function createAsset(template, instanceId, overrides = {}) {
    return {
      instanceId, templateId: template.id, name: template.name, type: template.type,
      purchasePrice: template.purchasePrice, level: 1, incomeCycle: template.incomeCycle,
      baseIncome: template.baseIncome, maintenance: template.maintenance,
      status: "良好", isRepairing: false, risks: [...template.risks],
      sellable: template.sellable, variance: template.variance ?? 0,
      quantity: 1, ...overrides,
    };
  }

  function initializeRumors(config, random) {
    const pool = [...config.rumorPool].sort(() => random() - 0.5);
    const count = random() < 0.55 ? 1 : 2;
    let crisisAssigned = false;
    return pool.slice(0, count).map((rumor, index) => {
      const appearsAt = index === 0 ? Math.floor(random() * 12) : 12 + Math.floor(random() * 24);
      const reliabilityLevels = ["vague", "general", "reliable"];
      const crisisEligible = rumor.crisis && !crisisAssigned;
      if (crisisEligible) crisisAssigned = true;
      return {
        id: rumor.id, status: "waiting", preparation: null, revealed: false, result: null,
        appearsAt, revealAt: Math.min(60, appearsAt + 12 + Math.floor(random() * 13)),
        reliability: reliabilityLevels[Math.floor(random() * reliabilityLevels.length)],
        outcomeRoll: random(), tags: rumor.tags, crisisEligible,
      };
    });
  }

  function initializeEconomy(state, config, random = Math.random) {
    state.moneyWen = Math.round(state.money * config.currency.wenPerLiang);
    const protagonist = createMember({ id: "protagonist", name: state.name, roleType: "protagonist", age: state.age, config });
    protagonist.baseMonthlyIncome = config.monthly.protagonistIncome;
    state.householdMembers = { protagonist };
    state.assets = {
      home: createAsset(config.assets.home, "home"),
    };
    if (state.land > 0) {
      state.assets.fields = createAsset(config.assets.field, "fields", {
        name: `${state.land}亩家田`, quantity: state.land,
        baseIncome: config.assets.field.baseIncome * state.land,
        maintenance: config.assets.field.maintenance * state.land,
      });
    }
    state.economy = {
      calendar: { month: 1, monthsElapsed: 0 },
      ledger: [], lastSettlement: null, lastAdvanceSummary: null,
      market: { active: false, offers: [], activeUntil: 0, cooldownUntil: 0, triggeredCount: 0, presentedVisit: 0, lastCombinations: [] },
      rumors: initializeRumors(config, random), largeCrisisUsed: false,
      upgrades: {}, pendingInvestments: [],
      assetSequence: 0,
      repairIncident: null, repairResolved: false,
      assistance: { uses: 0, enabled: config.assistance.enabled },
      notices: [],
    };
    return state.economy;
  }

  function getDiseaseImpact(member) {
    if (!member.disease) return { incomePenalty: 0, medicalCost: 0 };
    const restPenalty = member.disease.treatment === "rest" ? member.disease.restIncomePenalty : 0;
    const treatmentWithoutMonthlyMedicine = ["push", "self-recovery", "folk-remedy", "doctor", "untreated"];
    const medicalCost = treatmentWithoutMonthlyMedicine.includes(member.disease.treatment) ? 0 : member.disease.monthlyMedicalCost;
    return { incomePenalty: member.disease.incomePenalty + restPenalty, medicalCost };
  }

  function calculateMemberIncome(state) {
    return Object.values(state.householdMembers).flatMap((member) => {
      if (!member.laborCapable || member.isMinor) return [];
      const disease = getDiseaseImpact(member);
      const amount = Math.max(0, member.baseMonthlyIncome - disease.incomePenalty);
      return [{ key: `member:${member.id}`, label: `${member.relation}营生`, amount }];
    });
  }

  function calculateHouseholdExpenses(state) {
    const lines = Object.values(state.householdMembers).map((member) => ({
      key: `living:${member.id}`, label: member.isMinor ? `${member.name}抚养` : `${member.name}生活`, amount: -member.baseMonthlyExpense,
    }));
    const relief = state.economy?.nextMonthExpenseRelief ?? 0;
    if (relief && lines.length) lines[0].amount = Math.min(0, lines[0].amount + relief);
    Object.values(state.householdMembers).forEach((member) => {
      const impact = getDiseaseImpact(member);
      if (impact.medicalCost) lines.push({ key: `medical:${member.id}`, label: `${member.disease.name}药费`, amount: -impact.medicalCost });
    });
    return lines;
  }

  function assetEarnsThisMonth(asset, month) {
    if (asset.isRepairing || asset.status === "损坏") return false;
    if (asset.incomeCycle === "monthly") return true;
    if (asset.incomeCycle === "quarterly") return [3, 6, 9, 12].includes(month);
    return false;
  }

  function calculateAssetIncome(state, random = null) {
    const month = state.economy.calendar.month;
    return Object.values(state.assets).flatMap((asset) => {
      if (!assetEarnsThisMonth(asset, month) || !asset.baseIncome) return [];
      const variation = random && asset.variance ? 1 + (random() * 2 - 1) * asset.variance : 1;
      const focusBonus = state.annualFocus === "farming" && asset.type === "field" ? 1.1
        : state.annualFocus === "trade" && ["shop", "workshop", "rental"].includes(asset.type) ? 1.1 : 1;
      const toolBonus = asset.type === "field" && state.flags["farm-tools-equipped"] ? 1.05 : 1;
      const seedBonus = asset.type === "field" && state.flags["seeded-next-harvest"] ? 1.2 : 1;
      return [{ key: `asset-income:${asset.instanceId}`, label: `${asset.name}收益`, amount: Math.round(asset.baseIncome * variation * focusBonus * toolBonus * seedBonus) }];
    });
  }

  function calculateAssetExpenses(state) {
    const lines = Object.values(state.assets).flatMap((asset) => asset.maintenance
      ? [{ key: `asset-cost:${asset.instanceId}`, label: `${asset.name}维护`, amount: -asset.maintenance }]
      : []);
    if (state.economy.repairIncident?.delayMonthlyCost) {
      lines.push({ key: "repair-delay", label: "漏雨额外损耗", amount: -state.economy.repairIncident.delayMonthlyCost });
    }
    return lines;
  }

  function syncLandAsset(state, config) {
    if (state.land <= 0) {
      delete state.assets.fields;
      return;
    }
    const fields = state.assets.fields ?? createAsset(config.assets.field, "fields");
    fields.name = `${state.land}亩家田`;
    fields.quantity = state.land;
    fields.baseIncome = config.assets.field.baseIncome * state.land;
    fields.maintenance = config.assets.field.maintenance * state.land;
    state.assets.fields = fields;
  }

  function calculateMonthlySettlement(state, random = null) {
    const lines = [
      ...calculateMemberIncome(state),
      ...calculateAssetIncome(state, random),
      ...calculateHouseholdExpenses(state),
      ...calculateAssetExpenses(state),
    ];
    const income = lines.filter((line) => line.amount > 0).reduce((sum, line) => sum + line.amount, 0);
    const expense = -lines.filter((line) => line.amount < 0).reduce((sum, line) => sum + line.amount, 0);
    return { lines, income, expense, net: income - expense };
  }

  function recordLedger(state, entry) {
    state.economy.ledger.push(entry);
    if (state.economy.ledger.length > 160) state.economy.ledger.shift();
  }

  function startDisease(state, memberId, diseaseId, config, random = Math.random, options = {}) {
    const member = state.householdMembers[memberId];
    if (!member || member.disease) return false;
    const disease = config.diseases[diseaseId];
    member.disease = {
      ...disease,
      remainingMonths: randomInteger(disease.duration, random),
      treatment: "untreated",
      awaitingTreatment: Boolean(options.awaitingTreatment),
    };
    member.status = "患病";
    state.economy.notices.push(`${member.name}染上${disease.name}。`);
    return true;
  }

  function progressDiseases(state, config, random) {
    Object.values(state.householdMembers).forEach((member) => {
      if (!member.disease) return;
      member.disease.remainingMonths -= 1;
      if (member.disease.treatment === "push" && member.disease.canWorsen && random() < 0.3) member.disease.remainingMonths += 1;
      if (member.disease.remainingMonths <= 0) {
        state.economy.notices.push(`${member.name}的${member.disease.name}已经痊愈。`);
        member.disease = null;
        member.status = "康健";
      }
    });
  }

  function maybeStartDisease(state, config, random) {
    const member = state.householdMembers.protagonist;
    if (member.disease) return;
    const month = state.economy.calendar.month;
    const restModifier = state.annualFocus === "rest" ? 0.35 : 1;
    if ([1, 2, 11, 12].includes(month) && random() < config.diseaseIncidence.seasonalCold * restModifier) {
      startDisease(state, "protagonist", "cold", config, random, { awaitingTreatment: true });
    } else if (["farming", "trade"].includes(state.annualFocus) && random() < config.diseaseIncidence.focusedStrain) {
      startDisease(state, "protagonist", "strain", config, random, { awaitingTreatment: true });
    }
  }

  function rumorDefinition(config, rumorId) {
    return config.rumorPool.find((entry) => entry.id === rumorId);
  }

  function revealRumors(state, config) {
    const elapsed = state.economy.calendar.monthsElapsed;
    state.economy.rumors.forEach((rumor) => {
      if (rumor.revealed || elapsed < rumor.revealAt) return;
      const definition = rumorDefinition(config, rumor.id);
      let severity = rumor.outcomeRoll < 0.3 ? "false" : rumor.outcomeRoll < 0.72 ? "mild" : "severe";
      if (severity === "severe" && definition.crisis) {
        if (!rumor.crisisEligible || state.economy.largeCrisisUsed) severity = "mild";
        else state.economy.largeCrisisUsed = true;
      }
      let impact = severity === "severe" ? definition.losses.severe : severity === "mild" ? definition.losses.mild : 0;
      if (impact > 0) {
        const mitigation = definition.mitigation;
        if (rumor.preparation === "save-cash") impact -= mitigation.saveCash;
        if (rumor.preparation === "store-supplies") impact -= mitigation.storeSupplies;
        if (rumor.preparation === "reinforce-assets") impact -= mitigation.reinforceAssets;
        if (state.flags["drought-seeds"] || state.flags["medicine-stock"]) impact -= mitigation.matchingItem;
        if (state.grain >= 10) impact -= mitigation.resources;
        if (state.connections >= 2 || state.reputation >= 8) impact -= mitigation.connections;
        if (Object.values(state.assets).some((asset) => asset.type === "warehouse")) impact -= mitigation.warehouse;
        impact = Math.max(0, impact);
      }
      state.moneyWen = clampMoney(state.moneyWen - impact);
      syncMoney(state);
      rumor.revealed = true;
      rumor.status = "revealed";
      rumor.severity = severity;
      const amountText = impact > 0 ? ` 家中额外损失 ${impact} 文。` : impact < 0 ? ` 家中因此受益 ${Math.abs(impact)} 文。` : " 家中没有直接损失。";
      rumor.result = `${definition.results[severity]}${amountText}`;
      recordLedger(state, { type: "risk", year: state.demoYear, month: state.economy.calendar.month, absoluteMonth: elapsed, label: `${definition.title}揭晓`, lines: [{ label: definition.title, amount: -impact }], income: impact < 0 ? -impact : 0, expense: impact > 0 ? impact : 0, net: -impact });
      state.economy.notices.push(`${definition.title}有了结果。`);
    });
  }

  function settleMonth(state, config, random = Math.random) {
    const calendar = state.economy.calendar;
    const settlement = calculateMonthlySettlement(state, random);
    state.moneyWen = clampMoney(state.moneyWen + settlement.net);
    syncMoney(state);
    const entry = { type: "monthly", year: state.demoYear, month: calendar.month, ...settlement };
    recordLedger(state, entry);
    state.economy.lastSettlement = entry;
    if (state.economy.nextMonthExpenseRelief) state.economy.nextMonthExpenseRelief = 0;
    if (settlement.lines.some((line) => line.key === "asset-income:fields") && state.flags["seeded-next-harvest"]) delete state.flags["seeded-next-harvest"];
    progressDiseases(state, config, random);
    calendar.monthsElapsed += 1;
    calendar.month = (calendar.month % 12) + 1;
    state.age = 15 + Math.floor(calendar.monthsElapsed / 12);
    if (calendar.monthsElapsed % 12 === 0) {
      Object.values(state.householdMembers).forEach((member) => { member.age += 1; });
    }
    refreshMarket(state, config, random);
    if (!state.economy.repairResolved && !state.economy.repairIncident && calendar.monthsElapsed >= 12) {
      state.economy.repairIncident = JSON.parse(JSON.stringify(config.repairIncident));
      const home = state.assets.home;
      home.status = "漏雨";
    }
    revealRumors(state, config);
    resolveInvestments(state);
    return entry;
  }

  function advanceMonths(state, count, config, random = Math.random) {
    if (state.annualFocus === "rest" && state.householdMembers.protagonist.disease) {
      state.householdMembers.protagonist.disease.remainingMonths = Math.max(1, state.householdMembers.protagonist.disease.remainingMonths - 1);
      state.householdMembers.protagonist.status = "休养中";
    }
    const entries = [];
    for (let index = 0; index < count; index += 1) entries.push(settleMonth(state, config, random));
    const net = entries.reduce((sum, entry) => sum + entry.net, 0);
    const summary = { months: count, net, income: entries.reduce((sum, entry) => sum + entry.income, 0), expense: entries.reduce((sum, entry) => sum + entry.expense, 0) };
    state.economy.lastAdvanceSummary = summary;
    maybeStartDisease(state, config, random);
    return summary;
  }

  function marketItemAllowed(item, state, config) {
    if (item.purchaseType === "unique" && state.items[item.item?.id]) return false;
    if (item.purchaseType === "durable" && (state.items[item.item.id]?.quantity ?? 0) >= item.maxQuantity) return false;
    if (item.purchaseType === "upgrade" && (state.economy.upgrades[item.upgradeId] ?? 0) >= item.maxLevel) return false;
    if (item.purchaseType === "asset") {
      if (item.assetTemplate === "field") return state.land < item.holdingLimit;
      const templateId = config.assets[item.assetTemplate].id;
      return Object.values(state.assets).filter((asset) => asset.templateId === templateId).length < item.holdingLimit;
    }
    return true;
  }

  function weightedMarketPick(items, state, random) {
    const weights = items.map((item) => {
      let weight = item.baseWeight ?? 10;
      const focusTag = { farming: "farming", learning: "learning", trade: "trade", community: "community", rest: "rest" }[state.annualFocus];
      if (item.tags.includes(focusTag)) weight *= state.annualFocus === "trade" ? 2.5 : 2.2;
      return { item, weight };
    });
    let roll = random() * weights.reduce((sum, entry) => sum + entry.weight, 0);
    for (const entry of weights) {
      roll -= entry.weight;
      if (roll <= 0) return entry.item;
    }
    return weights.at(-1)?.item;
  }

  function refreshMarket(state, config, random = Math.random, force = false) {
    const market = state.economy.market;
    const elapsed = state.economy.calendar.monthsElapsed;
    const awaitingPresentation = market.active && market.presentedVisit < market.triggeredCount;
    if (!awaitingPresentation) market.offers = market.offers.filter((offer) => offer.expiresAt > elapsed);
    if (!awaitingPresentation && market.active && (elapsed >= market.activeUntil || market.offers.length === 0)) {
      market.active = false;
      market.offers = [];
      market.cooldownUntil = elapsed + config.market.cooldownMonths;
    }
    if (market.active) return market.offers;
    if (!force && elapsed < market.cooldownUntil) return market.offers;
    const month = state.economy.calendar.month;
    let chance = config.market.baseTriggerChance;
    if (state.annualFocus === "trade") chance += config.market.tradeFocusBonus;
    if (config.market.festivalMonths.includes(month)) chance += config.market.festivalBonus;
    if (config.market.harvestMonths.includes(month)) chance += config.market.harvestBonus;
    if (Object.values(state.relationships ?? {}).some((relation) => relation.value >= 3)) chance += config.market.relationshipBonus;
    if (state.economy.rumors.some((rumor) => !rumor.revealed && rumor.tags.includes("trade"))) chance += config.market.rumorBonus;
    const guaranteed = market.triggeredCount === 0 && elapsed >= config.market.guaranteedByMonth;
    if (!force && !guaranteed && random() >= Math.min(config.market.maxTriggerChance, chance)) return market.offers;
    const desired = config.market.minOffers + Math.floor(random() * (config.market.maxOffersPerVisit - config.market.minOffers + 1));
    const selected = [];
    let candidates = config.marketCatalog.filter((item) => marketItemAllowed(item, state, config));
    while (selected.length < desired && candidates.length) {
      const item = weightedMarketPick(candidates, state, random);
      selected.push(item);
      candidates = candidates.filter((entry) => entry.id !== item.id);
    }
    let combination = selected.map((item) => item.id).sort().join("|");
    if (combination === market.lastCombinations.at(-1) && candidates.length) {
      selected[selected.length - 1] = candidates[0];
      combination = selected.map((item) => item.id).sort().join("|");
    }
    const severeRumor = state.economy.rumors.some((rumor) => rumor.severity === "severe");
    market.offers = selected.map((item) => ({
      offerId: `${item.id}-${elapsed}`, catalogId: item.id, name: item.name,
      purchaseType: item.purchaseType, price: Math.round(item.price * (severeRumor ? 1.1 : 1)),
      assetTemplate: item.assetTemplate, item: item.item, resource: item.resource,
      upgradeId: item.upgradeId, maxLevel: item.maxLevel, levelNames: item.levelNames,
      returnAfterMonths: item.returnAfterMonths, returnMoney: item.returnMoney,
      expiresAt: elapsed + (item.purchaseType === "asset" ? config.market.assetOfferMonths : config.market.normalOfferMonths),
    }));
    market.active = true;
    market.activeUntil = Math.max(...market.offers.map((offer) => offer.expiresAt));
    market.triggeredCount += 1;
    market.lastCombinations.push(combination);
    market.lastCombinations = market.lastCombinations.slice(-3);
    if (state.eventSchedule) state.eventSchedule.guarantees.market = true;
    return market.offers;
  }

  function purchaseOffer(state, offerId, config) {
    const offer = state.economy.market.offers.find((entry) => entry.offerId === offerId);
    if (!offer || state.moneyWen < offer.price) return { ok: false, message: "现银不足，暂时买不起。" };
    state.moneyWen -= offer.price;
    if (offer.purchaseType === "asset") {
      const template = config.assets[offer.assetTemplate];
      if (template.type === "field") {
        state.land += 1;
        syncLandAsset(state, config);
      } else {
        state.economy.assetSequence += 1;
        const instanceId = `${template.id}-${state.economy.calendar.monthsElapsed}-${state.economy.assetSequence}`;
        state.assets[instanceId] = createAsset(template, instanceId);
      }
    } else if (["consumable", "durable", "unique"].includes(offer.purchaseType) && offer.item) {
      if (window.ItemActions) window.ItemActions.addItem(state, { ...offer.item, purchasePrice: offer.price }, 1);
      else {
        const owned = state.items[offer.item.id];
        state.items[offer.item.id] = { ...offer.item, purchasePrice: offer.price, acquiredYear: owned?.acquiredYear ?? state.demoYear, quantity: (owned?.quantity ?? 0) + 1 };
      }
      if (offer.item.id === "drought-seeds") state.flags["drought-seeds"] = true;
      if (offer.item.id === "medicine-stock") state.flags["medicine-stock"] = true;
    } else if (offer.purchaseType === "consumable" && offer.resource) {
      state.grain += offer.resource.grain ?? 0;
    } else if (offer.purchaseType === "upgrade") {
      const level = (state.economy.upgrades[offer.upgradeId] ?? 0) + 1;
      state.economy.upgrades[offer.upgradeId] = level;
      state.items[offer.upgradeId] = { id: offer.upgradeId, label: offer.levelNames[level], level, important: level >= offer.maxLevel };
    } else if (offer.purchaseType === "investment") {
      state.economy.pendingInvestments.push({ id: `${offer.catalogId}:${state.economy.calendar.monthsElapsed}`, dueMonth: state.economy.calendar.monthsElapsed + offer.returnAfterMonths, label: offer.name, returnWen: offer.returnMoney * 1000, resolved: false });
    }
    syncMoney(state);
    state.economy.market.offers = state.economy.market.offers.filter((entry) => entry.offerId !== offerId);
    recordLedger(state, { type: "purchase", year: state.demoYear, month: state.economy.calendar.month, label: `购入${offer.name}`, lines: [{ label: offer.name, amount: -offer.price }], income: 0, expense: offer.price, net: -offer.price });
    return { ok: true, message: `已购入：${offer.name}` };
  }

  function prepareForRumor(state, rumorId, preparationId, config) {
    const rumor = state.economy.rumors.find((entry) => entry.id === rumorId);
    if (rumor.revealed || rumor.preparation) return { ok: false, message: "这条传闻已经处理过。" };
    const option = rumorDefinition(config, rumor.id).preparations.find((entry) => entry.id === preparationId);
    if (state.moneyWen < option.cost) return { ok: false, message: "现银不足。" };
    state.moneyWen -= option.cost;
    if (option.grain) state.grain += option.grain;
    state.flags[`rumor-preparation:${option.id}`] = true;
    rumor.preparation = option.id;
    syncMoney(state);
    recordLedger(state, { type: "preparation", year: state.demoYear, month: state.economy.calendar.month, label: option.label, lines: [{ label: "传闻准备", amount: -option.cost }], income: 0, expense: option.cost, net: -option.cost });
    return { ok: true, message: `已决定：${option.label}` };
  }

  function resolveInvestments(state) {
    const elapsed = state.economy.calendar.monthsElapsed;
    state.economy.pendingInvestments.forEach((investment) => {
      if (investment.resolved || investment.dueMonth > elapsed) return;
      state.moneyWen += investment.returnWen;
      syncMoney(state);
      investment.resolved = true;
      recordLedger(state, { type: "investment", year: state.demoYear, month: state.economy.calendar.month, absoluteMonth: elapsed, label: `${investment.label}回款`, lines: [{ label: "投资回款", amount: investment.returnWen }], income: investment.returnWen, expense: 0, net: investment.returnWen });
      state.economy.notices.push(`${investment.label}已经结算回款。`);
    });
  }

  function visibleRumors(state) {
    const elapsed = state.economy.calendar.monthsElapsed;
    return state.economy.rumors.filter((rumor) => elapsed >= rumor.appearsAt);
  }

  function rumorText(state, rumor, config) {
    const definition = rumorDefinition(config, rumor.id);
    if (rumor.revealed) return rumor.result;
    let reliability = rumor.reliability;
    const focusMatch = (state.annualFocus === "farming" && definition.tags.includes("farming"))
      || (state.annualFocus === "trade" && definition.tags.includes("trade"))
      || (state.annualFocus === "community" && definition.tags.includes("community"))
      || (state.annualFocus === "rest" && definition.tags.includes("rest"));
    if (focusMatch || Object.values(state.relationships ?? {}).some((relation) => relation.value >= 5)) reliability = reliability === "vague" ? "general" : "reliable";
    return definition.texts[reliability];
  }

  function resolveRepair(state, optionId, config) {
    const incident = state.economy.repairIncident;
    if (!incident) return { ok: false, message: "当前没有待处理的修缮。" };
    const option = incident.options.find((entry) => entry.id === optionId);
    if (state.moneyWen < option.cost) return { ok: false, message: "现银不足。" };
    state.moneyWen -= option.cost;
    const home = state.assets.home;
    home.status = option.condition;
    home.level += option.level ?? 0;
    state.flags[option.flag] = true;
    state.economy.repairIncident = null;
    state.economy.repairResolved = true;
    syncMoney(state);
    recordLedger(state, { type: "repair", year: state.demoYear, month: state.economy.calendar.month, label: incident.title, lines: [{ label: option.label, amount: -option.cost }], income: 0, expense: option.cost, net: -option.cost });
    return { ok: true, message: option.id === "ask-help" ? "屋顶暂时修好，你欠下乡邻一份人情。" : "修缮已经完成。" };
  }

  function treatDisease(state, memberId, treatment, config, random = Math.random) {
    const member = state.householdMembers[memberId];
    if (!member?.disease) return { ok: false, message: "当前无需治疗。" };
    const diseaseName = member.disease.name;
    const treatmentConfig = config.diseaseTreatment;
    let cured = false;
    let adverse = false;
    if (treatment === "doctor") {
      const cost = member.disease.doctorCost;
      if (state.moneyWen < cost) return { ok: false, message: "现银不足。" };
      state.moneyWen -= cost;
      cured = random() < treatmentConfig.doctorSuccessChance;
      if (!cured) {
        member.disease.remainingMonths = 1;
        member.disease.treatment = "doctor";
        member.disease.awaitingTreatment = false;
      }
      recordLedger(state, { type: "medical", year: state.demoYear, month: state.economy.calendar.month, label: "请大夫", lines: [{ label: "诊金药费", amount: -cost }], income: 0, expense: cost, net: -cost });
    } else if (treatment === "folk-remedy") {
      const cost = member.disease.folkRemedyCost;
      if (state.moneyWen < cost) return { ok: false, message: "现银不足。" };
      state.moneyWen -= cost;
      cured = random() < treatmentConfig.folkRemedySuccessChance;
      if (!cured) {
        member.disease.remainingMonths += 1;
        member.disease.treatment = "folk-remedy";
        member.disease.awaitingTreatment = false;
      }
      recordLedger(state, { type: "medical", year: state.demoYear, month: state.economy.calendar.month, label: "尝试偏方", lines: [{ label: "偏方药材", amount: -cost }], income: 0, expense: cost, net: -cost });
    } else if (treatment === "self-recovery") {
      adverse = random() < treatmentConfig.selfRecoveryAdverseChance;
      member.disease.treatment = "self-recovery";
      member.disease.awaitingTreatment = false;
    } else if (treatment === "rewarded") {
      if (!treatmentConfig.rewardedRecovery.enabled) {
        return { ok: false, available: false, message: "奖励治疗接口尚未接入，当前不可使用。" };
      }
      cured = true;
    } else {
      return { ok: false, message: "未知的治疗方式。" };
    }
    if (cured) {
      member.disease = null;
      member.status = "康健";
      state.economy.notices.push(`${member.name}的${diseaseName}已经痊愈。`);
    } else {
      member.status = "患病";
    }
    syncMoney(state);
    const message = treatment === "doctor"
      ? cured ? `大夫辨明病症，${diseaseName}很快退了。` : `大夫已经用药，病势受到控制，但还需休养一个月。`
      : treatment === "folk-remedy"
        ? cured ? `偏方恰好对症，${diseaseName}渐渐退去。` : `偏方没有奏效，反而耽搁了恢复。`
        : treatment === "self-recovery"
          ? adverse ? `你没有花钱医治，病中耽误的事情留下了后患。` : `你暂时没有医治，所幸休息后病势没有继续加重。`
          : `${diseaseName}已经痊愈。`;
    return { ok: true, message, cured, adverse, treatment };
  }

  function requestExtraFunds(state, reason, config) {
    return { ok: false, available: false, reason, message: "额外资金援助接口尚未接入。", remainingUses: config.assistance.maxUsesPerStage - state.economy.assistance.uses };
  }

  window.EconomyEngine = {
    initializeEconomy, createMember, calculateMemberIncome, calculateHouseholdExpenses,
    calculateAssetIncome, getDiseaseImpact, calculateMonthlySettlement, advanceMonths,
    recordLedger, refreshMarket, purchaseOffer, prepareForRumor, resolveRepair,
    startDisease, treatDisease, requestExtraFunds, syncMoney, syncLandAsset,
    visibleRumors, rumorText,
  };
})();
