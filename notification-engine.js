(function () {
  const types = new Set(['market', 'child', 'relation', 'asset', 'project', 'life']);
  const month = state => state.economy?.calendar?.monthsElapsed ?? 0;
  const eligibleUpgrade = state => { const quote = state.assets?.home ? window.AssetEngine?.homeQuote(state) : null; return quote && state.moneyWen >= quote.cost && (state.reputation ?? 0) >= (quote.requiredReputation ?? 0) ? quote.quoteKey : null; };
  const knownRelation = (state, id) => id && id !== 'protagonist' && Boolean(state.relationships?.[id])
    && Boolean(state.socialPeople?.[id] || window.CHARACTER_DATA?.[id])
    && (state.socialState?.knownIds ?? []).includes(id)
    && state.relationships[id].relationStage !== '陌生';
  const relationSignature = relation => `${relation.relationStage}:${window.FamilyLife?.relationshipValueToHearts(relation.value ?? 0) ?? 0}:${relation.romanceStatus ?? 'unspoken'}`;
  const eligibleChild = (state, id) => {
    const child = state.householdMembers?.[id];
    const parents = state.familyGraph?.[id]?.parentIds ?? child?.parentIds ?? [];
    return child?.role === 'child' && (state.childIds ?? []).includes(id) && parents.includes(state.activeProtagonistId ?? 'protagonist')
      && (child.age ?? 18) < 18 && (child.interactions ?? []).filter(item => item.year === Math.floor(month(state) / 12)).length < 2;
  };
  function reachable(state, entry) {
    if (entry.type === 'relation') return knownRelation(state, entry.objectId);
    if (entry.type === 'child') return eligibleChild(state, entry.objectId) && entry.notificationId.endsWith(`:${Math.floor(month(state) / 12)}`);
    if (entry.type === 'market') return Boolean(state.economy?.market?.active);
    if (entry.type === 'asset') return entry.objectId === 'farmland' ? (state.farm?.batches ?? []).some(batch => !batch.harvested && window.FarmEngine?.stage(batch, month(state)) === 'mature')
      : Boolean(state.assets?.[entry.objectId] || state.farm?.leases?.some(lease => lease.id === entry.objectId && lease.status === 'active'));
    if (entry.type === 'project') return Boolean(state.longProjects?.[entry.objectId] || state.economy?.pendingInvestments?.some(item => item.id === entry.objectId));
    if (entry.type === 'life') {
      if (entry.objectId === 'queue') return Boolean(state.eventSchedule?.stageQueue?.some(event => entry.notificationId.includes(`pending:${event.id}:`)));
      if (entry.objectId === 'career-referral') return Boolean(state.careerReferral);
      if (entry.objectId === 'career-trial') return Boolean(state.careerTrial);
      if (state.activeEvent?.id === entry.objectId && !state.activeEventResolved) return true;
      if (state.eventSchedule?.stageQueue?.some(event => event.id === entry.objectId)) return true;
      const relation = state.relationships?.[entry.objectId];
      return Boolean(relation?.romanceStatus === 'considering' || relation?.proposalReplyDueMonth || state.socialState?.pendingMatchmakerInquiry?.some(item => item.personId === entry.objectId && !item.delivered));
    }
    return false;
  }
  const finish = (entry, state) => { entry.viewed = true; entry.completed = true; entry.clearedMonth ??= month(state); entry.clearedAt ??= new Date().toISOString(); };
  function migrate(state) {
    state.notifications = Array.isArray(state.notifications) ? state.notifications : [];
    const unique = new Map();
    for (const entry of state.notifications) {
      if (!entry || !types.has(entry.type) || !entry.objectId || !entry.notificationId) continue;
      const prior = unique.get(entry.notificationId);
      if (!prior || (!prior.completed && entry.completed)) unique.set(entry.notificationId, entry);
    }
    state.notifications = [...unique.values()];
    for (const entry of state.notifications) if (!entry.completed && !reachable(state, entry)) finish(entry, state);
    state.notificationSnapshot ??= {
      assets: Object.keys(state.assets ?? {}), projects: Object.keys(state.longProjects ?? {}),
      investments: Object.fromEntries((state.economy?.pendingInvestments ?? []).map(item => [item.id, Boolean(item.resolved)])),
      homeUpgradeKey: null,
      construction: Object.fromEntries(Object.entries(state.constructionProjects ?? {}).map(([id, p]) => [id, Boolean(p.settled)])),
      relations: Object.fromEntries(Object.entries(state.relationships ?? {}).filter(([id]) => knownRelation(state, id)).map(([id, r]) => [id, relationSignature(r)])),
      knownRelations: (state.socialState?.knownIds ?? []).filter(id => knownRelation(state, id)),
      relationRevisions: {},
    };
    state.notificationSnapshot.knownRelations ??= (state.socialState?.knownIds ?? []).filter(id => knownRelation(state, id));
    state.notificationSnapshot.relationRevisions ??= {};
    for (const [id, relation] of Object.entries(state.relationships ?? {})) {
      const prior = state.notificationSnapshot.relations?.[id];
      const signature = relationSignature(relation);
      if (prior === signature.replace(/:unspoken$/, ':')) state.notificationSnapshot.relations[id] = signature;
    }
    return state.notifications;
  }
  function add(state, type, objectId, key) {
    migrate(state);
    if (!types.has(type)) return null;
    const notificationId = `${type}:${objectId}:${key}`;
    if ((type === 'relation' && !knownRelation(state, objectId)) || (type === 'child' && !eligibleChild(state, objectId))) return null;
    let entry = state.notifications.find(n => n.notificationId === notificationId);
    if (!entry) {
      entry = { notificationId, type, objectId, createdMonth: month(state), createdAt: new Date().toISOString(), viewed: false, completed: false, clearedMonth: null, clearedAt: null };
      state.notifications.push(entry);
    }
    return entry;
  }
  function markRelationMet(state, id) {
    migrate(state);
    if (!knownRelation(state, id)) return null;
    const snapshot = state.notificationSnapshot;
    snapshot.relationRevisions ??= {};
    const revision = snapshot.relationRevisions[id] = (snapshot.relationRevisions[id] ?? 0) + 1;
    snapshot.knownRelations ??= [];
    if (!snapshot.knownRelations.includes(id)) snapshot.knownRelations.push(id);
    snapshot.relations ??= {};
    snapshot.relations[id] = relationSignature(state.relationships[id]);
    return add(state, 'relation', id, `met:${month(state)}:${revision}`);
  }
  function clear(state, predicate) {
    migrate(state);
    for (const entry of state.notifications) if (!entry.completed && predicate(entry)) finish(entry, state);
  }
  const active = (state, type, objectId) => { migrate(state); return state.notifications.filter(n => !n.completed && reachable(state, n) && (!type || n.type === type) && (!objectId || n.objectId === objectId)); };
  function sync(state) {
    migrate(state);
    const snapshot = state.notificationSnapshot;
    snapshot.construction ??= {};
    snapshot.investments ??= {};
    snapshot.projects ??= [];
    snapshot.assets ??= [];
    snapshot.relations ??= {};
    snapshot.knownRelations ??= [];
    snapshot.relationRevisions ??= {};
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
      if (!knownRelation(state, id)) continue;
      const signature = relationSignature(r);
      if (!snapshot.knownRelations.includes(id)) markRelationMet(state, id);
      else if (snapshot.relations[id] !== undefined && snapshot.relations[id] !== signature) {
        const revision = snapshot.relationRevisions[id] = (snapshot.relationRevisions[id] ?? 0) + 1;
        add(state, 'relation', id, signature + ':' + month(state) + ':' + revision);
      }
      snapshot.relations[id] = signature;
    }
    snapshot.knownRelations = (state.socialState?.knownIds ?? []).filter(id => knownRelation(state, id));
    const pending = (state.activeEventResolved === false && state.activeEvent?.options?.length) || state.eventSchedule?.stageQueue?.length || state.careerTrial || state.socialState?.pendingMatchmakerInquiry?.some(entry => !entry.delivered) || Object.values(state.relationships ?? {}).some(relation => relation.romanceStatus === "considering");
    const queuedId = state.eventSchedule?.stageQueue?.[0]?.id;
    clear(state, n => n.type === 'life' && n.objectId === 'queue' && (!queuedId || !n.notificationId.endsWith(`:${queuedId}:${month(state)}`)));
    if (pending && queuedId) add(state, 'life', 'queue', `pending:${queuedId}:${month(state)}`);
    return state.notifications;
  }
  window.NotificationEngine = { types, migrate, add, markRelationMet, clear, active, sync };
})();
