/* 大容量受控扩写：按生计分池生成数千唯一「一动作一物件」句 */
'use strict';

function unique(arr) {
  var seen = Object.create(null);
  var out = [];
  arr.forEach(function (s) {
    s = String(s).trim();
    if (!s || seen[s]) return;
    seen[s] = 1;
    out.push(s);
  });
  return out;
}

function cross(a, b, join) {
  var out = [];
  a.forEach(function (x) {
    b.forEach(function (y) {
      out.push(typeof join === 'function' ? join(x, y) : (x + join + y));
    });
  });
  return out;
}

function triple(a, b, c, fn) {
  var out = [];
  a.forEach(function (x) {
    b.forEach(function (y) {
      c.forEach(function (z) {
        out.push(fn(x, y, z));
      });
    });
  });
  return out;
}

function buildMegaByLivelihood() {
  var places = {
    forage: ['灌丛边', '岩荫下', '兽径口', '干涸水坑旁', '碎石滩', '蚁丘旁', '枯枝堆', '向阳坡', '背风洼', '倒木旁', '溪湾', '火塘外圈'],
    fish: ['潮线', '礁盘边', '河口浅湾', '码头木桩旁', '退潮泥滩', '潟湖口', '晒架下', '船帮旁', '网堆边', '浅滩'],
    herd: ['畜栏外', '水源边', '冬营外圈', '盐土斑', '山口', '草场角落', '幼畜旁', '挤奶处'],
    garden: ['坡地园', '宅边篱笆内', '溪边湿土', '储窖门口', '小畦尽头', '藤架下', '堆肥旁'],
    island: ['潟湖边', '礁盘积水洼', '屋檐下', '沙滩上风处', '小舟旁', '椰荫下', '席堆边'],
    farm: ['田垄尽头', '渠边', '场院角', '仓房门槛', '村口树下', '水车旁', '谷场'],
    classic: ['巷口', '河埠', '桥洞下', '城门内侧', '集市尾摊', '客栈廊柱旁', '井台边'],
    modern: ['站台尽头', '弄堂拐角', '菜场秤前', '楼梯口', '车窗旁', '弄堂晾衣处', '公用电话旁']
  };

  var objs = {
    forage: ['石刀', '骨锥', '掘棍', '皮袋', '草绳', '火绒', '尖石片', '木碗', '贝片', '树脂块', '干苔', '兽筋'],
    fish: ['鱼叉', '网坠', '桨', '贝钩', '贝刀', '藤圈', '晒架绳', '石坠', '短桨', '网袋'],
    herd: ['毡片', '挤奶桶', '皮鞭', '盐块', '鞍垫', '缰绳', '奶渣袋', '皮囊'],
    garden: ['木锄', '竹筐', '汲水罐', '篱笆门', '种薯', '藤刀', '点播棒', '草帽'],
    island: ['椰壳碗', '草席', '贝钩', '小舟桨', '晒鱼架', '编席针', '贝刀', '潟湖网'],
    farm: ['锄头', '水桶', '谷筐', '镰刀', '磨盘边石', '草鞋', '陶壶', '扁担'],
    classic: ['账簿', '陶壶', '布鞋', '灯盏', '油纸伞', '笔砚', '竹箱', '铜锁'],
    modern: ['车票', '钥匙串', '雨衣', '收音机', '搪瓷缸', '帆布包', '手套', '手帕']
  };

  var actsPlace = [
    '蹲下拨开一层落叶', '停住脚听远处动静', '把脚印重新抹平', '折下一截韧枝试柔韧',
    '掂了掂一块能砸壳的石头', '用脚跟压实松土', '把散落的碎屑扫成一堆', '量了量水位留下的印子'
  ];
  var actsObj = [
    '放回原处', '在衣襟上擦了擦', '递给旁边的人', '收到避雨处', '翻过来晒干',
    '用绳子重新系紧', '在石面上磕去泥', '塞进皮袋最里层', '靠在门边备用'
  ];
  var actsHear = [
    '停住脚听了听', '没有立刻应声', '先把火拨亮一点', '把孩子往怀里拢了拢'
  ];
  var hears = ['远处有人喊', '门口有脚步', '水边有响动', '屋顶在滴水', '孩子在咳嗽', '碗碰到石面', '风把门帘掀开'];

  var out = {};
  Object.keys(places).forEach(function (liv) {
    var bag = [];
    bag = bag.concat(cross(places[liv], actsPlace, function (p, a) { return '你在' + p + a + '。'; }));
    bag = bag.concat(cross(objs[liv], actsObj, function (o, a) { return '你把' + o + a + '。'; }));
    bag = bag.concat(triple(places[liv].slice(0, 8), objs[liv].slice(0, 8), ['擦净', '拾起', '放下', '翻看'], function (p, o, a) {
      return '你在' + p + '把' + o + a + '。';
    }));
    bag = bag.concat(cross(hears, actsHear, function (h, a) { return '你听见' + h + '，' + a + '。'; }));
    /* 时间锚 */
    bag = bag.concat(cross(['天亮时', '入夜后', '雨停后', '风小后', '潮退时'], places[liv].slice(0, 6), function (t, p) {
      return t + '你走到' + p + '。';
    }));
    bag = bag.concat(cross(['夜里你', '清晨你'], actsObj.slice(0, 5).map(function (a, i) {
      return '把' + objs[liv][i % objs[liv].length] + a;
    }), function (t, a) { return t + a + '。'; }));
    out[liv] = unique(bag);
  });

  /* 通用照护／疾病／老年／节庆（无农具泄漏专名） */
  var care = [];
  care = care.concat(triple(
    ['孩子', '卧病的人', '刚归来的人', '守夜的人', '刚醒的人', '背篓的人'],
    ['冷掉的汤', '散开的被角', '脚盆里的泥水', '晃眼的灯', '空了的水罐', '湿透的鞋'],
    ['又热了一回', '掖好', '倒掉', '移远一点', '重新灌满', '放到火边'],
    function (who, what, act) { return '你替' + who + '把' + what + act + '。'; }
  ));
  care = care.concat(cross(
    ['用湿布轮换敷在发烫的额上', '把苦叶捣碎敷在肿处', '彻夜听着旁边的呼吸', '扶着对方慢慢坐起来', '把药渣倒进指定的坑'],
    ['直到天色发白', '没有多说话', '手一直没停'],
    function (a, b) { return '你' + a + '，' + b + '。'; }
  ));
  care = care.concat(cross(
    ['坐在门口数过往的脚步', '把针线盒里的线重新绕好', '教小孩辨认能吃的叶', '把旧皮袋又缝了一道', '在火边把湿鞋烤到冒白气'],
    ['。', '，直到有人叫你进屋。', '，手指有点发僵。'],
    function (a, b) { return '你' + a + b; }
  ));
  care = care.concat(cross(
    ['火堆外圈', '收获后的空场', '新屋落成那天', '月圆的岸边', '换季迁营前夜'],
    ['把分到的肉块放进自己的碗', '跟着鼓点跺了两下脚', '把新衣上的草屑拍掉', '给后来的人让出座位', '把剩下的饼掰成两半'],
    function (p, a) { return '你在' + p + a + '。'; }
  ));
  out.care = unique(care);

  return out;
}

