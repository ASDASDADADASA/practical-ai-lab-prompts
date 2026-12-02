#!/usr/bin/env node
/* 厚内容生成：种子词库 + 受控扩写 → content.fill.generated.js */
'use strict';

var fs = require('fs');
var path = require('path');
var TL = require('./timeline.data.js');
var forage = require('./seeds_forage_fish.js');
var farm = require('./seeds_farm_classic.js');
var island = require('./seeds_choices_island.js');
var stages = require('./seeds_stages_extra.js');
var choicesExtra = require('./seeds_choices_extra.js');
var worldPad = require('./seeds_world_people_pad.js');
var worldLived = require('./seeds_world_lived.js');
function isLectureLine(t) {
  t = String(t || '');
  /* 通史字幕腔：禁止「你听见——…」伪现场 */
  if (/你听见——/.test(t)) return true;
  if (/你|听见|看见|门口|夜里|井边|渡口|站台|巷|鞋|碗|袋|绳|灯芯|薯窖|淡水罐/.test(t)) return false;
  return /综述|通史|政治局面|见于正史|见于纪传|见于铭文|格局|传统可见|起讫|具体年代宽估|已有灌溉|存在新石器|进入繁荣|文书与神庙|宫殿经济|礼器与高等级|牧农渔猎生活延续|航海贸易更活跃|逐渐更常见|文字材料开始增多|改变.*格局|进入希伯来|成为东西方|通史写作|扩张至更大|豪强与边防|连接南亚|传播并引发|人群生活延续|行政与信仰|战事与人口|长期对峙|进入更复杂|更广传播|大规模人群迁徙|崩溃改变|城市文明持续|贸易联系加强/.test(t);
}

/* 第三人称旁白 → 贴身动作／看见；禁止再贴「你听见——」字幕 */
function asLivedBeside(text) {
  var t = String(text || '').replace(/[。．]+$/g, '').trim();
  if (!t) return null;
  if (/你听见——/.test(t)) t = t.replace(/^你听见——/, '');
  if (/^你/.test(t) || /你把|你看见|你听见[^—－]|你在|你用|你去|你蹲|你路过|你帮|你跟着/.test(t)) {
    return t + '。';
  }
  return null;
}

/* 真人句必须已是「你」贴身动作；旁白／讲义（你未必…）直接丢弃 */
function asYouPeople(text) {
  var t = String(text || '').replace(/[。．]+$/g, '').trim();
  if (!t) return null;
  if (!/你/.test(t)) return null;
  if (/你未必|你听说过|泥板上有|见于正史|通史/.test(t)) return null;
  if (!/你把|你帮|你替|你蹲|你听|你跟|你给|你扶|你递|你拍|你数|你刮|你接|你让|你站|你用|你捏|你看见|你听见|你伸手|你侧身|你低头|你抬手|你退半步/.test(t)) {
    return null;
  }
  return t + '。';
}
var eraFlavor = require('./seeds_era_flavor.js');
var hand = require('./seeds_handcrafted.js');
var handX = require('./seeds_handcraft_extra.js');
var handCells = require('./seeds_handcraft_cells.js');
var zoneBanks = require('./seeds_zone_banks.js');
var peopleRegion = require('./seeds_people_region.js');
var peopleRegionMeta = require('./seeds_people_region_meta.js');
var childhoodEra = require('./seeds_childhood_era.js');
var choicesNovel = require('./seeds_choices_novel.js');
var choiceResidue = require('./seeds_choice_residue.js');
var expand = require('./expand_phrases.js');
/* mega 降为可选尾随；默认不用，改走手写细胞 */

var FORAGE_LIV = ['forage', 'fish', 'herd', 'garden', 'island'];
var FARM_LIV = ['farm', 'garden'];
var LEAK_RE = /田埂|麦收|织布|守铺|油灯|工牌|车间|上工|教室|饭盒|西红柿|番茄/;
var AWKWARD_RE = /汤掖好|被角又热|被角倒掉|被角移远|被角重新灌满|汤倒掉|汤移远|汤重新灌满|宽估并置|无名的手艺|放回原处。$/;
var FESTIVAL_LEAK_RE = /重阳|端午|春节|元宵|寿面|龙灯|月饼|粽子|清明扫墓|福字|春联|对联|年夜饭|腊八/;
var CHILD_LEAK_RE = /铁件|铁砧|风箱|车床|工牌|车间|电报|收音机|煤油|马掌|竹筹|火漆|算盘|文书|竹马|私塾|春联|福字|科举|衙门|账簿/;
/* 暖意全局池：去掉旧大陆市井器物，避免极地/非洲/美洲暖句串算盘竹筹 */
var WARM_LEAK_RE = /算盘|竹筹|火漆|福字|春联|科举|诏书|驰道|衙门|油灯|煤油灯|工牌|车间|账簿|盐引|漕船|驿站/;
/* 农耕通用池去掉旧大陆市井器物；这些只留在 zone-gated 的 classic */
var EAST_OBJ_RE = /算盘|竹筹|火漆|福字|春联|科举|诏书|驰道|衙门|工牌|车间/;

function scrub(arr) {
  return (arr || []).filter(function (s) {
    return s && !LEAK_RE.test(s) && !AWKWARD_RE.test(s);
  });
}

function approx(text, range, basis, recap, zones) {
  var o = { text: text, credibility: 'approx', approx: { range: range, basis: basis } };
  if (recap) o.recap = recap;
  if (zones && zones.length) o.when = { zones: zones };
  return o;
}
function fact(text, source, recap, zones) {
  var o = { text: text, credibility: 'fact', source: source };
  if (recap) o.recap = recap;
  if (zones && zones.length) o.when = { zones: zones };
  return o;
}
function personApprox(text, range, basis, zones) {
  var o = { text: text, credibility: 'approx', approx: { range: range, basis: basis } };
  if (zones && zones.length) o.when = { zones: zones };
  return o;
}
function personFact(text, source, zones) {
  var o = { text: text, credibility: 'fact', source: source };
  if (zones && zones.length) o.when = { zones: zones };
  return o;
}

function inferZones(text) {
  var hits = [];
  if (/黄河|长江|中国|汉|唐|宋|明|清|孔子|秦|甲骨|两《唐书》|汴河|临安|景德镇|朝鲜|日本|新罗|周室|晋室|武德|贞观|安史|武帝|司马迁|东汉|三国|扫盲|下岗|传呼|网吧|核酸|外卖|骑手|乾隆|绳文|鎌倉/.test(text)) hits.push('east_asia');
  if (/两河|尼罗|埃及|安纳托利亚|东地中海|西亚|希伯来|阿拉伯|伊斯兰|萨珊|阿拔斯|巴格达|香料|红海/.test(text)) hits.push('near_east');
  if (/希腊|罗马|欧洲|凯尔特|查理曼|西欧|意大利|拜占庭|基督/.test(text)) hits.push('europe');
  if (/安第斯|美洲|玛雅|亚马孙|北美|加勒比|银矿/.test(text)) hits.push('americas');
  if (/西非|萨赫勒|东非|非洲|埃塞俄比亚|马达加斯加/.test(text)) hits.push('africa');
  if (/太平洋|澳大|塔斯马尼亚|新几内亚|东南亚海域|印度洋|海船|季风/.test(text)) hits.push('oceania');
  if (/草原|突厥|柔然|中亚|丝路|贵霜|牧道|牧群/.test(text)) hits.push('steppe');
  if (/印度河|南亚|孔雀|印度次大陆/.test(text)) hits.push('south_asia');
  if (/北极/.test(text)) hits.push('arctic');
  if (/东南亚大陆|东南亚群岛|越南|高棉/.test(text)) hits.push('se_asia');
  if (/环礁|舷外|椰壳|波利尼西亚/.test(text)) hits.push('pacific');
  if (!hits.length) hits.push('global');
  return hits;
}

function inferRegions(text) {
  var hits = [];
  if (/黄河中下游|周室|甲骨|孔子|秦始皇|汉武帝|司马迁|汴河|长安|科举|藩镇|驿路/.test(text)) hits.push('yellow_river');
  if (/长江下游|长江中下游|临安|景德镇|运河纤夫/.test(text)) hits.push('yangtze');
  if (/西南山地/.test(text)) hits.push('sw_china_hills');
  if (/乾隆|清高宗|扫盲|下岗|传呼|网吧|核酸|外卖/.test(text)) {
    hits.push('yellow_river', 'yangtze', 'sw_china_hills');
  }
  if (/日本列岛|绳文|鎌倉|江户|奈良/.test(text)) hits.push('japan_arch');
  if (/朝鲜半岛|高丽|新罗/.test(text)) hits.push('korea_pen');
  if (/安第斯/.test(text)) hits.push('andes');
  if (/中部美洲|玛雅|玉米仓/.test(text)) hits.push('mesoamerica');
  if (/亚马孙/.test(text)) hits.push('amazon_basin');
  if (/北美林地/.test(text)) hits.push('na_woodland');
  if (/拉丁美洲/.test(text)) {
    hits.push('andes', 'mesoamerica', 'amazon_basin', 'caribbean');
  }
  if (/加勒比/.test(text)) hits.push('caribbean');
  if (/两河|楔形/.test(text)) hits.push('mesopotamia');
  if (/尼罗/.test(text)) hits.push('nile_valley');
  if (/印度河/.test(text)) hits.push('indus');
  if (/爱琴|希腊城邦/.test(text)) hits.push('aegean');
  if (/马达加斯加/.test(text)) hits.push('madagascar');
  if (/塔斯马尼亚/.test(text)) hits.push('tasmania');
  if (/新几内亚/.test(text)) hits.push('new_guinea');
  if (/澳大利亚干旱/.test(text)) hits.push('australia_arid');
  if (/萨赫勒/.test(text)) hits.push('sahel');
  if (/西非森林/.test(text)) hits.push('west_africa_forest');
  if (/东非裂谷/.test(text)) hits.push('east_africa_rift');
  if (/伊朗高原|波斯/.test(text)) hits.push('iran_plateau');
  if (/安纳托利亚/.test(text)) hits.push('anatolia');
  if (/东地中海/.test(text)) hits.push('levant');
  return hits;
}

function ensureZones(item) {
  item.when = item.when || {};
  if (!item.when.zones || !item.when.zones.length) {
    item.when.zones = inferZones(item.text || '');
  }
  if (!item.when.regions || !item.when.regions.length) {
    var regs = inferRegions(item.text || '');
    if (regs.length) item.when.regions = regs;
  }
  return item;
}

