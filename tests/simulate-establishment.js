/* eslint-disable no-console */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const root = path.resolve(__dirname, "..");
global.window = global;
global.Image = function Image() {};

[
  "setup-data.js", "avatar-data.js", "progression-data.js", "life-data.js", "life-stage.js",
  "economy-data.js", "money-utils.js", "characters.js", "events.js", "story-data.js",
  "mainline-data.js", "event-pool-data.js", "establishment-data.js", "social-data.js",
  "game-engine.js", "progression-engine.js", "economy-engine.js", "social-engine.js",
  "establishment-engine.js", "event-scheduler.js", "platform/family-score.js", "platform/save-schema.js",
].forEach((file) => vm.runInThisContext(fs.readFileSync(path.join(root, file), "utf8"), { filename: file }));

function rng(seed) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 0x100000000;
  };
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function makeState(index, random) {
  const gender = index % 2 ? "female" : "male";
  const identityKey = Object.keys(IDENTITY_DATA)[index % Object.keys(IDENTITY_DATA).length];
  const state = {
    name: `${gender === "male" ? "沈" : "顾"}${index}`, surname: gender === "male" ? "沈" : "顾",
    identityKey, identity: IDENTITY_DATA[identityKey].name, gender,
    avatarId: `${gender}_${String(index % 5 + 1).padStart(2, "0")}`,
    age: 21, demoYear: 6, money: 25 + (index % 4) * 25, moneyWen: (25 + (index % 4) * 25) * 1000,
    land: index % 3, grain: 6, connections: 3, reputation: 7,
    intellect: 22 + (index % 24), farming: 20 + (index % 27), commerce: 20 + (index % 29),
    charm: 22 + (index % 25), diligence: 24 + (index % 23),
    baseAbilities: { intellect: 5, farming: 5, commerce: 5, charm: 5, diligence: 5 }, childhoodBonus: {},
    familyId: null, flags: {}, items: {}, experiences: [], eventHistory: [], occurredEvents: {}, chainProgress: {},
    relationships: GameEngine.createRelationships(CHARACTER_DATA), annualGoalHistory: [],
    stageGoal: { id: "build-shop", completed: true, targets: {}, peaks: {} },
    nextChapterGoal: { hookId: ["study", "trade", "estate", "family", "family-secret"][index % 5], goal: "继续生活" },
  };
  EconomyEngine.initializeEconomy(state, ECONOMY_CONFIG, random);
  EventScheduler.initialize(state);
  SocialEngine.initialize(state);
  GameEngine.migrateState(state);
  EstablishmentEngine.initializeStage(state, random);
  const person = Object.values(state.socialPeople)[index % Object.values(state.socialPeople).length];
  person.knownSinceMonth = 0;
  const relation = state.relationships[person.id];
  relation.value = 7;
  relation.internalRelationValue = 7;
  relation.relationStage = index % 3 === 0 ? "有意之人" : "朋友";
  if (!state.socialState.knownIds.includes(person.id)) state.socialState.knownIds.push(person.id);
  if (relation.relationStage === "有意之人") state.familyState.courtshipPersonId = person.id;
  return state;
}

function eligibleChoices(event, state) {
  return event.options.filter((option) => option.schedulerAllowed !== false && GameEngine.meetsConditions(option.conditions, state, { identityKey: state.identityKey }));
}

function resolve(state, event, option, random) {
  if (!event || !option) return;
  GameEngine.applyEffects(state, option.effects, CHARACTER_DATA);
  if (option.specialAction?.type?.startsWith("establishment-")) EstablishmentEngine.applyAction(state, option.specialAction, event, random);
  EventScheduler.recordSelection(state, event, option, EVENT_SCHEDULER_CONFIG, ECONOMY_CONFIG, random);
  GameEngine.markEventResolved(state, event, option);
  EstablishmentEngine.updateStageGoal(state, event);
}

function targeted(state, id, optionId, random) {
  const source = ESTABLISHMENT_EVENT_POOL.find((event) => event.id === id);
  const event = EventScheduler.selectGeneral(source ? [source] : [], state, { identityKey: state.identityKey }, GameEngine, EVENT_SCHEDULER_CONFIG, { random });
  if (!event) return false;
  const options = eligibleChoices(event, state);
  const option = options.find((entry) => entry.id === optionId) ?? options[0];
  if (!option) return false;
  resolve(state, event, option, random);
  return true;
}

