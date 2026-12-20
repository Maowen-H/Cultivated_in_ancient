import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const window = {
  MoneyUtils: { formatWen: value => `${value}文` },
  ECONOMY_CONFIG: { assets: { field: { type: 'field' } } },
  EconomyEngine: {
    createAsset: (template, id, extra) => ({ ...template, ...extra, id, instanceId: id, history: [] }),
    syncMoney: () => {},
    recordLedger: (state, entry) => state.economy.ledger.push(entry),
  },
  AssetEngine: { syncLand: () => {} },
  NotificationEngine: { add: () => {}, clear: () => {} },
  FamilyLife: { noteTendency: () => {} },
  SocialEngine: { changeRelation: () => {}, addMemory: () => {} },
};
vm.runInNewContext(readFileSync(new URL('../farm-engine.js', import.meta.url), 'utf8'), { window, Math });
const farm = window.FarmEngine;
const state = () => ({ age: 15, demoYear: 1, identityKey: 'farmer', moneyWen: 10000, assets: {}, relationships: {},
  economy: { calendar: { month: 2, monthsElapsed: 2 }, ledger: [], assetSequence: 0, rumors: [], market: { active: true, triggeredCount: 1 } } });
let checks = 0;
function check(value, expected = true) { assert.equal(value, expected); checks++; }

const s = state();
check(farm.sow(s, 'greens', 1).ok, false);
check(farm.buyLand(s, 1, farm.landUnitPrice(s)).ok);
check(farm.owned(s), 1);
check(farm.buyLand(s, 1, farm.landUnitPrice(s)).ok, false); // regular price exceeds remaining money
check(farm.sow(s, 'greens', 1).ok, false);
check(farm.buySeeds(s, 'greens', 1).ok);
check(farm.sow(s, 'greens', 1).ok);
check(farm.sow(s, 'greens', 1).ok, false);
const batch = s.farm.batches[0];
check(farm.settleHarvest(s, batch.id).ok, false);
const saved = structuredClone(s);
check(farm.migrate(saved).batches.length, 1);
saved.economy.calendar.monthsElapsed += 2;
saved.economy.calendar.month = 4;
farm.advanceMonth(saved);
check(farm.stage(saved.farm.batches[0], 4), 'mature');
check(farm.harvestEncounter(saved, batch.id, () => .42), 'storm');
check(farm.harvestEncounter(saved, batch.id, () => .99), 'storm');
const beforeHire = saved.moneyWen;
check(farm.settleHarvest(saved, batch.id, 'hire', () => .5).ok);
check(saved.moneyWen, beforeHire - 300);
check(farm.settleHarvest(saved, batch.id, 'hire').ok, false);
check(saved.moneyWen, beforeHire - 300);
check(saved.farm.harvestInventory.greens.quantity > 0);
const held = saved.farm.harvestInventory.greens.quantity;
check(farm.sellCrop(saved, 'greens', held).ok);
check(farm.sellCrop(saved, 'greens', 1).ok, false);
check(saved.farm.harvestInventory.greens.quantity, 0);
saved.economy.market.active = false;
check(farm.sellCrop(saved, 'greens', 1).ok, false);

const lease = state(); lease.age = 24;
check(farm.rent(lease, 1, 1).ok);
check(farm.rent(lease, 1, 1).ok); // two leases, independent expirations
check(farm.leased(lease), 2);
farm.grantSeeds(lease, 'herbs', 1);
lease.economy.calendar.monthsElapsed = 12;
check(farm.sow(lease, 'herbs', 1).ok, false); // only two months remain
lease.economy.calendar.monthsElapsed = 14;
farm.advanceMonth(lease);
check(farm.leased(lease), 0);
check(lease.farm.leases.every(item => item.status === 'expired'));
check(farm.sow(lease, 'herbs', 1).ok, false);

const crossYear = state(); crossYear.age = 24;
check(farm.rent(crossYear, 1, 1).ok);
farm.grantSeeds(crossYear, 'greens', 1);
crossYear.economy.calendar.monthsElapsed = 11;
crossYear.economy.calendar.month = 12;
check(farm.sow(crossYear, 'greens', 1).ok);
const resumed = structuredClone(crossYear);
resumed.demoYear = 2; resumed.economy.calendar.monthsElapsed = 13; resumed.economy.calendar.month = 2;
farm.advanceMonth(resumed);
check(farm.stage(resumed.farm.batches[0], 13), 'mature');
check(farm.settleHarvest(resumed, resumed.farm.batches[0].id, 'normal', () => .5).ok);
check(farm.settleHarvest(resumed, resumed.farm.batches[0].id, 'normal').ok, false);
console.log(JSON.stringify({ agricultureChecks: checks, passed: checks }));
