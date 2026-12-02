#!/usr/bin/env node
'use strict';
var fs = require('fs');
var TL = require('./timeline.data.js');

var PLACE_MAP = {
  arctic_coast: { early: ['雪窝边', '冰孔旁', '兽皮棚口', '潮汐冰缝', '雪墙根下', '海豹洞口'], mid: ['雪屋通气孔旁', '冰脊背风处', '干鱼架旁', '兽骨架阴影'], late: ['捕猎小屋门外', '海岸冰块堆后', '灯塔下的雪道', '邮船浮冰边'] },
  australia_arid: { early: ['干河床石缝', '红土丘背风处', '岩厦阴影', '棘丛火塘边', '水洞泥印旁'], mid: ['盐壳平地', '刺槐影下', '干涸水坑边', '岩画壁根', '风沙道口'], late: ['牧场篱笆缺口', '水槽木架旁', '尘土驿路旁', '刺篱缺口'] },
  tasmania: { early: ['壳丘坡下', '湿冷林缘', '潮线卵石滩', '避风岩凹', '淡水石坑边'], mid: ['湿树皮棚口', '贝冢阴影', '雨雾草坡', '河口泥滩'], late: ['港边木栈', '雨湿棚屋檐下', '渔网晾杆旁', '林地伐桩边'] },
  new_guinea: { early: ['高地园篱外', '芋田水口', '蕉叶棚下', '山脊猎道口', '火塘烟里'], mid: ['猪栏栅外', '块茎窖口', '雨季棚檐下', '火山灰土上'], late: ['园圃土埂', '村落鼓房外', '山路泥滑处', '槟榔摊旁'] },
  pacific_islands: { early: ['环礁淡水罐旁', '舷外支架边', '潟湖浅滩上', '晒鱼架下', '独木舟缆旁'], mid: ['珊瑚碎屑路上', '潮声里的缆桩旁', '帆影下', '夜渔火塘边'], late: ['码头木板缝旁', '椰林小径', '渡船跳板', '灯塔石阶'] },
  amazon_basin: { early: ['河曲淤泥滩', '独木舟缆旁', '林下烧垦空地', '鱼梁木桩旁'], mid: ['黑水河汊口', '棕榈叶棚外', '烟熏架旁', '夜宿吊床绳边'], late: ['河港木栈', '林缘泥径', '渔市泥地', '汽船缆桩旁'] },
  andes: { early: ['梯田渠闸旁', '薯窖石板前', '高原霜草上', '驼羊栓桩旁'], mid: ['高地集市石阶', '渠埂霜印上', '晒肉架下', '泥砖墙根'], late: ['高原市集秤边', '灌溉闸板旁', '教堂石阶', '矿道口风里'] },
  mesoamerica: { early: ['玉米穗架下', '园圃土台边', '黑曜石作坊外', '水渠卵石滩'], mid: ['集市土台边', '水库堤上', '棉田垄间', '泥砖院墙外'], late: ['玉米仓门外', '市集秤台边', '教堂廊下', '咖啡园小路'] },
  na_woodland: { early: ['枫林火塘边', '河滩卵石上', '兽径交叉口', '树皮棚口'], mid: ['玉米田垄边', '长屋廊柱下', '冬藏窖口', '霜晨林缘'], late: ['伐木道口', '磨坊水闸旁', '小镇教堂外', '湖岸码头'] },
  caribbean: { early: ['珊瑚岸火塘边', '独木舟龙骨旁', '红树林根间', '淡水泉眼'], mid: ['港湾木栈', '雨季棚屋檐下', '盐田蒸发池边', '渔网晾杆旁'], late: ['码头木栈旁', '渡船跳板', '市集雨棚', '灯塔石阶'] },
  sahel: { early: ['蚁丘旁', '旱季土路上', '枯井台边', '夜火圈外', '盐壳地上'], mid: ['椰枣影里', '骆驼卧处旁', '土墙巷口', '市集尘土中'], late: ['水塔阴影', '牧场篱笆口', '市集铁皮棚下', '尘土驿路旁'] },
  west_africa_forest: { early: ['河马塘岸', '雨林小径', '薯类园篱外', '独木舟缆旁'], mid: ['棕榈油坊外', '集市泥地', '渔梁木桩旁', '雨季棚檐下'], late: ['可可园垄间', '港边货栈', '市集铁皮棚', '矿道口'] },
  east_africa_rift: { early: ['裂谷湖岸', '干河床石缝', '火山岩阴影', '牧道风口'], mid: ['盐湖硬壳上', '牛栏栅外', '湖边渔网旁', '高地霜草上'], late: ['湖港木栈', '牧场篱笆口', '咖啡园小路', '尘土道口'] },
  southern_africa: { early: ['高原草坡火塘边', '岩厦阴影', '干河卵石滩', '兽径口'], mid: ['牧栏栅外', '市集尘土中', '河谷田埂', '霜晨草坡'], late: ['牧场篱笆口', '市集铁皮棚', '公路道口', '矿井口风里'] },
  nile_valley: { early: ['渠埂上', '泥砖墙根', '渡口跳板旁', '井绳辘轳旁'], mid: ['水车阴影里', '枣椰园垄间', '渡船缆旁', '市集秤边'], late: ['运河闸口', '棉田垄间', '渡轮跳板', '灌溉机泵旁'] },
  mesopotamia: { early: ['渠口泥里', '芦苇荡边', '泥砖墙根', '渡口跳板旁'], mid: ['水渠闸板边', '砖窑烟里', '商队歇脚处', '市集秤边'], late: ['泵站旁', '椰枣园垄间', '运河纤道', '市集雨棚'] },
  levant: { early: ['城门洞阴处', '橄榄园垄间', '渡口石级', '井沿石阶'], mid: ['香料巷口', '港口缆桩旁', '石巷灯下', '葡萄架下'], late: ['柑橘园垄间', '教堂石阶', '渡船跳板', '市集雨棚'] },
  anatolia: { early: ['高原牧道边', '石砌圈舍外', '山泉石缝', '山口风口'], mid: ['商路客栈外', '葡萄园垄间', '市集石阶', '驿马棚外'], late: ['茶馆檐下', '葡萄园小路', '公路道口', '矿道口'] },
  iran_plateau: { early: ['坎儿井口', '高原风口', '泥砖墙根', '牧道边'], mid: ['商队歇脚处', '葡萄园垄间', '市集秤边', '水渠闸旁'], late: ['茶馆檐下', '果园垄间', '公路道口', '驿路尘土里'] },
  indus: { early: ['井沿石阶', '砖坯堆旁', '渠埂上', '渡口泥里'], mid: ['棉田垄间', '香料摊后', '渡口竹筏边', '寺阶阴影里'], late: ['纱丽染坊外', '运河纤道', '棉厂门外', '渡船跳板'] },
  yellow_river: { early: ['渠埂上', '窑口烟里', '井台青石上', '麦垄沟边'], mid: ['驿亭柱下', '渡口石级', '漕船缆旁', '巷口槐影下'], late: ['渠闸机房旁', '市集铁皮棚', '渡船跳板', '纺纱厂门外'] },
  yangtze: { early: ['稻田水口', '渡口石级', '窑口烟里', '桑园垄间'], mid: ['漕船缆旁', '茶摊板凳边', '纸坊门外', '城壕桥头'], late: ['轮船码头', '纱厂门外', '电线路旁', '渡轮跳板'] },
  sw_china_hills: { early: ['梯田水口', '山路石级', '火塘烟里', '竹篱园外'], mid: ['茶山垄间', '渡筏跳板', '山寨门洞下', '雨季棚檐下'], late: ['茶厂门外', '渡船跳板', '公路道口', '矿道口'] },
  japan_arch: { early: ['海边贝冢旁', '山溪石缝', '渔梁旁', '火塘烟里'], mid: ['稻田水口', '驿路松影下', '渡船缆旁', '神社石阶'], late: ['码头缆桩', '渡轮跳板', '电车轨旁', '纺纱厂门外'] },
  korea_pen: { early: ['山溪石缝', '火塘烟里', '海岸卵石滩', '田埂水口'], mid: ['驿站马棚外', '渡口石级', '稻田水口', '城门洞阴处'], late: ['港口缆桩', '渡船跳板', '电车轨旁', '纺纱厂门外'] },
  se_asia_mainland: { early: ['水闸木板边', '稻田田埂口', '蕉叶棚下', '港边鱼篓旁'], mid: ['渡筏跳板', '夜市油灯下', '潮田埂上', '棚屋檐滴旁'], late: ['橡胶园小路', '渡轮跳板', '市集铁皮棚', '公路道口'] },
  se_asia_islands: { early: ['礁盘潮线上', '独木舟缆旁', '蕉叶棚下', '夜渔火塘边'], mid: ['港边鱼篓旁', '稻田田埂口', '雨季棚檐下', '椰林小径'], late: ['码头木栈', '橡胶园小路', '渡轮跳板', '市集雨棚'] },
  europe_atlantic: { early: ['潮滩卵石上', '贝冢旁', '河口泥里', '避风岩凹'], mid: ['磨坊闸口', '渡船缆桩旁', '葡萄架下', '渔港木栈'], late: ['码头木栈旁', '纺纱厂门外', '渡轮跳板', '雨湿站台'] },
  europe_central: { early: ['河岸柳根下', '麦田垄沟边', '井台石阶', '林缘兽径口'], mid: ['磨坊闸口', '城垛梯子旁', '铁匠铺门外', '驿路里程碑旁'], late: ['运河闸口', '市集雨棚', '电车轨旁', '雨湿站台'] },
  scandinavia: { early: ['峡湾岩岸', '兽皮棚口', '渔梁旁', '雪墙根下'], mid: ['木教堂廊下', '渔港缆旁', '牧道风口', '霜晨草坡'], late: ['码头木栈', '锯木厂门外', '渡轮跳板', '雨湿站台'] },
  british_isles: { early: ['潮滩卵石上', '泥炭火塘边', '贝冢旁', '河岸柳根下'], mid: ['磨坊闸口', '石巷灯下', '羊栏栅外', '驿路里程碑旁'], late: ['码头木栈旁', '纺纱厂门外', '煤矿井口', '雨湿站台'] },
  aegean: { early: ['卵石海滩', '橄榄园垄间', '渔梁旁', '石砌圈舍外'], mid: ['港口缆桩旁', '葡萄架下', '石巷灯下', '市集石阶'], late: ['港口雨棚', '橄榄油坊外', '渡轮跳板', '电车轨旁'] },
  central_asia_steppe: { early: ['帐绳旁', '牧道风口', '马桩阴影里', '毡墙根', '挤奶桶边'], mid: ['冬窝子口', '盐湖硬壳上', '羊圈栅栏外', '风干肉架下'], late: ['牧场篱笆口', '市集铁皮棚', '尘土驿路旁', '马厩门外'] },
  madagascar: { early: ['雨林小径', '海岸卵石滩', '火塘烟里', '独木舟缆旁'], mid: ['稻田田埂口', '港边鱼篓旁', '雨季棚檐下', '集市泥地'], late: ['码头木栈', '香草园垄间', '渡轮跳板', '市集雨棚'] }
};

