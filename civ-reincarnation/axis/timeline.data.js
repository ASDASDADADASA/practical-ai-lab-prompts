/* 文明转生 · 唯一骨架内容文件
 * 程序只读这里与 content.fill.*.js；年份/地区/词表/模板/印记/规则全在内容侧。
 * UMD：浏览器挂 window.CivTimeline；Node 用 module.exports。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CivTimeline = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** @type {import('./types').TimelineData} */
  var DATA = {
    META: {
      title: '文明转生模拟器',
      version: '0.1.0-scratch',
      axisStart: -3000,
      axisEnd: 2026,
      lang: 'zh-CN',
      notes: [
        '出生年与寿命皆为本局生成，不是史料年份。',
        '无文字地区从轴起点就可投胎；「有没有人住」与「有没有同期文字」分开记。',
        '真人抽取权重【待先生定】；默认暂约五世遇一位，不写入玩家说明为先生定论。'
      ]
    },

    RULES: {
      gapTiers: [
        { id: 'near', min: 0, max: 8 },
        { id: 'gen', min: 20, max: 60 },
        { id: 'era', min: 90, max: 220 }
      ],
      /* 权重：早年压紧邻抬跨世；近世反过来。engine 按 progress 插值。 */
      gapWeightsEarly: { near: 1, gen: 3, era: 6 },
      gapWeightsLate: { near: 5, gen: 3, era: 1 },
      personHitDefault: 0.215, /* 产品定案：约五世遇一位真人层 */
      infantMaxAge: 5, /* 5 岁及以下走娃娃专属句，避免 4–5 岁串日常成人库 */
      /* 禁止写入死因池 */
      bannedDeathCauses: ['suicide', '自杀']
    },

    RECAP: {
      exactWhen: false, /* 恒 false：全画虚线 */
      legend: '图上每条线的起点年与长度，都是这一局里生成的，不是史料年份。',
      lineStyle: 'dashed'
    },

    /* —— 26 段：早年粗、近世细、近现代单列 —— */
    SEGMENTS: [
      { id: 's01', from: -3000, to: -2500, label: '早期河谷与四方' },
      { id: 's02', from: -2500, to: -2000, label: '青铜初现' },
      { id: 's03', from: -2000, to: -1500, label: '城邦与牧道' },
      { id: 's04', from: -1500, to: -1000, label: '晚青铜与迁徙' },
      { id: 's05', from: -1000, to: -700, label: '铁器初起' },
      { id: 's06', from: -700, to: -400, label: '列国纷立' },
      { id: 's07', from: -400, to: -100, label: '帝国雏形' },
      { id: 's08', from: -100, to: 100, label: '两汉与罗马前后' },
      { id: 's09', from: 100, to: 300, label: '古典晚期' },
      { id: 's10', from: 300, to: 500, label: '分裂与迁徙' },
      { id: 's11', from: 500, to: 700, label: '新信仰与新王朝' },
      { id: 's12', from: 700, to: 900, label: '丝路与海域' },
      { id: 's13', from: 900, to: 1100, label: '并立的盛世' },
      { id: 's14', from: 1100, to: 1200, label: '十二世纪' },
      { id: 's15', from: 1200, to: 1300, label: '十三世纪' },
      { id: 's16', from: 1300, to: 1400, label: '十四世纪' },
      { id: 's17', from: 1400, to: 1500, label: '十五世纪' },
      { id: 's18', from: 1500, to: 1600, label: '十六世纪' },
      { id: 's19', from: 1600, to: 1700, label: '十七世纪' },
      { id: 's20', from: 1700, to: 1800, label: '十八世纪' },
      { id: 's21', from: 1800, to: 1850, label: '十九世纪前半' },
      { id: 's22', from: 1850, to: 1900, label: '十九世纪后半' },
      { id: 's23', from: 1900, to: 1945, label: '二十世纪前半' },
      { id: 's24', from: 1945, to: 1980, label: '战后三十年' },
      { id: 's25', from: 1980, to: 2000, label: '世纪之交前' },
      { id: 's26', from: 2000, to: 2026, label: '进入二十一世纪' }
    ],

    /* —— 落点：中性地名；无文字者也从轴起点可投胎 ——
     * presentFrom：人何时就在（宽估，可早于轴起点）
     * writingFrom：有同期文字的大约年；null＝本轴内无/极晚
     * birthFrom：本轴允许投胎的起始年（通常 max(axisStart, presentFrom)）
     */
    REGIONS: [
      r('nile_valley', '尼罗河谷', -3000, -3000, ['garden', 'fish', 'farm'], '尼罗河谷定居农业与城邑传统久远（综述口径）'),
      r('mesopotamia', '两河流域', -3000, -3000, ['garden', 'farm', 'herd'], '两河流域城邦与楔形文书传统'),
      r('indus', '印度河流域', -3000, -2600, ['garden', 'farm', 'fish'], '印度河流域城市与后续文化层；早期文字性质有争议，writingFrom 取常见城市繁荣估'),
      r('yellow_river', '黄河流域', -3000, -1400, ['garden', 'farm', 'herd'], '黄河中下游新石器至青铜聚落；甲骨文约晚商'),
      r('yangtze', '长江中下游', -3000, -500, ['garden', 'fish', 'farm'], '长江中下游稻作与聚落；同期文字晚于黄河'),
      r('sw_china_hills', '中国西南山地', -3000, null, ['forage', 'garden', 'herd'], '西南山地长期有人居住；中原史书记载晚且他称禁用，本轴从起点可投胎'),
      r('aegean', '爱琴海沿岸', -3000, -1400, ['fish', 'garden', 'farm'], '爱琴海岛屿与沿岸聚落；线形文字等'),
      r('anatolia', '安纳托利亚', -3000, -1700, ['herd', 'farm', 'garden'], '安纳托利亚高原定居与王国传统'),
      r('levant', '东地中海沿岸', -3000, -3000, ['garden', 'farm', 'fish'], '东地中海沿岸城邑与字母传统'),
      r('iran_plateau', '伊朗高原', -3000, -600, ['herd', 'farm', 'garden'], '伊朗高原牧农混合；阿契美尼德以降文书增多'),
      r('central_asia_steppe', '中亚草原', -3000, null, ['herd', 'forage'], '欧亚草原牧猎人群长期活动；早期少同期本地文字'),
      r('sahel', '萨赫勒', -3000, null, ['herd', 'forage', 'garden'], '萨赫勒带牧农与渔猎；早期少本地同期文字'),
      r('west_africa_forest', '西非森林地带', -3000, null, ['forage', 'garden', 'fish'], '西非森林地带人群长期在场；早期少本地同期文字'),
      r('east_africa_rift', '东非裂谷带', -3000, null, ['forage', 'herd', 'fish'], '东非裂谷带人群长期在场；早期少本地同期文字'),
      r('southern_africa', '南部非洲高原', -3000, null, ['forage', 'herd'], '南部非洲高原采集与牧群；早期少本地同期文字'),
      r('andes', '安第斯山地', -3000, null, ['garden', 'herd', 'forage'], '安第斯山地驯化与聚落；结绳等记录传统与拼音文字不同，本轴 writingFrom 留空以免冒充'),
      r('mesoamerica', '中部美洲高地', -3000, -300, ['garden', 'farm', 'forage'], '中部美洲高地定居与农作物驯化；文字传统相对较晚'),
      r('amazon_basin', '亚马孙流域', -3000, null, ['forage', 'fish', 'garden'], '亚马孙流域人群长期在场；早期无拼音文字传统'),
      r('na_woodland', '北美林地', -3000, null, ['forage', 'fish', 'garden'], '北美东部林地人群长期在场；早期无拼音文字'),
      r('arctic_coast', '北极沿岸', -3000, null, ['fish', 'forage'], '北极沿岸渔猎人群长期在场；早期无拼音文字', ['干冷', '起风', '落雪', '返潮']),
      r('australia_arid', '澳大利亚干旱区', -3000, null, ['forage'], '澳大利亚大陆人群长期在场；早期无拼音文字', ['干热', '起风', '干冷', '扬尘']),
      r('tasmania', '塔斯马尼亚', -3000, null, ['forage', 'fish'], '塔斯马尼亚人群长期在场；早期无拼音文字', ['落雨', '起风', '干冷', '返潮']),
      r('new_guinea', '新几内亚高地', -3000, null, ['garden', 'forage'], '新几内亚高地园圃与采集；早期无拼音文字'),
      r('pacific_islands', '太平洋岛群', -3000, null, ['island', 'fish', 'garden'], '太平洋岛屿航海定居（具体岛链年代宽估）；早期无拼音文字'),
      r('japan_arch', '日本列岛', -3000, 500, ['fish', 'forage', 'garden'], '日本列岛绳文以降长期有人；汉字传入相对较晚'),
      r('korea_pen', '朝鲜半岛', -3000, 400, ['garden', 'fish', 'farm'], '朝鲜半岛聚落长期有人；文字使用相对较晚'),
      r('se_asia_mainland', '东南亚大陆', -3000, 600, ['garden', 'fish', 'forage'], '东南亚大陆稻作与河谷；碑铭传统相对较晚'),
      r('se_asia_islands', '东南亚群岛', -3000, 700, ['island', 'fish', 'garden'], '东南亚群岛航海与园圃；文字传统相对较晚'),
      r('europe_atlantic', '欧洲大西洋沿岸', -3000, -500, ['farm', 'fish', 'herd'], '欧洲大西洋沿岸农牧；本地字母传统晚于地中海'),
      r('europe_central', '欧洲中部', -3000, -100, ['farm', 'herd', 'garden'], '欧洲中部农牧聚落；文字使用随古典世界扩展'),
      r('scandinavia', '斯堪的纳维亚', -3000, 200, ['fish', 'forage', 'herd'], '斯堪的纳维亚渔猎牧；卢尼文等较晚', ['落雨', '起风', '干冷', '返潮']),
      r('british_isles', '不列颠群岛', -3000, 100, ['farm', 'fish', 'herd'], '不列颠群岛农牧；罗马前后文字增多', ['落雨', '起风', '返潮', '干冷']),
      r('caribbean', '加勒比诸岛', -3000, null, ['island', 'fish', 'garden'], '加勒比诸岛人群活动（具体迁徙年代宽估）；早期无拼音文字', ['闷热', '落雨', '起风', '返潮']),
      r('madagascar', '马达加斯加', -500, null, ['island', 'garden', 'fish'], '马达加斯加人类定居年代取常见宽估约前一千纪中后叶；早期无拼音文字', ['闷热', '落雨', '起风', '干热'])
    ],

    /* 词表：按生计／时代。程序只按 id 取，不写死具体词。 */
    SLOTS: {
      generic: {
        称呼: ['阿爸', '阿妈', '兄长', '村里人', '邻人'],
        物件: ['石片', '木碗', '草绳', '皮袋', '陶罐'],
        天气: ['落雨', '起风', '返潮', '干冷', '闷热']
      },
      forage: {
        称呼: ['同行的人', '带路的长辈', '背孩子的人'],
        物件: ['掘棍', '网兜', '石刀', '火绒', '壳碗'],
        地点: ['河谷', '丘坡', '灌丛边', '岩荫下', '水坑旁']
      },
      fish: {
        称呼: ['船上的人', '补网的人', '岸边的孩子'],
        物件: ['鱼叉', '网坠', '桨', '贝刀', '晒架'],
        地点: ['河口', '礁边', '浅滩', '码头', '潮间带']
      },
      herd: {
        称呼: ['看牲口的人', '帐篷里的长辈', '挤奶的人'],
        物件: ['皮鞭', '挤奶桶', '毡片', '鞍垫', '盐块'],
        地点: ['草场', '水源边', '冬营', '山口', '畜栏旁']
      },
      garden: {
        称呼: ['园子里的人', '掘地的长辈', '送饭的人'],
        物件: ['木锄', '种薯', '竹筐', '汲水罐', '篱笆门'],
        地点: ['坡地园', '宅边地', '溪边', '篱笆内', '储窖旁']
      },
      island: {
        称呼: ['礁上的人', '掌帆的人', '编席的人'],
        物件: ['贝钩', '椰壳碗', '草席', '小舟', '晒鱼架'],
        地点: ['潟湖', '礁盘', '沙滩', '屋檐下', '码头木桩旁']
      },
      farm: {
        称呼: ['田里的人', '村口的长辈', '碓米的人'],
        物件: ['锄头', '镰刀', '谷筐', '水桶', '磨盘'],
        地点: ['田垄', '渠边', '场院', '村口', '仓房前']
      },
      classic: {
        称呼: ['街坊', '掌柜', '驿卒', '塾里的先生', '庙祝'],
        物件: ['油纸伞', '账簿', '陶壶', '布鞋', '灯盏'],
        地点: ['巷口', '河埠', '集市', '城门洞', '桥边']
      },
      modern: {
        称呼: ['同事', '邻居', '站台的人', '值班的人'],
        物件: ['车票', '钥匙串', '雨衣', '收音机', '搪瓷缸'],
        地点: ['站台', '弄堂', '街口', '菜场', '楼梯口']
      }
    },

    /* 通用句子模板：空位名必须能在 SLOTS 或投胎时解析 */
    TEMPLATES: {
      birth: [
        '你落在{地名}，{天气}的夜里，有人把你抱进怀里。',
        '你出生在{地名}的{地点}，窗外只有风声。'
      ],
      infant: [
        '你还不会走路，趴在{称呼}背上，听见远处有人喊。',
        '你发烧的那天，有人用湿布贴在你额上。',
        '你只记得烟火味，和一只晃来晃去的壳碗。'
      ],
      childhood: [
        '你跟着{称呼}去{地点}，脚上的泥一路掉。',
        '你偷偷摸过{物件}，被轻轻拍了一下手背。'
      ],
      daily: [
        '你在{地点}收拾{物件}，直到天色暗下来。',
        '你把{物件}递给{称呼}，对方点了点头。'
      ],
      warm: [
        '下雨时，{称呼}把干的一边席子挪给你。',
        '夜里有人把冷掉的汤又热了一回，碗沿还烫。'
      ],
      death: [
        '你合上眼时，身边还放着那只{物件}。',
        '最后一声咳嗽过后，屋里只剩下{天气}。'
      ],
      infantDeath: [
        '你没能熬过那个冬天，{称呼}把你小小的包裹收进怀里。',
        '你离开时，窗外的{天气}还没停。'
      ]
    },

    IMPRINTS: [
      {
        id: 'kept_stone',
        writeWhen: { kinds: ['choice'], tags: ['keep_object'] },
        readIn: ['daily', 'warm'],
        text: '你袖口里仍藏着上一世摸过的那块光滑石片。',
        recap: '袖中石片'
      },
      {
        id: 'kept_warmth',
        writeWhen: { kinds: ['choice'], tags: ['keep_object'] },
        readIn: ['warm'],
        text: '指腹蹭到一点旧器物的棱角，像有另一世的体温。',
        recap: '旧物余温'
      },
      {
        id: 'river_fear',
        writeWhen: { kinds: ['choice'], tags: ['river_accident'] },
        readIn: ['daily'],
        text: '靠近深水时，你总会下意识停半步。',
        recap: '怕深水'
      },
      {
        id: 'river_listen',
        writeWhen: { kinds: ['choice'], tags: ['river_accident'] },
        readIn: ['daily', 'warm'],
        text: '雨声大起来时，你会先侧耳听水流有没有变急。',
        recap: '听水声'
      }
    ],

    /* 分年龄死亡率（建模）。engine 逐年抽；1543 年前对玩家标 modeled。 */
    MORTALITY: {
      default: {
        credibility: 'modeled',
        basis: '粗估分年龄死亡概率，仅供本局抽样，不是历史生命表原样。',
        bands: [
          { maxAge: 1, p: 0.22 },
          { maxAge: 5, p: 0.06 },
          { maxAge: 15, p: 0.02 },
          { maxAge: 40, p: 0.015 },
          { maxAge: 60, p: 0.03 },
          { maxAge: 80, p: 0.08 },
          { maxAge: 100, p: 0.2 }
        ]
      },
      early: {
        credibility: 'modeled',
        basis: '轴前段婴儿与儿童死亡概率抬高的粗估，非史实逐年值。',
        beforeYear: 1543,
        bands: [
          { maxAge: 1, p: 0.27 },
          { maxAge: 5, p: 0.08 },
          { maxAge: 15, p: 0.025 },
          { maxAge: 40, p: 0.018 },
          { maxAge: 60, p: 0.035 },
          { maxAge: 80, p: 0.09 },
          { maxAge: 100, p: 0.22 }
        ]
      },
      late: {
        credibility: 'modeled',
        basis: '近现代婴儿死亡下降的粗估，仍非精确生命表。',
        fromYear: 1900,
        bands: [
          { maxAge: 1, p: 0.08 },
          { maxAge: 5, p: 0.02 },
          { maxAge: 15, p: 0.008 },
          { maxAge: 40, p: 0.01 },
          { maxAge: 60, p: 0.02 },
          { maxAge: 80, p: 0.06 },
          { maxAge: 100, p: 0.18 }
        ]
      }
    },

    /* 内容层容器：由 content.fill.*.js 填入。骨架先给空壳保证字段齐。 */
    CONTENT: {}
  };

  function r(id, label, presentFrom, writingFrom, livelihoods, basis, weather) {
    var axisStart = -3000;
    var birthFrom = presentFrom < axisStart ? axisStart : presentFrom;
    var row = {
      id: id,
      label: label,
      presentFrom: presentFrom,
      writingFrom: writingFrom,
      birthFrom: birthFrom,
      livelihoods: livelihoods,
      basis: basis
    };
    if (weather && weather.length) row.weather = weather;
    return row;
  }

  /* 每段预置空内容壳，便于填充文件按段写入 */
  DATA.SEGMENTS.forEach(function (seg) {
    DATA.CONTENT[seg.id] = {
      world: [],
      people: [],
      daily: [],
      warm: [],
      choices: [],
      names: { style: 'honorific_only', pool: ['阿大', '阿二', '阿宁', '小禾', '石子'] }
    };
  });

  return DATA;
});
