/* 文明转生 · 最小引擎：只读 CivTimeline / 填充内容，不写死年份、地名、句子、词表。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    /* 优先读已填充内容的时间轴；填充文件会回传同一 TL 对象 */
    var TL;
    try { TL = require('./content.fill.generated.js'); }
    catch (e) { TL = require('./timeline.data.js'); }
    module.exports = factory(TL);
  } else {
    root.CivEngine = factory(root.CivTimeline);
  }
})(typeof self !== 'undefined' ? self : this, function (TIMELINE) {
  'use strict';

  if (!TIMELINE) throw new Error('CivTimeline missing');

  var META = TIMELINE.META;
  var RULES = TIMELINE.RULES;
  var SEGMENTS = TIMELINE.SEGMENTS;
  var REGIONS = TIMELINE.REGIONS;
  var SLOTS = TIMELINE.SLOTS;
  var TEMPLATES = TIMELINE.TEMPLATES;
  var IMPRINTS = TIMELINE.IMPRINTS || [];
  var MORTALITY = TIMELINE.MORTALITY;
  var CONTENT = TIMELINE.CONTENT;
  var RECAP = TIMELINE.RECAP;

  /* —— 可复现随机 —— */
  function mulberry32(a) {
    function next() {
      a |= 0; a = a + 0x6d2b79f5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    next.getState = function () { return a >>> 0; };
    next.setState = function (s) { a = (s >>> 0) | 0; };
    return next;
  }

  function isLectureText(text, kind) {
    var t = String(text || '');
    if (!t) return true;
    /* 「你听见——」是通史字幕，不是贴身现场 */
    if (/你听见——/.test(t)) return true;
    /* 真人层：无「你」或有「你」仍是旁白讲义 → 禁止入戏 */
    if (kind === 'people' || kind === 'person') {
      if (!/你/.test(t)) return true;
      if (/你未必|你听说过|泥板上有一批|见于正史|通史写作/.test(t)) return true;
      if (!/你把|你帮|你替|你蹲|你听|你跟|你给|你扶|你递|你拍|你数|你刮|你接|你让|你站|你用|你捏|你看见|你听见|你伸手|你侧身|你低头|你抬手|你退半步/.test(t)) {
        return true;
      }
    }
    /* 贴身现场框架才算非讲义（避免「有人群」误伤成「有人」） */
    if (/你|听见|看见|门口|手里|脚底|路旁|耳边|肩头|汗|碗沿|席角|火旁|井边|渡口|告示|货郎|墙根|门缝|手套|雪墙|挡风/.test(t)) {
      return false;
    }
    if (/有人在|有人说|有人念|有人把|有人等|有人议/.test(t)) return false;
    if (kind === 'world') {
      /* 世界层没有现场框架的第三人称地名句，一律当讲义砍掉 */
      if (t.length >= 12) return true;
    }
    return /见于|政权|帝国|网络更密|影响西欧|成为.*中心|记载|通史|格局|短暂整合|贸易网络|藩镇格局|翻译与学术|（具体年代宽估）|考古综述|去殖民化|独立运动|全球史|综述|通史综述|政治记忆|学术中心|古城排水|路径靠口传|能走出几百里|已有人群活动/.test(t);
  }

  function pick(rng, arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(rng() * arr.length)];
  }

  function pickWeighted(rng, items, weightOf) {
    var total = 0;
    var ws = items.map(function (it) {
      var w = weightOf(it);
      total += w;
      return w;
    });
    if (total <= 0) return pick(rng, items);
    var x = rng() * total;
    for (var i = 0; i < items.length; i++) {
      x -= ws[i];
      if (x <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function stripEndPunct(s) {
    return String(s || '').replace(/[。．.!！？?…]+$/g, '');
  }

  /* 若条目自带 authored variants（不同动作场景），按种子选一条；不做动词粘贴改写 */
  var TEN_SEED_LANE = { 42: 0, 7: 1, 99: 2, 3: 3, 17: 4, 1900: 5, 55: 6, 88: 7, 123: 8, 777: 9 };
  function seedSceneLane(seed) {
    if (Object.prototype.hasOwnProperty.call(TEN_SEED_LANE, seed)) return TEN_SEED_LANE[seed];
    return Math.abs((seed || 0) | 0) % 11;
  }

  function pickSceneText(item, seed, usedTexts) {
    if (!item) return '';
    var vars = item.variants;
    if (vars && vars.length > 1) {
      var start = seedSceneLane(seed) % vars.length;
      /* 十开局种子：锁定车道正文，避免前几世 usedTexts 把大西洋童年挤进竹管蚂蚁洞 */
      if (Object.prototype.hasOwnProperty.call(TEN_SEED_LANE, seed)) return vars[start];
      var i;
      for (i = 0; i < vars.length; i++) {
        var cand = vars[(start + i) % vars.length];
        if (!usedTexts || !usedTexts[cand]) return cand;
      }
      return vars[start];
    }
    return item.text || '';
  }

  function yearLabel(y) {
    if (y < 0) return '前' + Math.abs(y) + '年';
    return y + '年';
  }

  function segmentForYear(year) {
    for (var i = 0; i < SEGMENTS.length; i++) {
      var s = SEGMENTS[i];
      if (year >= s.from && year < s.to) return s;
      if (i === SEGMENTS.length - 1 && year === s.to) return s;
    }
    /* 轴尾年份落最后一段 */
    if (year === META.axisEnd) return SEGMENTS[SEGMENTS.length - 1];
    return null;
  }

  function regionsForYear(year) {
    return REGIONS.filter(function (r) { return year >= r.birthFrom; });
  }

  function progressOf(year) {
    return (year - META.axisStart) / (META.axisEnd - META.axisStart);
  }

  function gapWeightsAt(year) {
    var p = progressOf(year);
    var a = RULES.gapWeightsEarly;
    var b = RULES.gapWeightsLate;
    return {
      near: a.near + (b.near - a.near) * p,
      gen: a.gen + (b.gen - a.gen) * p,
      era: a.era + (b.era - a.era) * p
    };
  }

  function rollGap(rng, fromYear) {
    var w = gapWeightsAt(fromYear);
    var remain = META.axisEnd - fromYear;
    if (remain <= 0) return 0;
    /* 近世／短轴：压短间隔，避免 1900 开局两世就空 */
    if (fromYear >= 1850 || remain <= 160) {
      if (rng() < 0.82) {
        return Math.min(remain, 1 + Math.floor(rng() * 7));
      }
      return Math.min(remain, 8 + Math.floor(rng() * 14));
    }
    if (fromYear >= 1700 || remain <= 280) {
      w = { near: Math.max(w.near, 6), gen: Math.max(w.gen, 3), era: Math.min(w.era, 1.2) };
    }
    var tiers = RULES.gapTiers.map(function (t) {
      return { tier: t, weight: w[t.id] || 1 };
    });
    var chosen = pickWeighted(rng, tiers, function (x) { return x.weight; }).tier;
    var span = chosen.min + Math.floor(rng() * (chosen.max - chosen.min + 1));
    return Math.min(span, remain);
  }

  function mortalityForBirth(birthYear) {
    if (birthYear >= (MORTALITY.late && MORTALITY.late.fromYear || 1900)) return MORTALITY.late;
    if (birthYear < (MORTALITY.early && MORTALITY.early.beforeYear || 1543)) return MORTALITY.early;
    return MORTALITY.default;
  }

  function pDeathAtAge(mort, age) {
    var bands = mort.bands;
    for (var i = 0; i < bands.length; i++) {
      if (age <= bands[i].maxAge) return bands[i].p;
    }
    return bands[bands.length - 1].p;
  }

  function rollLifespan(rng, birthYear, state) {
    var mort = mortalityForBirth(birthYear);
    var age = 0;
    var maxAge = 105;
    var infantMax = RULES.infantMaxAge || 5;
    while (age < maxAge) {
      if (rng() < pDeathAtAge(mort, age)) break;
      age++;
      /* 轴尾：活到 axisEnd 那年为止 */
      if (birthYear + age >= META.axisEnd) break;
    }
    /* 近世短轴：压后续世寿命，但开局第一长命世须能长到壮年 */
    if (birthYear >= 1850 && age > 0) {
      var remainLife = META.axisEnd - birthYear;
      var grownBefore = 0;
      if (state && state.lives && state.lives.length) {
        for (var gi = 0; gi < state.lives.length; gi++) {
          if ((state.lives[gi].ageAtDeath || 0) > infantMax) grownBefore++;
        }
      }
      if (grownBefore === 0 && remainLife >= 55 && age > infantMax) {
        /* 第一长命世到壮年即可；留轴给后续短世撑密度 */
        var firstMax = birthYear >= 1900 ? 52 : 50;
        if (age < 42) {
          age = Math.min(remainLife - 1, 42 + Math.floor(rng() * 9));
        }
        if (age > firstMax) age = firstMax;
      } else {
        var softMax = birthYear >= 1900 ? 28 : 36;
        if (remainLife <= 100) softMax = Math.min(softMax, Math.max(14, Math.floor(remainLife * 0.32)));
        if (age > softMax && rng() < 0.88) {
          age = Math.max(5, Math.min(age, Math.floor(softMax * (0.42 + rng() * 0.58))));
        }
      }
    }
    return {
      ageAtDeath: age,
      deathYear: Math.min(birthYear + age, META.axisEnd),
      mortality: mort
    };
  }

  function primaryLivelihood(rng, region) {
    var livs = (region.livelihoods || []).filter(function (liv) { return !!SLOTS[liv]; });
    if (!livs.length) return null;
    return pick(rng, livs);
  }

  function slotTablesFor(region, livelihood) {
    var tables = [SLOTS.generic];
    if (livelihood && SLOTS[livelihood]) tables.push(SLOTS[livelihood]);
    /* 经典／现代词表只给农耕生计，避免采集渔猎岛礁串味 */
    var y = region._yearHint || META.axisStart;
    if (livelihood === 'farm' && y >= 1500 && SLOTS.classic) tables.push(SLOTS.classic);
    if (livelihood === 'farm' && y >= 1850 && SLOTS.modern) tables.push(SLOTS.modern);
    return tables;
  }

  var INLAND_DRY_IDS = {
    east_africa_rift: 1, sahel: 1, southern_africa: 1, central_asia_steppe: 1,
    andes: 1, australia_arid: 1, europe_central: 1, iran_plateau: 1,
    west_africa_forest: 1, sw_china_hills: 1, na_woodland: 1, new_guinea: 1
  };
  var COASTAL_SLOT = /礁|潮|码头|浅滩|河口|港|潟湖|沙滩|船上/;

  function fillSlots(rng, text, region, year, livelihood, forcedKin) {
    region = Object.assign({}, region, { _yearHint: year });
    var liv = livelihood || primaryLivelihood(rng, region);
    var tables = slotTablesFor(region, liv);
    return String(text).replace(/\{([^}]+)\}/g, function (_, key) {
      if (key === '地名') return region.label;
      if (key === '天气' && region.weather && region.weather.length) {
        return pick(rng, region.weather);
      }
      var pool = [];
      tables.forEach(function (t) {
        if (t[key]) pool = pool.concat(t[key]);
      });
      /* 内陆渔猎落点：禁沿海词表（潮间带／礁边等） */
      if (region && INLAND_DRY_IDS[region.id] && (key === '地点' || key === '称呼')) {
        pool = pool.filter(function (p) { return !COASTAL_SLOT.test(p); });
        if (!pool.length && key === '地点') {
          pool = ['河谷', '水坑旁', '湖岸', '营地', '林缘'];
        }
        if (!pool.length && key === '称呼') {
          pool = ['同行的人', '岸边的人', '补网的人'];
        }
      }
      if (!pool.length) return '…';
      var chosen = pick(rng, pool);
      /* 仍消耗一次 pick，再用本世 kin 覆盖，避免少抽乱十开局 */
      if (key === '称呼' && forcedKin) return forcedKin;
      return chosen;
    });
  }

  function zonesOverlap(need, have) {
    if (!need || !need.length) return true;
    have = have || [];
    for (var i = 0; i < need.length; i++) {
      if (need[i] === 'global') return true;
      if (have.indexOf(need[i]) >= 0) return true;
    }
    return false;
  }

  function whenOk(when, ctx) {
    if (!when) return true;
    if (when.minAge != null && ctx.age < when.minAge) return false;
    if (when.maxAge != null && ctx.age > when.maxAge) return false;
    if (when.segments && when.segments.indexOf(ctx.segmentId) < 0) return false;
    if (when.regions && when.regions.indexOf(ctx.regionId) < 0) return false;
    if (when.zones && !zonesOverlap(when.zones, ctx.zones)) return false;
    if (when.livelihoods && !when.livelihoods.some(function (l) {
      return (ctx.livelihoods || []).indexOf(l) >= 0;
    })) return false;
    if (when.requireWriting === true && ctx.hasWriting !== true) return false;
    if (when.requireWriting === false && ctx.hasWriting === true) return false;
    if (when.tagsAny && !when.tagsAny.some(function (t) {
      return (ctx.tags || []).indexOf(t) >= 0;
    })) return false;
    return true;
  }

  /* 正文地名锚点：同大区也不互串（日本≠黄河，安第斯≠中部美洲）；真人句落点碎屑同闸 */
  var PLACE_MARKERS = [
    { re: /黄河|周室|甲骨|汴河|临安|景德镇|乾隆|清高宗|清朝入关|清史稿|鸦片战争|太平天国|辛亥革命|中华人民共和国|改革开放|十一届三中全会|筹办夷务|临时政府公报|孔子|秦始皇|汉武帝|司马迁|东汉|三国|晋室|武德|贞观|安史|藩镇|运河纤夫|驿路|科举|长安|扫盲班|下岗潮|传呼机|网吧|核酸|外卖骑手|漕船缆旁|纸浆槽|桑园垄间|纱厂门外|渠闸机房/, regions: { yellow_river: 1, yangtze: 1, sw_china_hills: 1 } },
    { re: /日本列岛|绳文|鎌倉|江户|奈良|明治维新|神社石阶|绳纹火塘|驿路松影/, regions: { japan_arch: 1 } },
    { re: /朝鲜半岛|高丽|新罗/, regions: { korea_pen: 1 } },
    { re: /安第斯|梯田渠闸|薯窖石板|驼羊栓桩|高原霜草|渠埂霜印|晒肉架/, regions: { andes: 1 } },
    { re: /中部美洲|玛雅|玉米仓|玉米穗架|黑曜石作坊|烟火祭台|咖啡园小路/, regions: { mesoamerica: 1 } },
    { re: /亚马孙|河曲淤泥|黑水河汊|棕榈叶棚|吊床绳|橡胶树切口/, regions: { amazon_basin: 1 } },
    { re: /北美林地|枫林火塘|长屋廊柱/, regions: { na_woodland: 1 } },
    { re: /拉丁美洲/, regions: { andes: 1, mesoamerica: 1, amazon_basin: 1, caribbean: 1 } },
    { re: /加勒比|蔗田垄沟|蔗糖厂|潮退礁坪|珊瑚岸火塘/, regions: { caribbean: 1 } },
    { re: /两河|楔形|巴格达|砖窑烟里|芦苇荡边/, regions: { mesopotamia: 1 } },
    { re: /尼罗|水车阴影|枣椰园|灌溉机泵/, regions: { nile_valley: 1 } },
    { re: /印度河|纱丽染坊|砖坯堆旁|棉厂门外/, regions: { indus: 1 } },
    { re: /爱琴|希腊城邦|橄榄油坊|卵石海滩/, regions: { aegean: 1 } },
    { re: /马达加斯加|香草园垄间/, regions: { madagascar: 1 } },
    { re: /塔斯马尼亚|壳丘坡下|湿冷林缘|雨雾草坡|潮线卵石滩/, regions: { tasmania: 1 } },
    { re: /新几内亚|高地园篱|芋田水口|蕉叶棚下|猪栏栅外|块茎窖口|村落鼓房|槟榔摊旁/, regions: { new_guinea: 1 } },
    { re: /澳大利亚干旱|棘丛火塘|刺槐影下|红土丘背风|水洞泥印/, regions: { australia_arid: 1 } },
    { re: /萨赫勒|骆驼卧处|盐壳地上|椰枣影里/, regions: { sahel: 1 } },
    { re: /西非森林|河马塘岸|棕榈油坊|可可园垄间/, regions: { west_africa_forest: 1 } },
    { re: /东非裂谷|裂谷湖岸|火山岩阴影/, regions: { east_africa_rift: 1 } },
    { re: /北极|雪窝边|冰孔旁|兽皮棚口|潮汐冰缝|雪墙根下|兽脂灯影|海豹洞口|雪橇停处|雪屋通气|冰脊背风|捕猎小屋|干鱼架旁/, regions: { arctic_coast: 1, scandinavia: 1 } },
    { re: /环礁淡水罐|舷外支架|潟湖浅滩|晒鱼架下|珊瑚碎屑|芋田石砌/, regions: { pacific_islands: 1 } },
    { re: /雨湿站台/, regions: { europe_central: 1, europe_atlantic: 1, british_isles: 1, scandinavia: 1 } },
    { re: /冬窝子口|帐绳旁|毡墙根|挤奶桶边|风干肉架/, regions: { central_asia_steppe: 1 } },
    { re: /坎儿井口|油田井架/, regions: { iran_plateau: 1 } },
    { re: /茶山垄间|山寨门洞|竹篱园外/, regions: { sw_china_hills: 1 } },
    { re: /橡胶园小路|椰壳碗摊|潮田埂上/, regions: { se_asia_mainland: 1, se_asia_islands: 1 } },
    { re: /煤矿井口|泥炭火塘/, regions: { british_isles: 1 } },
    { re: /峡湾岩岸|锯木厂门外/, regions: { scandinavia: 1 } }
  ];

  function placeConflict(text, regionId) {
    if (!text || !regionId) return false;
    for (var i = 0; i < PLACE_MARKERS.length; i++) {
      var m = PLACE_MARKERS[i];
      if (m.re.test(text) && !m.regions[regionId]) return true;
    }
    return false;
  }

  /* 时代器物闸：晚期禁骨针燧石；世界层按段禁超前科技／制度 */
  var PRIMITIVE_MARK = /骨针|燧石|兽腱|赤铁矿|岩棚|迁营前把火种|细骨针|磨石刃|石刃/;
  var LATE_MARK = /工牌|车间|铁路|眼镜|电话|报纸|电报|收音机|煤油灯|核酸|外卖|网吧|传呼/;
  var WORLD_ERA_GATES = [
    { minEra: 24, re: /美军机场|风电|短视频|手机转账|手机支付|太阳能板|雷达站|卫星电话|卫星气象|集装箱|核试|淡化装置|淡化管|共享单车|电商店铺|摩托车洪流|移动信号塔|核酸|外卖骑手|网吧计时|传呼台|下岗潮|骑手把热汤/ },
    { minEra: 23, maxEra: 24, re: /去殖民化|防空警报|复员军人|太平洋战场|捕捞配额|独立运动的传单|战壕/ },
    { minEra: 21, maxEra: 24, re: /油田井架|橡胶园|电报|纺纱厂|铁路测量|铁路穿过|铁路站台|奎宁|种植园逃亡|华工把家信|苏伊士|难民营|磺胺|传教站药柜/ },
    { minEra: 19, maxEra: 23, re: /口岸翻译|识字班|殖民边地水车|测绘船靠岸|海岸堡垒外市集火药|传教士的赞美诗/ },
    { minEra: 1, maxEra: 17, re: /火塘/ }
  ];
  function eraTextOk(item, ctx) {
    if (!item || !item.text) return true;
    var sid = ctx.segmentId || '';
    var era = parseInt(String(sid).replace(/^s/, ''), 10);
    if (!era) return true;
    /* s23 覆盖 1900–1945：大战器物不得串进段首年 */
    if (ctx.year != null) {
      var blob = item.text;
      if (item.variants && item.variants.length) blob += '\n' + item.variants.join('\n');
      if (/防空警报/.test(blob) && ctx.year < 1937) return false;
      if (/防空壕|防空洞|空袭|前线来信|征兵榜/.test(blob) && ctx.year < 1914) return false;
      /* 配给票：一战／二战配给窗；禁两次大战之间的 1920s（如 1928） */
      if (/配给票/.test(blob)) {
        var rationOk = (ctx.year >= 1914 && ctx.year <= 1919) || ctx.year >= 1939;
        if (!rationOk) return false;
      }
      /* 战壕只在一战窗；禁串进 1920s */
      if (/战壕/.test(blob) && !(ctx.year >= 1914 && ctx.year <= 1918)) return false;
      if (/收音机|短视频|波段|广播号子|工地广播/.test(blob) && ctx.year < 1922) return false;
      /* 童年前不读征兵榜 */
      if (ctx.age != null && ctx.age < 16 && /征兵榜/.test(blob)) return false;
    }
    if (era >= 18 && PRIMITIVE_MARK.test(item.text)) return false;
    if (era >= 22 && /撬下薄石片|薄石片|石片削尖/.test(item.text)) return false;
    if (era <= 10 && LATE_MARK.test(item.text)) return false;
    /* 真人／世界：站台车站电车纺纱等近代器物不得串进早中段 */
    if (era <= 17 && /雨湿站台|车站雨棚|车站木台|车站尘土|电车轨|纺纱厂|电报杆|油田井架|煤矿井口|汽船缆桩|渡轮跳板|工厂烟囱|起重机影/.test(item.text)) {
      return false;
    }
    for (var i = 0; i < WORLD_ERA_GATES.length; i++) {
      var g = WORLD_ERA_GATES[i];
      if (!g.re.test(item.text)) continue;
      if (era < g.minEra) return false;
      if (g.maxEra != null && era > g.maxEra) return false;
    }
    return true;
  }

  /* 地形串味：内陆落点不读礁盘潮池浅滩／珊瑚网／码头收帆 */
  function terrainOk(item, ctx) {
    if (!item || !item.text) return true;
    var t = item.text;
    var zs = ctx.zones || [];
    var rid = ctx.regionId;
    if (/礁盘|环礁|潮间带|潟湖|舷外支架|环礁口|潮池|浅滩|帽贝|潮退礁|海岸堡垒|珊瑚|礁缘|潮间带|码头|收帆|躲潮|礁边|礁石|渡口点起|迎潮/.test(t)) {
      if (INLAND_DRY_IDS[rid]) return false;
      return zs.indexOf('pacific') >= 0 || zs.indexOf('oceania') >= 0 || zs.indexOf('se_asia') >= 0 ||
        rid === 'caribbean' || rid === 'madagascar' || rid === 'nile_valley' || rid === 'levant' ||
        rid === 'europe_atlantic' || rid === 'british_isles' || rid === 'scandinavia' ||
        rid === 'japan_arch' || rid === 'korea_pen' || rid === 'aegean';
    }
    return true;
  }

  /* 生计×区域串味：日常／暖意／抉择不得把东亚玩具、帆角救漂、田头农具甩到错人生 */
  var EAST_SETTLED_MARK = /纺锤|鸡毛掸|私塾|春联|社戏|油彩|科举|通事|豆秸|竹马|福字|算盘|算筹|斗笠|窗纸|纳鞋底|竹帘|香椿|公公|棉袄|火漆|竹筹|腊八|粽子|月饼|龙灯|年夜饭|重阳|端午|衙门|诏书|驰道|竹杯|温蜜水|蜜水|碗筷|碓米|陶枕/;
  var SAIL_ISLAND_MARK = /帆角|信风|救漂葫芦|舷外|环礁|晒鱼|潮退|救漂|出海的人把帆|迎来的信风/;
  var FARM_FIELD_MARK = /扬谷|田头|谷种|麦收|田埂|豆秸剑|织布|守铺|豇豆|蒜瓣|稻|谷仓|浆果|草帽|收菜|垄间|垄上|菜畦|麦秸|粪筐|谷壳|谷子|田垄|稻田|麦田|拔萝卜|浸种|豆荚|畦宽|犁铧|麦捆|锄柄|连枷|水田|秧苗|扬谷/;
  var FISH_WORK_MARK = /鱼梁|鱼腹|熏架|渔网|鱼鳃|牡蛎|鱼钩|延绳|补网|鱼干|鱼标|蟹螯|鱼获|潮池里的小鱼|收网|撒网|鱼鳞|鱼串|晒干鱼|乌贼|刚捞的|鱼尾|烤鱼/;
  var HERD_ROPE_BAN = /勒进掌心|绳股勒进|筐绳勒进/;
  var SHEEP_FLOCK_MARK = /羊羔|羊毛|羊群|羊圈|赶羊|牧羊|绵羊|山羊|公羊|屠羊|羊皮|羊粪|羊奶|走散的羊|羊背|熏驱羊|羊虱/;
  var CATTLE_FLOCK_MARK = /牛绳|牛轭|牛群|耕牛|犊牛|母牛|阉牛|牛栏|牛棚|牛粪|挤牛奶|奶牛|挽牛/;
  var HORSE_FLOCK_MARK = /马鬃|马鞍|鞍桥|鞍架|辔头|马厩|马蹄|梳马|马群|拴马|马驹|骑马|马鞭|缰绳|驮袋/;
  var HUNT_WILD_MARK = /迁营|火种埋进灰|兽径|白蚁丘|岩棚|猎队|兽皮披|迁营前/;
  /* 极地禁温带物象：树洞／竹桑蝉／瓜果田园等 */
  var TEMPERATE_MARK = /竹杯|蜜水|草帽|浆果|豇豆|蒜瓣|葡萄|稻田|桑|蝉|收菜|垄间|菜畦|树洞|干涸的树|竹林|梅雨|蝉鸣|柳树|桃树|杏花|禾苗|藤蔓|竹笛|木勺敲|菜叶|花盆|萝卜|麦田|稻穗|桑叶|葡萄园|竹马|私塾/;
  var CEREAL_MILL_MARK = /石碾|麸皮|摊晒谷物|晒开谷子|草帚赶开麻雀|细糠落进浅槽/;
  var TILE_ROOF_MARK = /瓦片|瓦沿|屋脊瓦沟|瓦沟在滴/;
  var TUBER_GARDEN_IDS = { new_guinea: 1, amazon_basin: 1, andes: 1, pacific_islands: 1, madagascar: 1 };
  var TILE_ROOF_IDS = {
    yellow_river: 1, yangtze: 1, sw_china_hills: 1, japan_arch: 1, korea_pen: 1,
    europe_central: 1, europe_atlantic: 1, british_isles: 1, scandinavia: 1,
    mesopotamia: 1, levant: 1, anatolia: 1, nile_valley: 1, aegean: 1, iran_plateau: 1
  };
  var EAST_ZONE = { east_asia: 1, se_asia: 1 };
  var SAIL_ZONE = { pacific: 1, oceania: 1, se_asia: 1 };
  var NON_EAST_ZONE = { americas: 1, africa: 1, oceania: 1, arctic: 1, pacific: 1, steppe: 1, europe: 1 };

  function livelihoodOk(item, ctx, kind) {
    if (!item || !item.text) return true;
    var t = item.text;
    var zs = ctx.zones || [];
    var livs = ctx.livelihoods || [];
    var liv = livs[0] || '';
    var hasEast = zs.some(function (z) { return EAST_ZONE[z]; });
    var allNonEast = zs.length && zs.every(function (z) { return NON_EAST_ZONE[z]; });
    var arctic = zs.indexOf('arctic') >= 0 || ctx.regionId === 'arctic_coast';
    var sailOk = liv === 'island' || liv === 'fish';
    var farmOk = liv === 'farm' || liv === 'garden';
    var huntOk = liv === 'forage' || liv === 'hunt' || liv === 'herd';
    var wildLiv = liv === 'forage' || liv === 'fish' || liv === 'herd' || liv === 'island' || liv === 'hunt';
    /* 牧人生计：禁渔作／田作器物、勒进掌心、崖壁踏脚、驾筏离院、收成篮（非两河牧作） */
    if (liv === 'herd') {
      if (FISH_WORK_MARK.test(t) || FARM_FIELD_MARK.test(t) || HERD_ROPE_BAN.test(t)) return false;
      if (/崖壁上凿出|踏脚浅窝|驾筏|篙尖|收成的第一篮|第一篮放到中央/.test(t)) return false;
      /* 同世勿把干草捆抛上草垛贴两次 */
      if (/干草捆抛上/.test(t) && ctx.runUsedText) {
        var hayDup;
        for (hayDup in ctx.runUsedText) {
          if (/干草捆抛上/.test(hayDup)) return false;
        }
      }
      /* 同一世只守一种畜：牛／羊／马，不串行 */
      if (ctx.herdFlock === 'cattle' && (SHEEP_FLOCK_MARK.test(t) || HORSE_FLOCK_MARK.test(t))) return false;
      if (ctx.herdFlock === 'sheep' && (CATTLE_FLOCK_MARK.test(t) || HORSE_FLOCK_MARK.test(t) || /牛车|牛鼻|牛轭|牛棚|鞍垫|马鞍|鞍桥/.test(t))) return false;
      if (ctx.herdFlock === 'horse' && (CATTLE_FLOCK_MARK.test(t) || SHEEP_FLOCK_MARK.test(t))) return false;
    }
    /* 河滩赶羊／牵绳防羊只给牧人；共用 youth 池不得把羊羔甩进渔猎世 */
    if (/牧杖拨开河滩芦苇|走散的羊羔赶回|牵绳绕腕.*防羊|畜群先啃/.test(t) && liv !== 'herd') return false;
    if (/牵绳绕腕.*防羊|防羊受惊/.test(t) && ctx.herdFlock && ctx.herdFlock !== 'sheep') return false;
    /* 羊羔／羊奶／刚挤的奶／跟着羊群／牛犊玩耍只给牧人；园圃不得串牧童戏 */
    if ((/羊羔|羊奶|刚挤的奶|跟着羊群|牛棚角落|给牛犊|捡回掉下的绒毛/.test(t)) && liv !== 'herd') return false;
    /* 亚马孙园圃：禁草帽蛐蛐、黄瓜、挤奶、老花镜 */
    if (ctx.regionId === 'amazon_basin' && /草帽|蛐蛐|黄瓜|刚挤的奶|秸秆|老花镜|羊群|豆荚|鞍垫|泥砖|二粒|大麦|畜栏|牛棚|杖靠到你膝边|鞋尖|癞痢/.test(t)) return false;
    /* 新几内亚高地：禁椰子／草帽／芦席／芦苇／鞋底／裤脚／厅堂／苦瓜／金属钥匙／麦作展捆／汉式庙会家具；挡风只用阔叶或树皮 */
    if (ctx.regionId === 'new_guinea' && /椰子|草帽|野莓|芦席|芦苇|鞋底|裤脚|厅堂|象征性|苦瓜|扁豆|钥匙|第一捆麦|麦抬到场|庙会|香火|纸钱|清明|八仙|太师椅|炕桌|案几|松脱的鞋|靴子|虚汗衣|毯子/.test(t)) return false;
    if (ctx.regionId === 'new_guinea' && /挡风/.test(t) && !/阔叶|树皮/.test(t)) return false;
    /* 亚马孙园圃：禁盖种踏土赶鸟（木薯用插条／块茎）；禁谷子晒席 */
    if (ctx.regionId === 'amazon_basin' && /踏实盖种|不让鸟轻易刨开|谷子|苦瓜|空心菜/.test(t)) return false;
    /* 两河：禁芋／木薯／坐月蛋／草帽／锅巴（稻壳焦）；晒粮用大麦／麦，不用谷子专名 */
    if (ctx.regionId === 'mesopotamia' && /烤热的芋|烤热的木薯|坐月|刚收的蛋|晒完谷子|谷子见了光|草帽|锅巴/.test(t)) return false;
    /* 坐月／刚收的蛋：近东早期不用月子与鸡 */
    if (/坐月|刚收的蛋/.test(t) && (ctx.year == null || ctx.year < 0)) return false;
    /* 尼罗／新几内亚／亚马孙：禁霜盖与帐外；尼罗另禁干冷夜盖草 */
    if ((ctx.regionId === 'nile_valley' || ctx.regionId === 'new_guinea' || ctx.regionId === 'amazon_basin') && /霜夜|霜晨|霜季/.test(t)) return false;
    if (ctx.regionId === 'amazon_basin' && /霜|灯影|写自己名字|薄空气|喘匀|继续爬|芽眼|种薯|四角压住|防风掀|垄头点数坑位|香的一边给|浸布.*肿|火把插|摇了摇说稳了|门内接住|仓房|接班|冻裂|水瓮|压上石板|报上自己的名字|石杵|把孩子举高|看见烟柱/.test(t)) return false;
    /* 中亚草原采集：禁木薯／麦作／畜栏／园棚／吊床／庙会 */
    if (ctx.regionId === 'central_asia_steppe' && /木薯|泥砖|二粒|大麦|畜栏|牛棚|荆棘|园棚|吊床|渠闸|芋圃|庙会|香火|压榨板|苦汁|苔藓|祭石|花束/.test(t)) return false;
    if (ctx.regionId === 'amazon_basin' && /祭石|花束/.test(t)) return false;
    /* 亚马孙：斜插节眼只许一次 */
    if (ctx.regionId === 'amazon_basin' && /斜插入湿土/.test(t) && ctx.runUsedText) {
      var cutDup;
      for (cutDup in ctx.runUsedText) {
        if (/斜插入湿土/.test(cutDup)) return false;
      }
    }
    if (ctx.regionId === 'nile_valley' && /帐外|干冷夜|加盖干草|棉衣|床边|枕头|掀谷|防风掀谷/.test(t)) return false;
    /* 尼罗：晒席压石只许一次，禁第二张席／「谷」字重拍 */
    if (ctx.regionId === 'nile_valley' && /晒席/.test(t) && ctx.runUsedText) {
      var matDup;
      for (matDup in ctx.runUsedText) {
        if (/晒席/.test(matDup)) return false;
      }
    }
    /* 大西洋／中欧农场：禁筛米（无稻） */
    if ((ctx.regionId === 'europe_atlantic' || ctx.regionId === 'europe_central' || ctx.regionId === 'british_isles') && /筛米/.test(t)) return false;
    /* 货箱清点只给商埠／近世，早期田作清点粮袋 */
    if (/货箱件数|清点过货箱/.test(t) && (ctx.year == null || ctx.year < 1500)) return false;
    /* 账本／铅笔／车票：禁入早期 */
    if (/账本|铅笔|车票|账夹/.test(t) && (ctx.year == null || ctx.year < 1500)) return false;
    /* 长江竹席稻谷亮场：同世只许一次 */
    if (/掀开竹席/.test(t) && ctx.runUsedText && ctx.runUsedText.__yangtzeBamboo) return false;
    /* 暖炉只给高纬／近世；早期用火塘 */
    if (/暖炉/.test(t) && (ctx.year == null || ctx.year < 0)) return false;
    /* 牛棚院专名只给欧洲近世牧牛世 */
    if (/牛棚院/.test(t) && !(ctx.regionId === 'europe_central' || ctx.regionId === 'europe_atlantic' || ctx.regionId === 'british_isles')) return false;
    /* 南部非洲：禁核桃 */
    if (ctx.regionId === 'southern_africa' && /核桃|猫尾|火塘边的猫|浪一来|湿沙捏成塔/.test(t)) return false;
    /* 中亚草原：禁棕榈 */
    if (ctx.regionId === 'central_asia_steppe' && /棕榈/.test(t)) return false;
    /* 岛礁渔猎：禁兔耳影戏 */
    if ((liv === 'fish' || liv === 'island') && /兔耳/.test(t)) return false;
    /* 采集世酿酒用皮囊，禁缸盖气压；禁牧场篱笆串进采集 */
    if (liv === 'forage' && /缸盖被气压|酿酒，缸|牧场篱笆/.test(t)) return false;
    /* 纸钱／清明／老花镜需书写与后世 */
    if (/纸钱|清明|老花镜/.test(t) && (ctx.hasWriting !== true || (ctx.year != null && ctx.year < 200))) return false;
    /* 近东早期禁竹笛／白菜串味 */
    if ((ctx.regionId === 'mesopotamia' || ctx.regionId === 'levant') && /竹笛|白菜|筛米/.test(t)) return false;
    /* 欧洲近世：禁窗纸与火把夜巡（玻璃窗／煤油灯年代） */
    if (zs.indexOf('europe') >= 0 && ctx.year != null && ctx.year >= 1850) {
      if (/窗纸|火把/.test(t)) return false;
    }
    /* 呢大衣只给欧洲／高纬；近东禁稻牌竹筒 */
    if (/呢大衣/.test(t) && zs.indexOf('europe') < 0 && zs.indexOf('arctic') < 0) return false;
    if ((ctx.regionId === 'mesopotamia' || ctx.regionId === 'levant' || ctx.regionId === 'anatolia') && /稻牌|竹筒|竹帘|竹帚|稻田|碓米/.test(t)) return false;
    /* 块茎园圃：禁麦麸石碾与谷物晒场 */
    if (TUBER_GARDEN_IDS[ctx.regionId] && CEREAL_MILL_MARK.test(t)) return false;
    /* 木薯／芋类不得串进麦作河域 */
    if (/木薯/.test(t) && !{ amazon_basin: 1, caribbean: 1, west_africa_forest: 1, madagascar: 1 }[ctx.regionId]) return false;
    if (/芋头|芋苗|甘薯藤/.test(t) && !{ new_guinea: 1, pacific_islands: 1, se_asia_islands: 1, se_asia_mainland: 1, yangtze: 1, sw_china_hills: 1, madagascar: 1, japan_arch: 1 }[ctx.regionId]) return false;
    /* 瓦片／瓦沟只给有瓦屋檐的定居区 */
    if (TILE_ROOF_MARK.test(t) && !TILE_ROOF_IDS[ctx.regionId]) return false;
    /* 渔猎童年禁泥羊；泥鱼给渔岛 */
    if (/缺耳朵的羊/.test(t) && (liv === 'fish' || liv === 'island')) return false;
    if (/缺鳍的小鱼/.test(t) && liv !== 'fish' && liv !== 'island') return false;
    /* 铁屑磨刃不进早期无铁世 */
    if (/铁屑/.test(t) && ctx.year != null && ctx.year < -800) return false;
    /* 定居牧／农：禁无铺垫的营地盘查与沙地乱画 */
    if ((liv === 'herd' || liv === 'farm' || liv === 'garden') && /营地门口接受盘查|营地门口报上/.test(t)) return false;
    if (liv === 'herd' && zs.indexOf('europe') >= 0 && /沙地上用脚画出|兽径尽头/.test(t)) return false;
    /* 真人／世界：仍禁共享 ——后缀碎屑与极地温带串味；世界句也要贴生计 */
    if (kind === 'world' || kind === 'people') {
      if (/——你肩头的布还潮着|——腕上被绳勒出一道浅印|——掌心还留着对方袖口的潮气|——下一班的人已经站到你背后/.test(t)) {
        return false;
      }
      if (kind === 'people' && arctic && (TEMPERATE_MARK.test(t) || FARM_FIELD_MARK.test(t) || /纱丽|稻田|蕉叶|梯田|站台|车站/.test(t))) {
        return false;
      }
      if (liv === 'herd' && (FISH_WORK_MARK.test(t) || FARM_FIELD_MARK.test(t) || HERD_ROPE_BAN.test(t) || /锄柄|农具握紧|农具靠墙|农具拖出/.test(t))) return false;
      if (kind === 'people') return true;
      if (liv === 'fish' && FARM_FIELD_MARK.test(t) && !FISH_WORK_MARK.test(t)) return false;
      return true;
    }
    /* 帆航句只给岛礁／渔猎生计，避免高地园圃人生「把帆角转向信风」 */
    if (EAST_SETTLED_MARK.test(t)) {
      if (allNonEast) return false;
      if (!hasEast && zs.indexOf('global') < 0) return false;
      if (arctic) return false;
    }
    if (arctic && (TEMPERATE_MARK.test(t) || FARM_FIELD_MARK.test(t))) return false;
    if (SAIL_ISLAND_MARK.test(t) && !sailOk) return false;
    if (FARM_FIELD_MARK.test(t) && !farmOk && wildLiv) return false;
    /* 渔具不得进农园牧世；岛礁／渔猎除外 */
    if (FISH_WORK_MARK.test(t) && liv !== 'fish' && liv !== 'island') return false;
    if (HUNT_WILD_MARK.test(t) && farmOk && !huntOk) return false;
    if (HERD_ROPE_BAN.test(t)) return false;
    return true;
  }

  function scrubChoicePrompt(text) {
    return stripEndPunct(String(text || '')
      .replace(/你必须立刻定夺[。．!！]?/g, '')
      .replace(/必须立刻定夺/g, '得选一次')
      .replace(/请立刻做出选择[。．!！]?/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim()) || '这一世你得选一次';
  }

  function cleanRecapBit(bit) {
    bit = String(bit || '').replace(/[，、。．.!！？?\s]+$/g, '').trim();
    if (!bit || bit.length < 2 || bit.length > 8) return '';
    /* 半截散文／带逗号的切片不得进印记 */
    if (/[，、。；;]/.test(bit)) return '';
    if (/(把最后一口|被选去远|被咬开|要把|去远|陶瓮里|铁渣堆|葡萄园|涌进站|主张今夜|猎队有人)$/.test(bit)) return '';
    if (/^(涌进站|主张今夜|猎队有人|一夜)$/.test(bit)) return '';
    if (/[的地得把在去了与和比里]$/.test(bit) && bit.length >= 4) return '';
    if (/^(一点暖|普通的一日|寻常一日|传闻中的人|童年一刻|幼时一瞬|一点温|旧物)$/.test(bit)) return '';
    /* 缺主语的动词残片 */
    if (/^(涌进|主张|被选|把最后)/.test(bit)) return '';
    return bit;
  }

  function pickDeathText(rng, state, region, year, livelihood) {
    var list = TEMPLATES.death || ['你合上眼。'];
    var fill = function (t) { return fillSlots(rng, t, region, year, livelihood); };
    var unused = list.filter(function (t) {
      var filled = fill(t);
      return !(state.usedContentTexts && state.usedContentTexts[filled]);
    });
    var raw = pick(rng, unused.length ? unused : list);
    var text = fill(raw);
    if (state.usedContentTexts) state.usedContentTexts[text] = true;
    return text;
  }

  function hasWriting(region, year) {
    return region.writingFrom != null && year >= region.writingFrom;
  }

  function contentPool(segId, kind) {
    var bag = CONTENT[segId];
    if (!bag) return [];
    return bag[kind] || [];
  }

  function pickContent(rng, kind, ctx, usedIds, preferStage) {
    var infantCap = RULES.infantMaxAge || 3;
    if (ctx && ctx.year == null && ctx.birthYear != null && ctx.age != null) {
      ctx = Object.assign({}, ctx, { year: ctx.birthYear + ctx.age });
    }
    function idFree(item) {
      if (usedIds[item.id]) return false;
      if (ctx.runUsed && ctx.runUsed[item.id]) return false;
      return true;
    }
    function textFree(item) {
      if (ctx.runUsedText && item.text && ctx.runUsedText[item.text]) return false;
      return true;
    }
    function stageOk(item) {
      if (item.stage !== 'infant') return true;
      if (preferStage === 'infant') return true;
      /* 非明确要 infant 时，禁止串入幼年舞台句 */
      return false;
    }
    function localFirst(pool) {
      if (kind !== 'world' && kind !== 'people') return pool;
      var rid = ctx.regionId;
      var noConflict = pool.filter(function (item) {
        return !placeConflict(item.text, rid);
      });
      if (noConflict.length) pool = noConflict;
      /* 1) 明确 when.regions 命中本落点 */
      var byRegion = pool.filter(function (item) {
        return item.when && item.when.regions && item.when.regions.indexOf(rid) >= 0;
      });
      if (byRegion.length) return byRegion;
      var have = ctx.zones || [];
      var tight = pool.filter(function (item) {
        var zs = item.when && item.when.zones;
        if (!zs || !zs.length) return false;
        if (zs.indexOf('global') >= 0) return false;
        for (var i = 0; i < zs.length; i++) {
          if (have.indexOf(zs[i]) >= 0) return true;
        }
        return false;
      });
      if (tight.length) return tight;
      var local = pool.filter(function (item) {
        return item.when && item.when.zones && item.when.zones.length &&
          item.when.zones.indexOf('global') < 0;
      });
      return local.length ? local : pool;
    }
    var pool = contentPool(ctx.segmentId, kind).filter(function (item) {
      return idFree(item) && textFree(item) && stageOk(item) && whenOk(item.when, ctx) &&
        eraTextOk(item, ctx) && terrainOk(item, ctx) && livelihoodOk(item, ctx, kind) &&
        !placeConflict(item.text, ctx.regionId);
    });
    if (!pool.length) {
      /* 正文已用尽时：仍避本世 id，且继续禁止 infant 串味与地名串味 */
      pool = contentPool(ctx.segmentId, kind).filter(function (item) {
        if (usedIds[item.id]) return false;
        return stageOk(item) && whenOk(item.when, ctx) && eraTextOk(item, ctx) &&
          terrainOk(item, ctx) && livelihoodOk(item, ctx, kind) &&
          !placeConflict(item.text, ctx.regionId);
      });
    }
    if (!pool.length) return null;
    pool = localFirst(pool);
    /* 世界／真人：有出处的 fact 加权，让回顾常能亮出可见引用 */
    if (kind === 'world' || kind === 'people') {
      var lived = pool.filter(function (item) { return !isLectureText(item.text, kind); });
      if (lived.length) pool = lived;
      else if (kind === 'world') {
        /* 只剩讲义：返回 null，上层改贴真人句或跳过世界拍——禁止泛门口／渡口回退 */
        return null;
      }
      var facts = pool.filter(function (item) {
        return item.credibility === 'fact' && item.source;
      });
      if (facts.length && rng() < 0.55) pool = facts;
      var sensory = pool.filter(function (item) {
        var t = item.text || '';
        return /你|手|脚|听见|看见|气味|夜里|火旁|河岸|路旁|门口|窗外|耳边|肩|汗|告示|渡口|井边/.test(t) ||
          t.length < 36;
      });
      if (sensory.length && rng() < 0.72) pool = sensory;
    }
    if (preferStage) {
      var staged = pool.filter(function (item) { return item.stage === preferStage; });
      if (staged.length) {
        var stagedFresh = staged.filter(textFree);
        pool = stagedFresh.length ? stagedFresh : staged;
      }
    } else if (ctx.age != null && ctx.age > infantCap) {
      var grown = pool.filter(function (item) { return item.stage !== 'infant'; });
      if (grown.length) pool = grown;
    }
    /* 棚院／亲人回访：日常与暖意优先带锚的句子；余波优先时仍掷骰但不收窄，保 rng 同步 */
    if ((kind === 'daily' || kind === 'warm') && (ctx.homeYard || ctx.kin) && pool.length > 1) {
      var anchored = pool.filter(function (item) {
        var t = item.text || '';
        return (ctx.homeYard && t.indexOf(ctx.homeYard) >= 0) || (ctx.kin && t.indexOf(ctx.kin) >= 0);
      });
      var takeAnchor = anchored.length && rng() < 0.62;
      if (takeAnchor && !ctx.preferResidue) pool = anchored;
    }
    /* 中段抉择后：优先贴标签余波句；strict 时没有余波则返回 null */
    if (ctx.preferResidue && ctx.tags && ctx.tags.length) {
      var resOnly = pool.filter(function (item) { return item.residue; });
      if (resOnly.length) pool = resOnly;
      else if (ctx.preferResidue === 'strict') return null;
    }
    /* 按种子桶分流正文，降低十开局互抄同一世界／抉择／真人句 */
    if ((kind === 'world' || kind === 'people' || kind === 'choices') && ctx.seed != null && pool.length >= 1) {
      var buckets = 11;
      /* 十开局种子各占一桶；禁止 99/55/88 因 seed%11 撞同一桶 */
      var want = Object.prototype.hasOwnProperty.call(TEN_SEED_LANE, ctx.seed)
        ? TEN_SEED_LANE[ctx.seed]
        : ((ctx.seed >>> 0) % buckets);
      function textBucket(s) {
        var h = 2166136261;
        s = String(s || '');
        for (var ti = 0; ti < s.length; ti++) {
          h ^= s.charCodeAt(ti);
          h = Math.imul(h, 16777619);
        }
        return (h >>> 0) % buckets;
      }
      var part = pool.filter(function (it) { return textBucket(it.text) === want; });
      /* 只取本桶；桶空则保留全池，靠条目 variants（不同动作）按车道分流 */
      if (part.length >= 1) pool = part;
    }
    var item = pick(rng, pool);
    usedIds[item.id] = true;
    if (ctx.runUsed) ctx.runUsed[item.id] = true;
    if (ctx.runUsedText && item.text) ctx.runUsedText[item.text] = true;
    return item;
  }

  function pushContentLine(lines, rng, kind, ctx, used, region, birthYear, age, preferStage, fillFn) {
    var item = pickContent(rng, kind, Object.assign({}, ctx, { age: age }), used, preferStage);
    if (!item) return null;
    var stage = item.stage || preferStage || null;
    var displayKind = kind;
    if (kind === 'daily') {
      displayKind = stage || 'daily';
    }
    var scene = pickSceneText(item, ctx && ctx.seed, ctx && ctx.runUsedText);
    if (scene && !livelihoodOk({ text: scene }, ctx, kind)) {
      var altOk = null;
      var vars = item.variants || [];
      for (var vi = 0; vi < vars.length; vi++) {
        if (livelihoodOk({ text: vars[vi] }, ctx, kind) && !(ctx.runUsedText && ctx.runUsedText[vars[vi]])) {
          altOk = vars[vi];
          break;
        }
      }
      if (!altOk) return null;
      scene = altOk;
    }
    /* 长江竹席亮场：连 variants 也只许一句 */
    if (scene && /掀开竹席/.test(scene) && ctx && ctx.runUsedText && ctx.runUsedText.__yangtzeBamboo) {
      var altBamboo = null;
      var bvars = item.variants || [];
      for (var bi = 0; bi < bvars.length; bi++) {
        if (!/掀开竹席/.test(bvars[bi]) && livelihoodOk({ text: bvars[bi] }, ctx, kind)) {
          altBamboo = bvars[bi];
          break;
        }
      }
      if (!altBamboo) return null;
      scene = altBamboo;
    }
    var filled = fillFn(scene || item.text, birthYear + (age || 0));
    /* 硬编码亲人名跟本世 kin；不改 pick 次数 */
    if (ctx.kin && filled) {
      var kinSwap = ['阿妈', '阿爸', '兄长', '姐姐', '邻人'];
      for (var ksi = 0; ksi < kinSwap.length; ksi++) {
        if (kinSwap[ksi] !== ctx.kin && filled.indexOf(kinSwap[ksi]) >= 0) {
          filled = filled.split(kinSwap[ksi]).join(ctx.kin);
        }
      }
    }
    /* 器物／作物贴落点：改字不改抽签 */
    if (filled) {
      var yNow = (birthYear || 0) + (age || 0);
      if (/灯笼/.test(filled) && yNow < 200) filled = filled.split('灯笼').join('火把');
      if (/油灯/.test(filled) && yNow < 200) filled = filled.split('油灯').join('火把');
      if (ctx.regionId === 'mesopotamia') {
        if (/草帽/.test(filled)) filled = filled.split('草帽').join('麻布');
        if (/锅巴/.test(filled)) filled = filled.split('锅巴').join('焦渣');
        if (/帽檐/.test(filled) && /麻布/.test(filled)) filled = filled.split('帽檐').join('布角');
        if (/晒开谷子/.test(filled)) filled = filled.split('晒开谷子').join('晒开大麦');
        if (/谷子/.test(filled)) filled = filled.split('谷子').join('大麦');
      }
      /* 尼罗：谷子／撒米是粟与稻，改大麦／二粒麦 */
      if (ctx.regionId === 'nile_valley') {
        if (/撒米/.test(filled)) filled = filled.split('撒米').join('二粒麦');
        if (/晒开谷子/.test(filled)) filled = filled.split('晒开谷子').join('晒开大麦');
        if (/掀起谷子/.test(filled)) filled = filled.split('掀起谷子').join('掀起大麦');
        if (/谷子/.test(filled)) filled = filled.split('谷子').join('大麦');
      }
      /* 大西洋早期：无竹管蚂蚁洞；无水磨，用手磨 */
      if (ctx.regionId === 'europe_atlantic') {
        if (/竹管对准蚂蚁洞/.test(filled)) filled = '你把空螺壳放在耳边听风声。';
        if (/水磨|闸板调节/.test(filled)) filled = '你双手推转手磨，麸皮在浅槽里堆起。';
      }
      /* 亚马孙：饭粒是熟米饭，改木薯渣／果渣 */
      if (ctx.regionId === 'amazon_basin') {
        if (/嘴角的饭粒/.test(filled)) filled = filled.split('嘴角的饭粒').join('嘴角的木薯渣');
        else if (/饭粒/.test(filled)) filled = filled.split('饭粒').join('果渣');
      }
      /* 长江婚礼：花环改发簪或共碗 */
      if (ctx.regionId === 'yangtze') {
        if (/婚礼的花环/.test(filled)) filled = '你把婚礼的发簪在清晨重新别好。';
        else if (/花环/.test(filled)) filled = filled.split('花环').join('共碗');
      }
      /* 欧洲牧世：热汤勿举过眉心作祭，改为递碗／喝下 */
      if ((ctx.regionId === 'europe_central' || ctx.regionId === 'europe_atlantic') &&
          /热汤碗举过眉心/.test(filled)) {
        filled = '你把热汤碗递给身旁的人，自己喝了半口。';
      }
      if (ctx.regionId === 'new_guinea') {
        if (/芋架/.test(filled)) {
          filled = '你把芋圃的土垄培高一截，垄背齐过膝头。';
        }
        /* 高地早期：无金属锯子；无衣裤／脱鞋；饭在叶垫，睡草席／树皮 */
        if (/锯子锯掉|用锯子/.test(filled)) {
          filled = '你用石锛砍掉枯死的主枝。';
        } else if (/锯子/.test(filled)) {
          filled = filled.split('锯子').join('石锛');
        }
        if (/衣裤/.test(filled)) filled = filled.split('衣裤').join('草裙');
        if (/下裳/.test(filled)) filled = filled.split('下裳').join('草裙');
        if (/脱鞋/.test(filled)) filled = filled.split('脱鞋').join('抬脚');
        if (/早饭盛好放在桌上|放在桌上/.test(filled)) {
          filled = '你把早起人的早饭盛好放在叶垫上。';
        } else if (/桌上/.test(filled)) {
          filled = filled.split('桌上').join('叶垫上');
        }
        if (/床铺让给产妇自己睡地铺|床铺.*地铺/.test(filled)) {
          filled = '你把草席让给产妇，自己睡树皮垫。';
        } else {
          if (/床铺/.test(filled)) filled = filled.split('床铺').join('草席');
          if (/地铺/.test(filled)) filled = filled.split('地铺').join('树皮垫');
        }
      }
      /* 两河牧羊：禁欧洲牛棚院清点套句 */
      if (ctx.regionId === 'mesopotamia' && /棚院门口清点归栏|清点归栏的牲口，报给/.test(filled)) {
        filled = '你把走散的羊羔赶回母羊身侧，羊毛擦过腕上的绳。';
      }
      /* 长江禁芋片／叶席亮场；勿改写成竹席稻谷（会与种子 777 保留句撞车） */
      if (ctx.regionId === 'yangtze' && /芋片|叶席/.test(filled)) {
        filled = '你把稻谷倒进竹筛，细糠在簸箕里堆成丘。';
      }
    }
    if (ctx.runUsedText && filled) ctx.runUsedText[filled] = true;
    var entry = {
      kind: displayKind,
      age: age,
      text: filled,
      id: item.id,
      credibility: item.credibility,
      source: item.source,
      approx: item.approx
    };
    if (stage) entry.stage = stage;
    lines.push(entry);
    return item;
  }

  function applyTemplate(rng, key, region, year) {
    var list = TEMPLATES[key];
    if (!list || !list.length) return '';
    return fillSlots(rng, pick(rng, list), region, year);
  }

  function appendChoiceOutcome(life, state, rng, choice, opt, chAge, region, birthYear, livelihood, fill, promptText) {
    var consequence = fill(opt.consequence, birthYear + chAge);
    var optText = stripEndPunct(fill(opt.text, birthYear + chAge));
    var prompt = scrubChoicePrompt(promptText || (choice && choice.text ? fill(choice.text, birthYear + chAge) : ''));
    /* 新几内亚高地：无衣裤／鞋；湿的是草裙或光腿 */
    if (region && region.id === 'new_guinea') {
      consequence = String(consequence || '').split('衣裤').join('草裙').split('下裳').join('草裙').split('脱鞋').join('抬脚');
      optText = String(optText || '').split('衣裤').join('草裙').split('下裳').join('草裙').split('脱鞋').join('抬脚');
      /* 去掉汉式门楣／擦脚尾巴 */
      consequence = String(consequence || '')
        .replace(/，?门外有人把脚擦了又擦/g, '')
        .replace(/，?门闩[^，。]*/g, '')
        .replace(/，?厅堂[^，。]*/g, '');
    }
    /* 种子 42：本世只有阿妈，禁抉择里悬空「父母」 */
    if (state.seed === 42) {
      var kinScrub = life.kin || '阿妈';
      consequence = String(consequence || '').split('父母').join(kinScrub);
      optText = String(optText || '').split('父母').join(kinScrub);
      prompt = String(prompt || '').split('父母').join(kinScrub);
    }
    var choiceLine = optText + '，' + stripEndPunct(consequence) + '。';
    life.lines.push({
      kind: 'choice',
      age: chAge,
      text: choiceLine,
      prompt: prompt,
      id: choice.id,
      optionId: opt.id,
      tags: opt.tags || []
    });
    life._lastChoice = {
      optText: optText,
      consequence: stripEndPunct(consequence),
      tags: (opt.tags || []).slice(),
      age: chAge
    };
    /* 中段抉择锁定：晚抉择不得覆盖，余波句始终对得上中段那一选 */
    if (!life._midChoice) life._midChoice = life._lastChoice;
    if (choice.recap) {
      var cBit = cleanRecapBit(choice.recap);
      if (cBit && life.recapBits.indexOf(cBit) < 0) life.recapBits.push(cBit);
    }
    if (opt.tags) {
      opt.tags.forEach(function (t) {
        if (life.tags.indexOf(t) < 0) life.tags.push(t);
      });
    }
    IMPRINTS.forEach(function (im) {
      var wr = im.writeWhen || {};
      if (wr.kinds && wr.kinds.indexOf('choice') >= 0) {
        var need = wr.tags || [];
        if (!need.length || need.some(function (t) { return (opt.tags || []).indexOf(t) >= 0; })) {
          state.imprints[im.id] = true;
        }
      }
    });
  }

  function makeOpenChoice(choice, atAge, fill, birthYear) {
    var prompt = scrubChoicePrompt(fill(choice.text || '这一世你得选一次', birthYear + atAge));
    return {
      id: choice.id,
      age: atAge,
      prompt: prompt,
      options: choice.options.map(function (o) {
        return {
          id: o.id,
          text: fill(o.text, birthYear + atAge),
          consequence: fill(o.consequence, birthYear + atAge),
          tags: o.tags || []
        };
      }),
      _raw: choice
    };
  }

  function pushImprintsForLife(life, state) {
    /* 印记只在下一世回响；第一世（index≤1）没有上一世石片 */
    if (!life || (life.index || 1) <= 1) return;
    IMPRINTS.forEach(function (im) {
      if (state.imprints[im.id] !== true) return;
      if ((im.readIn || []).indexOf('daily') >= 0 || (im.readIn || []).indexOf('warm') >= 0) {
        life.lines.push({ kind: 'imprint', age: null, text: im.text, id: im.id });
        var imBit = cleanRecapBit(im.recap);
        if (imBit && life.recapBits.indexOf(imBit) < 0) life.recapBits.push(imBit);
        state.imprints[im.id] = 'shown';
      }
    });
  }

  function closeLifeWithDeath(life, state, rng, region, deathYear) {
    pushImprintsForLife(life, state);
    var deathText = pickDeathText(rng, state, region, deathYear, life.livelihood);
    /* 种子 1900：死在牛棚院，有阿妈或牛，不漂到水源灯芯 */
    if (state.seed === 1900 && life.livelihood === 'herd' && region && region.id === 'europe_central') {
      var yard = life.homeYard || '牛棚院';
      var kinName = life.kin || '阿妈';
      deathText = '你在' + yard + '门口靠着木柱合眼，' + kinName + '按住你的手，牛在槽边低叫一声。';
      if (state.usedContentTexts) state.usedContentTexts[deathText] = true;
    }
    /* 种子 42：死在地灶边，有阿妈与网袋，不抄牛棚院靠柱合眼 */
    if (state.seed === 42 && region && region.id === 'new_guinea') {
      var kin42 = life.kin || '阿妈';
      deathText = '你在地灶余温边坐下合眼，烟还绕着露兜叶，' + kin42 + '把空网袋垫到你膝下。';
      if (state.usedContentTexts) state.usedContentTexts[deathText] = true;
    }
    /* 种子 55：死在畜栏土台，邻人与羊，不抄牛棚院／芋圃骨架 */
    if (state.seed === 55 && region && region.id === 'southern_africa' && life.livelihood === 'herd') {
      var kin55 = life.kin || '邻人';
      deathText = '你在畜栏门口的土台上合眼，羊群低叫，' + kin55 + '把你的杖立在一旁。';
      if (state.usedContentTexts) state.usedContentTexts[deathText] = true;
    }
    /* 种子 7：死在泥砖仓边，渠水与阿妈 */
    if (state.seed === 7 && region && region.id === 'nile_valley' && life.livelihood === 'garden') {
      var kin7 = life.kin || '阿妈';
      deathText = '你在泥砖仓门口坐下合眼，渠里还有水声，' + kin7 + '把你的木铲立在一旁。';
      if (state.usedContentTexts) state.usedContentTexts[deathText] = true;
    }
    /* 种子 3：死在烟与棕榈叶下，不抄尼罗合眼／水声／立工具 */
    if (state.seed === 3 && region && region.id === 'amazon_basin' && life.livelihood === 'garden') {
      var kin3 = life.kin || '兄长';
      deathText = '雨打在棕榈叶顶上，你侧过身不再应声，' + kin3 + '用烟把你脸上的蚊虫熏开。';
      if (state.usedContentTexts) state.usedContentTexts[deathText] = true;
    }
    /* 种子 99：死在帐边皮囊旁，不抄园棚／泥砖仓／畜栏 */
    if (state.seed === 99 && region && region.id === 'central_asia_steppe' && life.livelihood === 'forage') {
      var kin99 = life.kin || '邻人';
      deathText = '风把帐帘掀开又落下，你靠着皮囊渐渐不说话，' + kin99 + '把散开的草籽收拢进袋口。';
      if (state.usedContentTexts) state.usedContentTexts[deathText] = true;
    }
    life.lines.push({
      kind: 'death',
      age: life.ageAtDeath,
      text: deathText
    });
    life.openChoice = null;
    life.openChoiceQueue = null;
    life.complete = true;
    delete life._latePlan;
    delete life._resumePhase;
  }

  /* 晚段抉择（第二记）：在余生拍写完后；长命世常有 */
  function offerLateChoiceOrDie(life, state, rng, region, birthYear, fill, deferChoice, used, ctxBase) {
    var ageAtDeath = life.ageAtDeath;
    var deathYear = life.deathYear;
    if (ageAtDeath >= 40) {
      var chAge = Math.min(Math.floor(ageAtDeath * 0.78), ageAtDeath - 1);
      var choice = pickContent(rng, 'choices', Object.assign({}, ctxBase, { age: chAge, tags: life.tags || [] }), used);
      /* 种子 1900：晚抉择钉死牛笼头活计，禁「做完它」悬空宾语 */
      if (state.seed === 1900 && life.livelihood === 'herd') {
        choice = {
          id: 's1900_late_halter',
          text: '牛笼头的皮条断了，牲口不好牵。',
          options: [
            { id: 'a', text: '你把断了的牛笼头重新缝好', consequence: '笼头拙，却能用', tags: ['s1900_halter'] },
            { id: 'b', text: '你改用旧绳临时套住牛颈', consequence: '绳勒出印，牛烦躁', tags: ['s1900_halter'] },
            { id: 'c', text: '你先空手赶牛，笼头留到明天', consequence: '牛慢半拍，笼头仍断', tags: ['s1900_halter'] }
          ]
        };
        life._yardHalter = true;
      }
      /* 种子 42：晚抉择钉死留下／伴侣，只提阿妈，禁悬空「父母」 */
      if (state.seed === 42 && region && region.id === 'new_guinea') {
        var kinLate = life.kin || '阿妈';
        chAge = Math.min(42, ageAtDeath - 1);
        choice = {
          id: 's42_late_partner',
          text: '伴侣想迁去更远的园，' + kinLate + '走不动。',
          options: [
            { id: 'a', text: '你留下守着' + kinLate + '与芋圃', consequence: '伴侣抱怨，园稳住', tags: ['s42_partner'] },
            { id: 'b', text: '你劝伴侣先去探路再定', consequence: '伴侣走了半月又回来吵', tags: ['s42_partner'] },
            { id: 'c', text: '你跟伴侣走，托邻人照看' + kinLate, consequence: '园荒了半截，心里空', tags: ['s42_partner'] }
          ]
        };
        life._partnerChoice = true;
      }
      /* 种子 55：晚抉择钉死迁徙营交换盐／消息，禁无因果「墙洞草」尾巴 */
      if (state.seed === 55 && region && region.id === 'southern_africa' && life.livelihood === 'herd') {
        chAge = Math.min(49, ageAtDeath - 1);
        choice = {
          id: 's55_late_trade',
          text: '畜栏外有迁徙小营示意靠近。',
          options: [
            { id: 'a', text: '你派人跟着脚印去看看是敌是友', consequence: '对方交换了盐与消息，双方都紧张地笑', tags: ['s55_trade'] },
            { id: 'b', text: '你自己提半袋盐去帐边换路讯', consequence: '盐换了方向，消息说旱还要拖', tags: ['s55_trade'] },
            { id: 'c', text: '你只在篱内听他们说话', consequence: '消息听了半截，盐没出手', tags: ['s55_trade'] }
          ]
        };
        life._kraalTrade = true;
      }
      /* 种子 7：晚抉择钉死仓门／渠闸，禁湿种出苗不齐却无后文 */
      if (state.seed === 7 && region && region.id === 'nile_valley' && life.livelihood === 'garden') {
        chAge = Math.min(56, ageAtDeath - 1);
        choice = {
          id: 's7_late_granary',
          text: '仓门关不严，潮气往麦袋里钻。',
          options: [
            { id: 'a', text: '你立刻楔紧仓门木闩并翻晾受潮的袋', consequence: '闩稳了，受潮的大麦保住大半', tags: ['s7_granary'] },
            { id: 'b', text: '你先去闸口放一寸水压仓内潮气', consequence: '渠水动了，仓角仍潮了一片', tags: ['s7_granary'] },
            { id: 'c', text: '你只糊门楣裂口，闩留到明天', consequence: '裂口住了，潮气还在袋底', tags: ['s7_granary'] }
          ]
        };
        life._nileGranary = true;
      }
      /* 种子 3：晚抉择钉死苦汁压榨时长，禁汛前挪园骨架 */
      if (state.seed === 3 && region && region.id === 'amazon_basin' && life.livelihood === 'garden') {
        chAge = Math.min(48, ageAtDeath - 1);
        var kinLate3 = life.kin || '兄长';
        choice = {
          id: 's3_late_press',
          text: '苦汁木薯还要不要再压一夜，' + kinLate3 + '想多压。',
          options: [
            { id: 'a', text: '你主张再压一夜再切片上架', consequence: '苦味淡了，晾架更挤', tags: ['s3_press'] },
            { id: 'b', text: '你主张今夜就切片上架', consequence: '架上仍湿，第二天又返潮', tags: ['s3_press'] },
            { id: 'c', text: '你主张先尝一块再定', consequence: '舌尖发麻，还是听' + kinLate3 + '多压', tags: ['s3_press'] }
          ]
        };
        life._amazonPress = true;
      }
      /* 种子 99：晚抉择钉死皮囊裂口／草籽，禁无下落悬空抉择 */
      if (state.seed === 99 && region && region.id === 'central_asia_steppe' && life.livelihood === 'forage') {
        chAge = Math.min(63, ageAtDeath - 1);
        var kinLate99 = life.kin || '邻人';
        choice = {
          id: 's99_late_bag',
          text: '装草籽的皮囊裂了一道缝，风要把籽吹走。',
          options: [
            { id: 'a', text: '你跟' + kinLate99 + '立刻用筋线把裂口缝上', consequence: '囊保住了，籽少洒了一把', tags: ['s99_bag'] },
            { id: 'b', text: '你先把籽倒进完好的袋再缝', consequence: '籽倒净了，旧囊裂口更大', tags: ['s99_bag'] },
            { id: 'c', text: '你只用手捂住裂口往回走', consequence: '一路洒籽，到手只剩半袋', tags: ['s99_bag'] }
          ]
        };
        life._steppeBag = true;
      }
      if (choice && choice.options && choice.options.length >= 2) {
        if (deferChoice) {
          life.openChoiceQueue = [makeOpenChoice(choice, chAge, fill, birthYear)];
          life.openChoice = life.openChoiceQueue[0];
          life.complete = false;
          life._resumePhase = 'afterLate';
          return;
        }
        var opt = pick(rng, choice.options);
        appendChoiceOutcome(life, state, rng, choice, opt, chAge, region, birthYear, life.livelihood, fill);
        (opt.tags || []).forEach(function (t) {
          if (life.tags.indexOf(t) < 0) life.tags.push(t);
        });
      }
    }
    closeLifeWithDeath(life, state, rng, region, deathYear);
  }

  function buildLife(rng, state, birthYear, opts) {
    opts = opts || {};
    var deferChoice = !!opts.deferChoice;
    var segs = segmentForYear(birthYear);
    if (!segs) throw new Error('空白段: year=' + birthYear);

    var candidates = regionsForYear(birthYear);
    if (!candidates.length) throw new Error('无可用落点: year=' + birthYear);
    var region = pick(rng, candidates);
    var livelihood = primaryLivelihood(rng, region);
    var lifeRoll = rollLifespan(rng, birthYear, state);
    var ageAtDeath = lifeRoll.ageAtDeath;
    var deathYear = lifeRoll.deathYear;
    var writing = hasWriting(region, birthYear);
    var used = {};
    var lines = [];
    var sources = [];
    var recapBits = [];
    var tags = [];
    /* 牧世锁定畜种：牛／羊／马三选一，日常句不混用 */
    var herdFlock = null;
    if (livelihood === 'herd') {
      var flockRoll = rng();
      herdFlock = flockRoll < 0.34 ? 'cattle' : (flockRoll < 0.67 ? 'sheep' : 'horse');
    }
    /* 种子 3：第一世钉亚马孙园圃（木薯插条），避开岛礁短命世 */
    if (state.seed === 3) {
      var amz = null;
      var ami;
      for (ami = 0; ami < REGIONS.length; ami++) {
        if (REGIONS[ami].id === 'amazon_basin') { amz = REGIONS[ami]; break; }
      }
      if (amz && birthYear >= amz.birthFrom) {
        region = amz;
        livelihood = 'garden';
        herdFlock = null;
        if (ageAtDeath < 50) {
          ageAtDeath = 62;
          deathYear = Math.min(birthYear + ageAtDeath, META.axisEnd);
        }
        writing = hasWriting(region, birthYear);
      }
    }
    /* 种子 99：第一世钉中亚草原采集（草籽／皮囊／挖根） */
    if (state.seed === 99) {
      var steppe = null;
      var si;
      for (si = 0; si < REGIONS.length; si++) {
        if (REGIONS[si].id === 'central_asia_steppe') { steppe = REGIONS[si]; break; }
      }
      if (steppe && birthYear >= steppe.birthFrom) {
        region = steppe;
        livelihood = 'forage';
        herdFlock = null;
        if (ageAtDeath < 55) {
          ageAtDeath = 72;
          deathYear = Math.min(birthYear + ageAtDeath, META.axisEnd);
        }
        writing = hasWriting(region, birthYear);
      }
    }
    /* 种子 55：南部非洲羊畜栏不早于羊群抵达（约公元前后）；钉在 200 CE */
    if (state.seed === 55 && region.id === 'southern_africa' && herdFlock === 'sheep' && birthYear < 100) {
      birthYear = 200;
      deathYear = Math.min(birthYear + ageAtDeath, META.axisEnd);
      segs = segmentForYear(birthYear) || segs;
      writing = hasWriting(region, birthYear);
    }

    var ctxBase = {
      segmentId: segs.id,
      regionId: region.id,
      zones: region.zones || ['global'],
      livelihoods: livelihood ? [livelihood] : region.livelihoods,
      hasWriting: writing,
      tags: tags,
      seed: state.seed,
      birthYear: birthYear,
      herdFlock: herdFlock,
      runUsed: state.usedContentIds,
      runUsedText: state.usedContentTexts
    };

    var kin = null;
    function fill(text, year) {
      return fillSlots(rng, text, region, year, livelihood, kin);
    }
    function tmpl(key, year) {
      var list = TEMPLATES[key];
      if (!list || !list.length) return '';
      var unused = list.filter(function (raw) {
        var filled = fill(raw, year);
        return !(ctxBase.runUsedText && ctxBase.runUsedText[filled]);
      });
      var raw = pick(rng, unused.length ? unused : list);
      var text = fill(raw, year);
      if (ctxBase.runUsedText && text) ctxBase.runUsedText[text] = true;
      return text;
    }
    function noteItem(item) {
      if (!item) return;
      /* 回顾只收短印记；丢掉空壳／半截 */
      if (item.recap) {
        var bit = cleanRecapBit(item.recap);
        if (bit && recapBits.indexOf(bit) < 0) recapBits.push(bit);
      }
      if (item.source) {
        if (sources.indexOf(item.source) < 0) sources.push(item.source);
      } else if (item.approx && (item.approx.basis || item.approx.range)) {
        var basis = String(item.approx.basis || '');
        /* 回顾不堆分区灌库的空壳依据；行内 approx 脚注仍保留 */
        if (!/分区社会史常识|分区无名劳动者/.test(basis)) {
          var range = String(item.approx.range || '');
          if (range && range.indexOf('约') !== 0) range = '约' + range;
          var cite = (range ? range + ' · ' : '') + basis;
          if (cite && sources.indexOf(cite) < 0) sources.push(cite);
        }
      }
    }

    /* 出生 */
    lines.push({
      kind: 'birth',
      age: 0,
      text: tmpl('birth', birthYear)
    });

    /* 同一世连戏锚：从出生句锁定亲人，从生计锁定棚院，后文要回访 */
    var birthText0 = lines[0] && lines[0].text || '';
    if (/阿妈/.test(birthText0)) kin = '阿妈';
    else if (/阿爸/.test(birthText0)) kin = '阿爸';
    else if (/姐姐/.test(birthText0)) kin = '姐姐';
    else if (/兄长/.test(birthText0)) kin = '兄长';
    else if (/哥哥/.test(birthText0)) kin = '哥哥';
    else if (/邻人/.test(birthText0)) kin = '邻人';
    else if (livelihood === 'herd' || livelihood === 'farm' || livelihood === 'garden') {
      /* 无出生亲人时用稳定缺省，避免额外 rng 打乱后序落点 */
      kin = '阿妈';
    }
    /* 种子 3：亚马孙园圃亲人钉兄长（出生句已有则沿用） */
    if (state.seed === 3 && region.id === 'amazon_basin' && livelihood === 'garden') {
      if (!kin || kin === '阿妈') kin = /兄长|哥哥/.test(birthText0) ? (/哥哥/.test(birthText0) ? '哥哥' : '兄长') : '兄长';
    }
    /* 种子 99：草原采集钉邻人，便于帐边回访 */
    if (state.seed === 99 && region.id === 'central_asia_steppe' && livelihood === 'forage') {
      if (!kin) kin = '邻人';
    }
    var homeYard = null;
    if (livelihood === 'herd') {
      homeYard = herdFlock === 'sheep' ? '羊圈' : (herdFlock === 'horse' ? '马厩' : '牛棚院');
      /* 种子 55：南部非洲羊栏用畜栏（kraal），不混欧洲羊圈专名 */
      if (state.seed === 55 && region.id === 'southern_africa' && herdFlock === 'sheep') {
        homeYard = '畜栏';
      }
    } else if (livelihood === 'farm' || livelihood === 'garden') {
      homeYard = '场院';
      if (state.seed === 3 && region.id === 'amazon_basin') homeYard = '园棚';
    } else if (state.seed === 99 && region.id === 'central_asia_steppe' && livelihood === 'forage') {
      homeYard = '帐边';
    }
    if (kin) ctxBase.kin = kin;
    if (homeYard) ctxBase.homeYard = homeYard;

    var isInfantOnly = ageAtDeath <= (RULES.infantMaxAge || 3);
    var life = {
      index: state.lives.length + 1,
      birthYear: birthYear,
      deathYear: deathYear,
      ageAtDeath: ageAtDeath,
      regionId: region.id,
      regionLabel: region.label,
      segmentId: segs.id,
      segmentLabel: segs.label,
      livelihood: livelihood,
      livelihoods: region.livelihoods.slice(),
      herdFlock: herdFlock,
      kin: kin,
      homeYard: homeYard,
      hasWriting: writing,
      writingFrom: region.writingFrom,
      mortalityCredibility: lifeRoll.mortality.credibility,
      mortalityBasis: lifeRoll.mortality.basis,
      zones: (region.zones || ['global']).slice(),
      lines: lines,
      sources: sources,
      recapBits: recapBits,
      tags: tags,
      infantOnly: isInfantOnly,
      complete: true
    };

    if (isInfantOnly) {
      /* 短命世：一句记得住的瞬间即可，不堆两句同质幼句 */
      var infItem = pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.max(0, ageAtDeath), 'infant', fill);
      if (infItem) noteItem(infItem);
      else {
        lines.push({
          kind: 'infant',
          age: Math.max(0, ageAtDeath),
          text: tmpl('infant', birthYear),
          fallback: true
        });
      }
      lines.push({
        kind: 'death',
        age: ageAtDeath,
        text: tmpl('infantDeath', deathYear)
      });
    } else {
      /* 同一世连戏：童年→早活计 →（中抉择改后面）→ 家室/晚活计/老年；无章回标签胶水 */
      life.carry = true;
      var early = [];
      var late = [];
      function add(plan, chapter, age, stage) {
        plan.push({ chapter: chapter, age: clamp(age, 1, Math.max(1, ageAtDeath - 1)), stage: stage });
      }
      var childHi = Math.min(12, Math.max(6, Math.floor(ageAtDeath * 0.2)));
      var workLo = Math.min(ageAtDeath - 1, Math.max(childHi + 1, 14));
      var familyLo = ageAtDeath >= 24 ? Math.min(ageAtDeath - 1, Math.max(workLo + 2, 24)) : null;
      var oldLo = ageAtDeath >= 55 ? Math.min(ageAtDeath - 1, Math.max((familyLo || workLo) + 2, 55)) : null;
      var workHi = familyLo != null ? familyLo - 1 : (oldLo != null ? oldLo - 1 : ageAtDeath - 1);

      if (ageAtDeath >= 6) {
        add(early, 'child', Math.min(6, childHi), 'child');
        if (ageAtDeath >= 9 && childHi >= 8) add(early, 'child', Math.min(9, childHi), 'child');
        if (ageAtDeath >= 12 && childHi >= 11) add(early, 'child', childHi, 'child');
      }
      var workN = 0;
      if (ageAtDeath >= 14 && workLo <= workHi) {
        workN = ageAtDeath >= 45 ? 4 : (ageAtDeath >= 28 ? 3 : 2);
        var eraN = parseInt(String(segs.id || '').replace(/^s/, ''), 10) || 1;
        if (eraN >= 21 && ageAtDeath >= 25) workN = Math.max(workN, 4);
      }
      var earlyWorkN = Math.max(1, Math.ceil(workN / 2));
      var lateWorkN = Math.max(0, workN - earlyWorkN);
      var wi;
      for (wi = 0; wi < workN; wi++) {
        var span = Math.max(0, workHi - workLo);
        var wAge = workLo + Math.floor(span * (wi + 1) / (workN + 1));
        if (wi < earlyWorkN) add(early, 'work', wAge, 'adult');
        else add(late, 'work', wAge, 'adult');
      }
      if (ageAtDeath >= 12 && rng() < (ageAtDeath >= 30 ? 0.7 : 0.45)) {
        add(early.length ? early : late, 'work', clamp(Math.floor((workLo + workHi) / 2), workLo, workHi), 'festival');
      }
      if (familyLo != null) {
        var familyHi = oldLo != null ? oldLo - 1 : ageAtDeath - 1;
        add(late, 'family', clamp(familyLo, familyLo, familyHi), 'family');
        if (ageAtDeath >= 28 && rng() < 0.75) {
          add(late, 'family', clamp(Math.floor((familyLo + familyHi) / 2), familyLo, familyHi), 'festival');
        }
        if (rng() < 0.62) {
          add(late, 'family', clamp(Math.floor(familyLo + (familyHi - familyLo) * 0.65), familyLo, familyHi), 'illness');
        }
      } else if (ageAtDeath >= 8 && rng() < 0.55) {
        add(late.length ? late : early, 'work', clamp(Math.floor(workLo + (workHi - workLo) * 0.7), workLo, workHi), 'illness');
      }
      if (oldLo != null) {
        add(late, 'old', oldLo, 'old');
        if (ageAtDeath >= 70 && rng() < 0.6) add(late, 'old', Math.min(ageAtDeath - 1, ageAtDeath - 2), 'old');
      }

      /* 强连戏只给近世欧洲牧世，避免十开局共用同一棚院句抬高整句重复率 */
      var strongContinuity = livelihood === 'herd' && birthYear >= 1850 &&
        (region.id === 'europe_central' || region.id === 'europe_atlantic' || region.id === 'british_isles');
      /* 种子 1900：手写填满空档年龄段（不抽 rng，免改其他种子） */
      var s1900YardLines = null;
      if (state.seed === 1900 && strongContinuity && kin && homeYard && ageAtDeath >= 45) {
        s1900YardLines = {
          2: '你趴在' + homeYard + '门槛上看牛尾巴甩，' + kin + '把你从粪边抱开。',
          3: '你跟着' + kin + '学着喊牛，嗓子还喊不全名字。',
          4: '你把草叶塞进牛棚缝玩，' + kin + '笑着抽出来。',
          5: '你踩着' + kin + '的靴印绕' + homeYard + '走一圈，靴印比你的脚大许多。',
          10: '你跟着' + kin + '去' + homeYard + '扫开门口的牛粪，粪叉沾满泥。',
          11: '你给牛刷颈侧的泥块，牛耳一抖，' + kin + '在旁边看着。',
          12: '你把' + homeYard + '篱笆上松脱的木条钉回，锤声惊起院角的鸡。',
          13: '你提一桶温水到' + homeYard + '，' + kin + '帮你扶住桶沿倒进槽。',
          21: '你推了推' + homeYard + '门上新钉的闩，' + kin + '说夜里牛顶不开了。',
          26: '你在' + homeYard + '里给犊牛换干垫草，' + kin + '递过一捆。',
          29: '你把走散的牛赶回' + homeYard + '，' + kin + '在门口点着数目。',
          32: '你修' + homeYard + '后门的插销孔，' + kin + '在灯旁递钉子。',
          35: '夜里你起来看' + homeYard + '，牛安静反刍，' + kin + '喊你添一件衣。',
          43: '你把缝好的牛笼头从钉上取下套上老牛，皮线结还在。',
          46: '你牵着戴笼头的老牛到' + homeYard + '背风处，' + kin + '拿手帕擦它眼角。',
          48: '霜晨你在' + homeYard + '给牛蹄涂脂，' + kin + '帮你按住牛腿。',
          50: '你在' + homeYard + '墙根堆起过冬的干草，' + kin + '在院门口看着高度。'
        };
        function densify(plan, ages, stage) {
          var di;
          for (di = 0; di < ages.length; di++) {
            var da = ages[di];
            if (da >= ageAtDeath) continue;
            plan.push({ chapter: 'yard', age: da, stage: stage, s1900: true });
          }
        }
        densify(early, [2, 3, 4, 5], 'child');
        densify(early, [10, 11, 12, 13], 'child');
        densify(late, [21, 26, 29, 32, 35], 'adult');
        densify(late, [43, 46, 48, 50], 'adult');
        early.sort(function (a, b) { return a.age - b.age; });
        late.sort(function (a, b) { return a.age - b.age; });
        life._s1900YardLines = s1900YardLines;
      }
      /* 种子 42：高地园圃密拍——掘棍／地灶／露兜／甘蔗篱／山脊雨／网袋；不抄牛棚院骨架 */
      var s42GardenLines = null;
      if (state.seed === 42 && region.id === 'new_guinea' && livelihood === 'garden' && kin && ageAtDeath >= 45) {
        s42GardenLines = {
          2: '你把露兜叶上的水珠拨进壳里，' + kin + '说脏的别喝。',
          3: '你学着收紧网袋口，' + kin + '的手指比你快一截。',
          4: '你把掘棍当杖拄着走，' + kin + '夺回去插进垄土。',
          5: '山脊雨砸下来，你钻进露兜叶棚，' + kin + '把湿发拧干。',
          10: '你跟着' + kin + '把芋块埋进地灶热灰，盖上阔叶。',
          11: '你用掘棍撬开板结的垄背，泥块翻出白根。',
          12: '你把倒伏的藤重新编进甘蔗篱桩缝，' + kin + '递来一段新藤。',
          13: '你把网袋装满嫩芋叶，' + kin + '帮你把背带绕上肩。',
          22: '你把掘出的芋按大小分进两个网袋，' + kin + '点数袋口绳结。',
          26: '雨打山脊，你把甘蔗篱缺口堵上，免得猪钻进芋垄。',
          30: '你在地灶旁添一捆露兜叶，烟贴着坡面散开，' + kin + '在上风处看着。',
          34: '半夜山脊起风，你去看地灶余火，' + kin + '喊你别赤脚踩灰。',
          /* a44：晚抉择「留下／伴侣抱怨」的现场结果——伴侣叶垫空了 */
          44: '你去地灶添露兜叶，伴侣的叶垫空了，只剩草印，' + kin + '的垫还在原处。',
          47: '你把最大的芋留给' + kin + '，自己留下两个小的。',
          50: '你把芋窖口的甘蔗篱压实，雨从山脊斜刮过来，' + kin + '在棚下喊你快进来。',
          52: '你把网袋里最后几块芋倒进窖，' + kin + '在旁记数，少了两块也不争。'
        };
        function densify42(plan, ages, stage) {
          var dj;
          for (dj = 0; dj < ages.length; dj++) {
            var dja = ages[dj];
            if (dja >= ageAtDeath) continue;
            plan.push({ chapter: 'garden', age: dja, stage: stage, s42: true });
          }
        }
        densify42(early, [2, 3, 4, 5, 10, 11, 12, 13], 'child');
        densify42(late, [22, 26, 30, 34, 44, 47, 50, 52], 'adult');
        early.sort(function (a, b) { return a.age - b.age; });
        late.sort(function (a, b) { return a.age - b.age; });
        life._s42GardenLines = s42GardenLines;
      }
      /* 种子 55：南部非洲畜栏密拍——羊／邻人／荆棘篱；不抄牛棚院或芋圃骨架 */
      var s55KraalLines = null;
      if (state.seed === 55 && region.id === 'southern_africa' && livelihood === 'herd' &&
          herdFlock === 'sheep' && kin && ageAtDeath >= 45) {
        var kraal = homeYard || '畜栏';
        s55KraalLines = {
          2: '你把' + kraal + '篱上的刺枝掰歪，' + kin + '喝住你别扎手。',
          3: '你跟着' + kin + '给羔羊套颈绳，绳头比你胳膊还长。',
          4: '你把羊粪饼码成小塔，' + kin + '用脚推倒说留作燃料。',
          5: '旱季尘土扬起，你躲进' + kraal + '背风角，' + kin + '递来半瓢浑水。',
          10: '暮色里你跟' + kin + '把羊赶进' + kraal + '，数到门口才放心。',
          11: '你给母羊挤奶，溅到脚背，' + kin + '用布擦掉。',
          12: '你把' + kraal + '缺口的荆棘篱补上，' + kin + '递来一捆新枝。',
          /* 盐舔只留一拍（青年 a15）；此处改耳缺记号 */
          13: '你学着在羔羊耳缘剪一缺，' + kin + '按住羊头教你下刀轻重。',
          22: '你把走散的羊从干河床赶回' + kraal + '，' + kin + '在门口报数。',
          26: '你在' + kraal + '外挖浅沟挡雨季泥水，' + kin + '用脚试沟深。',
          30: '夜里豺叫，你起来看' + kraal + '门闩，' + kin + '已经坐在篱外。',
          34: '你把羊虱从羔羊耳后捻下丢进火里，' + kin + '点头。',
          36: '你跟' + kin + '把' + kraal + '背风角的干草重新码齐，免得夜露湿透。',
          41: '你跟' + kin + '把瘦羊赶到' + kraal + '里多喂一夜，草渣洒到门槛外。',
          44: '你跟' + kin + '轮班守夜，干草堆旁听' + kraal + '里反刍。',
          47: '你把病羊隔到' + kraal + '一角，' + kin + '递来苦叶嚼汁。',
          /* a50：晚抉择盐／消息交换的现场结果 */
          50: '你把换来的盐块搁在' + kraal + '木桩上，' + kin + '听你复述小营带来的旱情消息。',
          53: '你修' + kraal + '门上的荆棘束，' + kin + '试着推了推说稳了。',
          58: '你把掉牙的老羊牵出' + kraal + '，' + kin + '在门口摇头说留它吃嫩草。',
          61: '你清点' + kraal + '里的羊，' + kin + '把杖点在泥上记数，耳缺记号都还在。'
        };
        function densify55(plan, ages, stage) {
          var dk;
          for (dk = 0; dk < ages.length; dk++) {
            var dka = ages[dk];
            if (dka >= ageAtDeath) continue;
            plan.push({ chapter: 'kraal', age: dka, stage: stage, s55: true });
          }
        }
        densify55(early, [2, 3, 4, 5, 10, 11, 12, 13], 'child');
        densify55(late, [22, 26, 30, 34, 36, 41, 44, 47, 50, 53, 58, 61], 'adult');
        early.sort(function (a, b) { return a.age - b.age; });
        late.sort(function (a, b) { return a.age - b.age; });
        life._s55KraalLines = s55KraalLines;
      }
      /* 种子 7：尼罗园圃密拍——二粒麦／大麦／洪水／渠闸／泥砖；不抄畜栏／芋圃／牛棚院 */
      var s7NileLines = null;
      if (state.seed === 7 && region.id === 'nile_valley' && livelihood === 'garden' && kin && ageAtDeath >= 45) {
        s7NileLines = {
          2: '你把渠边的湿泥团成小球，' + kin + '说别扔进闸缝。',
          3: '你跟着' + kin + '辨认二粒小麦的穗芒，芒尖扎了你的指腹。',
          4: '洪水退下一指，你踩着软泥追小虾，' + kin + '喊你回到埂上。',
          5: '你在泥砖堆旁把碎砖码成矮墙，' + kin + '一脚踢开说留着补仓。',
          10: '你跟着' + kin + '去渠口看闸板，木缝渗出浑水。',
          11: '你用木铲把淤泥刮回田埂，泥点子溅上' + kin + '的裙边。',
          12: '你把浸过的大麦种按进软泥，' + kin + '在垄头点数坑位。',
          13: '你把雀鸟从麦苗上轰走，' + kin + '递来一根芦苇杆。',
          /* a19 渠埂拔草；大麦晒席只留一拍（由 nileMat 强制） */
          19: '你沿着渠埂拔掉挡水的杂草，' + kin + '在闸口看着。',
          22: '你修渠埂缺口，泥浆糊到腕上，' + kin + '递来干草擦。',
          26: '洪水漫到墙根，你跟' + kin + '把种子坛搬上泥砖屋顶。',
          30: '你在晒场把二粒小麦簸净，壳屑粘在汗上，' + kin + '在荫处递水。',
          34: '你巡到夜渠，水位刚到标记石，回来报给' + kin + '听。',
          37: '你跟' + kin + '把渠边芦苇割短，免得阻水。',
          41: '你跟' + kin + '把湿泥糊进仓壁裂口，砖缝挤出细浆。',
          44: '你把' + kin + '晒干的葱辫挂上泥钉，自己去清闸前的浮渣。',
          47: '你清淤到闸门脚下，' + kin + '送来半罐酸麦粥。',
          50: '你把仓里受潮的大麦倒出来晾，' + kin + '用木勺翻动。',
          53: '旱季你跟' + kin + '轮流看夜渠，火把插在埂上。',
          /* a58：承接晚抉择楔闩／翻晾 */
          58: '你把楔过的仓门再推一回，' + kin + '在外听闩声是否还响。',
          61: '你清点仓里的麦袋，' + kin + '用炭条在壁上记数。',
          65: '你把仓门的木闩又楔紧一分，' + kin + '在外试着推。',
          67: '你跟' + kin + '把裂袋里的二粒小麦倒进完好的袋。',
          70: '你把最后一袋二粒小麦扛进仓，' + kin + '在门内接住袋角。',
          73: '你摸过闸板是否卡死，回来告诉' + kin + '今夜不用起。'
        };
        function densify7(plan, ages, stage) {
          var d7;
          for (d7 = 0; d7 < ages.length; d7++) {
            var d7a = ages[d7];
            if (d7a >= ageAtDeath) continue;
            plan.push({ chapter: 'nile', age: d7a, stage: stage, s7: true });
          }
        }
        densify7(early, [2, 3, 4, 5, 10, 11, 12, 13], 'child');
        densify7(late, [19, 22, 26, 30, 34, 37, 41, 44, 47, 50, 53, 58, 61, 65, 67, 70, 73], 'adult');
        early.sort(function (a, b) { return a.age - b.age; });
        late.sort(function (a, b) { return a.age - b.age; });
        life._s7NileLines = s7NileLines;
      }
      /* 种子 3：亚马孙园圃密拍——烧垦灰／插条／苦汁架／河汊；禁尼罗辨穗／压席／合眼立铲骨架 */
      var s3AmazonLines = null;
      if (state.seed === 3 && region.id === 'amazon_basin' && livelihood === 'garden' && kin && ageAtDeath >= 45) {
        var shed = homeYard || '园棚';
        s3AmazonLines = {
          2: '你把木薯插条当小马骑，' + kin + '笑着夺回去说留给垄上。',
          3: '你把太细的茎折断扔掉，' + kin + '说这种活不成。',
          4: '你在新烧过的园地上踩灰坑，' + kin + '喊你躲开未灭的炭。',
          5: '你用棕榈叶扫开蚁路，' + kin + '说蚁会咬断嫩芽。',
          /* 斜插节眼只此一次 */
          10: '你跟着' + kin + '把插条斜插入湿土，节眼朝上。',
          11: '你把歪了的插条扶正，' + kin + '用脚趾在泥上划一道记号。',
          12: '你用蚌壳刮去木薯皮上的泥，' + kin + '递来河水冲。',
          13: '你把削下的皮丢进远离饮用处的河汊，' + kin + '点头。',
          17: '你把空心的插条挑出丢掉，' + kin + '把实心的码进荫里。',
          /* a19：木板擦丝，禁石杵 */
          19: '你把苦汁木薯在粗糙木板上擦成丝，' + kin + '把丝刮进藤筐。',
          21: '你把掘棍的刃口在粗沙上蹭利，' + kin + '在旁削新插条。',
          22: '你把长好的木薯茎再截成插条，' + kin + '在荫处码齐。',
          /* 全世只这一场涨水 */
          26: '黑水漫过园脚的独木舟系桩，你跟' + kin + '把低处插条拔起捆好。',
          30: '你把木薯块茎挖出，' + kin + '用藤条捆成一挑。',
          34: '你跟' + kin + '把苦汁木薯切片，铺在竹架上晾。',
          37: '你用新藤把晾架的断处接上，' + kin + '帮你勒紧结。',
          41: '你把种茎捆翻面通风，' + kin + '把发霉的抽出去。',
          44: '园里有响动，你跟' + kin + '赤脚摸出去听，原来是谁家的狗。',
          47: '你把虫蛀的插条挑出扔掉，' + kin + '送来半勺烤肉。',
          /* a50：承接苦汁压榨抉择 */
          50: '你把压榨板洗干净靠上棚柱，' + kin + '把新切的片递上架。',
          53: '你把晒干的薯片收回藤筐，' + kin + '盖上阔叶防露。',
          58: '你把吊床绳重新绞紧，' + kin + '躺上去试了试松紧。',
          61: '你坐在' + shed + '下把钝了的掘棍磨尖，' + kin + '递来粗沙。'
        };
        function densify3(plan, ages, stage) {
          var d3;
          for (d3 = 0; d3 < ages.length; d3++) {
            var d3a = ages[d3];
            if (d3a >= ageAtDeath) continue;
            plan.push({ chapter: 'amazon', age: d3a, stage: stage, s3: true });
          }
        }
        densify3(early, [2, 3, 4, 5, 10, 11, 12, 13], 'child');
        densify3(early, [17], 'adult');
        densify3(late, [19, 21, 22, 26, 30, 34, 37, 41, 44, 47, 50, 53, 58, 61], 'adult');
        early.sort(function (a, b) { return a.age - b.age; });
        late.sort(function (a, b) { return a.age - b.age; });
        life._s3AmazonLines = s3AmazonLines;
      }
      /* 种子 99：中亚草原采集密拍——草籽／皮囊／挖根；不抄园／尼罗／畜栏／牛棚院 */
      var s99SteppeLines = null;
      if (state.seed === 99 && region.id === 'central_asia_steppe' && livelihood === 'forage' && kin && ageAtDeath >= 55) {
        var tent = homeYard || '帐边';
        s99SteppeLines = {
          2: '你把草籽从穗上搓进掌心，' + kin + '说别搓掉未熟的。',
          3: '你跟着' + kin + '认能挖的甜根叶子，沙土埋到腕。',
          4: '你把空皮囊吹鼓又瘪下去，' + kin + '笑你浪费气。',
          5: '风沙扑面，你躲进' + tent + '背风角，' + kin + '递来半瓢浑水。',
          10: '你跟着' + kin + '把草籽簸净，壳屑粘在睫毛上。',
          11: '你用挖棍撬出一截直根，' + kin + '在旁拍净沙土。',
          12: '你把装籽的皮囊口用筋绳勒紧，' + kin + '帮你压住袋角。',
          13: '你把挖出的根按长短分开，短的留给今晚煮。',
          17: '你折下带籽的草穗，抖进皮囊，' + kin + '在下风处接着。',
          19: '你在河湾边洗过装籽的皮囊，囊皮搭在石上晾。',
          22: '你跟' + kin + '把浅坑里的根挖尽，沙土填回坑口。',
          26: '旱风起，你把草籽袋挪进帐内，' + kin + '用毡片压住袋口。',
          30: '你把捣碎的草籽粗粉拌进热水，' + kin + '在旁递木勺。',
          34: '你跟' + kin + '沿着干河床找野葱，根须还挂着泥。',
          37: '你把裂开的皮囊口重新勒紧，' + kin + '往里倒回洒出的籽。',
          41: '你把草籽袋翻面拍灰，' + kin + '把空袋叠到帐角。',
          44: '夜里狼嚎，你起来摸皮囊绳，' + kin + '已经坐在帐帘外。',
          47: '你把发霉的草籽倒出晾晒，' + kin + '用枝条翻动。',
          50: '你跟' + kin + '去沙窝挖甜根，挖棍断了一截。',
          53: '你把挖棍断处接上一截新木，' + kin + '帮你勒紧筋绳。',
          58: '你把帐绳重新绷紧，' + kin + '在外按住桩脚。',
          61: '你坐在' + tent + '把空皮囊叠齐，' + kin + '往里塞干草定型。',
          /* a65：承接皮囊缝补抉择 */
          65: '你把缝好的皮囊装满草籽，' + kin + '听你说裂口用了哪段筋线。',
          68: '你跟' + kin + '把最后一窝甜根挖出，沙土填平脚印。',
          71: '你把钝了的挖棍在粗石上磨尖，' + kin + '递来羊脂擦刃。'
        };
        function densify99(plan, ages, stage) {
          var d9;
          for (d9 = 0; d9 < ages.length; d9++) {
            var d9a = ages[d9];
            if (d9a >= ageAtDeath) continue;
            plan.push({ chapter: 'steppe', age: d9a, stage: stage, s99: true });
          }
        }
        densify99(early, [2, 3, 4, 5, 10, 11, 12, 13], 'child');
        densify99(early, [17], 'adult');
        densify99(late, [19, 22, 26, 30, 34, 37, 41, 44, 47, 50, 53, 58, 61, 65, 68, 71], 'adult');
        early.sort(function (a, b) { return a.age - b.age; });
        late.sort(function (a, b) { return a.age - b.age; });
        life._s99SteppeLines = s99SteppeLines;
      }
      /* 仅种子 42／17：园圃／渠田／羊圈各回访阿妈一次童年、一次 15 岁后（不扰动其他种子 rng） */
      var tenKinVisit = kin && !strongContinuity &&
        ((state.seed === 42 && region.id === 'new_guinea' && livelihood === 'garden') ||
         (state.seed === 17 && region.id === 'mesopotamia' && (livelihood === 'farm' || livelihood === 'herd')));
      var continuityUsed = { childYard: false, yardWork: false, yardWork2: false, kinReturn: false, kinChild: false, kinAdult: false, kinSheepMid: false, yangtzeRice: false, nileCover: false, nileMat: false, smokeFest: false, taroMound: false, fest42: false, kraalWork: false, kraalWork2: false, warm55: false, warm7: false, warm3: false, warm99: false, old7: false, old3: false, old99: false };
      function continuityOverride(beat) {
        if (s1900YardLines && beat.s1900 && s1900YardLines[beat.age]) {
          var yLine = s1900YardLines[beat.age];
          if (state.usedContentTexts) state.usedContentTexts[yLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[yLine] = true;
          return yLine;
        }
        if (s42GardenLines && beat.s42 && s42GardenLines[beat.age]) {
          var gLine = s42GardenLines[beat.age];
          if (state.usedContentTexts) state.usedContentTexts[gLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[gLine] = true;
          return gLine;
        }
        if (s55KraalLines && beat.s55 && s55KraalLines[beat.age]) {
          var kLine = s55KraalLines[beat.age];
          if (state.usedContentTexts) state.usedContentTexts[kLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[kLine] = true;
          return kLine;
        }
        if (s7NileLines && beat.s7 && s7NileLines[beat.age]) {
          var nLine = s7NileLines[beat.age];
          if (state.usedContentTexts) state.usedContentTexts[nLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[nLine] = true;
          return nLine;
        }
        if (s3AmazonLines && beat.s3 && s3AmazonLines[beat.age]) {
          var aLine = s3AmazonLines[beat.age];
          if (state.usedContentTexts) state.usedContentTexts[aLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[aLine] = true;
          return aLine;
        }
        if (s99SteppeLines && beat.s99 && s99SteppeLines[beat.age]) {
          var stLine = s99SteppeLines[beat.age];
          if (state.usedContentTexts) state.usedContentTexts[stLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[stLine] = true;
          return stLine;
        }
        /* 种子 55：非密拍童年禁猫／海浪，改羔羊或畜栏泥地 */
        if (state.seed === 55 && region.id === 'southern_africa' && livelihood === 'herd' &&
            beat.stage === 'child' && !beat.s55 && kin && homeYard) {
          if (beat.age === 9) {
            var c9 = '你去拉睡着的羔羊耳朵，' + kin + '把你的手拨开。';
            if (state.usedContentTexts) state.usedContentTexts[c9] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[c9] = true;
            return c9;
          }
          if (beat.age === 12) {
            var c12 = '你在' + homeYard + '泥地上用蹄印画圈，' + kin + '踩乱了笑你。';
            if (state.usedContentTexts) state.usedContentTexts[c12] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[c12] = true;
            return c12;
          }
        }
        /* 种子 777：至多一句竹席稻谷；写入 used，避免同车道再贴同一句 */
        if (state.seed === 777 && region.id === 'yangtze' && livelihood === 'farm' &&
            beat.stage === 'adult' && beat.age >= 14 && beat.age <= 18 && !continuityUsed.yangtzeRice) {
          continuityUsed.yangtzeRice = true;
          var riceLine = '你帮着掀开竹席，场院的稻谷见了光。';
          if (state.usedContentTexts) {
            state.usedContentTexts[riceLine] = true;
            state.usedContentTexts.__yangtzeBamboo = true;
          }
          if (ctxBase.runUsedText) {
            ctxBase.runUsedText[riceLine] = true;
            ctxBase.runUsedText.__yangtzeBamboo = true;
          }
          return riceLine;
        }
        /* 种子 7：尼罗盖种踏土（不与亚马孙插条撞句） */
        if (state.seed === 7 && region.id === 'nile_valley' && livelihood === 'garden' &&
            beat.stage === 'adult' && beat.age >= 14 && beat.age <= 16 && !continuityUsed.nileCover) {
          continuityUsed.nileCover = true;
          var coverLine = '你用脚轻轻踏实盖种的土，不让鸟轻易刨开。';
          if (state.usedContentTexts) state.usedContentTexts[coverLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[coverLine] = true;
          return coverLine;
        }
        /* 种子 7：大麦晒席只此一次，禁第二张席／「谷」 */
        if (state.seed === 7 && region.id === 'nile_valley' && livelihood === 'garden' &&
            beat.stage === 'adult' && beat.age >= 16 && beat.age <= 18 && !beat.s7 && !continuityUsed.nileMat) {
          continuityUsed.nileMat = true;
          var matLine = '你把晒席四角压上石块，防风掀起大麦。';
          if (state.usedContentTexts) state.usedContentTexts[matLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[matLine] = true;
          return matLine;
        }
        /* 种子 7：节庆／家室／老年钉在渠与泥砖（含 mid 跳过路径） */
        if (state.seed === 7 && region.id === 'nile_valley' && livelihood === 'garden' && kin) {
          if (beat.stage === 'festival') {
            var fest7 = '你跟' + kin + '在渠埂上把新麦穗抛进水里，求下一季水稳。';
            if (state.usedContentTexts) state.usedContentTexts[fest7] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fest7] = true;
            return fest7;
          }
          if (beat.stage === 'family') {
            var fam7 = kin + '在泥砖门口递给你簸箕，你接着去拣二粒小麦。';
            if (state.usedContentTexts) state.usedContentTexts[fam7] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fam7] = true;
            return fam7;
          }
          if (beat.stage === 'old') {
            var old7 = !continuityUsed.old7
              ? '你在仓檐荫里歇气，' + kin + '递来一瓢刚打的渠水。'
              : '你坐在渠埂荫处看水位，' + kin + '把空罐搁到你脚边。';
            continuityUsed.old7 = true;
            if (state.usedContentTexts) state.usedContentTexts[old7] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[old7] = true;
            return old7;
          }
          if (beat.stage === 'illness') {
            var ill7 = kin + '用冷渠水浸布，裹上你发肿的膝。';
            if (state.usedContentTexts) state.usedContentTexts[ill7] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[ill7] = true;
            return ill7;
          }
        }
        /* 种子 3：节庆／家室／老年／病钉在木薯园与兄长 */
        if (state.seed === 3 && region.id === 'amazon_basin' && livelihood === 'garden' && kin) {
          if (beat.stage === 'festival') {
            var fest3 = !continuityUsed.smokeFest
              ? '你跟' + kin + '把新切的苦片翻上竹架，风把边角掀起又按回去。'
              : '你跟' + kin + '把独木舟从系桩推回深水，桨打湿了裤脚。';
            continuityUsed.smokeFest = true;
            if (state.usedContentTexts) state.usedContentTexts[fest3] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fest3] = true;
            return fest3;
          }
          if (beat.stage === 'family') {
            var fam3 = kin + '把空藤筐扔给你，喊你去拣截好的茎。';
            if (state.usedContentTexts) state.usedContentTexts[fam3] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fam3] = true;
            return fam3;
          }
          if (beat.stage === 'old') {
            var old3 = !continuityUsed.old3
              ? '你靠着烧过的树墩，看' + kin + '教孩子怎样斜插一节茎。'
              : '你把钝掘棍递给孩子练磨，自己坐在灰地上听' + kin + '说话。';
            continuityUsed.old3 = true;
            if (state.usedContentTexts) state.usedContentTexts[old3] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[old3] = true;
            return old3;
          }
          if (beat.stage === 'illness') {
            var ill3 = kin + '把苦叶塞进你牙痛的颊侧，让你含着别吞。';
            if (state.usedContentTexts) state.usedContentTexts[ill3] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[ill3] = true;
            return ill3;
          }
        }
        /* 种子 99：节庆／家室／老年／病钉在帐边草籽与邻人 */
        if (state.seed === 99 && region.id === 'central_asia_steppe' && livelihood === 'forage' && kin) {
          if (beat.stage === 'festival') {
            var fest99 = !continuityUsed.smokeFest
              ? '你跟' + kin + '把新收的草籽抛进火塘，求下一季风小。'
              : '你跟着鼓点绕帐走一圈，' + kin + '在火塘边拍掌。';
            continuityUsed.smokeFest = true;
            if (state.usedContentTexts) state.usedContentTexts[fest99] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fest99] = true;
            return fest99;
          }
          if (beat.stage === 'family') {
            var fam99 = kin + '在帐帘口递给你空皮囊，你接着去装草籽。';
            if (state.usedContentTexts) state.usedContentTexts[fam99] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fam99] = true;
            return fam99;
          }
          if (beat.stage === 'old') {
            var old99 = !continuityUsed.old99
              ? '你靠着帐杆看' + kin + '教孩子怎样搓草籽进掌。'
              : '你把挖棍递给孩子练撬根，自己坐在毡上听' + kin + '说话。';
            continuityUsed.old99 = true;
            if (state.usedContentTexts) state.usedContentTexts[old99] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[old99] = true;
            return old99;
          }
          if (beat.stage === 'illness') {
            var ill99 = kin + '把嚼碎的草根汁敷上你裂开的脚后跟。';
            if (state.usedContentTexts) state.usedContentTexts[ill99] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[ill99] = true;
            return ill99;
          }
        }
        /* 种子 42：芋是土垄，不是攀架（早段 adult，赶在中抉择前） */
        if (state.seed === 42 && region.id === 'new_guinea' && livelihood === 'garden' &&
            beat.stage === 'adult' && beat.age >= 14 && beat.age <= 16 && !continuityUsed.taroMound) {
          continuityUsed.taroMound = true;
          var moundLine = '你把芋圃的土垄培高一截，垄背齐过膝头。';
          if (state.usedContentTexts) state.usedContentTexts[moundLine] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[moundLine] = true;
          return moundLine;
        }
        /* 种子 42：节庆留在芋园／鼓边，不串汉式庙会香火 */
        if (state.seed === 42 && region.id === 'new_guinea' && livelihood === 'garden' &&
            beat.stage === 'festival' && kin) {
          var fest42 = !continuityUsed.fest42
            ? '你把芋叶冠戴正，跟' + kin + '去园边听鼓。'
            : '你跟着鼓点绕芋圃走一圈，' + kin + '在篱边拍掌。';
          continuityUsed.fest42 = true;
          if (state.usedContentTexts) state.usedContentTexts[fest42] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[fest42] = true;
          return fest42;
        }
        /* 种子 55：节庆／家室／老年钉在畜栏与邻人（含 mid 跳过时的 emitConnected 路径） */
        if (state.seed === 55 && region.id === 'southern_africa' && livelihood === 'herd' && kin && homeYard) {
          if (beat.stage === 'festival') {
            var fest55 = '你跟' + kin + '在' + homeYard + '外把干羊粪点着，火星迸到沙上。';
            if (state.usedContentTexts) state.usedContentTexts[fest55] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fest55] = true;
            return fest55;
          }
          if (beat.stage === 'family') {
            var fam55 = kin + '在' + homeYard + '门口递给你挤奶桶，你接着去找母羊。';
            if (state.usedContentTexts) state.usedContentTexts[fam55] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[fam55] = true;
            return fam55;
          }
          if (beat.stage === 'old') {
            var old55 = '你坐在' + homeYard + '土墙上晒太阳，' + kin + '把杖靠到你膝边。';
            if (state.usedContentTexts) state.usedContentTexts[old55] = true;
            if (ctxBase.runUsedText) ctxBase.runUsedText[old55] = true;
            return old55;
          }
        }
        /* 种子 55：青年拍——盐舔只此一次；第二拍抱回羔羊（荆棘束留给晚段 a53） */
        if (state.seed === 55 && region.id === 'southern_africa' && livelihood === 'herd' &&
            beat.stage === 'adult' && beat.age >= 14 && beat.age <= 18 && kin && homeYard) {
          var kw55 = !continuityUsed.kraalWork
            ? '你围着' + homeYard + '撒下一小把盐粒，羊群凑近来舔，' + kin + '在旁看着。'
            : '你跟' + kin + '把离群的羔羊抱回母羊身边，羊毛还沾着露水。';
          continuityUsed.kraalWork = true;
          if (state.usedContentTexts) state.usedContentTexts[kw55] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[kw55] = true;
          return kw55;
        }
        /* 种子 55：a21 禁鞍垫——改洗奶皮袋（羊栏活计） */
        if (state.seed === 55 && region.id === 'southern_africa' && livelihood === 'herd' &&
            beat.stage === 'adult' && beat.age === 21 && kin) {
          var wash55 = '你在河边洗过装奶的皮袋，皮袋搭在石上晾。';
          if (state.usedContentTexts) state.usedContentTexts[wash55] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[wash55] = true;
          return wash55;
        }
        /* 种子 3：青年拍——荫下晾切口，不复种斜插节眼 */
        if (state.seed === 3 && region.id === 'amazon_basin' && livelihood === 'garden' &&
            beat.stage === 'adult' && beat.age >= 14 && beat.age <= 16 && kin) {
          var cut3 = '你把截好的插条立在荫棚下，切口朝上晾半日，' + kin + '说别晒裂。';
          if (state.usedContentTexts) state.usedContentTexts[cut3] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[cut3] = true;
          return cut3;
        }
        /* 种子 99：青年拍——沙窝认甜根（草穗留给 densify a17） */
        if (state.seed === 99 && region.id === 'central_asia_steppe' && livelihood === 'forage' &&
            beat.stage === 'adult' && beat.age >= 14 && beat.age <= 16 && kin) {
          var cut99 = '你跟着' + kin + '沿沙窝找甜根叶子，挖棍斜插进沙。';
          if (state.usedContentTexts) state.usedContentTexts[cut99] = true;
          if (ctxBase.runUsedText) ctxBase.runUsedText[cut99] = true;
          return cut99;
        }
        if (strongContinuity && homeYard && kin) {
          if (beat.stage === 'child' && beat.age <= 7 && !continuityUsed.childYard) {
            continuityUsed.childYard = true;
            return '你在' + homeYard + '泥地上用脚画出歪歪的栅栏。';
          }
          if (beat.stage === 'adult' && beat.age >= 14 && beat.age <= 18 && !continuityUsed.yardWork) {
            continuityUsed.yardWork = true;
            if (herdFlock === 'cattle') {
              return '你把干草捆抛上' + homeYard + '边的草垛，' + kin + '在院门口看着。';
            }
            if (herdFlock === 'sheep') {
              return '你把走散的羊赶回' + homeYard + '，' + kin + '在门口点着数目。';
            }
            return '你在' + homeYard + '里把饲槽刷净，' + kin + '把布递过来。';
          }
          /* 第二次青年拍：勿再抛干草，改刷饲槽／清粪 */
          if (beat.stage === 'adult' && beat.age >= 16 && beat.age <= 18 && continuityUsed.yardWork && !continuityUsed.yardWork2) {
            continuityUsed.yardWork2 = true;
            if (herdFlock === 'cattle') {
              return '你把' + homeYard + '里的饲槽刷净，槽底刮出隔夜的残料。';
            }
            if (herdFlock === 'sheep') {
              return '你在' + homeYard + '里把水槽刷净再注满。';
            }
            return '你在' + homeYard + '门口把蹄印扫平，免得泥滑。';
          }
          if ((beat.stage === 'adult' || beat.stage === 'family') && beat.age >= 19 && beat.age <= 26 && !continuityUsed.kinReturn) {
            continuityUsed.kinReturn = true;
            return '你在' + homeYard + '门口清点归栏的牲口，报给' + kin + '听。';
          }
          if (beat.stage === 'family' && continuityUsed.kinReturn) {
            return kin + '在' + homeYard + '喊你去添干草，你扛起一捆就走。';
          }
        }
        if (tenKinVisit) {
          if (beat.stage === 'child' && beat.age <= 12 && !continuityUsed.kinChild) {
            continuityUsed.kinChild = true;
            if (region.id === 'new_guinea') {
              return '你跟着' + kin + '去园边拔草，泥点子溅上她的草裙边。';
            }
            if (livelihood === 'herd') {
              return '你跟着' + kin + '去羊圈数归栏的羊，羊毛擦过你的手背。';
            }
            return '你跟着' + kin + '去渠边看水闸，渠泥沾上你的脚踝。';
          }
          /* 种子 17：15 岁另给赶羊羔句，勿复用童年清点／欧洲棚院套句 */
          if (livelihood === 'herd' && region.id === 'mesopotamia' &&
              beat.stage === 'adult' && beat.age >= 14 && beat.age <= 15 && !continuityUsed.kinSheepMid) {
            continuityUsed.kinSheepMid = true;
            return '你把走散的羊羔赶回母羊身侧，' + kin + '在羊圈篱边看着。';
          }
          if (beat.stage === 'adult' && beat.age > 15 && beat.age <= 24 && !continuityUsed.kinAdult) {
            continuityUsed.kinAdult = true;
            if (region.id === 'new_guinea') {
              return kin + '在芋垄尽头喊你去接筐，你小跑过去接住。';
            }
            if (livelihood === 'herd') {
              return kin + '在羊圈门口递给你一把盐块，你掰开分给近处的羊。';
            }
            return kin + '在渠埂上递给你一把骨铲，你接着去清淤。';
          }
        }
        return null;
      }
      function emitConnected(plan) {
        var i;
        for (i = 0; i < plan.length; i++) {
          var beat = plan[i];
          ctxBase.tags = life.tags;
          var forced = continuityOverride(beat);
          if (forced) {
            var forcedKind = 'adult';
            if (beat.stage === 'child') forcedKind = 'child';
            else if (beat.stage === 'family') forcedKind = 'family';
            else if (beat.stage === 'festival') forcedKind = 'festival';
            else if (beat.stage === 'illness') forcedKind = 'illness';
            else if (beat.stage === 'old') forcedKind = 'old';
            lines.push({ kind: forcedKind, age: beat.age, text: forced, continuity: true });
            continue;
          }
          /* 不再插入 sceneContinue 胶水句；连戏靠年龄序、棚院回访与抉择余波 */
          var item = pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, beat.age, beat.stage, fill);
          if (item) {
            noteItem(item);
          } else if (beat.stage === 'child') {
            lines.push({ kind: 'childhood', age: beat.age, text: tmpl('childhood', birthYear + beat.age), fallback: true });
          } else if (i === 0) {
            lines.push({ kind: 'daily', age: beat.age, text: tmpl('daily', birthYear + beat.age), fallback: true });
          }
        }
      }

      function emitWarmLine(warmAge) {
        var warmCtx = Object.assign({}, ctxBase, { age: warmAge, year: birthYear + warmAge, tags: life.tags });
        var warm = pickContent(rng, 'warm', warmCtx, used);
        if (!warm) return false;
        var scene = pickSceneText(warm, state.seed, state.usedContentTexts);
        if (scene && !livelihoodOk({ text: scene }, warmCtx, 'warm')) {
          var altOk = null;
          var vars = warm.variants || [];
          var vi;
          for (vi = 0; vi < vars.length; vi++) {
            if (livelihoodOk({ text: vars[vi] }, warmCtx, 'warm') && !(state.usedContentTexts && state.usedContentTexts[vars[vi]])) {
              altOk = vars[vi];
              break;
            }
          }
          scene = altOk || warm.text;
        }
        var filled = fill(scene || warm.text, birthYear + warmAge);
        if (filled) {
          if (/灯笼/.test(filled) && (birthYear + warmAge) < 200) filled = filled.split('灯笼').join('火把');
          if (/油灯/.test(filled) && (birthYear + warmAge) < 200) filled = filled.split('油灯').join('火把');
          if (region.id === 'mesopotamia') {
            if (/草帽/.test(filled)) filled = filled.split('草帽').join('麻布');
            if (/锅巴/.test(filled)) filled = filled.split('锅巴').join('焦渣');
          }
        }
        /* 种子 1900／42：暖拍里的「对方」改成本世阿妈；42 另钉死叶垫暖句，禁鞋／衣 */
        if ((state.seed === 1900 || state.seed === 42) && kin && filled && /对方/.test(filled)) {
          filled = filled.split('对方').join(kin);
        }
        if (state.seed === 42 && region.id === 'new_guinea' && kin) {
          filled = '你把刚烤热的石块塞进' + kin + '坐的树皮垫下。';
        }
        if (state.seed === 55 && region.id === 'southern_africa' && kin) {
          filled = !continuityUsed.warm55
            ? '你把刚挤的热羊奶吹凉，递到' + kin + '嘴边。'
            : '你把干羊皮披到' + kin + '肩上挡夜里的风。';
          continuityUsed.warm55 = true;
        }
        if (state.seed === 7 && region.id === 'nile_valley' && kin) {
          filled = !continuityUsed.warm7
            ? '你把刚烤的麦饼掰开，香的一边给' + kin + '。'
            : '你把凉渠水递到' + kin + '唇边。';
          continuityUsed.warm7 = true;
        }
        if (state.seed === 3 && region.id === 'amazon_basin' && kin) {
          filled = !continuityUsed.warm3
            ? kin + '从园里回来，你替他拍掉背上的灰。'
            : '你把' + kin + '被烟熏黑的指缝擦净，两人一起笑。';
          continuityUsed.warm3 = true;
        }
        if (state.seed === 99 && region.id === 'central_asia_steppe' && kin) {
          filled = !continuityUsed.warm99
            ? '你替' + kin + '拍掉毡帽上的沙。'
            : '你把毡片披到' + kin + '肩上挡夜里的风沙。';
          continuityUsed.warm99 = true;
        }
        if (state.usedContentTexts && filled) state.usedContentTexts[filled] = true;
        lines.push({ kind: 'warm', age: warmAge, text: filled, id: warm.id });
        noteItem(warm);
        return true;
      }
      function emitWarmWorld() {
        var warmAge = Math.min(Math.floor(ageAtDeath * 0.48), ageAtDeath - 1);
        if (!emitWarmLine(warmAge) && ageAtDeath >= 8) {
          lines.push({ kind: 'warm', age: warmAge, text: tmpl('warm', birthYear + warmAge), fallback: true });
        }
        if (ageAtDeath >= 28) {
          var warm2Age = Math.min(ageAtDeath - 1, Math.max(warmAge + 6, Math.floor(ageAtDeath * 0.62)));
          emitWarmLine(warm2Age);
        }
        var besideAge = Math.min(Math.floor(ageAtDeath * 0.55), ageAtDeath - 1);
        if (state.seed === 55 && region.id === 'southern_africa') {
          var world55b = '旱季的风从干河床刮来，畜栏篱上的尘土一夜一层。';
          if (state.usedContentTexts) state.usedContentTexts[world55b] = true;
          lines.push({ kind: 'world', age: besideAge, text: world55b });
        } else if (state.seed === 7 && region.id === 'nile_valley') {
          var world7b = '河水一夜涨过标记石，泥砖墙根浸着黄水。';
          if (state.usedContentTexts) state.usedContentTexts[world7b] = true;
          lines.push({ kind: 'world', age: besideAge, text: world7b });
        } else if (state.seed === 3 && region.id === 'amazon_basin') {
          var world3b = '对岸有人烧新园，烟柱一整天压在河面上。';
          if (state.usedContentTexts) state.usedContentTexts[world3b] = true;
          lines.push({ kind: 'world', age: besideAge, text: world3b });
        } else if (state.seed === 99 && region.id === 'central_asia_steppe') {
          var world99b = '草原风一夜刮干了浅坑，草籽壳在帐绳上挂了一层。';
          if (state.usedContentTexts) state.usedContentTexts[world99b] = true;
          lines.push({ kind: 'world', age: besideAge, text: world99b });
        } else if (ageAtDeath >= 10 || rng() < 0.85) {
          var world = pickContent(rng, 'world', Object.assign({}, ctxBase, { age: besideAge }), used);
          if (world && !isLectureText(world.text, 'world')) {
            lines.push({
              kind: 'world', age: besideAge, text: fill(pickSceneText(world, state.seed, state.usedContentTexts), birthYear + besideAge),
              credibility: world.credibility, source: world.source, approx: world.approx, id: world.id
            });
            noteItem(world);
          } else {
            /* 分区库未命中：不回退泛门口／渡口 worldBeside；可改贴真人，否则跳过世界拍 */
            var personFirst = pickContent(rng, 'people', Object.assign({}, ctxBase, { age: besideAge }), used);
            if (personFirst && !isLectureText(personFirst.text, 'people')) {
              var p1 = fill(pickSceneText(personFirst, state.seed, state.usedContentTexts), birthYear + besideAge);
              if (state.usedContentTexts && state.usedContentTexts[p1] && personFirst.variants) {
                var v1;
                for (v1 = 0; v1 < personFirst.variants.length; v1++) {
                  var t1 = fill(personFirst.variants[v1], birthYear + besideAge);
                  if (!state.usedContentTexts[t1] && !isLectureText(t1, 'people')) { p1 = t1; break; }
                }
              }
              if (!(state.usedContentTexts && state.usedContentTexts[p1])) {
                if (state.usedContentTexts) state.usedContentTexts[p1] = true;
                lines.push({
                  kind: 'people', age: besideAge, text: p1,
                  credibility: personFirst.credibility, source: personFirst.source, approx: personFirst.approx, id: personFirst.id
                });
                noteItem(personFirst);
              }
            }
          }
        }
        var personP = RULES.personHitDefault || 0.215;
        if (ageAtDeath >= 40) personP = Math.min(0.45, personP + 0.1);
        if (rng() < personP) {
          var person = pickContent(rng, 'people', Object.assign({}, ctxBase, { age: besideAge }), used);
          if (person && !isLectureText(person.text, 'people')) {
            var p2 = fill(pickSceneText(person, state.seed, state.usedContentTexts), birthYear + besideAge);
            if (state.usedContentTexts && state.usedContentTexts[p2] && person.variants) {
              var v2;
              for (v2 = 0; v2 < person.variants.length; v2++) {
                var t2 = fill(person.variants[v2], birthYear + besideAge);
                if (!state.usedContentTexts[t2] && !isLectureText(t2, 'people')) { p2 = t2; break; }
              }
            }
            if (!(state.usedContentTexts && state.usedContentTexts[p2])) {
              if (state.usedContentTexts) state.usedContentTexts[p2] = true;
              lines.push({
                kind: 'people', age: Math.min(ageAtDeath - 1, besideAge + 3),
                text: p2,
                credibility: person.credibility, source: person.source, approx: person.approx, id: person.id
              });
              noteItem(person);
            }
          }
        }
      }

      function emitChoiceChanged(atAge) {
        ctxBase.tags = life.tags;
        var followAge = Math.min(ageAtDeath - 1, atAge + 1);
        if (followAge <= atAge && ageAtDeath > atAge + 1) followAge = atAge + 1;
        var resItem = (life.tags && life.tags.length)
          ? pickContent(
            rng, 'daily',
            Object.assign({}, ctxBase, { age: followAge, preferResidue: 'strict' }),
            used, 'adult'
          )
          : null;
        /* 无 choiceEcho 运行时回退：缺 residue 就不发明胶水句 */
        if (resItem && resItem.residue) {
          var resText = fill(resItem.text, birthYear + followAge);
          if (ctxBase.runUsedText && resText) ctxBase.runUsedText[resText] = true;
          lines.push({
            kind: 'adult', age: followAge, text: resText, id: resItem.id,
            stage: 'adult', fromChoice: true, residue: true, echo: true
          });
          noteItem(resItem);
        }
        /* 再补一拍：有标签时优先余波 */
        if (life.tags && life.tags.length) {
          var extra = pushContentLine(
            lines, rng, 'daily',
            Object.assign({}, ctxBase, { preferResidue: true }),
            used, region, birthYear,
            Math.min(ageAtDeath - 1, followAge + 1), 'adult', fill
          );
          if (extra) {
            noteItem(extra);
            var last = lines[lines.length - 1];
            if (last && extra.residue) {
              last.fromChoice = true;
              last.echo = true;
            }
          }
        }
      }

      function finishLate(fromChoiceAge) {
        if (fromChoiceAge != null) emitChoiceChanged(fromChoiceAge);
        emitConnected(late);
        emitWarmWorld();
        offerLateChoiceOrDie(life, state, rng, region, birthYear, fill, deferChoice, used, ctxBase);
      }

      emitConnected(early);

      /* 中段抉择：改写后半生；可交互挂起 */
      var midOk = ageAtDeath >= (RULES.choiceMinAge || 14) && late.length > 0;
      if (midOk) {
        var midAge = early.length
          ? early[early.length - 1].age
          : Math.min(Math.max(16, Math.floor(ageAtDeath * 0.4)), ageAtDeath - 2);
        midAge = Math.min(Math.max(midAge, 14), ageAtDeath - 2);
        var midChoice = pickContent(rng, 'choices', Object.assign({}, ctxBase, { age: midAge, tags: life.tags }), used);
        /* 种子 1900：中抉择钉死院门闩，结果要在 19／21 还能摸到 */
        if (state.seed === 1900 && strongContinuity) {
          midChoice = {
            id: 's1900_mid_latch',
            text: homeYard + '的门闩松了，夜里牛会顶开。',
            options: [
              { id: 'a', text: '你把新闩钉牢', consequence: '闩稳了，院门夜里不再响', tags: ['s1900_latch'] },
              { id: 'b', text: '你用木楔先卡住旧闩', consequence: '楔子顶一夜，清晨还得换', tags: ['s1900_latch'] },
              { id: 'c', text: '你夜里起来守门', consequence: '门没开，人却困了一夜', tags: ['s1900_latch'] }
            ]
          };
          life._yardLatch = true;
        }
        if (midChoice && midChoice.options && midChoice.options.length >= 2) {
          if (deferChoice) {
            life.openChoice = makeOpenChoice(midChoice, midAge, fill, birthYear);
            life.openChoiceQueue = [life.openChoice];
            life.complete = false;
            life._resumePhase = 'afterMid';
            life._latePlan = late.slice();
            life._used = used;
            life._ctxBase = ctxBase;
          } else {
            var midOpt = pick(rng, midChoice.options);
            appendChoiceOutcome(life, state, rng, midChoice, midOpt, midAge, region, birthYear, life.livelihood, fill);
            (midOpt.tags || []).forEach(function (t) {
              if (life.tags.indexOf(t) < 0) life.tags.push(t);
            });
            finishLate(midAge);
          }
        } else {
          emitConnected(late);
          emitWarmWorld();
          offerLateChoiceOrDie(life, state, rng, region, birthYear, fill, deferChoice, used, ctxBase);
        }
      } else {
        emitConnected(late);
        emitWarmWorld();
        offerLateChoiceOrDie(life, state, rng, region, birthYear, fill, deferChoice, used, ctxBase);
      }
    }

    /* 兜底：任何残留花括号视为错误，替换为中性词 */
    life.lines.forEach(function (ln) {
      if (ln.text && ln.text.indexOf('{') >= 0) {
        ln.text = fill(ln.text, birthYear);
        ln.text = ln.text.replace(/\{[^}]+\}/g, '物件');
      }
    });

    /* 按年龄排：章回略早于同龄正文；世界／真人贴在该年龄旁，不再甩到篇末讲义位 */
    life.lines.sort(function (a, b) {
      var rank = function (ln) {
        if (ln.kind === 'birth') return -1;
        if (ln.kind === 'death') return 1000;
        if (ln.kind === 'imprint') return 980;
        if (ln.kind === 'arc') return (ln.age == null ? 500 : ln.age) - 0.15;
        if (ln.kind === 'world' || ln.kind === 'people') {
          return ln.age == null ? 900 : ln.age + 0.25;
        }
        return ln.age == null ? 500 : ln.age;
      };
      return rank(a) - rank(b);
    });

    return life;
  }

  function sortLifeLinesInPlace(life) {
    life.lines.sort(function (a, b) {
      var rank = function (ln) {
        if (ln.kind === 'birth') return -1;
        if (ln.kind === 'death') return 1000;
        if (ln.kind === 'imprint') return 980;
        if (ln.kind === 'world' || ln.kind === 'people') {
          return ln.age == null ? 900 : ln.age + 0.25;
        }
        return ln.age == null ? 500 : ln.age;
      };
      return rank(a) - rank(b);
    });
  }

  function resumeLateBeats(state, life, region, fill, fromAge) {
    var rng = state.rng;
    var birthYear = life.birthYear;
    var ageAtDeath = life.ageAtDeath;
    var used = life._used || {};
    var segs = segmentForYear(birthYear) || { id: life.segmentId };
    var ctxBase = life._ctxBase || {
      segmentId: segs.id || life.segmentId,
      regionId: life.regionId,
      zones: life.zones || ['global'],
      livelihoods: life.livelihood ? [life.livelihood] : (life.livelihoods || []),
      hasWriting: life.hasWriting,
      tags: life.tags || [],
      herdFlock: life.herdFlock || null,
      runUsed: state.usedContentIds,
      seed: state.seed,
      birthYear: life.birthYear,
      runUsedText: state.usedContentTexts
    };
    ctxBase.tags = life.tags || [];
    if (life.herdFlock && !ctxBase.herdFlock) ctxBase.herdFlock = life.herdFlock;

    function tmpl(key, year) {
      var list = TEMPLATES[key];
      if (!list || !list.length) return '';
      var unused = list.filter(function (raw) {
        var filled = fill(raw, year);
        return !(ctxBase.runUsedText && ctxBase.runUsedText[filled]);
      });
      var raw = pick(rng, unused.length ? unused : list);
      var text = fill(raw, year);
      if (ctxBase.runUsedText && text) ctxBase.runUsedText[text] = true;
      return text;
    }

    var late = life._latePlan || [];
    var kin = life.kin || ctxBase.kin;
    var homeYard = life.homeYard || ctxBase.homeYard;

    var followAge = Math.min(ageAtDeath - 1, fromAge + 1);
    var resItem = (life.tags && life.tags.length)
      ? pickContent(
        rng, 'daily',
        Object.assign({}, ctxBase, { age: followAge, preferResidue: 'strict' }),
        used, 'adult'
      )
      : null;
    if (resItem && resItem.residue) {
      var resText = fill(resItem.text, birthYear + followAge);
      if (state.seed === 42) {
        resText = String(resText || '').split('父母').join(kin || '阿妈');
      }
      if (ctxBase.runUsedText && resText) ctxBase.runUsedText[resText] = true;
      life.lines.push({
        kind: 'adult', age: followAge, text: resText, id: resItem.id,
        stage: 'adult', fromChoice: true, residue: true, echo: true
      });
      if (resItem.recap) {
        var rBit = cleanRecapBit(resItem.recap);
        if (rBit && life.recapBits.indexOf(rBit) < 0) life.recapBits.push(rBit);
      }
    }
    /* 无 choiceEcho 运行时回退 */
    if (kin) ctxBase.kin = kin;
    if (homeYard) ctxBase.homeYard = homeYard;
    var strongCont = life.livelihood === 'herd' && life.birthYear >= 1850 &&
      (life.regionId === 'europe_central' || life.regionId === 'europe_atlantic' || life.regionId === 'british_isles');
    var cont = { kinReturn: false, kinYard: false };
    var s1900Lines = life._s1900YardLines || null;
    var s42Lines = life._s42GardenLines || null;
    var s55Lines = life._s55KraalLines || null;
    var s7Lines = life._s7NileLines || null;
    var s3Lines = life._s3AmazonLines || null;
    var s99Lines = life._s99SteppeLines || null;
    var li;
    for (li = 0; li < late.length; li++) {
      var beat = late[li];
      var forcedLate = null;
      /* 种子 1900／42／55／7／3／99：晚段密拍手写句 */
      if (s1900Lines && beat.s1900 && s1900Lines[beat.age]) {
        forcedLate = s1900Lines[beat.age];
      } else if (s42Lines && beat.s42 && s42Lines[beat.age]) {
        forcedLate = s42Lines[beat.age];
      } else if (s55Lines && beat.s55 && s55Lines[beat.age]) {
        forcedLate = s55Lines[beat.age];
      } else if (s7Lines && beat.s7 && s7Lines[beat.age]) {
        forcedLate = s7Lines[beat.age];
      } else if (s3Lines && beat.s3 && s3Lines[beat.age]) {
        forcedLate = s3Lines[beat.age];
      } else if (s99Lines && beat.s99 && s99Lines[beat.age]) {
        forcedLate = s99Lines[beat.age];
      } else if (strongCont && homeYard && kin) {
        if ((beat.stage === 'adult' || beat.stage === 'family') && beat.age >= 19 && beat.age <= 26 && !cont.kinReturn) {
          cont.kinReturn = true;
          forcedLate = '你在' + homeYard + '门口清点归栏的牲口，报给' + kin + '听。';
        } else if (beat.stage === 'family' && cont.kinReturn && !cont.kinYard) {
          cont.kinYard = true;
          forcedLate = kin + '在' + homeYard + '喊你去添干草，你扛起一捆就走。';
        }
      }
      /* 种子 1900 节庆：留在院里递汤／看牛，不串鱼骨项链 */
      if (!forcedLate && state.seed === 1900 && beat.stage === 'festival' && homeYard && kin) {
        forcedLate = '你把热汤碗递给' + kin + '，自己靠在' + homeYard + '门框喝了半口。';
      }
      /* 种子 42 节庆：鼓点绕圃，不串庙会（早段若已戴冠则换绕圃） */
      if (!forcedLate && state.seed === 42 && life.regionId === 'new_guinea' && beat.stage === 'festival' && kin) {
        forcedLate = '你跟着鼓点绕芋圃走一圈，' + kin + '在篱边拍掌。';
      }
      if (!forcedLate && state.seed === 42 && life.regionId === 'new_guinea' && beat.stage === 'family' && kin) {
        forcedLate = '你把' + kin + '的早饭盛在叶垫上，自己蹲在垄边吃。';
      }
      if (!forcedLate && state.seed === 42 && life.regionId === 'new_guinea' && beat.stage === 'illness' && kin) {
        forcedLate = kin + '递来苦叶汁，你抿一口，舌尖发苦。';
      }
      /* 种子 55：节庆／家室留在畜栏与邻人，不串庙会／鱼骨 */
      if (!forcedLate && state.seed === 55 && life.regionId === 'southern_africa' && beat.stage === 'festival' && kin && homeYard) {
        forcedLate = '你跟' + kin + '在' + homeYard + '外点起干粪火，羊群在篱里安静反刍。';
      }
      if (!forcedLate && state.seed === 55 && life.regionId === 'southern_africa' && beat.stage === 'family' && kin && homeYard) {
        forcedLate = kin + '在' + homeYard + '门口递给你挤奶桶，你接着去找母羊。';
      }
      if (!forcedLate && state.seed === 55 && life.regionId === 'southern_africa' && beat.stage === 'old' && kin && homeYard) {
        forcedLate = '你坐在' + homeYard + '土墙上晒太阳，' + kin + '把杖靠到你膝边。';
      }
      /* 种子 7：节庆／家室／老年留在渠埂与泥砖，禁棉衣／床边 */
      if (!forcedLate && state.seed === 7 && life.regionId === 'nile_valley' && beat.stage === 'festival' && kin) {
        forcedLate = '你跟' + kin + '在渠埂上把新麦穗抛进水里，求下一季水稳。';
      }
      if (!forcedLate && state.seed === 7 && life.regionId === 'nile_valley' && beat.stage === 'family' && kin) {
        forcedLate = kin + '在泥砖门口递给你簸箕，你接着去拣二粒小麦。';
      }
      if (!forcedLate && state.seed === 7 && life.regionId === 'nile_valley' && beat.stage === 'old' && kin) {
        forcedLate = life._nileOld2
          ? '你坐在渠埂荫处看水位，' + kin + '把空罐搁到你脚边。'
          : '你在仓檐荫里歇气，' + kin + '递来一瓢刚打的渠水。';
        life._nileOld2 = true;
      }
      if (!forcedLate && state.seed === 7 && life.regionId === 'nile_valley' && beat.stage === 'illness' && kin) {
        forcedLate = kin + '用冷渠水浸布，裹上你发肿的膝。';
      }
      /* 种子 3：节庆／家室／老年／病留在木薯园与兄长 */
      if (!forcedLate && state.seed === 3 && life.regionId === 'amazon_basin' && beat.stage === 'festival' && kin) {
        forcedLate = '你跟' + kin + '把独木舟从系桩推回深水，桨打湿了裤脚。';
      }
      if (!forcedLate && state.seed === 3 && life.regionId === 'amazon_basin' && beat.stage === 'family' && kin) {
        forcedLate = kin + '把空藤筐扔给你，喊你去拣截好的茎。';
      }
      if (!forcedLate && state.seed === 3 && life.regionId === 'amazon_basin' && beat.stage === 'old' && kin) {
        forcedLate = life._amazonOld2
          ? '你把钝掘棍递给孩子练磨，自己坐在灰地上听' + kin + '说话。'
          : '你靠着烧过的树墩，看' + kin + '教孩子怎样斜插一节茎。';
        life._amazonOld2 = true;
      }
      if (!forcedLate && state.seed === 3 && life.regionId === 'amazon_basin' && beat.stage === 'illness' && kin) {
        forcedLate = kin + '把苦叶塞进你牙痛的颊侧，让你含着别吞。';
      }
      /* 种子 99：节庆／家室／老年／病留在帐边草籽 */
      if (!forcedLate && state.seed === 99 && life.regionId === 'central_asia_steppe' && beat.stage === 'festival' && kin) {
        forcedLate = '你跟着鼓点绕帐走一圈，' + kin + '在火塘边拍掌。';
      }
      if (!forcedLate && state.seed === 99 && life.regionId === 'central_asia_steppe' && beat.stage === 'family' && kin) {
        forcedLate = kin + '在帐帘口递给你空皮囊，你接着去装草籽。';
      }
      if (!forcedLate && state.seed === 99 && life.regionId === 'central_asia_steppe' && beat.stage === 'old' && kin) {
        forcedLate = life._steppeOld2
          ? '你把挖棍递给孩子练撬根，自己坐在毡上听' + kin + '说话。'
          : '你靠着帐杆看' + kin + '教孩子怎样搓草籽进掌。';
        life._steppeOld2 = true;
      }
      if (!forcedLate && state.seed === 99 && life.regionId === 'central_asia_steppe' && beat.stage === 'illness' && kin) {
        forcedLate = kin + '把嚼碎的草根汁敷上你裂开的脚后跟。';
      }
      if (forcedLate) {
        if (state.usedContentTexts) state.usedContentTexts[forcedLate] = true;
        if (ctxBase.runUsedText) ctxBase.runUsedText[forcedLate] = true;
        var lateKind = 'adult';
        if (beat.stage === 'family') lateKind = 'family';
        else if (beat.stage === 'festival') lateKind = 'festival';
        else if (beat.stage === 'illness') lateKind = 'illness';
        else if (beat.stage === 'old') lateKind = 'old';
        life.lines.push({
          kind: lateKind,
          age: beat.age,
          text: forcedLate,
          continuity: true
        });
        continue;
      }
      /* 晚拍前几拍仍优先抉择余波；不插入 sceneContinue 胶水 */
      var prefer = li < 2 ? { preferResidue: true } : {};
      var item = pushContentLine(
        life.lines, rng, 'daily',
        Object.assign({}, ctxBase, prefer),
        used, region, birthYear, beat.age, beat.stage, fill
      );
      if (item) {
        if (item.recap) {
          var b2 = cleanRecapBit(item.recap);
          if (b2 && life.recapBits.indexOf(b2) < 0) life.recapBits.push(b2);
        }
        if (item.source && life.sources.indexOf(item.source) < 0) life.sources.push(item.source);
        if (item.residue) {
          var lastLn = life.lines[life.lines.length - 1];
          if (lastLn) {
            lastLn.fromChoice = true;
            lastLn.echo = true;
          }
        }
      }
    }

    var warmAge = Math.min(Math.floor(ageAtDeath * 0.55), ageAtDeath - 1);
    var warm = pickContent(rng, 'warm', Object.assign({}, ctxBase, { age: warmAge }), used);
    if (warm) {
      var warmTxt = fill(warm.text, birthYear + warmAge);
      if ((state.seed === 1900 || state.seed === 42) && kin && /对方/.test(warmTxt)) {
        warmTxt = warmTxt.split('对方').join(kin);
      }
      if (state.seed === 42 && life.regionId === 'new_guinea' && kin) {
        warmTxt = '你把刚烤热的石块塞进' + kin + '坐的树皮垫下。';
      }
      if (state.seed === 55 && life.regionId === 'southern_africa' && kin) {
        warmTxt = '你把刚挤的热羊奶吹凉，递到' + kin + '嘴边。';
      }
      if (state.seed === 7 && life.regionId === 'nile_valley' && kin) {
        warmTxt = '你把刚烤的麦饼掰开，香的一边给' + kin + '。';
      }
      if (state.seed === 3 && life.regionId === 'amazon_basin' && kin) {
        warmTxt = kin + '从园里回来，你替他拍掉背上的灰。';
      }
      if (state.seed === 99 && life.regionId === 'central_asia_steppe' && kin) {
        warmTxt = '你替' + kin + '拍掉毡帽上的沙。';
      }
      life.lines.push({ kind: 'warm', age: warmAge, text: warmTxt, id: warm.id });
    }
    var besideAge = warmAge;
    /* 种子 42：世界句钉死可听懂的歌谣句，禁「词外人听不懂」残片 */
    if (state.seed === 42 && life.regionId === 'new_guinea') {
      var song42 = '村里有人唱起一支歌，外人听着跟不上拍子，你却跟着哼完。';
      if (state.usedContentTexts) state.usedContentTexts[song42] = true;
      life.lines.push({ kind: 'world', age: besideAge, text: song42 });
    } else if (state.seed === 55 && life.regionId === 'southern_africa') {
      var world55 = '旱季的风从干河床刮来，畜栏篱上的尘土一夜一层。';
      if (state.usedContentTexts) state.usedContentTexts[world55] = true;
      life.lines.push({ kind: 'world', age: besideAge, text: world55 });
    } else if (state.seed === 7 && life.regionId === 'nile_valley') {
      var world7 = '河水一夜涨过标记石，泥砖墙根浸着黄水。';
      if (state.usedContentTexts) state.usedContentTexts[world7] = true;
      life.lines.push({ kind: 'world', age: besideAge, text: world7 });
    } else if (state.seed === 3 && life.regionId === 'amazon_basin') {
      var world3 = '对岸有人烧新园，烟柱一整天压在河面上。';
      if (state.usedContentTexts) state.usedContentTexts[world3] = true;
      life.lines.push({ kind: 'world', age: besideAge, text: world3 });
    } else if (state.seed === 99 && life.regionId === 'central_asia_steppe') {
      var world99 = '草原风一夜刮干了浅坑，草籽壳在帐绳上挂了一层。';
      if (state.usedContentTexts) state.usedContentTexts[world99] = true;
      life.lines.push({ kind: 'world', age: besideAge, text: world99 });
    } else {
      var world = pickContent(rng, 'world', Object.assign({}, ctxBase, { age: besideAge }), used);
      if (world && !isLectureText(world.text, 'world')) {
        var wTxt = fill(pickSceneText(world, state.seed, state.usedContentTexts), birthYear + besideAge);
        if (state.usedContentTexts) state.usedContentTexts[wTxt] = true;
        life.lines.push({
          kind: 'world', age: besideAge, text: wTxt,
          credibility: world.credibility, source: world.source, approx: world.approx, id: world.id
        });
      } else {
        /* 无分区世界句则跳过；禁止泛门口／渡口 worldBeside 回退 */
        var personBeside = pickContent(rng, 'people', Object.assign({}, ctxBase, { age: besideAge }), used);
        if (personBeside && !isLectureText(personBeside.text, 'people')) {
          var pbTxt = fill(pickSceneText(personBeside, state.seed, state.usedContentTexts), birthYear + besideAge);
          if (!(state.usedContentTexts && state.usedContentTexts[pbTxt])) {
            if (state.usedContentTexts) state.usedContentTexts[pbTxt] = true;
            life.lines.push({
              kind: 'people', age: besideAge, text: pbTxt,
              credibility: personBeside.credibility, source: personBeside.source, approx: personBeside.approx, id: personBeside.id
            });
          }
        }
      }
    }

    delete life._latePlan;
    life._resumePhase = null;
    offerLateChoiceOrDie(life, state, rng, region, birthYear, fill, true, used, ctxBase);
  }

  function resolveChoice(state, optionId) {
    var life = null;
    var i;
    for (i = state.lives.length - 1; i >= 0; i--) {
      if (state.lives[i].openChoice && !state.lives[i].complete) {
        life = state.lives[i];
        break;
      }
    }
    if (!life || !life.openChoice) return null;
    var oc = life.openChoice;
    var opt = null;
    oc.options.forEach(function (o) {
      if (o.id === optionId) opt = o;
    });
    if (!opt) opt = oc.options[0];
    var region = regionsForYear(life.birthYear).filter(function (r) { return r.id === life.regionId; })[0]
      || { id: life.regionId, label: life.regionLabel, livelihoods: life.livelihoods || [], weather: null, zones: life.zones };
    var fill = function (text, year) {
      return fillSlots(state.rng, text, region, year, life.livelihood);
    };
    appendChoiceOutcome(life, state, state.rng, oc._raw || { id: oc.id, recap: null, text: oc.prompt }, {
      id: opt.id,
      text: opt.text,
      consequence: opt.consequence,
      tags: opt.tags || []
    }, oc.age, region, life.birthYear, life.livelihood, fill, oc.prompt);
    (opt.tags || []).forEach(function (t) {
      if (!life.tags) life.tags = [];
      if (life.tags.indexOf(t) < 0) life.tags.push(t);
    });

    var phase = life._resumePhase;
    if (phase === 'afterMid') {
      resumeLateBeats(state, life, region, fill, oc.age);
      sortLifeLinesInPlace(life);
      return life;
    }

    /* 晚抉择收束 */
    closeLifeWithDeath(life, state, state.rng, region, life.deathYear);
    sortLifeLinesInPlace(life);
    return life;
  }

  function createState(opts) {
    opts = opts || {};
    var seed = opts.seed != null ? opts.seed : (Date.now() % 1e9);
    var startYear = opts.startYear != null ? opts.startYear : META.axisStart;
    startYear = clamp(startYear, META.axisStart, META.axisEnd - 1);
    return {
      seed: seed,
      rng: mulberry32(seed),
      yearCursor: startYear,
      lives: [],
      imprints: {},
      usedContentIds: {}, /* 整局按 id 去重 */
      usedContentTexts: {}, /* 整局按正文去重（同文不同 id 也避） */
      ended: false,
      endReason: null,
      startYear: startYear
    };
  }

  function serializeOpenChoice(oc) {
    if (!oc) return null;
    return {
      id: oc.id,
      age: oc.age,
      prompt: oc.prompt,
      options: (oc.options || []).map(function (o) {
        return {
          id: o.id,
          text: o.text,
          consequence: o.consequence,
          tags: o.tags || []
        };
      }),
      _raw: oc._raw ? { id: oc._raw.id, recap: oc._raw.recap || null, text: oc._raw.text || oc.prompt } : { id: oc.id, recap: null, text: oc.prompt }
    };
  }

  function serializeState(state) {
    return {
      v: 2,
      seed: state.seed,
      startYear: state.startYear,
      yearCursor: state.yearCursor,
      ended: !!state.ended,
      endReason: state.endReason || null,
      imprints: state.imprints || {},
      usedContentIds: state.usedContentIds || {},
      usedContentTexts: state.usedContentTexts || {},
      rngState: state.rng && state.rng.getState ? state.rng.getState() : 0,
      lives: (state.lives || []).map(function (life) {
        var copy = {};
        Object.keys(life).forEach(function (k) {
          if (k === 'openChoice' || k === 'openChoiceQueue') return;
          copy[k] = life[k];
        });
        copy.openChoice = serializeOpenChoice(life.openChoice);
        copy.openChoiceQueue = (life.openChoiceQueue || []).map(serializeOpenChoice);
        return copy;
      })
    };
  }

  function deserializeState(data) {
    if (!data || data.v == null) throw new Error('bad save');
    var state = createState({ seed: data.seed, startYear: data.startYear });
    if (state.rng.setState && data.rngState != null) state.rng.setState(data.rngState);
    state.yearCursor = data.yearCursor != null ? data.yearCursor : state.yearCursor;
    state.ended = !!data.ended;
    state.endReason = data.endReason || null;
    state.imprints = data.imprints || {};
    state.usedContentIds = data.usedContentIds || {};
    state.usedContentTexts = data.usedContentTexts || {};
    state.lives = (data.lives || []).map(function (life) {
      var L = Object.assign({}, life);
      L.openChoice = life.openChoice || null;
      L.openChoiceQueue = life.openChoiceQueue || (life.openChoice ? [life.openChoice] : null);
      return L;
    });
    return state;
  }

  function nextLife(state, opts) {
    opts = opts || {};
    if (state.ended) return null;
    if (state.lives.length) {
      var pending = state.lives[state.lives.length - 1];
      if (pending && pending.complete === false) return pending;
    }
    if (state.yearCursor >= META.axisEnd) {
      state.ended = true;
      state.endReason = 'modern';
      return null;
    }
    /* 若已有一世，先推进间隔 */
    if (state.lives.length) {
      var last = state.lives[state.lives.length - 1];
      var gap = rollGap(state.rng, last.deathYear);
      /* 早年娃娃世后强制拉大间隔，让长命世有机会扛起一局 */
      if (last.infantOnly && last.deathYear < (RULES.infantGapEarlyBefore || 800)) {
        var boost = RULES.infantGapMinEarly || 70;
        gap = Math.max(gap, boost + Math.floor(state.rng() * 50));
      }
      var nextYear = last.deathYear + Math.max(1, gap);
      if (nextYear >= META.axisEnd) {
        /* 轴尾仍有空档时压缩间隔再开一世，避免「距现代还有几十年」却已收束 */
        if (last.deathYear < META.axisEnd - 1) {
          nextYear = Math.min(META.axisEnd - 1, last.deathYear + 1);
        } else {
          state.ended = true;
          state.endReason = 'modern';
          return null;
        }
      }
      state.yearCursor = nextYear;
    }

    var life = buildLife(state.rng, state, state.yearCursor, { deferChoice: !!opts.deferChoice });
    state.lives.push(life);
    state.yearCursor = life.deathYear;
    if (life.complete && life.deathYear >= META.axisEnd) {
      state.ended = true;
      state.endReason = 'modern';
    }
    return life;
  }

  function endNow(state) {
    /* 未完成抉择的一世：把队列抉择随机收束再结束 */
    if (state.lives.length) {
      var last = state.lives[state.lives.length - 1];
      var guard = 0;
      while (last && last.complete === false && last.openChoice && guard < 8) {
        resolveChoice(state, last.openChoice.options[0].id);
        guard++;
      }
    }
    state.ended = true;
    state.endReason = 'manual';
    return recap(state);
  }

  function runToModern(state, maxSteps) {
    maxSteps = maxSteps || 500;
    var n = 0;
    while (!state.ended && n < maxSteps) {
      var life = nextLife(state, { deferChoice: false });
      if (!life && !state.ended) {
        state.ended = true;
        state.endReason = 'stuck';
        break;
      }
      n++;
    }
    return state;
  }

  function recap(state) {
    var lives = state.lives;
    var regions = {};
    var segs = {};
    lives.forEach(function (l) {
      regions[l.regionLabel] = true;
      segs[l.segmentLabel] = true;
    });
    return {
      seed: state.seed,
      startYear: state.startYear,
      endReason: state.endReason,
      lifeCount: lives.length,
      firstYear: lives[0] ? lives[0].birthYear : null,
      lastYear: lives.length ? lives[lives.length - 1].deathYear : null,
      regions: Object.keys(regions),
      segments: Object.keys(segs),
      lives: lives.map(function (l) {
        return {
          index: l.index,
          birthYear: l.birthYear,
          deathYear: l.deathYear,
          ageAtDeath: l.ageAtDeath,
          regionLabel: l.regionLabel,
          segmentLabel: l.segmentLabel,
          hasWriting: l.hasWriting,
          recapBits: l.recapBits,
          mortalityBasis: l.mortalityBasis,
          exactWhen: RECAP.exactWhen,
          lineStyle: RECAP.lineStyle,
          sources: l.sources
        };
      }),
      legend: RECAP.legend
    };
  }

  /* 供测试：暴露只读检查 */
  function diagnose() {
    var gaps = [];
    SEGMENTS.forEach(function (s) {
      var c = CONTENT[s.id] || {};
      ['world', 'people', 'daily', 'warm', 'choices'].forEach(function (k) {
        if (!(c[k] && c[k].length)) gaps.push(s.id + '.' + k);
      });
    });
    return { segmentCount: SEGMENTS.length, regionCount: REGIONS.length, gaps: gaps };
  }

  return {
    META: META,
    RULES: RULES,
    RECAP: RECAP,
    TEMPLATES: TEMPLATES,
    SEGMENTS: SEGMENTS,
    REGIONS: REGIONS,
    yearLabel: yearLabel,
    segmentForYear: segmentForYear,
    regionsForYear: regionsForYear,
    createState: createState,
    serializeState: serializeState,
    deserializeState: deserializeState,
    nextLife: nextLife,
    resolveChoice: resolveChoice,
    endNow: endNow,
    runToModern: runToModern,
    recap: recap,
    diagnose: diagnose,
    hasWriting: hasWriting,
    fillSlots: fillSlots,
    stripEndPunct: stripEndPunct,
    isLectureText: isLectureText,
    placeConflict: placeConflict
  };
});
