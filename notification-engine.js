(function () {
  const types = new Set(['market', 'child', 'relation', 'asset', 'project', 'life']);
  const month = state => state.economy?.calendar?.monthsElapsed ?? 0;
  const eligibleUpgrade = state => { const quote = state.assets?.home ? window.AssetEngine?.homeQuote(state) : null; return quote && state.moneyWen >= quote.cost && (state.reputation ?? 0) >= (quote.requiredReputation ?? 0) ? quote.quoteKey : null; };
  function migrate(state) {
    state.notifications = Array.isArray(state.notifications) ? state.notifications : [];
    state.notificationSnapshot ??= {
      assets: Object.keys(state.assets ?? {}), projects: Object.keys(state.longProjects ?? {}),
      investments: Object.fromEntries((state.economy?.pendingInvestments ?? []).map(item => [item.id, Boolean(item.resolved)])),
      homeUpgradeKey: null,
      construction: Object.fromEntries(Object.entries(state.constructionProjects ?? {}).map(([id, p]) => [id, Boolean(p.settled)])),
      relations: Object.fromEntries(Object.entries(state.relationships ?? {}).map(([id, r]) => [id, `${r.relationStage}:${window.FamilyLife?.relationshipValueToHearts(r.value ?? 0) ?? 0}:${r.romanceStatus ?? ''}`])),
    };
    return state.notifications;
  }
  function add(state, type, objectId, key) {
    migrate(state);
    if (!types.has(type)) return null;
    const notificationId = `${type}:${objectId}:${key}`;
    let entry = state.notifications.find(n => n.notificationId === notificationId);
    if (!entry) {
      entry = { notificationId, type, objectId, createdMonth: month(state), createdAt: new Date().toISOString(), viewed: false, completed: false, clearedMonth: null, clearedAt: null };
      state.notifications.push(entry);
    }
    return entry;
  }
  function clear(state, predicate) {
    migrate(state);
    for (const entry of state.notifications) if (!entry.completed && predicate(entry)) {
      entry.viewed = true; entry.completed = true; entry.clearedMonth = month(state); entry.clearedAt = new Date().toISOString();
    }
  }
  const active = (state, type, objectId) => (state.notifications ?? []).filter(n => !n.completed && (!type || n.type === type) && (!objectId || n.objectId === objectId));
  function sync(state) {
    migrate(state);
    const snapshot = state.notificationSnapshot;
    snapshot.construction ??= {};
    snapshot.investments ??= {};
    snapshot.projects ??= [];
    snapshot.assets ??= [];
    snapshot.relations ??= {};
    const market = state.economy?.market;
    if (market?.active && market.lastOpenedYear === Math.floor(month(state) / 12) && (window.EconomyEngine.availableMarketOffers(state, window.ECONOMY_CONFIG).length || window.FarmEngine?.marketActivity(state))) add(state, 'market', 'market', String(market.triggeredCount));
    else clear(state, n => n.type === 'market');
    const year = Math.floor(month(state) / 12);
    for (const child of Object.values(state.householdMembers ?? {}).filter(m => m.role === 'child')) {
      const used = (child.interactions ?? []).filter(i => i.year === year).length;
      if ((child.age ?? 0) < 18 && used < 2) add(state, 'child', child.id, String(year));
      else clear(state, n => n.type === 'child' && n.objectId === child.id);
    }
    clear(state, n => n.type === 'child' && !String(n.notificationId).endsWith(`:${year}`));
    for (const batch of state.farm?.batches ?? []) if (!batch.harvested && window.FarmEngine?.stage(batch, month(state)) === "mature") add(state, "asset", "farmland", `harvest:${batch.id}`);
    for (const id of Object.keys(state.assets ?? {})) if (!snapshot.assets.includes(id)) add(state, 'asset', id, `acquired:${month(state)}`);
    snapshot.assets = Object.keys(state.assets ?? {});
    const upgradeKey = eligibleUpgrade(state);
    if (upgradeKey && upgradeKey !== snapshot.homeUpgradeKey) add(state, 'asset', 'home', `upgrade:${upgradeKey}`);
    snapshot.homeUpgradeKey = upgradeKey;
    for (const [id, project] of Object.entries(state.constructionProjects ?? {})) {
      if (project.settled && snapshot.construction[id] === false) add(state, 'asset', project.assetId ?? 'home', `construction:${id}`);
      snapshot.construction[id] = Boolean(project.settled);
    }
    for (const [id, project] of Object.entries(state.longProjects ?? {})) {
      if (!snapshot.projects.includes(id)) add(state, 'project', id, `started:${month(state)}`);
      const last = project.history?.at(-1);
      if (last?.id && project.pendingDecision) add(state, 'project', id, last.id);
    }
    snapshot.projects = Object.keys(state.longProjects ?? {});
    for (const item of state.economy?.pendingInvestments ?? []) {
      if (!(item.id in snapshot.investments)) add(state, 'project', item.id, `started:${item.startedMonth}`);
      if (item.resolved && snapshot.investments[item.id] === false) add(state, 'project', item.id, `settled:${item.settledMonth}`);
      snapshot.investments[item.id] = Boolean(item.resolved);
    }
    for (const [id, r] of Object.entries(state.relationships ?? {})) {
      const signature = `${r.relationStage}:${window.FamilyLife?.relationshipValueToHearts(r.value ?? 0) ?? 0}:${r.romanceStatus ?? ''}`;
      if (snapshot.relations[id] !== undefined && snapshot.relations[id] !== signature) add(state, 'relation', id, signature + ':' + month(state));
      if (snapshot.relations[id] === undefined && state.socialState?.knownIds?.includes(id)) add(state, 'relation', id, `met:${month(state)}`);
      snapshot.relations[id] = signature;
    }
    const pending = (state.activeEventResolved === false && state.activeEvent?.options?.length) || state.eventSchedule?.stageQueue?.length || state.careerTrial || state.socialState?.pendingMatchmakerInquiry?.some(entry => !entry.delivered) || Object.values(state.relationships ?? {}).some(relation => relation.romanceStatus === "considering");
    const queuedId = state.eventSchedule?.stageQueue?.[0]?.id;
    clear(state, n => n.type === 'life' && n.objectId === 'queue' && (!queuedId || !n.notificationId.endsWith(`:${queuedId}:${month(state)}`)));
    if (pending && queuedId) add(state, 'life', 'queue', `pending:${queuedId}:${month(state)}`);
    return state.notifications;
  }
  window.NotificationEngine = { types, migrate, add, clear, active, sync };
})();
