#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');
var TL = require('./content.fill.generated.js');

var errors = 0;
var gaps = 0;
var report = [];
function fail(msg) { errors++; report.push('ERROR\t' + msg); }
function gap(msg) { gaps++; report.push('GAP\t' + msg); }
function ok(msg) { report.push('OK\t' + msg); }

function hasPreciseYear(text) {
  /* approx 文本里禁止精确到个位的阿拉伯年份（允许“约12世纪”这类） */
  return /(?<!约)(?<!前)(?<![–\-])\b\d{3,4}\b(?!\s*年代)/.test(text) ||
    /(?<!约)\b1[0-9]{3}\b/.test(text) ||
    /(?<!约)\b20[0-2][0-9]\b/.test(text);
}

Object.keys(TL.CONTENT).forEach(function (sid) {
  var bag = TL.CONTENT[sid];
  ['world', 'people', 'daily', 'warm', 'choices'].forEach(function (kind) {
    (bag[kind] || []).forEach(function (item) {
      var cred = item.credibility;
      if (!cred) fail(sid + ' ' + kind + ' ' + item.id + ' 缺 credibility');
      if (kind === 'world' && cred === 'fiction') fail(sid + ' 世界层混 fiction ' + item.id);
      if (cred === 'fact' && !item.source) fail(sid + ' fact 无出处 ' + item.id);
      if (cred === 'approx') {
        if (!item.approx || !item.approx.range || !item.approx.basis) {
          fail(sid + ' approx 缺区间/依据 ' + item.id);
        }
        var blob = item.text + ' ' + (item.approx && item.approx.range || '');
        /* 粗查：range 或 text 里出现未被“约”修饰的四位年份 */
        if (/\b1[0-9]{3}\b/.test(item.text) && item.text.indexOf('约') < 0 && item.text.indexOf('前后') < 0) {
          fail(sid + ' approx 文本含精确年嫌疑 ' + item.id + ' :: ' + item.text);
        }
      }
      if ((kind === 'daily' || kind === 'warm' || kind === 'choices') && cred !== 'fiction') {
        /* 个人层应 fiction；若误标 fact 也要出处 */
        if (cred === 'fact' && !item.source) fail(sid + ' 个人层 fact 无出处 ' + item.id);
      }
      if (kind === 'choices') {
        if (!item.options || item.options.length < 2) fail(sid + ' 抉择选项不足 ' + item.id);
        else {
          var cons = item.options.map(function (o) { return o.consequence; });
          if (new Set(cons).size < 2) fail(sid + ' 抉择后果雷同 ' + item.id);
        }
      }
    });
  });
});

ok('反编造结构检查完成');
report.push('GAPS\t' + gaps + '（缺口属预期，与报错分开）');
report.push(errors === 0 ? 'PASS' : 'FAIL errors=' + errors);
var out = path.join(__dirname, 'check_sources.txt');
fs.writeFileSync(out, report.join('\n') + '\n');
console.log(report.join('\n'));
process.exit(errors === 0 ? 0 : 1);
