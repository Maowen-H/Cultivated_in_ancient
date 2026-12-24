(function () {
  const SAVE_VERSION = 11;
  function migrateSaveV2ToV3(save, options = {}) {
    const state = save.gameState ?? save;
    return { ...save, saveVersion: 3, gameState: state,
      platform: options.platform ?? save.platform,
      playerId: options.playerId ?? save.playerId,
      slotId: options.slotId ?? save.slotId };
  }
  function migrateSaveV3ToV4(save, options = {}) {
    return createSave(save.gameState ?? save, {
      platform: options.platform ?? save.platform,
      playerId: options.playerId ?? save.playerId,
      slotId: options.slotId ?? save.slotId,
      createdAt: save.createdAt,
      updatedAt: save.updatedAt ?? save.summary?.lastSavedAt,
    });
  }
  function migrateSaveV4ToV5(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  function migrateSaveV5ToV6(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  function migrateSaveV6ToV7(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  function migrateSaveV7ToV8(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  function migrateSaveV8ToV9(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  function migrateSaveV9ToV10(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  function migrateSaveV10ToV11(save, options={}) {
    return createSave(save.gameState??save,{...options,platform:options.platform??save.platform,playerId:options.playerId??save.playerId,slotId:options.slotId??save.slotId,createdAt:save.createdAt,updatedAt:save.updatedAt});
  }
  const LOCAL_SAVE_KEY = "cultivated_in_ancient:auto_save";
  const LEGACY_SAVE_KEYS = Object.freeze([
    "cultivated_in_ancient_save",
    "ancient_life_save",
    "ancient-household-save",
    "gameSave",
  ]);

  function safeString(value, fallback) {
    return typeof value === "string" && value.trim() ? value : fallback;
  }

  function isoDate(value, fallback = new Date().toISOString()) {
    const date = value ? new Date(value) : null;
    return date && Number.isFinite(date.getTime()) ? date.toISOString() : fallback;
  }

  function checksumFor(value) {
    const text = JSON.stringify(value);
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return `fnv1a-${(hash >>> 0).toString(16).padStart(8, "0")}`;
  }

  function migrateGameState(gameState) {
    if (!gameState || typeof gameState !== "object") return {};
    return window.GameEngine?.migrateState ? window.GameEngine.migrateState(gameState) : gameState;
  }

  function createSummary(gameState, updatedAt) {
    const score = window.FamilyScore?.calculateFamilyScore(gameState) ?? 0;
    return {
      name: safeString(gameState?.name, "未命名人物"),
      age: Number.isFinite(Number(gameState?.age)) ? Number(gameState.age) : 0,
      longGoal: safeString(gameState?.secondStageGoal?.id ?? gameState?.stageGoal?.id, "尚未立志"),
      familyScore: Number.isFinite(score) ? Math.round(score) : 0,
      moneyWen: window.MoneyUtils?.normalizeWen(gameState?.moneyWen ?? 0) ?? 0,
      lastSavedAt: updatedAt,
    };
  }

  function createSave(gameState, options = {}) {
    const state = window.FamilyLife.migrate(migrateGameState(gameState));
    window.AssetEngine.migrate(state);
    window.FarmEngine?.migrate(state);
    window.LongProjectEngine?.migrate(state);
    if(window.AssetEngine.checkConstruction(state)){
      const notices=window.MilestoneEngine?.check(state)??[];
      state.economy?.notices?.push(...notices);
    }
    window.FamilyLife.captureChildNodes(state);
    window.PersonalityEngine?.migrate(state);
    state.economy.pendingInvestments??=[];
    for(const investment of state.economy.pendingInvestments)investment.history??=[];
    state.saveVersion=SAVE_VERSION;
    const now = new Date().toISOString();
    const createdAt = isoDate(options.createdAt, now);
    const updatedAt = isoDate(options.updatedAt, now);
    const save = {
      saveVersion: SAVE_VERSION,
      platform: safeString(options.platform, "web"),
      playerId: safeString(options.playerId, "guest-local"),
      slotId: safeString(options.slotId, "auto"),
      createdAt,
      updatedAt,
      currentAge: Number.isFinite(Number(state.age)) ? Number(state.age) : 0,
      currentYear: Number.isFinite(Number(state.demoYear)) ? Number(state.demoYear) : 0,
      currentPhase: safeString(state.eventSchedule?.stageState ?? state.yearPhase, "unknown"),
      gameState: state,
      summary: createSummary(state, updatedAt),
      checksum: "",
    };
    save.checksum = checksumFor({ ...save, checksum: "" });
    return save;
  }

  function migrateSave(oldSave, options = {}) {
    if (!oldSave || typeof oldSave !== "object") return null;
    const rawState = oldSave.gameState && typeof oldSave.gameState === "object" ? oldSave.gameState : oldSave;
    const migrated = Number(oldSave.saveVersion) === 10 ? migrateSaveV10ToV11(oldSave,options) : Number(oldSave.saveVersion) === 9 ? migrateSaveV9ToV10(oldSave,options) : Number(oldSave.saveVersion) === 8 ? migrateSaveV8ToV9(oldSave,options) : Number(oldSave.saveVersion) === 7 ? migrateSaveV7ToV8(oldSave,options) : Number(oldSave.saveVersion) === 6 ? migrateSaveV6ToV7(oldSave,options) : Number(oldSave.saveVersion) === 5 ? migrateSaveV5ToV6(oldSave,options) : Number(oldSave.saveVersion) === 4 ? migrateSaveV4ToV5(oldSave,options) : Number(oldSave.saveVersion) === 2
      ? migrateSaveV3ToV4(migrateSaveV2ToV3(oldSave, options), options)
      : Number(oldSave.saveVersion) === 3
        ? migrateSaveV3ToV4(oldSave, options)
      : createSave(rawState, {
      platform: options.platform ?? oldSave.platform,
      playerId: options.playerId ?? oldSave.playerId,
      slotId: options.slotId ?? oldSave.slotId,
      createdAt: oldSave.createdAt,
      updatedAt: oldSave.updatedAt ?? oldSave.summary?.lastSavedAt,
      });
    if (oldSave.summary?.saveReason) migrated.summary.saveReason = oldSave.summary.saveReason;
    migrated.checksum = checksumFor({ ...migrated, checksum: "" });
    return migrated;
  }

  function verifySave(save) {
    if (!save || typeof save !== "object" || !save.gameState) return false;
    const expected = checksumFor({ ...save, checksum: "" });
    return save.checksum === expected;
  }

  window.SaveSchema = {
    SAVE_VERSION,
    LOCAL_SAVE_KEY,
    LEGACY_SAVE_KEYS,
    checksumFor,
    createSave,
    createSummary,
    migrateSave, migrateSaveV2ToV3, migrateSaveV3ToV4, migrateSaveV4ToV5, migrateSaveV5ToV6, migrateSaveV6ToV7, migrateSaveV7ToV8, migrateSaveV8ToV9, migrateSaveV9ToV10, migrateSaveV10ToV11,
    verifySave,
  };
  window.migrateSave = migrateSave;
})();