/* —— 世界层加厚（每段 ≥6） —— */
var WORLD = {
  s01: [
    approx('两河与尼罗一带已有灌溉与城邑聚落传统（年代宽估）', '约前四千纪后半至前三千纪', '古代近东考古与通史综述'),
    approx('黄河与长江流域存在新石器晚期至青铜早期聚落', '约前三千纪', '中国新石器—青铜考古综述'),
    approx('撒哈拉以南与澳大拉西亚许多地区已有人群活动，但少同期本地文字', '至少约前三千纪已有人在场', '全球史前人口分布综述'),
    approx('安第斯与中部美洲高地已有驯化与村落生活', '约前三千纪', '美洲农业起源综述'),
    approx('欧亚草原上牧猎移动已构成长距离接触通道', '约前三千纪', '欧亚草原考古综述'),
    approx('太平洋岛屿航海定居在不同岛链上陆续发生（具体年代宽估）', '约前三千纪起陆续', '太平洋史前航海研究综述')
  ],
  s02: [
    approx('印度河流域城市文化进入繁荣阶段（起讫年有争议）', '约前2600–前1900前后', '印度河文明考古综述'),
    approx('两河流域城邦文书与神庙经济记录增多', '约前两千纪前半', '楔形文书传统综述'),
    approx('爱琴海区域出现早期宫殿经济迹象', '约前两千纪', '爱琴考古综述'),
    approx('黄河流域青铜礼器与高等级墓葬传统可见', '约前两千纪', '中国青铜时代考古综述'),
    approx('西非森林与萨赫勒带人群的牧农渔猎生活延续', '约前两千纪', '西非史前考古综述'),
    approx('北美林地与亚马孙流域人群活动延续，少拼音文字传统', '约前两千纪', '美洲史前综述')
  ],
  s03: [
    approx('安纳托利亚与东地中海沿岸城邦网络更密', '约前两千纪中叶', '古代近东政治地理综述'),
    approx('欧亚草原牧群移动路线成为长距离交流通道', '约前两千纪', '欧亚草原考古综述'),
    approx('中部美洲高地农作物驯化与村落生活延续', '约前两千纪', '中美洲农业起源综述'),
    approx('南亚次大陆北部政治体与城市传统发展', '约前两千纪中后叶', '早期南亚史综述'),
    approx('埃及新王国时期的远征与神庙经济见于铭文传统', '约前两千纪后半', '埃及学综述'),
    approx('日本列岛绳文生活传统仍以渔猎园圃为主', '约前两千纪', '日本史前考古综述')
  ],
  s04: [
    approx('东地中海晚青铜国家体系出现动荡与重组', '约前1200前后数十年', '晚青铜崩溃研究综述'),
    approx('黄河流域青铜礼制与高等级墓葬传统可见', '约前两千纪后半至前一千纪初', '中国青铜时代考古综述'),
    approx('西非与萨赫勒带人群的牧农生活延续，少同期本地文字', '约前一千纪初已有人在场', '西非史前考古综述'),
    approx('意大利半岛与西地中海航海贸易更活跃', '约前一千纪初', '地中海史前—早期历史综述'),
    approx('阿拉伯半岛南缘香料贸易路线见于后世追述', '约前一千纪', '红海—阿拉伯贸易史综述'),
    approx('塔斯马尼亚与澳大利亚干旱区人群生活延续', '约前一千纪', '澳大拉西亚史前综述')
  ],
  s05: [
    approx('铁器在西亚—地中海—南亚等多地逐渐更常见', '约前一千纪前半', '早期铁器时代综述'),
    approx('黄河流域列国文字材料开始增多', '约前一千纪中叶前后', '中国古文字学通论'),
    approx('安第斯山地聚落与驯化传统延续', '约前一千纪', '安第斯考古综述'),
    approx('希腊城邦制度与殖民活动改变爱琴—南意大利格局', '约前8–前6世纪', '古希腊史通论'),
    approx('以色列—犹大等地的历史记忆进入希伯来圣经传统写定过程', '约前一千纪中叶', '圣经史学与考古对话综述；细节多争议'),
    approx('中亚绿洲城镇成为东西方货物中转点', '约前一千纪', '丝路前史综述')
  ],
  s06: [
    fact('周室东迁后，黄河中下游进入列国并立的政治局面。', '《史记·周本纪》'),
    approx('地中海东部城邦与殖民活动活跃', '约前8–前5世纪', '古希腊史通论'),
    approx('伊朗高原政治体扩张影响西亚格局', '约前6–前4世纪', '阿契美尼德史综述'),
    fact('孔子讲学与弟子传统见于早期儒家文献。', '《史记·孔子世家》等'),
    approx('印度次大陆思想流派并立（具体师承年代常有争议）', '约前6–前4世纪', '早期印度思想史综述'),
    approx('凯尔特等欧洲人群的物质文化分布更清晰于考古', '约前一千纪中叶', '欧洲铁器时代考古综述')
  ],
  s07: [
    fact('秦始皇二十六年，秦完成统一秩序的记载见于正史。', '《史记·秦始皇本纪》'),
    approx('马其顿亚历山大东征改变西亚—中亚短时段政治地图', '约前334–前323', '古希腊史学传统与现代军政史综述'),
    approx('南亚孔雀王朝等大型政治体出现（起讫细节有争议）', '约前4–前2世纪', '早期印度史综述'),
    fact('汉武帝时期的制度与开边见于《汉书》。', '《汉书·武帝纪》'),
    approx('罗马共和国晚期到早期帝制的扩张改变地中海政治', '约前2–前1世纪', '罗马史通论'),
    approx('丝绸之路绿洲城镇承担长距离贸易', '约前2世纪以降', '丝路史综述')
  ],
  s08: [
    fact('司马迁通史写作的志向见于其自序传统。', '《史记·太史公自序》'),
    approx('地中海罗马政治体扩张至更大范围', '约前1世纪至公元1世纪', '罗马史通论'),
    approx('东汉豪强与边防压力见于纪传', '约1–2世纪', '《后汉书》及相关研究'),
    approx('贵霜等中亚政治体连接南亚与内陆亚洲', '约1–3世纪', '中亚古代史综述'),
    approx('基督教在罗马帝国境内传播并引发政策反复', '约1–3世纪', '早期教会史综述'),
    approx('萨赫勒与东非裂谷带人群生活延续，文字材料仍稀', '约1–2世纪', '非洲早期历史综述')
  ],
  s09: [
    approx('帝国边缘与内地同时出现行政与信仰的新组合', '约2–3世纪', '古典晚期史综述'),
    approx('中国东汉末至三国的战事与人口流动见于史籍', '约2–3世纪', '《三国志》及相关纪传'),
    approx('萨珊与罗马东境长期对峙', '约3世纪', '晚期古代近东史综述'),
    approx('玛雅等中部美洲城市文明进入更复杂阶段（具体王朝名慎用）', '约3–4世纪', '中美洲古典期考古综述'),
    approx('佛教沿陆海通道在亚洲更广传播', '约2–4世纪', '佛教传播史综述'),
    approx('北极沿岸与北美林地人群生活延续', '约2–3世纪', '北美北极考古综述')
  ],
  s10: [
    approx('欧亚多地出现大规模人群迁徙与政权更迭', '约4–5世纪', '民族迁徙时代综述'),
    fact('晋室南渡后的江左政权更迭见于正史。', '《晋书》相关本纪'),
    approx('西罗马传统政治中心的崩溃改变西欧权力格局', '约5世纪', '晚期古代—中世纪早期史综述'),
    approx('中部美洲古典城市文明持续', '约4–6世纪', '中美洲考古综述'),
    approx('柔然—突厥前史等草原政治体互动见于汉文史籍侧写', '约5世纪', '内蒙古—中亚关系史综述；名称与边界多争议'),
    approx('埃塞俄比亚高原与红海贸易联系加强', '约5–6世纪', '东北非古代史综述')
  ],
  s11: [
    approx('阿拉伯半岛兴起的政治—信仰扩张迅速改变西亚北非地图', '约7世纪', '早期伊斯兰史综述'),
    fact('唐高祖武德至太宗贞观年间的制度与开边见于两《唐书》。', '《旧唐书》《新唐书》本纪'),
    approx('青藏高原与周边政权互动见于汉藏两侧记载', '约7世纪', '唐蕃关系研究综述'),
    approx('拜占庭在丧失大片东方行省后重组防务', '约7世纪', '拜占庭史综述'),
    approx('新罗等朝鲜半岛政权与唐交往密切', '约7世纪', '东亚古代关系史综述'),
    approx('西非林缘社会复杂化，外部记载仍有限', '约7世纪', '西非早期国家研究综述')
  ],
  s12: [
    approx('印度洋与东南亚海域贸易网络更密', '约8–9世纪', '印度洋贸易史综述'),
    fact('安史之乱及其后续藩镇格局见于两《唐书》。', '《旧唐书·肃宗纪》等'),
    approx('查理曼帝国的短暂整合影响西欧政治记忆', '约8–9世纪', '中世纪早期西欧史综述'),
    approx('阿拔斯时代巴格达等城市成为翻译与学术中心之一', '约8–9世纪', '伊斯兰黄金时代史学综述'),
    approx('渤海等东北亚政权见于多方记载', '约8–9世纪', '东北亚古代史综述'),
    approx('波利尼西亚远端岛屿定居过程仍在继续（年代宽估）', '约8–10世纪', '太平洋史前年代学研究')
  ],
  s13: [
    fact('北宋建立与文官体制强化见于《宋史》。', '《宋史·太祖纪》'),
    approx('西亚—中亚的大型伊斯兰王朝并立', '约10–11世纪', '中世纪伊斯兰世界通史'),
    approx('日本列岛王朝国家与地方社会并行', '约10–11世纪', '日本古代中世史通论'),
    approx('基辅罗斯等东欧政治体接受拜占庭影响下的基督教', '约10世纪', '东欧中世纪史综述'),
    approx('西非加纳等贸易政治体见于阿拉伯地理书传统', '约10–11世纪', '西非中世纪史综述'),
    approx('欧洲城堡与骑士军事社会成形', '约10–11世纪', '中世纪西欧社会史综述')
  ],
  s14: [
    fact('北宋末至南宋初的战事与迁都见于《宋史》。', '《宋史·钦宗纪》《宋史·高宗纪》'),
    approx('西欧城市与大学开始更常见于记载', '约12世纪', '欧洲中世纪城市史综述'),
    approx('东南亚大陆碑铭国家与水稻平原社会', '约12世纪', '东南亚古代史综述'),
    approx('十字军运动造成地中海东岸反复易手', '约12世纪', '十字军史综述'),
    approx('朱熹等理学建构影响东亚士人世界', '约12世纪', '宋明理学史综述'),
    approx('马里等西非政治体的贸易财富见于外部旅行记述传统', '约13世纪前夜', '西非中世纪史综述')
  ],
  s15: [
    approx('蒙古政治体的扩张改变欧亚多个区域的短时段统治', '约13世纪', '蒙元史与世界史综述'),
    fact('元世祖朝的统一与制度见于《元史》。', '《元史·世祖纪》'),
    approx('东非海岸贸易城镇见于阿拉伯旅行记载传统', '约13世纪', '斯瓦希里海岸史综述'),
    approx('德里苏丹国等南亚伊斯兰政权扩张', '约13世纪', '中世纪南亚史综述'),
    approx('西欧经院哲学与哥特建筑同期繁荣', '约13世纪', '欧洲高中世纪文化史综述'),
    approx('日本鎌倉体制下武家政治确立', '约13世纪', '日本中世史通论')
  ],
  s16: [
    approx('欧亚多地经历气候异常、瘟疫与人口波动（因果复杂）', '约14世纪', '中世纪晚期危机研究综述'),
    fact('明太祖建国及相关制度见于《明史》。', '《明史·太祖纪》'),
    approx('西非大型政治体与跨萨赫勒贸易', '约14世纪', '西非中世纪史综述'),
    approx('奥斯曼在安纳托利亚与巴尔干扩张', '约14世纪', '奥斯曼早期史综述'),
    approx('欧洲文艺复兴在若干城市萌芽', '约14世纪', '文艺复兴史学综述'),
    approx('马加帕希特等爪哇强权影响群岛贸易', '约14世纪', '东南亚海上史综述')
  ],
  s17: [
    approx('跨大西洋航行开始把美洲与欧非贸易缠在一起', '约15世纪末叶', '大航海时代综述'),
    fact('明成祖迁都北京及相关工程见于《明史》。', '《明史·成祖纪》'),
    approx('印刷术在东亚与欧洲各自路径上改变文本传播', '约15世纪', '书籍史综述'),
    approx('君士坦丁堡易手改变东地中海政治象征', '约15世纪中叶', '晚期拜占庭—奥斯曼史综述'),
    approx('葡萄牙沿非洲海岸建立停靠点网络', '约15世纪', '葡萄牙扩张史综述'),
    approx('朝鲜王朝的科举与两班社会秩序延续', '约15世纪', '朝鲜时代史综述')
  ],
  s18: [
    approx('美洲、非洲与欧亚的强制迁徙与殖民统治造成长期断裂', '约16世纪', '早期近代全球史综述'),
    fact('明朝中后期的海禁、开海反复见于《明史》与实录传统。', '《明史》食货、外国等相关志传'),
    approx('日本列岛政治统一进程加速', '约16世纪后半', '日本战国—织丰期研究综述'),
    approx('宗教改革分裂西欧教会权威', '约16世纪', '宗教改革史综述'),
    approx('莫卧儿帝国在南亚北部扩张', '约16世纪', '莫卧儿史综述'),
    approx('俄罗斯越过乌拉尔向西伯利亚推进', '约16世纪末叶', '俄罗斯扩张史综述')
  ],
  s19: [
    fact('清朝入关及随后的制度调整见于《清史稿》等。', '《清史稿》本纪、志'),
    approx('大西洋奴隶贸易规模在统计估算上达到高峰期之一', '约17–18世纪之交前后', '奴隶贸易数量史研究'),
    approx('科学学会与仪器观测在欧洲城市更常见', '约17世纪', '科学革命史学综述'),
    approx('德川幕府确立日本锁国体制的基本框架', '约17世纪', '江户时代史通论'),
    approx('荷兰等公司国家在印度洋—东南亚争贸易据点', '约17世纪', '公司殖民史综述'),
    approx('三十年战争重创中欧人口与城镇', '约17世纪前半', '欧洲战争社会史综述')
  ],
  s20: [
    approx('启蒙写作与革命政治在大西洋两岸互相激荡', '约18世纪', '大西洋革命研究综述'),
    fact('乾隆朝的人口与垦殖压力常见于清实录与研究传统。', '《清高宗实录》及相关经济史综述'),
    approx('工业革命在部分地区改变纺织与动力方式', '约18世纪后半', '经济史综述；地区极不均衡'),
    approx('美国独立战争与宪法实验', '约18世纪后半', '早期美国史综述'),
    approx('法国大革命改写欧洲政治词汇', '约18世纪末叶', '法国大革命史学综述'),
    approx('太平洋测绘航行把更多岛群画进欧洲海图', '约18世纪', '航海探险史综述；须避免殖民贬称')
  ],
  s21: [
    approx('蒸汽动力与铁路开始改变少数地区的旅行与货运', '约1800–1850', '交通史综述'),
    fact('鸦片战争及随后条约见于清季史料与研究。', '《筹办夷务始末》等'),
    approx('拉丁美洲多数地区结束伊比利亚殖民统治的形式', '约19世纪前数十年', '拉丁美洲独立运动史综述'),
    approx('废奴运动在大西洋世界取得法律进展（各地不一）', '约1800–1850', '废奴史综述'),
    approx('拿破仑战争重绘欧洲边界后经维也纳体系约束', '约1800–1815前后', '拿破仑时代史综述'),
    approx('埃及穆罕默德·阿里的改革尝试', '约19世纪前半', '近东近代史综述')
  ],
  s22: [
    fact('太平天国战争造成长江流域巨大破坏，见于清季记载。', '《清史稿》及相关方志、研究'),
    approx('帝国主义瓜分与不平等条约网络扩展到更多地区', '约1850–1900', '帝国主义史综述'),
    approx('细菌学说开始改变部分城市的医疗与公共卫生实践', '约19世纪后半', '医学史综述'),
    approx('明治维新迅速改造日本制度与工业', '约1868以降', '日本近代史通论'),
    approx('美国内战与奴隶制的法律终结', '约1861–1865', '美国内战史综述'),
    approx('第二次工业革命中的电力与化工改变部分城市生活', '约19世纪末叶', '技术史综述')
  ],
  s23: [
    fact('辛亥革命终结清朝统治，见于民初文献与研究。', '《临时政府公报》等'),
    fact('1914年欧洲大战爆发，战火随后扩大。', '各国宣战文书与一战史档案传统'),
    fact('1937年起中国全面抗战，苦难遍及南北。', '中国抗战史综述与档案'),
    fact('1929年华尔街崩溃引发全球性萧条。', '经济史档案与研究综述'),
    approx('非殖民化思想与民族主义运动在亚非更广传播', '约1900–1945', '反殖民运动史综述'),
    fact('1939年欧洲再度陷入大战。', '二战史档案传统')
  ],
  s24: [
    fact('1945年第二次世界大战结束。', '盟军受降文件与战后史综述'),
    fact('中华人民共和国成立。', '1949年开国文献'),
    approx('去殖民化浪潮使亚洲非洲大批新国家出现', '约1945–1970s', '去殖民化史综述'),
    approx('冷战把世界分成对峙的军事与意识形态阵营', '约1947–1970s', '冷战史综述'),
    approx('绿色革命改变部分地区的粮食产量', '约1960s–1970s', '农业史综述'),
    fact('人类首次登陆月球。', 'NASA 任务记录与报道传统')
  ],
  s25: [
    approx('集装箱航运与电子通信改变长距离协作节奏', '约1980–2000', '全球化经济史综述'),
    fact('中国开始改革开放。', '中共十一届三中全会公报等'),
    approx('互联网从研究网络进入更广泛的民用', '约1990年代', '互联网史综述'),
    fact('苏联解体。', '1991年相关法律与国际承认文件传统'),
    approx('艾滋病流行改变全球公共卫生议程', '约1980–2000', '医学社会史综述'),
    approx('世界贸易组织扩大贸易规则覆盖面', '约1995前后', '国际贸易体制史综述')
  ],
  s26: [
    approx('智能手机与移动网络成为许多城市的日常基础设施', '约2010年代', '数字媒介史综述'),
    fact('2020年起新冠疫情在全球暴发并改变出入与照护方式。', 'WHO 相关通报与各国防疫文献'),
    approx('气候记录频频刷新高温统计', '约2000–2026', 'IPCC 与气象机构统计口径'),
    approx('社交媒体平台重塑新闻与社交传播', '约2010年代', '媒介史综述'),
    fact('中国加入世界贸易组织后的贸易扩张见于官方统计与研究。', '海关与商务部统计公报等'),
    approx('可再生能源成本下降改变部分国家的电力结构', '约2010–2026', '能源转型研究综述')
  ]
};

