import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const window = {
  ECONOMY_CONFIG: { monthly: { protagonistIncome: 500 }, development: { careerIncome: {} } },
  ExamEngine: { ranks: [] },
  MoneyUtils: { formatWen: value => `${value}文`, clampWen: value => value },
  EconomyEngine: { syncMoney: () => {}, recordLedger: (state, entry) => { (state.economy.ledger ??= []).push(entry); } },
  NotificationEngine: { clear: () => {}, add: () => {} },
  ReputationEngine: { change: (state, value, reason) => { state.reputation += value; return `名望 ${value}：${reason}`; } },
  ItemActions: { addItem: (state, item) => { state.items[item.id] = { ...item, quantity: 1 }; } },
  AssetEngine: {
    quote: (_state, templateId) => ({ cost: 38000, template: { id: templateId, name: '测试铺面' } }),
    purchase: (state, templateId, _base, _partnership, _lease, expectedCost) => {
      if (expectedCost !== 38000 || state.moneyWen < expectedCost) return { ok: false, message: '现银不足' };
      state.moneyWen -= expectedCost;
      const asset = { id: templateId, name: '测试铺面', type: templateId };
      state.assets[templateId] = asset;
      return { ok: true, asset };
    },
  },
};
const context = vm.createContext({ window, Math });
for (const file of ['expansion-data.js', 'career-growth-data.js', 'career-engine.js']) {
  vm.runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context, { filename: file });
}
const engine = window.CareerEngine;
let checks = 0;
function state(careerId = null) {
  const job = engine.careers.find(entry => entry.id === careerId);
  return {
    age: 40, demoYear: 25, name: '测试', careerId, careerIdentity: job?.name ?? null,
    intellect: 90, commerce: 90, farming: 90, diligence: 90, reputation: 50, charm: 50,
    examProgress: { rankIndex: 5 }, moneyWen: 50000, identityKey: 'freeholder',
    economy: { calendar: { monthsElapsed: 360, month: 1 }, ledger: [] },
    householdMembers: { protagonist: { baseMonthlyIncome: job?.monthlyIncome ?? 500 } },
    careerHistory: job ? [{ careerId, name: job.name, month: 300, monthlyIncome: job.monthlyIncome }] : [],
    experiences: [], flags: {}, items: {}, assets: {}, careerMerit: {},
  };
}

for (const [route, path] of Object.entries(engine.paths)) {
  assert.ok(path.scenes.length >= 6, `${route}: six scene types`);
  assert.equal(new Set(path.scenes.map(scene => scene.id)).size, path.scenes.length);
  assert.ok(path.scenes.some(scene => scene.kind === 'achievement'));
  const s = state(path.jobs[2]);
  s.careerMerit[route] = 10;
  const scenes = engine.scenePool(s);
  assert.ok(scenes.length >= 6, `${route}: six reachable scenes`);
  assert.ok(scenes.every(scene => Number.isFinite(scene.baseWeight + scene.priority)), `${route}: schedulable weights`);
  assert.ok(scenes.every(scene => scene.choices.length >= 2));
  const achievement = scenes.find(scene => scene.id.includes(path.scenes.find(scene => scene.kind === 'achievement').id));
  engine.applyAction(s, achievement.choices[0].specialAction);
  engine.applyAction(s, achievement.choices[0].specialAction);
  assert.equal(s.careerAchievements.length, 1, `${route}: achievement once`);
  checks += 5;
}
assert.ok(window.EXPANSION_EVENT_POOL.every(event => Number.isFinite(event.baseWeight + event.priority)));
checks++;

const applicant = state(null);
applicant.age = 18;
applicant.demoYear = 4;
applicant.economy.calendar.monthsElapsed = 36;
assert.equal(engine.guaranteeDue(applicant), true);
const offer = engine.nextEvent(applicant);
assert.ok(offer && offer.options.some(choice => choice.specialAction?.type === 'career-accept'));
assert.equal(engine.guaranteeDue(applicant), false);
engine.applyAction(applicant, { type: 'career-decline' });
assert.equal(engine.guaranteeDue(applicant), false);
applicant.economy.calendar.monthsElapsed = 48;
assert.equal(engine.guaranteeDue(applicant), true);
checks += 5;

