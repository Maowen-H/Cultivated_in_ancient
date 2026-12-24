(function () {
  const config = window.ESTABLISHMENT_CONFIG;
  const nowMonth = (state) => state.economy?.calendar?.monthsElapsed ?? 0;
  const hasAsset = (state, types) => Object.values(state.assets ?? {}).some((asset) => types.includes(asset.type) || types.includes(asset.templateId));
  const operatingTypes = ["shop", "workshop", "rental", "field", "warehouse"];

  function migrateState(state) {
    if (!state || typeof state !== "object") return state;
    state.currentLifeStage = window.LifeStage.getLifeStage(state.age);
    state.secondStageGoal = state.secondStageGoal ?? null;
    state.spouseId = state.spouseId ?? null;
    state.childIds = Array.isArray(state.childIds) ? state.childIds : [];
    state.householdMemberIds = Array.isArray(state.householdMemberIds)
      ? state.householdMemberIds : Object.keys(state.householdMembers ?? {});
    state.marriageMonth = Number.isFinite(state.marriageMonth) ? state.marriageMonth : null;
    state.familyEvents = Array.isArray(state.familyEvents) ? state.familyEvents : [];
    state.expandedAssets = state.expandedAssets ?? {};
    state.stage35Summary = state.stage35Summary ?? null;
    state.eventChains = state.eventChains ?? {};
    state.familyState = {
      courtshipPersonId: null, engagementPersonId: null, engagementMonth: null,
      weddingDelayCount: 0, childSequence: 0, lastFamilyDevelopmentMonth: -999,
      activeMajorCrisis: null, ...state.familyState,
    };
    Object.values(state.socialPeople ?? {}).forEach((person) => {
      person.role = person.role ?? "importantContact";
      person.knownSinceMonth = Number.isFinite(person.knownSinceMonth)
        ? person.knownSinceMonth
        : state.relationships?.[person.id]?.memories?.reduce((min, memory) => Math.min(min, memory.month ?? 0), nowMonth(state)) ?? 0;
      person.birthMonth = Number.isFinite(person.birthMonth)
        ? person.birthMonth
        : window.CHARACTER_DATA?.[person.id]
          ? -(person.age ?? state.age) * 12
          : nowMonth(state) - (person.age ?? state.age) * 12;
      person.age = Math.max(0, Math.floor((nowMonth(state) - person.birthMonth) / 12));
      person.healthState = person.healthState ?? "康健";
      person.abilities = person.abilities ?? {};
      person.traits = person.traits ?? [];
      person.commitments = person.commitments ?? [];
      person.status = person.status ?? "active";
    });
    Object.entries(state.householdMembers ?? {}).forEach(([id, member]) => {
      member.id = member.id ?? id;
      member.role = member.role ?? ({ partner: "spouse", minorChild: "child", adultChild: "child" }[member.roleType] ?? (id === "protagonist" ? "protagonist" : "relative"));
      member.healthState = ["康健", "患病", "休养中"].includes(member.healthState)
        ? member.healthState : ["康健", "患病", "休养中"].includes(member.status) ? member.status : null;
      member.birthMonth = Number.isFinite(member.birthMonth) ? member.birthMonth : nowMonth(state) - (member.age ?? 0) * 12;
      member.monthlyIncome = Number.isFinite(member.monthlyIncome) ? member.monthlyIncome : member.baseMonthlyIncome ?? 0;
      member.monthlyExpense = Number.isFinite(member.monthlyExpense) ? member.monthlyExpense : member.baseMonthlyExpense ?? 0;
      member.memories = member.memories ?? [];
      member.commitments = member.commitments ?? [];
      member.traits = member.traits ?? [];
      member.abilities = member.abilities ?? {};
    });
    Object.values(state.assets ?? {}).forEach((asset) => enrichAsset(asset, state));
    window.AssetEngine?.migrate(state);
    return state;
  }

  function currentStage(state) {
    const stage = window.LifeStage.getLifeStage(state.age);
    state.currentLifeStage = stage;
    return stage;
  }

  function goalScores(state) {
    const scores = Object.fromEntries(config.stageGoals.map((goal) => [goal.id, 1]));
    const hook = state.nextChapterGoal?.hookId ?? "";
    if (/study/.test(hook)) scores["study-career"] += 7;
    if (/trade/.test(hook)) scores["trade-business"] += 7;
    if (/farm|estate/.test(hook)) scores["land-estate"] += 7;
    if (/family|relationship/.test(hook)) scores["family-home"] += 7;
    if (/secret/.test(hook)) scores["family-secret"] += 7;
    if ((state.intellect ?? 0) >= 35) scores["study-career"] += 3;
    if ((state.commerce ?? 0) >= 35 || hasAsset(state, ["shop", "workshop"])) scores["trade-business"] += 3;
    if ((state.farming ?? 0) >= 35 || state.land >= 2) scores["land-estate"] += 3;
    if (Object.values(state.relationships ?? {}).some((relation) => ["知己", "有意之人"].includes(relation.relationStage))) scores["family-home"] += 4;
    if (state.familyId || state.items?.["old-ledger"] || state.items?.["mysterious-letter"] || state.flags?.["ancestral-home-redeemed"]) scores["family-secret"] += 3;
    if ((state.reputation ?? 0) >= 10 || (state.connections ?? 0) >= 4) scores["reputation-network"] += 3;
    (state.annualGoalHistory ?? []).forEach((annual) => {
      if (annual.focus === "learning") scores["study-career"] += 0.5;
      if (annual.focus === "trade") scores["trade-business"] += 0.5;
      if (annual.focus === "farming") scores["land-estate"] += 0.5;
      if (annual.focus === "community") scores["reputation-network"] += 0.5;
      if (annual.focus === "rest") scores["family-home"] += 0.35;
    });
    return scores;
  }

  function weightedGoal(state, random = Math.random) {
    const scores = goalScores(state);
    const total = Object.values(scores).reduce((sum, value) => sum + value, 0);
    let roll = random() * total;
    const selected = config.stageGoals.find((goal) => {
      roll -= scores[goal.id];
      return roll <= 0;
    }) ?? config.stageGoals.at(-1);
    return {
      id: selected.id, icon: selected.icon, title: selected.title, text: selected.text,
      target: selected.target, progress: 0, completed: false, completedAt: null,
      sourceHookId: state.nextChapterGoal?.hookId ?? null, signals: [...selected.signals],
    };
  }

  function initializeStage(state, random = Math.random) {
    migrateState(state);
    if (!state.eventSchedule) window.EventScheduler?.initialize(state);
    if (!state.socialState && state.relationships) window.SocialEngine?.initialize(state);
    state.age = 22;
    state.demoYear = config.startDemoYear;
    state.currentLifeStage = "establishment";
    if (state.economy?.calendar) {
      state.economy.calendar.monthsElapsed = Math.max(84, state.economy.calendar.monthsElapsed);
      state.economy.calendar.month = 1;
    }
    state.secondStageGoal = state.secondStageGoal ?? weightedGoal(state, random);
    state.annualFocus = null;
    state.annualGoal = null;
    state.eventSchedule.stageQueue = [];
    state.eventSchedule.stageState = "year_start_focus";
    syncHouseholdAges(state);
    return state.secondStageGoal;
  }

  function familyStateMatches(state, required = {}) {
    const children = state.childIds?.map((id) => state.householdMembers?.[id]).filter(Boolean) ?? [];
    const spouse = state.spouseId ? state.householdMembers?.[state.spouseId] : null;
    const candidate = courtshipCandidate(state);
    const assets = Object.values(state.assets ?? {});
    const checks = {
      unmarried: !state.spouseId,
      married: Boolean(state.spouseId),
      hasCourtshipCandidate: Boolean(candidate),
      spouseSick: Boolean(spouse?.disease),
      canAddChild: state.age >= 21 && children.length < config.maxFocusChildren
        && (state.moneyWen ?? 0) >= 500 && !state.flags?.["adoption-unresolved"],
      hasChild: children.some((child) => (child.age ?? 0) < 18),
      hasChildAge3: children.some((child) => (child.ageMonths ?? 0) >= 36 && (child.age ?? 0) < 18),
      spouseAndChild: Boolean(spouse) && children.some((child) => (child.age ?? 0) < 18),
      lacksOperatingAsset: !assets.some((asset) => ["shop", "workshop", "rental"].includes(asset.type)),
      hasOperatingAsset: assets.some((asset) => operatingTypes.includes(asset.type)),
      hasPartneredAsset: assets.some((asset) => asset.flags?.includes("partnership")),
      hasAnyAsset: assets.some((asset) => asset.type !== "house") || Boolean(state.assets?.home),
    };
    return Object.entries(required).every(([key, expected]) => checks[key] === expected);
  }

  function courtshipCandidate(state) {
    const month = nowMonth(state);
    const preferredId = state.familyState?.courtshipPersonId ?? state.familyState?.engagementPersonId;
    const entries = window.SocialEngine?.knownPeople(state) ?? [];
    const eligible = entries.filter(({ person, relation }) => {
      if (person.id === state.spouseId || person.status === "partnered") return false;
      if (["陌生", "对手", "仇怨"].includes(relation.relationStage)) return false;
      const knownSince = Number.isFinite(person.knownSinceMonth) ? person.knownSinceMonth : 0;
      const adult = (Number.isFinite(person.birthMonth) ? Math.floor((month-person.birthMonth)/12) : person.age??0) >= window.SOCIAL_DATA.config.adultAge;
      const willing = ["有意之人", "订亲"].includes(relation.relationStage) && relation.romanceStatus === "mutual";
      return adult && month - knownSince >= 6 && willing && month >= (relation.romanceClosedUntil ?? 0) && month >= (state.familyState?.courtshipDelayUntil ?? 0);
    });
    return eligible.find(({ person }) => person.id === preferredId) ?? eligible.sort((a, b) => (b.relation.internalRelationValue ?? 0) - (a.relation.internalRelationValue ?? 0))[0] ?? null;
  }

  function enrichAsset(asset, state) {
    asset.id = asset.id ?? asset.instanceId ?? asset.templateId;
    asset.acquiredMonth = Number.isFinite(asset.acquiredMonth) ? asset.acquiredMonth : nowMonth(state);
    asset.acquisitionCost = Number.isFinite(asset.acquisitionCost) ? asset.acquisitionCost : asset.purchasePrice ?? 0;
    asset.condition = asset.condition ?? asset.status ?? "良好";
    asset.monthlyIncome = Number.isFinite(asset.monthlyIncome) ? asset.monthlyIncome : (asset.incomeCycle === "monthly" ? asset.baseIncome ?? 0 : 0);
    asset.monthlyExpense = Number.isFinite(asset.monthlyExpense) ? asset.monthlyExpense : asset.maintenance ?? 0;
    asset.managerCharacterId = asset.managerCharacterId ?? "protagonist";
    asset.partnerCharacterIds = asset.partnerCharacterIds ?? [];
    asset.flags = asset.flags ?? [];
    asset.history = asset.history ?? [];
    asset.status = asset.status ?? "良好";
    return asset;
  }

  function normalizeGender(gender, random = Math.random) {
    if (gender === "male" || gender === "female") return gender;
    if (gender === "男") return "male";
    if (gender === "女") return "female";
    return random() < 0.5 ? "male" : "female";
  }

  function ensurePersonProfile(state, person, role, random = Math.random) {
    person.gender = normalizeGender(person.gender, random);
    if (!window.AvatarSystem.avatarBelongsToGender(person.gender, person.avatarId)) {
      person.avatarId = window.AvatarSystem.randomAvatar(person.gender)?.id ?? null;
    }
    person.birthMonth = Number.isFinite(person.birthMonth) ? person.birthMonth : nowMonth(state) - (person.age ?? state.age) * 12;
    person.role = role;
    person.abilities = person.abilities ?? {};
    person.traits = person.traits ?? ["务实"];
    person.healthState = person.healthState ?? "康健";
    person.memories = person.memories ?? [];
    person.commitments = person.commitments ?? [];
    person.status = person.status ?? "active";
    return person;
  }

  function recordMoney(state, label, amount) {
    state.moneyWen = window.MoneyUtils.clampWen(state.moneyWen + amount);
    window.EconomyEngine.syncMoney(state);
    window.EconomyEngine.recordLedger(state, {
      type: "family", year: state.demoYear, month: state.economy.calendar.month, absoluteMonth: nowMonth(state),
      label, lines: [{ label, amount }], income: Math.max(0, amount), expense: Math.max(0, -amount), net: amount,
    });
  }

  function marry(state, personId, costWen = 0, random = Math.random) {
    if (state.spouseId) return { ok: false, message: "家中已有伴侣。" };
    const candidate = personId ? { person: state.socialPeople[personId], relation: state.relationships[personId] } : courtshipCandidate(state);
    if (!candidate?.person || !candidate.relation) return { ok: false, message: "当前没有可以完成婚约的人物。" };
    if (costWen > state.moneyWen) return { ok: false, message: "现银不足，婚期暂缓。" };
    if (costWen) recordMoney(state, "成婚用度", -costWen);
    const person = ensurePersonProfile(state, candidate.person, "spouse", random);
    person.status = "partnered";
    candidate.relation.stageOverride = "伴侣";
    candidate.relation.relationStage = "伴侣";
    candidate.relation.status = "伴侣";
    candidate.relation.memories = candidate.relation.memories ?? [];
    window.SocialEngine.addMemory(state, person.id, `marriage:${nowMonth(state)}`, "你们在亲友见证下结为伴侣", 6);
    const member = window.EconomyEngine.createMember({ id: person.id, name: person.name, roleType: "partner", age: person.age ?? state.age, config: window.ECONOMY_CONFIG });
    const occupationIncome = config.spouseIncomeByOccupation[person.occupation] ?? config.spouseIncomeByOccupation.default;
    Object.assign(member, person, {
      id: person.id, role: "spouse", roleType: "partner", relation: "伴侣",
      baseMonthlyIncome: occupationIncome, monthlyIncome: occupationIncome,
      baseMonthlyExpense: config.spouseExpense, monthlyExpense: config.spouseExpense,
      joinedHouseholdMonth: nowMonth(state), marriageMonth: nowMonth(state), laborCapable: true, isMinor: false,
      memories: [...(candidate.relation.memories ?? []), ...(person.memories ?? [])],
    });
    state.householdMembers[person.id] = member;
    state.spouseId = person.id;
    window.FamilyLife?.migrate(state);
    state.marriageMonth = nowMonth(state);
    state.householdMemberIds = [...new Set([...state.householdMemberIds, person.id])];
    state.flags.married = true;
    if((state.residence?.typeId??'bare')==='bare')state.flags['home-space-opportunity']=true;
    delete state.flags.engaged;
    delete state.flags["wedding-delayed-once"];
    state.familyState.engagementPersonId = null;
    state.familyState.lastFamilyDevelopmentMonth = nowMonth(state);
    state.familyEvents.push({ id: `marriage:${person.id}`, month: nowMonth(state), age: state.age, label: `与${person.name}成婚` });
    state.eventChains.courtship = { ...(state.eventChains.courtship ?? {}), step: 3, status: "married", personId: person.id, resolvedMonth: nowMonth(state) };
    return { ok: true, message: `${person.name}成为你的伴侣，并正式加入家庭收支。` };
  }

  const childNames = ["安", "宁", "禾", "言", "清", "望", "知", "遥", "棠", "川"];
  function addChild(state, random = Math.random, chosenGivenName = null, ageYears = 0) {
    if ((state.childIds?.length ?? 0) >= config.maxFocusChildren) return { ok: false, message: "当前家庭已经有两名重点子女。" };
    state.familyState.childSequence += 1;
    const id = `child-${nowMonth(state)}-${state.familyState.childSequence}`;
    const gender = random() < 0.5 ? "male" : "female";
    const avatarId = window.AvatarSystem.randomAvatar(gender)?.id ?? null;
    const name = `${state.surname || state.name?.slice(0, 1) || "林"}${chosenGivenName || childNames[Math.floor(random() * childNames.length)]}`;
    const initialAge = Math.max(0, Math.min(17, Math.floor(ageYears)));
    const initialStage = childStage(initialAge * 12);
    const child = window.EconomyEngine.createMember({ id, name, roleType: "minorChild", age: initialAge, config: window.ECONOMY_CONFIG });
    Object.assign(child, {
      birthName: name, birthSurname: state.surname || name.slice(0, 1), currentName: name, surname: state.surname || name.slice(0, 1),
      givenName: name.slice((state.surname || name.slice(0, 1)).length), renamed: false,
      namingMemory: null, adoptionSource: state.spouseId ? "家庭添丁或托付" : "单身领养或亲属托付",
      childAbilities: { intelligence: 1, charm: 1, diligence: 1, vitality: 1 },
      childInterests: [], childMemories: [], parentIds: [state.activeProtagonistId ?? "protagonist", ...(state.spouseId ? [state.spouseId] : [])],
      gender, avatarId, birthMonth: nowMonth(state) - initialAge * 12, ageMonths: initialAge * 12, stage: initialStage,
      role: "child", roleType: "minorChild", relation: "子女", healthState: "康健",
      traits: [], growth: 0, relationshipWithProtagonist: 0,
      monthlyExpense: config.childExpense[initialStage], baseMonthlyExpense: config.childExpense[initialStage],
      memories: [], status: "active", joinedHouseholdMonth: nowMonth(state),
    });
    state.householdMembers[id] = child;
    window.PersonalityEngine?.ensure(child, `${state.personalitySeed ?? state.name}:${id}`, { child: true });
    if((state.residence?.typeId??'bare')==='bare')state.flags['home-space-opportunity']=true;
    state.childIds.push(id);
    window.FamilyLife?.migrate(state);
    state.householdMemberIds = [...new Set([...state.householdMemberIds, id])];
    state.familyState.lastFamilyDevelopmentMonth = nowMonth(state);
    state.familyEvents.push({ id: `child:${id}`, month: nowMonth(state), age: state.age, label: `${name}加入家庭` });
    if (state.spouseId) {
      window.SocialEngine.changeRelation(state, state.spouseId, 1);
      window.SocialEngine.addMemory(state, state.spouseId, `child-arrival:${id}`, `你们共同接纳并照料${name}`, 5);
    }
    return { ok: true, message: `孩子取名${name}，已加入家庭成员与月度支出。`, child };
  }

  function childStage(ageMonths) {
    if (ageMonths < 36) return "infant";
    if (ageMonths < 84) return "earlyChildhood";
    if (ageMonths < 180) return "childhood";
    if (ageMonths < 216) return "youth";
    return "adult";
  }

  function syncHouseholdAges(state) {
    const month = nowMonth(state);
    state.age = 15 + Math.floor(month / 12) + (state.expansionStarted ? 1 : 0);
    Object.values(state.householdMembers ?? {}).forEach((member) => {
      if (member.role === "child" || member.roleType === "minorChild" || member.roleType === "adultChild") {
        member.ageMonths = Math.max(0, month - member.birthMonth);
        member.age = Math.floor(member.ageMonths / 12);
        member.stage = childStage(member.ageMonths);
        member.currentActivity = ({ infant: "在家中学步与认人", earlyChildhood: "在庭前玩耍和启蒙", childhood: "跟着家人读书或学手艺", youth: "开始寻找自己的方向", adult: member.adultOutcome ?? "已成年，仍与家人保持往来" })[member.stage];
        member.isMinor = member.age < 18;
        member.roleType = member.isMinor ? "minorChild" : "adultChild";
        if (!member.isMinor && !member.adultOutcome) {
          const interest=member.childWish?.interest ?? member.childInterests?.[0] ?? "家事";
          member.adultOutcome=interest==="读书" ? "继续求学" : interest==="手艺" ? "继续学艺" : interest==="农事" ? "参与农事" : interest==="账目" ? "学习理账" : "按自己的志向探索前路";
          (member.memories??=[]).push({month,text:`十八岁时决定${member.adultOutcome}`});
          (state.familyEvents??=[]).push({id:`adult:${member.id}`,month,age:state.age,label:`${member.name}成年，${member.adultOutcome}`});
          if(state.economy?.notices)state.economy.notices.push(`${member.name}已满十八岁，决定${member.adultOutcome}。童年培养就此告一段落。`);
        }
        member.baseMonthlyExpense = member.isMinor ? config.childExpense[member.stage] : window.ECONOMY_CONFIG.monthly.adultExpense;
        member.monthlyExpense = member.baseMonthlyExpense;
        if (!member.isMinor) member.laborCapable = Boolean(member.occupationIncomeWen);
      } else if (member.id === "protagonist") member.age = state.age;
      else if (Number.isFinite(member.birthMonth)) member.age = Math.max(0, Math.floor((month - member.birthMonth) / 12));
    });
    state.currentLifeStage = window.LifeStage.getLifeStage(state.age);
  }

  function buyAsset(state, templateId, costWen, partnership = false, lease = false) {
    const result=window.AssetEngine.purchase(state,templateId,costWen,partnership,lease);
    if(result.ok&&['shop','workshop'].includes(result.asset.type))state.eventChains['first-business']={step:1,status:'operating',assetId:result.asset.id,startedMonth:nowMonth(state)};
    return result;
  }

  function relevantAsset(state, event) {
    if(event?.assetId&&state.assets[event.assetId])return state.assets[event.assetId];
    const required=event?.requiredAssets??[];
    if(required.length)return Object.values(state.assets??{}).find(asset=>required.includes(asset.type));
    const tags = event?.tags ?? [];
    const types = tags.includes("务农") ? ["field"] : ["shop", "workshop", "rental", "warehouse", "field", "house"];
    return Object.values(state.assets ?? {}).find((asset) => types.includes(asset.type));
  }

  function sellAsset(state, assetId) {
    return window.AssetEngine.sell(state,assetId);
  }

  function closeAsset(state, assetId) {
    const asset = state.assets?.[assetId];
    if (!asset || !asset.flags?.includes("leased")) return { ok: false, message: "只有租赁经营的家业可以直接结束经营。" };
    delete state.assets[assetId];
    delete state.expandedAssets[assetId];
    return { ok: true, message: `${asset.name}已经结束经营，不再产生收入与维护支出。` };
  }

  function applyAction(state, action, event, random = Math.random) {
    if (!action?.type?.startsWith("establishment-")) return { notices: [] };
    const notices = [];
    const candidate = action.personId
      ? { person: state.socialPeople?.[action.personId], relation: state.relationships?.[action.personId] }
      : courtshipCandidate(state);
    if (action.type === "establishment-engage") {
      if (!candidate?.person || !candidate?.relation || !courtshipCandidate(state) || candidate.person.id !== courtshipCandidate(state).person.id) return { notices: ["原定人物目前不适合谈婚约，这件事已妥善结束。"] };
      state.flags.engaged = true;
      state.familyState.engagementPersonId = candidate.person.id;
      state.familyState.engagementMonth = nowMonth(state);
      candidate.relation.stageOverride = "订亲";
      candidate.relation.relationStage = "订亲";
      window.SocialEngine.addMemory(state, candidate.person.id, `engaged:${nowMonth(state)}`, "你们把心意落实为婚约", 6);
      state.eventChains.courtship = { step: 2, status: "engaged", personId: candidate.person.id };
      notices.push(`已与${candidate.person.name}订亲；婚期会在之后的阶段事件中出现。`);
    } else if (action.type === "establishment-delay-courtship") {
      state.familyState.courtshipDelayUntil = nowMonth(state) + 6;
      notices.push("心意延后半年再谈。所选人物会记得这次答复。");
    } else if (action.type === "establishment-decline-courtship") {
      if (candidate?.person) {
        candidate.relation.romanceStatus = "friends";
        delete candidate.relation.stageOverride;
        candidate.relation.relationStage = window.SOCIAL_DATA.relationStages.find(stage => candidate.relation.value >= stage.min && candidate.relation.value <= stage.max)?.label ?? "朋友";
        candidate.relation.status = candidate.relation.relationStage;
        candidate.relation.romanceClosedUntil = nowMonth(state) + window.SOCIAL_DATA.config.romanceCooldownMonths;
        window.SocialEngine.addMemory(state, candidate.person.id, `courtship-declined:${nowMonth(state)}`, "你说明只愿保持朋友关系", 3);
      }
      state.familyState.courtshipPersonId = null;
      notices.push("这段婚恋可能已经结束，但其他关系仍可自然发展。");
    } else if (action.type === "establishment-delay-wedding") {
      state.familyState.weddingDelayCount += 1;
      state.familyState.weddingDueMonth = nowMonth(state) + 6;
      state.flags["wedding-delayed-once"] = true;
      if (state.familyState.weddingDelayCount > 1) {
        const result = marry(state, state.familyState.engagementPersonId, 2000, random);
        notices.push(result.ok ? `${result.message} 婚期没有继续无限拖延。` : result.message);
      } else notices.push("婚期延后半年；下一次必须作出明确决定。");
    } else if (action.type === "establishment-end-engagement") {
      const personId = state.familyState.engagementPersonId;
      if (personId) {
        window.SocialEngine.changeRelation(state, personId, -2);
        window.SocialEngine.addMemory(state, personId, `engagement-ended:${nowMonth(state)}`, "你们因现实条件结束了婚约", 5);
      }
      delete state.flags.engaged;
      delete state.flags["wedding-delayed-once"];
      state.familyState.engagementPersonId = null;
      if (personId && state.relationships?.[personId]) {
        const relation = state.relationships[personId];
        relation.romanceStatus = "friends";
        delete relation.stageOverride;
        relation.relationStage = window.SOCIAL_DATA.relationStages.find(stage => relation.value >= stage.min && relation.value <= stage.max)?.label ?? "朋友";
        relation.status = relation.relationStage;
      }
      state.eventChains.courtship = { ...(state.eventChains.courtship ?? {}), step: 3, status: "ended", resolvedMonth: nowMonth(state) };
      notices.push("婚约已经结束，双方以后仍可在其他关系中继续生活。");
    } else if (action.type === "establishment-marry") {
      notices.push(marry(state, state.familyState.engagementPersonId, action.costWen, random).message);
    } else if (action.type === "establishment-add-child") {
      const entrustedOlderChild = event.id === "est-child-arrival" && event.schedulerMeta?.variantId?.endsWith("v2");
      notices.push(addChild(state, random, action.givenName, action.ageYears ?? (entrustedOlderChild ? 5 : 0)).message);
    } else if (action.type === "establishment-buy-asset") {
      const partner=action.partnership?window.LongProjectEngine?.choosePartner(state):null;
      if(action.partnership&&!partner)notices.push('眼下没有能共同经营的真实合作人，本次没有购入合伙权益。');
      else{
        const purchase=buyAsset(state, action.templateId, action.costWen, action.partnership, action.lease);
        notices.push(purchase.message);
        if(purchase.ok&&action.partnership&&window.LongProjectEngine){
          const project=window.LongProjectEngine.startPartnership(state,{assetId:purchase.asset.id,partnerId:partner,sourceEventId:event.id,sourceChoiceId:action.choiceId??'partner',investedWen:purchase.asset.acquisitionCost});
          notices.push(project.message??'合伙项目已记入家业。');
        }
      }
    } else if (action.type === "establishment-upgrade-asset") {
      const asset = relevantAsset(state, event);
      if(!asset)notices.push('当前没有合适的经营资产。');
      else {asset.operatingMonths=(asset.operatingMonths??0)+3;notices.push('你与合伙人梳理订单和分工，经营成长略有加快；本次不收扩张费用。');}
    } else if (action.type === "establishment-repair-asset") {
      const asset = relevantAsset(state, event);
      if (!asset || state.moneyWen < action.costWen) notices.push("当前无法完成修缮。");
      else { if (action.costWen) {recordMoney(state, `修缮${asset.name}`, -action.costWen);asset.operatingCostWen=(asset.operatingCostWen??0)+action.costWen;} asset.status = action.condition; asset.condition = action.condition; asset.isRepairing = false; asset.history.push({ month: nowMonth(state), label: `修缮为${action.condition}`, costWen: action.costWen??0 }); notices.push(`${asset.name}状态：${action.condition}`); }
    } else if (action.type === "establishment-asset-status") {
      const asset = relevantAsset(state, event); if (asset) { asset.status = action.status; asset.condition = action.status; notices.push(`${asset.name}状态变为${action.status}。`); }
    } else if (action.type === "establishment-hire-helper") {
      const asset = relevantAsset(state, event); if (asset) { asset.flags.push("has-helper"); asset.additionalMaintenance=(asset.additionalMaintenance??0)+180; asset.maintenance += 180; notices.push("家业已有伙计协助；每月维护支出增加180文。") }
    } else if (action.type === "establishment-spouse-work") {
      const spouse = state.householdMembers[state.spouseId];
      if (spouse && action.mode === "upgrade" && state.moneyWen >= action.costWen) { recordMoney(state, "伴侣转换营生", -action.costWen); spouse.baseMonthlyIncome = Math.round(spouse.baseMonthlyIncome * 1.2); spouse.monthlyIncome = spouse.baseMonthlyIncome; spouse.occupation = "新营生"; notices.push(`伴侣月基础收入调整为${window.MoneyUtils.formatWen(spouse.baseMonthlyIncome)}。`); }
      else notices.push("伴侣继续原有营生，收入保持稳定。");
    } else if (action.type === "establishment-inquire-spouse-work") {
      const spouse=state.householdMembers[state.spouseId];
      if(!spouse)notices.push("原本要商议的人已不在家中，这份邀请就此作罢。");
      else {
        const oldIncome=spouse.baseMonthlyIncome??spouse.monthlyIncome??0;
        notices.push(`熟人说新营生需先投3两，${spouse.name}目前每月约有${window.MoneyUtils.formatWen(oldIncome)}进项；转行后收入可能提高，但头几个月仍有风险。`);
        state.eventSchedule.stageQueue.push({id:`spouse-work-answer-${nowMonth(state)}`,category:"伴侣营生",title:"打听之后",description:`你与${spouse.name}已经问清新营生的本钱。现在可以商量是否接下。`,options:[
          {id:"accept",label:"出3两试新营生",result:`${spouse.name}接下新差事，往后的月入会按新营生计算。`,effects:{},conditions:{minStats:{money:3}},specialAction:{type:"establishment-spouse-work",mode:"upgrade",costWen:3000}},
          {id:"decline",label:"保留原有营生",result:`${spouse.name}仍做原来的活计，家中进项不变。`,effects:{}}
        ]});
      }
    } else if (action.type === "establishment-backlog-wait") {
      const asset=relevantAsset(state,event);
      if(asset){
        const due=nowMonth(state)+(action.mode==="hold"?4:3);
        state.eventSchedule.pendingConsequences.push({id:`backlog:${asset.id}:${nowMonth(state)}`,sourceEventId:event.id,sourceChoiceId:action.mode,requiredAssetId:asset.id,createdMonth:nowMonth(state),dueMonth:due,status:"pending",resolved:false,text:action.mode==="hold"?`${asset.name}的积货等了四个月，行情仍未明显转好，先前占用的周转钱没有立刻回来。`:`${asset.name}托熟人代销的货传回消息，款项已经结清。`,effects:action.mode==="hold"?{}:{stats:{money:2}}});
        notices.push(`已约定${action.mode==="hold"?"四个月后再看行情":"三个月后查收代销回款"}，此事仍会有回音。`);
      }
    } else if (action.type === "establishment-rent-wait") {
      const asset=relevantAsset(state,event);
      if(asset){
        const now=nowMonth(state);
        asset.incomePausedUntil=now+6;
        (asset.history??=[]).push({month:now,label:"租金宽限半年，期间暂停收租"});
        state.eventSchedule.pendingConsequences.push({id:`rent:${asset.id}:${now}`,sourceEventId:event.id,sourceChoiceId:"rent-extend",requiredAssetId:asset.id,createdMonth:now,dueMonth:now+6,status:"pending",resolved:false,text:`${asset.name}的宽限期已到，租户来说明欠租仍需重新商量；此前没有把这笔钱算作已收。`,effects:{}});
        notices.push(`已记下${asset.name}的半年宽限期限。`);
      }
    } else if (action.type === "establishment-spouse-relation") {
      if (state.spouseId) window.SocialEngine.changeRelation(state, state.spouseId, action.delta);
      notices.push("这次相处已经写入伴侣的共同记忆。");
    } else if (action.type === "establishment-child-growth") {
      const child = state.householdMembers[event.selectedActorId] ?? state.householdMembers[state.childIds[0]];
      if (child?.role === "child") { child.growth += action.growth ?? 1; child.relationshipWithProtagonist += action.relation ?? 0; if (action.trait && !child.traits.includes(action.trait)) child.traits.push(action.trait); child.memories.push({ month: nowMonth(state), text: event.title }); if(event.id==="est-child-enlightenment")(child.childEventTitles??=[]).push("enlightenment"); notices.push(`${child.name}成长+${action.growth ?? 1}，形成倾向：${action.trait}。`); }
    } else if (action.type === "establishment-child-care") {
      const child = state.householdMembers[event.selectedActorId] ?? state.householdMembers[state.childIds.find((id) => state.householdMembers[id]?.disease) ?? state.childIds[0]];
      if (child && action.costWen && state.moneyWen >= action.costWen) recordMoney(state, `${child.name}诊治`, -action.costWen);
      if (child) { child.disease = null; child.status = "康健"; child.healthState = "康健"; child.relationshipWithProtagonist += 1; notices.push(`${child.name}已经恢复康健。`); }
    } else if (action.type === "establishment-treat-member") {
      const spouse = state.householdMembers[state.spouseId];
      if (spouse && !spouse.disease) window.EconomyEngine.startDisease(state, spouse.id, "cold", window.ECONOMY_CONFIG, random, { awaitingTreatment: true });
      if (spouse?.disease) { if (action.treatment === "doctor") notices.push(window.EconomyEngine.treatDisease(state, spouse.id, "doctor", window.ECONOMY_CONFIG, random).message); else { spouse.disease = null; spouse.status = "康健"; spouse.healthState = "康健"; notices.push("伴侣经过照料已经恢复。"); } }
    } else if (action.type === "establishment-start-disease") {
      window.EconomyEngine.startDisease(state, "protagonist", action.diseaseId, window.ECONOMY_CONFIG, random, { awaitingTreatment: !action.treated });
      if (action.treated) { const member = state.householdMembers.protagonist; member.disease.remainingMonths = 1; member.disease.awaitingTreatment = false; }
      notices.push("劳损状态已经进入家庭账本，恢复前会影响收入。");
    }
    const businessChain = state.eventChains["first-business"];
    if (businessChain && event?.id !== "est-first-business" && event?.tags?.some((tag) => ["经商", "资产", "经营"].includes(tag))) {
      businessChain.step = Math.min(3, (businessChain.step ?? 1) + 1);
      businessChain.status = businessChain.step >= 3 ? "stable" : "challenged";
      businessChain.lastEventId = event.id;
    }
    return { notices };
  }

  function updateStageGoal(state, event) {
    const goal = state.secondStageGoal;
    if (!goal || goal.completed || !event) return Boolean(goal?.completed);
    const text = [event.id, event.title, ...(event.tags ?? [])].join("|");
    const patterns = {
      "study-career": /求学|书|先生|study|learning/,
      "trade-business": /经商|商|铺|作坊|经营|trade|business/,
      "land-estate": /务农|田|资产|家业|farming|asset/,
      "family-home": /家庭|婚|伴侣|子女|人物|family|relationship/,
      "family-secret": /家族|祖宅|旧物|家书|异石|secret|ancestral/,
      "reputation-network": /人物|声望|乡里|人脉|community|reputation/,
    };
    if (patterns[goal.id]?.test(text)) goal.progress = Math.min(goal.target, goal.progress + 1);
    goal.completed = goal.progress >= goal.target;
    if (goal.completed && !goal.completedAt) goal.completedAt = nowMonth(state);
    return goal.completed;
  }

  function goalPercent(state) {
    const goal = state.secondStageGoal;
    return goal ? Math.round(Math.min(1, goal.progress / Math.max(1, goal.target)) * 100) : 0;
  }

  function buildSummary(state) {
    syncHouseholdAges(state);
    const spouse = state.spouseId ? state.householdMembers[state.spouseId] : null;
    const children = state.childIds.map((id) => state.householdMembers[id]).filter(Boolean);
    const assets = Object.values(state.assets ?? {});
    const ledger = (state.economy?.ledger ?? []).filter((entry) => (entry.absoluteMonth ?? 0) >= Math.max(84, nowMonth(state) - 12));
    const annualIncome = ledger.reduce((sum, entry) => sum + (entry.income ?? 0), 0);
    const annualExpense = ledger.reduce((sum, entry) => sum + (entry.expense ?? 0), 0);
    const strongest = ["intellect", "farming", "commerce", "charm", "diligence"].sort((a, b) => state[b] - state[a])[0];
    const path = (state.hiddenTendencies ?? []).filter((entry) => entry.month >= 84)
      .reduce((counts, entry) => ({ ...counts, [entry.key]: (counts[entry.key] ?? 0) + 1 }), {});
    const pathLabel = Object.entries(path).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "stability";
    const labels = { farming: "田产经营", study: "求学立身", business: "经商扩张", social: "人脉声望", family: "照料家人", stability: "安顿家事" };
    const familyLine = spouse
      ? `${spouse.name}与你共同生活${children.length ? `，家中还有${children.length}名孩子` : "，你们尚未把子女作为人生的必选项"}。`
      : (window.SocialEngine.knownPeople(state).some(({ relation }) => ["知己", "有意之人", "订亲"].includes(relation.relationStage)) ? "你虽未成婚，却有一段重要关系仍在继续。" : "你独自经营生活，未婚并未妨碍家业与关系成长。");
    const assetNames = assets.map((asset) => asset.name);
    const careerLine = `${state.careerId ? `你也以${state.careerIdentity}的身份继续谋生。` : ""}${state.examProgress?.rank ? `你已取得${state.examProgress.rank}功名。` : ""}`;
    const titleLine = state.unlockedTitles?.length ? `乡里已有人称你为“${state.unlockedTitles.at(-1)}”。` : "";
    const pending=(state.eventSchedule?.pendingConsequences??[]).filter(entry=>!entry.resolved).length+(state.socialState?.promises??[]).filter(entry=>entry.status==="pending").length;
    const biography = `三十五岁时，${state.name}在${labels[pathLabel]}这条路上留下最多脚印。${familyLine}${careerLine}${titleLine}${assetNames.length ? `家中现有${assetNames.join("、")}。` : "家业仍以现银与经验为主。"}${state.secondStageGoal?.completed ? `“${state.secondStageGoal.title}”已有阶段成果。` : `“${state.secondStageGoal?.title ?? "这一阶段的心愿"}”仍可继续推进。`}${pending?`还有${pending}件旧事或约定等待回音。`:""}这不是终局，只是下一段家业与传承的起点。`;
    const summary = {
      age: 35, title: "三十五岁 · 家业渐成", biography, spouseId: state.spouseId,
      childIds: [...state.childIds], assets: assetNames, annualIncome, annualExpense,
      moneyWen: state.moneyWen, strongest, goalCompleted: Boolean(state.secondStageGoal?.completed),
      nextInclination: labels[pathLabel], generatedAt: new Date().toISOString(),
    };
    state.stage35Summary = summary;
    return summary;
  }

  window.EstablishmentEngine = {
    config, migrateState, currentStage, initializeStage, weightedGoal, goalScores,
    familyStateMatches, courtshipCandidate, enrichAsset, marry, addChild,
    childStage, syncHouseholdAges, buyAsset, sellAsset, closeAsset, applyAction, updateStageGoal,
    goalPercent, buildSummary,
  };
})();
