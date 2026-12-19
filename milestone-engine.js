(function () {
  const config = Object.freeze({
    abilityStages: [20, 40, 60, 80],
    moneyWen: window.ECONOMY_CONFIG.development.cashMilestones,
    assetValueWen: window.ECONOMY_CONFIG.development.assetMilestones,
    abilityNames: { intellect: "才学", farming: "务农", commerce: "经商", charm: "魅力", diligence: "勤勉", reputation: "声望" },
    titles: [
      { id: "merchant-repute", name: "小有商名", check: (s) => s.commerce >= 40 && s.reputation >= 20 && hasAsset(s, "shop") },
      { id: "broad-fields", name: "良田成片", check: (s) => s.farming >= 40 && s.land >= 5 },
      { id: "house-of-friends", name: "宾客盈门", check: (s) => s.charm >= 40 && s.reputation >= 25 && Object.keys(s.relationships ?? {}).length >= 3 },
      { id: "peaceful-home", name: "和乐之家", check: (s) => s.childIds?.length && s.spouseId && s.moneyWen >= 10000 },
    ],
  });
  function hasAsset(state, type) {
    return Object.values(state.assets ?? {}).some((asset) => asset.type === type);
  }
  function snapshot(state) {
    const assets = Object.values(state.assets ?? {});
    return {
      moneyWen: state.moneyWen ?? 0, land: state.land ?? 0,
      shop: hasAsset(state, "shop"), workshop: hasAsset(state, "workshop"),
      upgraded: assets.some((asset) => (asset.growthLevel ?? 1) > 1),
      homeLevel: state.residence?.level ?? 1,
      homeType: state.residence?.typeId ?? 'bare',
      assetStages: Object.fromEntries(assets.map(asset=>[asset.id,asset.growthLevel??1])),
      purchasedOperatingAsset: assets.some(asset=>asset.type!=='house'&&asset.history?.some(entry=>entry.costWen>0)),
      ancestralHome: Boolean(state.flags?.["ancestral-home-redeemed"]),
      assetValueWen: assets.reduce((sum, asset) => sum + Math.max(0, asset.acquisitionCost ?? asset.purchasePrice ?? 0) * Math.max(1, asset.quantity ?? 1), 0),
      ...Object.fromEntries(Object.keys(config.abilityNames).map((key) => [key, state[key] ?? 0])),
    };
  }
  function migrate(state) {
    state.milestoneHistory ??= [];
    state.unlockedTitles ??= [];
    state.milestoneBaseline ??= snapshot(state);
    return state;
  }
  function check(state) {
    migrate(state);
    const before = state.milestoneBaseline;
    const after = snapshot(state);
    const notices = [];
    const award = (id, label, title = false) => {
      if (state.milestoneHistory.some((entry) => entry.id === id)) return;
      state.milestoneHistory.push({ id, label, age: state.age, month: state.economy?.calendar?.monthsElapsed ?? 0 });
      if (title) {
        state.unlockedTitles.push(label);
        state.flags ??= {};
        state.flags[`title:${id}`] = true;
      }
      notices.push(`达成：${label}`);
    };
    Object.entries(config.abilityNames).forEach(([key, name]) => {
      config.abilityStages.forEach((threshold) => {
        if (before[key] < threshold && after[key] >= threshold) award(`${key}-${threshold}`, `${name}达到${({ 20: "入门", 40: "熟练", 60: "精通", 80: "名家" })[threshold]}`);
      });
    });
    config.moneyWen.forEach((threshold) => {
      if (before.moneyWen < threshold && after.moneyWen >= threshold) award(`wealth-${threshold}`, `家财达到${window.MoneyUtils.formatWen(threshold)}`);
    });
    if (before.land < 1 && after.land >= 1) award("first-field", "第一亩田");
    if(!before.purchasedOperatingAsset&&after.purchasedOperatingAsset)award("first-purchased-asset","首次购置经营资产");
    if (!before.shop && after.shop) award("first-shop", "第一间店铺");
    if (!before.workshop && after.workshop) award("first-workshop", "第一间作坊");
    if (!before.upgraded && after.upgraded) award("first-upgrade", "第一次家业升级");
    if(before.homeType===after.homeType&&before.homeLevel<after.homeLevel)award('first-home-upgrade','第一次住宅升级完工');
    if(before.homeType!==after.homeType)award('first-home-expansion','第一次住宅扩建完工');
    for(const asset of Object.values(state.assets??{})){
      if(asset.type==='house')continue;
      const oldLevel=before.assetStages?.[asset.id]??1;
      for(let level=oldLevel+1;level<=(asset.growthLevel??1);level++)award(`asset-growth:${asset.id}:${level}`,`${asset.name}经营进入${window.AssetEngine.stage({...asset,growthLevel:level})}`);
      const invested=asset.totalInvestedWen??asset.acquisitionCost??0;
      if(asset.costVerified&&invested>0&&(asset.operatingIncomeWen??0)-(asset.operatingCostWen??0)>=invested)award(`asset-roi:${asset.id}`,`${asset.name}的经营净收益已回本`);
    }
    if (!before.ancestralHome && after.ancestralHome) award("ancestral-home", "赎回祖宅");
    config.assetValueWen.forEach((threshold) => {
      if (before.assetValueWen < threshold && after.assetValueWen >= threshold) award(`asset-value-${threshold}`, `家业资产达到${window.MoneyUtils.formatWen(threshold)}`);
    });
    config.titles.forEach((title) => { if (title.check(state)) award(title.id, title.name, true); });
    state.milestoneBaseline = after;
    return notices;
  }
  window.MilestoneEngine = { config, migrate, check };
})();
