(function () {
  const config = window.PLATFORM_CONFIG ?? { environment: "production", web: {} };
  const allowedRewardTypes = new Set([
    "reroll_initial_stats",
    "refresh_market",
    "emergency_money",
    "retry_event",
    "complete_construction",
    "waive_home_reputation",
  ]);
  const grantedRewardIds = new Set();
  let adapter = null;
  let detectedPlatform = "web";
  let initialized = false;
  let initPromise = null;
  let lastSave = null;
  let saveQueue = Promise.resolve();

  function webAdapter() {
    return window.PlatformAdapters.createWebAdapter(config);
  }

  function adapterFor(platform) {
    if (platform === "taptap") return window.PlatformAdapters.createTapTapAdapter(config);
    if (platform === "wechat") return window.PlatformAdapters.createWechatAdapter(config);
    return webAdapter();
  }

  async function init() {
    if (initialized) return getStatus();
    if (initPromise) return initPromise;
    initPromise = (async () => {
      detectedPlatform = window.PlatformDetect.detect();
      const candidate = adapterFor(detectedPlatform);
      try {
        const result = typeof candidate.init === "function"
          ? await candidate.init()
          : await candidate.auth.init();
        adapter = detectedPlatform !== "web" && result?.available !== true ? webAdapter() : candidate;
      } catch (error) {
        console.warn("平台初始化失败，已降级为 WebAdapter。", error);
        adapter = webAdapter();
      }
      try {
        await adapter.auth.init();
      } catch (error) {
        console.warn("身份服务初始化失败，继续使用访客模式。", error);
        adapter = webAdapter();
        await adapter.auth.init();
      }
      initialized = true;
      return getStatus();
    })();
    return initPromise;
  }

  function getStatus() {
    return {
      initialized,
      detectedPlatform,
      activePlatform: adapter?.platform ?? "web",
      fallback: Boolean(adapter && adapter.platform !== detectedPlatform),
    };
  }

  async function ready() {
    if (!initialized) await init();
    return adapter;
  }

  async function safeCall(group, method, fallback, ...args) {
    try {
      const activeAdapter = await ready();
      const target = activeAdapter?.[group]?.[method];
      if (typeof target !== "function") return fallback;
      return await target.apply(activeAdapter[group], args);
    } catch (error) {
      console.warn(`平台能力调用失败：${group}.${method}`, error);
      return typeof fallback === "function" ? fallback(error) : fallback;
    }
  }

  const AuthService = {
    init,
    login: () => safeCall("auth", "login", { id: "guest-local", displayName: "访客", isGuest: true }),
    logout: () => safeCall("auth", "logout", false),
    getCurrentUser: () => safeCall("auth", "getCurrentUser", { id: "guest-local", displayName: "访客", isGuest: true }),
    isLoggedIn: () => safeCall("auth", "isLoggedIn", false),
  };

  const SaveService = {
    saveLocal: (saveData) => safeCall("save", "saveLocal", { ok: false, reason: "save-unavailable" }, saveData),
    loadLocal: () => safeCall("save", "loadLocal", null),
    uploadCloud: (saveData) => safeCall("save", "uploadCloud", { ok: false, available: false }, saveData),
    downloadCloud: () => safeCall("save", "downloadCloud", null),
    listCloudSaves: () => safeCall("save", "listCloudSaves", []),
    resolveSaveConflict: (localSave, cloudSave) => safeCall("save", "resolveSaveConflict", localSave ?? cloudSave ?? null, localSave, cloudSave),
  };

  const LeaderboardService = {
    submitScore(boardId, score, metadata = {}) {
      const normalizedScore = Number.isFinite(Number(score)) ? Math.max(0, Math.round(Number(score))) : 0;
      return safeCall("leaderboard", "submitScore", { ok: false, connected: false, message: "排行榜尚未连接" }, boardId, normalizedScore, metadata);
    },
    getMyRank: (boardId) => safeCall("leaderboard", "getMyRank", { connected: false, rank: null, score: null, message: "排行榜尚未连接" }, boardId),
    getTopScores: (boardId, limit = 10) => safeCall("leaderboard", "getTopScores", { connected: false, scores: [], message: "排行榜尚未连接" }, boardId, Math.max(1, Math.min(100, Math.round(limit)))),
    openLeaderboard: (boardId) => safeCall("leaderboard", "openLeaderboard", { ok: false, connected: false, message: "排行榜尚未连接" }, boardId),
  };

  const AdService = {
    isRewardedAdAvailable: () => safeCall("ads", "isRewardedAdAvailable", false),
    preloadRewardedAd: () => safeCall("ads", "preloadRewardedAd", { ok: false, available: false }),
    showRewardedAd: (rewardType) => {
      if (!allowedRewardTypes.has(rewardType)) return Promise.resolve({ ok: false, completed: false, reason: "unsupported-reward-type", rewardType });
      return safeCall("ads", "showRewardedAd", { ok: false, available: false, completed: false, rewardType }, rewardType);
    },
    destroyAd: () => safeCall("ads", "destroyAd", { ok: true }),
  };

  async function saveGameState(gameState, reason = "auto") {
    if (!gameState || typeof gameState !== "object") return { ok: false, reason: "missing-game-state" };
    const status = await init();
    const user = await AuthService.getCurrentUser();
    if (!lastSave) lastSave = await SaveService.loadLocal();
    const save = window.SaveSchema.createSave(gameState, {
      platform: status.activePlatform,
      playerId: user?.id ?? "guest-local",
      slotId: "auto",
      createdAt: lastSave?.createdAt,
    });
    save.summary.saveReason = reason;
    save.checksum = window.SaveSchema.checksumFor({ ...save, checksum: "" });
    const result = await SaveService.saveLocal(save);
    if (result?.ok) lastSave = result.save;
    return result;
  }

  function scheduleAutoSave(gameState, reason) {
    saveQueue = saveQueue
      .catch(() => null)
      .then(() => saveGameState(gameState, reason))
      .catch((error) => ({ ok: false, reason: "auto-save-error", error }));
    return saveQueue;
  }

  async function scheduleCloudSync(saveData, reason = "manual") {
    if (!saveData) return { ok: false, available: false, reason: "missing-save-data" };
    const status = await init();
    if (status.activePlatform === "web") {
      return { ok: false, available: false, reason: "web-cloud-save-not-connected", syncReason: reason };
    }
    // 真实平台接入后应在这里增加节流、离线重试与服务端校验；当前不自动模拟上传。
    return SaveService.uploadCloud(saveData);
  }

  async function loadGameState() {
    const save = await SaveService.loadLocal();
    if (!save) return null;
    lastSave = window.SaveSchema.migrateSave(save, { platform: getStatus().activePlatform });
    return lastSave;
  }

  async function showRewardedAd(rewardType, grantReward) {
    const result = await AdService.showRewardedAd(rewardType);
    if (result?.completed !== true || !result.rewardId) return { ...result, rewarded: false };
    if (grantedRewardIds.has(result.rewardId)) return { ...result, rewarded: false, duplicate: true };
    grantedRewardIds.add(result.rewardId);
    try {
      if (typeof grantReward === "function") await grantReward({ rewardType, rewardId: result.rewardId });
    } catch (error) {
      grantedRewardIds.delete(result.rewardId);
      console.warn("激励广告已完整观看，但奖励发放失败。", error);
      return { ...result, rewarded: false, reason: "reward-grant-failed" };
    }
    return { ...result, rewarded: true };
  }

  const PlatformService = {
    init,
    getStatus,
    AuthService,
    SaveService,
    LeaderboardService,
    AdService,
    saveGameState,
    scheduleAutoSave,
    scheduleCloudSync,
    loadGameState,
    showRewardedAd,
    calculateFamilyScore: (gameState) => window.FamilyScore.calculateFamilyScore(gameState),
    calculateFamilyScoreBreakdown: (gameState) => window.FamilyScore.calculateFamilyScoreBreakdown(gameState),
    allowedRewardTypes: Object.freeze([...allowedRewardTypes]),
  };

  window.PlatformService = PlatformService;
  window.AuthService = AuthService;
  window.SaveService = SaveService;
  window.LeaderboardService = LeaderboardService;
  window.AdService = AdService;
})();
