import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const window = {
  ExamEngine: { ranks: [] },
  AvatarSystem: { repairAvatarState: () => {} },
  EstablishmentEngine: { migrateState: () => {} },
  PersonalityEngine: { migrate: () => {} },
  LongProjectEngine: { migrate: () => {} },
  FarmEngine: { migrate: () => {} },
  FocusEngine: { migrate: () => {} },
  NotificationEngine: { migrate: () => {}, clear: () => {} },
  FamilyLife: { migrate: state => state, captureChildNodes: () => {} },
  FamilyScore: { calculateFamilyScore: () => 0 },
};
const context = vm.createContext({ window });
for (const file of ['economy-data.js', 'money-utils.js', 'career-growth-data.js', 'career-engine.js', 'asset-engine.js', 'game-engine.js', 'platform/save-schema.js']) {
  vm.runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context, { filename: file });
}
window.ESTABLISHMENT_CONFIG = { spouseExpense: 280, childExpense: {} };

function state(careerId, wage, historyWage = wage) {
  return {
    name: '测试人物', age: 25, demoYear: 11, moneyWen: 5000, money: 5,
    intellect: 50, commerce: 50, charm: 50, reputation: 10,
    careerId, careerHistory: careerId && historyWage !== null ? [{ careerId, monthlyIncome: historyWage, month: 96, age: 23 }] : [],
    householdMembers: { protagonist: { id: 'protagonist', role: 'protagonist', baseMonthlyIncome: wage } },
    assets: {}, residence: { typeId: 'bare', level: 1, housingVersion: 2 },
    economy: { balanceVersion: 1, calendar: { month: 1, monthsElapsed: 120 }, ledger: [{ label: '历史月结', income: 1234, net: 1234 }], market: { offers: [], active: false } },
    experiences: [], flags: {}, eventSchedule: { stageState: 'year_start_events', stageQueue: [] },
  };
}

let cases = 0;
function check(label, original, expected) {
  const historicalLedger = JSON.stringify(original.economy.ledger);
  const migrated = window.GameEngine.migrateState(original);
  window.AssetEngine.migrate(migrated);
  assert.equal(migrated.householdMembers.protagonist.baseMonthlyIncome, expected, `${label}: migration`);
  assert.equal(JSON.stringify(migrated.economy.ledger), historicalLedger, `${label}: historical ledger`);
  const saved = window.SaveSchema.createSave(migrated);
  assert.equal(saved.saveVersion, 11, `${label}: save version`);
  assert.equal(window.SaveSchema.verifySave(saved), true, `${label}: checksum`);
  const restored = window.SaveSchema.migrateSave(JSON.parse(JSON.stringify(saved))).gameState;
  assert.equal(restored.householdMembers.protagonist.baseMonthlyIncome, expected, `${label}: reload`);
  assert.equal(JSON.stringify(restored.economy.ledger), historicalLedger, `${label}: reloaded ledger`);
  cases++;
}

const highToLow = state('bookkeeper', 1000);
window.CareerEngine.applyAction(highToLow, { type: 'career-accept', careerId: 'community-notable' });
check('高薪转低薪', highToLow, 800);

const lowToHigh = state('community-notable', 800);
window.CareerEngine.applyAction(lowToHigh, { type: 'career-accept', careerId: 'bookkeeper' });
check('低薪转高薪', lowToHigh, 1000);

check('无职业恢复基础收入', state(null, 1000), 500);
check('旧档无职业历史', state('bookkeeper', 1800, null), 1000);
check('记录中的特殊工资', state('bookkeeper', 1375), 1375);
check('未知职业保留旧档工资', state('retired-role', 725), 725);

const v9 = window.SaveSchema.migrateSave({ saveVersion: 9, gameState: state('community-notable', 1000, 800) });
assert.equal(v9.saveVersion, 11);
assert.equal(v9.gameState.householdMembers.protagonist.baseMonthlyIncome, 800);
assert.equal(v9.gameState.economy.ledger[0].income, 1234);
cases++;

const age35 = state('bookkeeper', 1375);
age35.age = 35;
age35.demoYear = 20;
age35.stage35Summary = { age: 35, preserved: true };
age35.spouseId = 'partner-1';
age35.childIds = ['child-1'];
age35.relationships = { 'partner-1': { relationStage: '伴侣' } };
age35.assets.shop = { id: 'shop', type: 'shop', level: 2 };
const v10 = window.SaveSchema.migrateSave({ saveVersion: 10, gameState: age35 });
assert.equal(v10.saveVersion, 11);
assert.equal(v10.gameState.stage35Summary.preserved, true);
assert.equal(v10.gameState.householdMembers.protagonist.baseMonthlyIncome, 1375);
assert.equal(v10.gameState.spouseId, 'partner-1');
assert.equal(JSON.stringify(v10.gameState.childIds), '["child-1"]');
assert.equal(v10.gameState.assets.shop.type, 'shop');
assert.equal(v10.gameState.careerClock.careerId, 'bookkeeper');
cases++;

console.log(JSON.stringify({ careerIncomeMigration: cases, passed: cases }));
