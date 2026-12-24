import { setTimeout as delay } from 'node:timers/promises';

const endpoint = 'http://127.0.0.1:9222';
const gameUrl = 'http://127.0.0.1:8765/index.html?debug=1';

class BrowserTab {
  constructor(socket, targetId) {
    this.socket = socket;
    this.targetId = targetId;
    this.nextId = 1;
    this.pending = new Map();
    this.errors = [];
    socket.addEventListener('message', ({ data }) => {
      const packet = JSON.parse(data);
      if (packet.id) {
        const pending = this.pending.get(packet.id);
        if (!pending) return;
        this.pending.delete(packet.id);
        packet.error ? pending.reject(new Error(packet.error.message)) : pending.resolve(packet.result);
      } else if (packet.method === 'Runtime.exceptionThrown') {
        this.errors.push(packet.params.exceptionDetails.text + ': ' + (packet.params.exceptionDetails.exception?.description ?? ''));
      } else if (packet.method === 'Log.entryAdded' && packet.params.entry.level === 'error') {
        const entry = packet.params.entry;
        if (!entry.url?.endsWith('/favicon.ico')) this.errors.push(`${entry.text} ${entry.url ?? ''}`);
      }
    });
  }
  static async open(seed) {
    const target = await (await fetch(`${endpoint}/json/new?about:blank`, { method: 'PUT' })).json();
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
    const tab = new BrowserTab(socket, target.id);
    await tab.send('Page.enable'); await tab.send('Runtime.enable'); await tab.send('Log.enable'); await tab.send('Network.enable'); await tab.send('Network.setCacheDisabled', { cacheDisabled: true });
    await tab.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { let x = ${seed >>> 0}; Math.random = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296); })();` });
    await tab.send('Page.navigate', { url: `${gameUrl}&seed=${seed}&build=${Date.now()}` });
    for (let i = 0; i < 100; i++) {
      try { if (await tab.evaluate('document.readyState === "complete" && typeof prepareCharacterState === "function"')) break; } catch {}
      await delay(50);
    }
    return tab;
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  }
  async close() {
    this.socket.close();
    await fetch(`${endpoint}/json/close/${this.targetId}`).catch(() => {});
  }
}

async function setup(tab, identityIndex) {
  return tab.evaluate(`(() => {
    platformService.scheduleAutoSave = () => Promise.resolve({ok:true});
    selectedGender = ${identityIndex % 2 ? "'female'" : "'male'"};
    selectedIdentityKey = Object.keys(identities)[${identityIndex % 4}];
    prepareCharacterState();
    currentGameState.age = 15;
    currentGameState.surname = '测'; currentGameState.givenName = '试'; currentGameState.name = '测试';
    currentGameState.avatar = avatarSystem.randomAvatar(selectedGender);
    currentGameState.avatarId = currentGameState.avatar.id;
    enterGameButton.click();
    return { identity: selectedIdentityKey, stage: currentGameState.eventSchedule.stageState };
  })()`);
}

async function step(tab, focus) {
  return tab.evaluate(`(() => {
    const s = currentGameState;
    const before = { age: s.age, year: s.demoYear, month: s.economy.calendar.monthsElapsed, stage: s.eventSchedule.stageState, event: currentEvent?.id, queue: s.eventSchedule.stageQueue.length };
    if (itemDialog.open) {
      const naming = [...itemDialogContent.querySelectorAll('button')].find(button => button.textContent.includes('确认姓名'));
      if (naming) naming.click(); else itemDialog.close();
      return {...before, action:'close-drawer'};
    }
    if (!endingScreen.hidden) {
      if (!continueLifeButton.hidden) { continueLifeButton.click(); return {...before, action:'continue-life'}; }
      return {...before, action:'ending'};
    }
    if (!eventResult.hidden) { nextEventButton.click(); return {...before, action:'next', disabled:nextEventButton.disabled}; }
    const buttons = [...eventOptions.querySelectorAll('button:not([disabled])')];
    if (!buttons.length) return {...before, action:'no-option', text:eventOptions.textContent};
    const labelOf = button => button.querySelector('.event-option-label')?.textContent ?? button.textContent;
    const focused = s.eventSchedule.stageState === 'year_start_focus' ? buttons.find(button => labelOf(button).includes(${JSON.stringify(focus)})) : null;
    const farmChoice = currentEvent?.id?.startsWith('farm-no-land:') ? buttons.find(button => /帮耕|租1亩/.test(labelOf(button))) : null;
    const careerAccept = ['谋生机会','挖角邀约','同业邀约','晚年邀约'].includes(currentEvent?.category)
      ? buttons.find(button => /接任|转任/.test(labelOf(button)) && !/暂|拒/.test(labelOf(button))) : null;
    const preferred = focused ?? farmChoice ?? careerAccept ?? buttons.find(button => /照常|暂缓|留下|谢过|暂不|普通|妥当/.test(labelOf(button))) ?? buttons[0];
    preferred.click();
    return {...before, action:'choose', choice:labelOf(preferred).slice(0,70), resultHidden:eventResult.hidden};
  })()`);
}

function validate(snapshot) {
  return snapshot && Number.isFinite(snapshot.moneyWen) && snapshot.moneyWen >= 0
    && Object.values(snapshot.seeds).every(Number.isFinite)
    && Object.values(snapshot.seeds).every(value => value >= 0)
    && Object.values(snapshot.crops).every(stock => Number.isFinite(stock.quantity) && stock.quantity >= 0)
    && snapshot.batches.every(batch => Number.isFinite(batch.acres) && batch.acres > 0);
}

async function runLife(seed, identityIndex, focus, { targetAge = 35 } = {}) {
  const tab = await BrowserTab.open(seed);
  const path = [];
  const careerChoices = [];
  try {
    const setupResult = await setup(tab, identityIndex);
    for (let i = 0; i < (targetAge > 35 ? 1600 : 750); i++) {
      const result = await step(tab, focus);
      if (result.event?.startsWith('career-') && result.action === 'choose') careerChoices.push({ event: result.event, choice: result.choice });
      path.push(result);
      if (path.length > 20) path.shift();
      if (result.action === 'no-option') throw new Error(`stalled: ${JSON.stringify(result)}`);
      if (tab.errors.length) throw new Error(`browser errors: ${tab.errors.join(' | ')}`);
      const snapshot = await tab.evaluate('({age:currentGameState.age,moneyWen:currentGameState.moneyWen,seeds:currentGameState.farm?.seeds??{},crops:currentGameState.farm?.harvestInventory??{},batches:currentGameState.farm?.batches??[],stage:currentGameState.eventSchedule.stageState,event:currentEvent?.id,resultHidden:eventResult.hidden,ending:!endingScreen.hidden})');
      if (!validate(snapshot)) throw new Error(`invalid-state: ${JSON.stringify(snapshot)}`);
      if (result.action === 'next' && result.disabled && !snapshot.ending && !snapshot.resultHidden && snapshot.event === result.event) throw new Error(`stalled: ${JSON.stringify(result)}`);
      if (snapshot.age >= targetAge && snapshot.ending) return { ok: true, seed, identity: setupResult.identity, steps: i + 1,
        ...(targetAge > 35 ? { careerChoices: careerChoices.slice(-12), ...await tab.evaluate('({achievements:currentGameState.careerAchievements?.length??0,careerHistoryCount:currentGameState.careerHistory?.length??0,careerId:currentGameState.careerId,maxCareerMerit:Math.max(0,...Object.values(currentGameState.careerMerit??{})),expansionEvents:currentGameState.eventSchedule.history.filter(entry=>entry.eventId?.startsWith("exp-")).length,careerScenes:currentGameState.eventSchedule.history.filter(entry=>entry.eventId?.startsWith("career-scene-")).length,abilities:[currentGameState.intellect,currentGameState.commerce,currentGameState.farming,currentGameState.diligence],availableJobs:CareerEngine.available(currentGameState).length,careerClock:currentGameState.careerClock})') } : {}) };
    }
    throw new Error('step limit reached');
  } catch (error) {
    const diagnostics = await tab.evaluate('window.GameDiagnostics?.entries() ?? []').catch(() => []);
    return { ok: false, seed, identity: identityIndex, focus, message: error.stack ?? String(error), path, diagnostics, browserErrors: tab.errors };
  } finally { await tab.close(); }
}

export { BrowserTab, setup, step, runLife };
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const seeds = Number(process.argv[2] ?? 24);
  const focuses = ['务农', '读书', '经商', '经营人脉', '休养与家事'];
  const results = [];
  for (let i = 0; i < seeds; i++) {
    const focus = focuses[i < Math.ceil(seeds * .45) ? 0 : i % focuses.length];
    results.push(await runLife(1001 + i * 7919, i, focus));
  }
  const failed = results.filter(result => !result.ok);
  console.log(JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.length, failures: failed }, null, 2));
  process.exitCode = failed.length ? 1 : 0;
}