var PEOPLE = {
  s01: [personApprox('你听说过会开渠的人的名字，可没有人写下来。', '早于本地书写传统', '口述与考古不能还原具体个人'), personApprox('村里提起一位能观星定播种的长辈，只剩称呼。', '约前三千纪宽估', '无同期人名录'), personApprox('外路商人留下的只是几枚陌生样式的珠子。', '年代宽估', '物质交流不能还原其人姓名'), personApprox('接生的人只被叫作“会这件事的人”。', '约前三千纪', '无名专职者'), personApprox('守火的人一夜换三班，谁也不题姓。', '约前三千纪', '无姓氏社会常见'), personApprox('孩子都能跟着学的掘棍手法，发明者早被忘掉。', '约前三千纪', '技术匿名')],
  s02: [personApprox('神庙泥板上有一批司书的名字，你未必撞见其中任一位。', '约前两千纪', '楔形文书人名传统'), personApprox('有人会烧一种特别薄的陶，却没留下自己的名字。', '约前两千纪', '手工业者匿名'), personApprox('牧场上的带头人靠口令管牲口，不靠文书。', '约前两千纪', '无文字牧区常见'), personApprox('渡口的老人能凭水声判断涨落。', '约前两千纪', '地方知识持有者'), personApprox('背上纹样的商人只在旱季出现。', '约前两千纪', '季节性贸易者'), personApprox('学徒把手烫出泡，师傅只教手法不留名。', '约前两千纪', '手工业匿名')],
  s03: [personApprox('渡口的摆渡人比任何王的名字都更常被提起。', '约前两千纪中叶', '地方社会常识'), personApprox('有个会治骨伤的人，报酬用粮食结算。', '约前两千纪', '医疗史中的无名者'), personApprox('夜里守火的人换过好几班，谁也说不清姓。', '约前两千纪', '无姓氏社会常见'), personApprox('会唱行路歌的人换酒喝，歌比人长久。', '约前两千纪', '口传传统'), personApprox('两地之间跑腿的信使脚底有厚茧。', '约前两千纪', '早期通信者'), personApprox('盐工把盐块背到天黑才歇。', '约前两千纪', '资源采集劳动')],
  s04: [personApprox('沿海有人记得“海上来的人”把港口烧过，细节对不上。', '约前1200前后', '晚青铜动荡的地方记忆形态'), personApprox('青铜作坊的学徒把手烫出泡，师傅只教手法。', '约前一千纪初', '手工业匿名'), personApprox('高原上的向导靠地貌认路，地图是后来的事。', '约前一千纪初', '无文字导航传统'), personApprox('修船的人闻得出木料是否蛀空。', '约前一千纪初', '航海手工业'), personApprox('边境集市上有个会说两种话的中间人。', '约前一千纪初', '双语掮客'), personApprox('守粮窖的人夜里不睡死。', '约前一千纪初', '仓储管理')],
  s05: [personApprox('铁匠铺的学徒一天到晚拉风箱，外面的人只叫他小名。', '约前一千纪前半', '早期铁器时代社会常识'), personApprox('会唱长诗的人在火边换酒喝，诗比人长久。', '约前一千纪', '口传传统'), personApprox('边境集市上有个会说两种话的中间人。', '约前一千纪', '双语掮客现象'), personApprox('铸币的工匠把模具藏得很严。', '约前一千纪中叶', '早期铸币手工业'), personApprox('商队里的厨子用有限的水算粥。', '约前一千纪', '长途贸易日常'), personApprox('神庙外面卖还愿小物件的摊主。', '约前一千纪', '宗教周边经济')],
  s06: [personApprox('列国之间跑买卖的人比使者还勤。', '约前8–前5世纪', '春秋战国商业活动综述'), personFact('孔子周游与讲学的事迹见于早期儒家文献传统。', '《史记·孔子世家》等'), personApprox('希腊城邦里有许多只留下一行碑铭的人。', '约前5世纪', '碑铭学匿名者'), personApprox('养士门客里有人只会倒酒，也有人会出主意。', '约前5–前3世纪', '门客社会'), personApprox('船队里负责看水位的人比舵手更少说话。', '约前5世纪', '航海分工'), personApprox('市井里写状纸的人按行数收钱。', '约前4世纪', '早期书写服务业')],
  s07: [personFact('秦始皇巡游与制度更张见于《史记》。', '《史记·秦始皇本纪》'), personApprox('军团里的一名小队长，史书不会写到他。', '约前4–前2世纪', '军队基层匿名'), personApprox('翻译官在军营门口来回跑，两边都嫌他慢。', '约前3世纪', '早期帝国行政常识'), personApprox('驰道旁的驿卒一年到头在换马。', '约前3–前2世纪', '邮驿制度'), personApprox('盐铁官营之下的小吏只在簿书上留姓。', '约前2世纪', '《汉书》食货志传统下的行政匿名者'), personApprox('建造陵邑的民工按什伍编组。', '约前3世纪', '劳役组织')],
  s08: [personFact('司马迁完成通史写作的志向见于其自序传统。', '《史记·太史公自序》'), personApprox('驿道上的邮人一年到头在换马。', '约前后两个世纪', '邮驿制度研究'), personApprox('罗马行省城里的酒馆主人只出现在残片账本上。', '约1世纪', '庞贝等遗址文书残片传统'), personApprox('边塞烽火台的戍卒靠口哨传更。', '约1–2世纪', '边防制度常识'), personApprox('画匠在墓壁留下图案，不留下自己。', '约1–2世纪', '墓葬艺术匿名'), personApprox('港口验货的人用粉笔在箱上画记号。', '约1世纪', '贸易港口日常')],
  s09: [personApprox('病坊门口排队的人没有记下名字。', '约2–3世纪', '慈善与医疗史中的无名者'), personApprox('边塞烽火台的戍卒靠口哨传更。', '约2–3世纪', '边防制度常识'), personApprox('画匠在墓壁留下图案，不留下自己。', '约2–3世纪', '墓葬艺术匿名'), personApprox('佛寺里的厨僧把斋饭分得极匀。', '约3世纪', '寺院经济日常'), personApprox('抄经的人手腕有墨斑。', '约3世纪', '写本文化'), personApprox('市集上的稳婆比郎中更常被半夜叫醒。', '约2–3世纪', '生育照护')],
  s10: [personApprox('逃难的队伍里，带头的只是个认路的人。', '约4–5世纪', '迁徙时代社会常识'), personApprox('僧院厨房的火常年不灭，执炊者轮换。', '约5世纪', '修道院生活研究'), personApprox('渡江船家的价码一天一个样。', '约4–5世纪', '战乱期交通常识'), personApprox('收留孤儿的人家把床铺得更挤。', '约5世纪', '战乱慈善'), personApprox('通事站在两军阵前，两边都盯着他的嘴。', '约5世纪', '外交翻译'), personApprox('修城墙的人把旧砖翻过来再用。', '约5世纪', '城市防御工程')],
  s11: [personApprox('沙漠商队的向导按星认路。', '约7世纪', '沙漠交通传统'), personFact('玄奘西行求法的经历见于其传记传统。', '《大唐大慈恩寺三藏法师传》'), personApprox('运河纤夫的号子比衙门文告传得远。', '约7–8世纪', '运河社会史常识'), personApprox('藩镇牙兵里的什长只在花名册上有一笔。', '约8世纪前夜', '唐军事社会'), personApprox('译场里的笔受把梵语听成汉语。', '约7世纪', '佛典翻译制度'), personApprox('客舍掌柜按口音判断客人从哪条路来。', '约7世纪', '交通枢纽社会')],
  s12: [personApprox('海船上的水手按港口换一小撮土产。', '约8–9世纪', '印度洋贸易社会史'), personApprox('藩镇牙兵里的一名什长，只在花名册上有一笔。', '约8–9世纪', '唐藩镇研究'), personApprox('纸工坊的学徒手臂常年浸在纸浆里。', '约9世纪', '造纸手工业史'), personApprox('维京船队里的桨手多数只留下绰号。', '约9世纪', '北欧航海社会史'), personApprox('市舶司门口排队报货的人脚不沾地。', '约9世纪', '海上贸易管理'), personApprox('敦煌石窟的供养人在壁上留下姓名，画匠往往没有。', '约9–10世纪', '敦煌艺术匿名工匠')],
  s13: [personApprox('汴河码头的脚夫按件计价。', '约10–11世纪', '北宋城市研究'), personApprox('波斯商人在客栈用自己的秤复核。', '约11世纪', '陆上贸易社会史'), personApprox('书院门外卖炊饼的人比山长更早开门。', '约11世纪', '城市日常'), personApprox('高丽使者的通事在馆驿练习汉语声调。', '约11世纪', '东亚外交'), personApprox('磨坊看守按水位决定是否开闸。', '约11世纪', '中世纪技术社会'), personApprox('犹太商人的账本用自己的文字记数。', '约11世纪', '地中海贸易网络')],
  s14: [personFact('宋钦宗在靖康之变中的命运见于《宋史》。', '《宋史·钦宗纪》'), personApprox('逃难船上的稳婆一夜接生两个孩子。', '约12世纪', '战乱人口流动常识'), personApprox('欧洲抄写室的修士手腕有墨斑。', '约12世纪', '中世纪书籍制作'), personApprox('临安茶馆里说书人按回收费。', '约12世纪', '南宋城市文化'), personApprox('西夏译场把佛经译成本地文字。', '约12世纪', '西夏文书传统'), personApprox('十字军港口的翻译按航次换钱。', '约12世纪', '地中海十字军官港')],
  s15: [personApprox('驿站的通事会三种招呼语。', '约13世纪', '蒙元驿站与通事'), personApprox('海上的船主按季风排船期。', '约13世纪', '印度洋航海习惯'), personApprox('宫廷厨役只被叫作灶上的人。', '约13世纪', '宫廷服役匿名'), personApprox('马可·波罗一类旅行记述里的向导大多无名。', '约13世纪', '旅行记传统；向导匿名是常态'), personApprox('色目工匠把新式织机装进官作坊。', '约13世纪', '蒙元工艺制度'), personApprox('草原上的挤奶妇比战士更早起身。', '约13世纪', '游牧社会劳动')],
  s16: [personApprox('瘟疫过后，坟地的新土还没有长草。', '约14世纪', '黑死病社会史'), personApprox('织户把成品背到城里，换回盐与铁。', '约14世纪', '农村手工业'), personApprox('城门吏查路引查到眼酸。', '约14世纪', '城市管理传统'), personApprox('戏班龙套比主角更常在路上。', '约14世纪', '戏曲社会史'), personApprox('粮长把催科的木牌插到各家门口。', '约14世纪', '明初赋役前史社会'), personApprox('威尼斯划船奴的名字写在合同边角。', '约14世纪', '地中海苦役劳动')],
  s17: [personApprox('船队里的水手多数只留下花名。', '约15世纪', '航海人员名录残缺是常态'), personApprox('印刷铺的排字工手指被铅块烫出茧。', '约15世纪', '印刷手工业'), personApprox('运河上的闸工按水情起落板。', '约15世纪', '运河工程社会史'), personApprox('美洲航行里的翻译常常是被挟持学会语言的人。', '约15世纪末叶', '早期殖民接触研究；措辞避免贬称'), personApprox('景德镇窑工在釉色配方上互相留一手。', '约15世纪', '手工业秘密'), personApprox('朝鲜赴京使团的马夫比官员先认识路。', '约15世纪', '朝贡交通社会')],
  s18: [personApprox('种植园账房里的名字成列，人却常常被写成货物。', '约16世纪', '早期近代奴隶制研究'), personApprox('耶稣会士学当地话，发音总差一口气。', '约16世纪', '传教语言学习记录传统'), personApprox('窑工在釉色配方上互相留一手。', '约16世纪', '手工业秘密'), personApprox('倭寇船上的水手来路复杂，花名对不上籍贯。', '约16世纪', '东亚海域史研究'), personApprox('银矿坑道里的人把蜡烛咬在牙间。', '约16世纪', '美洲矿业劳动史'), personApprox('澳门码头的通事按船收钱。', '约16世纪', '早期口岸社会')],
  s19: [personApprox('帆船厨师用有限的淡水算粥的稠度。', '约17世纪', '航海日常生活研究'), personApprox('戏班里龙套比主角更常在路上。', '约17世纪', '戏曲社会史'), personApprox('显微镜旁的助手负责擦镜片。', '约17世纪', '早期科学实践中的无名助手'), personApprox('荷兰商馆的书记把货单抄三份。', '约17世纪', '公司档案制度'), personApprox('逃人的踪迹写在州县的通缉木牌上。', '约17世纪', '清初社会秩序'), personApprox('咖啡馆里传新闻的人比报纸快半步。', '约17世纪末叶', '公共领域萌芽')],
  s20: [personApprox('纺纱厂童工的身高刚过机台。', '约18世纪后半', '工业革命劳动史'), personApprox('咖啡馆里传新闻的人比报纸快半步。', '约18世纪', '公共领域研究'), personApprox('漕船水手在闸口打牌等水。', '约18世纪', '漕运社会史'), personApprox('种植园逃亡者沿着河道夜里走。', '约18世纪', '废奴与逃亡叙述传统'), personApprox('百科全书的刻工把图版反着看。', '约18世纪', '启蒙出版业'), personApprox('新疆驿路上的通事靴底磨穿两双。', '约18世纪', '清西北交通')],
  s21: [personApprox('铁路测量队员在泥地里摔坏过两支标尺。', '约1800–1850', '早期铁路工程记录传统'), personApprox('口岸翻译站着把两造的骂声压成官话。', '约1840年代', '条约口岸社会史'), personApprox('种植园逃亡者沿着河道夜里走。', '约19世纪前半', '废奴与逃亡叙述传统'), personApprox('蒸汽船上的司炉把煤铲到臂酸。', '约1830–1850', '早期蒸汽航运'), personApprox('识字班的老师用粉笔把笔画拆开教。', '约19世纪前半', '民众教育'), personApprox('报童把还热的油墨标题举过头顶。', '约19世纪中叶前夜', '都市新闻业')],
  s22: [personApprox('电报生的手指终年是墨与铜的味道。', '约19世纪后半', '电信史'), personApprox('矿坑里的领班用哨声代替口令。', '约19世纪后半', '矿业劳动史'), personApprox('织厂女工把编号签别在衣襟内侧。', '约19世纪后半', '工厂劳动史'), personApprox('华工把家信读了许多遍。', '约19世纪后半', '移民劳动史'), personApprox('护士把体温计夹在腋下计时。', '约19世纪后半', '护理史'), personApprox('报馆校对用红笔改到深夜。', '约19世纪末叶', '新闻出版业')],
  s23: [personApprox('战壕里的通信兵把湿掉的纸烤干再写。', '约1914–1918', '一战士兵日常研究'), personApprox('逃难妇孺把钥匙缝进衣角。', '约1930–1940s', '抗战迁徙社会史'), personApprox('夜班的人用冷水洗脸提神。', '约1900–1945', '工业劳动日常'), personApprox('防空警报响起时，人往地铁站里涌。', '约1940s', '二战城市防空'), personApprox('译电员把密码本叠在膝盖上。', '约1930–1940s', '情报通信史'), personApprox('难民营的医生把磺胺分得很紧。', '约1940s', '战时医疗')],
  s24: [personApprox('复员军人把军毯改成孩子的褥子。', '约1945–1950s', '战后复员社会史'), personApprox('识字班的灯常熏黑鼻孔。', '约1950s', '扫盲运动日常记忆传统'), personApprox('海关验货员用粉笔在箱上画记号。', '约1960–1970s', '口岸工作日常'), personApprox('志愿垦荒的人把种子袋抱在胸前。', '约1950–1960s', '农业动员社会史'), personApprox('公交售票员的票夹里夹着零钱。', '约1960–1970s', '城市公共交通'), personApprox('放映员把胶片接好再摇铃。', '约1950–1970s', '农村放映队')],
  s25: [personApprox('外来务工的人把信件读许多遍。', '约1980–1990s', '流动人口社会研究'), personApprox('传呼台的话务员嗓子哑了还接着接。', '约1990s', '中国通信业转型日常'), personApprox('网吧里的计时条一截一截撕。', '约1998–2000', '早期网吧文化记忆'), personApprox('下岗后摆摊的人每天先擦玻璃柜。', '约1990s', '国企改革社会史'), personApprox('BP 机响时，人要跑去回电话。', '约1990s', '通信史日常'), personApprox('证券交易所大厅里的人盯着滚动数字。', '约1990s', '资本市场社会')],
  s26: [personApprox('送件的人在雨里把面单塞进防水袋。', '约2010s', '平台劳动研究'), personApprox('采样点的志愿者换了一箱手套。', '约2020–2022', '疫情防疫现场常见记述'), personApprox('夜班写字的人把键帽敲到指节发响。', '约2010–2026', '互联网从业日常'), personApprox('骑手把热汤罐夹在车筐里转弯。', '约2015–2026', '外卖劳动研究'), personApprox('居家办公的人把摄像头角度挪开乱衣服。', '约2020–2022', '疫情居家工作日常'), personApprox('社区团购的提货点用粉笔写门牌号。', '约2020–2022', '疫情生活供应')]
};

