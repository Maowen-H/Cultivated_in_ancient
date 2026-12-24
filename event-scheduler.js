(function () {
  function initialize(state) {
    state.eventSchedule = {
      records: {}, history: [], pendingConsequences: [], recentPrimaryTags: [],
      currentYearQueue: [], plannedYear: 0, focusEventsByYear: {},
      stageState: "year_start_focus", stageQueue: [], stageHistory: [],
      dueStageNotices: [],
      activeMainline: null, mainlineChosen: false,
      guarantees: { relationship: false, market: false, rumor: false, chainComplete: false },
    };
  }

  const nowMonth = (state) => state.economy?.calendar.monthsElapsed ?? 0;
  const hasAssetType = (state, type) => Object.values(state.assets ?? {}).some((asset) => asset.type === type || asset.templateId === type);

  function currentLifeStage(state) {
    if (state.expansionStarted && state.demoYear <= 64 && state.age === 80) return "expansion";
    return window.LifeStage?.getLifeStage(state.age) ?? (state.age <= 21 ? "youth" : "establishment");
  }

  function recordFor(state, eventId) {
    return state.eventSchedule.records[eventId] ?? {
      count: 0, lastMonth: -Infinity, usedVariants: [], lastVariant: null,
      participants: [], choices: [], cooldownUntil: 0, closed: false,
      currentBeat: 0, maxBeats: 1, followUpDelay: 0, resolved: true,
    };
  }

  function conditionsPass(event, state, context, engine) {
    const record = recordFor(state, event.id);
    const month = nowMonth(state);
    if (Number.isFinite(event.minAge) && state.age < event.minAge) return false;
    if (Number.isFinite(event.maxAge) && state.age > event.maxAge) return false;
    if (Number.isFinite(event.minMonth) && month < event.minMonth) return false;
    const lifeStage = currentLifeStage(state);
    if (event.lifeStage && !event.lifeStage.includes(lifeStage)) return false;
    if (event.requiredOrigin && !event.requiredOrigin.includes(context.identityKey)) return false;
    if (event.requiredFamily && !event.requiredFamily.includes(state.familyId)) return false;
    if ((event.requiredFlags ?? []).some((flag) => !state.flags[flag])) return false;
    if ((event.excludedFlags ?? []).some((flag) => state.flags[flag])) return false;
    if ((event.requiredAssets ?? []).some((type) => !hasAssetType(state, type))) return false;
    if (event.requiredAssetAny?.length && !event.requiredAssetAny.some((type) => hasAssetType(state, type))) return false;
    if ((event.excludedAssets ?? []).some((type) => hasAssetType(state, type))) return false;
    if (Number.isFinite(event.requiredMoney) && (state.moneyWen ?? 0) < event.requiredMoney) return false;
    if (Object.entries(event.requiredAbilities ?? {}).some(([ability, minimum]) => (state[ability] ?? 0) < minimum)) return false;
    if (event.requiredRelationshipStage) {
      const stages = Array.isArray(event.requiredRelationshipStage) ? event.requiredRelationshipStage : [event.requiredRelationshipStage];
      if (!Object.values(state.relationships ?? {}).some((relation) => stages.includes(relation.relationStage))) return false;
    }
    if (event.requiredFamilyState && !window.EstablishmentEngine?.familyStateMatches(state, event.requiredFamilyState)) return false;
    if(event.id==="est-old-friend-cooperation" && !window.SocialEngine?.knownPeople(state)?.some(({person,relation})=>person.id!==state.spouseId&&!["陌生","对手","仇怨"].includes(relation.relationStage)))return false;
    if (event.id === "general-personal-loan" && !window.SocialEngine?.knownPeople(state)?.length) return false;
    if (event.id === "wealth-friend-return" && !window.SocialEngine?.knownPeople(state)?.some(({ relation }) => (relation.memories ?? []).some(memory => /帮助|帮忙|照应|相助/.test(memory.text ?? "")))) return false;
    if (event.id === "exp-old-acquaintance" && !window.SocialEngine?.knownPeople(state)?.length) return false;
    if (event.actorScope && !window.FamilyLife?.eligibleActors(state, event).length) return false;
    if (event.id?.startsWith("est-spouse-") || event.id === "est-anniversary") {
      const spouseEventsThisYear = (state.eventSchedule?.history ?? []).filter((entry) => entry.age === state.age && (entry.eventId?.startsWith("est-spouse-") || entry.eventId === "est-anniversary")).length;
      if (spouseEventsThisYear >= 2) return false;
    }
    if (event.chainProgress && Object.entries(event.chainProgress).some(([chainId, step]) => (state.eventChains?.[chainId]?.step ?? state.chainProgress?.[chainId] ?? 0) < step)) return false;
    if (event.unresolvedEventBlock && Object.values(state.eventSchedule?.records ?? {}).some((entry) => entry.resolved === false)) return false;
    const worldStates = state.economy?.rumors.filter((rumor) => rumor.revealed && rumor.severity !== "false").map((rumor) => rumor.id) ?? [];
    if ((event.requiredWorldStates ?? []).some((worldState) => !worldStates.includes(worldState))) return false;
    if ((event.excludedWorldStates ?? []).some((worldState) => worldStates.includes(worldState))) return false;
    if (!engine.meetsConditions({ relations: event.requiredRelations }, state, context)) return false;
    if (record.closed || month < record.cooldownUntil) return false;
    if (!event.repeatable && record.count > 0) return false;
    const occurrenceLimit = lifeStage === "youth"
      ? (event.demoMaxOccurrences ?? event.maxOccurrencesPerRun ?? event.maxOccurrences ?? Infinity)
      : (event.maxOccurrencesPerRun ?? event.maxOccurrences ?? event.lifetimeMaxOccurrences ?? Infinity);
    if (record.count >= occurrenceLimit) return false;
    if (event.tags.includes("疾病") && state.householdMembers?.protagonist?.disease) return false;
    return true;
  }

  function expenseRecentlyPaid(state, config) {
    const month = nowMonth(state);
    return (state.economy?.ledger ?? []).some((entry) =>
      entry.expense >= config.largeExpenseThresholdWen
      && month - (entry.absoluteMonth ?? ((entry.year - 1) * 12 + entry.month)) <= config.largeExpenseProtectionMonths,
    );
  }

  function eventWeight(event, state, context, config, guaranteedFocus) {
    let weight = event.baseWeight;
    const focus = state.annualFocus;
    weight *= event.focusWeightModifiers?.[focus] ?? 1;
    weight *= event.annualFocusWeights?.[focus] ?? 1;
    weight *= event.lifeStageWeights?.[currentLifeStage(state)] ?? 1;
    if (currentLifeStage(state) === 'expansion') {
      const agePhase = state.age < 50 ? 'growth' : state.age < 60 ? 'peak' : 'stewardship';
      weight *= event.expansionAgeWeights?.[agePhase] ?? 1;
    }
    weight *= window.PersonalityEngine?.eventModifier(state, event.tags ?? []) ?? 1;
    const activeGoalId = state.secondStageGoal?.id ?? state.stageGoal?.id;
    weight *= event.longTermGoalWeights?.[activeGoalId] ?? 1;
    if (["establishment", "expansion"].includes(currentLifeStage(state))) {
      const tendencyTags = { study: ["求学"], business: ["经商", "投资"], farming: ["务农", "天气"], social: ["人物", "人情"], family: ["家庭"], stability: ["家庭", "生活"] };
      const recent = (state.hiddenTendencies ?? []).filter((entry) => nowMonth(state) - entry.month < 48);
      const matches = recent.filter((entry) => tendencyTags[entry.key]?.some((tag) => event.tags.includes(tag))).length;
      weight *= 1 + Math.min(0.7, matches * 0.08);
    }
    const focusTags = config.focusTags[focus] ?? [];
    if (guaranteedFocus && !event.tags.some((tag) => focusTags.includes(tag))) return 0;
    if (state.eventSchedule.recentPrimaryTags.at(-1) === event.primaryTag) weight *= 0.04;
    if (state.money < config.lowMoneyThreshold && event.tags.includes("支出")) weight *= 0.25;
    if (expenseRecentlyPaid(state, config) && event.tags.includes("支出")) weight *= 0.2;
    if (state.eventSchedule.recentPrimaryTags.at(-1) === "奇遇" && event.primaryTag === "奇遇") return 0;
    if (event.tags.includes("人物") && Object.values(state.relationships).some((relation) => relation.value >= 3)) weight *= 1.25;
    if (event.tags.includes("资产") && Object.keys(state.assets ?? {}).length > 1) weight *= 1.2;
    if (event.tags.includes("家庭") && Object.keys(state.householdMembers ?? {}).length > 1) weight *= 1.2;
    if (context.identityKey === "merchant-branch" && event.tags.includes("经商")) weight *= 1.2;
    if (context.identityKey === "freeholder" && event.tags.includes("务农")) weight *= 1.2;
    if (context.identityKey === "poor-scholar" && event.tags.includes("求学")) weight *= 1.2;
    if (context.identityKey === "fallen-gentry" && event.tags.some((tag) => ["人物", "书籍"].includes(tag))) weight *= 1.12;
    if (state.familyId && event.tags.includes("人物")) weight *= 1.05;
    if (event.tags.includes("求学") && state.intellect >= 20) weight *= 1.15;
    if (event.tags.includes("务农") && state.farming >= 20) weight *= 1.15;
    if (event.tags.includes("经商") && state.commerce >= 20) weight *= 1.15;
    if (event.tags.includes("人情") && state.charm >= 20) weight *= 1.12;
    if (state.flags?.["title:merchant-repute"] && event.tags.includes("经商")) weight *= 1.12;
    if (state.flags?.["title:broad-fields"] && event.tags.includes("务农")) weight *= 1.12;
    if (state.flags?.["title:house-of-friends"] && event.tags.includes("人物")) weight *= 1.12;
    if (event.tags.includes("经商") && state.economy?.rumors?.some((rumor) => rumor.tags?.includes("商路") && !rumor.revealed)) weight *= 1.3;
    if (state.annualFocus === "rest" && event.tags.some((tag) => ["风险", "投资", "经商"].includes(tag))) weight *= 0.45;
    if (state.householdMembers?.protagonist?.disease && event.tags.some((tag) => ["家庭", "疾病"].includes(tag))) weight *= 1.7;
    return Math.max(0, weight + event.priority);
  }

  function weightedPick(entries, weightOf, random) {
    const weighted = entries.map((entry) => ({ entry, weight: weightOf(entry) })).filter((item) => item.weight > 0);
    if (!weighted.length) return null;
    const total = weighted.reduce((sum, item) => sum + item.weight, 0);
    let roll = random() * total;
    for (const item of weighted) {
      roll -= item.weight;
      if (roll <= 0) return item.entry;
    }
    return weighted.at(-1).entry;
  }

  function chooseParticipant(state, config, random) {
    const known = window.SocialEngine?.knownPeople(state).map(({ person, relation }) => ({ name: person.name, id: person.id, value: relation.value ?? 0 })) ?? [];
    const recent = (state.eventSchedule?.history ?? []).slice(-2).map((entry) => entry.participant).filter(Boolean);
    const filtered = known.filter((person) => !recent.includes(person.name));
    const pool = filtered.length ? filtered : known;
    if (pool.length) {
      const picked = weightedPick(pool, (person) => {
        const recentGifts = (state.giftHistory ?? []).filter((gift) => gift.personId === person.id && nowMonth(state) - gift.month < 24).length;
        return 1 + Math.max(0, person.value) * 0.08 + Math.min(1, recentGifts * 0.3);
      }, random);
      return picked.name;
    }
    return config.genericPeople[Math.floor(random() * config.genericPeople.length)];
  }

  function chooseVariant(event, state, random) {
    const record = recordFor(state, event.id);
    const lifeStage = currentLifeStage(state);
    const stageVariants = event.variants.filter((variant) => !variant.lifeStage || variant.lifeStage.includes(lifeStage));
    let variants = stageVariants.filter((variant) => !record.usedVariants.includes(variant.id));
    if (!variants.length) variants = stageVariants.filter((variant) => variant.id !== record.lastVariant);
    if (!variants.length) variants = stageVariants;
    return variants[Math.floor(random() * variants.length)];
  }

  function scaleEffects(effects = {}, state, config) {
    const stage = config.lifeStageMoneyScale.find((entry) => state.age >= entry.minAge && state.age <= entry.maxAge) ?? config.lifeStageMoneyScale[0];
    const cloned = JSON.parse(JSON.stringify(effects));
    if (cloned.stats?.money) cloned.stats.money = window.MoneyUtils.normalizeLiang(cloned.stats.money * stage.multiplier, 1);
    return cloned;
  }

  function prepareEvent(event, state, config, random = Math.random) {
    const variant = chooseVariant(event, state, random);
    const participant = chooseParticipant(state, config, random);
    const fill = (text) => text.replaceAll("{person}", participant);
    const participantId = window.SocialEngine?.findPersonIdByName(state, participant) ?? null;
    const rememberedGift = (state.giftHistory ?? []).find((entry) => entry.personId === participantId && nowMonth(state) - entry.month < 24);
    const memoryPrefix = rememberedGift && event.tags.includes("人物") && random() < 0.35
      ? `${participant}还记得你送过的${window.ItemActions?.definitionFor(rememberedGift.itemId).name ?? "礼物"}。` : "";
    const prepared = {
      ...event,
      displayMode: event.displayMode ?? "inline",
      title: variant.title ?? event.title,
      description: memoryPrefix + fill(variant.description),
      variantFacts: { goods: variant.goods ?? null },
      options: event.choices.map((baseChoice) => {
        const choice={...baseChoice,...(variant.choiceOverrides?.[baseChoice.id]??{})};
        return ({
        ...choice,
        effects: scaleEffects(choice.effects, state, config),
        conditions: choice.conditions ?? {},
        schedulerAllowed: !choice.focusOnly || choice.focusOnly.includes(state.annualFocus),
      });}),
      schedulerMeta: {
        type: "general", variantId: variant.id, participant,
        participantId,
        primaryTag: event.primaryTag,
      },
    };
    if (event.id === "est-courtship-confirm") {
      const candidate = window.EstablishmentEngine.courtshipCandidate(state);
      if (!candidate) return null;
      prepared.personProfileId = candidate.person.id;
      const shared = candidate.relation.memories?.find(memory => /一起|一同|帮助|探望|赠送|逛过/.test(memory.text))?.text ?? candidate.relation.memories?.[0]?.text ?? "此前的相处";
      prepared.description = `${candidate.person.name}提起“${shared}”，随后与你商量住处和家计，问是否愿意认真定下婚约。`;
      prepared.options = prepared.options.map((choice) => ({ ...choice, specialAction: choice.specialAction
        ? { ...choice.specialAction, personId: candidate.person.id } : undefined }));
    }
    if (event.id === "est-wedding-plans") {
      const personId = state.familyState?.engagementPersonId;
      if (!state.socialPeople?.[personId]) return null;
      prepared.personProfileId = personId;
      prepared.description = `${state.socialPeople[personId].name}与你商量婚期。${prepared.description}`;
    }
    if(event.id==="est-first-business"&&variant.id.endsWith("v2")){
      const terms={"business-buy":["接手小作坊（38两）",38000],"business-partner":["与匠人合伙（16两）",16000],"business-lease":["先短租作坊（7两）",7000]};
      prepared.options=prepared.options.map(choice=>{
        const term=terms[choice.id];
        if(!term)return choice;
        return {...choice,label:term[0],conditions:{...choice.conditions,minStats:{...(choice.conditions?.minStats??{}),money:term[1]/1000}},specialAction:{...choice.specialAction,templateId:"workshop",costWen:term[1]},result:choice.result.replaceAll("铺面","作坊").replaceAll("小铺","作坊")};
      });
    }
    if(event.id==="est-old-friend-cooperation"){
      const friend=window.SocialEngine?.knownPeople(state)?.find(({person,relation})=>person.id!==state.spouseId&&!["陌生","对手","仇怨"].includes(relation.relationStage));
      if(!friend)return null;
      prepared.personProfileId=friend.person.id;
      prepared.schedulerMeta.participant=friend.person.name;
      prepared.schedulerMeta.participantId=friend.person.id;
      const memory = friend.relation.memories?.[0]?.text;
      prepared.description=`${friend.person.name}（${friend.person.occupation??"乡里熟人"}）带来一桩合作。${memory ? `你还记得此前${memory}。` : "你们此前有过往来。"}这次想先从一笔小单试起。`;
      prepared.options=prepared.options.map(choice=>({...choice,result:choice.result.replaceAll("你们",`你与${friend.person.name}`),
        specialAction:choice.id==="friend-coop"?{type:"social-relation",personId:friend.person.id,delta:1,memory:`你与${friend.person.name}曾小规模合作`}:choice.id==="friend-talk"?{type:"social-relation",personId:friend.person.id,delta:1,memory:`你与${friend.person.name}叙旧并问清近况`}:choice.specialAction}));
    }
    if (event.id === "wealth-friend-return") {
      const helped = window.SocialEngine?.knownPeople(state)?.find(({ relation }) => (relation.memories ?? []).some(memory => /帮助|帮忙|照应|相助/.test(memory.text ?? "")));
      if (!helped) return null;
      prepared.personProfileId = helped.person.id;
      prepared.schedulerMeta.participant = helped.person.name;
      prepared.schedulerMeta.participantId = helped.person.id;
      const memory = helped.relation.memories.find(item => /帮助|帮忙|照应|相助/.test(item.text ?? ""));
      prepared.description = `${helped.person.name}还记得${memory.text}。这次特意来告诉你一桩能做的买卖。`;
    }
    return event.actorScope ? window.FamilyLife.attachActors(state, prepared) : prepared;
  }

  function selectGeneral(pool, state, context, engine, config, { guaranteedFocus = false, random = Math.random } = {}) {
    const allEligible = pool.filter((event) => conditionsPass(event, state, context, engine));
    const focusTags = config.focusTags[state.annualFocus] ?? [];
    const focusEligible = allEligible.filter((event) => event.tags.some((tag) => focusTags.includes(tag)));
    const baseEligible = guaranteedFocus && focusEligible.length ? focusEligible : allEligible;
    const nonRepeating = baseEligible.filter((event) => event.primaryTag !== state.eventSchedule.recentPrimaryTags.at(-1));
    const eligible = nonRepeating.length ? nonRepeating : baseEligible;
    let candidates = eligible;
    if (!guaranteedFocus) {
      const roll = random() * Object.values(config.mix).reduce((sum, value) => sum + value, 0);
      let cursor = 0;
      const group = Object.entries(config.mix).find(([, value]) => {
        cursor += value;
        return roll <= cursor;
      })?.[0] ?? "life";
      const grouped = eligible.filter((event) => {
        if (group === "focus") return event.tags.some((tag) => focusTags.includes(tag));
        if (group === "relationship") return event.tags.some((tag) => ["人物", "人情", "乡邻"].includes(tag));
        if (group === "life") return event.tags.some((tag) => ["家庭", "生活", "资产", "务农"].includes(tag));
        if (group === "rumor") return event.tags.some((tag) => ["传闻", "风险", "天气"].includes(tag));
        return event.tags.includes("奇遇");
      });
      if (grouped.length) candidates = grouped;
    }
    const selected = weightedPick(candidates, (event) => eventWeight(event, state, context, config, guaranteedFocus), random)
      ?? weightedPick(eligible, (event) => eventWeight(event, state, context, config, false), random);
    return selected ? prepareEvent(selected, state, config, random) : null;
  }

  function chainEventEligible(event, state, context, engine) {
    if (state.occurredEvents[event.id]) return false;
    return engine.meetsConditions(event.conditions, state, context);
  }

  function selectChain(chainEvents, state, context, engine) {
    const eligible = chainEvents.filter((event) => chainEventEligible(event, state, context, engine));
    if (!eligible.length) return null;
    const event = eligible.sort((left, right) => (left.chainStep ?? 0) - (right.chainStep ?? 0))[0];
    const chainParticipants = {
      "spring-and-study": { name: "沈砚", id: "shen-yan" },
      "trade-and-acquaintance": { name: "顾伯川", id: "gu-bochuan" },
    };
    const participant = chainParticipants[event.chainId] ?? { name: null, id: null };
    return {
      ...event,
      displayMode: event.displayMode ?? ((event.chainStep ?? 0) >= 3 ? "important" : "inline"),
      schedulerMeta: { type: "chain", primaryTag: "事件链", variantId: "chain", participant: participant.name, participantId: participant.id },
    };
  }

  function planYear(pool, chainEvents, state, context, engine, config, random = Math.random) {
    const focusEvent = selectGeneral(pool, state, context, engine, config, { guaranteedFocus: true, random });
    const progress = state.chainProgress["spring-and-study"] ?? 0;
    const stepsRemaining = Math.max(0, 4 - progress);
    const yearsRemaining = 7 - state.demoYear;
    const mustAdvanceChain = stepsRemaining > 0 && (yearsRemaining <= stepsRemaining || random() < 0.68);
    let second = mustAdvanceChain ? selectChain(chainEvents, state, context, engine) : null;
    if (!second) {
      const alternatePool = pool.filter((event) => event.id !== focusEvent?.id && event.primaryTag !== focusEvent?.schedulerMeta.primaryTag);
      second = selectGeneral(alternatePool.length ? alternatePool : pool, state, context, engine, config, { random });
    }
    if (!second && stepsRemaining > 0) second = selectChain(chainEvents, state, context, engine);
    state.eventSchedule.currentYearQueue = [focusEvent, second].filter(Boolean);
    state.eventSchedule.plannedYear = state.demoYear;
    state.eventSchedule.focusEventsByYear[state.demoYear] = focusEvent?.id ?? null;
    return state.eventSchedule.currentYearQueue;
  }

  function applyAssetEffects(state, assetEffects = []) {
    assetEffects.forEach((effect) => {
      const asset = Object.values(state.assets ?? {}).find((entry) => entry.type === effect.type);
      if (!asset) return;
      if (effect.status) asset.status = effect.status;
      asset.level += effect.levelDelta ?? 0;
    });
  }

  function recordSelection(state, event, option, config, economyConfig, random = Math.random) {
    if (!event.schedulerMeta) return;
    const meta = event.schedulerMeta;
    state.eventSchedule.recentPrimaryTags.push(meta.primaryTag);
    state.eventSchedule.recentPrimaryTags = state.eventSchedule.recentPrimaryTags.slice(-3);
    const historyEntry = {
      eventId: event.id, title: event.title, month: nowMonth(state), age: state.age,
      variantId: meta.variantId, participant: meta.participant, choiceId: option.id,
      choiceLabel: option.label, primaryTag: meta.primaryTag, type: meta.type,
    };
    state.eventSchedule.history.push(historyEntry);
    if (meta.type === "general") {
      const record = recordFor(state, event.id);
      record.count += 1;
      record.lastMonth = nowMonth(state);
      record.lastVariant = meta.variantId;
      if (!record.usedVariants.includes(meta.variantId)) record.usedVariants.push(meta.variantId);
      record.participants.push(meta.participant);
      record.choices.push(option.id);
      record.currentBeat = event.currentBeat ?? 1;
      record.maxBeats = event.maxBeats ?? 1;
      record.followUpDelay = event.followUpDelay ?? 0;
      record.resolved = record.currentBeat >= record.maxBeats || !(option.followUpEvents?.length);
      record.cooldownUntil = nowMonth(state) + event.cooldownMonths;
      const occurrenceLimit = currentLifeStage(state) === "youth"
        ? (event.demoMaxOccurrences ?? event.maxOccurrences ?? Infinity)
        : (event.maxOccurrences ?? event.lifetimeMaxOccurrences ?? Infinity);
      if (!event.repeatable || record.count >= occurrenceLimit) record.closed = true;
      state.eventSchedule.records[event.id] = record;
      (option.delayedConsequences ?? []).forEach((consequence) => {
        state.eventSchedule.pendingConsequences.push({
          id: `${event.id}:${option.id}:${record.count}`,
          dueMonth: nowMonth(state) + consequence.afterMonths,
          sourceEventId: event.id, sourceChoiceId: option.id,
          participantId: meta.participantId ?? null,
          createdMonth: nowMonth(state), facts: consequence.facts ?? {},
          requiredAssetId: consequence.requiredAssetId ?? null,
          text: consequence.text, effects: consequence.effects,
          status: "pending", resolved: false, resolvedMonth: null, closedReason: null,
        });
      });
      applyAssetEffects(state, option.assetEffects);
      if (event.tags.includes("人物") || event.tags.includes("人情")) state.eventSchedule.guarantees.relationship = true;
      if (!state.experiences.some((entry) => entry.id === `${event.id}-${record.count}`)) {
        state.experiences.push({ id: `${event.id}-${record.count}`, label: `${event.title}：${option.label}`, importance: 2, year: state.demoYear, age: state.age });
      }
    }
    const activeMainlineId = state.eventSchedule.activeMainline?.id;
    if (activeMainlineId && (state.chainProgress[activeMainlineId] ?? 0) >= 4) state.eventSchedule.guarantees.chainComplete = true;
  }

  function resolveDueConsequences(state, engine, characterData) {
    const notices = [];
    state.eventSchedule.pendingConsequences.forEach((entry) => {
      if (entry.resolved || entry.dueMonth > nowMonth(state)) return;
      if(entry.requiredAssetId && !state.assets?.[entry.requiredAssetId]){
        entry.resolved=true;entry.status="closed";entry.closedReason="相关家业已不在";entry.resolvedMonth=nowMonth(state);
        notices.push(`先前的${entry.text??"约定"}因相关家业已不在而结束。`);
        return;
      }
      if(entry.participantId && !state.householdMembers?.[entry.participantId] && !state.socialPeople?.[entry.participantId] && !window.CHARACTER_DATA?.[entry.participantId]){
        entry.resolved=true;entry.status="closed";entry.closedReason="相关人物已离开";entry.resolvedMonth=nowMonth(state);
        notices.push(`先前的一项人物约定因对方已离开而结束。`);
        return;
      }
      const feedback = engine.applyEffects(state, entry.effects, characterData);
      entry.resolved = true;
      entry.status="resolved";entry.resolvedMonth=nowMonth(state);
      notices.push(entry.text, ...feedback.notices);
      state.eventSchedule.history.push({ eventId: entry.sourceEventId, type: "consequence", month: nowMonth(state), text: entry.text });
    });
    return notices;
  }

  function chooseMainline(catalog, state, context, random = Math.random) {
    const entries = catalog.map((line) => {
      let weight = line.baseWeight;
      weight += line.identityWeights?.[context.identityKey] ?? 0;
      weight += line.familyWeights?.[state.familyId] ?? 0;
      weight += line.focusWeights?.[state.annualFocus] ?? 0;
      Object.entries(line.abilityWeights ?? {}).forEach(([ability, [threshold, bonus]]) => {
        if ((state[ability] ?? 0) >= threshold) weight += bonus;
      });
      if (state.childhoodBonus?.intellect >= 2 && line.id === "spring-and-study") weight += 2;
      if (state.relationships?.["shen-yan"]?.value > 0 && line.id === "spring-and-study") weight += 2;
      return { line, weight };
    });
    let roll = random() * entries.reduce((sum, entry) => sum + entry.weight, 0);
    let selected = entries.at(-1).line;
    for (const entry of entries) {
      roll -= entry.weight;
      if (roll <= 0) { selected = entry.line; break; }
    }
    state.eventSchedule.activeMainline = { id: selected.id, title: selected.title, selectedYear: state.demoYear };
    state.eventSchedule.mainlineChosen = true;
    return selected;
  }

  function selectMainlineEvent(catalog, allEvents, state, context, engine) {
    const selected = catalog.find((line) => line.id === state.eventSchedule.activeMainline?.id);
    if (!selected) return null;
    if (state.flags[`closed-item-line:${selected.id}`]) return null;
    const events = allEvents.filter((event) => selected.eventIds.includes(event.id));
    return selectChain(events, state, context, engine);
  }

  window.EventScheduler = {
    initialize, selectGeneral, selectChain, planYear, recordSelection, resolveDueConsequences,
    chooseMainline, selectMainlineEvent, currentLifeStage,
  };
})();
