#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');
var Eng = require('./engine.js');
var TL = require('./content.fill.generated.js');

var BANNED_WORDS = [
  '蛮族', '蛮夷', '夷人', '番邦', '戎狄', '土著', '印第安人', '爱斯基摩人',
  '俾格米人', '野人', '食人族', '蒙昧', '未开化', '与世隔绝', '原始人',
  '红番', '红毛', '蒙古人种', '黄种人', '土人'
];

var FARM_LEAK = ['田埂', '麦收', '织布', '守铺', '油灯', '工牌', '车间', '上工', '教室', '饭盒'];
var NON_FARM = { forage: 1, fish: 1, herd: 1, island: 1 };

var report = [];
var errors = 0;
function fail(msg) { errors++; report.push('ERROR\t' + msg); }
function ok(msg) { report.push('OK\t' + msg); }
function info(msg) { report.push('INFO\t' + msg); }

/* 骨架：段覆盖与落点字段 */
TL.SEGMENTS.forEach(function (s) {
  var c = TL.CONTENT[s.id];
  if (!c) return fail('缺内容壳 ' + s.id);
  ['world', 'people', 'daily', 'warm', 'choices'].forEach(function (k) {
    if (!c[k] || !c[k].length) fail(s.id + '.' + k + ' 空白');
  });
  if ((c.daily || []).length < 200) fail(s.id + '.daily <200');
  if ((c.warm || []).length < 60) fail(s.id + '.warm <60');
  if ((c.choices || []).length < 30) fail(s.id + '.choices <30');
  if ((c.world || []).length < 12) fail(s.id + '.world <12');
  if ((c.people || []).length < 12) fail(s.id + '.people <12');
});

TL.REGIONS.forEach(function (r) {
  if (r.birthFrom == null || r.presentFrom == null) fail('落点缺字段 ' + r.id);
  if (!r.label || !r.livelihoods || !r.livelihoods.length || !r.basis) fail('落点不齐 ' + r.id);
  /* 无文字地区也须从轴起点可投胎（present 早于或等于轴起点，或 birthFrom==axisStart） */
  if (r.writingFrom == null && r.birthFrom > TL.META.axisStart && r.presentFrom <= TL.META.axisStart) {
    fail('无文字落点未从轴起点开放 ' + r.id);
  }
});

/* 年份连续可落入段 */
for (var y = TL.META.axisStart; y <= TL.META.axisEnd; y += 37) {
  if (!Eng.segmentForYear(y) && y !== TL.META.axisEnd) fail('年份无段 ' + y);
}
ok('骨架字段检查完成');

/* 200 种子收敛 */
var N = 200;
var lifeSum = 0;
var earlyNoWriting = 0;
var earlyTotal = 0;
var bannedHits = 0;
var leakHits = 0;
var blankBrace = 0;
var withinDup = 0;
var withinTotal = 0;

for (var seed = 1; seed <= N; seed++) {
  var st = Eng.createState({ seed: seed, startYear: TL.META.axisStart });
  Eng.runToModern(st, 500);
  if (!st.ended) fail('种子未收敛 ' + seed);
  if (st.lives.length === 0) fail('种子无世 ' + seed);
  var last = st.lives[st.lives.length - 1];
  if (last.deathYear > TL.META.axisEnd) fail('越轴 ' + seed + ' death=' + last.deathYear);
  lifeSum += st.lives.length;

  var runSeen = Object.create(null);
  st.lives.forEach(function (life) {
    if (life.birthYear <= -1000) {
      earlyTotal++;
      if (!life.hasWriting) earlyNoWriting++;
    }
    var blob = life.lines.map(function (l) { return l.text; }).join('\n');
    if (blob.indexOf('{') >= 0 || blob.indexOf('}') >= 0) blankBrace++;
    life.lines.forEach(function (l) {
      if (!l.text || l.kind === 'birth' || l.kind === 'death' || l.kind === 'imprint') return;
      withinTotal++;
      if (runSeen[l.text]) withinDup++;
      else runSeen[l.text] = 1;
    });
    BANNED_WORDS.forEach(function (w) {
      if (blob.indexOf(w) >= 0) {
        bannedHits++;
        fail('禁词「' + w + '」 seed=' + seed + ' life=' + life.index);
      }
    });
    var livCheck = life.livelihood ? [life.livelihood] : (life.livelihoods || []);
    var isNonFarm = livCheck.length && livCheck.every(function (liv) { return NON_FARM[liv]; });
    if (isNonFarm) {
      FARM_LEAK.forEach(function (w) {
        if (blob.indexOf(w) >= 0) {
          leakHits++;
          fail('串味「' + w + '」@' + life.regionLabel + ' seed=' + seed);
        }
      });
    }
  });
}

