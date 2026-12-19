(function () {
  const data = window.PROGRESSION_DATA;

  const randomItem = (items, random) => items[Math.floor(random() * items.length)];
  const randomInt = (min, max, random) => Math.floor(random() * (max - min + 1)) + min;

  function abilityStage(value) {
    return data.stages.find((stage) => value >= stage.min && value <= stage.max) ?? data.stages.at(-1);
  }

  function crossedStage(previous, next) {
    return [20, 40, 60, 80].find((threshold) => previous < threshold && next >= threshold) ?? null;
  }

  function generateChildhood(state, identityKey, family, random = Math.random) {
    const potential = randomItem(data.coreAbilities, random);
    const gifted = random() < 0.09;
    const stats = Object.fromEntries(data.coreAbilities.map((ability) => [ability, state.baseAbilities[ability]]));
    const fragments = [];
    const keyExperiences = [];
    const originScenes = data.childhood.originScenes[identityKey];
    const potentialAges = new Set(gifted ? [4, 6, 8, 10, 12, 13, 14] : [4, 6, 8, 10, 12, 14]);

    const birthText = window.CHARACTER_SETUP?.genders?.[state.gender]?.birthText ?? "家中郑重记下了你的出生。";
    fragments.push({ age: 0, title: "来到人间", text: `${state.name}出生了。${birthText}${state.backgroundText}`, effects: {} });
    fragments.push({ age: 1, title: "檐下初声", text: "你在家人的照看中牙牙学语，开始认得熟悉的声音。", effects: {} });
    fragments.push({ age: 2, title: "蹒跚学步", text: "你扶着门框走过院子，对屋外的一切都充满好奇。", effects: {} });

    for (let age = 3; age <= 14; age += 1) {
      let ability = potentialAges.has(age) ? potential : randomItem(data.coreAbilities, random);
      if (age === 5 || age === 9) ability = randomItem(data.coreAbilities, random);
      const [title, text] = randomItem(data.childhood.scenes[ability], random);
      const amount = ability === potential
        ? (gifted ? randomInt(4, 6, random) : randomInt(3, 4, random))
        : randomInt(1, 3, random);
      stats[ability] = Math.min(100, stats[ability] + amount);
      const originText = age === 5 ? `${randomItem(originScenes, random)} ` : "";
      const familyText = age === 7 && family?.childhood ? `${family.childhood} ` : "";
      const fragment = { age, title, text: `${originText}${familyText}${text}`, effects: { [ability]: amount }, ability };
      fragments.push(fragment);
      if (ability === potential && keyExperiences.length < 3) keyExperiences.push({ age, title, ability, text });
    }

    const strongest = data.coreAbilities.reduce((best, ability) => stats[ability] > stats[best] ? ability : best, data.coreAbilities[0]);
    if (stats[strongest] < 20) {
      const last = fragments.at(-1);
      Object.entries(last.effects).forEach(([ability, amount]) => { stats[ability] -= amount; });
      const needed = 20 - stats[potential];
      last.title = "少年人的专注";
      last.text = `这些年里，你对${data.abilityMeta[potential].label}始终没有失去兴趣。一次次具体尝试，终于让零散经验连成了章法。`;
      last.effects = { [potential]: needed };
      last.ability = potential;
      stats[potential] += needed;
      keyExperiences.push({ age: 14, title: last.title, ability: potential, text: last.text });
    }

    const bonuses = Object.fromEntries(data.coreAbilities.map((ability) => [ability, stats[ability] - state.baseAbilities[ability]]));
    return { fragments, bonuses, finalAbilities: stats, potential, gifted, keyExperiences: keyExperiences.slice(-2) };
  }

  function selectLongGoal(goals, state, context, random = Math.random, natural = false) {
    const highest = data.coreAbilities.reduce((best, ability) => state[ability] > state[best] ? ability : best, data.coreAbilities[0]);
    const weights = goals.map((goal) => {
      let weight = goal.weight ?? 1;
      (goal.weightRules ?? []).forEach((rule) => {
        if (window.GameEngine.meetsConditions(rule.conditions, state, context)) weight += rule.bonus;
      });
      if (natural && goal.affinities?.includes(highest)) weight += 12;
      if (natural && goal.affinities?.includes(state.childhoodPotential)) weight += 8;
      return { goal, weight: Math.max(0.1, weight) };
    });
    let roll = random() * weights.reduce((sum, item) => sum + item.weight, 0);
    const selected = weights.find((item) => ((roll -= item.weight) < 0))?.goal ?? weights.at(-1).goal;
    const stageGoal = { id: selected.id, completed: false, targets: {}, peaks: {}, achievedAt: null, rerolledByHeart: natural };
    Object.entries(selected.dynamicTargets ?? {}).forEach(([stat, rule]) => {
      if (rule.kind === "current-plus") stageGoal.targets[stat] = (state[stat] ?? 0) + rule.amount;
      if (rule.kind === "money-multiplier") {
        const multiplier = rule.min + random() * (rule.max - rule.min);
        stageGoal.targets[stat] = window.MoneyUtils.normalizeLiang(Math.max((state[stat] ?? 0) + 1, (state[stat] ?? 0) * multiplier));
        stageGoal.targetMultiplier = Number(multiplier.toFixed(2));
      }
      stageGoal.peaks[stat] = state[stat] ?? 0;
    });
    return stageGoal;
  }

  function goalPercent(goal, state) {
    const entries = goal.progress.stats ?? [goal.progress];
    const parts = entries.map((entry) => {
      const target = state.stageGoal.targets[entry.stat] ?? entry.target ?? 1;
      const current = Math.max(state[entry.stat] ?? 0, state.stageGoal.peaks?.[entry.stat] ?? 0);
      return Math.min(1, current / Math.max(1, target));
    });
    return Math.round((parts.reduce((sum, value) => sum + value, 0) / parts.length) * 100);
  }

  function createAnnualGoal(state, focus) {
    const template = data.annualGoals[focus];
    return {
      id: `${focus}-${state.demoYear}`,
      focus,
      icon: template.icon,
      title: template.title,
      stat: template.stat,
      target: Math.min(100, (state[template.stat] ?? 0) + template.gain),
      baseline: state[template.stat] ?? 0,
      requiredEvents: template.eventCount,
      relevantEvents: 0,
      reward: template.reward,
      completed: false,
      rewarded: false,
    };
  }

  function eventMatchesFocus(event, focus) {
    const haystack = [event.category, event.title, ...(event.tags ?? []), event.schedulerMeta?.primaryTag].filter(Boolean).join("|");
    const terms = {
      farming: /务农|农事|田|收成|粮|水渠/,
      learning: /求学|书|先生|同窗|县学|考试/,
      trade: /经商|商|买卖|市集|投资|货/,
      community: /人物|人情|来客|关系|乡邻|节庆/,
      rest: /家庭|家事|休养|房屋|修缮|疾病|恢复/,
    };
    return terms[focus]?.test(haystack) ?? false;
  }

  function updateAnnualGoal(state, event) {
    const goal = state.annualGoal;
    if (!goal) return false;
    if (event && eventMatchesFocus(event, goal.focus) && event.id !== `annual-focus-${state.demoYear}`) goal.relevantEvents += 1;
    goal.completed = (state[goal.stat] ?? 0) >= goal.target && goal.relevantEvents >= goal.requiredEvents;
    return goal.completed;
  }

  window.ProgressionEngine = {
    abilityStage, crossedStage, generateChildhood, selectLongGoal, goalPercent,
    createAnnualGoal, updateAnnualGoal, eventMatchesFocus,
  };
})();
