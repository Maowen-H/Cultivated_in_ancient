(function () {
  function change(state, amount, reason, sourceEventId = null) {
    state.reputationHistory ??= [];
    const before = state.reputation ?? 0;
    state.reputation = Math.max(-100, Math.min(100, before + amount));
    const delta = state.reputation - before;
    if (delta) state.reputationHistory.push({ delta, reason, month: state.economy?.calendar?.monthsElapsed ?? 0, sourceEventId });
    return delta ? `名望 ${delta > 0 ? '+' : ''}${delta}，${reason}` : '';
  }
  window.ReputationEngine = { change };
})();