function simulate(index) {
  const random = rng(index + 71);
  const state = makeState(index, random);
  const originalAvatarId = state.avatarId;
  const assetCountAtStart = Object.keys(state.assets).length;
  let priorMoneyForPurchase = null;
  let purchaseCost = null;

  for (let year = ESTABLISHMENT_CONFIG.startDemoYear; year <= ESTABLISHMENT_CONFIG.endDemoYear; year += 1) {
    state.demoYear = year;
    state.annualFocus = ["farming", "learning", "trade", "community", "rest"][(year + index) % 5];
    state.annualGoal = ProgressionEngine.createAnnualGoal(state, state.annualFocus);

    if (index % 3 === 0 && year === 8) targeted(state, "est-courtship-confirm", "courtship-accept", random);
    if (index % 3 === 0 && year === 9) targeted(state, "est-wedding-plans", "wedding-simple", random);
    if (index % 4 === 0 && year === 10 && state.spouseId) targeted(state, "est-child-arrival", "child-welcome-an", random);
    if (index % 8 === 0 && year === 13 && state.spouseId) targeted(state, "est-child-arrival", "child-welcome-wang", random);
    if (index % 3 === 1 && year === 8) {
      priorMoneyForPurchase = state.moneyWen;
      purchaseCost = 8000;
      targeted(state, "est-first-business", "business-lease", random);
    }

    EconomyEngine.advanceMonths(state, 6, ECONOMY_CONFIG, random);
    const focusEvent = EventScheduler.selectGeneral(
      [...GENERAL_EVENT_POOL, ...ESTABLISHMENT_EVENT_POOL], state, { identityKey: state.identityKey }, GameEngine,
      EVENT_SCHEDULER_CONFIG, { guaranteedFocus: true, random },
    );
    if (focusEvent) {
      const options = eligibleChoices(focusEvent, state);
      resolve(state, focusEvent, options[Math.floor(random() * options.length)] ?? options[0], random);
    }
    EconomyEngine.advanceMonths(state, 6, ECONOMY_CONFIG, random);
    const familyEvent = EventScheduler.selectGeneral(
      ESTABLISHMENT_EVENT_POOL, state, { identityKey: state.identityKey }, GameEngine,
      EVENT_SCHEDULER_CONFIG, { random },
    );
    if (familyEvent) {
      const options = eligibleChoices(familyEvent, state);
      resolve(state, familyEvent, options[Math.floor(random() * options.length)] ?? options[0], random);
    }
  }

  const summary = EstablishmentEngine.buildSummary(state);
  assert(state.age === 35, `run ${index}: age ${state.age}`);
  assert(state.currentLifeStage === "establishment", `run ${index}: wrong stage`);
  assert(state.avatarId === originalAvatarId, `run ${index}: avatar changed`);
  assert(AvatarSystem.frameFor(state.gender, state.avatarId, 35).stage === "middle", `run ${index}: no middle avatar`);
  assert(state.childIds.length <= 2, `run ${index}: too many children`);
  assert(new Set(state.childIds).size === state.childIds.length, `run ${index}: duplicated child`);
  assert(!state.spouseId || Object.keys(state.householdMembers).filter((id) => id === state.spouseId).length === 1, `run ${index}: duplicated spouse`);
  assert(Number.isFinite(state.moneyWen) && Number.isFinite(state.money), `run ${index}: invalid money`);
  assert(summary && !/undefined|NaN|Infinity/.test(summary.biography), `run ${index}: invalid summary`);
  assert(Number.isFinite(summary.annualIncome) && summary.annualIncome > 0, `run ${index}: missing annual household income`);
  Object.values(state.eventSchedule.records).forEach((record) => assert((record.currentBeat ?? 0) <= (record.maxBeats ?? 1), `run ${index}: event exceeded max beats`));
  state.childIds.forEach((id) => {
    const child = state.householdMembers[id];
    assert(child.ageMonths === state.economy.calendar.monthsElapsed - child.birthMonth, `run ${index}: child age drift`);
    const lines = EconomyEngine.calculateHouseholdExpenses(state).filter((line) => line.key === `living:${id}`);
    assert(lines.length === 1, `run ${index}: child expense duplicated`);
  });
  if (purchaseCost && Object.keys(state.assets).length > assetCountAtStart) {
    assert(priorMoneyForPurchase - state.moneyWen <= purchaseCost + 250000, `run ${index}: invalid purchase accounting`);
  }
  return state;
}

const migrated = SaveSchema.migrateSave({
  name: "旧档", age: 21, demoYear: 6, gender: "female", avatarId: "female_01", money: 10,
  relationships: {}, flags: {}, items: {}, experiences: [], annualGoalHistory: [], householdMembers: {}, assets: {},
});
assert(migrated.saveVersion === 2, "legacy save was not migrated to v2");
assert(Array.isArray(migrated.gameState.childIds), "legacy save missing childIds");

const legacyFullState = makeState(999, rng(999));
legacyFullState.age = 21;
legacyFullState.demoYear = 6;
legacyFullState.economy.calendar.monthsElapsed = 72;
legacyFullState.economy.calendar.month = 1;
legacyFullState.secondStageGoal = null;
legacyFullState.stateVersion = 3;
legacyFullState.saveVersion = 1;
const resumed = SaveSchema.migrateSave({ saveVersion: 1, gameState: legacyFullState }).gameState;
EstablishmentEngine.initializeStage(resumed, rng(1001));
assert(resumed.age === 22 && resumed.demoYear === 8, "full age-21 save cannot enter age 22");
assert(resumed.secondStageGoal?.id, "full age-21 save did not generate second-stage goal");
assert(resumed.relationships && resumed.assets && resumed.items, "full age-21 save lost persistent systems");

const results = Array.from({ length: 300 }, (_, index) => simulate(index));
const report = {
  runs: results.length,
  male: results.filter((state) => state.gender === "male").length,
  female: results.filter((state) => state.gender === "female").length,
  unmarried: results.filter((state) => !state.spouseId).length,
  married: results.filter((state) => state.spouseId).length,
  withChildren: results.filter((state) => state.childIds.length).length,
  withoutChildren: results.filter((state) => !state.childIds.length).length,
  withOperatingAssets: results.filter((state) => Object.values(state.assets).some((asset) => ["shop", "workshop", "rental"].includes(asset.type))).length,
  stageGoals: [...new Set(results.map((state) => state.secondStageGoal.id))].sort(),
};
console.log(JSON.stringify(report, null, 2));