var REG_OBJ = {
  arctic_coast: { fish: ['海豹皮', '干鱼', '网坠', '兽脂'], forage: ['苔藓', '鸟卵', '漂木', '兽骨'] },
  australia_arid: { forage: ['草籽', '块茎', '蜂糖', '树胶', '蜥蜴干'] },
  tasmania: { forage: ['壳肉', '菌盖', '鸟卵', '浆果'], fish: ['蚌壳', '鱼干', '网坠', '蚝壳'] },
  new_guinea: { garden: ['芋', '薯', '蕉茎', '甘蔗苗'], forage: ['坚果', '菌盖', '树胶', '野果'] },
  pacific_islands: { island: ['椰壳', '桨', '帽贝', '帆角'], fish: ['鱼干', '网坠', '蚌壳', '缆绳'], garden: ['芋', '薯', '面包果', '菜叶'] },
  amazon_basin: { forage: ['木薯', '坚果', '蜂蜡', '藤条'], fish: ['河鱼', '网坠', '渔篓', '蚌壳'], garden: ['木薯苗', '椒', '豆', '瓜'] },
  andes: { garden: ['薯', '藜', '菜苗', '梯田土'], herd: ['驼羊', '乳', '毛线', '羔'], forage: ['霜草', '菌盖', '草籽', '鸟卵'] },
  mesoamerica: { garden: ['玉米', '豆', '瓜', '椒'], farm: ['玉米穗', '棉', '石磨', '仓板'], forage: ['浆果', '菌盖', '草籽', '鸟卵'] },
  na_woodland: { forage: ['坚果', '浆果', '枫糖', '菌盖'], fish: ['河鱼', '网坠', '蚌壳', '鱼干'], garden: ['玉米', '豆', '瓜', '菜苗'] },
  caribbean: { island: ['椰', '桨', '帽贝', '帆角'], fish: ['鱼干', '网坠', '蚝壳', '渔篓'], garden: ['薯', '椒', '豆', '菜苗'] },
  sahel: { herd: ['驼', '羊', '乳', '草料'], forage: ['草籽', '野果', '树胶', '块茎'], garden: ['粟苗', '豆', '椒', '水罐'] },
  west_africa_forest: { forage: ['薯', '坚果', '蜂蜡', '野果'], garden: ['薯苗', '椒', '豆', '蕉叶'], fish: ['河鱼', '网坠', '渔篓', '鱼干'] },
  east_africa_rift: { forage: ['草籽', '块茎', '野果', '鸟卵'], herd: ['牛', '羊', '乳', '草料'], fish: ['湖鱼', '网坠', '渔篓', '鱼干'] },
  southern_africa: { forage: ['草籽', '块茎', '野果', '鸟卵'], herd: ['牛', '羊', '乳', '草料'] },
  nile_valley: { garden: ['葱', '豆', '瓜', '菜苗'], fish: ['河鱼', '网坠', '渔篓', '鱼干'], farm: ['麦捆', '镰', '谷', '秸'] },
  mesopotamia: { garden: ['葱', '豆', '瓜', '菜苗'], farm: ['麦捆', '镰', '谷', '秸'], herd: ['羊', '牛', '乳', '草料'] },
  levant: { garden: ['橄榄', '葡萄', '枣', '菜苗'], farm: ['麦捆', '镰', '谷', '秸'], fish: ['海鱼', '网坠', '蚝壳', '渔篓'] },
  anatolia: { herd: ['羊', '马', '乳', '草料'], farm: ['麦捆', '镰', '谷', '秸'], garden: ['葡萄', '菜苗', '豆', '瓜'] },
  iran_plateau: { herd: ['羊', '驼', '乳', '草料'], farm: ['麦捆', '镰', '谷', '秸'], garden: ['葡萄', '果', '菜苗', '豆'] },
  indus: { garden: ['棉苗', '豆', '瓜', '菜苗'], farm: ['麦捆', '镰', '谷', '棉'], fish: ['河鱼', '网坠', '渔篓', '鱼干'] },
  yellow_river: { garden: ['菜苗', '豆', '瓜', '葱'], farm: ['麦捆', '镰', '谷', '秸'], herd: ['羊', '牛', '乳', '草料'] },
  yangtze: { garden: ['菜苗', '豆', '桑', '葱'], fish: ['河鱼', '网坠', '渔篓', '鱼干'], farm: ['稻捆', '镰', '谷', '秸'] },
  sw_china_hills: { forage: ['菌盖', '竹笋', '野果', '草籽'], garden: ['茶苗', '菜苗', '豆', '薯'], herd: ['羊', '牛', '乳', '草料'] },
  japan_arch: { fish: ['海鱼', '网坠', '蚝壳', '鱼干'], forage: ['坚果', '菌盖', '海藻', '鸟卵'], garden: ['稻苗', '菜苗', '豆', '薯'] },
  korea_pen: { garden: ['菜苗', '豆', '瓜', '葱'], fish: ['海鱼', '网坠', '蚝壳', '鱼干'], farm: ['稻捆', '镰', '谷', '秸'] },
  se_asia_mainland: { garden: ['稻苗', '蕉', '椒', '菜苗'], fish: ['河鱼', '网坠', '渔篓', '鱼干'], forage: ['野果', '菌盖', '竹笋', '草籽'] },
  se_asia_islands: { island: ['椰', '桨', '帽贝', '帆角'], fish: ['鱼干', '网坠', '蚌壳', '渔篓'], garden: ['稻苗', '蕉', '薯', '菜苗'] },
  europe_atlantic: { farm: ['麦捆', '镰', '谷', '秸'], fish: ['海鱼', '网坠', '蚝壳', '渔篓'], herd: ['羊', '牛', '乳', '草料'] },
  europe_central: { farm: ['麦捆', '镰', '谷', '秸'], herd: ['羊', '牛', '乳', '草料'], garden: ['菜苗', '豆', '瓜', '葱'] },
  scandinavia: { fish: ['海鱼', '网坠', '蚝壳', '鱼干'], forage: ['浆果', '菌盖', '鸟卵', '草籽'], herd: ['羊', '牛', '乳', '草料'] },
  british_isles: { farm: ['麦捆', '镰', '谷', '秸'], fish: ['海鱼', '网坠', '蚝壳', '渔篓'], herd: ['羊', '牛', '乳', '草料'] },
  aegean: { fish: ['海鱼', '网坠', '蚝壳', '渔篓'], garden: ['橄榄', '葡萄', '菜苗', '豆'], farm: ['麦捆', '镰', '谷', '秸'] },
  central_asia_steppe: { herd: ['马', '羊', '乳', '草料'], forage: ['草籽', '野果', '菌盖', '鸟卵'] },
  madagascar: { island: ['椰', '桨', '帽贝', '帆角'], garden: ['稻苗', '香草', '菜苗', '薯'], fish: ['海鱼', '网坠', '蚝壳', '渔篓'] }
};

