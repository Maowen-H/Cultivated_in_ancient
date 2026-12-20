(function () {
  const data = window.PERSONALITY_DATA;
  const byName = Object.fromEntries(data.definitions.map((entry) => [entry.name, entry]));
  function conflicts(name, taken) {
    return data.opposites.some((pair) => pair.includes(name) && pair.some((other) => other !== name && taken.includes(other)));
  }
  function hash(text) {
    let value = 2166136261;
    for (const character of text) value = Math.imul(value ^ character.charCodeAt(0), 16777619);
    return value >>> 0;
  }
  function ensure(entity, seed, { protagonist = false, child = false } = {}) {
    if (!entity || typeof entity !== "object") return null;
    const field = protagonist || child ? "personalityTraits" : "traits";
    const revealField = protagonist || child ? "revealedPersonalityTraits" : "revealedTraits";
    const existing = [...new Set((entity[field] ?? (field === "traits" ? [] : [])).filter((name) => typeof name === "string"))].slice(0, 6);
    const base = [...existing];
    const pools = ["positive", "negative", "neutral"];
    for (const tone of pools) {
      const candidates = data.definitions.filter((entry) => entry.tone === tone).sort((a, b) => hash(`${seed}:${a.name}`) - hash(`${seed}:${b.name}`));
      for (const entry of candidates) {
        if (base.length >= 6 || base.filter((name) => byName[name]?.tone === tone).length >= 2) break;
        if (!base.includes(entry.name) && !conflicts(entry.name, base)) base.push(entry.name);
      }
    }
    for (const entry of data.definitions) {
      if (base.length >= 6) break;
      if (!base.includes(entry.name) && !conflicts(entry.name, base)) base.push(entry.name);
    }
    entity[field] = base.slice(0, 6);
    const revealed = [...new Set(entity[revealField] ?? [])].filter((name) => base.includes(name));
    const openingOrder = [base.find((name) => byName[name]?.tone === "positive"), base.find((name) => byName[name]?.tone === "negative"), ...base];
    for (const name of openingOrder) {
      if (revealed.length >= 2) break;
      if (name && !revealed.includes(name)) revealed.push(name);
    }
    entity[revealField] = [...new Set(revealed)];
    return entity;
  }
  function migrate(state) {
    if (!state || typeof state !== "object") return state;
    state.personalitySeed ??= `${state.name ?? "未命名"}:${state.avatarId ?? "无头像"}:${state.familyId ?? "无家族"}:${state.demoYear ?? 0}:${state.eventHistory?.length ?? 0}`;
    ensure(state, `${state.personalitySeed}:protagonist`, { protagonist: true });
    for (const [id, person] of Object.entries(state.socialPeople ?? {})) {
      if (person.importance === "background" && !(state.socialState?.knownIds ?? []).includes(id)) continue;
      ensure(person, `${state.personalitySeed}:${id}`);
    }
    for (const [id, person] of Object.entries(state.householdMembers ?? {})) {
      if (id === "protagonist") continue;
      if (person.role === "child") ensure(person, `${state.personalitySeed}:${id}`, { child: true });
      else if (person.role === "spouse") {
        const source = state.socialPeople?.[id];
        if (source) {
          if (person.traits?.length && source.traits?.length < person.traits.length) source.traits = [...person.traits];
          source.revealedTraits = [...new Set([...(source.revealedTraits ?? []), ...(person.revealedTraits ?? [])])];
          ensure(source, `${state.personalitySeed}:${id}`);
          person.traits = [...source.traits]; person.revealedTraits = [...source.revealedTraits];
        }
        else ensure(person, `${state.personalitySeed}:${id}`);
      }
    }
    return state;
  }
  function discover(entity, text, { protagonist = false, child = false } = {}) {
    const traits = entity?.[protagonist || child ? "personalityTraits" : "traits"] ?? [];
    const key = protagonist || child ? "revealedPersonalityTraits" : "revealedTraits";
    const known = entity?.[key] ?? [];
    const match = traits.find((name) => !known.includes(name) && byName[name]?.revealPattern.test(text));
    if (!match) return null;
    known.push(match);
    entity[key] = known;
    return match;
  }
  function discoverFromChoice(state, event, option) {
    const label = option?.label ?? "";
    const trait = discover(state, label, { protagonist: true });
    if (!trait) return null;
    state.personalityDiscoveries ??= [];
    state.personalityDiscoveries.push({ trait, eventId: event?.id, choiceId: option?.id, month: state.economy?.calendar.monthsElapsed ?? 0 });
    return `这次你选择${label.replace(/（.*?）/g, "")}，${trait}的一面渐渐显露。`;
  }
  function eventModifier(state, tags = []) {
    const traits = state?.personalityTraits ?? [];
    const matching = traits.filter((name) => byName[name]?.eventTags.some((tag) => tags.includes(tag)));
    const positive = matching.filter((name) => byName[name]?.tone === "positive").length;
    const negative = matching.filter((name) => byName[name]?.tone === "negative").length;
    return Math.max(0.85, Math.min(1.15, 1 + positive * data.eventWeightBonus - negative * data.eventWeightPenalty));
  }
  window.PersonalityEngine = { ensure, migrate, discover, discoverFromChoice, eventModifier };
})();
