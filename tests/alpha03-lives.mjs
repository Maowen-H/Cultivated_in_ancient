import { runLife } from './browser-runtime.mjs';

const count = Number(process.argv[2] ?? 20);
const focuses = ['务农', '读书', '经商', '经营人脉', '休养与家事'];
const results = [];
for (let index = 0; index < count; index++) {
  const focus = focuses[index % focuses.length];
  results.push(await runLife(30003 + index * 7919, index, focus, { targetAge: 79 }));
}
const failures = results.filter(result => !result.ok);
console.log(JSON.stringify({ total: count, passed: count - failures.length, failed: failures.length,
  achievements: results.filter(result => result.ok).reduce((sum, result) => sum + result.achievements, 0),
  careersAccepted: results.filter(result => result.ok && result.careerHistoryCount > 0).length,
  careersAt79: results.filter(result => result.ok && result.careerId).length,
  maxMerit: Math.max(0, ...results.filter(result => result.ok).map(result => result.maxCareerMerit)),
  expansionEvents: results.filter(result => result.ok).reduce((sum, result) => sum + result.expansionEvents, 0),
  careerScenes: results.filter(result => result.ok).reduce((sum, result) => sum + result.careerScenes, 0),
  failures }, null, 2));
process.exitCode = failures.length ? 1 : 0;
