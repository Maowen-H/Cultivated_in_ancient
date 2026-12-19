(function () {
  function create(config = {}) {
    const tapGlobal = window.PlatformDetect.getTapGlobal();
    const missingConfiguration = [
      !config.taptap?.appId && "appId",
      !config.taptap?.leaderboardIds && "leaderboardIds",
      !config.taptap?.rewardedAdUnitId && "rewardedAdUnitId",
    ].filter(Boolean);
    const unavailable = (capability) => ({
      ok: false,
      available: false,
      platform: "taptap",
      capability,
      reason: tapGlobal ? "taptap-adapter-placeholder" : "taptap-runtime-unavailable",
      missingConfiguration,
    });

    return {
      platform: "taptap",
      async init() {
        // TODO: 配置小游戏后台后，在这里接入 TapTap H5/小游戏体系登录初始化。
        // 云存档需要 tap.getCloudSaveManager() 与平台文件系统；当前不调用真实 SDK。
        return unavailable("init");
      },
      auth: {
        async init() { return unavailable("auth.init"); },
        async login() { return unavailable("auth.login"); },
        async logout() { return unavailable("auth.logout"); },
        async getCurrentUser() { return null; },
        async isLoggedIn() { return false; },
      },
      save: {
        async saveLocal() { return unavailable("saveLocal"); },
        async loadLocal() { return null; },
        async uploadCloud() { return unavailable("tap.getCloudSaveManager"); },
        async downloadCloud() { return null; },
        async listCloudSaves() { return []; },
        async resolveSaveConflict(localSave, cloudSave) { return cloudSave?.updatedAt > localSave?.updatedAt ? cloudSave : localSave; },
      },
      leaderboard: {
        async submitScore() { return unavailable("tap.getLeaderboardManager"); },
        async getMyRank() { return { ...unavailable("tap.getLeaderboardManager"), rank: null }; },
        async getTopScores() { return { ...unavailable("tap.getLeaderboardManager"), scores: [] }; },
        async openLeaderboard() { return unavailable("tap.getLeaderboardManager"); },
      },
      ads: {
        async isRewardedAdAvailable() { return false; },
        async preloadRewardedAd() { return unavailable("tap.createRewardedVideoAd"); },
        async showRewardedAd(rewardType) { return { ...unavailable("tap.createRewardedVideoAd"), completed: false, rewardType }; },
        async destroyAd() { return { ok: true }; },
      },
    };
  }

  window.PlatformAdapters = window.PlatformAdapters ?? {};
  window.PlatformAdapters.createTapTapAdapter = create;
})();
