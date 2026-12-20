(function () {
  const clampMoney = (value) => window.MoneyUtils.clampWen(value);
  const randomInteger = ([min, max], random = Math.random) => Math.floor(random() * (max - min + 1)) + min;

  function syncMoney(state) {
    state.moneyWen = clampMoney(state.moneyWen);
    state.money = window.MoneyUtils.wenToLiang(state.moneyWen);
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
      id: instanceId, instanceId, templateId: template.id, name: template.name, type: template.type,
      purchasePrice: template.purchasePrice, level: 1, incomeCycle: template.incomeCycle,
      baseIncome: template.baseIncome, maintenance: template.maintenance,
      acquiredMonth: 0, acquisitionCost: template.purchasePrice,
      condition: "良好", status: "良好", isRepairing: false, risks: [...template.risks],
      sellable: template.sellable, variance: template.variance ?? 0,
      quantity: 1, monthlyIncome: template.incomeCycle === "monthly" ? template.baseIncome : 0,
      monthlyExpense: template.maintenance, managerCharacterId: "protagonist",
      partnerCharacterIds: [], flags: [], history: [], ...overrides,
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
    state.moneyWen = window.MoneyUtils.clampWen(window.MoneyUtils.liangToWen(state.money));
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
      market: { active: false, offers: [], activeUntil: 0, cooldownUntil: 0, triggeredCount: 0, presentedVisit: 0, lastCombinations: [], lastOpenedYear: -1 },
      rumors: initializeRumors(config, random), largeCrisisUsed: false,
      upgrades: {}, pendingInvestments: [],
      assetSequence: 0,
      repairIncident: null, repairResolved: false,
      assistance: { uses: 0, enabled: config.assistance.enabled },
      notices: [],
    };
    window.AssetEngine?.migrate(state);
    window.FarmEngine?.migrate(state);
    return state.economy;
  }

  function getDiseaseImpact(member) {
    if (!member.disease) return { incomePenalty: 0, medicalCost: 0 };
    const restPenalty = member.disease.treatment === "rest" ? member.disease.restIncomePenalty : 0;
    const treatmentWithoutMonthlyMedicine = ["push", "self-recovery", "folk-remedy", "doctor", "untreated"];
    const medicalCost = treatmentWithoutMonthlyMedicine.includes(member.disease.treatment) ? 0 : member.disease.monthlyMedicalCost;
    return { incomePenalty: member.disease.incomePenalty + restPenalty, medicalCost };
  }

  function memberHealthLabel(member) {
    if (member?.disease) return member.disease.treatment === "rest" ? "休养中" : "患病";
    if (["康健", "患病", "休养中"].includes(member?.healthState)) return member.healthState;
    if (["康健", "患病", "休养中"].includes(member?.status)) return member.status;
    return "健康未记录";
  }

  function calculateMemberIncome(state) {
    const memberLines=Object.values(state.householdMembers).flatMap((member) => {
      if (!member.laborCapable || member.isMinor) return [];
      const disease = getDiseaseImpact(member);
      const occupationAbility = member.abilities?.commerce ?? member.abilities?.diligence ?? 0;
      const abilityMultiplier = member.role === "spouse" || member.roleType === "partner"
        ? 1 + Math.min(0.2, occupationAbility * 0.004) : 1;
      const managedAssetBonus = (member.role === "spouse" || member.roleType === "partner")
        && Object.values(state.assets ?? {}).some((asset) => asset.managerCharacterId === member.id) ? 1.08 : 1;
      const amount = Math.max(0, Math.round((member.baseMonthlyIncome ?? member.monthlyIncome ?? 0) * abilityMultiplier * managedAssetBonus - disease.incomePenalty));
      const career = member.id === "protagonist" && state.careerId ? state.careerIdentity : member.occupation;
      return [{ key: `member:${member.id}`, label: career ? `${member.name}·${career}` : `${member.relation}营生`, amount }];
    });
    const elapsed=state.economy.calendar.monthsElapsed;
    const orders=(state.economy.contracts??[]).filter(contract=>contract.startMonth<=elapsed&&contract.endMonth>elapsed&&state.assets?.[contract.assetId]&&window.AssetEngine.operating(state.assets[contract.assetId]));
    return [...memberLines,...orders.map(contract=>({key:`contract:${contract.id}`,label:"固定订单回款",amount:contract.monthlyIncomeWen}))];
  }

  function calculateHouseholdExpenses(state) {
    const lines = Object.values(state.householdMembers).map((member) => ({
      key: `living:${member.id}`, label: member.isMinor ? `${member.name}抚养` : `${member.name}生活`, amount: -member.baseMonthlyExpense,
    }));
    const relief = (state.economy?.nextMonthExpenseRelief ?? 0) + (window.AssetEngine?.houseInfo(state).lifeRelief??0);
    if (relief && lines.length) lines[0].amount = Math.min(0, lines[0].amount + relief);
    Object.values(state.householdMembers).forEach((member) => {
      const impact = getDiseaseImpact(member);
      if (impact.medicalCost) lines.push({ key: `medical:${member.id}`, label: `${member.disease.name}药费`, amount: -impact.medicalCost });
    });
    return lines;
  }

  function assetEarnsThisMonth(asset, month) {
    if (asset.isRepairing || ["损坏", "停业", "空置", "关闭"].includes(asset.status)) return false;
    if (asset.incomeCycle === "monthly") return true;
    if (asset.incomeCycle === "quarterly") return [3, 6, 9, 12].includes(month);
    return false;
  }

  function calculateAssetIncome(state, random = null) {
    const month = state.economy.calendar.month;
    let occupiedOwned = (state.farm?.batches ?? []).filter(batch => !batch.harvested).reduce((n, batch) => n + (batch.landUse?.owned ?? Math.min(batch.acres, window.FarmEngine?.owned(state) ?? 0)), 0);
    return Object.values(state.assets).flatMap((asset) => {
      const acres = asset.type === "field" ? Math.max(1, asset.quantity ?? 1) : 0;
      const occupied = Math.min(acres, occupiedOwned);
      if (asset.type === "field") occupiedOwned -= occupied;
      if (acres && occupied === acres) return [];
      if(Number.isFinite(asset.incomePausedUntil) && state.economy.calendar.monthsElapsed < asset.incomePausedUntil)return [];
      if (!assetEarnsThisMonth(asset, month) || !asset.baseIncome) return [];
      const variation = random && asset.variance ? 1 + (random() * 2 - 1) * asset.variance : 1;
      const focusBonus = state.annualFocus === "farming" && asset.type === "field" ? 1.1
        : state.annualFocus === "trade" && ["shop", "workshop", "rental"].includes(asset.type) ? 1.1 : 1;
      const managedBonus = (state.focusBusinessBonusUntil > state.economy.calendar.monthsElapsed && ["shop", "workshop"].includes(asset.type)) || asset.focusPartnerBonusUntil > state.economy.calendar.monthsElapsed ? 1.05 : 1;
      const toolBonus = asset.type === "field" && state.flags["farm-tools-equipped"] ? 1.05 : 1;
      const seedBonus = asset.type === "field" && state.flags["seeded-next-harvest"] ? 1.2 : 1;
      const conditionMultiplier = asset.status === "良好" ? 1 : asset.status === "尚可" ? 0.9 : asset.status === "待修" ? 0.7 : 0.82;
      const levelMultiplier = 1;
      const helperMultiplier = asset.flags?.includes("has-helper") ? 1.08 : 1;
      const rumorMultiplier = state.economy?.rumors?.some((rumor) => rumor.id === "trade-road-break" && rumor.revealed && rumor.severity === "severe" && ["shop", "workshop"].includes(asset.type)) ? 0.82 : 1;
      return [{ key: `asset-income:${asset.instanceId}`, label: `${asset.name}收益`, amount: Math.round((window.AssetEngine?.incomeBase(asset) ?? asset.baseIncome) * (acres ? (acres - occupied) / acres : 1) * variation * focusBonus * managedBonus * toolBonus * seedBonus * conditionMultiplier * levelMultiplier * helperMultiplier * rumorMultiplier) }];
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
    if(window.AssetEngine){window.AssetEngine.migrate(state);window.AssetEngine.syncLand(state);}
  }

  function calculateMonthlySettlement(state, random = null) {
    window.AssetEngine?.applyFees(state);
    const lines = [
      ...calculateMemberIncome(state),
      ...calculateAssetIncome(state, random),
      ...calculateHouseholdExpenses(state),
      ...calculateAssetExpenses(state),
    ];
    const normalizedLines = lines.map((line) => ({ ...line, amount: window.MoneyUtils.normalizeWen(line.amount) }));
    const income = normalizedLines.filter((line) => line.amount > 0).reduce((sum, line) => sum + line.amount, 0);
    const expense = -normalizedLines.filter((line) => line.amount < 0).reduce((sum, line) => sum + line.amount, 0);
    return { lines: normalizedLines, income, expense, net: window.MoneyUtils.normalizeWen(income - expense) };
  }

  function recordLedger(state, entry) {
    const normalizedEntry = {
      ...entry,
      lines: (entry.lines ?? []).map((line) => ({ ...line, amount: window.MoneyUtils.normalizeWen(line.amount) })),
      income: window.MoneyUtils.normalizeWen(entry.income ?? 0),
      expense: window.MoneyUtils.normalizeWen(entry.expense ?? 0),
      net: window.MoneyUtils.normalizeWen(entry.net ?? 0),
    };
    state.economy.ledger.push(normalizedEntry);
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
    state.economy.nextDiseaseMonth=state.economy.calendar.monthsElapsed+config.development.diseaseCooldownMonths;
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
        member.healthState = "康健";
      }
    });
  }

  function maybeStartDisease(state, config, random) {
    const member = state.householdMembers.protagonist;
    if (member.disease || state.economy.calendar.monthsElapsed < (state.economy.nextDiseaseMonth??0)) return;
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
      const amountText = impact > 0 ? ` 家中额外损失 ${window.MoneyUtils.formatWen(impact)}。` : impact < 0 ? ` 家中因此受益 ${window.MoneyUtils.formatWen(Math.abs(impact))}。` : " 家中没有直接损失。";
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
    const entry = { type: "monthly", year: state.demoYear, month: calendar.month, absoluteMonth: calendar.monthsElapsed, ...settlement };
    recordLedger(state, entry);
    state.economy.lastSettlement = entry;
    if (state.economy.nextMonthExpenseRelief) state.economy.nextMonthExpenseRelief = 0;
    if (settlement.lines.some((line) => line.key?.startsWith("asset-income:") && state.assets[line.key.slice(13)]?.type === "field") && state.flags["seeded-next-harvest"]) delete state.flags["seeded-next-harvest"];
    window.AssetEngine?.trackMonth(state, settlement);
    progressDiseases(state, config, random);
    calendar.monthsElapsed += 1;
    calendar.month = (calendar.month % 12) + 1;
    if (window.EstablishmentEngine) window.EstablishmentEngine.syncHouseholdAges(state);
    else state.age = 15 + Math.floor(calendar.monthsElapsed / 12);
    window.FamilyLife?.captureChildNodes(state);
    refreshMarket(state, config, random);
    window.FarmEngine?.advanceMonth(state);
    if (!state.economy.repairResolved && !state.economy.repairIncident && calendar.monthsElapsed >= 12) {
      state.economy.repairIncident = JSON.parse(JSON.stringify(config.repairIncident));
      const home = state.assets.home;
      home.status = "漏雨";
    }
    revealRumors(state, config);
    entry.investmentIncome=resolveInvestments(state);
    if(window.LongProjectEngine){
      const project=window.LongProjectEngine.advanceMonth(state,entry,random);
      entry.projectIncome=project.income;entry.projectExpense=project.expense;entry.projectNet=project.net;
    }
    return entry;
  }

  function advanceMonths(state, count, config, random = Math.random) {
    if (state.annualFocus === "rest" && state.householdMembers.protagonist.disease) {
      state.householdMembers.protagonist.disease.remainingMonths = Math.max(1, state.householdMembers.protagonist.disease.remainingMonths - 1);
      state.householdMembers.protagonist.status = "休养中";
    }
    const entries = [];
    for (let index = 0; index < count; index += 1) entries.push(settleMonth(state, config, random));
    const net = entries.reduce((sum, entry) => sum + entry.net + (entry.projectNet??0) + (entry.investmentIncome??0), 0);
    const summary = { months: count, net, income: entries.reduce((sum, entry) => sum + entry.income + (entry.projectIncome??0) + (entry.investmentIncome??0), 0), expense: entries.reduce((sum, entry) => sum + entry.expense + (entry.projectExpense??0), 0) };
    state.economy.lastAdvanceSummary = summary;
    maybeStartDisease(state, config, random);
    return summary;
  }

  function marketItemAllowed(item, state, config) {
    if (item.id === "field-offer") return (window.FarmEngine?.owned(state) ?? state.land ?? 0) < 20;
    if (item.purchaseType === "unique" && state.items[item.item?.id]) return false;
    if (item.purchaseType === "durable" && (state.items[item.item.id]?.quantity ?? 0) >= item.maxQuantity) return false;
    if (item.purchaseType === "upgrade" && (state.economy.upgrades[item.upgradeId] ?? 0) >= item.maxLevel) return false;
    if (item.purchaseType === "asset") {
      return Boolean(window.AssetEngine.quote(state,item.assetTemplate,item.price));
    }
    return true;
  }

  function availableMarketOffers(state, config) {
    const market = state.economy?.market;
    if (!market?.active || !Array.isArray(market.offers)) return [];
    const elapsed = state.economy.calendar.monthsElapsed;
    return market.offers.filter((offer) => {
      if ((offer.stock ?? 1) <= 0 || offer.expiresAt <= elapsed) return false;
      const item = config.marketCatalog.find((entry) => entry.id === offer.catalogId);
      if (item && !marketItemAllowed(item, state, config)) return false;
      if (offer.item) {
        const definition = window.ItemActions.definitionFor(offer.item);
        if ((state.items[definition.id]?.quantity ?? 0) >= (definition.maxQuantity ?? 99)) return false;
      }
      return true;
    });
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
    market.offers = Array.isArray(market.offers) ? market.offers : [];
    market.offers = market.offers.filter((offer) => (offer.stock ?? 1) > 0 && offer.expiresAt > elapsed);
    if (market.active && (elapsed >= market.activeUntil || (!availableMarketOffers(state, config).length && !(window.FarmEngine?.marketActivity(state) ?? 0)))) {
      market.active = false;
      market.offers = [];
      market.cooldownUntil = elapsed + config.market.cooldownMonths;
    }
    if (market.active) return market.offers;
    const year = Math.floor(elapsed / 12);
    const openedThisYear = market.lastOpenedYear === year || (market.lastOpenedYear == null && market.offers.some(offer => Math.floor(Number(offer.offerId?.match(/-(\d+)$/)?.[1] ?? -12) / 12) === year));
    if (!force && elapsed < market.cooldownUntil && (openedThisYear || elapsed % 12 < 10)) return market.offers;
    const month = state.economy.calendar.month;
    let chance = config.market.baseTriggerChance;
    if (state.annualFocus === "trade") chance += config.market.tradeFocusBonus;
    if (config.market.festivalMonths.includes(month)) chance += config.market.festivalBonus;
    if (config.market.harvestMonths.includes(month)) chance += config.market.harvestBonus;
    if (Object.values(state.relationships ?? {}).some((relation) => relation.value >= 3)) chance += config.market.relationshipBonus;
    if (state.economy.rumors.some((rumor) => !rumor.revealed && rumor.tags.includes("trade"))) chance += config.market.rumorBonus;
    const guaranteed = !openedThisYear && elapsed % 12 >= config.market.guaranteedByMonth;
    if (!force && !guaranteed && random() >= Math.min(config.market.maxTriggerChance, chance)) return market.offers;
    const desired = config.market.minOffers + Math.floor(random() * (config.market.maxOffersPerVisit - config.market.minOffers + 1));
    const selected = [];
    let candidates = config.marketCatalog.filter((item) => marketItemAllowed(item, state, config));
    while (selected.length < desired && candidates.length) {
      const item = weightedMarketPick(candidates, state, random);
      selected.push(item);
      candidates = candidates.filter((entry) => entry.id !== item.id);
    }
    if (window.FarmEngine && (state.farm?.everFarming || state.annualFocus === "farming") && window.FarmEngine.owned(state) === 0 && !selected.some(item => item.id === "field-offer")) {
      const field = config.marketCatalog.find(item => item.id === "field-offer");
      if (field) selected.push(field);
    }
    if (!selected.length) return market.offers;
    let combination = selected.map((item) => item.id).sort().join("|");
    if (combination === market.lastCombinations.at(-1) && candidates.length) {
      selected[selected.length - 1] = candidates[0];
      combination = selected.map((item) => item.id).sort().join("|");
    }
    const severeRumor = state.economy.rumors.some((rumor) => rumor.severity === "severe");
    market.offers = selected.map((item) => ({
      offerId: `${item.id}-${elapsed}`, catalogId: item.id, name: item.name,
      purchaseType: item.purchaseType, price: Math.round(item.price * (severeRumor ? 1.1 : 1)),
      stock: item.id === "field-offer" ? Math.max(1, 20 - (window.FarmEngine?.owned(state) ?? 0)) : config.development.marketStock[item.purchaseType]??1, basePrice: item.price,
      assetTemplate: item.assetTemplate, item: item.item, resource: item.resource,
      upgradeId: item.upgradeId, maxLevel: item.maxLevel, levelNames: item.levelNames,
      returnAfterMonths: item.returnAfterMonths, returnMoney: item.returnMoney,
      expiresAt: elapsed + (item.purchaseType === "asset" ? config.market.assetOfferMonths : config.market.normalOfferMonths),
    }));
    market.active = true;
    market.activeUntil = Math.max(...market.offers.map((offer) => offer.expiresAt));
    market.triggeredCount += 1;
    market.lastOpenedYear = year;
    market.lastCombinations.push(combination);
    market.lastCombinations = market.lastCombinations.slice(-3);
    if (state.eventSchedule) state.eventSchedule.guarantees.market = true;
    return market.offers;
  }

  function offerQuote(state, offer, config) {
    const catalog=config.marketCatalog.find(item=>item.id===offer.catalogId);
    if (offer.catalogId === "field-offer") return window.FarmEngine?.landUnitPrice(state) ?? offer.price;
    if(offer.purchaseType==='asset')return window.AssetEngine.quote(state,offer.assetTemplate,offer.price??catalog?.price)?.cost??0;
    return window.MoneyUtils.normalizeWen(offer.price);
  }
  function purchaseOffer(state, offerId, config, quantity=1, claimId=null) {
    const market=state.economy.market;
    const offer=market.offers.find(entry=>entry.offerId===offerId);
    const catalog=config.marketCatalog.find(item=>item.id===offer?.catalogId);
    if(!market.active||!offer||offer.expiresAt<=state.economy.calendar.monthsElapsed)return {ok:false,message:'这项机会已过期。'};
    state.economy.purchaseClaims??=[];
    if(claimId&&state.economy.purchaseClaims.includes(claimId))return {ok:false,message:'这次购买已经处理。'};
    const stock=offer.stock??1;
    if(!Number.isSafeInteger(quantity)||quantity<1||quantity>stock)return {ok:false,message:'数量不合法或库存不足。'};
    if(catalog&&!marketItemAllowed(catalog,state,config))return {ok:false,message:'已达到持有上限。'};
    if(offer.item){const d=window.ItemActions.definitionFor(offer.item);if((state.items[d.id]?.quantity??0)+quantity>(d.maxQuantity??99))return {ok:false,message:'持有数量将超过上限。'};}
    if((['asset','upgrade','unique','investment'].includes(offer.purchaseType) && offer.catalogId !== 'field-offer') && quantity!==1)return {ok:false,message:'这类机会每次只能购买一份。'};
    const unit=offerQuote(state,offer,config),total=offer.catalogId==='field-offer' ? (window.FarmEngine.landPurchaseQuote(state,quantity)?.totalWen ?? NaN) : unit*quantity;
    if(!Number.isSafeInteger(total)||total<=0||state.moneyWen<total)return {ok:false,message:'现银不足。'};
    if(offer.purchaseType==='asset'){
      const result=offer.catalogId==='field-offer' ? window.FarmEngine.buyLand(state,quantity,unit) : window.AssetEngine.purchase(state,offer.assetTemplate,offer.price??catalog?.price,false,false,unit);if(!result.ok)return result;
    }else{
      state.moneyWen-=total;
      if(offer.item)window.ItemActions.addItem(state,{...offer.item,purchasePrice:unit,paidPurchase:true},quantity);
      if(offer.resource)state.grain+=(offer.resource.grain??0)*quantity;
      if(offer.purchaseType==='upgrade'){const level=(state.economy.upgrades[offer.upgradeId]??0)+1;state.economy.upgrades[offer.upgradeId]=level;state.items[offer.upgradeId]={id:offer.upgradeId,label:offer.levelNames[level],level,quantity:1};}
      if(offer.purchaseType==='investment'){
        const startedMonth=state.economy.calendar.monthsElapsed;
        state.economy.investmentSequence??=state.economy.pendingInvestments.length;
        let investmentId;
        do{investmentId=`investment:${offer.offerId}:${++state.economy.investmentSequence}`;}while(state.economy.pendingInvestments.some(entry=>entry.id===investmentId));
        state.economy.pendingInvestments.push({id:investmentId,offerId:offer.offerId,startedMonth,dueMonth:startedMonth+offer.returnAfterMonths,label:offer.name,investedWen:total,returnWen:Math.round(offer.returnMoney*1000),resolved:false,history:[{id:`${investmentId}:invested`,month:startedMonth,text:`投入${window.MoneyUtils.formatWen(total)}，约${offer.returnAfterMonths}个月后结算。`}]});
      }
      syncMoney(state);recordLedger(state,{type:'purchase',year:state.demoYear,month:state.economy.calendar.month,absoluteMonth:state.economy.calendar.monthsElapsed,label:`购入${offer.name} ×${quantity}`,lines:[{label:offer.name,amount:-total}],income:0,expense:total,net:-total});
    }
    offer.stock=stock-quantity;
    if(claimId)state.economy.purchaseClaims.push(claimId);
    if (!availableMarketOffers(state, config).length && !(window.FarmEngine?.marketActivity(state) ?? 0)) { market.active = false; market.offers = []; }
    if(offer.item?.id==='drought-seeds')state.flags['drought-seeds']=true;
    if(offer.item?.id==='medicine-stock')state.flags['medicine-stock']=true;
    return {ok:true,message:`已购入${offer.name} ×${quantity}，支付${window.MoneyUtils.formatWen(total)}。`};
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
    let received=0;
    state.economy.pendingInvestments.forEach((investment) => {
      if (investment.resolved || investment.dueMonth > elapsed) return;
      const principal = Number.isSafeInteger(investment.investedWen) ? investment.investedWen : null;
      if (principal === null) { investment.resolved = true; investment.history ??= []; investment.history.push({month:elapsed,text:"旧投资缺少可核实本金，未自动结算。"}); return; }
      const rumor = state.economy.rumors.some(entry => entry.tags?.includes("trade") && entry.reliability === "reliable" && !entry.revealed) ? 0.035 : 0;
      const skill = Math.min(0.06, (state.commerce ?? 0) / 1000);
      const relation = Object.values(state.relationships ?? {}).some(entry => entry.value >= 3) ? 0.02 : 0;
      const variation = (Math.random() - 0.5) * 0.28;
      const profit = Math.round(principal * Math.max(-0.18, Math.min(0.22, variation + rumor + skill + relation)));
      investment.returnWen = principal + profit; investment.profitWen = profit;
      state.moneyWen = window.MoneyUtils.clampWen(state.moneyWen + investment.returnWen);
      syncMoney(state);
      investment.resolved = true;
      investment.settledMonth=elapsed;
      investment.receiptId??=`investment-return:${investment.id}`;
      (investment.history??=[]).push({id:investment.receiptId,month:elapsed,text:`到期收回${window.MoneyUtils.formatWen(investment.returnWen)}。`});
      received += profit;
      recordLedger(state, { type: "investment", year: state.demoYear, month: state.economy.calendar.month, absoluteMonth: elapsed, label: `${investment.label}回款`, lines: [{ label: "收回本金", amount: principal }, { label: "投资盈亏", amount: profit }], income: Math.max(0, profit), expense: Math.max(0, -profit), net: profit });
      state.economy.notices.push(`${investment.label}已经结算回款。`);
    });
    return received;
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
      member.healthState = "康健";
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
    initializeEconomy, createMember, createAsset, calculateMemberIncome, calculateHouseholdExpenses,
    calculateAssetIncome, getDiseaseImpact, calculateMonthlySettlement, advanceMonths,
    recordLedger, refreshMarket, availableMarketOffers, purchaseOffer, offerQuote, prepareForRumor, resolveRepair,
    startDisease, treatDisease, requestExtraFunds, syncMoney, syncLandAsset,
    visibleRumors, rumorText, memberHealthLabel,
  };
})();
