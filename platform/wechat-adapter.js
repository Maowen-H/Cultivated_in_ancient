(function () {
  function create(config = {}) {
    const wxGlobal = window.PlatformDetect.getWechatGlobal();
    const missingConfiguration = [
      !config.wechat?.appId && "appId",
      !config.wechat?.cloudEnvId && "cloudEnvId",
      !config.wechat?.rewardedAdUnitId && "rewardedAdUnitId",
      !config.wechat?.leaderboardOpenDataContext && "leaderboardOpenDataContext",
    ].filter(Boolean);
    const unavailable = (capability) => ({
      ok: false,
      available: false,
      platform: "wechat",
      capability,
      reason: wxGlobal ? "wechat-adapter-placeholder" : "wechat-runtime-unavailable",
      missingConfiguration,
    });

    return {
      platform: "wechat",
      async init() {
        // TODO: 有 AppID 与云环境后才调用 wx.login()/wx.cloud.init()。
        // AppSecret 永远只应保存在服务端或云函数环境，不能进入本文件。
        return unavailable("init");
      },
      auth: {
        async init() { return unavailable("auth.init"); },
        async login() { return unavailable("wx.login"); },
        async logout() { return unavailable("auth.logout"); },
        async getCurrentUser() { return null; },
        async isLoggedIn() { return false; },
      },
      save: {
        async saveLocal() { return unavailable("saveLocal"); },
        async loadLocal() { return null; },
        async uploadCloud() { return unavailable("wx.cloud.callFunction"); },
        async downloadCloud() { return null; },
        async listCloudSaves() { return []; },
        async resolveSaveConflict(localSave, cloudSave) { return cloudSave?.updatedAt > localSave?.updatedAt ? cloudSave : localSave; },
      },
      leaderboard: {
        async submitScore() { return unavailable("wechat-server-verified-score"); },
        async getMyRank() { return { ...unavailable("wechat-open-data-context"), rank: null }; },
        async getTopScores() { return { ...unavailable("wechat-open-data-context"), scores: [] }; },
        async openLeaderboard() { return unavailable("wechat-open-data-context"); },
      },
      ads: {
        async isRewardedAdAvailable() { return false; },
        async preloadRewardedAd() { return unavailable("wx.createRewardedVideoAd"); },
        async showRewardedAd(rewardType) { return { ...unavailable("wx.createRewardedVideoAd"), completed: false, rewardType }; },
        async destroyAd() { return { ok: true }; },
      },
    };
  }

  window.PlatformAdapters = window.PlatformAdapters ?? {};
  window.PlatformAdapters.createWechatAdapter = create;
})();
