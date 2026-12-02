#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');
var Eng = require('./engine.js');

var report = [];
var errors = 0;
function fail(msg) { errors++; report.push('ERROR\t' + msg); }
function ok(msg) { report.push('OK\t' + msg); }
function info(msg) { report.push('INFO\t' + msg); }

var infantFallbacks = 0;
var adultFallbacks = 0;
var infantLives = 0;

for (var seed = 1; seed <= 300; seed++) {
  var st = Eng.createState({ seed: seed });
  Eng.runToModern(st, 500);
  st.lives.forEach(function (life) {
    var fb = life.lines.filter(function (l) { return l.fallback; });
    if (life.infantOnly) {
      infantLives++;
      infantFallbacks += fb.length;
      /* 娃娃世不应出现“日子照旧”式成年日常模板误用——我们 infant 走 infant 模板或 infant daily */
      life.lines.forEach(function (l) {
        if (l.kind === 'daily' && !life.infantOnly) return;
        if (/日子照旧|上工|车间/.test(l.text)) fail('娃娃世串成年句 seed=' + seed);
      });
    } else {
      adultFallbacks += fb.length;
    }
  });
}

info('娃娃世数 ' + infantLives + '；娃娃兜底行 ' + infantFallbacks + '；非娃娃兜底行 ' + adultFallbacks);
/* 口径：娃娃世的 fallback 必须走 infant 模板；成年允许少量模板兜底，但娃娃不得读到车间/上工 */
var badInfant = 0;
for (var seed2 = 1; seed2 <= 100; seed2++) {
  var st2 = Eng.createState({ seed: seed2 });
  Eng.runToModern(st2, 500);
  st2.lives.forEach(function (life) {
    if (!life.infantOnly) return;
    life.lines.forEach(function (l) {
      if (l.fallback && l.kind !== 'infant' && l.kind !== 'death' && l.kind !== 'birth') badInfant++;
      if (/车间|上工|工牌|教室|饭盒/.test(l.text)) {
        fail('娃娃世串词 seed=' + seed2 + ' text=' + l.text);
      }
    });
  });
}
if (badInfant) fail('娃娃世误用非 infant 兜底 ' + badInfant);
else ok('兜底口径正确（娃娃走专属句／专属模板）');

report.push(errors === 0 ? 'PASS' : 'FAIL errors=' + errors);
var out = path.join(__dirname, 'check_fallback.txt');
fs.writeFileSync(out, report.join('\n') + '\n');
console.log(report.join('\n'));
process.exit(errors === 0 ? 0 : 1);
