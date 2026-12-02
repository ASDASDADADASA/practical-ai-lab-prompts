/* 世界层：贴身可感（你听见／门口／夜里），按段×大区；取代通史讲义句 */
'use strict';

function L(text, zones, recap, regions) {
  var o = {
    text: text,
    credibility: 'approx',
    approx: { range: '本段年代宽估', basis: '分区日常氛围（非单点年表）' },
    when: { zones: zones && zones.length ? zones : ['global'] }
  };
  if (recap) o.recap = recap;
  if (regions && regions.length) o.when.regions = regions;
  return o;
}

function pack(lines) {
  return lines;
}

/** 每段至少若干条「你…」现场句，覆盖主要大区 */
function seg(lines) { return pack(lines); }

var LIVED = {
  s01: seg([
    L('你蹲在渠边打水，上游木棍敲桶争水，水花溅到你膝上。', ['near_east', 'africa'], '渠边溅水', ['nile_valley', 'mesopotamia', 'levant']),
    L('夜里狗先叫起来，你知道牧群又从暗处擦边过去。', ['steppe', 'near_east', 'africa'], '狗先叫'),
    L('你把兽脂灯芯剪短一截，省过这夜的油。', ['arctic'], '省灯油'),
    L('你用石板压严薯窖口，怕霜气渗进去。', ['americas'], '压薯窖', ['andes', 'mesoamerica']),
    L('环礁上你把淡水罐藏进阴影，比藏鱼更紧。', ['oceania', 'pacific'], '淡水紧', ['pacific_islands', 'se_asia_islands']),
    L('井边排队的人比议事的人到得更早，你站在队尾听他们骂旱。', ['africa'], '井边排', ['southern_africa', 'sahel', 'east_africa_rift', 'west_africa_forest']),
    L('你把贝壳珠按进棕榈叶包，要拿去高地换盐巴。', ['oceania'], '珠换盐', ['new_guinea', 'pacific_islands']),
    L('市集上你用两粒琉璃珠换一小撮盐，秤星被风吹歪。', ['near_east'], '珠换盐', ['anatolia', 'levant', 'mesopotamia']),
    L('河滩上你把湿网摊开，看对岸有人抬木桶抢着汲水。', ['east_asia'], '河滩汲水', ['yellow_river', 'yangtze'])
  ]),
  s02: seg([
    L('你路过工棚，青铜浇铸的热风扑脸，比哭声还连。', ['near_east', 'east_asia'], '浇铸热'),
    L('城墙加高的那年，你走更远才拾得到柴。', ['near_east', 'east_asia'], '柴远'),
    L('你把坚果仓底垫上石板，听老鼠在夜里改道。', ['americas'], '防鼠仓', ['na_woodland', 'mesoamerica']),
    L('河汛涨时你把园圃挪上土台，泥糊到膝。', ['americas'], '挪土台', ['amazon_basin', 'caribbean']),
    L('霜季你把梯田渠闸石板抬高一指，手被水咬白。', ['americas'], '抬闸', ['andes']),
    L('你跟着歌谣找水坑，词外人听不懂，脚步却稳。', ['oceania'], '水坑歌'),
    L('铁渣堆边你捂住口鼻，烟比神庙香更早扑脸。', ['africa'], '铁渣烟')
  ]),
  s03: seg([
    L('边市上你用盐块换皮张，金币的名字没人提。', ['steppe', 'near_east'], '盐换皮'),
    L('渡口空了半边，你看见船还栓着，绳却松了。', ['global'], '渡口空'),
    L('旱年你轮值守玉米仓，夜哨的火把一明一灭。', ['americas'], '玉米夜哨'),
    L('牲口饮水点有人吵起来，你把孩子拉到身后。', ['africa'], '饮水争'),
    L('你听见两种话夹在买卖里，比手画脚也能成交。', ['steppe', 'near_east', 'africa'], '双语市')
  ]),
  s04: seg([
    L('海上来的消息互相打架：有人说港被烧，有人说只抢了粮。你听着，把网补完。', ['near_east', 'europe'], '消息矛盾'),
    L('你把钝了的铁刃交给会修的人，比找铸工更快。', ['near_east', 'europe', 'east_asia'], '先求修'),
    L('潮味进屋里，你看见壳丘又高了一层。', ['oceania'], '壳丘'),
    L('林缘铁渣堆冒烟，你绕开热气走。', ['africa'], '铁渣烟'),
    L('修船缝的人手上沥青味，你借火时先闻见。', ['near_east', 'europe', 'pacific'], '沥青味')
  ]),
  s05: seg([
    L('远处烟柱比香火先入眼，你知道作坊又开炉了。', ['near_east', 'europe', 'east_asia'], '烟柱'),
    L('边市上你比手画脚买盐，两边话都听半懂。', ['steppe', 'near_east', 'africa'], '边市'),
    L('霜期你去扳渠闸石板，手被水咬得发白。', ['americas'], '渠闸'),
    L('独木舟比王名先到岸，你帮着拽缆绳。', ['oceania', 'pacific'], '舟先到'),
    L('你在绿洲客栈听见货物比法令先到的笑话。', ['steppe', 'near_east'], '货先到')
  ]),
  s06: seg([
    L('列国的兵符消息传到村里，你只看见粮价先跳。', ['east_asia'], '粮价跳'),
    L('港口来了陌生船型，你蹲着看船体吃水。', ['europe', 'near_east'], '新船型'),
    L('高原上你把梯田埂拍实，怕下一场雨冲垮。', ['americas'], '拍埂'),
    L('讲学的人在树下坐着，你远远听见问答声，没靠近。', ['east_asia'], '树下问'),
    L('草原风里你听见马群换道的蹄声一整夜。', ['steppe'], '换道蹄')
  ]),
  s07: seg([
    L('驿路上差人换马，你把空水袋递过去又收回。', ['east_asia'], '换马'),
    L('远征的传闻比人先到市集，你买盐时听了半句。', ['near_east', 'europe'], '传闻半句'),
    L('绿洲客栈夜里有人用三种话讨价，你听懂价钱。', ['steppe', 'near_east'], '三语价'),
    L('你看见城门新刷的告示墨未干，卫兵不让人近看。', ['east_asia', 'europe'], '新告示'),
    L('河岸纤绳勒进肩，你跟着号子迈步。', ['east_asia'], '纤绳')
  ]),
  s08: seg([
    L('史书里的名字你不识，只认得门口贴的里正条。', ['east_asia'], '里正条'),
    L('军团歇脚处尘土大，你捂住口鼻穿过。', ['europe', 'near_east'], '军团尘'),
    L('佛像龛前香灰厚，你把鞋底的泥蹭在阶下。', ['south_asia', 'east_asia'], '香灰'),
    L('边塞烽火夜明，你把牲口赶进圈再睡。', ['east_asia', 'steppe'], '烽火'),
    L('你听见教会里有人争礼规，门外仍在卖鱼。', ['europe'], '门外卖鱼')
  ]),
  s09: seg([
    L('迁徙的人群从土路走过，你把院门闩加了一道。', ['europe', 'east_asia', 'steppe'], '加闩'),
    L('战事消息隔三天变一次，你只信粮店是否开门。', ['east_asia'], '粮店门'),
    L('高地城市灯火远得像虫，你在坡下听鼓。', ['americas'], '坡下鼓'),
    L('僧人托钵到村口，你盛半碗粥，不问经名。', ['east_asia', 'south_asia'], '半碗粥'),
    L('边境市集上甲片当农具卖，你摸了摸刃口。', ['near_east', 'europe'], '甲片卖')
  ]),
  s10: seg([
    L('南来的人口音生，你把空床让出一角。', ['east_asia'], '让床'),
    L('旧城墙缺口长草，你抄近路时踩到碎瓦。', ['europe'], '碎瓦'),
    L('草原盟约的话传来又改，你看牲口市价更准。', ['steppe'], '看牲价'),
    L('红海方向来的香料味进巷，你打了个喷嚏。', ['africa', 'near_east'], '香料味'),
    L('你夜里听见远处车轮，不知是逃难还是运粮。', ['europe', 'east_asia'], '夜车轮')
  ]),
  s11: seg([
    L('新寺钟声压过旧社鼓，你走路仍绕开泥坑。', ['east_asia', 'europe', 'near_east'], '新钟'),
    L('经卷驮在驼峰上过境，你帮着解绳喝一口水。', ['steppe', 'near_east'], '解绳水'),
    L('你看见祈祷告示换了抬头，市集秤星没换。', ['near_east', 'africa'], '秤星依旧'),
    L('岛上礼拜堂钉新木，潮气把钉子吐出一截。', ['europe', 'oceania'], '潮钉'),
    L('你把荒年挖的野菜晒在屋顶，听邻人念新王名。', ['europe', 'east_asia'], '晒野菜')
  ]),
  s12: seg([
    L('海船卸货的嘈杂里，你只盯着自己的一筐干鱼。', ['oceania', 'se_asia', 'east_asia'], '一筐鱼'),
    L('藩镇牙兵过境要水，你把井绳放长一截。', ['east_asia'], '放井绳'),
    L('纸坊气味冲鼻，你捂着袖口走过。', ['east_asia'], '纸坊味'),
    L('北来船桨手喊号子，你听不懂词，听得懂力气。', ['europe'], '号子'),
    L('市舶门口排队报货，你脚不沾地地挪。', ['east_asia', 'se_asia'], '报货队')
  ]),
  s13: seg([
    L('盛世话传到村里，你只觉得工钱好要一点。', ['east_asia', 'europe', 'near_east'], '工钱好要'),
    L('你在夜市灯下辨银成色，旁人起哄。', ['east_asia'], '辨银'),
    L('草原市集上你用皮张换茶砖，秤要复称三次。', ['steppe'], '复称'),
    L('寺院放粮日你排到日头正中，碗沿烫手。', ['east_asia', 'south_asia'], '放粮烫'),
    L('你听见说某处修运河，先看见的是征夫名单。', ['east_asia'], '征夫名')
  ]),
  s14: seg([
    L('十二世纪的风还是风，你把屋檐漏处再糊一层。', ['europe', 'east_asia'], '糊漏'),
    L('十字军路过的传闻让粮价颤，你改囤豆子。', ['europe', 'near_east'], '囤豆'),
    L('你在桥头看见税卡加岗，绕道湿鞋。', ['east_asia', 'europe'], '绕税卡'),
    L('高原霜早，你把羊赶进避风凹。', ['americas', 'steppe'], '避风凹'),
    L('海寇消息让渔船晚出一天，你在岸上补网。', ['europe', 'east_asia', 'se_asia'], '晚出补网')
  ]),
  s15: seg([
    L('蒙古马队扬尘过境的消息到时，你已把井盖压上石。', ['east_asia', 'steppe', 'near_east'], '压井盖'),
    L('逃难的人睡在屋檐下，你留一碗糊粥。', ['east_asia', 'europe'], '檐下粥'),
    L('城市解围那天，你先数仓里还剩几袋。', ['europe', 'near_east'], '数仓'),
    L('你把孩子名字写进族谱空行，墨干得慢。', ['east_asia'], '族谱行'),
    L('海上商路又通时，香料味重新进巷。', ['se_asia', 'near_east', 'europe'], '香料回')
  ]),
  s16: seg([
    L('黑死病的年头你用布捂脸赶集，市集只开半日。', ['europe', 'near_east'], '捂脸集'),
    L('田埂荒了一截，你把力气留给能活的垄。', ['europe', 'east_asia'], '保垄'),
    L('你听见钟为死人连着敲，手里的活没停。', ['europe'], '丧钟'),
    L('南船带回的消息说某处空城，你将信将疑。', ['east_asia', 'se_asia'], '空城闻'),
    L('夜里你给门缝塞布，怕风也怕人。', ['europe', 'east_asia'], '塞门缝')
  ]),
  s17: seg([
    L('航海故事在码头被说圆又说破，你只问淡水价。', ['europe', 'africa', 'americas'], '淡水价'),
    L('新大陆的作物种子到村里，你先试种一畦。', ['europe', 'east_asia', 'africa'], '试种畦'),
    L('你看见港口挂起不认识的旗，卫兵嗓门更大。', ['europe', 'americas'], '新旗'),
    L('印刷的小册子在市集传，你识得半页。', ['europe', 'east_asia'], '半页册'),
    L('银子成色乱，你咬了又问。', ['americas', 'europe', 'east_asia'], '咬银')
  ]),
  s18: seg([
    L('火器演练的烟飘进田，你捂住口鼻继续锄。', ['europe', 'east_asia', 'near_east'], '演练烟'),
    L('传教士的箱子在岸上打开，你看见玻璃珠比经书先亮。', ['americas', 'africa', 'oceania'], '玻璃珠'),
    L('你被拉去修城垛一天，工钱是半袋粗粮。', ['east_asia', 'europe'], '修垛粮'),
    L('新航路的船货压价，本地布卖不动，你改织厚的。', ['europe', 'east_asia'], '改厚织'),
    L('瘟疫条告贴在城门，你绕道进城买药。', ['europe', 'east_asia'], '绕道药')
  ]),
  s19: seg([
    L('你在作坊听见蒸汽机的响，耳朵一晚上还嗡。', ['europe'], '耳嗡'),
    L('棉纱比手纺便宜，你把旧纺车推进角落。', ['europe', 'east_asia', 'south_asia'], '旧纺车'),
    L('殖民官员点名要劳力，你把名字往册子边上挪。', ['africa', 'americas', 'oceania', 'se_asia'], '挪名'),
    L('鸦片气味从仓库缝里漏，你加快脚步。', ['east_asia', 'south_asia'], '仓缝味'),
    L('铁路路基第一次穿过村边，牲口整夜不安。', ['europe', 'east_asia', 'americas'], '牲口不安')
  ]),
  s20: seg([
    L('启蒙小册和禁书一起在货箱夹层，你装没看见。', ['europe'], '夹层书'),
    L('革命年的街上断头台传闻让你改走巷子。', ['europe'], '改走巷'),
    L('种植园铃声按钟点响，你肩上的筐更沉。', ['americas', 'africa', 'oceania'], '铃声筐'),
    L('你把家书托给海员，不知道哪一港能送到。', ['east_asia', 'europe'], '托家书'),
    L('工厂童工咳嗽声连成片，你把自己的孩子藏紧一点。', ['europe'], '藏孩子')
  ]),
  s21: seg([
    L('蒸汽轮靠岸喷白汽，你眯眼认旗。', ['europe', 'east_asia', 'americas'], '认旗'),
    L('报纸上的战争地图你看不懂，只看得懂阵亡名单字号。', ['europe', 'east_asia'], '名单字号'),
    L('电报杆立起来那天，鸟换了栖处，你也换了闲话。', ['europe', 'americas', 'east_asia'], '电报杆'),
    L('鸦片战后的谈判断断续续进村，你先问盐贵不贵。', ['east_asia'], '问盐'),
    L('逃荒的人睡站台，你把自己的干粮掰开。', ['east_asia', 'europe'], '掰干粮')
  ]),
  s22: seg([
    L('电灯第一次亮到巷口，你抬手挡了一下又放下。', ['europe', 'east_asia', 'americas'], '电灯挡'),
    L('工厂汽笛代替鸡叫，你把起床时间改了。', ['europe', 'east_asia'], '汽笛起'),
    L('殖民税吏用新秤，你坚持用旧秤复称。', ['africa', 'se_asia', 'oceania'], '复旧秤'),
    L('火车晚点的公告被雨打湿，你在站台来回跺脚。', ['europe', 'east_asia', 'americas'], '跺站台'),
    L('你把照片端详很久，才认出自己被拍时的表情。', ['europe', 'east_asia', 'americas'], '认照片')
  ]),
  s23: seg([
    L('防空警报撕开夜里，你摸黑找掩体台阶。', ['europe', 'east_asia'], '摸台阶'),
    L('配给票磨破角，你用线缝好再出门。', ['europe', 'east_asia'], '缝票角'),
    L('前线来信字迹抖，你对着灯认了三遍。', ['europe', 'east_asia', 'americas'], '认信'),
    L('征兵榜贴出同村三个名，你把牧杖握紧又松开。', ['europe', 'east_asia', 'africa'], '握松开'),
    L('收音机里的胜利声和哭声叠在一起，你关小音量。', ['europe', 'americas', 'east_asia'], '关小音')
  ]),
  s24: seg([
    L('复员军人坐在车站抽烟，你把空位让出半边。', ['europe', 'east_asia', 'americas'], '让半边'),
    L('布票不够，你把旧衣翻新给孩子穿。', ['east_asia', 'europe'], '翻新衣'),
    L('工地广播喊号子，你跟着抬钢筋。', ['east_asia', 'europe'], '抬钢筋'),
    L('去殖民化的传单被踩进泥，你仍把字读完。', ['africa', 'se_asia', 'oceania'], '读完传单'),
    L('夜校黑板反光，你把眼睛眯成一条缝抄笔记。', ['east_asia', 'europe'], '夜校抄')
  ]),
  s25: seg([
    L('传呼机在腰间震动，你跑到街口回电话。', ['east_asia'], '街口回'),
    L('下岗名单贴出，你把饭碗擦得很干净才出门。', ['east_asia'], '擦饭碗'),
    L('录像厅灯光暗，你把硬币攥出汗。', ['east_asia'], '攥硬币'),
    L('外贸柜集装箱码成墙，你在缝里骑车过去。', ['east_asia', 'se_asia', 'europe'], '缝里骑'),
    L('股票开户的队伍拐弯，你站着把说明书折了又折。', ['east_asia', 'americas', 'europe'], '折说明书')
  ]),
  s26: seg([
    L('手机屏幕亮着转账成功，你仍摸了摸口袋确认。', ['east_asia', 'global'], '摸口袋'),
    L('外卖骑手在雨里喊门牌，你下楼时鞋没穿好。', ['east_asia'], '鞋没好'),
    L('核酸点的队伍里你刷短视频，抬头才发现挪了位。', ['east_asia'], '挪了位'),
    L('共享单车密码输错两次，你改走去地铁。', ['east_asia', 'europe'], '改走'),
    L('风电站叶片在远处转，你听见的是自己耳鸣。', ['europe', 'east_asia', 'americas'], '耳鸣叶片')
  ])
};

module.exports = LIVED;
