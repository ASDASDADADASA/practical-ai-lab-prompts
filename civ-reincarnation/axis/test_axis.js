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
var EAST_ASIA_MASH = ['竹筹', '火漆', '算盘', '福字', '春联', '重阳', '端午', '科举', '诏书', '驰道', '衙门', '年夜饭', '腊八', '粽子', '月饼', '龙灯', '纺锤', '鸡毛掸', '社戏', '通事', '私塾', '竹马'];
var SAIL_MASH = ['帆角', '信风', '救漂葫芦', '迎来的信风'];
var NON_FARM = { forage: 1, fish: 1, herd: 1, island: 1 };
var NON_SAIL = { farm: 1, garden: 1, herd: 1, forage: 1, hunt: 1 };
var NON_EAST = { americas: 1, africa: 1, oceania: 1, arctic: 1, pacific: 1, steppe: 1 };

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
  if ((c.choices || []).length < 50) fail(s.id + '.choices <50');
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
      /* 承接／余波模板允许跨世复用；不计入正文撞车 */
      if (!l.text || l.kind === 'birth' || l.kind === 'death' || l.kind === 'imprint' || l.link || l.echo) return;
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
      life.lines.forEach(function (ln) {
        /* 世界／真人旁白允许时代器物；串味盯日常舞台句 */
        if (ln.kind === 'world' || ln.kind === 'people' || ln.kind === 'birth' || ln.kind === 'death') return;
        FARM_LEAK.forEach(function (w) {
          if (ln.text && ln.text.indexOf(w) >= 0) {
            leakHits++;
            fail('串味「' + w + '」@' + life.regionLabel + ' seed=' + seed + ' kind=' + ln.kind);
          }
        });
      });
    }
    var zones = life.zones || [];
    var isNonEast = zones.length && zones.every(function (z) { return NON_EAST[z]; });
    if (isNonEast) {
      life.lines.forEach(function (ln) {
        if (ln.kind === 'world' || ln.kind === 'people' || ln.kind === 'birth' || ln.kind === 'death') return;
        EAST_ASIA_MASH.forEach(function (w) {
          if (ln.text && ln.text.indexOf(w) >= 0) {
            leakHits++;
            fail('时代/区域串味「' + w + '」@' + life.regionLabel + ' seed=' + seed + ' kind=' + ln.kind);
          }
        });
      });
    }
    var isNonSail = life.livelihood && NON_SAIL[life.livelihood];
    if (isNonSail) {
      life.lines.forEach(function (ln) {
        if (ln.kind === 'world' || ln.kind === 'people' || ln.kind === 'birth' || ln.kind === 'death') return;
        SAIL_MASH.forEach(function (w) {
          if (ln.text && ln.text.indexOf(w) >= 0) {
            leakHits++;
            fail('帆航串味「' + w + '」@' + life.regionLabel + '/' + life.livelihood + ' seed=' + seed);
          }
        });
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

/* 早年娃娃世不得压倒长命世（长命世应能扛场） */
var earlyInf = 0;
var earlyGrown = 0;
var localWorldOk = 0;
var localWorldBad = 0;
for (var seedBal = 1; seedBal <= 60; seedBal++) {
  var stBal = Eng.createState({ seed: seedBal });
  Eng.runToModern(stBal, 500);
  stBal.lives.forEach(function (life) {
    if (life.birthYear < 0) {
      if (life.infantOnly) earlyInf++;
      else earlyGrown++;
    }
    if (!life.infantOnly && life.zones && life.zones.length) {
      life.lines.forEach(function (ln) {
        if (ln.kind !== 'world' || !ln.text) return;
        /* 粗检：美洲落点不应常读到黄河/孔子类东亚洲旁白 */
        if (life.zones.indexOf('americas') >= 0 || life.zones.indexOf('arctic') >= 0 || life.zones.indexOf('oceania') >= 0) {
          if (/黄河|孔子|长安|汴河|科举/.test(ln.text)) localWorldBad++;
          else localWorldOk++;
        }
      });
    }
  });
}
var earlyGrownShare = earlyInf + earlyGrown ? earlyGrown / (earlyInf + earlyGrown) : 0;
info('早年长命世占比 ' + (100 * earlyGrownShare).toFixed(1) + '% (' + earlyGrown + '/' + (earlyInf + earlyGrown) + ')');
if (earlyGrownShare < 0.45) fail('早年长命世过少，娃娃世仍压场 ' + (100 * earlyGrownShare).toFixed(1) + '%');
else ok('早年长命世能扛场');
info('区域世界旁白抽样 ok/bad ' + localWorldOk + '/' + localWorldBad);
if (localWorldBad > localWorldOk * 0.25) fail('世界层区域串味过多 bad=' + localWorldBad);
else ok('世界层区域本地化可接受');

/* 同大区内地名锚点：日本/朝鲜不得读黄河；安第斯不得读中部美洲玉米仓 */
var placeLeak = 0;
var placeChecked = 0;
for (var seedP = 1; seedP <= 50; seedP++) {
  var stP = Eng.createState({ seed: seedP });
  Eng.runToModern(stP, 500);
  stP.lives.forEach(function (life) {
    if (life.infantOnly) return;
    life.lines.forEach(function (ln) {
      if (ln.kind !== 'world' && ln.kind !== 'people') return;
      if (!ln.text) return;
      placeChecked++;
      if ((life.regionId === 'japan_arch' || life.regionId === 'korea_pen') &&
          /黄河|汴河|乾隆|清高宗|孔子|秦始皇/.test(ln.text)) placeLeak++;
      if (life.regionId === 'andes' && /中部美洲|玛雅|玉米仓/.test(ln.text)) placeLeak++;
      if (life.regionId === 'mesoamerica' && /安第斯|亚马孙/.test(ln.text)) placeLeak++;
      if (life.regionId === 'amazon_basin' && /安第斯|中部美洲|玛雅/.test(ln.text)) placeLeak++;
    });
  });
}
info('同大区地名串味 ' + placeLeak + '/' + placeChecked);
if (placeLeak) fail('同大区地名串味仍在 ' + placeLeak);
else ok('同大区地名锚点干净');

/* 晚期段日常不得骨针燧石 */
var boneLate = 0;
for (var seedB = 1; seedB <= 30; seedB++) {
  var stB = Eng.createState({ seed: seedB });
  Eng.runToModern(stB, 500);
  stB.lives.forEach(function (life) {
    if (life.infantOnly) return;
    var era = parseInt(String(life.segmentId || '').replace(/^s/, ''), 10) || 1;
    if (era < 18) return;
    life.lines.forEach(function (ln) {
      if (!ln.text || ln.kind === 'world' || ln.kind === 'people' || ln.kind === 'birth' || ln.kind === 'death') return;
      if (/骨针|燧石|兽腱|赤铁矿/.test(ln.text)) boneLate++;
    });
  });
}
info('晚期骨针串味 ' + boneLate);
if (boneLate) fail('晚期日常仍见骨针/燧石 ' + boneLate);
else ok('晚期无骨针燧石串味');

/* 世界层超前科技：十七十八世纪不得美军机场／风电／去殖民化 */
var worldEraBad = 0;
var WORLD_EARLY_BAN = /美军机场|风电站|去殖民化|短视频|手机转账|油田井架/;
for (var seedW = 1; seedW <= 40; seedW++) {
  var stW = Eng.createState({ seed: seedW });
  Eng.runToModern(stW, 500);
  stW.lives.forEach(function (life) {
    if (life.infantOnly) return;
    var era = parseInt(String(life.segmentId || '').replace(/^s/, ''), 10) || 1;
    if (era >= 21) return;
    life.lines.forEach(function (ln) {
      if ((ln.kind === 'world' || ln.kind === 'people') && WORLD_EARLY_BAN.test(ln.text || '')) worldEraBad++;
    });
  });
}
info('世界层超前串味 ' + worldEraBad);
if (worldEraBad) fail('世界层时代超前 ' + worldEraBad);
else ok('世界层时代闸可接受');

/* 手点抉择路径：轴尾不得早收束；中抉择后须续写后半生；长命常有第二记 */
var earlyEnd = 0;
var silentChoice = 0;
var interactiveDual = 0;
var interactiveLong = 0;
var midNoTail = 0;
for (var seedE = 1; seedE <= 40; seedE++) {
  var stE = Eng.createState({ seed: seedE });
  var g = 0;
  while (!stE.ended && g < 500) {
    var lifeE = Eng.nextLife(stE, { deferChoice: true });
    if (!lifeE) break;
    if (lifeE.openChoice) {
      var preCh = lifeE.lines.filter(function (ln) { return ln.kind === 'choice'; }).length;
      if (preCh > 0) silentChoice++;
      var linesBefore = lifeE.lines.length;
      var hadMid = lifeE._resumePhase === 'afterMid';
      var qg = 0;
      while (lifeE.openChoice && !lifeE.complete && qg < 8) {
        Eng.resolveChoice(stE, lifeE.openChoice.options[g % lifeE.openChoice.options.length].id);
        qg++;
      }
      if (lifeE.ageAtDeath >= 40) {
        interactiveLong++;
        var chN = lifeE.lines.filter(function (ln) { return ln.kind === 'choice'; }).length;
        if (chN >= 2) interactiveDual++;
        if (hadMid && lifeE.lines.length <= linesBefore + 2) midNoTail++;
      }
    }
    g++;
  }
  var lastE = stE.lives[stE.lives.length - 1];
  if (!lastE || lastE.deathYear < TL.META.axisEnd - 5) earlyEnd++;
}
info('手点路径早收束 ' + earlyEnd + '/40；静默抉择泄漏 ' + silentChoice);
info('手点长命双抉择 ' + interactiveDual + '/' + interactiveLong + '；中抉无续写 ' + midNoTail);
if (earlyEnd) fail('手点路径仍早收束 ' + earlyEnd);
else ok('手点路径能走到轴尾');
if (silentChoice) fail('手点路径仍有静默抉择行 ' + silentChoice);
else ok('手点路径无静默抉择');
if (interactiveLong && interactiveDual / interactiveLong < 0.35) fail('手点长命双抉择过少');
else ok('手点长命双抉择可交互');
if (midNoTail) fail('中抉择未改写后半生 ' + midNoTail);
else ok('中抉择后续写后半生');

/* 回顾出处：fact 或 approx 依据应常亮出 */
var thinCite = 0;
for (var seedCite = 1; seedCite <= 30; seedCite++) {
  var stCite = Eng.createState({ seed: seedCite });
  Eng.runToModern(stCite, 500);
  var bag = [];
  stCite.lives.forEach(function (life) {
    (life.sources || []).forEach(function (s) {
      if (bag.indexOf(s) < 0) bag.push(s);
    });
  });
  if (bag.length < 3) thinCite++;
}
info('回顾出处过稀局 ' + thinCite + '/30');
if (thinCite > 6) fail('回顾出处过稀局过多 ' + thinCite);
else ok('回顾出处密度可接受');

/* 内陆渔猎不得填沿海地点词；北美林地不得拉丁美洲旁白；印记不得半截 */
var inlandCoast = 0;
var naLatAm = 0;
var truncBit = 0;
var COAST_WORD = /潮间带|礁边|码头|浅滩|潟湖|环礁/;
for (var seedF = 1; seedF <= 40; seedF++) {
  var stF = Eng.createState({ seed: seedF });
  Eng.runToModern(stF, 500);
  stF.lives.forEach(function (life) {
    if (life.infantOnly) return;
    var inland = /east_africa_rift|sahel|andes|australia_arid|europe_central|central_asia_steppe|new_guinea|na_woodland|west_africa_forest|southern_africa/.test(life.regionId);
    life.lines.forEach(function (ln) {
      if (!ln.text) return;
      if (inland && COAST_WORD.test(ln.text) && (ln.kind === 'birth' || ln.kind === 'childhood' || ln.kind === 'child' || ln.kind === 'adult' || ln.kind === 'daily')) {
        inlandCoast++;
      }
      if (life.regionId === 'na_woodland' && (ln.kind === 'world' || ln.kind === 'people') && /拉丁美洲/.test(ln.text)) {
        naLatAm++;
      }
    });
    (life.recapBits || []).forEach(function (b) {
      if (/[，、。；;]/.test(b) || /(把最后一口|被选去远|被咬开)$/.test(b) ||
          (/[的地得把在去了与和比里]$/.test(b) && b.length >= 5) || b.length > 10) {
        truncBit++;
      }
    });
  });
}
info('内陆沿海词 ' + inlandCoast + '；北美←拉美 ' + naLatAm + '；半截印记 ' + truncBit);
if (inlandCoast) fail('内陆仍见沿海地点词 ' + inlandCoast);
else ok('内陆无沿海地点词串味');
if (naLatAm) fail('北美林地仍见拉丁美洲旁白 ' + naLatAm);
else ok('北美林地无拉丁美洲串味');
if (truncBit) fail('半截印记仍在 ' + truncBit);
else ok('印记无半截');

/* global filler 应几乎不着火：优先分区条目 */
var gWorld = 0, tWorld = 0, gPeople = 0, tPeople = 0;
for (var seedG = 1; seedG <= 40; seedG++) {
  var stG = Eng.createState({ seed: seedG });
  Eng.runToModern(stG, 500);
  stG.lives.forEach(function (life) {
    if (life.infantOnly) return;
    life.lines.forEach(function (ln) {
      if (ln.kind !== 'world' && ln.kind !== 'people') return;
      if (ln.beside || !ln.id) return; /* 身边贴身模板不计 global filler */
      var bag = TL.CONTENT[life.segmentId];
      if (!bag) return;
      var pool = bag[ln.kind] || [];
      var item = null;
      for (var ii = 0; ii < pool.length; ii++) {
        if (pool[ii].id === ln.id) { item = pool[ii]; break; }
      }
      var zs = (item && item.when && item.when.zones) || [];
      var isGlobal = !zs.length || zs.indexOf('global') >= 0;
      if (ln.kind === 'world') {
        if (isGlobal) gWorld++; else tWorld++;
      } else {
        if (isGlobal) gPeople++; else tPeople++;
      }
    });
  });
}
var gWorldRate = gWorld + tWorld ? gWorld / (gWorld + tWorld) : 0;
var gPeopleRate = gPeople + tPeople ? gPeople / (gPeople + tPeople) : 0;
info('world global filler ' + (100 * gWorldRate).toFixed(1) + '% (' + gWorld + '/' + (gWorld + tWorld) + ')');
info('people global filler ' + (100 * gPeopleRate).toFixed(1) + '% (' + gPeople + '/' + (gPeople + tPeople) + ')');
/* 讲义世界被砍后样本变少；允许略高，但仍须本地优先 */
if (gWorldRate > 0.14) fail('world global filler 过高 ' + (100 * gWorldRate).toFixed(1) + '%');
else ok('world global filler 可接受');
if (gPeopleRate > 0.12) fail('people global filler 过高 ' + (100 * gPeopleRate).toFixed(1) + '%');
else ok('people global filler 可接受');

/* 童年／早期时代语气：定居不该迁营埋火种；非东亚童年不该竹马 */
var WILD_ON_SETTLED = /迁营|火种埋进灰|兽径|白蚁丘|岩棚|燧石|兽腱|赤铁矿|弓弦|猎队|兽皮披|迁营前/;
var EAST_CHILD_TOY = /竹马|私塾|春联|福字|科举/;
var NON_EAST_Z = { americas: 1, africa: 1, oceania: 1, arctic: 1, pacific: 1, steppe: 1, europe: 1 };
var SETTLED_LIV = { farm: 1, garden: 1 };
var toneBad = 0;
for (var seedT = 1; seedT <= 40; seedT++) {
  var stT = Eng.createState({ seed: seedT });
  Eng.runToModern(stT, 500);
  stT.lives.forEach(function (life) {
    if (life.infantOnly) return;
    var zones = life.zones || [];
    var nonEast = zones.length && zones.every(function (z) { return NON_EAST_Z[z]; });
    life.lines.forEach(function (ln) {
      if (!ln.text) return;
      if (SETTLED_LIV[life.livelihood] && (ln.kind === 'adult' || ln.stage === 'adult') && WILD_ON_SETTLED.test(ln.text)) {
        toneBad++;
        fail('定居早期野味串味 @' + life.regionLabel + ' seed=' + seedT + ' 「' + ln.text.slice(0, 24) + '」');
      }
      if (nonEast && (ln.kind === 'child' || ln.kind === 'childhood' || ln.stage === 'child') && EAST_CHILD_TOY.test(ln.text)) {
        toneBad++;
        fail('非东亚童年串味 @' + life.regionLabel + ' seed=' + seedT + ' 「' + ln.text.slice(0, 24) + '」');
      }
    });
  });
}
info('童年／早期语气坏点 ' + toneBad);
if (toneBad) fail('童年／早期语气仍薄');
else ok('童年／早期语气无明显串味');

/* 极地／短命渔猎：禁止农田童年串味；极地另禁温带物象（树洞等） */
var ARCTIC_FARM_LEAK = /收菜|垄间|垄上|菜畦|田埂|麦秸|粪筐|谷种|扬谷|田头|豆荚|稻田|麦田|拔萝卜|浸种/;
var ARCTIC_TEMPERATE_LEAK = /树洞|干涸的树|竹林|梅雨|蝉鸣|柳树|桃树|杏花|禾苗|藤蔓|竹笛|菜叶|花盆|萝卜|麦田|稻穗|桑叶|葡萄园|草帽|浆果|豇豆|蒜瓣/;
var arcticFarmLeaks = 0;
var arcticTempLeaks = 0;
for (var seedF = 1; seedF <= 60; seedF++) {
  var stF = Eng.createState({ seed: seedF });
  Eng.runToModern(stF, 400);
  stF.lives.forEach(function (life) {
    if (life.infantOnly) return;
    var arctic = (life.zones || []).indexOf('arctic') >= 0;
    var wildShort = life.livelihood === 'fish' || life.livelihood === 'forage' || life.livelihood === 'herd' || life.livelihood === 'island';
    if (!arctic && !(wildShort && life.ageAtDeath < 22)) return;
    life.lines.forEach(function (ln) {
      if (!ln.text) return;
      if (ln.kind === 'world' || ln.kind === 'people' || ln.kind === 'choice') return;
      if (ARCTIC_FARM_LEAK.test(ln.text)) {
        arcticFarmLeaks++;
        fail('极地／短命野味农田串味 @' + life.regionLabel + '/' + life.livelihood + ' seed=' + seedF + ' 「' + ln.text.slice(0, 28) + '」');
      }
      if (arctic && ARCTIC_TEMPERATE_LEAK.test(ln.text)) {
        arcticTempLeaks++;
        fail('极地温带物象串味 @' + life.regionLabel + ' seed=' + seedF + ' 「' + ln.text.slice(0, 28) + '」');
      }
    });
  });
}
info('极地／短命农田串味 ' + arcticFarmLeaks + '；极地温带物象 ' + arcticTempLeaks);
if (arcticFarmLeaks) fail('极地／短命世仍泄漏农田句');
else ok('极地／短命世无农田童年串味');
if (arcticTempLeaks) fail('极地仍泄漏温带物象');
else ok('极地无温带物象串味');

/* 抉择小说度：提示够长、三项后果互异、长命世常有 ≥1 记 */
var choiceShort = 0;
var choiceThinConsec = 0;
var choiceGrown = 0;
var choiceHits = 0;
var choiceLongLifeDual = 0;
var choiceLongLife = 0;
for (var seedC = 1; seedC <= 30; seedC++) {
  var stC = Eng.createState({ seed: seedC });
  Eng.runToModern(stC, 500);
  stC.lives.forEach(function (life) {
    if (life.infantOnly || life.ageAtDeath < (TL.RULES.choiceMinAge || 14)) return;
    choiceGrown++;
    var chLines = life.lines.filter(function (ln) { return ln.kind === 'choice'; });
    if (chLines.length) choiceHits++;
    if (life.ageAtDeath >= 40) {
      choiceLongLife++;
      if (chLines.length >= 2) choiceLongLifeDual++;
    }
  });
}
TL.SEGMENTS.forEach(function (seg) {
  (TL.CONTENT[seg.id].choices || []).forEach(function (ch) {
    if (!ch.text || ch.text.length < 16) choiceShort++;
    if (!ch.options || ch.options.length < 3) choiceThinConsec++;
    else {
      var uniq = {};
      ch.options.forEach(function (o) { uniq[o.consequence || ''] = 1; });
      if (Object.keys(uniq).length < 3) choiceThinConsec++;
    }
  });
});
var choiceRate = choiceGrown ? choiceHits / choiceGrown : 0;
var dualRate = choiceLongLife ? choiceLongLifeDual / choiceLongLife : 0;
info('抉择命中率 ' + (100 * choiceRate).toFixed(1) + '%；长命双抉择 ' + (100 * dualRate).toFixed(1) + '%');
info('短提示抉择 ' + choiceShort + '；后果不互异 ' + choiceThinConsec);
if (choiceRate < 0.7) fail('抉择过稀');
else ok('抉择场次密度可接受');
if (dualRate < 0.45) fail('长命世双抉择过少');
else ok('长命世常有第二抉择');
/* 允许旧库短提示垫底，但小说度库应把短提示占比压下去 */
var totalCh = 0;
TL.SEGMENTS.forEach(function (seg) { totalCh += (TL.CONTENT[seg.id].choices || []).length; });
if (choiceShort > totalCh * 0.55) fail('短提示抉择占比过高');
else ok('抉择提示长度结构可接受');

/* 1900 开局不得两世就空；近世间隔应收紧 */
var modernThin = 0;
var modernSum = 0;
for (var seedM = 1; seedM <= 40; seedM++) {
  var stM = Eng.createState({ seed: seedM, startYear: 1900 });
  Eng.runToModern(stM, 500);
  modernSum += stM.lives.length;
  if (stM.lives.length < 5) modernThin++;
}
var modernAvg = modernSum / 40;
info('1900 开局平均世数 ' + modernAvg.toFixed(2) + '；过稀局 ' + modernThin + '/40');
if (modernAvg < 5.5) fail('1900 开局仍然过稀 avg=' + modernAvg.toFixed(2));
else ok('1900 开局密度可接受');
if (modernThin > 12) fail('1900 过稀局过多 ' + modernThin);
else ok('1900 过稀局可控');

/* 贴身世界／抉择余波；禁止 sceneContinue 胶水进入已玩世流 */
var SCENE_GLUE_RE = /还想着刚才|顺着同一条路|方才的决定|刚才的脚印|同一缕烟|话在喉头|压在舌底|刚才碰过的东西|那件事没说完/;
var CAPTION_WORLD_RE = /你听见——/;
var SCAFFOLD_RESIDUE_RE = /先要穿过|成了默契的背景|你付过先要|收场仍停在|并未从门槛擦掉/;
var glueHits = 0;
var captionHits = 0;
var scaffoldHits = 0;
var peopleLectureHits = 0;
var lectureWorld = 0;
var worldLines = 0;
var worldLived = 0;
var echoMissing = 0;
var choiceGrown = 0;
var residueMissing = 0;
for (var seedA = 1; seedA <= 30; seedA++) {
  var stA = Eng.createState({ seed: seedA });
  Eng.runToModern(stA, 500);
  stA.lives.forEach(function (life) {
    if (life.infantOnly) return;
    life.lines.forEach(function (ln) {
      if (ln.link || SCENE_GLUE_RE.test(ln.text || '')) glueHits++;
      if (CAPTION_WORLD_RE.test(ln.text || '')) captionHits++;
      if (SCAFFOLD_RESIDUE_RE.test(ln.text || '')) scaffoldHits++;
      if (ln.kind === 'people' && Eng.isLectureText(ln.text, 'people')) peopleLectureHits++;
      if (ln.kind === 'people' && ln.text && !/你/.test(ln.text)) peopleLectureHits++;
      if (ln.kind === 'world' || ln.kind === 'people') {
        if (Eng.isLectureText(ln.text, ln.kind)) lectureWorld++;
      }
      if (ln.kind === 'world') {
        worldLines++;
        if (/你|听见|看见|门口|夜里|井边|渡口|站台|巷|鞋|袋|绳|灯|仓|烟|雨|门|冰|霜|手套/.test(ln.text || '')) worldLived++;
      }
    });
    if (life.ageAtDeath < 25) return;
    var ch = life.lines.filter(function (ln) { return ln.kind === 'choice'; });
    if (ch.length) {
      choiceGrown++;
      if (!life.lines.some(function (ln) { return ln.echo || ln.fromChoice || ln.residue; }) && life.ageAtDeath >= 30) echoMissing++;
      if (life.ageAtDeath >= 30 && !life.lines.some(function (ln) { return ln.residue; })) residueMissing++;
    }
  });
}
var besideFallback = 0;
var GENERIC_BESIDE_RE = /集市尽头新贴的告示墨还没干|渡口排队时，前面的人把远方的粮价|你看见门口多了一张纸条|邻棚有人回来得晚，只说码头|驿路上的人把靴子里的沙倒出，说前面的渡口/;
for (var seedB = 1; seedB <= 30; seedB++) {
  var stB = Eng.createState({ seed: seedB });
  Eng.runToModern(stB, 500);
  stB.lives.forEach(function (life) {
    (life.lines || []).forEach(function (ln) {
      if (ln.beside) besideFallback++;
      if (GENERIC_BESIDE_RE.test(ln.text || '')) besideFallback++;
    });
  });
}
info('胶水句 ' + glueHits + '；字幕腔你听见—— ' + captionHits + '；脚手架余波 ' + scaffoldHits + '；第三人称真人 ' + peopleLectureHits + '；泛worldBeside回退 ' + besideFallback + '；讲义 ' + lectureWorld + '/' + worldLines + '；现场世界 ' + worldLived + '；缺抉择余波 ' + echoMissing + '/' + choiceGrown + '；缺residue ' + residueMissing);
if (glueHits > 0) fail('已玩世流仍含 sceneContinue 胶水 ' + glueHits);
else ok('已玩世流无 sceneContinue 胶水');
if (captionHits > 0) fail('已玩世流仍含字幕腔「你听见——」 ' + captionHits);
else ok('已玩世流无字幕腔「你听见——」');
if (scaffoldHits > 0) fail('已玩世流仍含脚手架余波「先要穿过」等 ' + scaffoldHits);
else ok('已玩世流无脚手架余波帧');
if (peopleLectureHits > 0) fail('已玩世流仍含第三人称真人讲义 ' + peopleLectureHits);
else ok('已玩世流无第三人称真人讲义');
if (besideFallback > 0) fail('仍有泛 worldBeside 回退 ' + besideFallback);
else ok('无泛 worldBeside 回退');
/* interlude 模板必须是身体「你」动作 */
var interludes = (Eng.TEMPLATES && Eng.TEMPLATES.interlude) || [];
var badBridge = interludes.filter(function (t) { return !/你/.test(t) || /短短一停|像换气|投胎的水声|这一世散了/.test(t); });
if (badBridge.length) fail('interlude 仍非贴身你动作 ' + badBridge.length);
else ok('interlude 均为贴身你动作');
if (Eng.isLectureText('炭窑学徒一天喊不出完整句子。', 'people') !== true) fail('第三人称真人未判为讲义');
else ok('第三人称真人判为讲义');
if (worldLines && lectureWorld / worldLines > 0.08) fail('讲义世界层占比过高');
else ok('世界/真人讲义感受控');
if (worldLines && worldLived / worldLines < 0.55) fail('世界层现场句过少');
else ok('世界层多为现场句');
if (choiceGrown && echoMissing / choiceGrown > 0.55) fail('抉择余波过稀');
else ok('抉择常改写随后日子');
if (choiceGrown && residueMissing / choiceGrown > 0.35) fail('抉择 authored residue 过稀 ' + residueMissing + '/' + choiceGrown);
else ok('抉择多走 authored residue');

/* 十固定种子的代表世界句不得互抄同一句 */
var TEN_SEEDS = [
  { id: 'P1', seed: 42 }, { id: 'P2', seed: 7 }, { id: 'P3', seed: 99 }, { id: 'P4', seed: 3 },
  { id: 'P5', seed: 17 }, { id: 'P6', seed: 1900, start: 1900 }, { id: 'P7', seed: 55 },
  { id: 'P8', seed: 88 }, { id: 'P9', seed: 123 }, { id: 'P10', seed: 777 }
];
var tenWorlds = [];
var tenWorldDup = null;
TEN_SEEDS.forEach(function (p) {
  var st = Eng.createState({ seed: p.seed, startYear: p.start });
  var g = 0;
  var picked = null;
  while (!st.ended && g < 100) {
    var life = Eng.nextLife(st, { deferChoice: true });
    if (!life) break;
    if (life.infantOnly || !life.openChoice) {
      var qq = 0;
      while (life.openChoice && !life.complete && qq < 8) {
        Eng.resolveChoice(st, life.openChoice.options[0].id);
        qq++;
      }
      g++;
      continue;
    }
    while (life.openChoice && !life.complete) Eng.resolveChoice(st, life.openChoice.options[0].id);
    var w = null;
    (life.lines || []).forEach(function (ln) {
      if (ln.kind === 'world' && ln.text) w = ln.text;
    });
    if (w && tenWorlds.indexOf(w) < 0) {
      picked = w;
      break;
    }
    if (w && !picked) picked = w;
    g++;
  }
  if (!picked) {
    tenWorldDup = p.id + ' 无世界句';
  } else if (tenWorlds.indexOf(picked) >= 0) {
    tenWorldDup = p.id + ' 与先种子共用「' + picked + '」';
  } else {
    tenWorlds.push(picked);
  }
});
if (tenWorldDup) fail('十种子世界句撞车：' + tenWorldDup);
else ok('十固定种子世界句互不重复');
if (tenWorlds.some(function (w) { return /你听见河谷那边有人争水|你听见——/.test(w); })) {
  fail('十种子世界句仍含听闻字幕腔');
} else {
  ok('十种子世界句无听闻字幕腔');
}

/* GUI 三开局：seed 42 / 17 / 1900 — 全文与动作句均不得互抄，地名贴合落点 */
var GUI_PEOPLE_SEEDS = [
  { id: 'G42', seed: 42 },
  { id: 'G17', seed: 17 },
  { id: 'G1900', seed: 1900, start: 1900 }
];
function peopleActOf(text) {
  var t = String(text || '').replace(/[。．]+$/g, '').trim();
  var i = t.indexOf('，');
  return i >= 0 ? t.slice(i + 1).trim() : t;
}
/* 动词骨架：禁止「勒紧／索子勒进掌心」「糊住…畦边」作同一动作族；其余按去宾语骨架判重 */
function peopleVerbPattern(text) {
  var act = peopleActOf(text);
  if (/勒紧|索子勒进掌心/.test(act)) return 'FAM_勒紧掌心';
  if (/糊住[^，。]{0,16}畦|水囊[^，。]{0,12}糊/.test(act)) return 'FAM_糊住畦边';
  var skeleton = act
    .replace(/对方身边的|替对方把|蹲下把|伸手把|侧身把|低头把|抬手把|退半步把|把/g, '#')
    .replace(/[一-龥]{1,4}(?=托|挑|掰|扶|递|拍|盖|压|拨|抽|舀|擦|捂|夹|捻|刮|理|塞|叠|卷|扇|拧|垫|吹|掐|扣|灌|扫|晾|折|按|罩|剔|搓|掖|挪|焐|抖|提|推|拉|送|迎|拦|避|贴|靠|捧|端|抬|勒|糊)/, '#OBJ#');
  var m = skeleton.match(/([托挑掰扶递拍盖压拨抽舀擦捂夹捻刮理塞叠卷扇拧垫吹掐扣灌扫晾折按罩剔搓掖挪焐抖提推拉送迎拦避贴靠捧端抬勒糊][一-龥]{0,3})/);
  var verb = m ? m[1] : act.slice(0, 6);
  return verb + '::' + skeleton.replace(/#OBJ#/g, '#').replace(/[一-龥]{2,6}/g, function (w) {
    if (/好|妥|稳|开|过|净|起|让|热|手还热/.test(w)) return w;
    return '#';
  });
}
var PEOPLE_READ_ALOUD_BAN = /你(侧身|低头|抬手|退半步)把|压下过|掖严稳|挪净起|灌起净|灌实起|掐稳净|压实起|扣回稳|拨齐过|剔走稳|靠回开|焐密过|托下稳|罩稳开|抽拢好|推满好|灌拢起|压拢起|[托挑掰扶递拍盖压拨抽舀擦捂夹捻刮理塞叠卷扇拧垫吹掐扣灌扫晾折按罩剔搓掖挪焐抖提推拉送迎拦避贴靠捧端抬][回出开稳过净严住顺干热灭好起下走满尽齐拢正平实密松低高近远清][过起稳开净让妥好]/;
var guiPeopleBySeed = {};
var guiActsBySeed = {};
var guiVerbsBySeed = {};
var guiPeoplePlaceFail = null;
var guiPeopleCrumbFail = null;
var guiPeopleLivFail = null;
var guiPeopleFamilyFail = null;
var guiPeopleVerbDup = null;
var guiPeopleReadAloudFail = null;
var PEOPLE_CRUMB_RE = /——|肩头的布还潮着|腕上被绳勒出一道浅印|掌心还留着对方袖口的潮气|下一班的人已经站到你背后/;
var PEOPLE_PLACE_BAN = [
  { re: /纱丽染坊/, bad: { arctic_coast: 1, new_guinea: 1, tasmania: 1, amazon_basin: 1, europe_central: 1 } },
  { re: /雨湿站台|车站雨棚|车站/, bad: { arctic_coast: 1, new_guinea: 1, tasmania: 1, australia_arid: 1, amazon_basin: 1, indus: 1 } },
  { re: /矿井口|矿井/, bad: { australia_arid: 1, tasmania: 1, arctic_coast: 1, pacific_islands: 1, caribbean: 1 } },
  { re: /稻捆|稻田|稻苗/, bad: { levant: 1, anatolia: 1, iran_plateau: 1, mesopotamia: 1, europe_atlantic: 1, europe_central: 1, british_isles: 1, aegean: 1, central_asia_steppe: 1, australia_arid: 1, arctic_coast: 1 } },
  { re: /鱼线|网坠|渔篓|晒鱼/, bad: { central_asia_steppe: 1, australia_arid: 1, sahel: 1, iran_plateau: 1 } },
  { re: /梯田渠闸|薯窖石板|驼羊栓桩/, bad: { amazon_basin: 1, caribbean: 1, na_woodland: 1, arctic_coast: 1 } },
  { re: /高地园篱|芋田水口|蕉叶棚下|猪栏栅外|块茎窖|槟榔摊/, bad: { tasmania: 1, australia_arid: 1, arctic_coast: 1, europe_central: 1 } },
  { re: /环礁淡水罐|潟湖浅滩|舷外支架/, bad: { new_guinea: 1, australia_arid: 1, arctic_coast: 1, andes: 1 } },
  { re: /雪窝边|冰孔旁|兽脂灯影|海豹洞口/, bad: { indus: 1, new_guinea: 1, amazon_basin: 1, sahel: 1 } },
  { re: /河马塘岸|可可园|棕榈油坊/, bad: { arctic_coast: 1, andes: 1, europe_central: 1, new_guinea: 1 } },
  { re: /露水草坡/, bad: { arctic_coast: 1, indus: 1, europe_central: 1, new_guinea: 1, tasmania: 1, amazon_basin: 1, sahel: 1, west_africa_forest: 1 } }
];
/* 动作须贴生计：渔猎句不得出现在纯农耕人生等 */
var PEOPLE_ACT_LIV_BAN = [
  { re: /渔网|网坠|舷边|潮线|独木舟|礁盘|晒鱼|渔火|鱼线/, need: { fish: 1, island: 1 } },
  { re: /犁田|麦捆|扬起的.*壳|守仓|谷种/, need: { farm: 1 } },
  { re: /挤.*木桶|拢回绳圈|蹄里|牧|鞍毯|羔抱回栏/, need: { herd: 1 } },
  { re: /渠口的水闸|菜苗|薯种|园篱|守园/, need: { garden: 1, farm: 1 } },
  { re: /帆角|环礁|出海人/, need: { island: 1, fish: 1 } }
];
GUI_PEOPLE_SEEDS.forEach(function (p) {
  var st = Eng.createState({ seed: p.seed, startYear: p.start });
  var bag = Object.create(null);
  var acts = Object.create(null);
  var verbs = Object.create(null);
  var g = 0;
  while (!st.ended && g < 120) {
    var life = Eng.nextLife(st, { deferChoice: true });
    if (!life) break;
    var qq = 0;
    while (life.openChoice && !life.complete && qq < 10) {
      Eng.resolveChoice(st, life.openChoice.options[0].id);
      qq++;
    }
    var lifeLivs = life.livelihoods || [];
    (life.lines || []).forEach(function (ln) {
      if (ln.kind !== 'people' || !ln.text) return;
      bag[ln.text] = { region: life.regionLabel, liv: lifeLivs[0] || '' };
      var act = peopleActOf(ln.text);
      acts[act] = ln.text;
      var vp = peopleVerbPattern(ln.text);
      if (verbs[vp] && !guiPeopleVerbDup) {
        guiPeopleVerbDup = p.id + ' 同动词骨架「' + vp + '」←「' + verbs[vp] + '」∩「' + ln.text + '」';
      }
      verbs[vp] = ln.text;
      if (!guiPeopleFamilyFail && (/勒紧|索子勒进掌心/.test(act) || /糊住[^，。]{0,16}畦|水囊[^，。]{0,12}糊/.test(act))) {
        guiPeopleFamilyFail = p.id + ' 禁用族「' + act + '」';
      }
      if (!guiPeopleReadAloudFail && PEOPLE_READ_ALOUD_BAN.test(ln.text)) {
        guiPeopleReadAloudFail = p.id + ' 朗读失败「' + ln.text + '」';
      }
      if (!guiPeopleCrumbFail && PEOPLE_CRUMB_RE.test(ln.text)) {
        guiPeopleCrumbFail = p.id + '「' + ln.text + '」';
      }
      if (!guiPeoplePlaceFail) {
        for (var bi = 0; bi < PEOPLE_PLACE_BAN.length; bi++) {
          var ban = PEOPLE_PLACE_BAN[bi];
          if (ban.re.test(ln.text) && ban.bad[life.regionId]) {
            guiPeoplePlaceFail = p.id + '/' + life.regionLabel + '「' + ln.text + '」';
            break;
          }
        }
      }
      if (!guiPeoplePlaceFail && Eng.placeConflict && Eng.placeConflict(ln.text, life.regionId)) {
        guiPeoplePlaceFail = p.id + '/' + life.regionLabel + ' placeConflict「' + ln.text + '」';
      }
      if (!guiPeopleLivFail) {
        for (var li = 0; li < PEOPLE_ACT_LIV_BAN.length; li++) {
          var lb = PEOPLE_ACT_LIV_BAN[li];
          if (!lb.re.test(ln.text)) continue;
          var okLiv = lifeLivs.some(function (x) { return lb.need[x]; });
          if (!okLiv) {
            guiPeopleLivFail = p.id + '/' + life.regionLabel + '/' + (lifeLivs[0] || '?') + '「' + ln.text + '」';
            break;
          }
        }
      }
    });
    g++;
  }
  guiPeopleBySeed[p.id] = bag;
  guiActsBySeed[p.id] = acts;
  guiVerbsBySeed[p.id] = verbs;
});
var guiPeopleShared = null;
var guiActShared = null;
var guiVerbShared = null;
var guiFamilyShared = null;
var guiIds = Object.keys(guiPeopleBySeed);
var famCounts = { le: [], hu: [] };
guiIds.forEach(function (id) {
  Object.keys(guiActsBySeed[id]).forEach(function (act) {
    if (/勒紧|索子勒进掌心/.test(act)) famCounts.le.push(id + '「' + act + '」');
    if (/糊住[^，。]{0,16}畦|水囊[^，。]{0,12}糊/.test(act)) famCounts.hu.push(id + '「' + act + '」');
  });
});
if (famCounts.le.length >= 2) guiFamilyShared = '勒紧族×' + famCounts.le.length + ' ' + famCounts.le.slice(0, 3).join('；');
if (!guiFamilyShared && famCounts.hu.length >= 2) guiFamilyShared = '糊住畦边族×' + famCounts.hu.length + ' ' + famCounts.hu.slice(0, 3).join('；');
for (var gi = 0; gi < guiIds.length; gi++) {
  for (var gj = gi + 1; gj < guiIds.length; gj++) {
    var textsA = Object.keys(guiPeopleBySeed[guiIds[gi]]);
    var textB = Object.create(null);
    Object.keys(guiPeopleBySeed[guiIds[gj]]).forEach(function (t) { textB[t] = 1; });
    for (var gk = 0; gk < textsA.length && !guiPeopleShared; gk++) {
      if (textB[textsA[gk]]) {
        guiPeopleShared = guiIds[gi] + '∩' + guiIds[gj] + '「' + textsA[gk] + '」';
      }
    }
    var actsA = Object.keys(guiActsBySeed[guiIds[gi]]);
    var actB = Object.create(null);
    Object.keys(guiActsBySeed[guiIds[gj]]).forEach(function (t) { actB[t] = 1; });
    for (var ak = 0; ak < actsA.length && !guiActShared; ak++) {
      if (actB[actsA[ak]]) {
        guiActShared = guiIds[gi] + '∩' + guiIds[gj] + ' ACT「' + actsA[ak] + '」';
      }
    }
    var verbsA = Object.keys(guiVerbsBySeed[guiIds[gi]]);
    var verbB = Object.create(null);
    Object.keys(guiVerbsBySeed[guiIds[gj]]).forEach(function (t) { verbB[t] = 1; });
    for (var vk = 0; vk < verbsA.length && !guiVerbShared; vk++) {
      if (verbB[verbsA[vk]]) {
        guiVerbShared = guiIds[gi] + '∩' + guiIds[gj] + ' VERB「' + verbsA[vk] + '」';
      }
    }
  }
}
info('GUI三开局人句 ' + guiIds.map(function (id) {
  return id + '=' + Object.keys(guiPeopleBySeed[id]).length;
}).join(' '));
if (guiPeopleShared) fail('GUI三开局 [人] 全文撞车：' + guiPeopleShared);
else ok('GUI三开局 42/17/1900 [人] 全文互不重复');
if (guiActShared) fail('GUI三开局 [人] 动作句撞车：' + guiActShared);
else ok('GUI三开局 42/17/1900 [人] 动作句互不重复');
if (guiPeopleCrumbFail) fail('GUI三开局 [人] 仍含共享后缀碎屑：' + guiPeopleCrumbFail);
else ok('GUI三开局 [人] 无共享后缀碎屑');
if (guiPeoplePlaceFail) fail('GUI三开局 [人] 地名与落点不符：' + guiPeoplePlaceFail);
else ok('GUI三开局 [人] 地名贴合落点');
if (guiPeopleLivFail) fail('GUI三开局 [人] 动作与生计不符：' + guiPeopleLivFail);
else ok('GUI三开局 [人] 动作贴合生计');
if (guiPeopleFamilyFail) fail('GUI三开局 [人] 仍含禁用动作族：' + guiPeopleFamilyFail);
else ok('GUI三开局 [人] 无勒紧／糊住畦边禁用族');
if (guiPeopleReadAloudFail) fail('GUI三开局 [人] 朗读测试失败：' + guiPeopleReadAloudFail);
else ok('GUI三开局 [人] 朗读测试通过');
if (guiFamilyShared) fail('GUI三开局 [人] 跨种子共享禁用族：' + guiFamilyShared);
else ok('GUI三开局 [人] 跨种子无勒紧／糊住畦边共享');
if (guiPeopleVerbDup) fail('GUI三开局 [人] 同种子动词骨架撞车：' + guiPeopleVerbDup);
else ok('GUI三开局 [人] 同种子动词骨架互异');
if (guiVerbShared) fail('GUI三开局 [人] 跨种子动词骨架撞车：' + guiVerbShared);
else ok('GUI三开局 [人] 跨种子动词骨架互异');

/* 中局序列化：刷新后抉择队列与世数仍在 */
var stS = Eng.createState({ seed: 42 });
var lifeS = Eng.nextLife(stS, { deferChoice: true });
while (lifeS && lifeS.infantOnly) lifeS = Eng.nextLife(stS, { deferChoice: true });
if (!lifeS) fail('序列化抽样无长命世');
else {
  var snap = Eng.serializeState(stS);
  var stR = Eng.deserializeState(snap);
  if (stR.lives.length !== stS.lives.length) fail('反序列化世数丢失');
  else ok('反序列化世数保留');
  var lastS = stS.lives[stS.lives.length - 1];
  var lastR = stR.lives[stR.lives.length - 1];
  if (!!lastS.openChoice !== !!lastR.openChoice) fail('反序列化抉择队列丢失');
  else ok('反序列化抉择队列保留');
  if (lastR.openChoice) {
    Eng.resolveChoice(stR, lastR.openChoice.options[0].id);
    if (lastR.complete === false && !lastR.openChoice) fail('恢复后抉择无法继续');
    else ok('恢复后抉择可继续');
  }
}

if (fs.existsSync(path.join(__dirname, '_gen_people_verbs.js'))) fail('仍残留 verb×frame 生成器 _gen_people_verbs.js');
else ok('无 verb×frame 生成器文件');
var handPeople = require('./seeds_people_region.js');
var handBanHits = 0;
['early','mid','late'].forEach(function (b) {
  Object.keys(handPeople[b] || {}).forEach(function (rid) {
    (handPeople[b][rid] || []).forEach(function (line) {
      if (PEOPLE_READ_ALOUD_BAN.test(line)) handBanHits++;
    });
  });
});
if (handBanHits) fail('手写真人库朗读禁式命中 ' + handBanHits);
else ok('手写真人库通过朗读禁式');
report.push('');
report.push(errors === 0 ? 'PASS' : 'FAIL errors=' + errors);
var out = path.join(__dirname, 'test_axis.txt');
fs.writeFileSync(out, report.join('\n') + '\n');
console.log(report.join('\n'));
process.exit(errors === 0 ? 0 : 1);
