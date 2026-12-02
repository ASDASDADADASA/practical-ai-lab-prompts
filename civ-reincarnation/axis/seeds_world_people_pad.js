/* 每段追加的世界／真人条目：避免同句填充；皆 approx 或 fact，禁 fiction 进世界层 */
'use strict';

function approx(text, range, basis, recap) {
  return { text: text, credibility: 'approx', approx: { range: range, basis: basis }, recap: recap || text.slice(0, 16) };
}
function personApprox(text, range, basis) {
  return { text: text, credibility: 'approx', approx: { range: range, basis: basis }, recap: '传闻中的人' };
}

/** @type {Record<string,{world:any[],people:any[]}>} */
var PAD = {};

var SEG_HINTS = [
  ['s01', '早期河谷与四方', '约前3000–前2500'],
  ['s02', '青铜初现', '约前2500–前2000'],
  ['s03', '城邦与牧道', '约前2000–前1500'],
  ['s04', '晚青铜与迁徙', '约前1500–前1000'],
  ['s05', '铁器初起', '约前1000–前700'],
  ['s06', '列国纷立', '约前700–前400'],
  ['s07', '帝国雏形', '约前400–前100'],
  ['s08', '两汉与罗马前后', '约前100–100'],
  ['s09', '古典晚期', '约100–300'],
  ['s10', '分裂与迁徙', '约300–500'],
  ['s11', '新信仰与新王朝', '约500–700'],
  ['s12', '丝路与海域', '约700–900'],
  ['s13', '并立的盛世', '约900–1100'],
  ['s14', '十二世纪', '约1100–1200'],
  ['s15', '十三世纪', '约1200–1300'],
  ['s16', '十四世纪', '约1300–1400'],
  ['s17', '十五世纪', '约1400–1500'],
  ['s18', '十六世纪', '约1500–1600'],
  ['s19', '十七世纪', '约1600–1700'],
  ['s20', '十八世纪', '约1700–1800'],
  ['s21', '十九世纪前半', '约1800–1850'],
  ['s22', '十九世纪后半', '约1850–1900'],
  ['s23', '二十世纪前半', '约1900–1945'],
  ['s24', '战后三十年', '约1945–1980'],
  ['s25', '世纪之交前', '约1980–2000'],
  ['s26', '进入二十一世纪', '约2000–2026']
];

var WORLD_TEMPLATES = [
  function (label, range) {
    return approx(
      label + '前后，长距离交换多靠商队、船舶与口信，速率远慢于后世。',
      range,
      '交通史与交换网络综述的常见判断',
      '慢交换'
    );
  },
  function (label, range) {
    return approx(
      label + '时，无文字地区的人群同样在捕捞、采集或耕作，只是少有同期本地文书。',
      range,
      '本轴铁律：有没有人住≠有没有同期文字',
      '无文字也在场'
    );
  },
  function (label, range) {
    return approx(
      label + '的气候与收成波动会立刻反映在粮价与迁徙上（细节因地而异）。',
      range,
      '气候—社会史综述常见机制，非单点灾异年表',
      '收成牵动迁徙'
    );
  },
  function (label, range) {
    return approx(
      label + '里，疾病与创伤的结局很少被写成“有钱就能改”。',
      range,
      '医疗社会史与本项目心理安全铁律',
      '病不靠钱改'
    );
  },
  function (label, range) {
    return approx(
      label + '的城市与营地都需要汲水、燃料与垃圾出路，普通人的日子围着这些转。',
      range,
      '城市代谢／营地生活研究综述',
      '水与燃料'
    );
  },
  function (label, range) {
    return approx(
      label + '时，战争与和平在不同地区可以同时发生，不能写成一条单一进步线。',
      range,
      '全球史并置视角；本项目不做文明进步史压扁',
      '并置而非进步线'
    );
  }
];

var PEOPLE_TEMPLATES = [
  function (label, range) {
    return personApprox('摆渡的人按水位涨落改价，名字却很少进簿册。', range, label + '交通基层的常见匿名');
  },
  function (label, range) {
    return personApprox('守夜的人换班时只交接火与口令，不交接身世。', range, '夜间劳作组织的常见形态');
  },
  function (label, range) {
    return personApprox('接生的人被半夜叫醒比被请去赴宴更勤。', range, '生育照护中的无名专职者');
  },
  function (label, range) {
    return personApprox('修工具的人按件收粮，收完就走，不问雇主姓氏。', range, '流动工匠的常见生计');
  },
  function (label, range) {
    return personApprox('带路的人认的是山形与水位，不是地图上的国界。', range, '地方向导知识');
  },
  function (label, range) {
    return personApprox('记账的人只在页边留下一个花押，正文里没有他。', range, '文书边缘的书写者');
  }
];

SEG_HINTS.forEach(function (row) {
  var sid = row[0];
  var label = row[1];
  var range = row[2];
  PAD[sid] = {
    world: WORLD_TEMPLATES.map(function (fn) { return fn(label, range); }),
    people: PEOPLE_TEMPLATES.map(function (fn) { return fn(label, range); })
  };
});

module.exports = PAD;
