(function () {
  const unboundedStats = new Set(["money", "land", "grain", "connections"]);

  function randomWeighted(items, getWeight = (item) => item.weight ?? 1) {
    const total = items.reduce((sum, item) => sum + getWeight(item), 0);
    let roll = Math.random() * total;

    for (const item of items) {
      roll -= getWeight(item);
      if (roll < 0) return item;
    }

    return items.at(-1);
  }

  function createRelationships(characterData) {
    return Object.fromEntries(
      Object.values(characterData).map((character) => [
        character.id,
        {
          characterId: character.id,
          value: character.initialRelation ?? 0,
          status: character.initialStatus ?? "生疏",
          owedFavor: false,
          agreements: [],
          resentments: [],
          sharedEvents: [],
        },
      ]),
    );
  }

  function includesAll(collection, required = []) {
    return required.every((item) => collection.includes(item));
  }

  function meetsConditions(conditions = {}, state, context = {}) {
    if (conditions.all && !conditions.all.every((condition) => meetsConditions(condition, state, context))) return false;
    if (conditions.any && !conditions.any.some((condition) => meetsConditions(condition, state, context))) return false;
    if (conditions.identities && !conditions.identities.includes(context.identityKey)) return false;
    if (conditions.familyIds && !conditions.familyIds.includes(state.familyId)) return false;
    if (conditions.years && !conditions.years.includes(state.demoYear)) return false;
    if (conditions.ages && !conditions.ages.includes(state.age)) return false;
    if (conditions.phases && !conditions.phases.includes(state.yearPhase)) return false;
    if (conditions.goalCompleted !== undefined && Boolean(state.stageGoal?.completed) !== conditions.goalCompleted) return false;

    for (const [stat, minimum] of Object.entries(conditions.minStats ?? {})) {
      if ((state[stat] ?? 0) < minimum) return false;
    }
    for (const [stat, maximum] of Object.entries(conditions.maxStats ?? {})) {
      if ((state[stat] ?? 0) > maximum) return false;
    }
    if (!includesAll(Object.keys(state.flags).filter((flag) => state.flags[flag]), conditions.hasFlags)) return false;
    if ((conditions.lacksFlags ?? []).some((flag) => state.flags[flag])) return false;
    if (conditions.anyFlags && !conditions.anyFlags.some((flag) => state.flags[flag])) return false;
    if (!includesAll(Object.keys(state.items), conditions.hasItems)) return false;
    if ((conditions.lacksItems ?? []).some((item) => state.items[item])) return false;
    if (!includesAll(state.experiences.map((experience) => experience.id), conditions.hasExperiences)) return false;
    if (!includesAll(state.eventHistory.map((event) => event.eventId), conditions.occurredEvents)) return false;
    if ((conditions.notOccurredEvents ?? []).some((eventId) => state.occurredEvents[eventId])) return false;
    const activeDiseases = Object.values(state.householdMembers ?? {})
      .map((member) => member.disease?.id)
      .filter(Boolean);
    if (conditions.hasDisease && !activeDiseases.includes(conditions.hasDisease)) return false;
    if ((conditions.lacksDiseases ?? []).some((diseaseId) => activeDiseases.includes(diseaseId))) return false;

    for (const [chainId, step] of Object.entries(conditions.chainProgress ?? {})) {
      if ((state.chainProgress[chainId] ?? 0) < step) return false;
    }

    for (const [characterId, requirement] of Object.entries(conditions.relations ?? {})) {
      const relation = state.relationships[characterId];
      if (!relation) return false;
      if (requirement.min !== undefined && relation.value < requirement.min) return false;
      if (requirement.max !== undefined && relation.value > requirement.max) return false;
      if (requirement.owedFavor !== undefined && relation.owedFavor !== requirement.owedFavor) return false;
      if (requirement.agreement && !relation.agreements.includes(requirement.agreement)) return false;
      if (requirement.resentment && !relation.resentments.includes(requirement.resentment)) return false;
    }

    return true;
  }

  function chooseStageGoal(goals, state, context) {
    const eligible = goals.filter((goal) => meetsConditions(goal.eligibility, state, context));
    const goal = randomWeighted(eligible, (entry) => {
      const adjustment = (entry.weightRules ?? [])
        .filter((rule) => meetsConditions(rule.conditions, state, context))
        .reduce((sum, rule) => sum + rule.bonus, 0);
      return (entry.weight ?? 1) + adjustment;
    });
    return { id: goal.id, completed: false, targets: {}, peaks: {}, achievedAt: null };
  }

  function resolveGoalConditions(conditions = {}, targets = {}) {
    const resolved = { ...conditions };
    if (conditions.minStats) {
      resolved.minStats = { ...conditions.minStats };
      Object.entries(targets).forEach(([stat, target]) => {
        if (Object.hasOwn(resolved.minStats, stat)) resolved.minStats[stat] = target;
      });
    }
    if (conditions.all) resolved.all = conditions.all.map((condition) => resolveGoalConditions(condition, targets));
    if (conditions.any) resolved.any = conditions.any.map((condition) => resolveGoalConditions(condition, targets));
    return resolved;
  }

  function updateRelationStatus(relation) {
    if (relation.status && !["未相识", "生疏", "熟识", "友善", "亲近", "交恶"].includes(relation.status)) return;
    if (relation.value >= 6) relation.status = "亲近";
    else if (relation.value >= 3) relation.status = "友善";
    else if (relation.value >= 1) relation.status = "熟识";
    else if (relation.value <= -3) relation.status = "交恶";
    else relation.status = "生疏";
  }

  function uniquePush(target, values = []) {
    values.forEach((value) => {
      if (!target.includes(value)) target.push(value);
    });
  }

  function applyEffects(state, effects = {}, characterData = {}) {
    const feedback = { statChanges: {}, notices: [], important: false, danger: false };

    for (const [stat, change] of Object.entries(effects.stats ?? {})) {
      if (stat === "money") {
        const previousWen = Number.isFinite(state.moneyWen)
          ? window.MoneyUtils.clampWen(state.moneyWen)
          : window.MoneyUtils.clampWen(window.MoneyUtils.liangToWen(state.money ?? 0));
        const requestedDeltaWen = window.MoneyUtils.liangToWen(change);
        state.moneyWen = window.MoneyUtils.clampWen(previousWen + requestedDeltaWen);
        state.money = window.MoneyUtils.wenToLiang(state.moneyWen);
        feedback.statChanges.money = window.MoneyUtils.wenToLiang(state.moneyWen - previousWen);
        continue;
      }
      if (stat === "reputation" && window.ReputationEngine) {
        const before = state.reputation ?? 0;
        const notice = window.ReputationEngine.change(state, change, state.activeEvent?.title ?? "乡里往来", state.activeEvent?.id ?? null);
        feedback.statChanges.reputation = state.reputation - before;
        if (notice) feedback.notices.push(notice);
        continue;
      }
      const previous = state[stat] ?? 0;
      const maximum = unboundedStats.has(stat) ? Number.POSITIVE_INFINITY : 100;
      const next = Math.max(0, Math.min(maximum, previous + change));
      state[stat] = next;
      feedback.statChanges[stat] = state[stat] - previous;
    }

    (effects.addFlags ?? []).forEach((flag) => { state.flags[flag] = true; });
    (effects.removeFlags ?? []).forEach((flag) => { delete state.flags[flag]; });

    (effects.addItems ?? []).forEach((item) => {
      if (window.ItemActions) window.ItemActions.addItem(state, item, item.quantity ?? 1);
      else state.items[item.id] = { ...item, quantity: item.quantity ?? 1, acquiredYear: state.demoYear };
      feedback.notices.push(`获得物品：${item.label}`);
      if (item.important) feedback.important = true;
    });
    (effects.removeItems ?? []).forEach((itemId) => { delete state.items[itemId]; });

    (effects.addExperiences ?? []).forEach((experience) => {
      if (!state.experiences.some((entry) => entry.id === experience.id)) {
        state.experiences.push({ ...experience, year: state.demoYear, age: state.age });
        feedback.notices.push(`获得经历：${experience.label}`);
        if ((experience.importance ?? 0) >= 4) feedback.important = true;
      }
    });

    (effects.relations ?? []).forEach((change) => {
      const relation = state.relationships[change.characterId];
      if (!relation) return;
      relation.value = Math.max(-10, Math.min(10, relation.value + (change.delta ?? 0)));
      if (change.oweFavor !== undefined) relation.owedFavor = change.oweFavor;
      uniquePush(relation.agreements, change.addAgreements);
      uniquePush(relation.resentments, change.addResentments);
      uniquePush(relation.sharedEvents, change.addSharedEvents);
      (change.removeAgreements ?? []).forEach((entry) => {
        relation.agreements = relation.agreements.filter((value) => value !== entry);
      });
      if (change.clearResentments) relation.resentments = [];
      if (change.setStatus) relation.status = change.setStatus;
      else updateRelationStatus(relation);
      window.SocialEngine?.syncRelationStage(state, change.characterId);

      const character = characterData[change.characterId];
      const direction = (change.delta ?? 0) > 0 ? "关系更加亲近" : (change.delta ?? 0) < 0 ? "关系变得疏远" : "关系留下新的经历";
      feedback.notices.push(`${character?.name ?? change.characterId}：${direction}`);
    });

    for (const [chainId, step] of Object.entries(effects.chainProgress ?? {})) {
      state.chainProgress[chainId] = Math.max(state.chainProgress[chainId] ?? 0, step);
    }

    feedback.notices.push(...(effects.notices ?? []));
    feedback.danger = Boolean(effects.danger);
    return feedback;
  }

  function getEligibleEvents(events, state, context) {
    return events.filter((event) => {
      if (event.once && state.occurredEvents[event.id]) return false;
      if (event.years && !event.years.includes(state.demoYear)) return false;
      if (event.phase && event.phase !== state.yearPhase) return false;
      return meetsConditions(event.conditions, state, context);
    });
  }

  function markEventResolved(state, event, option) {
    state.occurredEvents[event.id] = true;
    state.eventHistory.push({
      eventId: event.id,
      chainId: event.chainId ?? null,
      optionId: option.id,
      optionLabel: option.label,
      year: state.demoYear,
      age: state.age,
      phase: state.yearPhase,
    });
  }

  function evaluateGoal(goalConfig, state, context) {
    if (state.stageGoal.completed) return true;
    state.stageGoal.peaks = state.stageGoal.peaks ?? {};
    Object.keys(state.stageGoal.targets ?? {}).forEach((stat) => {
      state.stageGoal.peaks[stat] = Math.max(state.stageGoal.peaks[stat] ?? 0, state[stat] ?? 0);
    });
    const evaluationState = { ...state, ...state.stageGoal.peaks };
    const completed = meetsConditions(resolveGoalConditions(goalConfig.completion, state.stageGoal.targets), evaluationState, context);
    if (completed) {
      state.stageGoal.completed = true;
      state.stageGoal.achievedAt = {
        year: state.demoYear,
        age: state.age,
        month: state.economy?.calendar?.monthsElapsed ?? 0,
      };
    }
    return state.stageGoal.completed;
  }

  function formatGoalProgress(goal, state, statLabels) {
    const entries = goal.progress.stats ?? [goal.progress];
    return entries
      .map((entry) => {
        const current = entry.stat === "money"
          ? window.MoneyUtils.formatLiang(state[entry.stat] ?? 0)
          : state[entry.stat] ?? 0;
        const rawTarget = state.stageGoal?.targets?.[entry.stat] ?? entry.target;
        const target = entry.stat === "money" ? window.MoneyUtils.formatLiang(rawTarget) : rawTarget;
        return `${statLabels[entry.stat] ?? entry.stat} ${current}/${target}${entry.unit ?? ""}`;
      })
      .join(" · ");
  }

  function formatGoalTitle(goal, state) {
    if (!goal.moneyGoal || !state.stageGoal?.targets?.money) return goal.title;
    return goal.moneyGoal.titleTemplate.replace("{money}", window.MoneyUtils.formatLiang(state.stageGoal.targets.money));
  }

  function serialize(state) {
    return JSON.stringify(migrateState(state));
  }

  function deserialize(serializedState) {
    return migrateState(JSON.parse(serializedState));
  }

  function migrateState(state) {
    if (!state || typeof state !== "object") return state;
    state.stateVersion = 7;
    state.saveVersion = Math.max(2, Number(state.saveVersion) || 0);
    state.farming = Number.isFinite(state.farming) ? state.farming : 0;
    state.baseAbilities = { farming: state.baseAbilities?.farming ?? Math.min(8, Math.max(3, state.farming || 3)), ...(state.baseAbilities ?? {}) };
    state.childhoodBonus = { farming: state.childhoodBonus?.farming ?? 0, ...(state.childhoodBonus ?? {}) };
    window.AvatarSystem?.repairAvatarState(state);
    state.moneyWen = Number.isFinite(state.moneyWen)
      ? window.MoneyUtils.clampWen(state.moneyWen)
      : window.MoneyUtils.clampWen(window.MoneyUtils.liangToWen(state.money ?? 0));
    state.money = window.MoneyUtils.wenToLiang(state.moneyWen);
    state.childhoodKeyExperiences = state.childhoodKeyExperiences ?? [];
    state.childhoodPotential = state.childhoodPotential ?? null;
    state.annualGoal = state.annualGoal ?? null;
    state.annualGoalHistory = state.annualGoalHistory ?? [];
    state.currentLifeStage = window.LifeStage?.getLifeStage(state.age) ?? state.currentLifeStage ?? (state.age <= 21 ? "youth" : "establishment");
    state.secondStageGoal = state.secondStageGoal ?? null;
    state.spouseId = state.spouseId ?? null;
    state.childIds = Array.isArray(state.childIds) ? state.childIds : [];
    state.householdMemberIds = Array.isArray(state.householdMemberIds) ? state.householdMemberIds : Object.keys(state.householdMembers ?? {});
    state.marriageMonth = Number.isFinite(state.marriageMonth) ? state.marriageMonth : null;
    state.familyEvents = Array.isArray(state.familyEvents) ? state.familyEvents : [];
    state.expandedAssets = state.expandedAssets ?? {};
    state.stage35Summary = state.stage35Summary ?? null;
    state.stage79Summary = state.stage79Summary ?? null;
    state.expansionStarted = Boolean(state.expansionStarted);
    state.eventChains = state.eventChains ?? {};
    if (!state.identityKey && state.identity) {
      state.identityKey = Object.entries(window.IDENTITY_DATA ?? {}).find(([, identity]) => identity.name === state.identity)?.[0] ?? null;
    }
    window.EstablishmentEngine?.migrateState(state);
    window.CareerEngine?.migrate(state);
    window.PersonalityEngine?.migrate(state);
    if (state.economy?.market) {
      const market = state.economy.market;
      market.offers = Array.isArray(market.offers) ? market.offers : [];
      market.triggeredCount ??= 0;
      market.presentedVisit ??= 0;
      const elapsed = state.economy.calendar?.monthsElapsed ?? 0;
      market.offers = market.offers.filter(offer => (offer.stock ?? 1) > 0 && offer.expiresAt > elapsed);
      market.active = market.offers.length > 0 || Boolean(market.active && market.activeUntil > elapsed);
      if (!market.active) market.offers = [];
      if (market.lastOpenedYear == null && market.active) market.lastOpenedYear = Math.floor(elapsed / 12);
    }
    if (state.householdMembers?.protagonist) {
      const job = window.CareerEngine?.careers.find(entry => entry.id === state.careerId);
      if (job) {
        state.householdMembers.protagonist.occupation = job.name;
        state.careerIdentity = job.name;
      }
      if (window.CareerEngine?.monthlyIncomeFor) state.householdMembers.protagonist.baseMonthlyIncome = window.CareerEngine.monthlyIncomeFor(state);
    }
    window.LongProjectEngine?.migrate(state);
    window.FarmEngine?.migrate(state);
    window.FocusEngine?.migrate(state);
    if (state.activeEvent && !state.activeEventResolved && state.eventSchedule?.stageState === 'year_start_focus' && state.activeEvent.id?.startsWith('annual-focus-')) {
      if (window.LifeStage?.developmentPolicy(state.age).directionMode === 'annual-choice') state.activeEvent = window.FocusEngine.choiceEvent(state);
      else state.activeEvent = null;
    }
    if (state.activeEvent && !state.activeEventResolved && state.activeEvent.id?.startsWith('farm-no-land:')) state.activeEvent = window.FarmEngine.noLandEvent(state, true) ?? state.activeEvent;
    if (state.activeEvent && !state.activeEventResolved && state.activeEvent.id?.startsWith('farm-renewal:')) state.activeEvent = window.FarmEngine.renewalEvent(state, state.activeEvent.id.slice('farm-renewal:'.length)) ?? state.activeEvent;
    if (Array.isArray(state.eventSchedule?.stageQueue)) state.eventSchedule.stageQueue = state.eventSchedule.stageQueue.map(event => {
      if (event.id?.startsWith('farm-no-land:')) return window.FarmEngine.noLandEvent(state, true);
      if (event.id?.startsWith('farm-renewal:')) return window.FarmEngine.renewalEvent(state, event.id.slice('farm-renewal:'.length));
      return event;
    }).filter(Boolean);
    if (state.economy?.market?.active && !state.economy.market.offers.length && !window.FarmEngine?.marketActivity(state)) state.economy.market.active = false;
    window.NotificationEngine?.migrate(state);
    state.reputationHistory = Array.isArray(state.reputationHistory) ? state.reputationHistory : [];
    state.careerOpportunityDue ??= null;
    state.careerTrial ??= null;
    state.careerReferral ??= null;
    return state;
  }

  window.GameEngine = {
    randomWeighted,
    createRelationships,
    meetsConditions,
    chooseStageGoal,
    applyEffects,
    getEligibleEvents,
    markEventResolved,
    evaluateGoal,
    formatGoalProgress,
    formatGoalTitle,
    migrateState,
    deserialize,
    serialize,
  };
})();
