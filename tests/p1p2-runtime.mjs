import assert from 'node:assert/strict';
import { BrowserTab, setup } from './browser-runtime.mjs';

const cases = [];
async function run(name, seed, check) {
  const tab = await BrowserTab.open(seed);
  try {
    await setup(tab, 1);
    await check(tab);
    assert.deepEqual(tab.errors, []);
    cases.push({ name, ok: true });
  } catch (error) {
    cases.push({ name, ok: false, error: error.stack ?? String(error), browserErrors: tab.errors,
      diagnostics: await tab.evaluate('GameDiagnostics.entries()').catch(() => []) });
  } finally { await tab.close(); }
}

await run('新开局与旧通知清理', 73001, async tab => {
  const result = await tab.evaluate('(() => { updateNotificationUI(); return { count:NotificationEngine.active(currentGameState,"relation").length, badge:!!document.querySelector("[data-tool-panel=relations] .game-notification-dot"), known:currentGameState.socialState.knownIds.length }; })()');
  assert.deepEqual(result, { count: 0, badge: false, known: 0 });
  const cleaned = await tab.evaluate(`(() => {
    const s=currentGameState, entry=(id,objectId)=>({notificationId:id,type:"relation",objectId,viewed:false,completed:false});
    s.notifications.push(entry("relation:shen-yan:old","shen-yan"),entry("relation:shen-yan:old","shen-yan"),entry("relation:ghost:old","ghost"),entry("relation:protagonist:old","protagonist"));
    NotificationEngine.migrate(s); updateNotificationUI();
    const relations=s.notifications.filter(n=>n.type==="relation");
    return {active:NotificationEngine.active(s,"relation").length,total:relations.length,allCompleted:relations.every(n=>n.completed)};
  })()`);
  assert.deepEqual(cleaned, { active: 0, total: 3, allCompleted: true });
});

await run('结识人物、查看清除与读档去重', 73002, async tab => {
  const created = await tab.evaluate(`(() => {
    const s=currentGameState; SocialEngine.introducePerson(s,"he-qinghe",1); updateNotificationUI();
    return {count:NotificationEngine.active(s,"relation").length,badge:!!document.querySelector("[data-tool-panel=relations] .game-notification-dot")};
  })()`);
  assert.deepEqual(created, { count: 1, badge: true });
  const cleared = await tab.evaluate(`(() => {
    showRelationsDrawer(); showKnownPersonDetail("he-qinghe");
    const s=currentGameState; const before=NotificationEngine.active(s,"relation").length;
    currentGameState=SaveSchema.migrateSave(JSON.parse(JSON.stringify(SaveSchema.createSave(s,{platform:"web"}))),{platform:"web"}).gameState;
    updateNotificationUI();
    return {before,after:NotificationEngine.active(currentGameState,"relation").length,history:currentGameState.notifications.filter(n=>n.type==="relation").length};
  })()`);
  assert.deepEqual(cleared, { before: 0, after: 0, history: 1 });
  const changed = await tab.evaluate(`(() => {
    const s=currentGameState;
    SocialEngine.changeRelation(s,"he-qinghe",2); updateNotificationUI(); showRelationsDrawer();
    const top=NotificationEngine.active(s,"relation").length;
    const lower=itemDialogContent.querySelectorAll(".game-notification-dot").length;
    showKnownPersonDetail("he-qinghe");
    SocialEngine.changeRelation(s,"he-qinghe",-2); updateNotificationUI();
    return {top,lower,afterView:NotificationEngine.active(s,"relation").length,previousCleared:s.notifications.filter(n=>n.type==="relation"&&n.completed).length};
  })()`);
  assert.deepEqual(changed, { top: 1, lower: 1, afterView: 1, previousCleared: 2 });
});

await run('孩子查看不误清提醒', 73003, async tab => {
  const result = await tab.evaluate(`(() => {
    const s=currentGameState, id="child-test", year=Math.floor(s.economy.calendar.monthsElapsed/12);
    s.householdMembers[id]={id,name:"小禾",role:"child",relation:"子女",age:5,gender:"female",interactions:[],childAbilities:{},memories:[]};
    s.childIds.push(id); s.familyGraph ??= {}; s.familyGraph[id]={parentIds:["protagonist"]};
    NotificationEngine.sync(s); const first=NotificationEngine.active(s,"child",id).length;
    showRelationsDrawer(); showFamilyTree(); showFamilyMemberCard(id);
    const viewed=NotificationEngine.active(s,"child",id).length;
    s.householdMembers[id].interactions.push({year,action:"play"},{year,action:"read"});
    NotificationEngine.sync(s);
    return {first,viewed,completed:NotificationEngine.active(s,"child",id).length};
  })()`);
  assert.deepEqual(result, { first: 1, viewed: 1, completed: 0 });
});