var V_A = ['托', '挑', '掰', '扶', '递', '拍', '盖', '压', '拨', '抽', '舀', '擦', '捂', '夹', '捻', '刮', '理', '塞', '叠', '卷', '扇', '拧', '垫', '吹', '掐', '扣', '灌', '扫', '晾', '折', '按', '罩', '剔', '搓', '掖', '挪', '焐', '抖', '提', '推', '拉', '送', '迎', '拦', '避', '贴', '靠', '捧', '端', '抬'];
var V_B = ['回', '出', '开', '稳', '过', '净', '严', '住', '顺', '干', '热', '灭', '好', '起', '下', '走', '满', '尽', '齐', '拢', '正', '平', '实', '密', '松', '低', '高', '近', '远', '清'];
var FRAMES = [
  function (vb, obj) { return '你把对方身边的' + obj + vb + '好'; },
  function (vb, obj) { return '你替对方把' + obj + vb + '妥'; },
  function (vb, obj) { return '你蹲下把' + obj + vb + '稳'; },
  function (vb, obj) { return '你伸手把' + obj + vb + '开'; },
  function (vb, obj) { return '你侧身把' + obj + vb + '过'; },
  function (vb, obj) { return '你低头把' + obj + vb + '净'; },
  function (vb, obj) { return '你抬手把' + obj + vb + '起'; },
  function (vb, obj) { return '你退半步把' + obj + vb + '让'; }
];

