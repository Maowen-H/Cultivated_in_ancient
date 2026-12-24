(function () {
  const crops = {
    greens: { name: '青菜', icon: '🥬', months: 2, seedWen: 120, unitWen: 65, yield: 5, seasons: [2, 3, 4, 8, 9, 10], minAge: 15 },
    radish: { name: '萝卜', icon: '🥕', months: 3, seedWen: 160, unitWen: 85, yield: 5, seasons: [2, 3, 8, 9], minAge: 15 },
    wheat: { name: '小麦', icon: '🌾', months: 4, seedWen: 250, unitWen: 115, yield: 5, seasons: [2, 3, 9], minAge: 15 },
    rice: { name: '水稻', icon: '🌱', months: 5, seedWen: 330, unitWen: 145, yield: 5, seasons: [3, 4, 5], minAge: 15 },
    cotton: { name: '棉花', icon: '☁️', months: 6, seedWen: 430, unitWen: 180, yield: 5, seasons: [3, 4], minAge: 24 },
    herbs: { name: '药草', icon: '🌿', months: 8, seedWen: 520, unitWen: 220, yield: 5, seasons: [2, 3, 4], minAge: 24 },
  };
  const month = s => s.economy?.calendar?.monthsElapsed ?? 0;
  const format = value => window.MoneyUtils.formatWen(value);
  function migrate(s) {
    s.farm ??= {};
    const farm = s.farm;
    farm.leases = Array.isArray(farm.leases) ? farm.leases : [];
    farm.batches = Array.isArray(farm.batches) ? farm.batches : [];
    farm.harvestInventory ??= {};
    farm.seeds ??= {};
    farm.sequence ??= 0;
    farm.everFarming ??= s.annualFocus === 'farming' || (s.hiddenTendencies ?? []).some(t => t.key === 'farming');
    farm.adLandClaimed ??= false;
    farm.marketPrices ??= {};
    farm.firstLandDiscountUsed = Boolean(farm.firstLandDiscountUsed || Object.values(s.assets ?? {}).some(a => a.type === 'field' && (a.history ?? []).some(entry => /购入|购置/.test(entry.label ?? ''))) || (s.economy?.ledger ?? []).some(entry => /购入田地|购置.*田|出售.*田/.test(entry.label ?? '')));
    farm.ownedAcres = Object.values(s.assets ?? {}).filter(a => a.type === 'field' && (a.ownership ?? 'owned') === 'owned').reduce((total, a) => total + Math.max(1, a.quantity ?? 1), 0);
    return farm;
  }
  const owned = s => migrate(s).ownedAcres;
  const activeLeases = s => migrate(s).leases.filter(l => l.status === 'active' && l.endMonth > month(s));
  const leased = s => activeLeases(s).reduce((total, l) => total + l.acres, 0) + Object.values(s.assets ?? {}).filter(a => a.type === 'field' && a.ownership === 'lease').reduce((total, a) => total + Math.max(1, a.quantity ?? 1), 0);
  const planted = s => migrate(s).batches.filter(b => !b.harvested && b.stage !== 'mature').reduce((total, b) => total + b.acres, 0);
  const available = s => Math.max(0, owned(s) + leased(s) - planted(s) - migrate(s).batches.filter(b => !b.harvested && b.stage === 'mature').reduce((total, b) => total + b.acres, 0));
  function statusSummary(s) {
    if (owned(s) + leased(s) <= 0) return null;
    const farm = migrate(s), active = farm.batches.filter(batch => !batch.harvested);
    const extra = active.length > 1 ? ` · 共${active.length}批` : '';
    const anomaly = [s.activeEvent, ...(s.eventSchedule?.stageQueue ?? [])].find(event => event?.id === 'general-farm-anomaly' && (event !== s.activeEvent || !s.activeEventResolved));
    if (anomaly) return { kind: 'anomaly', label: `田间出现${({ pests: '虫害', 'dry-soil': '缺水', 'strong-crop': '异株' })[anomaly.schedulerMeta?.variantId] ?? '异状'}${extra}`, targetId: null };
    const lease = activeLeases(s).filter(entry => entry.endMonth - month(s) <= 6).sort((a, b) => a.endMonth - b.endMonth)[0];
    if (lease) return { kind: 'lease', label: `租田即将到期 · 余${lease.endMonth - month(s)}个月${extra}`, targetId: lease.id };
    const mature = active.filter(batch => stage(batch, month(s)) === 'mature').sort((a, b) => a.matureMonth - b.matureMonth)[0];
    if (mature) return { kind: 'mature', label: `${crops[mature.cropId]?.name ?? '作物'}可以收获${extra}`, targetId: mature.id };
    const growing = active.sort((a, b) => a.matureMonth - b.matureMonth)[0];
    if (growing) return { kind: 'growing', label: `${crops[growing.cropId]?.name ?? '作物'} · 还有${Math.max(1, growing.matureMonth - month(s))}个月${extra}`, targetId: growing.id };
    const idle = available(s);
    return idle > 0 ? { kind: 'idle', label: `空闲${idle}亩`, targetId: null } : null;
  }
  function ledger(s, label, amount, lines = [{ label, amount }]) {
    window.EconomyEngine.recordLedger(s, { type: 'farm', year: s.demoYear, month: s.economy.calendar.month, absoluteMonth: month(s), label, lines, income: Math.max(0, amount), expense: Math.max(0, -amount), net: amount });
  }
  function buyLand(s, acres, unitWen) {
    const quote = landPurchaseQuote(s, acres);
    if (!quote || unitWen !== quote.firstUnitWen) return { ok: false, message: '购买亩数或报价已变化，请重新确认。' };
    const total = quote.totalWen;
    if (s.moneyWen < total) return { ok: false, message: '现银不足。' };
    for (let i = 0; i < acres; i++) {
      let id; do { id = `field-${month(s)}-${++s.economy.assetSequence}`; } while (s.assets[id]);
      const price = i === 0 ? quote.firstUnitWen : quote.regularUnitWen;
      const asset = window.EconomyEngine.createAsset(window.ECONOMY_CONFIG.assets.field, id, { name: '家田', quantity: 1, acquisitionCost: price, purchasePrice: price, acquiredMonth: month(s), ownership: 'owned', costVerified: true });
      asset.history.push({ month: month(s), label: '购入自有田地', costWen: price });
      s.assets[id] = asset;
    }
    s.moneyWen -= total;
    migrate(s).firstLandDiscountUsed = true;
    window.EconomyEngine.syncMoney(s);
    window.AssetEngine.syncLand(s);
    migrate(s);
    ledger(s, `购入田地${acres}亩`, -total, [{ label: `田地${acres}亩`, amount: -total }]);
    return { ok: true, message: `购入${acres}亩田地，共付${format(total)}；现有自有田地${owned(s)}亩。` };
  }
  function grantAdLand(s, rewardId) {
    const farm = migrate(s);
    if (farm.adLandClaimed || owned(s) + leased(s) > 0 || !rewardId) return { ok: false, message: '基础田已经领取或当前已有可耕田地。' };
    let id; do { id = `starter-field:${++s.economy.assetSequence}`; } while (s.assets[id]);
    const asset = window.EconomyEngine.createAsset(window.ECONOMY_CONFIG.assets.field, id, { name: '基础家田', acquisitionCost: 0, purchasePrice: 0, quantity: 1, ownership: 'owned', sellable: false, acquiredMonth: month(s), costVerified: true });
    asset.history.push({ month: month(s), label: '平台奖励基础田', rewardId });
    s.assets[id] = asset; farm.adLandClaimed = true; farm.adLandRewardId = rewardId;
    window.AssetEngine.syncLand(s); migrate(s);
    return { ok: true, message: '已获得第一亩基础田，田契记入家业。' };
  }
  function rent(s, acres, years) {
    if (!Number.isSafeInteger(acres) || acres < 1 || acres > 8 || ![1, 3].includes(years)) return { ok: false, message: '租赁期限或亩数无效。' };
    const cost = rentQuote(acres, years);
    if (s.moneyWen < cost) return { ok: false, message: '现银不足。' };
    const farm = migrate(s), id = `lease:${month(s)}:${++farm.sequence}`;
    farm.leases.push({ id, acres, startMonth: month(s), endMonth: month(s) + years * 12, prepaidWen: cost, status: 'active', renewalNotified: false, renewedFrom: null });
    s.moneyWen -= cost; window.EconomyEngine.syncMoney(s);
    ledger(s, `预付租田${acres}亩${years}年`, -cost);
    return { ok: true, message: `租田${acres}亩，预付${format(cost)}；租期${years}年。` };
  }
  function renew(s, id, years) {
    const lease = migrate(s).leases.find(l => l.id === id && l.status === 'active' && l.endMonth > month(s));
    if (!lease || ![1, 3].includes(years)) return { ok: false, message: '租约已失效。' };
    const cost = rentQuote(lease.acres, years);
    if (s.moneyWen < cost) return { ok: false, message: '现银不足。' };
    s.moneyWen -= cost; window.EconomyEngine.syncMoney(s);
    lease.endMonth += years * 12; lease.prepaidWen += cost; lease.renewalNotified = false;
    ledger(s, `续租田地${lease.acres}亩${years}年`, -cost);
    return { ok: true, message: `已续租${years}年，预付${format(cost)}。` };
  }
  function stage(batch, elapsed) {
    if (batch.harvested) return 'harvested';
    const progress = (elapsed - batch.plantedMonth) / Math.max(1, batch.matureMonth - batch.plantedMonth);
    return progress >= 1 ? 'mature' : progress >= .65 ? 'growing' : progress >= .3 ? 'seedling' : 'sown';
  }
  function sow(s, cropId, acres) {
    const crop = crops[cropId], farm = migrate(s), elapsed = month(s);
    if (owned(s) + leased(s) <= 0) return { ok: false, message: '尚无田地，请先购买或租赁田地。' };
    if (!crop || s.age < crop.minAge || !Number.isSafeInteger(acres) || acres < 1 || (s.age < 24 && acres !== 1)) return { ok: false, message: '作物或播种亩数不符合当前年龄条件。' };
    if (acres > available(s)) return { ok: false, message: `空闲田地只有${available(s)}亩，请减少播种亩数。` };
    if (s.age < 24 && farm.batches.some(b => !b.harvested)) return { ok: false, message: '目前只能照看一块田，收获后再播下一批。' };
    if ((farm.seeds[cropId] ?? 0) < acres) return { ok: false, message: '种子不足，请先到市集购买。' };
    const active = farm.batches.filter(b => !b.harvested);
    const usedOwned = active.reduce((n, b) => n + (b.landUse?.owned ?? b.acres), 0);
    const ownedUse = Math.min(acres, Math.max(0, owned(s) - usedOwned));
    let remaining = acres - ownedUse;
    const leaseUse = [];
    const eligible = [
      ...activeLeases(s).filter(l => l.endMonth - elapsed >= crop.months).map(l => ({ id: l.id, acres: l.acres })),
      ...Object.values(s.assets ?? {}).filter(a => a.type === 'field' && a.ownership === 'lease').map(a => ({ id: a.instanceId ?? a.id, acres: Math.max(1, a.quantity ?? 1) })),
    ];
    for (const lease of eligible) {
      const used = active.reduce((n, b) => n + (b.landUse?.leases ?? []).filter(entry => entry.id === lease.id).reduce((sum, entry) => sum + entry.acres, 0), 0);
      const taken = Math.min(remaining, Math.max(0, lease.acres - used));
      if (taken) leaseUse.push({ id: lease.id, acres: taken });
      remaining -= taken;
    }
    if (remaining) return { ok: false, message: '租约剩余时间不足以让作物成熟。' };
    farm.seeds[cropId] -= acres;
    const seedCostWen = (farm.seedCostWen?.[cropId] ?? 0) * acres;
    const batch = { id: `crop:${++farm.sequence}`, cropId, acres, landUse: { owned: ownedUse, leases: leaseUse }, plantedMonth: elapsed, plantedYear: s.demoYear, focusYear: s.annualFocus === 'farming' ? s.demoYear : null, matureMonth: elapsed + crop.months, stage: 'sown', seedCostWen, expectedYield: acres * crop.yield, actualYield: null, harvested: false };
    farm.batches.push(batch);
    window.FamilyLife?.noteTendency(s, 'farming');
    return { ok: true, batch, message: `${crop.name}已播种${acres}亩，使用${acres}份种子，约${crop.months}个月后成熟。` };
  }
  function advanceMonth(s) {
    const farm = migrate(s), elapsed = month(s);
    for (const batch of farm.batches) {
      const before = batch.stage;
      batch.stage = stage(batch, elapsed);
      if (before !== 'mature' && batch.stage === 'mature') window.NotificationEngine?.add(s, 'asset', 'farmland', `harvest:${batch.id}`);
    }
    for (const lease of farm.leases) if (lease.status === 'active' && lease.endMonth <= elapsed) {
      lease.status = 'expired'; lease.expiredMonth = elapsed;
      window.NotificationEngine?.clear(s, n => n.type === 'asset' && n.objectId === lease.id);
    }
  }
  function harvestEncounter(s, id, random = Math.random) {
    const batch = migrate(s).batches.find(b => b.id === id);
    if (!batch || batch.harvested || stage(batch, month(s)) !== 'mature') return null;
    if (!batch.harvestSituation) {
      const types = ['ordinary', 'bumper', 'storm', 'birds', 'neighbors', 'quality'];
      batch.harvestSituation = types[Math.floor(random() * types.length)] ?? 'ordinary';
    }
    return batch.harvestSituation;
  }
  function harvest(s, id, random = Math.random, adjustment = 0) {
    const farm = migrate(s), batch = farm.batches.find(b => b.id === id), crop = crops[batch?.cropId];
    if (!batch || batch.harvested || stage(batch, month(s)) !== 'mature') return { ok: false, message: '这批作物尚未成熟或已经收获。' };
    const rumor = (s.economy.rumors ?? []).some(r => r.id === 'late-rain' && r.revealed && r.severity === 'severe') ? .82 : 1;
    const skill = 1 + Math.min(.18, (s.farming ?? 0) / 400) + Math.min(.08, (s.diligence ?? 0) / 800);
    const focusBonus = Number.isInteger(batch.focusYear) && batch.focusYear === batch.plantedYear ? .08 : 0;
    const careBonus = Math.min(.15, batch.careBonus ?? 0);
    const weather = rumor < 1 ? Math.min(1, rumor + (focusBonus ? .05 : 0) + Math.min(.15, batch.disasterMitigation ?? 0)) : rumor;
    const quantity = Math.max(1, Math.round(batch.expectedYield * skill * weather * (1 + focusBonus + careBonus + adjustment) * (.88 + random() * .24)));
    batch.actualYield = quantity; batch.harvested = true; batch.harvestMonth = month(s); batch.stage = 'harvested';
    const stock = farm.harvestInventory[batch.cropId] ?? { quantity: 0, totalCostWen: 0, sources: [] };
    stock.quantity += quantity; stock.totalCostWen += batch.seedCostWen; stock.sources.push({ batchId: id, quantity, month: month(s), costWen: batch.seedCostWen });
    farm.harvestInventory[batch.cropId] = stock;
    s.farming = Math.min(100, (s.farming ?? 0) + 1);
    window.NotificationEngine?.clear(s, n => n.type === 'asset' && n.objectId === 'farmland' && n.notificationId.endsWith(`harvest:${id}`));
    return { ok: true, message: `收获${crop.name}${quantity}份，已收入行囊；务农能力+1。` };
  }
  function settleHarvest(s, id, method = 'normal', random = Math.random) {
    const batch = migrate(s).batches.find(b => b.id === id);
    if (!batch || batch.harvested || stage(batch, month(s)) !== 'mature') return { ok: false, message: '这批作物尚未成熟或已经收获。' };
    const situation = harvestEncounter(s, id, random);
    if (!['normal', 'self', 'hire', 'neighbors'].includes(method)) return { ok: false, message: '收割方式无效。' };
    const cost = method === 'hire' ? 300 : 0;
    if (s.moneyWen < cost) return { ok: false, message: '现银不足，庄稼仍在田里。' };
    const skillSuccess = method === 'self' && random() < Math.min(.9, .35 + ((s.farming ?? 0) + (s.diligence ?? 0)) / 250);
    const sceneAdjustments = { ordinary: 0, bumper: .12, storm: -.16, birds: -.12, neighbors: .03, quality: .1 };
    const mitigation = method === 'hire' && ['storm', 'birds'].includes(situation) ? .13 : 0;
    const adjustment = (sceneAdjustments[situation] ?? 0) + mitigation + (skillSuccess ? .08 : 0) + (method === 'neighbors' ? .04 : 0);
    const result = harvest(s, id, random, adjustment);
    if (!result.ok) return result;
    if (cost) { s.moneyWen -= cost; window.EconomyEngine.syncMoney(s); ledger(s, '雇人抢收', -cost); }
    let neighborRecorded = false;
    if (method === 'neighbors') {
      const relationId = Object.keys(s.relationships ?? {}).find(id => s.socialPeople?.[id]) ?? window.SocialEngine?.ensurePersonForName(s, '田边乡邻');
      if (relationId) { window.SocialEngine?.changeRelation(s, relationId, 1); window.SocialEngine?.addMemory(s, relationId, `harvest-help:${id}`, '曾帮忙收割田里的作物', 1); }
      neighborRecorded = Boolean(relationId);
    }
    const sceneText = { ordinary: '这日天色平稳，收割顺利。', bumper: '田埂上穗实饱满，今年比预计多收了一些。', storm: '暴雨将至，你赶在雨前收下庄稼。', birds: '鸟兽曾啄食田边，余下的收成已经抢回。', neighbors: '邻里路过田头，帮着把收成搬回家。', quality: '这一批作物品相格外好，收割时大家都多看了几眼。' };
    return { ...result, situation, message: `${sceneText[situation]}${result.message}${cost ? ` 雇工支出${format(cost)}。` : ''}${neighborRecorded ? ' 已记下邻里相助的人情。' : ''}` };
  }
  function ensureMarketPrices(s) {
    const market = s.economy?.market;
    if (!market?.active) return null;
    migrate(s);
    const key = String(market.triggeredCount);
    if (s.farm.marketPrices[key]) {
      const saved = s.farm.marketPrices[key];
      if (!saved.regularLandUnitWen) {
        saved.regularLandUnitWen = saved.landUnitWen;
        if (!s.farm.firstLandDiscountUsed) saved.landUnitWen = Math.round(3000 * (s.identityKey === 'freeholder' ? .96 : s.identityKey === 'merchant-branch' ? 1.04 : 1));
      }
      return saved;
    }
    const currentMonth = s.economy.calendar.month;
    const rumor = s.economy.rumors ?? [];
    const dry = rumor.some(r => r.id === 'late-rain' && r.revealed && r.severity !== 'false');
    const epidemic = rumor.some(r => r.id === 'epidemic-whisper' && r.revealed && r.severity !== 'false');
    const road = rumor.some(r => r.id === 'trade-road-break' && r.revealed && r.severity !== 'false');
    const ownedCount = owned(s);
    const region = s.identityKey === 'freeholder' ? .96 : s.identityKey === 'merchant-branch' ? 1.04 : 1;
    const regularLandUnitWen = Math.round(18000 * region * (1 + Math.min(.3, ownedCount * .025)) * (dry ? 1.08 : 1) * (.96 + Math.random() * .08));
    const landUnitWen = s.farm.firstLandDiscountUsed ? regularLandUnitWen : Math.round(3000 * region * (dry ? 1.08 : 1));
    const seeds = {}, produce = {}, seedStock = {};
    for (const [id, crop] of Object.entries(crops)) {
      seeds[id] = Math.max(1, Math.round(crop.seedWen * (.95 + Math.random() * .1)));
      seedStock[id] = s.age >= crop.minAge ? 8 : 0;
      const season = crop.seasons.includes(currentMonth) ? .94 : 1.08;
      const event = (dry && ['wheat', 'rice', 'greens'].includes(id) ? 1.2 : 1) * (epidemic && id === 'herbs' ? 1.24 : 1) * (road ? .9 : 1);
      produce[id] = Math.max(1, Math.min(crop.unitWen * 1.7, Math.round(crop.unitWen * season * event * (1 + Math.min(.12, (s.commerce ?? 0) / 500)) * (.92 + Math.random() * .16))));
    }
    return s.farm.marketPrices[key] = { landUnitWen, regularLandUnitWen, seeds, produce, seedStock, month: month(s), marketVisit: market.triggeredCount };
  }
  function landUnitPrice(s) {
    if (s.economy?.market?.active) { const price = ensureMarketPrices(s); return migrate(s).firstLandDiscountUsed ? (price.regularLandUnitWen ?? price.landUnitWen) : price.landUnitWen; }
    const dry = (s.economy?.rumors ?? []).some(r => r.id === 'late-rain' && r.revealed && r.severity !== 'false');
    const region = s.identityKey === 'freeholder' ? .96 : s.identityKey === 'merchant-branch' ? 1.04 : 1;
    return migrate(s).firstLandDiscountUsed ? Math.round(18000 * region * (1 + Math.min(.3, owned(s) * .025)) * (dry ? 1.08 : 1)) : Math.round(3000 * region * (dry ? 1.08 : 1));
  }
  function landPurchaseQuote(s, acres) {
    if (!Number.isSafeInteger(acres) || acres < 1 || acres > 20 - owned(s)) return null;
    const firstUnitWen = landUnitPrice(s);
    const regularUnitWen = s.economy?.market?.active ? (ensureMarketPrices(s).regularLandUnitWen ?? ensureMarketPrices(s).landUnitWen) : Math.round(18000 * (s.identityKey === 'freeholder' ? .96 : s.identityKey === 'merchant-branch' ? 1.04 : 1) * (1 + Math.min(.3, owned(s) * .025)) * ((s.economy?.rumors ?? []).some(r => r.id === 'late-rain' && r.revealed && r.severity !== 'false') ? 1.08 : 1));
    return { firstUnitWen, regularUnitWen, totalWen: firstUnitWen + (acres - 1) * regularUnitWen };
  }
  const rentQuote = (acres, years) => acres * years * 500;
  function grantSeeds(s, cropId, quantity, totalCostWen = 0, source = '剧情获得') {
    const farm = migrate(s), existing = farm.seeds[cropId] ?? 0;
    if (!crops[cropId] || !Number.isSafeInteger(quantity) || quantity < 1) return false;
    farm.seeds[cropId] = existing + quantity;
    farm.seedCostWen ??= {};
    farm.seedCostWen[cropId] = Math.round(((farm.seedCostWen[cropId] ?? 0) * existing + totalCostWen) / farm.seeds[cropId]);
    farm.seedSources ??= {}; farm.seedSources[cropId] = source;
    return true;
  }
  function buySeeds(s, cropId, quantity) {
    const price = ensureMarketPrices(s), crop = crops[cropId], farm = migrate(s);
    if (!price || !crop || s.age < crop.minAge || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 30) return { ok: false, message: '市集未开放或数量无效。' };
    if (quantity > (price.seedStock?.[cropId] ?? 0)) return { ok: false, message: "这场市集的种子库存不足。" };
    const total = price.seeds[cropId] * quantity;
    if (s.moneyWen < total) return { ok: false, message: '现银不足。' };
    const previous = farm.seeds[cropId] ?? 0;
    const previousCost = (farm.seedCostWen?.[cropId] ?? price.seeds[cropId]) * previous;
    farm.seeds[cropId] = previous + quantity;
    price.seedStock[cropId] -= quantity;
    farm.seedCostWen ??= {};
    farm.seedCostWen[cropId] = Math.round((previousCost + total) / farm.seeds[cropId]);
    s.moneyWen -= total; window.EconomyEngine.syncMoney(s);
    ledger(s, `购买${crop.name}种子${quantity}份`, -total);
    return { ok: true, message: `购入${crop.name}种子${quantity}份，共付${format(total)}。` };
  }
  function marketActivity(s) {
    const price = ensureMarketPrices(s);
    return price ? Object.values(price.seedStock ?? {}).filter(n => n > 0).length + Object.values(migrate(s).harvestInventory).filter(stock => stock.quantity > 0).length : 0;
  }
  function sellCrop(s, cropId, quantity) {
    const price = ensureMarketPrices(s), stock = migrate(s).harvestInventory[cropId], crop = crops[cropId];
    if (!price || !crop || !stock || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > stock.quantity) return { ok: false, message: '市集未开放或收成库存不足。' };
    const unit = price.produce[cropId], total = unit * quantity;
    const cost = Math.round(stock.totalCostWen * quantity / stock.quantity);
    stock.quantity -= quantity; stock.totalCostWen -= cost;
    s.moneyWen += total; window.EconomyEngine.syncMoney(s);
    ledger(s, `市集出售${crop.name}`, total, [{ label: `出售数量 ${quantity}`, amount: 0 }, { label: `成交单价 ${format(unit)}`, amount: 0 }, { label: `总收入`, amount: total }]);
    return { ok: true, message: `出售${crop.name}${quantity}份，单价${format(unit)}，收入${format(total)}。` };
  }
  function renewalEvent(s, leaseId = null) {
    const lease = activeLeases(s).find(l => (!leaseId || l.id === leaseId) && !l.renewalNotified && l.endMonth - month(s) <= 6);
    if (!lease) return null;
    window.NotificationEngine?.add(s, 'asset', lease.id, `renewal:${lease.endMonth}`);
    return { id: `farm-renewal:${lease.id}`, category: '租田', title: '租约将满', description: `租田${lease.acres}亩还剩${lease.endMonth - month(s)}个月，田主来问你是否续租。`, options: [
      { id: 'farm-renew-one', label: `续租一年（${format(rentQuote(lease.acres, 1))}）`, result: '你与田主续写了契书。', effects: {}, specialAction: { type: 'farm-renew', leaseId: lease.id, years: 1 } },
      { id: 'farm-renew-three', label: `续租三年（${format(rentQuote(lease.acres, 3))}）`, result: '你预付了三年租金。', effects: {}, specialAction: { type: 'farm-renew', leaseId: lease.id, years: 3 } },
      { id: 'farm-renew-buy', label: '商量购买自有田地', result: '田主报出当前田价，是否成交仍由你决定。', effects: {}, specialAction: { type: 'farm-buy', acres: 1 } },
      { id: 'farm-renew-leave', label: '租期结束后交还田地', result: '你把交田日期记下，租金不会再次扣除。', effects: {}, specialAction: { type: 'farm-no-renew', leaseId: lease.id } },
    ] };
  }
  function noLandEvent(s, refresh = false) {
    if (s.age < 15 || s.age > 23 || owned(s) + leased(s) > 0 || (migrate(s).noLandPrompted && !refresh)) return null;
    s.farm.noLandPrompted = true;
    const unit = landUnitPrice(s);
    return { id: `farm-no-land:${s.demoYear}`, category: '务农', title: '无田可耕', description: '你想下田试种，眼下却没有可用的田。牙人给出了买田与预付租金的报价。', options: [
      { id: 'farm-buy-one', label: `购买1亩田（${format(unit)}）`, result: '田契写明了亩数与价钱。', effects: {}, specialAction: { type: 'farm-buy', acres: 1 } },
      { id: 'farm-rent-one', label: `租1亩一年（${format(rentQuote(1, 1))}）`, result: '你预付租金，拿到一年的耕种权。', effects: {}, specialAction: { type: 'farm-rent', acres: 1, years: 1 } },
      { id: 'farm-rent-more', label: `租2亩一年（${format(rentQuote(2, 1))}）`, result: '你预付租金，拿到两亩地的耕种权。', effects: {}, specialAction: { type: 'farm-rent', acres: 2, years: 1 } },
      { id: 'farm-help', label: '替人帮耕，领工钱', result: '你帮邻家整田除草，按日领得工钱。', effects: {}, specialAction: { type: 'focus-help-farm' } },
      { id: 'farm-wait', label: '暂时放弃并重选方向', result: '你没有付钱，也没有取得田地，可以重新决定今年的方向。', effects: {}, specialAction: { type: 'focus-reselect' } },
    ] };
  }
  window.FarmEngine = { crops, migrate, owned, leased, activeLeases, planted, available, statusSummary, buyLand, grantAdLand, rent, rentQuote, renew, stage, sow, advanceMonth, harvest, harvestEncounter, settleHarvest, ensureMarketPrices, landUnitPrice, landPurchaseQuote, marketActivity, buySeeds, grantSeeds, sellCrop, renewalEvent, noLandEvent };
})();