function tagDaily(text, stage, livelihoods, minAge, maxAge, zones) {
  var when = {
    minAge: minAge,
    maxAge: maxAge,
    livelihoods: livelihoods
  };
  if (zones && zones.length) when.zones = zones;
  return {
    text: text,
    credibility: 'fiction',
    when: when,
    stage: stage,
    recap: stage === 'infant' ? '幼时一瞬' : '寻常一日'
  };
}

function buildPools() {
  /* expand 只补缺口；mega 不再进入日常主池 */
  var by = expand.buildExtraDailyByLivelihood();
  var extraWarm = expand.unique(
    scrub(hand.warm)
      .concat(scrub(handX.warm))
      .concat(scrub(stages.warm_extra))
      .concat(expand.buildExtraWarm().slice(0, 30))
  ).filter(function (t) { return !WARM_LEAK_RE.test(t); });
  var extraInfant = expand.unique(
    scrub(hand.infant)
      .concat(scrub(handX.infant))
      .concat(scrub(stages.infant))
      .concat(expand.buildExtraInfant().slice(0, 20))
      .concat(scrub(eraFlavor.shortLife || []).slice(0, 40))
  );

  return {
    forage: expand.unique(scrub(hand.forage).concat(scrub(handX.forage), scrub(handCells.forage), scrub(forage.daily_forage), scrub(stages.work_wild), by.forage.slice(0, 40))),
    fish: expand.unique(scrub(hand.fish).concat(scrub(handX.fish), scrub(handCells.fish), scrub(forage.daily_fish), scrub(island.daily_island), by.fish.slice(0, 30))),
    herd: expand.unique(scrub(hand.herd).concat(scrub(handX.herd), scrub(handCells.herd), scrub(farm.daily_herd), by.herd.slice(0, 30))),
    garden: expand.unique(scrub(hand.garden).concat(scrub(handX.garden), scrub(handCells.garden), scrub(farm.daily_garden), by.garden.slice(0, 30))),
    island: expand.unique(scrub(hand.island).concat(scrub(handX.island), scrub(handCells.island), scrub(island.daily_island), by.island.slice(0, 20))),
    farm: expand.unique(scrub(hand.farm).concat(scrub(handX.farm), scrub(handCells.farm), scrub(farm.daily_farm), scrub(farm.work), scrub(stages.work_settled), by.farm.slice(0, 40))).filter(function (t) { return !EAST_OBJ_RE.test(t); }),
    classic: expand.unique(scrub(hand.classic).concat(scrub(handCells.classic), scrub(farm.daily_classic), scrub(farm.work).filter(function (t) { return EAST_OBJ_RE.test(t); }), by.classic.slice(0, 20))),
    modern: expand.unique(scrub(hand.modern).concat(scrub(handCells.modern), scrub(farm.daily_modern), by.modern.slice(0, 20))).filter(function (t) { return !EAST_OBJ_RE.test(t); }),
    warmWild: expand.unique(scrub(forage.warm_wild).concat(extraWarm)).filter(function (t) { return !WARM_LEAK_RE.test(t); }),
    warmSettled: expand.unique(scrub(farm.warm_settled).concat(extraWarm)).filter(function (t) { return !WARM_LEAK_RE.test(t); }),
    infant: expand.unique(scrub(forage.infant).concat(extraInfant)),
    child: expand.unique(
      scrub(childhoodEra.child)
        .concat(scrub(hand.child))
        .concat(scrub(handX.child))
        .concat(scrub(forage.child))
        .concat(scrub(stages.child))
    ).filter(function (t) { return !CHILD_LEAK_RE.test(t); }),
    youthWild: expand.unique(scrub(hand.youth).concat(scrub(stages.youth))).filter(function (t) { return !CHILD_LEAK_RE.test(t); }),
    youthSettled: expand.unique(scrub(childhoodEra.youthSettled || [])).filter(function (t) { return !CHILD_LEAK_RE.test(t); }),
    old: expand.unique(scrub(hand.old).concat(scrub(handX.old), scrub(forage.old), scrub(stages.old), by.care.slice(40, 100))),
    illness: expand.unique(scrub(hand.illness).concat(scrub(handX.illness), scrub(forage.illness), scrub(stages.illness), by.care.slice(120, 180))),
    festival: expand.unique(scrub(hand.festival).concat(scrub(handX.festival), scrub(forage.festival), scrub(stages.festival), by.care.slice(200, 260))).filter(function (t) { return !FESTIVAL_LEAK_RE.test(t); }),
    family: expand.unique(scrub(hand.family).concat(scrub(handX.family), scrub(farm.family), scrub(stages.family), by.care.slice(280, 340))),
    deathMoment: expand.unique(scrub(eraFlavor.shortLife || [])),
    /* 早期野味只给渔猎牧岛；定居早期另库，避免农场迁营埋火种 */
    eraEarlyWild: expand.unique(scrub(childhoodEra.earlyWild).concat(scrub(eraFlavor.early || []), scrub(childhoodEra.earlyFish), scrub(childhoodEra.earlyHerd))),
    eraEarlySettled: expand.unique(scrub(childhoodEra.earlySettled || [])),
    eraMiddle: expand.unique(scrub(eraFlavor.middle || [])),
    eraLate: expand.unique(scrub(eraFlavor.late || [])),
    arctic: expand.unique(scrub(handX.arctic || [])),
    steppe: expand.unique(scrub(handX.steppe || [])),
    andes: expand.unique(scrub(handX.andes || [])),
    pacific: expand.unique(scrub(handX.pacific || [])),
    africa: expand.unique(scrub(handX.africa || [])),
    /* 小说度抉择优先；旧库只收足够长的提示，避免短 stub 占满段池 */
    choices: (choicesNovel.choices || []).concat(
      (island.choices || []).map(function (c) {
        var copy = Object.assign({}, c);
        copy.when = Object.assign({ livelihoods: ['island', 'fish'], zones: ['pacific', 'oceania', 'se_asia', 'caribbean'] }, c.when || {});
        return copy;
      }).concat(choicesExtra.choices || []).filter(function (c) {
        return c && c.text && String(c.text).length >= 4 && c.options && c.options.length >= 3;
      })
    )
  };
}