var avg = lifeSum / N;
info('平均世数 ' + avg.toFixed(2));
info('早年无同期文字占比 ' + (earlyTotal ? (100 * earlyNoWriting / earlyTotal).toFixed(1) : 'n/a') + '% (' + earlyNoWriting + '/' + earlyTotal + ')');
if (blankBrace) fail('花括号残留次数 ' + blankBrace);
if (avg < 20 || avg > 120) fail('平均世数异常 ' + avg);
else ok('200 种子收敛，平均约 ' + avg.toFixed(1) + ' 世');

if (earlyTotal && earlyNoWriting / earlyTotal < 0.3) {
  fail('早年无文字投胎过少');
} else {
  ok('早年可投无文字地区');
}

/* 任意段起点可开局 */
TL.SEGMENTS.forEach(function (s) {
  var st = Eng.createState({ seed: 42, startYear: s.from === TL.META.axisEnd ? s.from - 1 : s.from });
  var life = Eng.nextLife(st);
  if (!life) fail('段起点无法开局 ' + s.id);
});
ok('各段起点可开局');

var dupRate = withinTotal ? (100 * withinDup / withinTotal) : 0;
info('单局内正文整句重复率 ' + dupRate.toFixed(2) + '% (' + withinDup + '/' + withinTotal + ')');
if (dupRate > 10) fail('单局内整句重复率过高 ' + dupRate.toFixed(2) + '%');
else ok('单局内整句重复率可接受');

/* 总量对标门槛（低于案例站仍报 INFO，过低才 FAIL） */
var totEntries = 0;
var uniqDaily = Object.create(null);
TL.SEGMENTS.forEach(function (s) {
  var c = TL.CONTENT[s.id];
  ['daily', 'warm', 'choices', 'world', 'people'].forEach(function (k) {
    totEntries += (c[k] || []).length;
  });
  (c.daily || []).forEach(function (d) { uniqDaily[d.text] = 1; });
});
var uniqN = Object.keys(uniqDaily).length;
info('总条目 ' + totEntries + '；唯一日常句 ' + uniqN);
if (totEntries < 12000) fail('总条目过低 ' + totEntries + '（目标逼近案例站约16000）');
else ok('总条目达到加厚门槛');
/* 质量优先：宁要相容配对的唯一句，不要乱交叉灌水 */
if (uniqN < 2500) fail('唯一日常句过少 ' + uniqN);
else ok('唯一日常句达到加厚门槛（质量门槛）');

/* 抉择三选项后果须互异 */
var choiceBad = 0;
var choiceN = 0;
TL.SEGMENTS.forEach(function (s) {
  (TL.CONTENT[s.id].choices || []).forEach(function (ch) {
    choiceN++;
    var opts = ch.options || [];
    if (opts.length < 3) { choiceBad++; return; }
    var cons = opts.map(function (o) { return o.consequence; });
    if (new Set(cons).size < cons.length) choiceBad++;
  });
});
if (choiceBad) fail('抉择后果撞车或不足三选 ' + choiceBad + '/' + choiceN);
else ok('抉择三选后果互异 (' + choiceN + ')');

/* 非娃娃世不得出现 infant 舞台句 */
var infantLeak = 0;
var grownLives = 0;
for (var seedLeak = 1; seedLeak <= 40; seedLeak++) {
  var stLeak = Eng.createState({ seed: seedLeak });
  Eng.runToModern(stLeak, 500);
  stLeak.lives.forEach(function (life) {
    if (life.ageAtDeath <= (TL.RULES.infantMaxAge || 3)) return;
    grownLives++;
    life.lines.forEach(function (ln) {
      if (ln.kind === 'infant') infantLeak++;
    });
  });
}
info('非娃娃世 infant 泄漏 ' + infantLeak + ' / grownLives ' + grownLives);
if (infantLeak) fail('非娃娃世串入幼年瞬间句 ' + infantLeak);
else ok('非娃娃世无 infant 串味');

report.push('');
report.push(errors === 0 ? 'PASS' : 'FAIL errors=' + errors);
var out = path.join(__dirname, 'test_axis.txt');
fs.writeFileSync(out, report.join('\n') + '\n');
console.log(report.join('\n'));
process.exit(errors === 0 ? 0 : 1);
