window.LIFE_CONFIG = {
  startingAge: 15,
  maximumAge: 100,
  demoYears: 6,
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