function buildMegaWarm() {
  return unique([].concat(
    cross(
      ['干的那半边席', '尚温的石块', '多出来的一口粥', '干净的布', '避风的位置', '多出来的干粮'],
      ['让给你', '默默推到你手边'],
      function (a, b) { return '有人把' + a + b + '。'; }
    ),
    cross(
      ['碗还热着', '火未灭', '门口已扫过', '鞋已被移到暖处', '水罐是满的', '外衣已烘干'],
      ['。', '，屋里很静。'],
      function (a, b) { return '你醒来时，' + a + b; }
    ),
    cross(
      ['滴水的斗篷', '漏进门缝的风', '溅起的泥点'],
      ['挡在自己那边', '先处理掉才来喊你'],
      function (a, b) { return '{称呼}把' + a + b + '。'; }
    )
  ));
}

function buildMegaInfant() {
  return unique([].concat(
    cross(
      ['只听见胸腔里的心跳', '只看见晃动的火光', '只闻见衣襟上的烟味', '只抓住一根手指', '只被单臂托着走路', '只听见雨打棚顶'],
      ['。', '，其他什么都不记得。'],
      function (a, b) { return '你还很小，' + a + b; }
    ),
    cross(
      ['有人彻夜换湿布', '有人把你抱到通风口', '有人用勺子喂你一点汤', '有人把你的小手塞回被窝'],
      ['。', '，一句多余的话都没有。'],
      function (a, b) { return '你发烧时，' + a + b; }
    )
  ));
}

module.exports = {
  buildMegaByLivelihood: buildMegaByLivelihood,
  buildMegaWarm: buildMegaWarm,
  buildMegaInfant: buildMegaInfant,
  unique: unique
};
