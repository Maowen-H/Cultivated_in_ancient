window.LIFE_CONFIG = {
  startingAge: 15,
  maximumAge: 100,
  demoYears: 6,
  ageRiskStartsAt: 40,
  initialState: {
    grainByIdentity: {
      "fallen-gentry": 5,
      "poor-scholar": 3,
      freeholder: 12,
      "merchant-branch": 7,
    },
    connections: 0,
  },
  startingMoney: {
    moneyGoalRange: [10, 30],
    targetMultiplierRange: [1.5, 3],
    moneyGoalIds: ["redeem-ancestral-home", "establish-trade-route"],
  },
  riskBands: [
    { minimumAge: 15, diseaseRisk: 0.005, accidentRisk: 0.004 },
    { minimumAge: 40, diseaseRisk: 0.015, accidentRisk: 0.007 },
    { minimumAge: 60, diseaseRisk: 0.035, accidentRisk: 0.012 },
    { minimumAge: 80, diseaseRisk: 0.07, accidentRisk: 0.02 },
  ],
  futureWorldEvents: [
    { id: "drought", label: "旱灾", mitigatedBy: ["grain", "money", "land", "diligence"] },
    { id: "epidemic", label: "疫病", mitigatedBy: ["medicine-stock", "money", "connections"] },
    { id: "war", label: "战乱", mitigatedBy: ["grain", "money", "connections", "reputation"] },
    { id: "trade-break", label: "商路中断", mitigatedBy: ["money", "grain", "commerce", "connections"] },
  ],
  implementationStatus: {
    aging: "demo-stage",
    diseaseState: "economy-member-status",
    worldEvents: "data-placeholder",
    maximumAge: "configured-not-simulated",
  },
};
