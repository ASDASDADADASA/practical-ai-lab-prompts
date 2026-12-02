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