var patterns = [];
var seenPat = Object.create(null);
for (var ai = 0; ai < V_A.length; ai++) {
  for (var bi = 0; bi < V_B.length; bi++) {
    for (var fi = 0; fi < FRAMES.length; fi++) {
      var vb = V_A[ai] + V_B[bi];
      if (/勒紧|糊住/.test(vb)) continue;
      var id = vb + '#f' + fi;
      if (seenPat[id]) continue;
      seenPat[id] = 1;
      patterns.push({ id: id, vb: vb, frame: FRAMES[fi] });
    }
  }
}
console.log('patterns', patterns.length);

var TARGET = 24;
var need = TL.REGIONS.length * 3 * TARGET;
if (patterns.length < need) throw new Error('need ' + need + ' have ' + patterns.length);

(function shufflePat() {
  var s = 20261202;
  for (var i = patterns.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    var j = s % (i + 1);
    var t = patterns[i];
    patterns[i] = patterns[j];
    patterns[j] = t;
  }
})();

function hash(s) {
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

var out = { early: {}, mid: {}, late: {} };
var meta = { early: {}, mid: {}, late: {} };
var seenAct = Object.create(null);
var seenLine = Object.create(null);
var seenVerb = Object.create(null);
var patCursor = 0;
var total = 0;

TL.REGIONS.forEach(function (r) {
  if (!PLACE_MAP[r.id] || !REG_OBJ[r.id]) throw new Error('missing ' + r.id);
  var livs = (r.livelihoods || ['forage']).slice();
  ['early', 'mid', 'late'].forEach(function (band) {
    var places = PLACE_MAP[r.id][band];
    var lines = [];
    var metas = [];
    for (var i = 0; i < TARGET; i++) {
      var h = hash(r.id + '|' + band + '|' + i + '|uniqverb');
      var liv = livs[i % livs.length];
      var objs = REG_OBJ[r.id][liv] || REG_OBJ[r.id][livs[0]];
      var place = places[i % places.length];
      if (r.id === 'australia_arid' && /矿井|车站/.test(place)) place = places[0];
      if (r.id === 'indus' && /车站/.test(place)) place = places[0];
      var pat = patterns[patCursor++];
      while (seenVerb[pat.id]) pat = patterns[patCursor++];
      seenVerb[pat.id] = 1;
      var obj = objs[((h >>> 3) + i) % objs.length];
      var act = pat.frame(pat.vb, obj);
      if (/勒紧|索子勒进掌心|糊住[^，]{0,12}畦|水囊用/.test(act)) {
        act = '你把' + obj + '挪到对方够得着的地方';
        pat = { id: '挪到够着#' + total, vb: '挪到够着' };
      }
      var line = place + '，' + act;
      if (seenAct[act] || seenLine[line]) {
        act = act.replace(/。$/, '') + '，手还热';
        line = place + '，' + act;
      }
      seenAct[act] = 1;
      seenLine[line] = 1;
      total++;
      lines.push(line);
      metas.push({ text: line, livelihoods: [liv], act: act, verb: pat.id });
    }
    out[band][r.id] = lines;
    meta[band][r.id] = metas;
  });
});

function hits(rid, band, re) {
  return (out[band][rid] || []).filter(function (t) { return re.test(t); });
}
console.log({
  total: total,
  uniqueActs: Object.keys(seenAct).length,
  uniqueVerbs: Object.keys(seenVerb).length,
  indusStation: hits('indus', 'late', /车站/).length,
  aridMine: hits('australia_arid', 'late', /矿井/).length,
  levantRice: hits('levant', 'early', /稻/).length + hits('levant', 'mid', /稻/).length + hits('levant', 'late', /稻/).length,
  steppeFishline: hits('central_asia_steppe', 'early', /鱼线/).length + hits('central_asia_steppe', 'mid', /鱼线/).length
});
console.log(out.late.indus[0]);
console.log(out.late.australia_arid[0]);
console.log(out.early.levant[0]);
console.log(out.mid.central_asia_steppe[0]);

fs.writeFileSync('./seeds_people_region.js', "/* Unique verb-pattern per line; region-true objects; no 勒紧/糊住畦边 */\n'use strict';\n\nmodule.exports = " + JSON.stringify(out, null, 2) + ';\n');
fs.writeFileSync('./seeds_people_region_meta.js', "/* livelihoods + unique verb id per line */\n'use strict';\n\nmodule.exports = " + JSON.stringify(meta, null, 2) + ';\n');
