(function () {
  const data = window.SOCIAL_DATA;
  const clampRelation = (value) => Math.max(-10, Math.min(10, value));
  const nowMonth = (state) => state.economy?.calendar.monthsElapsed ?? 0;
  const currentPersonAge = (state,person) => Number.isFinite(person?.birthMonth) ? Math.max(0,Math.floor((nowMonth(state)-person.birthMonth)/12)) : (person?.age??0);
  const syncMoney = (state) => window.EconomyEngine?.syncMoney(state);

  function recordMoney(state, label, amount, type = "social") {
    window.EconomyEngine?.recordLedger(state, {
      type, year: state.demoYear, month: state.economy.calendar.month,
      absoluteMonth: nowMonth(state), label, lines: [{ label, amount }],
      income: Math.max(0, amount), expense: Math.max(0, -amount), net: amount,
    });
  }

  function stageForValue(value) {
    return data.relationStages.find((stage) => value >= stage.min && value <= stage.max)?.label ?? "陌生";
  }

  function initialize(state) {
    state.socialPeople = state.socialPeople ?? {};
    Object.values(window.CHARACTER_DATA).forEach((character) => {
      state.socialPeople[character.id] = {
        ...character,
        ...(data.baseProfiles[character.id] ?? {}),
        occupation: data.baseProfiles[character.id]?.occupation ?? character.role,
      };
      const relation = state.relationships[character.id];
      relation.internalRelationValue = relation.value ?? 0;
      relation.relationStage = relation.internalRelationValue > 0 ? stageForValue(relation.internalRelationValue) : "陌生";
      relation.memories = relation.memories ?? [];
      relation.promises = relation.promises ?? [];
      relation.debts = relation.debts ?? [];
      relation.favors = relation.favors ?? [];
      relation.currentSituation = relation.currentSituation ?? "近况平稳";
      relation.lastEncounterMonth = relation.lastEncounterMonth ?? null;
      relation.availableEventLines = relation.availableEventLines ?? [];
    });
    state.socialState = {
      knownIds: [], newPeopleByYear: {}, tags: [], tagScores: {}, promises: [],
      eventRecords: {}, pendingEvents: [], proposalOccurred: false,
      lastIntroductionMonth: -9999,
      nextGrowthMonth: 12 + Math.floor(Math.random() * 7),
      ...state.socialState,
    };
    Object.values(state.relationships).forEach((relation) => {
      if (relation.internalRelationValue > 0 || relation.sharedEvents.length) markKnown(state, relation.characterId);
    });
    migrateProfiles(state);
  }

  function getPerson(state, personId) {
    return state.socialPeople?.[personId] ?? window.CHARACTER_DATA[personId] ?? null;
  }

  function ensureProfile(person) {
    if (!person) return null;
    person.traits ??= (person.tags ?? ["务实"]).filter((tag) => window.PERSONALITY_DATA.definitions.some((entry) => entry.name === tag)).slice(0, 2);
    person.revealedTraits ??= [];
    window.PersonalityEngine?.ensure(person, person.id ?? person.name ?? "旧识");
    person.abilities ??= /先生|同窗|书/.test(person.occupation ?? "") ? { intellect: 26, diligence: 20 }
      : /商|账|伙计/.test(person.occupation ?? "") ? { commerce: 26, diligence: 20 }
        : /农|田|木匠/.test(person.occupation ?? "") ? { farming: 24, diligence: 24 }
          : { charm: 22, diligence: 20 };
    person.gender = person.gender === "男" ? "male" : person.gender === "女" ? "female" : person.gender;
    if (["male", "female"].includes(person.gender) && !window.AvatarSystem.avatarBelongsToGender(person.gender, person.avatarId)) {
      person.avatarId = window.AvatarSystem.randomAvatar(person.gender)?.id ?? null;
    }
    return person;
  }

  function migrateProfiles(state) {
    state.socialState ??= { knownIds: [], eventRecords: {}, pendingEvents: [], promises: [] };
    state.socialState.knownIds = Array.isArray(state.socialState.knownIds) ? state.socialState.knownIds : [];
    state.socialState.eventRecords ??= {};
    state.socialState.pendingEvents ??= [];
    state.socialState.promises ??= [];
    state.socialState.briefEncounters ??= {};
    state.socialState.knownIds = [...new Set(state.socialState.knownIds.filter(id => id !== "protagonist" && state.relationships?.[id] && (state.socialPeople?.[id] || window.CHARACTER_DATA?.[id])))];
    for (const [id, relation] of Object.entries(state.relationships ?? {})) {
      if (id !== "protagonist" && (state.socialPeople?.[id] || window.CHARACTER_DATA?.[id])
          && ((relation.value ?? 0) > 0 || relation.memories?.length || relation.sharedEvents?.length || id === state.spouseId)) markKnown(state, id);
    }
    state.socialState.pendingMatchmakerInquiry = Array.isArray(state.socialState.pendingMatchmakerInquiry) ? state.socialState.pendingMatchmakerInquiry : [];
    Object.values(state.socialPeople ?? {}).forEach(ensureProfile);
    Object.entries(state.relationships ?? {}).forEach(([id, relation]) => {
      if(id===state.spouseId){relation.stageOverride="伴侣";relation.relationStage="伴侣";relation.status="伴侣";}
      else if(id===state.familyState?.engagementPersonId){relation.stageOverride="订亲";relation.relationStage="订亲";relation.status="订亲";}
      relation.romanceInterest ??= ["有意之人", "订亲", "伴侣"].includes(relation.relationStage) ? data.config.romanceThreshold : 0;
      relation.romanceStatus ??= ["有意之人", "订亲", "伴侣"].includes(relation.relationStage) ? "mutual" : "unspoken";
      relation.romanceClosedUntil ??= 0;
      relation.romanceLastInteractionMonth ??= relation.romanceStatus === "mutual" ? (relation.lastEncounterMonth ?? nowMonth(state)) : -9999;
      relation.romanceSceneCount ??= 0;
      relation.romanceReplyDueMonth ??= null;
      relation.proposalReplyDueMonth ??= null;
    });
  }

  function findPersonIdByName(state, name) {
    return Object.values(state.socialPeople ?? {}).find((person) => person.name === name)?.id ?? null;
  }

  function markKnown(state, personId) {
    if (!state.socialState.knownIds.includes(personId)) state.socialState.knownIds.push(personId);
  }

  function syncRelationStage(state, personId) {
    const relation = state.relationships[personId];
    if (!relation) return null;
    const previousValue = relation.internalRelationValue ?? 0;
    relation.internalRelationValue = relation.value ?? previousValue;
    if (relation.internalRelationValue !== previousValue) relation.lastEncounterMonth = nowMonth(state);
    const legacyStatus = relation.status ?? "";
    if (legacyStatus.includes("伙伴")) relation.stageOverride = "合作伙伴";
    else if (legacyStatus.includes("知己")) relation.stageOverride = "知己";
    else if (legacyStatus.includes("竞争")) relation.stageOverride = "对手";
    else if (legacyStatus.includes("渐行渐远")) relation.stageOverride = "陌生";
    if (!relation.stageOverride) relation.relationStage = stageForValue(relation.internalRelationValue);
    else relation.relationStage = relation.stageOverride;
    relation.status = relation.relationStage;
    if (relation.internalRelationValue > 0 || relation.memories?.length) markKnown(state, personId);
    return relation.relationStage;
  }

  function knownPeople(state) {
    return state.socialState.knownIds
      .map((personId) => ({ person: getPerson(state, personId), relation: state.relationships[personId] }))
      .filter((entry) => entry.person && entry.relation && entry.relation.relationStage !== "陌生");
  }

  function canIntroduce(state) {
    const lastIntroductionMonth = Number.isFinite(state.socialState.lastIntroductionMonth)
      ? state.socialState.lastIntroductionMonth : -9999;
    return knownPeople(state).length < data.config.maxKnownPeople
      && (state.socialState.newPeopleByYear[state.demoYear] ?? 0) < data.config.maxNewPeoplePerYear
      && nowMonth(state) - lastIntroductionMonth >= data.config.newPersonCooldownMonths;
  }

  function phaseTriggerChance(state, phase) {
    const phaseKey = {
      year_start_events: "yearStart",
      midyear_events: "midyear",
      year_end_events: "yearEnd",
    }[phase];
    let chance = data.config.phaseEventChance[phaseKey] ?? 0;
    chance += data.config.focusChanceModifiers[state.annualFocus] ?? 0;
    chance += Math.min(0.075, knownPeople(state).length * data.config.knownPersonChanceBonus);
    Object.entries(data.config.branchFlagChanceBonus).forEach(([flag, bonus]) => {
      if (state.flags?.[flag]) chance += bonus;
    });
    const latestSocialChoice = Object.values(state.socialState.eventRecords ?? {})
      .sort((left, right) => (right.lastMonth ?? -1) - (left.lastMonth ?? -1))[0]?.lastChoice;
    chance += data.config.socialChoiceChanceModifiers[latestSocialChoice] ?? 0;
    if (state.socialState.promises.some((promise) => promise.status === "pending")) chance += 0.05;
    if (state.socialState.tags.includes("乡里可靠")) chance += 0.04;
    if (state.socialState.tags.includes("乐于助人") || state.socialState.tags.includes("重情")) chance += 0.03;
    if (state.socialState.tags.includes("容易失信")) chance -= 0.07;
    return Math.max(0.06, Math.min(data.config.phaseEventChanceCap, chance));
  }

  function recordIntroduction(state) {
    state.socialState.newPeopleByYear[state.demoYear] = (state.socialState.newPeopleByYear[state.demoYear] ?? 0) + 1;
    state.socialState.lastIntroductionMonth = nowMonth(state);
  }

  function introducePerson(state, templateId, initialValue = 1) {
    const template = data.peoplePool.find((person) => person.id === templateId);
    if (!template) return null;
    const wasKnown = state.socialState?.knownIds?.includes(template.id);
    if (!state.relationships[template.id] && !canIntroduce(state)) return null;
    state.socialPeople[template.id] = ensureProfile({ ...template, ...(state.socialPeople[template.id] ?? {}), role: template.occupation,
      age: state.socialPeople[template.id]?.age ?? template.age + Math.max(0, (state.age ?? 15) - 15) });
    state.socialPeople[template.id].knownSinceMonth = state.socialPeople[template.id].knownSinceMonth ?? nowMonth(state);
    state.socialPeople[template.id].birthMonth = state.socialPeople[template.id].birthMonth ?? nowMonth(state) - (state.socialPeople[template.id].age ?? state.age) * 12;
    if (!state.relationships[template.id]) {
      state.relationships[template.id] = {
        characterId: template.id, value: initialValue, internalRelationValue: initialValue,
        status: stageForValue(initialValue), relationStage: stageForValue(initialValue),
        owedFavor: false, agreements: [], resentments: [], sharedEvents: [], memories: [],
        promises: [], debts: [], favors: [], currentSituation: "刚刚与你相识",
        lastEncounterMonth: nowMonth(state), availableEventLines: [],
      };
      recordIntroduction(state);
    }
    markKnown(state, template.id);
    if (!wasKnown) window.NotificationEngine?.markRelationMet(state, template.id);
    return state.relationships[template.id];
  }

  function ensurePersonForName(state, name) {
    const existingId = findPersonIdByName(state, name);
    if (existingId) return existingId;
    if (!canIntroduce(state)) return knownPeople(state)[0]?.person.id ?? null;
    const id = `contact-${name.replace(/[^\p{L}\p{N}]/gu, "")}`;
    state.socialPeople[id] = ensureProfile({ id, name, gender: "未详", age: state.age + 5, occupation: "乡邻", tags: ["务实", "重情"], description: "在生活往来中逐渐熟悉的乡邻。", role: "乡邻" });
    state.relationships[id] = {
      characterId: id, value: 1, internalRelationValue: 1, status: "相识", relationStage: "相识",
      owedFavor: false, agreements: [], resentments: [], sharedEvents: [], memories: [], promises: [], debts: [], favors: [],
      currentSituation: "与你有过一次往来", lastEncounterMonth: nowMonth(state), availableEventLines: [],
    };
    recordIntroduction(state);
    markKnown(state, id);
    window.NotificationEngine?.markRelationMet(state, id);
    return id;
  }

  function changeRelation(state, personId, delta, overrideStage = null) {
    const relation = state.relationships[personId];
    if (!relation) return null;
    const wasKnown = state.socialState?.knownIds?.includes(personId);
    const before = relation.relationStage ?? stageForValue(relation.value ?? 0);
    relation.internalRelationValue = clampRelation((relation.internalRelationValue ?? relation.value ?? 0) + delta);
    relation.value = relation.internalRelationValue;
    if (overrideStage) { relation.stageOverride = overrideStage; relation.relationStage = overrideStage; }
    else if (state.spouseId===personId || state.familyState?.engagementPersonId===personId) {
      relation.stageOverride=state.spouseId===personId?"伴侣":"订亲";
      relation.relationStage=relation.stageOverride;
    } else { delete relation.stageOverride; relation.relationStage = stageForValue(relation.internalRelationValue); }
    relation.status = relation.relationStage;
    relation.lastEncounterMonth = nowMonth(state);
    state.relationshipHearts ??= {};
    state.relationshipHearts[personId] = window.FamilyLife?.relationshipValueToHearts(relation.value) ?? 0;
    if (relation.internalRelationValue > 0) markKnown(state, personId);
    if (!wasKnown && state.socialState?.knownIds?.includes(personId)) window.NotificationEngine?.markRelationMet(state, personId);
    return { before, after: relation.relationStage };
  }

  function addMemory(state, personId, memoryId, text, importance = 1) {
    const relation = state.relationships[personId];
    if (!relation) return;
    relation.memories = relation.memories ?? [];
    if (!relation.memories.some((memory) => memory.id === memoryId)) {
      relation.memories.push({ id: memoryId, text, month: nowMonth(state), year: state.demoYear, importance });
      relation.memories.sort((a, b) => b.importance - a.importance || b.month - a.month);
      relation.memories = relation.memories.slice(0, 8);
      const person = ensureProfile(state.socialPeople?.[personId]);
      if (importance >= 3 && person && (text.startsWith(person.name) || /^(他|她|对方)/.test(text))) {
        window.PersonalityEngine?.discover(person, text);
      }
    }
    markKnown(state, personId);
  }

  function addTagProgress(state, tag, amount = 1) {
    state.socialState.tagScores[tag] = (state.socialState.tagScores[tag] ?? 0) + amount;
    if (state.socialState.tagScores[tag] >= 2 && !state.socialState.tags.includes(tag)) {
      state.socialState.tags.push(tag);
      if (state.socialState.tags.length > data.config.maxSocialTags) state.socialState.tags.shift();
    }
  }

  function giveGift(state, personId, item) {
    const person = getPerson(state, personId);
    const relation = state.relationships[personId];
    if (!person || !relation || relation.relationStage === "陌生") return { ok: false, message: "目前没有合适的赠送对象。" };
    const preferred = item.preferredByTags?.some((tag) => person.tags?.includes(tag));
    const disliked = item.dislikedByTags?.some((tag) => person.tags?.includes(tag));
    const sickBonus = item.category === "medicine" && /病|伤|休养/.test(relation.currentSituation ?? "");
    state.giftHistory ??= [];
    const year = Math.floor(nowMonth(state) / 12);
    const previous = state.giftHistory.filter((entry) => entry.personId === personId && entry.year === year);
    const repeatedCategory = previous.filter((entry) => entry.category === item.category).length;
    const gains = data.config.relationGains;
    const baseDelta = sickBonus ? gains.important : preferred ? gains.preferredGift : gains.ordinaryGift;
    const traitBonus = person.traits?.includes("重情") && preferred ? window.PERSONALITY_DATA.preferredGiftBonus : 0;
    const traitPenalty = person.traits?.includes("多疑") && item.category === "gift" ? window.PERSONALITY_DATA.suspiciousGiftPenalty : 0;
    const delta = previous.length >= 2 || repeatedCategory ? gains.repeatedGift : disliked ? 0 : Math.max(0, baseDelta + traitBonus - traitPenalty);
    const stageChange = changeRelation(state, personId, delta);
    state.giftHistory.push({ personId, itemId: item.id, itemName: item.name, craftedBy: item.craftedBy ?? null, category: item.category, year, month: nowMonth(state) });
    addMemory(state, personId, `gift:${item.id}:${nowMonth(state)}`, `你曾赠送${item.name}`, preferred || sickBonus ? 3 : 2);
    relation.availableEventLines.push(...(item.unlockedEvents ?? []));
    let reaction = sickBonus ? `${person.name}正为病情发愁，这份药材来得正及时。`
      : preferred ? `${person.name}接过${item.name}，看得出这份礼物正合心意。`
        : disliked ? `${person.name}礼貌收下，却显得有些不自在，似乎担心你另有所求。`
          : `${person.name}收下${item.name}，认真向你道了谢。`;
    const visibleBehavior = {
      谨慎: "对方又仔细打听了礼物的来历。",
      重情: "对方说起你过去的帮助，显然一直记在心里。",
      多疑: "对方查问了几句，似乎仍有顾虑。",
      慷慨: "对方随即提出改日回赠一份心意。",
    };
    const hidden = previous.length === 0 && person.traits?.find((trait) => visibleBehavior[trait] && !person.revealedTraits?.includes(trait));
    const found = hidden ? window.PersonalityEngine?.discover(person, visibleBehavior[hidden]) : null;
    if (hidden) reaction += visibleBehavior[hidden];
    const repeatedText = delta === 0 && !disliked ? "相似的礼物送得多了，对方更在意你平时是否记得来往。" : "";
    return { ok: true, message: `${reaction}${repeatedText}${found ? ` 你发现${person.name}有${found}的一面。` : ""} 关系：${stageChange.before} → ${stageChange.after}。`, personId, stageChange };
  }

  function addPromise(state, personId, specification) {
    const promise = {
      promiseId: specification.promiseId ?? `promise-${personId}-${nowMonth(state)}`,
      personId, createdMonth: nowMonth(state), dueMonth: specification.dueMonth ?? nowMonth(state) + 12,
      description: specification.description, requiredResource: specification.requiredResource ?? {},
      currentBeat: 1, maxBeats: 3,
      status: "pending", fulfilledEffects: specification.fulfilledEffects ?? { relation: 2 },
      brokenEffects: specification.brokenEffects ?? { relation: -3 },
    };
    state.socialState.promises.push(promise);
    state.relationships[personId]?.promises.push(promise.promiseId);
    addMemory(state, personId, `made:${promise.promiseId}`, `你答应了：${promise.description}`, 3);
    return promise;
  }

  function buildPromiseEvent(state, promise) {
    const person = getPerson(state, promise.personId);
    const cost = promise.requiredResource.moneyWen ?? 0;
    return {
      id: `promise-due-${promise.promiseId}`, category: "旧约到期", title: "答应过的事到了时候",
      description: `${person.name}记得你先前答应“${promise.description}”。如今约定的日子已经到了。`,
      currentBeat: promise.currentBeat, maxBeats: promise.maxBeats, followUpDelay: 6, resolved: false,
      displayMode: "important",
      options: [
        { id: "fulfill-promise", label: cost ? `履行承诺（${window.MoneyUtils.formatWen(cost)}）` : "履行承诺", conditions: { minStats: { money: cost / 1000 } }, result: "你按约办妥了这件事，没有让对方空等。", effects: {}, specialAction: { type: "social-promise", resolution: "fulfilled", promiseId: promise.promiseId } },
        ...(promise.currentBeat < promise.maxBeats ? [{ id: "extend-promise", label: "请求延期半年", result: "你坦白眼下的难处，希望再宽限半年。", effects: {}, specialAction: { type: "social-promise", resolution: "extended", promiseId: promise.promiseId } }] : []),
        { id: "explain-promise", label: "解释困难，另想办法补偿", result: "你没有装作忘记，而是说明实情并提出补偿。", effects: {}, specialAction: { type: "social-promise", resolution: "explained", promiseId: promise.promiseId } },
        { id: "break-promise", label: "违背承诺", result: "约定没有兑现，对方也记住了这次失信。", effects: {}, specialAction: { type: "social-promise", resolution: "broken", promiseId: promise.promiseId } },
      ],
      schedulerMeta: { type: "social", primaryTag: "承诺", variantId: promise.promiseId, participant: person.name, participantId: person.id },
    };
  }

  function buildGrowthEvent(state, pending) {
    const person = getPerson(state, pending.personId);
    return {
      id: pending.id, category: "故人近况", title: `${person.name}的消息`, description: pending.text,
      currentBeat: 1, maxBeats: 1, followUpDelay: 0, resolved: false,
      displayMode: "inline",
      options: [{ id: "note-growth", label: "记下这则消息", result: "对方也在自己的生活里继续向前。", effects: {} }],
      schedulerMeta: { type: "social", primaryTag: "人物", variantId: "growth", participant: person.name, participantId: person.id },
    };
  }

  function buildDebtEvent(state, personId, debt) {
    const person = getPerson(state, personId);
    const relation = state.relationships[personId];
    const repayChance = Math.min(0.9, 0.58 + Math.max(0, relation.internalRelationValue) * 0.04);
    const canRepay = debt.beat >= 3 || Math.random() < repayChance;
    return {
      id: `loan-result-${debt.debtId}-${debt.beat}`, category: "旧账回响", title: `${person.name}来谈借款`,
      description: canRepay ? `${person.name}按约登门，带来了借款和一份薄礼。` : `${person.name}没能按期凑齐借款，希望你再宽限半年。`,
      currentBeat: debt.beat, maxBeats: 3, followUpDelay: 6, resolved: canRepay || debt.beat >= 3,
      options: canRepay ? [
        { id: "debt-accept", label: "收下归还的借款", result: "借据就此结清，对方也记得你当初的帮助。", effects: {}, specialAction: { type: "social-debt", resolution: "repaid", personId, debtId: debt.debtId } },
      ] : [
        { id: "debt-extend", label: "再宽限半年", result: "你把归还日期往后延了半年。", effects: {}, specialAction: { type: "social-debt", resolution: "extended", personId, debtId: debt.debtId } },
        { id: "debt-partial", label: "先收一半，其余作罢", result: "你收回部分钱，也结束了这笔长期牵挂。", effects: {}, specialAction: { type: "social-debt", resolution: "partial", personId, debtId: debt.debtId } },
        { id: "debt-forgive", label: "免去这笔借款", result: "你免去旧账，对方一时说不出话来。", effects: {}, specialAction: { type: "social-debt", resolution: "forgiven", personId, debtId: debt.debtId } },
      ],
      schedulerMeta: { type: "social", primaryTag: "人物", variantId: "loan-result", participant: person.name, participantId: person.id },
    };
  }

  function nextDueStageEvent(state) {
    const promise = state.socialState.promises.find((entry) => entry.status === "pending" && entry.dueMonth <= nowMonth(state));
    if (promise) return buildPromiseEvent(state, promise);
    for (const relation of Object.values(state.relationships)) {
      const debt = relation.debts?.find((entry) => entry.status === "pending" && entry.dueMonth <= nowMonth(state));
      if (debt) return buildDebtEvent(state, relation.characterId, debt);
    }
    const proposalReply = Object.entries(state.relationships ?? {}).find(([, relation]) => relation.romanceStatus === "mutual" && (relation.proposalReplyDueMonth ?? Infinity) <= nowMonth(state));
    if (proposalReply) return buildProposal(state, data.events.find(entry => entry.id === "social-proposal"), proposalReply[0]);
    const reply = Object.entries(state.relationships ?? {}).find(([, relation]) => relation.romanceStatus === "considering" && (relation.romanceReplyDueMonth ?? Infinity) <= nowMonth(state));
    if (reply) return buildRomanceReply(state, reply[0]);
    const inquiry = state.socialState.pendingMatchmakerInquiry?.find(entry => entry.dueMonth <= nowMonth(state) && !entry.delivered);
    if (inquiry) return buildMatchmakerFollowUp(state, inquiry.personId);
    const pending = state.socialState.pendingEvents.shift();
    return pending ? buildGrowthEvent(state, pending) : null;
  }

  function advanceTime(state, random = Math.random) {
    const elapsed = nowMonth(state);
    if (elapsed < state.socialState.nextGrowthMonth) return;
    const known = knownPeople(state);
    if (known.length && random() < 0.72) {
      const selected = known[Math.floor(random() * known.length)];
      const pool = data.growthByOccupation[selected.person.occupation] ?? data.growthByOccupation.乡邻;
      const change = pool[Math.floor(random() * pool.length)];
      selected.relation.currentSituation = change;
      selected.person.age = Number.isFinite(selected.person.birthMonth)
        ? Math.max(0, Math.floor((elapsed - selected.person.birthMonth) / 12))
        : selected.person.age + 1;
      state.socialState.pendingEvents.push({ id: `growth-${selected.person.id}-${elapsed}`, personId: selected.person.id, text: `你听说，${selected.person.name}${change}` });
    }
    state.socialState.nextGrowthMonth = elapsed + 12 + Math.floor(random() * 13);
  }

  function chooseNewPerson(state, focus, random) {
    const fixedCandidates = Object.values(state.socialPeople ?? {}).filter((person) =>
      window.CHARACTER_DATA[person.id]
      && state.relationships[person.id]?.relationStage === "陌生"
      && person.focuses?.includes(focus));
    const candidates = data.peoplePool.filter((person) => !state.relationships[person.id] && person.focuses.includes(focus));
    const fallback = data.peoplePool.filter((person) => !state.relationships[person.id]);
    if (fixedCandidates.length && random() < data.config.fixedCharacterEncounterChance) {
      return fixedCandidates[Math.floor(random() * fixedCandidates.length)];
    }
    const pool = candidates.length ? candidates : fallback;
    const metBefore = pool.filter(person => state.socialState?.briefEncounters?.[person.id] && nowMonth(state) - state.socialState.briefEncounters[person.id].lastMonth >= 3);
    if (metBefore.length && random() < .45) return metBefore[Math.floor(random() * metBefore.length)];
    return pool.length ? pool[Math.floor(random() * pool.length)] : null;
  }
  function meetingManner(person, asking = false) {
    const traits = [...(person.tags ?? []), ...(person.traits ?? [])];
    if (traits.includes("开朗")) return asking ? "笑着开口，把难处直说出来" : "笑着先向你打招呼";
    if (traits.includes("谨慎")) return asking ? "迟疑片刻，先把缘由讲清" : "先说明来意，才慢慢说起近况";
    if (traits.includes("内向")) return asking ? "轻声问你能否帮忙" : "轻声应答，听你说完才开口";
    if (traits.includes("直率")) return asking ? "直截了当地说出请求" : "直截了当地问起你的来意";
    if (traits.includes("势利")) return asking ? "先打量你的行装，再试探着开口" : "先打量你的行装，才谈起眼前的事";
    if (traits.includes("温和")) return asking ? "温声解释难处，不催你答应" : "温声向你问好";
    if (traits.includes("务实")) return asking ? "停下手里的活，直说眼前难处" : "一边忙手里的活，一边与你说话";
    return asking ? "略有些不好意思地开口" : "带着笑意向你点头";
  }

  function eventRecord(state, eventId) {
    return state.socialState.eventRecords[eventId] ?? { count: 0, lastMonth: -Infinity, currentBeat: 0, resolved: true };
  }

  function romanceCandidates(state, ready = false) {
    return knownPeople(state).filter(({ person, relation }) => {
      const knownMonths = nowMonth(state) - (person.knownSinceMonth ?? 0);
      const memories = (relation.memories ?? []).filter(memory => memory.month >= nowMonth(state) - 48);
      const eligible = state.age >= 21 && currentPersonAge(state, person) >= data.config.adultAge
        && knownMonths >= 12 && !state.spouseId && person.status !== "partnered"
        && !["对手", "仇怨", "陌生"].includes(relation.relationStage)
        && nowMonth(state) >= (relation.romanceClosedUntil ?? 0)
        && (ready && relation.romanceStatus === "mutual" || memories.length >= 2)
        && (relation.romanceLastInteractionMonth ?? -9999) >= nowMonth(state) - 18;
      return eligible && (ready
        ? relation.romanceStatus === "mutual" && (relation.romanceInterest ?? 0) >= data.config.romanceThreshold
        : relation.romanceStatus === "unspoken" && (relation.romanceInterest ?? 0) >= data.config.romanceThreshold
          && (relation.romanceSceneCount ?? 0) >= 2);
    });
  }
  function interactionCandidates(state) {
    return knownPeople(state).filter(({ person, relation }) => state.age >= 21 && currentPersonAge(state, person) >= data.config.adultAge
      && !state.spouseId && person.status !== "partnered" && !["对手", "仇怨", "陌生"].includes(relation.relationStage)
      && relation.romanceStatus === "unspoken" && nowMonth(state) - (person.knownSinceMonth ?? 0) >= 3);
  }

  function eligibleEvent(definition, state, phase) {
    const record = eventRecord(state, definition.id);
    if (!definition.phases.includes(phase) || record.count >= definition.demoMaxOccurrences || nowMonth(state) - record.lastMonth < definition.cooldownMonths) return false;
    if (definition.id === "social-meeting" && !canIntroduce(state)) return false;
    if (definition.id === "social-theft" && (state.moneyWen < 4000 || state.socialState.theftOccurred)) return false;
    if (definition.id === "social-romance-interaction") return interactionCandidates(state).length > 0;
    if (definition.id === "social-proposal") {
      if (state.age < 21 || state.spouseId) return false;
      return romanceCandidates(state, true).length > 0;
    }
    if (definition.id === "social-romance-moment") return state.age >= 21 && !state.spouseId && romanceCandidates(state).length > 0;
    if (definition.id === "social-matchmaker") return state.age >= 21 && !state.spouseId && canIntroduce(state)
      && data.peoplePool.some((person) => !state.relationships[person.id] && !state.flags?.[`matchmaker-declined:${person.id}`] && person.age + Math.max(0, state.age - 15) >= data.config.adultAge);
    if (definition.id === "social-help-request" && !knownPeople(state).length && !canIntroduce(state)) return false;
    return true;
  }

  function socialEventBase(definition, participant = null) {
    return {
      id: definition.id, category: "人物与乡里", title: definition.title,
      currentBeat: 1, maxBeats: definition.maxBeats, followUpDelay: 0, resolved: false,
      displayMode: ["social-theft", "social-proposal"].includes(definition.id) ? "important" : "inline",
      personProfileId: participant?.id ?? null,
      schedulerMeta: { type: "social", primaryTag: "社会", variantId: "default", participant: participant?.name ?? null, participantId: participant?.id ?? null },
    };
  }

  function buildMeeting(state, definition, random) {
    const person = chooseNewPerson(state, state.annualFocus, random);
    if (!person) return null;
    state.socialPeople[person.id] ??= ensureProfile({ ...person });
    const location = /书|先生|文书/.test(person.occupation ?? "") ? "书院门口" : /商|伙计/.test(person.occupation ?? "") ? "市集货棚" : /农|田/.test(person.occupation ?? "") ? "田间水渠" : /木匠/.test(person.occupation ?? "") ? "村口院墙旁" : state.annualFocus === "trade" ? "商路驿亭" : "节庆街口";
    const manner = meetingManner(person);
    const prior = state.socialState?.briefEncounters?.[person.id];
    const intro = prior ? `你认出上次在${prior.place}擦肩而过的${person.name}。` : `你在${location}遇见${person.name}，对方是${person.occupation ?? "乡邻"}。`;
    const standing = state.careerId && (window.CareerEngine?.careers.find(job => job.id === state.careerId)?.monthlyIncome ?? 0) >= 3000
      ? `对方听说你现任${state.careerIdentity}，说话显得郑重。` : '';
    const helpLabel = /书|先生|文书/.test(person.occupation ?? "") ? "帮忙整理散落的书页" : /商|伙计/.test(person.occupation ?? "") ? "帮忙核对手边货单" : /木匠/.test(person.occupation ?? "") ? "帮忙扶稳木架" : "帮忙清理眼前水渠";
    return {
      ...socialEventBase(definition, person), description: `${intro}${manner}。${standing}${state.identityKey === "merchant-branch" ? "你正留意往来生意，便多听了两句。" : state.identityKey === "freeholder" ? "你刚从家田回来，恰好停下脚步。" : ""}`,
      options: [
        { id: "meet-talk", label: "主动结交，互通姓名", result: "你们从眼前的小事聊起，彼此留下了姓名。", effects: {}, specialAction: { type: "social-meet", personId: person.id, delta: 2, memory: `初遇时在${location}主动攀谈` } },
        { id: "meet-help", label: helpLabel, result: "你先把眼前难处处理好，对方认真记下了这份善意。", effects: {}, specialAction: { type: "social-meet", personId: person.id, delta: 2, memory: `初遇时在${location}提供帮助`, helpful: true } },
        { id: "meet-polite", label: "礼貌寒暄几句", result: "你们互通姓名，没有贸然深交。", effects: {}, specialAction: { type: "social-meet", personId: person.id, delta: 1, memory: `初遇时在${location}礼貌相待` } },
        ...(standing ? [{ id: 'meet-standing', label: `以${state.careerIdentity}身份听取来意`, result: '你先问清对方眼下的事，再留下方便联系的姓名。', effects: {}, specialAction: { type: 'social-meet', personId: person.id, delta: 1, memory: `初遇时以${state.careerIdentity}身份听取来意` } }] : []),
        { id: "meet-ignore", label: "今日先不深交", result: "你们擦肩而过，还没有正式结识。", effects: {}, specialAction: { type: "social-brief-encounter", personId: person.id, place: location } },
      ],
    };
  }

  function buildFestival(state, definition, random) {
    const known = knownPeople(state);
    const participant = known.length ? known[Math.floor(random() * known.length)].person : chooseNewPerson(state, state.annualFocus, random);
    if (!participant) return null;
    const isKnown = known.some(({ person }) => person.id === participant.id);
    if (!isKnown) state.socialPeople[participant.id] ??= ensureProfile({ ...participant });
    const craftedGift = isKnown ? [...(state.giftHistory ?? [])].reverse()
      .find(entry => entry.personId === participant.id && entry.craftedBy === state.name) : null;
    const giftEcho = craftedGift ? `对方仍带着你亲手做的${craftedGift.itemName}，说用着很合心意。` : '';
    return {
      ...socialEventBase(definition, participant),
      description: `${["灯会", "庙会", "中秋小集"][Math.floor(random() * 3)]}上人声正盛，你${isKnown ? `遇见了${participant.name}` : `在一处摊位前遇见${participant.name}，得知对方在做${participant.occupation ?? "乡里营生"}`}。${giftEcho}不远处还有个孩子正着急寻找家人。`,
      options: [
        { id: "festival-together", label: isKnown ? "邀对方同行逛一程" : "自然地攀谈几句", result: "热闹的街市让谈话轻松了许多。", effects: {}, specialAction: { type: "social-meet", personId: participant.id, delta: 2, memory: "曾在节庆中一同游逛" } },
        { id: "festival-help", label: "先帮助走失的孩子", result: "你陪孩子找到家人，旁人也记住了你的热心。", effects: { stats: { reputation: 1 } }, specialAction: { type: "social-meet", personId: participant.id, delta: 1, memory: "节庆时一同帮助过走失者", helpful: true } },
        { id: "festival-news", label: "在摊边听听外地消息", result: "你没有久留，却听到几条可能有用的消息。", effects: { stats: { connections: 1 } }, specialAction: { type: "social-meet", personId: participant.id, delta: 1, memory: "节庆时交换过消息" } },
        { id: "festival-leave", label: "不凑热闹，早些回家", result: "你避开拥挤，把时间留给家中事务。", effects: {}, ...(!isKnown ? { specialAction: { type: "social-brief-encounter", personId: participant.id, place: "节庆摊位" } } : {}) },
      ],
    };
  }

  function buildHelpRequest(state, definition, random) {
    const known = knownPeople(state);
    const troubled = known.filter(({ relation }) => /亏|难|损|病|受阻|犯愁/.test(relation.currentSituation ?? ""));
    const candidatePool = troubled.length ? troubled : known;
    const participant = candidatePool.length ? candidatePool[Math.floor(random() * candidatePool.length)].person : chooseNewPerson(state, state.annualFocus, random);
    if (!participant) return null;
    if (!known.some(({ person }) => person.id === participant.id)) {
      state.socialPeople[participant.id] ??= ensureProfile({ ...participant });
      const place = /木匠/.test(participant.occupation ?? "") ? "村口新修的院墙旁" : /农|田/.test(participant.occupation ?? "") ? "田间水渠边" : /商|伙计/.test(participant.occupation ?? "") ? "市集货棚前" : "书院外的石阶旁";
      const trouble = /木匠/.test(participant.occupation ?? "") ? "修整院墙时缺了几件趁手工具" : /农|田/.test(participant.occupation ?? "") ? "独自疏渠，眼看农时快到了" : /商|伙计/.test(participant.occupation ?? "") ? "一张货单与现货对不上" : "要替家里送一封急信，却不熟悉这条路";
      const manner = meetingManner(participant, true);
      const previous = state.socialState?.briefEncounters?.[participant.id];
      const event = socialEventBase(definition, participant);
      event.title = "路遇求助";
      event.schedulerMeta.variantId = "first-help";
      event.description = `${previous ? `你认出先前在${previous.place}遇过的` : `你在${place}遇到一位`}${participant.occupation ?? "乡邻"}${participant.name}。对方${trouble}，见你经过便${manner}，想请你搭把手。${state.identityKey === "freeholder" ? "你对附近田路尚算熟悉。" : ""}`;
      event.options = [
        { id: "first-help", label: "先帮对方解眼前难处", result: "你帮忙料理妥当，彼此也正式互通姓名。", effects: {}, specialAction: { type: "social-meet", personId: participant.id, delta: 2, memory: `初遇时在${place}帮过对方`, helpful: true } },
        { id: "first-introduce", label: "指一条可行的办法", result: "你说清能找到的人手和去处，对方记下了你的姓名。", effects: {}, specialAction: { type: "social-meet", personId: participant.id, delta: 1, memory: `初遇时在${place}提供线索` } },
        { id: "first-greet", label: "礼貌寒暄，改日再谈", result: "你们只互通姓名，往来留待以后。", effects: {}, specialAction: { type: "social-meet", personId: participant.id, delta: 1, memory: `初遇时在${place}礼貌寒暄` } },
        { id: "first-decline", label: "婉言说明无暇相助", result: "你说清了难处，尚未与对方正式结识。", effects: {}, specialAction: { type: "social-brief-encounter", personId: participant.id, place } },
      ];
      return event;
    }
    const relation = state.relationships[participant.id];
    const remembered = relation?.memories?.[0]?.text ?? relation?.currentSituation ?? "你们此前有过往来";
    return {
      ...socialEventBase(definition, participant),
      description: `${participant.name}登门求助。你还记得${remembered}；如今对方家中房屋受损，还差一笔修缮钱，希望听到你的答复。`,
      options: [
        { id: "help-now", label: "拿出 2 两相助", conditions: { minStats: { money: 2 } }, result: "你没有多问，把能拿出的帮助交到对方手中。", effects: {}, specialAction: { type: "social-help-now", personId: participant.id, costWen: 2000 } },
        { id: "help-promise", label: "答应明年再帮忙", result: "你把困难说在前面，也郑重定下明年的约定。", effects: {}, specialAction: { type: "social-make-promise", personId: participant.id, description: "拿出二千文帮助修房", costWen: 2000, dueAfterMonths: 12 } },
        { id: "help-introduce", label: "替对方介绍可靠工匠", result: "你没有直接出钱，而是帮忙找到了更省钱的办法。", effects: { stats: { connections: 1 } }, specialAction: { type: "social-relation", personId: participant.id, delta: 1, memory: "你曾替对方介绍工匠" } },
        { id: "help-decline", label: "说明自己无力相助", result: "你没有含糊许诺，只把实情说清楚。", effects: {}, specialAction: { type: "social-relation", personId: participant.id, delta: -1, memory: "对方求助时你选择了拒绝" } },
      ],
    };
  }

  function buildScam(state, definition) {
    return {
      ...socialEventBase(definition),
      description: "一名外地摊主拿出所谓前朝古物，声称转手便能翻倍。东西做得精巧，来历却说得含糊。",
      options: [
        { id: "scam-buy", label: "花 3 两买下试试", conditions: { minStats: { money: 3 } }, result: "东西很快被识破只是仿品，这次贪便宜让你付了学费。", effects: {}, specialAction: { type: "social-scam", outcome: "bought", costWen: 3000 } },
        { id: "scam-question", label: "追问来历和凭据", result: "几个具体问题便让摊主露了怯，他匆匆收摊离开。", effects: { stats: { intellect: 1 } }, specialAction: { type: "social-scam", outcome: "questioned" } },
        { id: "scam-ask-friend", label: "请熟人帮忙掌眼", conditions: { minStats: { connections: 1 } }, result: "熟人一眼指出破绽，也提醒你真正的古物不会这样叫卖。", effects: { stats: { commerce: 1 } }, specialAction: { type: "social-scam", outcome: "checked" } },
        { id: "scam-leave", label: "不碰来历不明的东西", result: "你没有被催促和围观动摇，转身离开了摊位。", effects: {}, specialAction: { type: "social-scam", outcome: "left" } },
      ],
    };
  }

  function buildTheft(state, definition) {
    const ratio = 0.08 + Math.random() * 0.07;
    const lossWen = Math.min(5000, Math.max(500, Math.round(state.moneyWen * ratio)), Math.max(500, Math.round(state.moneyWen * 0.4)));
    const companion = knownPeople(state).sort((a, b) => b.relation.internalRelationValue - a.relation.internalRelationValue)[0]?.person ?? null;
    return {
      ...socialEventBase(definition, companion), socialContext: { lossWen, companionId: companion?.id ?? null },
      description: `你从集市回家，摸向钱袋时才发现系绳已经被割断，里面少了 ${window.MoneyUtils.formatWen(lossWen)}。`,
      options: [
        { id: "theft-search", label: "立刻回头寻找", result: "你沿原路追查，在巷口看到一个神色慌张的少年。", effects: {}, specialAction: { type: "social-theft-start", pursue: "search" } },
        { id: "theft-report", label: "报给市集管事", result: "管事封住几个出口，并让人留意可疑的钱袋。", effects: {}, specialAction: { type: "social-theft-start", pursue: "report" } },
        ...(companion ? [{ id: "theft-companion", label: `请${companion.name}一同寻找`, result: `${companion.name}与你分头追查，很快发现了一点线索。`, effects: {}, specialAction: { type: "social-theft-start", pursue: "companion" } }] : []),
        { id: "theft-accept", label: "自认倒霉，先回家", result: "你没有继续追查，只把这次损失记在心里。", effects: {}, specialAction: { type: "social-theft-start", pursue: "none" } },
      ],
    };
  }

  function buildRomanceInteraction(state, definition, random) {
    const pool = interactionCandidates(state);
    const { person } = pool[Math.floor(random() * pool.length)];
    const scenes = window.RomanceScenes.scenes;
    const scene = scenes[Math.floor(random() * scenes.length)];
    const line = scene.lines[Math.floor(random() * scene.lines.length)].replaceAll('{name}', person.name);
    return { ...socialEventBase(definition, person),
      title: scene.title, description: `${line}${window.RomanceScenes.voice(person)}`,
      options: [
        { id: 'scene-join', label: '欣然赴约', result: '你们把这段时光认真过完。', effects: {}, specialAction: { type: 'social-romance-scene', personId: person.id, sceneId: scene.id, memory: scene.memory, response: 'join' } },
        { id: 'scene-gift', label: '带上一份小礼物', result: '你带了件小物，对方郑重收下。', effects: {}, specialAction: { type: 'social-romance-scene', personId: person.id, sceneId: scene.id, memory: scene.memory, response: 'gift' } },
        { id: 'scene-friends', label: '邀请其他朋友同行', result: '几个人一路说笑，彼此相处得很自在。', effects: {}, specialAction: { type: 'social-romance-scene', personId: person.id, sceneId: scene.id, memory: scene.memory, response: 'friends' } },
        { id: 'scene-decline', label: '婉言推辞', result: '你说明了眼下的安排，对方没有勉强。', effects: {}, specialAction: { type: 'social-romance-scene', personId: person.id, sceneId: scene.id, memory: scene.memory, response: 'decline' } },
      ] };
  }
  function buildRomanceMoment(state, definition, random) {
    const options = romanceCandidates(state);
    const { person, relation } = options[Math.floor(random() * options.length)];
    const shared = relation.memories?.find(memory => /一起|一同|帮助|探望|赠送|逛过/.test(memory.text))?.text ?? relation.memories?.[0]?.text;
    return { ...socialEventBase(definition, person),
      description: `灯会散场，${person.name}在河边停下脚步，提起“${shared}”。${window.RomanceScenes.voice(person)}又犹豫片刻，问以后能否以不同于普通朋友的身份相见。`,
      options: [
        { id: 'romance-respond', label: '愿意试着相处', result: '你们约定慢慢了解彼此。', effects: {}, specialAction: { type: 'social-romance', personId: person.id, resolution: 'respond' } },
        { id: 'romance-consider', label: '希望再考虑一段时间', result: '你认真说需要时间，对方愿意等一个答复。', effects: {}, specialAction: { type: 'social-romance', personId: person.id, resolution: 'consider' } },
        { id: 'romance-friend', label: '更愿意保持朋友关系', result: '对方接受了你的界限，往来仍可继续。', effects: {}, specialAction: { type: 'social-romance', personId: person.id, resolution: 'friends' } },
        { id: 'romance-special', label: person.tags?.includes('爱书') ? '约在书坊再谈' : '下次一起把未完的事做好', result: '你给了一个只属于你们的回答。', effects: {}, specialAction: { type: 'social-romance', personId: person.id, resolution: 'respond' } },
      ] };
  }
  function buildRomanceReply(state, personId) {
    const person = getPerson(state, personId), relation = state.relationships[personId];
    const memory = relation.memories?.[0]?.text ?? '上次未说完的话';
    return { id: `romance-reply:${personId}:${relation.romanceReplyDueMonth}`, category: '一封回音', title: `${person.name}等你的答复`, personProfileId: personId,
      description: `${person.name}送来短笺，提起“${memory}”，问你如今是否愿意继续相处。`,
      options: [
        { id: 'reply-yes', label: '愿意试着相处', result: '你给出了认真答复。', effects: {}, specialAction: { type: 'social-romance', personId, resolution: 'respond' } },
        { id: 'reply-friend', label: '仍以朋友相待', result: '你们把心意说清，友情仍在。', effects: {}, specialAction: { type: 'social-romance', personId, resolution: 'friends' } },
      ], schedulerMeta: { type: 'social', primaryTag: '人物', participant: person.name, participantId: personId } };
  }

  function buildMatchmaker(state, definition, random) {
    const pool = data.peoplePool.filter((person) => !state.relationships[person.id] && !state.flags?.[`matchmaker-declined:${person.id}`]
      && person.age + Math.max(0, state.age - 15) >= data.config.adultAge);
    const template = pool[Math.floor(random() * pool.length)];
    if (!template) return null;
    const person = ensureProfile({ ...template, age: template.age + Math.max(0, state.age - 15) });
    const abilityLabels = { intellect: "才学", commerce: "经商", farming: "务农", diligence: "勤勉", charm: "魅力" };
    state.socialPeople[person.id] ??= person;
    return {
      ...socialEventBase(definition, person),
      description: `媒人递来名帖：${person.name}，${person.gender === "male" ? "男" : "女"}，${person.age}岁，${person.occupation}。家况：${person.familySituation ?? "尚待核实"}；已知性格：${person.revealedTraits?.join("、") || "未详"}；能力：${Object.entries(person.abilities ?? {}).map(([key,value]) => `${abilityLabels[key] ?? key} ${value}`).join("、") || "未详"}；乡里评价：${person.socialStanding ?? "仍待打听"}。`,
      options: [
        { id: "match-meet", label: `与${person.name}见面，听对方亲自说`, result: `你见到了${person.name}，双方约定先从相识做起。`, effects: {}, specialAction: { type: "social-matchmaker", personId: person.id, resolution: "meet" } },
        { id: "match-inquire", label: "请媒人说明对方近况", result: `媒人说起${person.name}眼下的营生与家况，提醒你仍需亲自核实。`, effects: {}, specialAction: { type: "social-matchmaker", personId: person.id, resolution: "inquire" } },
        { id: "match-decline", label: "婉拒这次介绍", result: "媒人收起名帖，这次介绍就此结束。", effects: {}, specialAction: { type: "social-matchmaker", personId: person.id, resolution: "decline" } },
      ],
    };
  }

  function buildProposal(state, definition, preferredId = null) {
    const candidates = romanceCandidates(state, true);
    const candidate = candidates.find(entry => entry.person.id === preferredId)
      ?? candidates.sort((a, b) => (b.relation.romanceInterest ?? 0) - (a.relation.romanceInterest ?? 0))[0];
    if (!candidate) return null;
    return {
      ...socialEventBase(definition, candidate.person),
      description: `${candidate.person.name}送来一封短笺，提起“${candidate.relation.memories?.[0]?.text ?? "上回的同行"}”。两家的住处和日后家计尚要谈清，对方问你愿不愿意一同面对。`,
      options: [
        { id: "proposal-consider", label: "愿意进一步了解", result: "你没有立刻谈婚事，只答应让彼此多走近一步。", effects: {}, specialAction: { type: "social-proposal", personId: candidate.person.id, resolution: "consider" } },
        { id: "proposal-family", label: "先询问对方家庭情况", result: "你认真问清双方家庭和未来打算，没有草率答应。", effects: {}, specialAction: { type: "social-proposal", personId: candidate.person.id, resolution: "ask" } },
        { id: "proposal-delay", label: "暂缓决定", result: "你说明眼下仍有未完的家事，希望以后再谈。", effects: {}, specialAction: { type: "social-proposal", personId: candidate.person.id, resolution: "delay" } },
        { id: "proposal-decline", label: "婉言谢绝", result: "你把话说得清楚，也尽量没有伤及对方体面。", effects: {}, specialAction: { type: "social-proposal", personId: candidate.person.id, resolution: "decline" } },
      ],
    };
  }

  function buildMatchmakerFollowUp(state, personId) {
    const person = state.socialPeople[personId];
    if (!person) return null;
    return { id: `matchmaker-followup-${personId}`, category: "媒人回话", title: `${person.name}的近况`, currentBeat: 2, maxBeats: 2,
      personProfileId: personId, displayMode: "inline",
      description: `打听的人回来说明：${person.name}以${person.occupation}谋生；${person.familySituation ?? "家况尚待核实"}。乡邻说其${person.socialStanding ?? person.tags?.join("、") ?? "做事稳妥"}，尚无婚约。此番消息有具体来处，见面后仍可亲自判断。`,
      options: [
        { id: "match-follow-meet", label: "约见本人，亲自了解", result: `你与${person.name}见了一面，先从相识开始。`, effects: {}, specialAction: { type: "social-matchmaker", personId, resolution: "meet" } },
        { id: "match-follow-decline", label: "听完后婉拒", result: "你请媒人转达谢意，这次介绍到此为止。", effects: {}, specialAction: { type: "social-matchmaker", personId, resolution: "decline" } },
      ], schedulerMeta: { type: "social", primaryTag: "社会", variantId: "matchmaker-followup", participant: person.name, participantId: personId } };
  }

  function selectEvent(state, phase, random = Math.random) {
    const eligible = data.events.filter((definition) => eligibleEvent(definition, state, phase));
    if (!eligible.length) return null;
    const weighted = eligible.map((definition) => {
      let weight = definition.baseWeight;
      if (definition.id === "social-meeting" && canIntroduce(state)) weight *= 1.2;
      if (definition.id === "social-festival" && [1, 2, 8, 9].includes(state.economy.calendar.month)) weight *= 1.8;
      if (definition.id === "social-proposal" && state.annualFocus === "community") weight *= 1.7;
      if (definition.id === "social-scam" && state.annualFocus === "trade") weight *= 1.25;
      return { definition, weight };
    });
    let roll = random() * weighted.reduce((sum, entry) => sum + entry.weight, 0);
    let selected = weighted.at(-1).definition;
    for (const entry of weighted) { roll -= entry.weight; if (roll <= 0) { selected = entry.definition; break; } }
    if (selected.id === "social-meeting") return buildMeeting(state, selected, random);
    if (selected.id === "social-festival") return buildFestival(state, selected, random);
    if (selected.id === "social-help-request") return buildHelpRequest(state, selected, random);
    if (selected.id === "social-scam") return buildScam(state, selected);
    if (selected.id === "social-theft") return buildTheft(state, selected);
    if (selected.id === "social-romance-interaction") return buildRomanceInteraction(state, selected, random);
    if (selected.id === "social-romance-moment") return buildRomanceMoment(state, selected, random);
    if (selected.id === "social-matchmaker") return buildMatchmaker(state, selected, random);
    return buildProposal(state, selected);
  }

  function buildTheftFollowUp(state, context) {
    return {
      id: "social-theft-followup", category: "失窃后续", title: "巷口的可疑身影",
      description: "巷口的少年攥着一个相似的钱袋。你没有时间做复杂调查，只能当场决定如何处理。",
      currentBeat: 2, maxBeats: 2, followUpDelay: 0, resolved: false, socialContext: context,
      displayMode: "important",
      options: [
        { id: "theft-stop", label: "当场拦住，要求归还", result: "你拦住对方并叫来旁人作证，能追回多少取决于此前留下的线索。", effects: {}, specialAction: { type: "social-theft-resolve", method: "stop" } },
        { id: "theft-follow", label: "悄悄跟上，确认去处", result: "你没有贸然动手，跟到僻静处才叫人截住。", effects: {}, specialAction: { type: "social-theft-resolve", method: "follow" } },
        { id: "theft-officer", label: "请巡街差役处理", result: "你把判断交给差役，避免了直接冲突。", effects: {}, specialAction: { type: "social-theft-resolve", method: "officer" } },
        { id: "theft-giveup", label: "线索不足，放弃追查", result: "你没有继续冒险，损失没能追回。", effects: {}, specialAction: { type: "social-theft-resolve", method: "giveup" } },
      ],
      schedulerMeta: { type: "social", primaryTag: "社会", variantId: "theft-followup", participant: null, participantId: context.companionId },
    };
  }

  function applyAction(state, action, event, random = Math.random) {
    if (!action) return { notices: [] };
    const notices = [];
    if (action.type === "social-participant-memory") {
      const personId = event.schedulerMeta.participantId ?? ensurePersonForName(state, event.schedulerMeta.participant ?? "一位乡邻");
      if (personId) {
        if (action.delta) changeRelation(state, personId, action.delta);
        addMemory(state, personId, `${event.id}:${event.currentBeat}:${action.memory}`, action.memory, 2);
        notices.push("这次回应已被对方记住。");
      }
    } else if (action.type === "social-found-property") {
      if (action.resolution === "returned") { addTagProgress(state, "乡里可靠", 2); addTagProgress(state, "乐于助人", 1); notices.push("乡里记住了你归还失物的举动。"); }
      else if (action.resolution === "held") notices.push("失物的后续线索仍被保留下来。");
      else { addTagProgress(state, "喜欢冒险", 1); notices.push("失主若再出现，可能记得这件事。"); }
    } else if (action.type === "social-loan" || action.type === "social-loan-small") {
      const personId = event.schedulerMeta.participantId ?? ensurePersonForName(state, event.schedulerMeta.participant ?? "一位乡邻");
      if (personId) {
        recordMoney(state, action.type === "social-loan" ? "借钱给亲友" : "借出少量钱财", -action.amountWen, "personal-loan");
        changeRelation(state, personId, 1);
        addMemory(state, personId, `loan:${nowMonth(state)}`, action.type === "social-loan" ? "困难时你曾借出一笔钱" : "困难时你曾借出少量钱", 3);
        if (action.type === "social-loan") {
          const debt = { debtId: `debt-${personId}-${nowMonth(state)}`, amountWen: action.amountWen, dueMonth: nowMonth(state) + action.dueAfterMonths, status: "pending", beat: 2 };
          state.relationships[personId].debts.push(debt);
          notices.push(`记下借款：约 ${action.dueAfterMonths} 个月后归还`);
        } else notices.push("对方记住了你在困难时的帮助。");
      }
    } else if (action.type === "social-debt") {
      const relation = state.relationships[action.personId];
      const debt = relation?.debts.find((entry) => entry.debtId === action.debtId);
      if (!debt) return { notices: ["这笔借款已经处理。"] };
      if (action.resolution === "repaid") {
        const returned = Math.round(debt.amountWen * 1.1); state.moneyWen += returned; syncMoney(state); debt.status = "repaid"; delete state.flags["open-personal-loan"];
        recordMoney(state, `${getPerson(state, action.personId).name}归还借款`, returned, "loan-result");
        changeRelation(state, action.personId, 1); addMemory(state, action.personId, `debt-repaid:${debt.debtId}`, "对方按约归还了借款", 3); notices.push(`收回 ${window.MoneyUtils.formatWen(returned)}`);
      } else if (action.resolution === "extended") {
        debt.beat = Math.min(3, debt.beat + 1); debt.dueMonth = nowMonth(state) + 6; changeRelation(state, action.personId, -1); notices.push("归还日期延后六个月。");
      } else if (action.resolution === "partial") {
        const returned = Math.round(debt.amountWen * 0.5); state.moneyWen += returned; syncMoney(state); debt.status = "partial"; delete state.flags["open-personal-loan"]; notices.push(`收回 ${window.MoneyUtils.formatWen(returned)}，其余不再追索。`);
        recordMoney(state, "收回部分借款", returned, "loan-result");
      } else {
        debt.status = "forgiven"; delete state.flags["open-personal-loan"]; changeRelation(state, action.personId, 2); addMemory(state, action.personId, `debt-forgiven:${debt.debtId}`, "你免去了对方无力归还的借款", 4); addTagProgress(state, "重情", 2); notices.push("这笔借款已经免去。");
      }
    } else if (action.type === "social-brief-encounter") {
      state.socialState.briefEncounters ??= {};
      const previous = state.socialState.briefEncounters[action.personId];
      state.socialState.briefEncounters[action.personId] = { count: (previous?.count ?? 0) + 1, lastMonth: nowMonth(state), place: action.place ?? "乡里" };
      notices.push("这次相遇已记下；尚未建立正式人物关系。");
    } else if (action.type === "social-meet") {
      const existed = Boolean(state.relationships[action.personId]);
      const wasKnown = state.socialState.knownIds.includes(action.personId);
      if (!existed) {
        if (!introducePerson(state, action.personId, action.delta)) return { notices: ["这次未能互通姓名，往后仍可能再见。"] };
      } else changeRelation(state, action.personId, action.delta);
      if (existed && !wasKnown && state.socialState.knownIds.includes(action.personId)) recordIntroduction(state);
      addMemory(state, action.personId, `${event.id}:${event.currentBeat}`, action.memory, action.delta >= 2 ? 2 : 1);
      if (action.helpful) addTagProgress(state, "乐于助人", 1);
      const person = getPerson(state, action.personId);
      notices.push(`人物关系：${person.name} · ${state.relationships[action.personId].relationStage}`);
    } else if (action.type === "social-relation") {
      if (!state.relationships[action.personId]) introducePerson(state, action.personId, 1);
      const change = changeRelation(state, action.personId, action.delta);
      addMemory(state, action.personId, `${event.id}:${event.currentBeat}`, action.memory, 2);
      notices.push(`关系：${change.before} → ${change.after}`);
    } else if (action.type === "social-help-now") {
      if (!state.relationships[action.personId]) introducePerson(state, action.personId, 1);
      state.moneyWen -= action.costWen; syncMoney(state);
      recordMoney(state, "帮助熟人", -action.costWen, "social-help");
      changeRelation(state, action.personId, 2); addMemory(state, action.personId, `help:${event.id}`, "困难时你曾立即出手相助", 3); addTagProgress(state, "乐于助人", 2);
      notices.push("获得人物记忆：困难时伸出援手");
    } else if (action.type === "social-make-promise") {
      if (!state.relationships[action.personId]) introducePerson(state, action.personId, 1);
      const promise = addPromise(state, action.personId, { description: action.description, dueMonth: nowMonth(state) + action.dueAfterMonths, requiredResource: { moneyWen: action.costWen } });
      notices.push(`立下承诺：${promise.description}`);
    } else if (action.type === "social-promise") {
      const promise = state.socialState.promises.find((entry) => entry.promiseId === action.promiseId);
      if (!promise) return { notices: ["这项承诺已经处理。"] };
      if (action.resolution === "fulfilled") {
        const promiseCost = promise.requiredResource.moneyWen ?? 0;
        state.moneyWen -= promiseCost; syncMoney(state); promise.status = "fulfilled";
        if (promiseCost) recordMoney(state, "履行承诺", -promiseCost, "promise");
        changeRelation(state, promise.personId, 1);
        const rep = window.ReputationEngine?.change(state, 1, "履行承诺", event.id); if (rep) notices.push(rep); addMemory(state, promise.personId, `fulfilled:${promise.promiseId}`, `你履行了“${promise.description}”`, 4); addTagProgress(state, "乡里可靠", 2); notices.push("承诺已经履行，对方会记得你的守信。");
      } else if (action.resolution === "extended") {
        promise.currentBeat += 1; promise.dueMonth = nowMonth(state) + 6; promise.status = "pending"; changeRelation(state, promise.personId, -1); notices.push("承诺延后六个月，关系略有动摇。");
      } else if (action.resolution === "explained") {
        promise.status = "explained"; changeRelation(state, promise.personId, state.charm >= 65 ? 0 : -1); addMemory(state, promise.personId, `explained:${promise.promiseId}`, "你未能履约，但认真解释了困难", 2); notices.push("对方接受了你的解释，承诺不再追索。");
      } else {
        promise.status = "broken";
        const rep = window.ReputationEngine?.change(state, -3, "违背承诺", event.id); if (rep) notices.push(rep);
        changeRelation(state, promise.personId, promise.brokenEffects.relation ?? -3); addMemory(state, promise.personId, `broken:${promise.promiseId}`, `你违背了“${promise.description}”`, 5); addTagProgress(state, "容易失信", 2); notices.push("承诺已经违背，这次失信会影响未来往来。");
      }
    } else if (action.type === "social-scam") {
      if (action.outcome === "bought") { state.moneyWen -= action.costWen; syncMoney(state); recordMoney(state, "误购仿古物", -action.costWen, "scam"); state.flags["bought-fake-antique"] = true; notices.push("损失 3,000 文"); }
      else { addTagProgress(state, "为人谨慎", action.outcome === "questioned" ? 2 : 1); notices.push("你避开了一次可疑交易。"); }
    } else if (action.type === "social-theft-start") {
      const loss = event.socialContext.lossWen;
      state.moneyWen = Math.max(0, state.moneyWen - loss); syncMoney(state); state.socialState.theftOccurred = true;
      recordMoney(state, "市集失窃", -loss, "theft");
      notices.push(`失去 ${window.MoneyUtils.formatWen(loss)}`);
      if (action.pursue !== "none") return { notices, followUp: buildTheftFollowUp(state, { ...event.socialContext, pursue: action.pursue }) };
      addTagProgress(state, "为人谨慎", 1);
    } else if (action.type === "social-theft-resolve") {
      const context = event.socialContext;
      let chance = 0.38 + Math.min(0.2, state.reputation * 0.01) + Math.min(0.15, state.connections * 0.03);
      if (context.pursue === "companion") chance += 0.18;
      if (state.socialState.tags.includes("为人谨慎")) chance += 0.12;
      if (action.method === "follow") chance += 0.1;
      if (action.method === "giveup") chance = 0;
      const roll = random(); const recoveredRatio = roll < chance * 0.55 ? 1 : roll < chance ? 0.5 : 0;
      const recovered = Math.round(context.lossWen * recoveredRatio);
      state.moneyWen += recovered; syncMoney(state);
      if (recovered) recordMoney(state, "追回失窃钱财", recovered, "theft-recovery");
      notices.push(recovered ? `追回 ${window.MoneyUtils.formatWen(recovered)}` : "钱财未能追回");
      addTagProgress(state, "为人谨慎", 1);
    } else if (action.type === 'social-romance-scene') {
      const relation = state.relationships[action.personId];
      if (!relation || relation.romanceStatus !== 'unspoken') return { notices: ['这次相处已经过去。'] };
      const responding = ['join', 'gift'].includes(action.response);
      changeRelation(state, action.personId, action.response === 'decline' ? 0 : 1);
      relation.romanceInterest = Math.max(0, Math.min(5, (relation.romanceInterest ?? 0) + (responding ? 1 : action.response === 'decline' ? -1 : 0)));
      relation.romanceSceneCount = (relation.romanceSceneCount ?? 0) + (responding ? 1 : 0);
      relation.romanceLastInteractionMonth = nowMonth(state);
      addMemory(state, action.personId, `romance-scene:${action.sceneId}:${nowMonth(state)}`, action.response === 'decline' ? `你婉拒了${action.memory}的邀请` : action.memory, responding ? 3 : 2);
      notices.push(responding ? '这次相处留下了新的心意。' : '这次往来已记在彼此心里。');
    } else if (action.type === "social-romance") {
      const relation = state.relationships[action.personId];
      const person = getPerson(state, action.personId);
      if (!relation || !person || currentPersonAge(state,person) < data.config.adultAge) return { notices: ["这段相处已不再适合继续发展。"] };
      if (action.resolution === 'consider') {
        relation.romanceStatus = 'considering';
        relation.romanceReplyDueMonth = nowMonth(state) + 6;
        addMemory(state, action.personId, `romance-consider:${nowMonth(state)}`, '你请求再考虑半年，对方等候答复', 3);
        window.NotificationEngine?.add(state, 'life', action.personId, `romance-reply:${relation.romanceReplyDueMonth}`);
        notices.push(`${person.name}愿等半年，之后会再来问你的答复。`);
      } else if (action.resolution === "respond") {
        relation.romanceInterest = data.config.romanceThreshold;
        relation.romanceStatus = "mutual";
        relation.romanceReplyDueMonth = null;
        window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === action.personId);
        changeRelation(state, action.personId, data.config.relationGains.important);
        addMemory(state, action.personId, `romance:${nowMonth(state)}`, `你们在${person.tags?.includes("爱书") ? "书摊" : "镇上"}认真谈过彼此的心意`, 5);
        if (state.familyState) state.familyState.courtshipPersonId = action.personId;
        notices.push(`${person.name}愿意继续了解你；这份心意已单独记下，不会把普通友情当作婚约。`);
      } else {
        relation.romanceInterest = 0;
        relation.romanceReplyDueMonth = null;
        window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === action.personId);
        relation.romanceStatus = action.resolution === "friends" ? "friends" : "declined";
        relation.romanceClosedUntil = nowMonth(state) + data.config.romanceCooldownMonths;
        addMemory(state, action.personId, `romance-boundary:${nowMonth(state)}`, action.resolution === "friends" ? "你们约定继续做朋友" : "你婉拒了进一步的感情发展", 4);
        notices.push(action.resolution === "friends" ? `你与${person.name}仍可保持深厚友情。` : `${person.name}接受了你的婉拒。`);
      }
    } else if (action.type === "social-matchmaker") {
      const person = state.socialPeople?.[action.personId];
      if (!person) return { notices: ["媒人未能找到原先介绍的人，这件事就此作罢。"] };
      if (action.resolution === "inquire") {
        state.socialState.pendingMatchmakerInquiry ??= [];
        state.socialState.pendingMatchmakerInquiry.push({ personId: person.id, dueMonth: nowMonth(state) + 6, delivered: false });
        window.NotificationEngine?.add(state, "life", person.id, `matchmaker-inquiry:${nowMonth(state)}`);
        return { notices: [`托人打听了${person.name}的底细，约半年后会有回音。`] };
      }
      const inquiry = state.socialState.pendingMatchmakerInquiry?.find(entry => entry.personId === person.id && !entry.delivered);
      if (inquiry) inquiry.delivered = true;
      if (action.resolution === "meet") {
        window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === person.id);
        const relation = introducePerson(state, person.id, 1);
        if (!relation) return { notices: ["这次见面未能约成，媒人会另行告知。"] };
        relation.romanceStatus = "unspoken";
        addMemory(state, person.id, `matchmaker-meet:${nowMonth(state)}`, "经媒人介绍初次见面，尚未谈定婚事", 3);
        notices.push(`你已认识${person.name}，是否继续发展仍由之后的相处决定。`);
      } else {
        window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === person.id);
        state.flags[`matchmaker-declined:${person.id}`] = true;
        notices.push(`你婉拒了${person.name}的介绍，这次名帖不再重复递来。`);
      }
    } else if (action.type === "social-proposal") {
      state.socialState.proposalOccurred = true;
      const relation = state.relationships[action.personId];
      const person = getPerson(state, action.personId);
      if (!relation || !person || relation.romanceStatus !== "mutual") return { notices: ["原先的心意已有变化，这次求亲没有继续。"] };
      relation.proposalReplyDueMonth = null;
      window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === action.personId);
      if (action.resolution === "consider") { changeRelation(state, action.personId, 1, "有意之人"); addMemory(state, action.personId, "proposal-considered", "你答应进一步了解彼此", 5); if (state.familyState) state.familyState.courtshipPersonId = action.personId; notices.push(`你与${person.name}愿意继续商量婚约。`); }
      else if (action.resolution === "ask") { addMemory(state, action.personId, "proposal-asked-family", "你认真询问了双方家庭情况", 3); notices.push(`${person.name}目前以${person.occupation}谋生；${person.description ?? "更多家况仍待核实"}。你们约定下次再谈婚事。`); relation.romanceClosedUntil = nowMonth(state) + 6; }
      else if (action.resolution === "delay") { relation.proposalDelayCount = (relation.proposalDelayCount ?? 0) + 1; relation.romanceClosedUntil = nowMonth(state) + 12; relation.proposalReplyDueMonth = nowMonth(state) + 12; window.NotificationEngine?.add(state, "life", action.personId, `proposal-reply:${relation.proposalReplyDueMonth}`); if (relation.proposalDelayCount > 1) { relation.romanceStatus = "friends"; delete relation.stageOverride; relation.relationStage = stageForValue(relation.value); relation.status = relation.relationStage; relation.proposalReplyDueMonth = null; window.NotificationEngine?.clear(state, n => n.type === "life" && n.objectId === action.personId); } addMemory(state, action.personId, `proposal-delayed:${nowMonth(state)}`, "你暂缓回应了婚事", 3); notices.push(relation.proposalDelayCount > 1 ? `你与${person.name}决定把婚事放下，继续按朋友相处。` : `你与${person.name}约定一年后再谈，不会无限延期。`); }
      else { relation.romanceStatus = "declined"; relation.romanceInterest = 0; delete relation.stageOverride; relation.relationStage = stageForValue(relation.value); relation.status = relation.relationStage; relation.romanceClosedUntil = nowMonth(state) + data.config.romanceCooldownMonths; addMemory(state, action.personId, "proposal-declined", "你婉拒了婚事，仍尊重彼此过往", 3); notices.push(`你清楚地婉拒了${person.name}的求亲。`); }
    }
    return { notices };
  }

  function recordEvent(state, event, option = null) {
    if (event.schedulerMeta?.type !== "social") return;
    const rootId = event.id === "social-theft-followup" ? "social-theft" : event.id;
    const record = eventRecord(state, rootId);
    record.count += event.currentBeat === 1 ? 1 : 0;
    record.lastMonth = nowMonth(state);
    record.currentBeat = event.currentBeat;
    record.resolved = event.currentBeat >= event.maxBeats || !state.eventSchedule.stageQueue.some((queued) => queued.id === "social-theft-followup");
    record.lastChoice = option?.id ?? record.lastChoice ?? null;
    state.socialState.eventRecords[rootId] = record;
    const experienceId = `${event.id}:${event.currentBeat}:${state.demoYear}`;
    if (option && !state.experiences.some((entry) => entry.id === experienceId)) {
      state.experiences.push({ id: experienceId, label: `${event.title}：${option.label}`, importance: event.id.includes("proposal") || event.id.includes("promise") ? 4 : 2, year: state.demoYear, age: state.age });
    }
  }

  window.SocialEngine = {
    initialize, getPerson, findPersonIdByName, knownPeople, introducePerson, ensurePersonForName,
    ensureProfile, migrateProfiles,
    syncRelationStage, changeRelation, addMemory, addTagProgress, giveGift, addPromise,
    nextDueStageEvent, advanceTime, phaseTriggerChance, selectEvent, buildMeeting, buildHelpRequest, applyAction, recordEvent,
  };
})();
