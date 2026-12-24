(function () {
  const STAGES = Object.freeze([
    { id: "childhood", minAge: 0, maxAge: 14, label: "童年成长", directionMode: "automatic", contentAvailable: true },
    { id: "youth", minAge: 15, maxAge: 21, label: "少年立志", directionMode: "annual-choice", contentAvailable: true },
    { id: "establishment", minAge: 22, maxAge: 35, label: "立业与成家", directionMode: "event-inferred", contentAvailable: true },
    { id: "expansion", minAge: 36, maxAge: 79, label: "兴业与守成", directionMode: "event-inferred", contentAvailable: false },
    { id: "elder", minAge: 80, maxAge: 100, label: "暮年与人生结局", directionMode: "event-inferred", contentAvailable: false },
  ]);

  function getLifeStage(age) {
    const value = Math.max(0, Number(age) || 0);
    return STAGES.find((stage) => value >= stage.minAge && (stage.maxAge === null || value <= stage.maxAge))?.id ?? "elder";
  }

  function getStageDefinition(ageOrId) {
    return typeof ageOrId === "string"
      ? STAGES.find((stage) => stage.id === (ageOrId === "laterLife" ? "expansion" : ageOrId))
      : STAGES.find((stage) => stage.id === getLifeStage(ageOrId));
  }

  function developmentPolicy(age) {
    const stage = getStageDefinition(age);
    return { stageId: stage.id, directionMode: stage.directionMode, contentAvailable: stage.contentAvailable,
      canFarm: age >= 15, canTrade: age >= 15, canStudy: age >= 15, canSocialize: age >= 15 };
  }
  window.LifeStage = { STAGES, getLifeStage, getStageDefinition, developmentPolicy };
})();
