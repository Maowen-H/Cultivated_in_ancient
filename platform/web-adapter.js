(function () {
  function getStorage() {
    try {
      if (typeof window.localStorage === "undefined") return null;
      const probe = "__platform_storage_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      return window.localStorage;
    } catch {
      return null;
    }
  }

  function parseStoredSave(raw) {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return window.SaveSchema.migrateSave(parsed, { platform: "web", playerId: "guest-local" });
    } catch {
      return null;
    }
  }

  function create(config = {}) {
    const memory = new Map();
    const storage = getStorage();
    const isDevelopment = config.environment === "development";
    let currentUser = { id: "guest-local", displayName: "访客", isGuest: true, platform: "web" };

    function write(key, value) {
      if (storage) storage.setItem(key, value);
      else memory.set(key, value);
    }

    function read(key) {
      return storage ? storage.getItem(key) : memory.get(key) ?? null;
    }

    const auth = {
      async init() { return { available: true, platform: "web", user: currentUser }; },
      async login() { return currentUser; },
      async logout() { currentUser = { id: "guest-local", displayName: "访客", isGuest: true, platform: "web" }; return true; },
      async getCurrentUser() { return currentUser; },
      async isLoggedIn() { return true; },
    };

    const save = {
      async saveLocal(saveData) {
        try {
          const migrated = window.SaveSchema.migrateSave(saveData, { platform: "web", playerId: currentUser.id });
          if (!migrated) return { ok: false, reason: "invalid-save" };
          write(window.SaveSchema.LOCAL_SAVE_KEY, JSON.stringify(migrated));
          return { ok: true, save: migrated, storage: storage ? "localStorage" : "memory" };
        } catch (error) {
          return { ok: false, reason: "storage-error", error };
        }
      },
      async loadLocal() {
        const current = parseStoredSave(read(window.SaveSchema.LOCAL_SAVE_KEY));
        if (current) return current;
        for (const legacyKey of window.SaveSchema.LEGACY_SAVE_KEYS) {
          const migrated = parseStoredSave(read(legacyKey));
          if (!migrated) continue;
          write(window.SaveSchema.LOCAL_SAVE_KEY, JSON.stringify(migrated));
          return migrated;
        }
        return null;
      },
      async uploadCloud() { return { ok: false, available: false, reason: "web-cloud-save-not-connected" }; },
      async downloadCloud() { return null; },
      async listCloudSaves() { return []; },
      async resolveSaveConflict(localSave, cloudSave) {
        if (!localSave) return cloudSave ?? null;
        if (!cloudSave) return localSave;
        const localTime = new Date(localSave.updatedAt ?? 0).getTime();
        const cloudTime = new Date(cloudSave.updatedAt ?? 0).getTime();
        return cloudTime > localTime ? cloudSave : localSave;
      },
    };

    const leaderboard = {
      async submitScore(boardId, score, metadata = {}) {
        const normalized = Number.isFinite(Number(score)) ? Math.round(Number(score)) : 0;
        if (!isDevelopment || !config.web?.enableMockLeaderboard) {
          return { ok: false, connected: false, boardId, score: normalized, metadata, message: "排行榜尚未连接" };
        }
        write(`mock-leaderboard:${boardId}`, JSON.stringify({ score: normalized, metadata, updatedAt: new Date().toISOString() }));
        return { ok: true, connected: false, mock: true, score: normalized };
      },
      async getMyRank(boardId) {
        if (!isDevelopment || !config.web?.enableMockLeaderboard) return { connected: false, rank: null, score: null, message: "排行榜尚未连接" };
        let saved = null;
        try { saved = JSON.parse(read(`mock-leaderboard:${boardId}`)); } catch { saved = null; }
        return { connected: false, mock: true, rank: saved ? 1 : null, score: saved?.score ?? null };
      },
      async getTopScores() { return { connected: false, scores: [], message: "排行榜尚未连接" }; },
      async openLeaderboard() { return { ok: false, connected: false, message: "排行榜尚未连接" }; },
    };

    const ads = {
      async isRewardedAdAvailable() { return Boolean(isDevelopment && config.web?.enableMockRewardedAds); },
      async preloadRewardedAd() {
        const available = await this.isRewardedAdAvailable();
        return { ok: available, available, mock: available };
      },
      async showRewardedAd(rewardType) {
        const available = await this.isRewardedAdAvailable();
        if (!available) return { ok: false, available: false, completed: false, rewardType, reason: "rewarded-ad-unavailable" };
        return {
          ok: true,
          available: true,
          completed: config.web?.mockRewardedAdsComplete === true,
          mock: true,
          rewardType,
          rewardId: `web-dev-${rewardType}-${Date.now()}`,
        };
      },
      async destroyAd() { return { ok: true }; },
    };

    return { platform: "web", auth, save, leaderboard, ads };
  }

  window.PlatformAdapters = window.PlatformAdapters ?? {};
  window.PlatformAdapters.createWebAdapter = create;
})();
