/* 每段追加的世界／真人条目：具体可感，带区域 zones，避免只靠时代全球旁白 */
'use strict';

function approx(text, range, basis, recap, zones) {
  var o = { text: text, credibility: 'approx', approx: { range: range, basis: basis }, recap: recap || text.slice(0, 16) };
  if (zones && zones.length) o.when = { zones: zones };
  return o;
}
function personApprox(text, range, basis, zones) {
  var o = { text: text, credibility: 'approx', approx: { range: range, basis: basis }, recap: '传闻中的人' };
  if (zones && zones.length) o.when = { zones: zones };
  return o;
}

/** @type {Record<string,{world:any[],people:any[]}>} */
var PAD = {
  s01: {
    world: [
      approx('河谷与湖岸的聚落为争水、争滩涂会吵到动手，但很少留下名字。', '约前三千纪', '早期农业冲突考古综述', '争水', ['near_east', 'east_asia', 'africa']),
      approx('黑曜石与贝壳珠子能走出几百里，路径靠口传。', '约前三千纪', '史前交换网络', '珠子远行', ['americas', 'near_east', 'oceania']),
      approx('牧群过境时，定居点的狗会先叫一整夜。', '约前三千纪', '农牧接触地带常识', '狗先叫', ['steppe', 'near_east', 'africa']),
      approx('北极沿岸的冬营把兽脂灯芯剪得很短，为了省一夜的油。', '约前三千纪', '北极考古日常', '省灯油', ['arctic']),
      approx('安第斯高地的薯窖要用石板压严，防霜渗进去。', '约前三千纪', '安第斯驯化综述', '压薯窖', ['americas']),
      approx('太平洋环礁上，淡水比鱼更要精打细算。', '约前三千纪', '太平洋史前定居', '淡水紧', ['oceania', 'pacific']),
      approx('萨赫勒旱季里，井边的排队比议事更早开始。', '约前三千纪', '西非史前水源', '井边排', ['africa']),
      approx('没有同期本地文字的地方，人也在用火、用网、用掘棍。', '约前三千纪', '本轴铁律', '无文字也在场', ['global'])
    ],
    people: [
      personApprox('会看星定方向的老人，名字只在夜里被叫。', '约前三千纪', '口述导航者', ['oceania', 'pacific', 'africa']),
      personApprox('接生的人用草药止血，不收钱，收一块干肉。', '约前三千纪', '无名接生者', ['global']),
      personApprox('磨石斧的学徒手上全是茧，师傅不许他先开口。', '约前三千纪', '石器手工业', ['global']),
      personApprox('冰面上凿孔的人一夜换两班，手套里结霜。', '约前三千纪', '北极渔猎', ['arctic'])
    ]
  },
  s02: {
    world: [
      approx('青铜刃在墓里比在田里更常见——活人还在用石头与骨头。', '约前两千纪前半', '早期青铜社会分层综述', '青铜多在墓', ['near_east', 'east_asia', 'europe']),
      approx('城墙加高的那几年，郊外的柴薪变得难找。', '约前两千纪', '早期城市燃料需求', '柴薪紧张', ['near_east', 'east_asia']),
      approx('北美林地的坚果仓要防鼠，仓底垫石比木板更常见。', '约前两千纪', '北美史前仓储', '防鼠仓', ['americas']),
      approx('亚马孙河汛涨时，园圃要挪到更高的土台。', '约前两千纪', '亚马孙园圃传统', '挪土台', ['americas']),
      approx('澳大利亚干旱区的水坑知识按歌谣传，外人听不懂词。', '约前两千纪', '澳大拉西亚口传', '水坑歌', ['oceania'])
    ],
    people: [
      personApprox('司炉的人一夜换三班，灰进眼睛也不停。', '约前两千纪', '冶金辅助劳动', ['near_east', 'east_asia']),
      personApprox('泥板上有一批学徒的名字，大半只出现一次。', '约前两千纪', '楔形学徒名录残片传统', ['near_east']),
      personApprox('背着掘棍巡水源的人，脚印比名字先被记住。', '约前两千纪', '采集社会导航', ['oceania', 'africa'])
    ]
  },
  s03: {
    world: [
      approx('牧道与城邦交界处，盐和皮张比金币更常被提起。', '约前两千纪中叶', '牧农贸易', '盐与皮', ['steppe', 'near_east']),
      approx('一场疫病能让半个渡口空掉，船却还停在岸边。', '约前两千纪', '早期传染病社会影响', '渡口空', ['global']),
      approx('中部美洲高地的玉米仓在旱年要加派夜哨。', '约前两千纪', '中美洲农业', '玉米夜哨', ['americas']),
      approx('东非裂谷带的牲口饮水点，争端比盟约更常见。', '约前两千纪', '东非牧群社会', '饮水争', ['africa'])
    ],
    people: [
      personApprox('摆渡人按水位改价，不会写字，账记在木棍刻痕上。', '约前两千纪', '渡口经济', ['global']),
      personApprox('高原向导靠地貌认路，地图是后来的事。', '约前两千纪', '无文字导航', ['americas', 'africa', 'oceania'])
    ]
  },
  s04: {
    world: [
      approx('海上来的消息互相矛盾：有人说港口被烧，有人说只是抢了粮。', '约前1200前后', '晚青铜动荡记忆形态', '消息矛盾', ['near_east', 'europe']),
      approx('铁刃开始出现在边地，但修理它的人比铸造它的人更多。', '约前一千纪初', '早期铁器传播', '修理更多', ['near_east', 'europe', 'east_asia']),
      approx('塔斯马尼亚沿岸的壳丘一年高一层，潮味进屋里。', '约前一千纪', '澳大拉西亚史前', '壳丘', ['oceania']),
      approx('西非森林边缘的铁渣堆，比神庙地基更早冒烟。', '约前一千纪初', '西非早期铁器', '铁渣烟', ['africa'])
    ],
    people: [
      personApprox('会修船缝的人脚上常年沾着沥青味。', '约前一千纪初', '航海手工业', ['near_east', 'europe', 'pacific']),
      personApprox('极地冬夜里补网的人把兽脂灯遮到只剩一条缝。', '约前一千纪', '北极渔猎', ['arctic'])
    ]
  },
  s05: {
    world: [
      approx('铁器作坊的烟柱比神庙香火更早被远处看见。', '约前一千纪前半', '早期铁器时代景观', '烟柱', ['near_east', 'europe', 'east_asia']),
      approx('边市上两种话夹杂，买卖靠比手画脚也成。', '约前一千纪', '边疆市场', '双语市', ['steppe', 'near_east', 'africa']),
      approx('安第斯梯田的渠闸石板要按霜期起落。', '约前一千纪', '安第斯水利', '渠闸', ['americas']),
      approx('太平洋岛群之间，独木舟比王名传得更远。', '约前一千纪', '太平洋航海', '舟更远', ['oceania', 'pacific'])
    ],
    people: [
      personApprox('拉风箱的学徒一天喊不出完整句子。', '约前一千纪', '铁匠铺劳动', ['near_east', 'europe', 'east_asia']),
      personApprox('礁盘上收网的少年按潮声决定收线。', '约前一千纪', '岛礁渔捞', ['pacific', 'oceania'])
    ]
  },
  s06: {
    world: [
      approx('列国之间的路比法令更先互通，商贩比使者勤。', '约前8–前5世纪', '轴心时代交通', '商贩更勤', ['east_asia', 'near_east']),
      approx('城邦公民大会的嘈杂声，到不了城外三里的田头。', '约前5世纪', '古典城邦社会空间', '田头听不见', ['europe']),
      approx('萨赫勒市集上，盐块比铜块更好论价。', '约前一千纪中叶', '西非贸易', '盐论价', ['africa']),
      approx('北美林地冬季的猎道要用记号树指路。', '约前5世纪', '北美林地导航', '记号树', ['americas'])
    ],
    people: [
      personApprox('写状纸的人按行数收钱，墨点溅在袖口。', '约前4世纪', '书写服务业', ['east_asia', 'near_east', 'europe']),
      personApprox('草原上挤奶的人比战士更早起身。', '约前5世纪', '游牧劳动', ['steppe'])
    ]
  },
  s07: {
    world: [
      approx('驰道修通后，驿马比文人先认识远方的土。', '约前3–前2世纪', '早期帝国交通', '驿马先到', ['east_asia']),
      approx('军团过境的村子，鸡鸭要先藏进地窖。', '约前3世纪', '军事通行与农村', '藏鸡', ['europe', 'near_east']),
      approx('中部美洲石碑落成时，远村的人只闻到新烧的石灰味。', '约前2世纪', '中美洲古典前夜', '石灰味', ['americas']),
      approx('印度洋沿岸的季风船队把珠子和香料卸在同一条沙滩。', '约前2世纪', '印度洋贸易', '珠子香料', ['africa', 'south_asia', 'oceania'])
    ],
    people: [
      personApprox('译员站在两军之间，两边都盯着他的嘴。', '约前3世纪', '军事翻译', ['east_asia', 'near_east', 'europe']),
      personApprox('驼队夜里换班的人只报水囊还剩几成。', '约前2世纪', '沙漠商队', ['africa', 'near_east'])
    ]
  },
  s08: {
    world: [
      approx('驿道邮人换马的声音，比诏书先传到下一站。', '约前后两个世纪', '邮驿', '换马声', ['east_asia']),
      approx('港口验货的粉笔印，第二天就被潮气糊掉。', '约1世纪', '贸易港口日常', '粉笔印', ['europe', 'near_east']),
      approx('北极夏季的渔营把晒架排到潮线以上。', '约1世纪', '北极季节营', '晒架', ['arctic']),
      approx('萨赫勒雨季来临前，粮囤要用泥封边缝。', '约1–2世纪', '西非仓储', '泥封囤', ['africa'])
    ],
    people: [
      personApprox('烽火台戍卒靠口哨传更，喉咙一年到头干着。', '约1–2世纪', '边防', ['east_asia', 'near_east']),
      personApprox('潟湖边修舟的人闻得出木料是否蛀空。', '约1世纪', '岛礁手工业', ['pacific', 'oceania'])
    ]
  },
  s09: {
    world: [
      approx('病坊门口的队伍比市集还长，药却越分越薄。', '约2–3世纪', '慈善医疗', '药越薄', ['east_asia', 'europe', 'near_east']),
      approx('新信仰的粥棚支起来，旧神龛的香灰还没冷。', '约3世纪', '宗教更迭日常', '粥棚', ['europe', 'near_east', 'east_asia']),
      approx('玛雅城邦外围的园圃，在旱年要轮流守夜防偷水。', '约3–4世纪', '中美洲古典期', '守水', ['americas']),
      approx('新几内亚高地的园篱要加高，免得猪拱进芋田。', '约3世纪', '美拉尼西亚园圃', '防猪', ['oceania'])
    ],
    people: [
      personApprox('稳婆比郎中更常被半夜叫醒。', '约2–3世纪', '生育照护', ['global']),
      personApprox('极地冬猎归来的人先把靴里的雪倒净。', '约3世纪', '北极日常', ['arctic'])
    ]
  },
  s10: {
    world: [
      approx('逃难的队伍里，带头的只是个认路的人。', '约4–5世纪', '迁徙时代', '认路的人', ['europe', 'east_asia', 'steppe']),
      approx('渡江船价一天一个样，行李先被掂重量。', '约4–5世纪', '战乱交通', '船价', ['east_asia']),
      approx('安第斯山口的石标被霜剥落一层，行路人重新堆高。', '约5世纪', '安第斯交通', '石标', ['americas']),
      approx('东非海岸的贸易帆船按季风进出港。', '约5–6世纪', '斯瓦希里海岸前史', '季风港', ['africa'])
    ],
    people: [
      personApprox('收留孤儿的人家把床铺得更挤。', '约5世纪', '战乱慈善', ['global']),
      personApprox('草原上带路的人只收一小袋盐。', '约5世纪', '柔然—突厥前史侧写', ['steppe'])
    ]
  },
  s11: {
    world: [
      approx('运河纤夫的号子比衙门文告传得远。', '约7–8世纪', '运河社会', '号子', ['east_asia']),
      approx('沙漠商队按星认路，白天把脸埋进领口躲风沙。', '约7世纪', '沙漠交通', '按星', ['near_east', 'africa']),
      approx('波利尼西亚远端航路上，淡水葫芦比货物更先清点。', '约7–8世纪', '太平洋远端定居', '淡水葫芦', ['oceania', 'pacific']),
      approx('西非林缘的铁匠铺烟柱，成为远村认路的标志。', '约7世纪', '西非早期国家前夜', '铁匠烟', ['africa'])
    ],
    people: [
      personApprox('译场笔受把梵语听成汉语，腕上全是墨。', '约7世纪', '佛典翻译', ['east_asia']),
      personApprox('沙漠向导按星认路，白天很少开口。', '约7世纪', '沙漠交通', ['near_east', 'africa'])
    ]
  },
  s12: {
    world: [
      approx('海船按季风排期，误了风就要在港里吃空米。', '约8–9世纪', '印度洋航海', '误风', ['oceania', 'south_asia', 'africa', 'se_asia']),
      approx('藩镇牙兵花名册上的名字，比战报上的多得多。', '约8–9世纪', '藩镇社会', '花名册', ['east_asia']),
      approx('维京船队靠岸的村子，先藏粮再藏人。', '约9世纪', '北欧航海冲击', '藏粮', ['europe', 'arctic']),
      approx('加勒比诸岛的独木舟往来，比欧洲海图早许多个世纪。', '约9世纪', '加勒比航海传统', '岛舟', ['americas', 'pacific'])
    ],
    people: [
      personApprox('纸工坊学徒手臂常年浸在纸浆里。', '约9世纪', '造纸', ['east_asia']),
      personApprox('维京桨手多数只留下绰号。', '约9世纪', '北欧航海社会', ['europe', 'arctic'])
    ]
  },
  s13: {
    world: [
      approx('汴河码头脚夫按件计价，汗把号衣印透。', '约10–11世纪', '北宋城市', '按件', ['east_asia']),
      approx('书院门外卖炊饼的人比山长更早开门。', '约11世纪', '城市日常', '炊饼', ['east_asia']),
      approx('西非贸易城里，金沙和盐块在同一张席上过秤。', '约10–11世纪', '西非中世纪贸易', '金盐秤', ['africa']),
      approx('欧洲城堡外的磨坊，按水位决定是否开闸。', '约11世纪', '中世纪技术社会', '磨坊闸', ['europe'])
    ],
    people: [
      personApprox('波斯商人在客栈用自己的秤复核。', '约11世纪', '陆上贸易', ['near_east', 'steppe']),
      personApprox('高丽通事在馆驿练习汉语声调。', '约11世纪', '东亚外交', ['east_asia'])
    ]
  },
  s14: {
    world: [
      approx('逃难船上稳婆一夜接生两个孩子，舱里没有灯。', '约12世纪', '战乱流动', '舱里接生', ['east_asia']),
      approx('欧洲抄写室的修士手腕有墨斑，窗玻璃很小。', '约12世纪', '书籍制作', '墨斑', ['europe']),
      approx('东南亚水稻平原的水闸，按雨讯轮流派工。', '约12世纪', '东南亚古代水利', '派工闸', ['se_asia']),
      approx('安第斯驿路上的结绳信使，比口头传言更少走样。', '约12世纪', '安第斯记录传统', '结绳', ['americas'])
    ],
    people: [
      personApprox('临安茶馆说书人按回收费。', '约12世纪', '城市文化', ['east_asia']),
      personApprox('十字军港口的翻译按航次换钱。', '约12世纪', '地中海官港', ['near_east', 'europe'])
    ]
  },
  s15: {
    world: [
      approx('驿站通事会三种招呼语，错一句可能挨鞭。', '约13世纪', '蒙元驿站', '通事', ['east_asia', 'steppe']),
      approx('海上船主按季风排船期，水手按港口换土产。', '约13世纪', '航海习惯', '换土产', ['oceania', 'south_asia', 'africa', 'se_asia']),
      approx('东非海岸贸易城镇的珊瑚墙，夜里反着月光。', '约13世纪', '斯瓦希里海岸', '珊瑚墙', ['africa']),
      approx('北美林地冬猎归来，烟把棚顶熏成深褐。', '约13世纪', '北美林地生活', '熏棚', ['americas'])
    ],
    people: [
      personApprox('宫廷厨役只被叫作灶上的人。', '约13世纪', '宫廷匿名', ['east_asia', 'near_east', 'europe']),
      personApprox('草原挤奶妇比战士更早起身。', '约13世纪', '游牧劳动', ['steppe'])
    ]
  },
  s16: {
    world: [
      approx('瘟疫过后，坟地的新土还没有长草。', '约14世纪', '黑死病社会史', '新土', ['europe', 'near_east']),
      approx('织户把成品背到城里，换回盐与铁。', '约14世纪', '农村手工业', '换盐铁', ['east_asia', 'europe']),
      approx('西非大型政治体的商路，雨季会改道绕沼泽。', '约14世纪', '西非中世纪史', '雨季改道', ['africa']),
      approx('爪哇海域的商船按季风挤进港口。', '约14世纪', '东南亚海上史', '挤港', ['se_asia', 'oceania'])
    ],
    people: [
      personApprox('城门吏查路引查到眼酸。', '约14世纪', '城市管理', ['east_asia', 'europe']),
      personApprox('威尼斯划船奴的名字写在合同边角。', '约14世纪', '地中海苦役', ['europe'])
    ]
  },
  s17: {
    world: [
      approx('印刷铺排字工手指被铅块烫出茧。', '约15世纪', '印刷手工业', '铅茧', ['europe', 'east_asia']),
      approx('运河闸工按水情起落板，误一时辰要挨骂。', '约15世纪', '运河工程', '闸工', ['east_asia']),
      approx('跨大西洋航行把陌生疫病与作物一起带上岸。', '约15世纪末', '大航海接触', '疫病作物', ['americas', 'europe', 'africa']),
      approx('太平洋更多岛群被画进欧洲海图，本地航路本已更早存在。', '约15世纪', '航海接触史', '海图晚到', ['oceania', 'pacific'])
    ],
    people: [
      personApprox('船队水手多数只留下花名。', '约15世纪', '航海名录残缺', ['global']),
      personApprox('美洲沿岸的翻译常常是被迫学会语言的人。', '约15世纪末', '早期殖民接触', ['americas'])
    ]
  },
  s18: {
    world: [
      approx('银矿坑道里的人把蜡烛咬在牙间。', '约16世纪', '美洲矿业劳动', '咬蜡烛', ['americas']),
      approx('口岸通事按船收钱，口音一天换好几套。', '约16世纪', '早期口岸', '通事', ['east_asia', 'se_asia']),
      approx('大西洋强制迁徙的船舱里，淡水按勺计量。', '约16世纪', '奴隶贸易研究', '淡水勺', ['africa', 'americas', 'europe']),
      approx('北极捕鲸站的油渣味，能飘到几里外的营地。', '约16世纪', '早期近代北极捕猎', '油渣', ['arctic'])
    ],
    people: [
      personApprox('窑工在釉色配方上互相留一手。', '约16世纪', '手工业秘密', ['east_asia']),
      personApprox('银矿坑道里的领班用哨声代替口令。', '约16世纪', '美洲矿业', ['americas'])
    ]
  },
  s19: {
    world: [
      approx('帆船厨师用有限淡水算粥的稠度。', '约17世纪', '航海日常', '算粥', ['global']),
      approx('咖啡馆传新闻的人比报纸快半步。', '约17世纪末', '公共领域萌芽', '快半步', ['europe']),
      approx('德川海禁下的沿岸渔村，仍按潮汛出港。', '约17世纪', '江户沿海社会', '潮汛', ['east_asia']),
      approx('种植园账房把人写成列，名字却常被涂改。', '约17世纪', '早期近代奴隶制', '涂改名', ['americas', 'africa'])
    ],
    people: [
      personApprox('显微镜旁的助手负责擦镜片。', '约17世纪', '科学助手', ['europe']),
      personApprox('荷兰商馆书记把货单抄三份。', '约17世纪', '公司档案', ['se_asia', 'europe', 'east_asia'])
    ]
  },
  s20: {
    world: [
      approx('纺纱厂童工的身高刚过机台。', '约18世纪后半', '工业革命劳动', '童工身高', ['europe']),
      approx('漕船水手在闸口打牌等水。', '约18世纪', '漕运社会', '等水', ['east_asia']),
      approx('太平洋测绘船靠岸时，淡水交换比礼物更先谈妥。', '约18世纪', '航海探险接触', '换淡水', ['oceania', 'pacific']),
      approx('西非海岸堡垒外的市集，火药味混着棕榈酒味。', '约18世纪', '大西洋贸易口岸', '堡垒市', ['africa'])
    ],
    people: [
      personApprox('百科全书刻工把图版反着看。', '约18世纪', '启蒙出版', ['europe']),
      personApprox('种植园逃亡者沿着河道夜里走。', '约18世纪', '废奴与逃亡', ['americas'])
    ]
  },
  s21: {
    world: [
      approx('铁路测量队员在泥地里摔坏过两支标尺。', '约1800–1850', '早期铁路', '摔标尺', ['europe', 'east_asia', 'americas']),
      approx('口岸翻译站着把两造的骂声压成官话。', '约1840年代', '条约口岸', '压成官话', ['east_asia']),
      approx('拉丁美洲独立战争后的市集，旧税名还挂在木牌上。', '约1820–1850', '拉美独立后社会', '旧税牌', ['americas']),
      approx('澳大利亚殖民边地的水车，比教堂尖顶先立起来。', '约1800–1850', '澳殖民边地', '水车先', ['oceania'])
    ],
    people: [
      personApprox('蒸汽船司炉把煤铲到臂酸。', '约1830–1850', '蒸汽航运', ['europe', 'east_asia', 'americas']),
      personApprox('废奴集会上发册子的人手指全是油墨。', '约1830–1850', '废奴运动', ['europe', 'americas'])
    ]
  },
  s22: {
    world: [
      approx('电报生的手指终年是墨与铜的味道。', '约19世纪后半', '电信史', '墨与铜', ['east_asia', 'europe', 'americas']),
      approx('织厂女工把编号签别在衣襟内侧。', '约19世纪后半', '工厂劳动', '编号签', ['east_asia', 'europe']),
      approx('非洲内陆的传教站药柜，奎宁比圣经更先用完。', '约19世纪后半', '殖民医学接触', '奎宁', ['africa']),
      approx('北极科考船的给养清单上，皮革与煤油并排。', '约19世纪后半', '极地探险后勤', '煤油皮', ['arctic'])
    ],
    people: [
      personApprox('华工把家信读了许多遍。', '约19世纪后半', '移民劳动史', ['east_asia', 'americas']),
      personApprox('矿坑领班用哨声代替口令。', '约19世纪后半', '矿业劳动', ['americas', 'europe', 'africa'])
    ]
  },
  s23: {
    world: [
      approx('战壕里的通信兵把湿掉的纸烤干再写。', '约1914–1918', '一战日常', '烤纸', ['europe']),
      approx('防空警报响起时，人往地铁站里涌。', '约1940s', '二战防空', '涌进站', ['europe', 'east_asia']),
      approx('太平洋战场的岛礁上，淡水比子弹更稀缺。', '约1941–1945', '太平洋战争后勤', '淡水稀', ['oceania', 'pacific']),
      approx('北非战场的沙把枪栓卡住，枪油要省着擦。', '约1940–1943', '二战北非', '沙卡栓', ['africa', 'near_east'])
    ],
    people: [
      personApprox('难民营的医生把磺胺分得很紧。', '约1940s', '战时医疗', ['global']),
      personApprox('逃难妇孺把钥匙缝进衣角。', '约1930–1940s', '抗战迁徙', ['east_asia'])
    ]
  },
  s24: {
    world: [
      approx('复员军人把军毯改成孩子的褥子。', '约1945–1950s', '复员社会', '军毯褥子', ['east_asia', 'europe']),
      approx('识字班的灯常熏黑鼻孔。', '约1950s', '扫盲日常', '熏黑鼻孔', ['east_asia', 'africa']),
      approx('去殖民化浪潮里，新国旗比新课本先到村里。', '约1950–1970s', '去殖民化社会', '旗先到', ['africa', 'se_asia', 'oceania']),
      approx('冷战雷达站的嗡鸣，比村里发电机更稳。', '约1950–1970s', '冷战边地设施', '雷达嗡', ['arctic', 'europe', 'americas'])
    ],
    people: [
      personApprox('放映员把胶片接好再摇铃。', '约1950–1970s', '农村放映队', ['east_asia']),
      personApprox('志愿垦荒的人把种子袋抱在胸前。', '约1950–1960s', '农业动员', ['east_asia', 'americas', 'africa'])
    ]
  },
  s25: {
    world: [
      approx('传呼台话务员嗓子哑了还接着接。', '约1990s', '通信业转型', '嗓子哑', ['east_asia']),
      approx('网吧计时条一截一截撕。', '约1998–2000', '早期网吧', '撕计时条', ['east_asia']),
      approx('BP 机响时，人要跑去回公共电话。', '约1990s', '通信史日常', 'BP机', ['east_asia']),
      approx('集装箱港口的吊车灯彻夜不灭。', '约1980–2000', '全球化航运', '吊车灯', ['global']),
      approx('萨赫勒旱季援助站的面粉袋印着不同国旗。', '约1980–2000', '人道援助现场', '面粉袋', ['africa']),
      approx('太平洋岛国潮位上涨，屋柱要再垫高一层。', '约1990–2000', '海平面感知日常', '垫屋柱', ['oceania', 'pacific'])
    ],
    people: [
      personApprox('下岗后摆摊的人每天先擦玻璃柜。', '约1990s', '国企改革社会', ['east_asia']),
      personApprox('传呼台的夜班话务员用含片顶嗓子。', '约1990s', '通信业', ['east_asia']),
      personApprox('录像厅收票的人在门帘后数钱。', '约1990s', '城市娱乐业', ['east_asia']),
      personApprox('打工宿舍里有人用半导体听半夜的戏。', '约1980–1990s', '流动人口日常', ['east_asia']),
      personApprox('边境集市的兑换商一天换三种货币。', '约1990s', '后冷战边境经济', ['europe', 'africa', 'se_asia'])
    ]
  },
  s26: {
    world: [
      approx('送件的人在雨里把面单塞进防水袋。', '约2010s', '平台劳动', '防水袋', ['east_asia']),
      approx('采样点志愿者换了一箱手套。', '约2020–2022', '防疫现场', '换手套', ['global']),
      approx('骑手把热汤罐夹在车筐里转弯。', '约2015–2026', '外卖劳动', '热汤罐', ['east_asia']),
      approx('短视频直播间的灯光比窗外的天亮。', '约2018–2026', '平台经济日常', '直播灯', ['east_asia', 'global']),
      approx('北极监测站的传感器被霜糊住，要人工刮开。', '约2010–2026', '极地气候观测', '刮霜', ['arctic']),
      approx('太平洋环礁的淡化装置比发电机更常检修。', '约2010–2026', '岛国基础设施', '淡化检修', ['oceania', 'pacific']),
      approx('萨赫勒手机转账比现金更早到达旱季市集。', '约2015–2026', '非洲移动支付', '手机转账', ['africa'])
    ],
    people: [
      personApprox('居家办公的人把摄像头角度挪开乱衣服。', '约2020–2022', '居家工作', ['global']),
      personApprox('社区团购提货点用粉笔写门牌号。', '约2020–2022', '疫情供应', ['east_asia']),
      personApprox('夜班写字的人把键帽敲到指节发响。', '约2010–2026', '互联网从业', ['global']),
      personApprox('核酸点的志愿者喊号喊到声音发哑。', '约2020–2022', '防疫现场', ['east_asia']),
      personApprox('岛上修淡化管的人靴子常年湿着。', '约2015–2026', '岛国基建', ['oceania', 'pacific'])
    ]
  }
};

module.exports = PAD;
