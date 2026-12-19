(function () {
  function finiteNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }

  function currencyConfig() {
    return window.ECONOMY_CONFIG?.currency ?? { wenPerLiang: 1000, liangPrecision: 2 };
  }

  function normalizeWen(value) {
    const normalized = Math.round(finiteNumber(value));
    return Object.is(normalized, -0) ? 0 : normalized;
  }

  function clampWen(value) {
    return Math.max(0, normalizeWen(value));
  }

  function normalizeLiang(value, precision = currencyConfig().liangPrecision ?? 2) {
    const multiplier = 10 ** precision;
    const number = finiteNumber(value);
    const normalized = Math.sign(number) * Math.round((Math.abs(number) + Number.EPSILON) * multiplier) / multiplier;
    return Object.is(normalized, -0) ? 0 : normalized;
  }

  function liangToWen(value) {
    return normalizeWen(finiteNumber(value) * (currencyConfig().wenPerLiang ?? 1000));
  }

  function wenToLiang(value) {
    return normalizeLiang(normalizeWen(value) / (currencyConfig().wenPerLiang ?? 1000));
  }

  function formatLiang(value, { signed = false, maxDecimals = currencyConfig().liangPrecision ?? 2 } = {}) {
    const normalized = normalizeLiang(value, maxDecimals);
    const absolute = Math.abs(normalized);
    const text = Number.isInteger(absolute)
      ? String(absolute)
      : absolute.toFixed(maxDecimals).replace(/\.?0+$/, "");
    if (normalized < 0) return `-${text}`;
    if (signed && normalized > 0) return `+${text}`;
    return text;
  }

  function formatWen(value, { signed = false, unit = true } = {}) {
    const normalized = normalizeWen(value);
    const absolute = Math.abs(normalized).toLocaleString("zh-CN");
    const sign = normalized < 0 ? "-" : signed && normalized > 0 ? "+" : "";
    return `${sign}${absolute}${unit ? " 文" : ""}`;
  }

  window.MoneyUtils = {
    normalizeWen,
    clampWen,
    normalizeLiang,
    liangToWen,
    wenToLiang,
    formatLiang,
    formatSignedLiang: (value) => formatLiang(value, { signed: true, maxDecimals: 1 }),
    formatWen,
  };
})();
