(function () {
  const STAGES = Object.freeze([
    { id: "childhood", minAge: 0, maxAge: 14, label: "童年" },
    { id: "youth", minAge: 15, maxAge: 21, label: "青年" },
    { id: "establishment", minAge: 22, maxAge: 35, label: "立业成家" },
    { id: "expansion", minAge: 36, maxAge: 59, label: "家业扩张" },
    { id: "laterLife", minAge: 60, maxAge: 79, label: "中晚年" },
    { id: "elder", minAge: 80, maxAge: null, label: "高龄" },
  ]);

  function getLifeStage(age) {
    const value = Math.max(0, Number(age) || 0);
    return STAGES.find((stage) => value >= stage.minAge && (stage.maxAge === null || value <= stage.maxAge))?.id ?? "elder";
  }

  function getStageDefinition(ageOrId) {
    return typeof ageOrId === "string"
      ? STAGES.find((stage) => stage.id === ageOrId)
      : STAGES.find((stage) => stage.id === getLifeStage(ageOrId));
  }

  window.LifeStage = { STAGES, getLifeStage, getStageDefinition };
})();