await run('陌生初遇与熟人求助', 73004, async tab => {
  const result = await tab.evaluate(`(() => {
    const s=currentGameState, meeting=SOCIAL_DATA.events.find(e=>e.id==="social-meeting"), help=SOCIAL_DATA.events.find(e=>e.id==="social-help-request");
    const first=SocialEngine.buildMeeting(s,meeting,()=>0);
    const personId=first.personProfileId;
    SocialEngine.applyAction(s,first.options.find(o=>o.id==="meet-ignore").specialAction,first);
    const stillUnknown=!s.socialState.knownIds.includes(personId);
    const again=SocialEngine.buildMeeting(s,meeting,()=>0);
    const stranger=SocialEngine.buildHelpRequest(s,help,()=>0);
    SocialEngine.introducePerson(s,"he-qinghe",1);
    SocialEngine.addMemory(s,"he-qinghe","test-help","你曾替对方找过农具",2);
    const friend=SocialEngine.buildHelpRequest(s,help,()=>0);
    return {stillUnknown,recalls:again.description.includes("上次"),stranger:!stranger.description.includes("登门求助") && stranger.options.some(o=>o.id==="first-decline"),friend:friend.description.includes("找过农具")};
  })()`);
  assert.deepEqual(result, { stillUnknown: true, recalls: true, stranger: true, friend: true });
});

await run('田产标签优先级、跳转与22岁方向', 73005, async tab => {
  const result = await tab.evaluate(`(() => {
    const s=currentGameState;
    updateFarmSceneStatus(); const noLand=sceneFarmStatus.hidden;
    FarmEngine.rent(s,2,1); updateFarmSceneStatus(); const idle=sceneFarmStatus.textContent;
    FarmEngine.grantSeeds(s,"greens",1); FarmEngine.sow(s,"greens",1); updateFarmSceneStatus(); const growing=sceneFarmStatus.textContent;
    s.economy.calendar.monthsElapsed+=2; FarmEngine.advanceMonth(s); updateFarmSceneStatus(); const mature=sceneFarmStatus.textContent;
    const eventId=currentEvent.id; sceneFarmStatus.click(); const opened=itemDialog.open; itemDialog.close(); const preserved=currentEvent.id===eventId;
    s.economy.calendar.monthsElapsed=7; updateFarmSceneStatus(); const lease=sceneFarmStatus.textContent;
    s.activeEvent={id:"general-farm-anomaly",schedulerMeta:{variantId:"pests"}};s.activeEventResolved=false;updateFarmSceneStatus();const anomaly=sceneFarmStatus.textContent;
    renderEventStats(); s.moneyWen+=100; s.reputation+=1; s.farming+=1; renderEventStats();
    const feedback={money:statusMoney.dataset.delta,reputation:statusReputation.dataset.delta,farming:statusAbilities.querySelector("[data-ability=farming] .status-ability-delta")?.textContent};
    s.activeEvent=null; EstablishmentEngine.initializeStage(s); beginYear();
    return {noLand,idle,growing,mature,lease,anomaly,opened,preserved,feedback,stage:s.eventSchedule.stageState,event:currentEvent.id,policy:LifeStage.developmentPolicy(22).directionMode};
  })()`);
  assert.equal(result.noLand, true);
  assert.match(result.idle, /空闲2亩/);
  assert.match(result.growing, /青菜.*还有2个月/);
  assert.match(result.mature, /青菜可以收获/);
  assert.match(result.lease, /租田即将到期/);
  assert.match(result.anomaly, /田间出现虫害/);
  assert.equal(result.opened, true);
  assert.equal(result.preserved, true);
  assert.match(result.feedback.money, /\+100/);
  assert.equal(result.feedback.reputation, '+1');
  assert.equal(result.feedback.farming, '+1');
  assert.equal(result.stage, 'year_start_events');
  assert.ok(!result.event.startsWith('annual-focus-'));
  assert.equal(result.policy, 'event-inferred');
});

const failures = cases.filter(item => !item.ok);
console.log(JSON.stringify({ targeted: cases.length, passed: cases.length - failures.length, failures }, null, 2));
process.exitCode = failures.length ? 1 : 0;
