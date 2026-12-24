import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { BrowserTab, setup, step } from './browser-runtime.mjs';

async function click(tab, selector, text = '') {
  let point;
  for (let attempt = 0; attempt < 30; attempt++) {
    point = await tab.evaluate(`(() => {
      const el = [...document.querySelectorAll(${JSON.stringify(selector)})].find(node => node.textContent.includes(${JSON.stringify(text)}));
      if (!el) throw new Error('missing control');
      el.scrollIntoView({block:'center'});
      const box = el.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
      return {x,y,ready:el.contains(document.elementFromPoint(x,y)),cover:document.elementFromPoint(x,y)?.outerHTML?.slice(0,160),rect:[box.top,box.bottom],hidden:el.hidden};
    })()`);
    if (point.ready) break;
    await delay(50);
  }
  if (!point?.ready) throw new Error(`control covered: ${selector} ${text} ${JSON.stringify(point)}`);
  await tab.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: point.x, y: point.y, button: 'left', clickCount: 1 });
  await tab.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: point.x, y: point.y, button: 'left', clickCount: 1 });
}

const tab = await BrowserTab.open(63003);
const results = [];
try {
  await setup(tab, 2);
  let found = false;
  for (let index = 0; index < 650; index++) {
    if (await tab.evaluate('!endingScreen.hidden && currentGameState.age === 35')) { found = true; break; }
    const result = await step(tab, '经商');
    if (result.action === 'no-option') throw new Error(`stalled at ${result.event}`);
  }
  assert.equal(found, true);
  if (await tab.evaluate('itemDialog.open')) {
    const naming = await tab.evaluate('[...itemDialogContent.querySelectorAll("button")].some(button => button.textContent.includes("确认姓名"))');
    await click(tab, naming ? '#item-dialog-content button' : '#item-dialog button', naming ? '确认姓名' : '关闭');
  }
  await click(tab, '#continue-life-button');
  assert.equal(await tab.evaluate('currentGameState.age'), 36);
  assert.equal(await tab.evaluate('currentGameState.eventSchedule.stageState'), 'third_stage_intro');
  await click(tab, '#event-options button', '继续这一生');
  await click(tab, '#next-event-button');
  assert.equal(await tab.evaluate('currentGameState.eventSchedule.stageState'), 'year_start_events');
  results.push({ name: '35岁小结进入36岁', ok: true });

  await tab.evaluate('currentGameState.commerce = 90; CareerEngine.applyAction(currentGameState,{type:"career-accept",careerId:"bookkeeper"}); window.confirm=()=>true; showCharacterDrawer(); true');
  await click(tab, '#item-dialog-content button', '辞去当前职业');
  assert.equal(await tab.evaluate('currentGameState.careerId'), null);
  assert.equal(await tab.evaluate('currentGameState.householdMembers.protagonist.baseMonthlyIncome'), 500);
  assert.equal(await tab.evaluate('itemDialog.open'), true);
  await click(tab, '#item-dialog button', '关闭');
  assert.equal(await tab.evaluate('currentGameState.eventSchedule.stageState'), 'year_start_events');
  results.push({ name: '手机人物页辞职后返回剧情', ok: true });
  assert.deepEqual(tab.errors, []);
} catch (error) {
  results.push({ name: 'Alpha 0.3.0 手机交互', ok: false, error: error.stack ?? String(error), browserErrors: tab.errors });
} finally {
  await tab.close();
}
const failed = results.filter(result => !result.ok);
console.log(JSON.stringify({ mobilePaths: results.length, passed: results.length - failed.length, failures: failed }, null, 2));
process.exitCode = failed.length ? 1 : 0;
