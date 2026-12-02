#!/usr/bin/env node
/* 六按钮对应操作的端到端（不依赖本机 Chrome；直接打引擎 API，与页面按钮同语义） */
'use strict';

var fs = require('fs');
var path = require('path');
var Eng = require('./engine.js');

var report = [];
var errors = 0;
function fail(msg) { errors++; report.push('ERROR\t' + msg); }
function ok(msg) { report.push('OK\t' + msg); }

/* 再转一世 */
var st = Eng.createState({ seed: 7 });
var l1 = Eng.nextLife(st);
if (!l1) fail('再转一世失败'); else ok('再转一世');

/* 就此收束 */
var rec = Eng.endNow(st);
if (!rec || !st.ended || st.endReason !== 'manual') fail('就此收束失败'); else ok('就此收束');
if (rec.legend.indexOf('不是史料年份') < 0) fail('回顾图例缺失'); else ok('回顾图例');
if (rec.lives.some(function (x) { return x.lineStyle !== 'dashed' || x.exactWhen !== false; })) {
  fail('回顾线型必须虚线且 exactWhen=false');
} else ok('回顾全虚线');

/* 再开一局 */
st = Eng.createState({ seed: 8 });
Eng.nextLife(st);
if (st.lives.length !== 1) fail('再开一局失败'); else ok('再开一局');

/* 一路到现代 */
st = Eng.createState({ seed: 9 });
Eng.runToModern(st, 500);
if (!st.ended || st.lives.length < 5) fail('一路到现代失败'); else ok('一路到现代 lives=' + st.lives.length);
if (st.lives[st.lives.length - 1].deathYear > Eng.META.axisEnd) fail('越过现代'); else ok('未越现代');

/* 从1900另开 */
st = Eng.createState({ seed: 10, startYear: 1900 });
var l = Eng.nextLife(st);
if (!l || l.birthYear < 1900) fail('从1900另开失败'); else ok('从1900另开 birth=' + l.birthYear);
Eng.runToModern(st, 500);
if (st.lives.length < 4) fail('1900 开局世数过稀 lives=' + st.lives.length);
else ok('1900 开局可走完且不空 lives=' + st.lives.length);

/* 手点双抉择：长命世不得先落静默抉择行 */
st = Eng.createState({ seed: 42 });
var foundDual = false;
var g = 0;
while (!st.ended && g < 80) {
  l = Eng.nextLife(st, { deferChoice: true });
  if (!l) break;
  if (l.openChoice && l.ageAtDeath >= 40) {
    var chPre = l.lines.filter(function (x) { return x.kind === 'choice'; }).length;
    if (chPre) fail('手点前已有静默抉择行');
    if (l.openChoiceQueue && l.openChoiceQueue.length >= 2) foundDual = true;
    var q = 0;
    while (l.openChoice && !l.complete && q < 8) {
      Eng.resolveChoice(st, l.openChoice.options[0].id);
      q++;
    }
    var chPost = l.lines.filter(function (x) { return x.kind === 'choice'; }).length;
    if (chPost < 2 && l.ageAtDeath >= 40 && foundDual) fail('双抉择结算不足');
    else if (foundDual) ok('手点双抉择可交互结算');
    break;
  }
  if (l.openChoice) {
    var q2 = 0;
    while (l.openChoice && !l.complete && q2 < 8) {
      Eng.resolveChoice(st, l.openChoice.options[0].id);
      q2++;
    }
  }
  g++;
}
if (!foundDual) ok('本种子未抽到双抉长命（不强制）');

/* 中局进度序列化 */
st = Eng.createState({ seed: 99 });
l = Eng.nextLife(st, { deferChoice: true });
var hops = 0;
while (l && l.infantOnly && hops < 20) {
  l = Eng.nextLife(st, { deferChoice: true });
  hops++;
}
var blob = Eng.serializeState(st);
var st2 = Eng.deserializeState(blob);
if (st2.seed !== 99 || st2.lives.length !== st.lives.length) fail('UI 语义：进度序列化失败');
else ok('中局进度可序列化 lives=' + st2.lives.length);

/* 重新从文明之初 */
st = Eng.createState({ seed: 11, startYear: Eng.META.axisStart });
l = Eng.nextLife(st);
if (!l || l.birthYear !== Eng.META.axisStart) fail('从文明之初失败 birth=' + (l && l.birthYear));
else ok('重新从文明之初 birth=' + l.birthYear);

report.push(errors === 0 ? 'PASS' : 'FAIL errors=' + errors);
var out = path.join(__dirname, 'test_ui.txt');
fs.writeFileSync(out, report.join('\n') + '\n');
console.log(report.join('\n'));
process.exit(errors === 0 ? 0 : 1);