const promoted = state('county-scribe');
promoted.careerMerit.official = 10;
assert.equal(engine.promotionCandidate(promoted)?.next.id, 'county-magistrate');
assert.equal(promoted.careerId, 'county-scribe', 'candidate is not automatic promotion');
engine.applyAction(promoted, { type: 'career-promote', careerId: 'county-magistrate' });
assert.equal(promoted.careerId, 'county-magistrate');
assert.equal(promoted.householdMembers.protagonist.baseMonthlyIncome, 2200);
checks += 4;

const craft = state('craft-apprentice');
craft.craftSpecialty = '陶匠';
const craftScene = engine.scenePool(craft).find(scene => scene.id.includes('jade-flaw'));
assert.ok(craftScene.variants.some(variant => variant.description.includes('陶坯')));
assert.ok(!`${craftScene.title}${craftScene.variants.map(v => v.description).join('')}${craftScene.choices.map(v => v.result).join('')}`.includes('玉'));
engine.applyAction(craft, craftScene.choices[0].specialAction);
assert.equal(Object.keys(craft.items).length, 1);
assert.ok(Object.values(craft.items)[0].giftable && Object.values(craft.items)[0].sellable);
checks += 4;

const crisis = state('bookkeeper');
engine.applyAction(crisis, { type: 'career-risk', route: 'trade', severity: 'high', sceneId: 'false-goods', gainWen: 3000 });
engine.applyAction(crisis, { type: 'career-risk', route: 'trade', severity: 'high', sceneId: 'false-goods', gainWen: 3000 });
assert.equal(crisis.moneyWen, 53000, 'private gain is paid once');
assert.equal(crisis.economy.ledger.length, 1);
const consequence = crisis.careerPendingConsequences[0];
consequence.revealed = true;
crisis.economy.calendar.monthsElapsed = consequence.dueMonth;
assert.ok(engine.resolveDue(crisis).length > 0);
assert.equal(engine.resolveDue(crisis).length, 0, 'delayed consequence settles once');
checks += 4;

const resign = state('bookkeeper');
engine.applyAction(resign, { type: 'career-resign' });
assert.equal(resign.careerId, null);
assert.equal(resign.householdMembers.protagonist.baseMonthlyIncome, 500);
checks += 2;

const poached = state('chief-manager');
const originalTenureStart = engine.migrate(poached).careerStartMonth;
poached.careerClock.lastOfferMonth = 355;
const poach = engine.nextEvent(poached);
assert.equal(poach?.category, '挖角邀约');
engine.applyAction(poached, poach.options[0].specialAction);
assert.ok(window.CareerEngine.monthlyIncomeFor(poached) > 3000);
assert.equal(poached.careerClock.careerStartMonth, originalTenureStart, 'same role keeps tenure after changing employer');
poached.economy.calendar.monthsElapsed += 12;
assert.equal(engine.nextEvent(poached), null, 'poaching has a two-year cooldown');
checks += 4;

const selfEmployed = state('bookkeeper');
const originalRandom = context.Math;
context.Math = Object.assign(Object.create(Math), { random: () => 0.5 });
// The shop offer needs its own low probability roll.
context.Math.random = () => 0;
const venture = engine.specialOpportunity(selfEmployed);
assert.equal(venture?.category, '自立门户');
engine.applyAction(selfEmployed, venture.options[0].specialAction);
assert.equal(selfEmployed.careerId, null);
assert.equal(selfEmployed.assets.shop.type, 'shop');
context.Math = originalRandom;
checks += 3;

const retired = state('academy-head');
retired.age = 65;
retired.economy.calendar.monthsElapsed = 600;
retired.careerMerit.study = 6;
engine.applyAction(retired, { type: 'career-retire' });
assert.equal(engine.guaranteeDue(retired), false);
assert.equal(engine.nextEvent(retired), null);
context.Math = Object.assign(Object.create(Math), { random: () => 0 });
const adviser = engine.specialOpportunity(retired);
assert.equal(adviser?.category, '晚年邀约');
engine.applyAction(retired, adviser.options[0].specialAction);
assert.equal(retired.careerId, 'elder-adviser');
context.Math = originalRandom;
checks += 4;

console.log(JSON.stringify({ careerChecks: checks, passed: checks }));