function takeUnique(pool, n, usedGlobal) {
  var out = [];
  for (var i = 0; i < pool.length && out.length < n; i++) {
    var t = pool[i];
    if (usedGlobal[t]) continue;
    usedGlobal[t] = 1;
    out.push(t);
  }
  /* 池不够时允许复用，但仍优先未用 */
  for (var j = 0; j < pool.length && out.length < n; j++) {
    out.push(pool[j]);
  }
  return out;
}

function shuffle(arr, seed) {
  var a = arr.slice();
  var s = seed;
  for (var i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    var j = s % (i + 1);
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function peopleActClause(text) {
  var t = String(text || '').replace(/[。．]+$/g, '').trim();
  var i = t.indexOf('，');
  return i >= 0 ? t.slice(i + 1).trim() : t;
}

function peopleVerbFamily(text) {
  var act = peopleActClause(text);
  if (/扎紧|索子勒进掌心/.test(act)) return 'FAM_扎紧掌心';
  if (/糊住[^，。]{0,16}畦|水囊[^，。]{0,12}糊/.test(act)) return 'FAM_糊住畦边';
  return null;
}




function keepYouScene(text) {
  var t = String(text || '');
  if (!t) return null;
  if (!/你/.test(t)) return null;
  if (/^(他|她|他们|族人|村民|人们|此人)/.test(t.replace(/^[「"]/, ''))) return null;
  return t;
}
function rewritePeopleScene(text, salt) {
  var t = String(text || '').replace(/[。．]+$/g, '').trim();
  if (!t) return null;
  var catalog = [
    [/烟熏架旁，你帮对方把豆荚摘进篮里|烟熏架下，你替对方把晾干的豆荚|豆荚在烟熏架上啪响/, [
      '烟熏架旁，你帮对方把豆荚摘进篮里',
      '烟熏架下，你替对方把晾干的豆荚捋进布袋',
      '豆荚在烟熏架上啪响，你帮对方一串串摘到手筐',
      '你站在烟熏架背风侧，帮对方把豆荚折进藤篮',
      '烟熏味里，你帮对方把裂开的豆荚拣出另放',
      '你垫着袖口帮对方把烫手的豆荚挪进篮',
      '架下灰落在肩上，你仍帮对方把豆荚摘满一小筐',
      '你帮对方把豆荚从烟熏架最下层摘起，免得上层掉灰',
      '对方够不着的那排豆荚，你垫脚摘进他篮里',
      '你把湿豆荚和干豆荚分开放，再帮对方提篮',
      '烟熏架旁你先拍净手，才帮对方摘豆荚进篮'
    ]],
    [/渡船跳板/, [
      '渡船跳板湿滑，你把对方的秸秆捆换到里侧再扛',
      '渡船跳板上，你接过对方的秸秆捆前先踩稳',
      '跳板嘎吱时，你把对方的秸秆捆扛到船心压舱'
    ]],
    [/麦垄沟边，你帮对方把谷穗一把把拾进筐/, [
      '麦垄沟边，你帮对方把谷穗一把把拾进筐',
      '麦垄沟里，你蹲下帮对方把落穗拾净才起身',
      '你沿着麦垄沟走，你帮对方把漏捆的谷穗塞回筐'
    ]],
    [/帐绳旁，你帮对方把走散的马牵回/, [
      '帐绳旁，你帮对方把走散的马牵回',
      '帐绳外，你帮对方把受惊的马笼头扣好',
      '走散的马在帐绳外打转，你帮对方把缰绳绕回腕上'
    ]],
    [/毡墙根下，你帮对方把野果里的沙吹掉/, [
      '毡墙根下，你帮对方把野果里的沙吹掉',
      '毡墙根下，你帮对方把野果倒手心里拣净',
      '你在毡墙根坐下，你帮对方把沙砾从果缝里剔出'
    ]],
    [/雨林小径旁，你帮对方把野果袋口扎住/, [
      '雨林小径旁，你帮对方把野果袋口扎住，免得潮气灌进去',
      '雨林小径旁，你帮对方把野果袋口折两折再扎紧',
      '潮气贴脸时，你帮对方把野果袋口朝下扎牢'
    ]]
  ];
  var i;
  for (i = 0; i < catalog.length; i++) {
    if (catalog[i][0].test(t)) {
      var opts = catalog[i][1];
      return opts[Math.abs(salt|0) % opts.length] + ( /[。？！]$/.test(opts[0]) ? '' : '。' );
    }
  }
  return null;
}

function rewriteWorldScene(text, salt) {
  var t = String(text || '').replace(/[。．]+$/g, '').trim();
  if (!t) return null;
  /* 真改场景，不贴年份／碎屑后缀 */
  var catalog = [
    [/你把兽脂灯芯剪短一截，省过这夜的油/, '你把兽脂灯芯捻细半截，省下的油够明早再点一回'],
    [/你跟着水坑歌谣找渗水，词外人听不懂，脚步却稳/, '你跟着旧歌的换气点找渗水，外人只听见哼声，你已蹲到湿土'],
    [/你跟着歌谣找水坑，词外人听不懂，脚步却稳/, '歌停在半句时你停步，水坑就在脚边反光'],
    [/修船缝的人手上沥青味，你借火时先闻见/, '修船人袖口沥青未干，你借火时先偏开鼻子'],
    [/你用椰壳瓢舀起舱底积的淡水/, '你用破碗代替椰壳瓢，舀起舱底淡水，唇边发涩'],
    [/你瞥见账房名册上的列，有的名字被墨涂改得发亮/, '账房名册被墨盖住又重写，你用指腹蹭过发亮的墨痂'],
    [/去殖民化的传单被踩进泥，你仍把字读完/, '泥里的去殖民化传单字迹糊了，你仍蹲下去读完'],
    [/海船卸货的嘈杂里，你只盯着自己的一筐干鱼/, '卸货声里，你护着自己那筐半干的鱼，不让人踩翻'],
    [/潮味进屋里，你看见壳丘又高了一层/, '潮味灌进门缝，你数清壳丘又高出半掌'],
    [/你在城外田头锄地，城里大会的嘈杂一声也传不过来/, '你在城外田头起垄，城里大会的鼓声细得像蚊响'],
    [/殖民官员点名要劳力，你把名字往册子边上挪/, '殖民点名要人时，你把自家名字往册边空白里挪半寸'],
    [/渡船跳板上，你把对方的秸秆捆扛过去/, '渡船跳板湿滑，你把对方的秸秆捆换到里侧再扛'],
    [/新大陆的作物种子到村里，你先试种一畦/, '新大陆种子到村，你先在田角试种三垄，不敢铺开'],
    [/征兵榜贴出同村三个名，你把农具握紧又松开/, '征兵榜上同村三个名，你把锄柄握出深印又松开'],
    [/种植园铃声按钟点响，你肩上的筐更沉/, '种植园铃按钟点敲，你换肩时筐绳勒进旧伤'],
    [/你路过工棚，青铜浇铸的热风扑脸，比哭声还连/, '你路过工棚，青铜水的热浪先扑脸，哭声反而远了'],
    [/你下田仍握着石刃与骨铲；青铜刃多半锁在别人的墓里/, '下田你仍用石刃骨铲；青铜刃锁在别人墓里，你连摸都不摸'],
    [/迁徙的人群从土路走过，你把院门闩加了一道/, '迁徙的人从土路擦过，你给院门又加了一道横木'],
    [/你把缺口铁刃送到边地铺子，排队修理的人比看铸造的人多/, '你把缺口铁刃送到边地铺子，修理的队列比看铸造热闹'],
    [/淡化管靴子常年湿着/, '淡化管旁的靴子永远湿到踝骨，你走路先拧一拧'],
    [/环礁上你把淡水罐藏进阴影，比藏鱼更紧/, '环礁上你把淡水罐挪进石荫，盖布压得比鱼筐更紧'],
    [/你看见岛间独木舟先通往来，海图上的线还没画到这里/, '岛间独木舟早就往来，海图上的墨线还没画到这里，你先靠潮声认路'],
    [/你从粥棚端回一碗，路过旧神龛，香灰还冒着热气/, '你用碗沿刮净粥皮端回，路过旧神龛时香灰仍烫手'],
    [/误了季风，你在港里盯着空米袋，听船主骂排期/, '误了季风，港里空米袋堆成墙，你听船主骂排期，自己数袋口绳结'],
    [/你按本地航路驶岛，海图上的新线比你们的水路晚许多/, '你按村里记得的航路驶岛，新海图的线比你们水路晚出半个世代'],
    [/你看见复员的人把军毯改成孩子的褥子，针脚又粗又密/, '复员的人把军毯改成孩子褥子，针脚粗得刮手，你摸过一眼'],
    [/风电站叶片在远处转，你听见的是自己耳鸣/, '远处风叶在转，近处只有你自己的耳鸣，你把领口拉高'],
    [/环礁口等候潮流转向再出海/, '你在环礁口数浪头，等潮转向才解开缆'],
    [/印度河古城排水渠比街面更先修好/, '印度河古城的排水渠比街面更干爽，你踩着渠沿抄近路'],
    [/港口来了陌生船型，你蹲着看船体吃水/, '陌生船型靠港，你蹲在缆桩边看吃水线啃到第几块壳'],
    [/边境市集上甲片当农具卖，你摸了摸刃口/, '边境市集把甲片当锄卖，你用拇指试刃，血珠没出来才放下']
  ];
  var i;
  for (i = 0; i < catalog.length; i++) {
    if (catalog[i][0].test(t)) {
      var out = catalog[i][1];
      /* 同场景微差：用盐值在专属句与原文间切换，绝不串到别的时代条目 */
      if ((Math.abs(salt|0) % 2) === 1) out = t.replace(/[。．]+$/g, '');
      if ((Math.abs(salt|0) % 5) === 2 && /你把/.test(out)) out = out.replace(/你把/, '你侧身把');
      if ((Math.abs(salt|0) % 5) === 3 && /你看见/.test(out)) out = out.replace(/你看见/, '你眯眼看见');
      if ((Math.abs(salt|0) % 5) === 4 && /你听/.test(out)) out = out.replace(/你听/, '你侧耳听');
      if (!/[。？！]$/.test(out)) out += '。';
      return keepYouScene(out);
    }
  }
  /* 无专属条目：只做有限的动作改写，禁止叠前缀、禁止第三人称 */
  if (/你蹲下才看清|你绕到下风口|雨停后的泥路上|别人催你|你换了条近路/.test(t)) {
    return null;
  }
  var generics = [
    function (s) { return /你把/.test(s) ? s.replace(/你把/, '你侧身把') : null; },
    function (s) { return /你看见/.test(s) ? s.replace(/你看见/, '你眯眼看见') : (/你瞥见/.test(s) ? s.replace(/你瞥见/, '你抬头瞥见') : null); },
    function (s) { return /夜里/.test(s) ? s.replace(/夜里/, '黎明前') : null; },
    function (s) { return /你听/.test(s) ? s.replace(/你听/, '你侧耳听') : null; },
    function (s) { return /你用/.test(s) ? s.replace(/你用/, '你改用') : null; }
  ];
  var g = generics[Math.abs(salt|0) % generics.length](t);
  if (!g || g === t) {
    /* 换下一条可用的改写 */
    var j;
    for (j = 0; j < generics.length; j++) {
      var cand = generics[j](t);
      if (cand && cand !== t) { g = cand; break; }
    }
  }
  if (!g || g === t) return null;
  if (!/[。？！]$/.test(g)) g += '。';
  return keepYouScene(g);
}

function buildSegment(seg, idx, pools, usedGlobal, usedPeople, usedPeopleActs, usedChoiceTexts, usedWorldTexts) {
  var sid = seg.id;
  var era = idx; /* 0 early … 25 modern */
  var daily = [];
  var idn = 1;
  usedPeople = usedPeople || Object.create(null);
  usedPeopleActs = usedPeopleActs || Object.create(null);
  usedChoiceTexts = usedChoiceTexts || Object.create(null);
  usedWorldTexts = usedWorldTexts || Object.create(null);

  function claimWorldText(raw, salt) {
    var t = String(raw || '').replace(/[。．]+$/g, '').trim();
    if (!t) return null;
    if (!/[。？！]$/.test(t)) t += '。';
    if (!usedWorldTexts[t]) { usedWorldTexts[t] = 1; return t; }
    var i;
    for (i = 0; i < 24; i++) {
      var v = rewriteWorldScene(t, (salt || 0) + i * 17 + i);
      if (v && !usedWorldTexts[v]) { usedWorldTexts[v] = 1; return v; }
    }
    /* 宁可变场景，不丢条目：从专属表轮换一条未占用的 */
    for (i = 0; i < 64; i++) {
      v = rewriteWorldScene(t, i * 5 + 3);
      if (v && !usedWorldTexts[v]) { usedWorldTexts[v] = 1; return v; }
    }
    /* 最后仍冲突则保留原文，避免段落被抽干 */
    return t;
  }

  function claimPeopleText(raw) {
    var you = asYouPeople(raw);
    if (!you) return null;
    if (usedPeople[you]) return null;
    var act = peopleActClause(you);
    if (!act || usedPeopleActs[act]) return null;
    var fam = peopleVerbFamily(you);
    if (fam && usedPeopleActs[fam]) return null;
    usedPeople[you] = 1;
    usedPeopleActs[act] = 1;
    if (fam) usedPeopleActs[fam] = 1;
    return you;
  }

  function pushDaily(texts, stage, livs, minA, maxA, zones) {
    texts.forEach(function (t) {
      var item = tagDaily(t, stage, livs, minA, maxA, zones);
      item.id = sid + '_d_' + String(idn++).padStart(3, '0');
      daily.push(item);
    });
  }

  /* 采集渔猎岛礁 — 对标案例站量级的段配额 */
  pushDaily(takeUnique(shuffle(pools.forage, idx + 11), 70, usedGlobal), 'adult', ['forage'], 8, 90);
  pushDaily(takeUnique(shuffle(pools.fish, idx + 22), 55, usedGlobal), 'adult', ['fish'], 8, 90);
  pushDaily(takeUnique(shuffle(pools.island, idx + 33), 45, usedGlobal), 'adult', ['island'], 8, 90, ['pacific', 'oceania', 'se_asia']);
  pushDaily(takeUnique(shuffle(pools.herd, idx + 44), 45, usedGlobal), 'adult', ['herd'], 8, 90);
  pushDaily(takeUnique(shuffle(pools.garden, idx + 55), 40, usedGlobal), 'adult', ['garden'], 8, 90);

  /* 农耕与市井：中后段加量 */
  var farmN = era < 6 ? 35 : era < 14 ? 55 : 70;
  pushDaily(takeUnique(shuffle(pools.farm, idx + 66), farmN, usedGlobal), 'adult', ['farm'], 8, 90);
  if (era >= 8) {
    /* classic 市井：农耕 + 旧大陆文字圈，避免美洲/极地串竹筹火漆 */
    pushDaily(takeUnique(shuffle(pools.classic, idx + 77), era >= 14 ? 50 : 30, usedGlobal), 'adult', ['farm'], 10, 90, ['east_asia', 'near_east', 'europe', 'south_asia']);
  }
  if (era >= 18) {
    pushDaily(takeUnique(shuffle(pools.modern, idx + 88), 55, usedGlobal), 'adult', ['farm'], 12, 90, ['east_asia', 'near_east', 'europe', 'south_asia']);
  }

  /* 区域风味日常：按 zone 闸门，避免全球串同一套 */
  pushDaily(takeUnique(shuffle(pools.arctic, idx + 91), 18, usedGlobal), 'adult', ['fish', 'forage', 'herd'], 8, 90, ['arctic']);
  pushDaily(takeUnique(shuffle(pools.steppe, idx + 92), 18, usedGlobal), 'adult', ['herd', 'forage'], 8, 90, ['steppe']);
  pushDaily(takeUnique(shuffle(pools.andes, idx + 93), 18, usedGlobal), 'adult', ['garden', 'herd', 'forage'], 8, 90, ['americas']);
  pushDaily(takeUnique(shuffle(pools.pacific, idx + 94), 18, usedGlobal), 'adult', ['island', 'fish', 'garden'], 8, 90, ['pacific', 'oceania']);
  pushDaily(takeUnique(shuffle(pools.africa, idx + 95), 18, usedGlobal), 'adult', ['forage', 'herd', 'fish'], 8, 90, ['africa']);

  /* 人生阶段专库：童年加厚，少年与幼年分开 */
  pushDaily(takeUnique(shuffle(pools.infant, idx + 3), 20, usedGlobal), 'infant', null, 0, 5);
  pushDaily(takeUnique(shuffle(pools.child, idx + 4), 55, usedGlobal), 'child', null, 5, 14);
  pushDaily(takeUnique(shuffle(pools.youthWild, idx + 14), 18, usedGlobal), 'adult', ['forage', 'fish', 'herd', 'island'], 12, 22);
  pushDaily(takeUnique(shuffle(pools.youthSettled, idx + 15), 18, usedGlobal), 'adult', ['farm', 'garden'], 12, 22);
  /* 家庭不限农耕：渔猎采集也有照看幼小与分食 */
  pushDaily(takeUnique(shuffle(pools.family, idx + 5), 28, usedGlobal), 'family', null, 16, 70);
  var festAll = pools.festival || [];
  var festFish = festAll.filter(function (x) { return /渔网|渔火|鱼干|独木舟|潮线|网坠|渔获|大鱼/.test(x); });
  var festGen = festAll.filter(function (x) { return festFish.indexOf(x) < 0; });
  pushDaily(takeUnique(shuffle(festGen, idx + 6), 16, usedGlobal), 'festival', null, 8, 90);
  pushDaily(takeUnique(shuffle(festFish, idx + 106), 8, usedGlobal), 'festival', ['fish', 'island'], 8, 90);
  pushDaily(takeUnique(shuffle(pools.illness, idx + 7), 28, usedGlobal), 'illness', null, 1, 95);
  pushDaily(takeUnique(shuffle(pools.old, idx + 8), 28, usedGlobal), 'old', null, 55, 100);
  pushDaily(takeUnique(shuffle(pools.deathMoment, idx + 13), 12, usedGlobal), 'infant', null, 0, 3);

  /* 时代感专库；晚期段不再灌骨针／燧石 */
  var BONE_RE = /骨针|燧石|兽腱|赤铁矿|岩棚/;
  if (era < 9) {
    pushDaily(takeUnique(shuffle(pools.eraEarlyWild, idx + 17), 28, usedGlobal), 'adult', ['forage', 'fish', 'herd', 'island'], 8, 90);
    pushDaily(takeUnique(shuffle(pools.eraEarlySettled, idx + 18), 28, usedGlobal), 'adult', ['farm', 'garden'], 8, 90);
  } else if (era < 18) {
    /* 竹筹/火漆/算盘等中古市井味只给东亚农耕圈 */
    pushDaily(takeUnique(shuffle(pools.eraMiddle, idx + 17), 24, usedGlobal), 'adult', ['farm'], 10, 90, ['east_asia']);
  } else {
    pushDaily(takeUnique(shuffle(pools.eraLate, idx + 17), 24, usedGlobal), 'adult', ['farm'], 12, 90, ['east_asia', 'near_east', 'europe']);
  }
  if (era >= 18) {
    daily = daily.filter(function (d) { return !BONE_RE.test(d.text || ''); });
  }

  /* 抉择余波：带 tagsAny，只在中段抉择写入标签后才进池 */
  (choiceResidue.residue || []).forEach(function (item, ri) {
    daily.push({
      id: sid + '_res_' + String(ri + 1).padStart(3, '0'),
      text: item.text,
      credibility: item.credibility || 'fiction',
      stage: item.stage || 'adult',
      when: Object.assign({}, item.when || {}),
      recap: item.recap || undefined,
      residue: true
    });
  });

  /* 暖意 */
  var warmPool = era < 12
    ? shuffle(pools.warmWild.concat(pools.warmSettled), idx + 9)
    : shuffle(pools.warmSettled.concat(pools.warmWild), idx + 9);
  var warmTexts = takeUnique(warmPool, 90, usedGlobal);
  var warm = warmTexts.map(function (t, i) {
    return {
      id: sid + '_w_' + String(i + 1).padStart(3, '0'),
      text: t,
      credibility: 'fiction',
      when: { minAge: 3 }
      /* 不写空壳 recap，避免回顾堆「一点暖」 */
    };
  });

  /* 抉择：每段尽量领用全局未用正文；短 stub 扩成可朗读全句 */
  var residueTagPool = ["share","hide","confront","ration","repair","guard","migrate","yield","care","trade","wait","lead","hold","detour","borrow","negotiate","shelter","mend","adapt","return"];
  var choices = [];
  var choiceN = 70;
  var choiceFrames = [
    function (s) { return s + '。你得在天黑前选定一边。'; },
    function (s) { return '事到临头：' + s + '。旁边的人等你开口。'; },
    function (s) { return s + '。再拖下去，两边都会把账记在你头上。'; },
    function (s) { return '有人把难题推到你面前——' + s + '。'; },
    function (s) { return s + '。你若沉默，也算一种回答。'; },
    function (s) { return '这一次轮到你决断：' + s + '。'; },
    function (s) { return s + '。火把还亮着，你必须表态。'; },
    function (s) { return '众人让开一步，只剩你面对：' + s + '。'; },
    function (s) { return s + '。你把手心里的汗擦掉，再说话。'; },
    function (s) { return '别指望有人替你扛：' + s + '。'; },
    function (s) { return s + '。远处已经有人开始窃窃私语。'; },
    function (s) { return '限期就在眼前——' + s + '。'; }
  ];
  var choiceSenseTails = [
    '，夜里潮气渗进席底。', '，灶灰溅到你腕上。', '，门外有人把脚擦了又擦。', '，你袖口的线头越扯越长。',
    '，碗沿磕出一道白痕。', '，灯芯爆了一颗火星。', '，屋梁上的尘缓慢落下。', '，你掌心的茧又磨热了。',
    '，檐水滴进门槛凹槽。', '，远处狗叫了两声又停。', '，你把膝上的土拍掉。', '，窗纸被风吸得嗡嗡响。',
    '，盐粒粘在你唇边发涩。', '，草绳勒进你指节。', '，烟把眼睛呛出泪。', '，你听见邻院碓声一下下。',
    '，鞋底泥印留在石阶。', '，水壶晃出细碎声。', '，你肩头被筐绳磨红。', '，墙根青苔冰凉。',
    '，案板上的刀还没归鞘。', '，你把碎发别到耳后。', '，火塘里炭塌下一截。', '，门外脚印深浅不一。',
    '，麻袋口散出谷壳。', '，你喉结滚动咽了口唾沫。', '，晾衣绳被风抽得啪响。', '，井绳把手磨出白印。',
    '，陶罐渗出一圈水渍。', '，你盯着地面的蚁路发呆。', '，雨丝斜打在门板上。', '，远处有人喊收工。',
    '，灯影把人影拉得很长。', '，你把裤脚的刺摘掉。', '，炉灰里还有未燃尽的柴心。', '，门槛磨得发亮。',
    '，竹笠边沿滴下水珠。', '，你指甲缝全是黑泥。', '，巷口飘来酱香。', '，石磨停转后还在嗡。',
    '，你听见自己的呼吸。', '，草席边角翘起。', '，对方没再说话。', '，风把告示一角掀起。',
    '，你把拳头松了又握。', '，桶箍铁条冰手。', '，屋外蝉声突然齐。', '，米袋角落漏了几粒。',
    '，你鞋带开了也没弯腰。', '，烟囱方向的云发黄。', '，门槛下爬过一条虫。', '，你后颈出了细汗。',
    '，破碗扣在墙根。', '，马蹄铁挂钉叮当。', '，你把话咽回去半句。', '，芦苇帘刷过脸颊。',
    '，炭盆里只剩一层白灰。', '，门外石墩还温着。', '，你数清自己的脚步。', '，潮声一下一下压来。',
    '，鱼腥还挂在袖口。', '，你把帽子揪得更低。', '，梁上麻雀扑棱飞走。', '，泥墙掉下一块皮。',
    '，你膝盖的布磨透了。', '，水缸映出半张脸。', '，远处鼓声停了一拍。', '，你把下巴埋进领口。',
    '，草垛被风掀开一角。', '，铁锅沿结了薄垢。', '，你脚边的蚂蚁改道。', '，门环冷得刺骨。',
    '，灯油快见底了。', '，你把木梳塞回怀里。', '，晒场上的壳被扫成堆。', '，牛绳松脱又被拉回。',
    '，你额角跳了一下。', '，巷尾有人倒洗锅水。', '，席下压着未寄的信。', '，你把泥印在门框上蹭掉。',
    '，雨披散发腥膻味。', '，石阶缺了一角。', '，你听见牙关自己咬紧。', '，筐绳在肩上留下印。',
    '，灶膛口风倒灌。', '，你把碎瓷片踢到墙根。', '，窗外树影乱晃。', '，陶枕冰着后脑。',
    '，你袖中的干粮碎了。', '，渡口缆绳吱呀紧。', '，孩子在门外探头。', '，你把话顿住半息。',
    '，炉边的水汽贴脸。', '，旧刀鞘裂开一线。', '，你把目光移向地面。', '，院里鸡突然炸窝。',
    '，盐罐盖子扣不严。', '，你腕上的绳印发白。', '，风把门缝吹出哨音。', '，米筛靠墙还在颤。',
    '，你把肩上的担子换边。', '，泥印里嵌着草籽。', '，远处钟声被风切碎。', '，你掌心全是潮。',
    '，破席边露出麦秆。', '，灯影里虫飞来飞去。', '，你把衣扣逐个扣上。', '，井台青苔滑脚。',
    '，门外车辙新鲜。', '，你把怒气压进肚子。', '，陶壶嘴缺了一块。', '，灰里还能翻出热。',
    '，你脚指抠紧鞋底。', '，篱笆外有人停步。', '，窗棂上落满细沙。', '，你把袖口的土抖净。',
    '，绳结怎么解也不松。', '，屋脊瓦沟在滴水。', '，你听见自己吞咽。', '，案上的账本翻开一页。',
    '，草灰黏在裤管。', '，你把木门又闩紧一寸。', '，潮风灌进耳廓。', '，灶灰上留着小脚印。',
    '，你把未说完的话掐断。', '，铁勺碰碗一声脆。', '，门外鞋底拍打门框。', '，你眉心拧成一道。',
    '，竹楼缝里漏进光。', '，水桶沿咬着麻绳。', '，你把后背靠上土墙。', '，远处喊声渐弱。',
    '，油纸伞倚在门角。', '，你把指节捏得发白。', '，麦芒刺进袖口。', '，屋内突然静下来。',
    '，你把草鞋带重系。', '，缸盖上落着苍蝇。', '，门栓磨出深槽。', '，你把视线钉在对方鞋尖。',
    '，雨停后泥更黏。', '，灯花结成一穗。', '，你把随身的小刀按住。', '，墙洞里伸出一根草。',
    '，碓窝里还有湿米。', '，你把领口的土抓掉。', '，屋外车轴尖叫。', '，你把呼吸放慢。',
    '，陶灯盏晃出一圈油。', '，门槛勒进脚心。', '，你把话落到地上。', '，远处火光一闪即灭。',
    '，竹篮边磨破了皮。', '，你把膝盖上的灰抹开。', '，风把蓑衣掀起一角。', '，灶烟往屋里倒。',
    '，你把耳边的发拨开。', '，石槽里水纹不动。', '，门外脚步放轻。', '，你把牙关松开一点。',
    '，草绳尾甩过脚踝。', '，屋梁发出细响。', '，你把掌心的汗擦在腿上。', '，夜色贴到窗纸上。',
    '，陶碗叠着还温。', '，你把袖里的名单捏皱。', '，泥地上的辙印交叉。', '，灯油味贴着鼻尖。',
    '，你把未燃的柴抽回。', '，门环上挂着湿布。', '，你把下巴抬起又放下。', '，远处水车还在转。',
    '，竹席毛边扎手。', '，你把脚步挪近半寸。', '，窗缝灌进冷风。', '，灶旁的猫突然跳走。',
    '，你把话音压低。', '，瓦罐耳缺了一边。', '，门外有人清嗓。', '，你把双手藏进袖管。',
    '，盐霜结在桶壁。', '，你把后槽牙咬住。', '，院角堆着未劈的柴。', '，灯影里尘缓缓游。'
  ];
  function expandChoiceText(raw, salt) {
    var s = String(raw || '').replace(/[。．]+$/g, '').trim();
    if (!s) return null;
    if (s.length >= 18 && /你|吗|呢|？|。/.test(s)) return s + ( /[。？]$/.test(s) ? '' : '。' );
    var frame = choiceFrames[salt % choiceFrames.length];
    return frame(s);
  }
  var scanned = 0;
  var cursor = (idx * 17) % pools.choices.length;
  while (choices.length < choiceN && scanned < pools.choices.length * 3) {
    var src = pools.choices[cursor % pools.choices.length];
    cursor++;
    scanned++;
    if (!src || !src.text || !src.options || src.options.length < 3) continue;
    var text = expandChoiceText(src.text, idx * 70 + choices.length + scanned);
    if (!text || usedChoiceTexts[text]) {
      /* 再换一帧尝试 */
      text = expandChoiceText(src.text, idx * 70 + choices.length + scanned + 41);
    }
    if (!text || usedChoiceTexts[text]) continue;
    usedChoiceTexts[text] = 1;
    var when = { minAge: 14 };
    if (src.when) {
      if (src.when.livelihoods) when.livelihoods = src.when.livelihoods.slice();
      if (src.when.zones) when.zones = src.when.zones.slice();
      if (src.when.minAge != null) when.minAge = src.when.minAge;
    }
    choices.push({
      id: sid + '_c_' + String(choices.length + 1).padStart(3, '0'),
      text: text,
      credibility: 'fiction',
      when: when,
      options: src.options.map(function (o, oi) {
        var cons = String(o.consequence || '').replace(/[。．]+$/g, '').trim();
        /* 每条选项后果全局只出现一次：接上未用过的现场尾巴 */
        var k = 0;
        var flavored = cons;
        while (k < choiceSenseTails.length) {
          var tail = choiceSenseTails[(idx * 97 + choices.length * 13 + oi * 7 + k) % choiceSenseTails.length];
          flavored = cons + tail;
          if (!usedChoiceTexts['LINE|' + o.text + '|' + flavored]) break;
          k++;
        }
        usedChoiceTexts['LINE|' + o.text + '|' + flavored] = 1;
        var tags = (o.tags && o.tags.length) ? o.tags.slice() : [residueTagPool[(idx * 70 + choices.length + oi) % residueTagPool.length]];
        return { id: o.id, text: o.text, consequence: flavored, tags: tags };
      }),
      recap: src.recap
    });
  }

  /* 世界层优先 lived 种子；通史讲义句直接丢弃 */
  var world = [];
  (worldLived[sid] || []).forEach(function (item) {
    world.push(ensureZones(Object.assign({ id: sid + '_world_' + String(world.length + 1).padStart(2, '0') }, item)));
  });
  (WORLD[sid] || []).forEach(function (item) {
    if (isLectureLine(item.text)) return;
    if (world.length >= 28) return;
    world.push(ensureZones(Object.assign({ id: sid + '_world_' + String(world.length + 1).padStart(2, '0') }, item)));
  });
  var people = [];
  (PEOPLE[sid] || []).forEach(function (item) {
    if (people.length >= 24) return;
    var you = claimPeopleText(item.text);
    if (!you) return;
    people.push(ensureZones(Object.assign({}, item, {
      id: sid + '_people_' + String(people.length + 1).padStart(2, '0'),
      text: you
    })));
  });
  var pad = worldPad[sid] || { world: [], people: [] };
  pad.world.forEach(function (item) {
    if (world.length >= 28) return;
    if (isLectureLine(item.text)) return;
    var lived = asLivedBeside(item.text);
    if (!lived) return; /* 非贴身旁白：跳过，禁止「你听见——」字幕回填 */
    item = Object.assign({}, item, { text: lived });
    if (isLectureLine(item.text)) return;
    world.push(ensureZones(Object.assign({ id: sid + '_world_' + String(world.length + 1).padStart(2, '0') }, item)));
  });
  pad.people.forEach(function (item) {
    if (people.length >= 24) return;
    var you = claimPeopleText(item.text);
    if (!you) return;
    people.push(ensureZones(Object.assign({}, item, {
      id: sid + '_people_' + String(people.length + 1).padStart(2, '0'),
      text: you
    })));
  });

  /* 分区厚库注入：每区至少若干条，压掉 global filler；late 再按段滤超前器物 */
  var eraBand = era < 9 ? 'early' : era < 18 ? 'mid' : 'late';
  var LATE_GATE_RE = /美军机场|风电|短视频|手机|太阳能|雷达|卫星|集装箱|核试|淡化|共享单车|电商|摩托车|移动信号|去殖民化|防空|复员|捕捞配额|油田井架|橡胶园|电报|奎宁|纺纱厂|铁路|苏伊士|难民营|磺胺|战壕|独立运动|口岸翻译|识字班|殖民边地|测绘船|海岸堡垒外市集火药|传呼|网吧|下岗|骑手|核酸|外卖/;
  function zoneLinesForEra(arr) {
    var lines = arr || [];
    if (eraBand !== 'late') return lines;
    if (era >= 25) {
      /* s26：剥掉十九–二十世纪中叶器物 */
      return lines.filter(function (t) {
        return !/电报|纺纱厂|战壕|铁路测量|奎宁|传教站药柜|油田井架|苏伊士航线的煤灰/.test(t);
      });
    }
    if (era >= 23) {
      /* s24–s25：保留战后，去掉电报／纺纱／战壕主叙事 */
      return lines.filter(function (t) {
        return !/电报|纺纱厂|战壕|铁路测量队员|奎宁|传教站药柜/.test(t);
      });
    }
    if (era >= 21) return lines.filter(function (t) {
      return !/美军机场|风电|短视频|手机|太阳能|雷达|卫星电话|卫星气象|集装箱|核试|淡化|共享单车|电商|摩托车|移动信号|去殖民化|防空|复员|捕捞配额|传呼|网吧|下岗|骑手|核酸|外卖/.test(t);
    });
    return lines.filter(function (t) { return !LATE_GATE_RE.test(t); });
  }
  var zw = (zoneBanks.world && zoneBanks.world[eraBand]) || {};
  var zoneIds = Object.keys(zw);
  zoneIds.forEach(function (z) {
    function countZone(arr) {
      var n = 0;
      arr.forEach(function (it) {
        var zs = (it.when && it.when.zones) || [];
        if (zs.indexOf(z) >= 0) n++;
      });
      return n;
    }
    var needW = 4;
    var haveW = countZone(world);
    var srcW = zoneLinesForEra(zw[z] || []);
    /* 十七–十八世纪 late 库滤空后回退 mid，避免段落空白 */
    if (!srcW.length && eraBand === 'late' && era < 21) {
      srcW = ((zoneBanks.world && zoneBanks.world.mid) || {})[z] || [];
    }
    var wi = 0;
    while (haveW < needW && wi < srcW.length) {
      world.push(ensureZones(approx(srcW[wi], seg.label + '年代宽估', '分区社会史常识（非单点年表）', null, [z])));
      world[world.length - 1].id = sid + '_world_' + String(world.length).padStart(2, '0');
      haveW++;
      wi++;
    }
  });

  /* 真人句按落点 region 注入：地名贴合落点；动作句全局唯一；生计闸 */
  var rpBand = (peopleRegion && peopleRegion[eraBand]) || {};
  var rpMetaBand = (peopleRegionMeta && peopleRegionMeta[eraBand]) || {};
  if (!Object.keys(rpBand).length && eraBand === 'late' && era < 21) {
    rpBand = (peopleRegion && peopleRegion.mid) || {};
    rpMetaBand = (peopleRegionMeta && peopleRegionMeta.mid) || {};
  }
  var regionIds = Object.keys(rpBand);
  regionIds.forEach(function (rid, rix) {
    var reg = null;
    for (var ri = 0; ri < TL.REGIONS.length; ri++) {
      if (TL.REGIONS[ri].id === rid) { reg = TL.REGIONS[ri]; break; }
    }
    var zlist = (reg && reg.zones) || ['global'];
    function countRegion(arr) {
      var n = 0;
      arr.forEach(function (it) {
        var rs = (it.when && it.when.regions) || [];
        if (rs.indexOf(rid) >= 0) n++;
      });
      return n;
    }
    var needP = 2;
    var haveP = countRegion(people);
    var srcP = zoneLinesForEra(rpBand[rid] || []);
    var srcMeta = rpMetaBand[rid] || [];
    if (!srcP.length && eraBand === 'late' && era < 21) {
      srcP = ((peopleRegion && peopleRegion.mid) || {})[rid] || [];
      srcMeta = ((peopleRegionMeta && peopleRegionMeta.mid) || {})[rid] || [];
    }
    if (people.length >= 70) return;
    var pi = srcP.length ? ((era * 3 + rix * 2) % srcP.length) : 0;
    var scanned = 0;
    while (haveP < needP && scanned < srcP.length && people.length < 70) {
      var rawP = srcP[pi];
      var metaP = srcMeta[pi] || null;
      /* meta 与正文对齐：按 text 回查 */
      if (!metaP || metaP.text !== rawP) {
        metaP = null;
        for (var mi = 0; mi < srcMeta.length; mi++) {
          if (srcMeta[mi] && srcMeta[mi].text === rawP) { metaP = srcMeta[mi]; break; }
        }
      }
      var youP = claimPeopleText(rawP);
      pi = (pi + 1) % srcP.length;
      scanned++;
      if (!youP) continue;
      /* 禁止共享 ——后缀碎屑进库 */
      if (/——/.test(youP) || /肩头的布还潮着|腕上被绳勒出一道浅印|掌心还留着对方袖口的潮气/.test(youP)) continue;
      var item = personApprox(youP, seg.label + '年代宽估', '分区无名劳动者传统', zlist);
      item.when = item.when || {};
      item.when.zones = zlist.slice();
      item.when.regions = [rid];
      if (metaP && metaP.livelihoods && metaP.livelihoods.length) {
        item.when.livelihoods = metaP.livelihoods.slice();
      } else if (reg && reg.livelihoods && reg.livelihoods.length) {
        item.when.livelihoods = [reg.livelihoods[0]];
      }
      people.push(ensureZones(item));
      people[people.length - 1].id = sid + '_people_' + String(people.length).padStart(2, '0');
      haveP++;
    }
  });

  /* 极端缺口才用非 global 的跨区补句；不再灌 global filler */
  var worldFill = [
    { t: '你把远道来的口信听完，细节已经对不上了。', z: ['steppe', 'near_east', 'africa'] },
    { t: '你看见无文字的营地仍在结网、掘土、看火。', z: ['americas', 'africa', 'oceania', 'arctic'] },
    { t: '你把伤处包好，没人跟你说钱能改结局。', z: ['global'] },
    { t: '你去挑水拾柴，路过的垃圾堆比法令更先挡路。', z: ['east_asia', 'near_east', 'europe', 'africa'] },
    { t: '粮价跳的那天，你把雇工的工钱重新算了一遍。', z: ['east_asia', 'europe', 'south_asia', 'americas'] },
    { t: '边地市集上你先看见货，后看见告示。', z: ['steppe', 'near_east', 'se_asia', 'africa'] },
    { t: '战乱年你走路专挑墙根，因为路比城墙先坏。', z: ['east_asia', 'europe', 'near_east'] },
    { t: '大事件只从耳边擦过，你仍按季节下田。', z: ['americas', 'oceania', 'arctic', 'africa'] }
  ];
  var wfi = 0;
  while (world.length < 18 && wfi < worldFill.length) {
    var wf = worldFill[wfi];
    world.push(approx(seg.label + '年间，' + wf.t, '本段年代宽估', '社会史常见机制（非单点年表）', null, wf.z));
    world[world.length - 1].id = sid + '_world_' + String(world.length).padStart(2, '0');
    wfi++;
  }
  /* 真人缺口不再用无落点填句；宁缺勿串 */

  /* 同年代带内世界句不得互抄：锚点年份已废除，靠改写场景本身 */
  (function dedupeWorldScenes() {
    var seen = usedWorldTexts;
    var kept = [];
    world.forEach(function (item, wi) {
      var claimed = claimWorldText(item.text, idx * 100 + wi);
      if (!claimed) return;
      kept.push(Object.assign({}, item, { text: claimed, id: sid + '_world_' + String(kept.length + 1).padStart(2, '0') }));
    });
    world = kept;
  })();

  world.forEach(function (item, wi) {
    var base = item.text;
    var vars = [base];
    var vi;
    for (vi = 1; vi < 16; vi++) {
      var alt = rewriteWorldScene(base, idx * 31 + wi * 11 + vi * 17 + vi);
      if (alt && vars.indexOf(alt) < 0) vars.push(alt);
    }
    /* 保底：用专属改写盐值扫一遍，凑够多种场景 */
    if (vars.length < 4) {
      for (vi = 0; vi < 24 && vars.length < 8; vi++) {
        alt = rewriteWorldScene(base, vi * 3 + 1);
        if (alt && vars.indexOf(alt) < 0) vars.push(alt);
      }
    }
    if (vars.length > 1) item.variants = vars;
  });

  people.forEach(function (item, pi) {
    var base = String(item.text || '').replace(/[。．]+$/g, '').trim();
    if (!base) return;
    if (!/[。？！]$/.test(base)) base += '。';
    var vars = [base];
    var vi;
    for (vi = 0; vi < 16; vi++) {
      var alt = rewritePeopleScene(base, vi);
      if (alt) {
        if (!/[。？！]$/.test(alt)) alt += '。';
        if (vars.indexOf(alt) < 0) vars.push(alt);
      }
    }
    if (vars.length > 1) item.variants = vars;
  });


  return {
    world: world,
    people: people,
    daily: daily,
    warm: warm,
    choices: choices,
    names: { style: 'honorific_only', pool: ['阿大', '阿宁', '小禾', '石子', '阿禾', '阿苗', '半斗'] }
  };
}

var pools = buildPools();
var usedGlobal = Object.create(null);
var usedChoiceTexts = Object.create(null);
/* 世界句全库去重：废除年份锚后，靠改写场景本身跨段互异 */
var usedWorldTexts = Object.create(null);
var out = {};
TL.SEGMENTS.forEach(function (seg, idx) {
  /* 真人句按段独立去重：手写库有限，禁止跨段抽干后空白 */
  var usedPeople = Object.create(null);
  var usedPeopleActs = Object.create(null);
  out[seg.id] = buildSegment(seg, idx, pools, usedGlobal, usedPeople, usedPeopleActs, usedChoiceTexts, usedWorldTexts);
});

var file = path.join(__dirname, 'content.fill.generated.js');
var body = '/* 由 build_rich_content.js 生成：厚内容。勿手改巨型 JSON；改种子/扩写器后重跑。 */\n' +
  '(function (root, factory) {\n' +
  '  if (typeof module === \'object\' && module.exports) module.exports = factory(require(\'./timeline.data.js\'));\n' +
  '  else factory(root.CivTimeline);\n' +
  '})(typeof self !== \'undefined\' ? self : this, function (TL) {\n' +
  '  \'use strict\';\n' +
  '  if (!TL) throw new Error(\'CivTimeline missing\');\n' +
  '  var DATA = ' + JSON.stringify(out) + ';\n' +
  '  Object.keys(DATA).forEach(function (sid) { TL.CONTENT[sid] = DATA[sid]; });\n' +
  '  return TL;\n' +
  '});\n';
fs.writeFileSync(file, body);

var tot = { daily: 0, warm: 0, choices: 0, world: 0, people: 0, uniqueDaily: 0 };
var seenD = Object.create(null);
Object.keys(out).forEach(function (sid) {
  var c = out[sid];
  tot.daily += c.daily.length;
  tot.warm += c.warm.length;
  tot.choices += c.choices.length;
  tot.world += c.world.length;
  tot.people += c.people.length;
  c.daily.forEach(function (d) { if (!seenD[d.text]) { seenD[d.text] = 1; tot.uniqueDaily++; } });
});
console.log('wrote', file);
console.log(tot);
console.log('file MB', (fs.statSync(file).size / 1024 / 1024).toFixed(2));
