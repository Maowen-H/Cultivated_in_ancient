(function () {
  function globalObject() {
    if (typeof globalThis !== "undefined") return globalThis;
    if (typeof window !== "undefined") return window;
    return {};
  }

  function getWechatGlobal() {
    const root = globalObject();
    const candidate = root && typeof root.wx === "object" ? root.wx : null;
    return candidate && typeof candidate.login === "function" ? candidate : null;
  }

  function getTapGlobal() {
    const root = globalObject();
    const candidate = root && typeof root.tap === "object" ? root.tap : null;
    const hasMiniGameCapability = candidate && [
      "getCloudSaveManager",
      "getLeaderboardManager",
      "createRewardedVideoAd",
      "login",
    ].some((method) => typeof candidate[method] === "function");
    return hasMiniGameCapability ? candidate : null;
  }

  function detect() {
    if (getWechatGlobal()) return "wechat";
    if (getTapGlobal()) return "taptap";
    return "web";
  }

  window.PlatformDetect = { detect, getWechatGlobal, getTapGlobal };
})();
