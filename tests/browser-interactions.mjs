import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { BrowserTab, setup, step } from './browser-runtime.mjs';

async function click(tab, selector, text = '') {
  let point;
  for (let attempt = 0; attempt < 40; attempt++) {
    point = await tab.evaluate(`(() => {
    const el = [...document.querySelectorAll(${JSON.stringify(selector)})].find(node => node.textContent.includes(${JSON.stringify(text)}));
    if (!el) throw new Error('missing control: ' + ${JSON.stringify(selector + ' ' + text)});
    el.scrollIntoView({block:'center'});
    const r = el.getBoundingClientRect();
    const x=r.left+r.width/2,y=r.top+r.height/2;
    return {x,y,ready:el.contains(document.elementFromPoint(x,y))};
  })()`);
    if (point.ready) break;
    await delay(50);
  }
  if (!point.ready) throw new Error(`control covered: ${selector} ${text}`);
  await tab.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: point.x, y: point.y, button: 'left', clickCount: 1 });
  await tab.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: point.x, y: point.y, button: 'left', clickCount: 1 });
}
async function run(name, fn, seed, identityIndex = 0) {
  const tab = await BrowserTab.open(seed);
  try {
    await setup(tab, identityIndex);
    await step(tab, '务农'); await step(tab, '务农'); // opening choice and continue
    await fn(tab);
    assert.deepEqual(tab.errors, []);
    return { name, ok: true };
  } catch (error) {
    return { name, ok: false, message: error.stack ?? String(error), browserErrors: tab.errors,
      diagnostics: await tab.evaluate('GameDiagnostics.entries()').catch(() => []) };
  } finally { await tab.close(); }
}
const results = [];
results.push(await run('开局至年度方向及下一事件', async tab => {
  assert.equal(await tab.evaluate('currentGameState.eventSchedule.stageState'), 'year_start_focus');
  await click(tab, '#event-options button', '务农');
  assert.equal(await tab.evaluate('eventResult.hidden'), false);
  await click(tab, '#next-event-button');
  assert.notEqual(await tab.evaluate('currentGameState.eventSchedule.stageState'), 'year_start_focus');
}, 51001));
results.push(await run('租田、行囊与关闭弹窗', async tab => {
  await click(tab, '#event-options button', '务农'); await click(tab, '#next-event-button');
  assert.ok((await tab.evaluate('currentEvent.id')).startsWith('farm-no-land:'));
  await click(tab, '#event-options button', '租1亩');
  assert.equal(await tab.evaluate('FarmEngine.leased(currentGameState)'), 1);
  await click(tab, '#next-event-button');
  await tab.evaluate('showInventoryDialog(); true');
  assert.equal(await tab.evaluate('itemDialog.open'), true);
  await click(tab, '#item-dialog button', '关闭');
  assert.equal(await tab.evaluate('itemDialog.open'), false);
}, 51002, 1));
results.push(await run('行囊播种与田产收获', async tab => {
  await tab.evaluate('FarmEngine.rent(currentGameState,1,1); FarmEngine.grantSeeds(currentGameState,"greens",1); true');
  await tab.evaluate('showInventoryDialog(); true');
  await click(tab, '#item-dialog-content button', '去播种');
  await click(tab, '#item-dialog-content button', '确认播种');
  assert.equal(await tab.evaluate('currentGameState.farm.batches.length'), 1);
  await tab.evaluate('currentGameState = SaveSchema.migrateSave(JSON.parse(JSON.stringify(SaveSchema.createSave(currentGameState,{platform:"web"}))),{platform:"web"}).gameState; renderEventStats(); showFarmlandDrawer(); true');
  assert.equal(await tab.evaluate('currentGameState.farm.batches.length'), 1);
  await tab.evaluate('currentGameState.economy.calendar.monthsElapsed += 2; FarmEngine.advanceMonth(currentGameState); showFarmlandDrawer(); true');
  await click(tab, '#item-dialog-content button', '收获这批作物');
  if (!(await tab.evaluate('currentGameState.farm.batches[0].harvested'))) await click(tab, '#item-dialog-content button', '照常收割');
  assert.equal(await tab.evaluate('currentGameState.farm.batches[0].harvested'), true);
  assert.equal(await tab.evaluate('statusAbilities.querySelector("[data-ability=farming] .status-ability-delta")?.textContent'), '+1');
  assert.equal(await tab.evaluate('FarmEngine.settleHarvest(currentGameState,currentGameState.farm.batches[0].id).ok'), false);
}, 51003));
results.push(await run('事件结算后切换页面再继续', async tab => {
  await click(tab, '#event-options button', '读书');
  await click(tab, '[data-tool-panel="assets"]');
  await click(tab, '[data-tool-panel="life"]');
  await click(tab, '#next-event-button');
  assert.equal(await tab.evaluate('eventResult.hidden'), true);
  assert.ok((await tab.evaluate('currentEvent.id')).length > 0);
}, 51004));
const failures = results.filter(result => !result.ok);
console.log(JSON.stringify({ mobilePaths: results.length, passed: results.length - failures.length, failures }, null, 2));
process.exitCode = failures.length ? 1 : 0;
