(function () {
  const enabled = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || new URLSearchParams(location.search).has('debug');
  const key = 'game-runtime-diagnostics-v1';
  let recent = [];
  if (enabled) {
    try { recent = JSON.parse(sessionStorage.getItem(key) || '[]').slice(-20); } catch { recent = []; }
  }
  function record(action, state, details = {}) {
    if (!enabled) return;
    const previous = recent.at(-1) ?? {};
    recent.push({ at: new Date().toISOString(), action, age: state?.age ?? previous.age ?? null, month: state?.economy?.calendar?.monthsElapsed ?? previous.month ?? null,
      stage: state?.eventSchedule?.stageState ?? previous.stage ?? null, eventId: state?.activeEvent?.id ?? previous.eventId ?? null,
      queueLength: state?.eventSchedule?.stageQueue?.length ?? previous.queueLength ?? null, page: document.querySelector('[data-tool-panel][aria-current="page"]')?.dataset?.toolPanel ?? previous.page ?? null, ...details });
    recent = recent.slice(-20);
    try { sessionStorage.setItem(key, JSON.stringify(recent)); } catch { /* diagnostics must not block play */ }
  }
  window.GameDiagnostics = { record, entries: () => recent.slice(), enabled };
  window.addEventListener('error', event => record('error', null, { error: event.error?.stack ?? event.message }));
  window.addEventListener('unhandledrejection', event => record('unhandledrejection', null, { error: event.reason?.stack ?? String(event.reason) }));
})();
