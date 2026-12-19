(function () {
  const FAMILY_SCORE_CONFIG = Object.freeze({
    version: 1,
    weights: Object.freeze({
      assets: 1,
      money: 1,
      reputation: 120,
      abilities: 18,
      longGoal: 2500,
      achievements: 180,
      specialEvents: 220,
    }),
    assetFallbacksWen: Object.freeze({
      field: 18000,
      house: 12000,
      rental: 30000,
      shop: 45000,
      workshop: 38000,
      warehouse: 24000,
    }),
  });

  function finiteInteger(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return 0;
    const rounded = Math.round(number);
    return Object.is(rounded, -0) ? 0 : rounded;
  }

  function assetValueWen(state) {
    const assets = Object.values(state?.assets ?? {});
    return assets.reduce((total, asset) => {
      const baseValue = finiteInteger(asset.acquisitionCost)
        || finiteInteger(asset.purchasePrice)
        || FAMILY_SCORE_CONFIG.assetFallbacksWen[asset.type]
        || FAMILY_SCORE_CONFIG.assetFallbacksWen[asset.templateId]
        || 0;
      const quantity = Math.max(1, finiteInteger(asset.quantity ?? 1));
      const level = Math.max(1, finiteInteger(asset.level ?? 1));
      return total + baseValue * quantity + Math.max(0, level - 1) * Math.round(baseValue * 0.25);
    }, 0);
  }

  function calculateFamilyScoreBreakdown(gameState = {}) {
    const weights = FAMILY_SCORE_CONFIG.weights;
    const abilities = ["intellect", "farming", "commerce", "charm", "diligence"]
      .reduce((sum, stat) => sum + Math.max(0, finiteInteger(gameState[stat])), 0);
    const components = {
      assets: Math.round(assetValueWen(gameState) / 1000) * weights.assets,
      money: Math.round(Math.max(0, finiteInteger(gameState.moneyWen)) / 1000) * weights.money,
      reputation: Math.max(0, finiteInteger(gameState.reputation)) * weights.reputation,
      abilities: abilities * weights.abilities,
      longGoal: [gameState.stageGoal, gameState.secondStageGoal].filter((goal) => goal?.completed).length * weights.longGoal,
      achievements: (gameState.experiences?.length ?? 0) * weights.achievements,
      specialEvents: Object.values(gameState.occurredEvents ?? {}).filter(Boolean).length * weights.specialEvents,
    };
    Object.keys(components).forEach((key) => { components[key] = Math.max(0, finiteInteger(components[key])); });
    const total = finiteInteger(Object.values(components).reduce((sum, value) => sum + value, 0));
    return { total: Math.max(0, total), components, version: FAMILY_SCORE_CONFIG.version };
  }

  function calculateFamilyScore(gameState) {
    return calculateFamilyScoreBreakdown(gameState).total;
  }

  window.FAMILY_SCORE_CONFIG = FAMILY_SCORE_CONFIG;
  window.FamilyScore = { calculateFamilyScore, calculateFamilyScoreBreakdown };
  window.calculateFamilyScore = calculateFamilyScore;
})();
