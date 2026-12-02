/* 由 build_min_content.js 生成：每段最低底子。可手改；加内容优先改本文件或拆 fill。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./timeline.data.js'));
  else factory(root.CivTimeline);
})(typeof self !== 'undefined' ? self : this, function (TL) {
  'use strict';
  if (!TL) throw new Error('CivTimeline missing');
  var DATA = {
  "s01": {
    "world": [
      {
        "id": "s01_world_01",
        "text": "两河与尼罗一带已有灌溉与城邑聚落传统（年代宽估）",
        "credibility": "approx",
        "approx": {
          "range": "约前四千纪后半至前三千纪",
          "basis": "考古与古代近东通史综述常见口径"
        },
        "recap": "两河与尼罗一带已有灌溉与城邑聚落传统"
      },
      {
        "id": "s01_world_02",
        "text": "黄河与长江流域存在新石器晚期至青铜早期聚落",
        "credibility": "approx",
        "approx": {
          "range": "约前三千纪",
          "basis": "中国新石器—青铜考古综述常见口径"
        },
        "recap": "黄河与长江流域存在新石器晚期至青铜早"
      },
      {
        "id": "s01_world_03",
        "text": "撒哈拉以南与澳大拉西亚许多地区已有人群活动，但少同期本地文字",
        "credibility": "approx",
        "approx": {
          "range": "至少约前三千纪已有人在场",
          "basis": "全球史前人口分布综述；本条只谈在场，不谈“开化”"
        },
        "recap": "撒哈拉以南与澳大拉西亚许多地区已有人"
      }
    ],
    "people": [
      {
        "id": "s01_people_01",
        "text": "你听说过会开渠的人的名字，可没有人写下来。",
        "credibility": "approx",
        "approx": {
          "range": "早于本地书写传统",
          "basis": "口述与考古不能还原具体个人"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s01_people_02",
        "text": "村里提起一位能观星定播种的长辈，只剩称呼。",
        "credibility": "approx",
        "approx": {
          "range": "约前三千纪宽估",
          "basis": "无同期人名录"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s01_people_03",
        "text": "外族商人留下的只是几枚陌生样式的珠子。",
        "credibility": "approx",
        "approx": {
          "range": "年代宽估",
          "basis": "物质交流不能还原其人姓名"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s01_d_01",
        "text": "你在{地点}蹲下拨开湿土，下面有虫在动。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_02",
        "text": "你蹲在{地点}，把掌心里的籽粒一颗颗数过。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_03",
        "text": "你顺着兽径走到{地点}，脚边惊起一只鸟。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_04",
        "text": "你把火绒架在石头缝里，烟往一边倒。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_05",
        "text": "你在{地点}削尖一根枝子，削到指腹发白。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_06",
        "text": "你跟着{称呼}绕过{地点}，谁也不先开口。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_07",
        "text": "你把沾泥的手在草叶上擦净，又继续走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_08",
        "text": "你在浅水里试水温，再慢慢把脚探下去。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_09",
        "text": "你听见{地点}那边有人咳嗽，停住脚听了听。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_10",
        "text": "你把干草捆好，背起来换一边肩。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_11",
        "text": "你在{地点}拾回几块能打火的石片。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_12",
        "text": "你撬开一只壳，里面的肉还凉。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s01_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s01_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s01_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s01_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s01_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s01_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s01_c_01",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s01_c_02",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s01_c_03",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s02": {
    "world": [
      {
        "id": "s02_world_01",
        "text": "印度河流域城市文化进入繁荣阶段（起讫年有争议）",
        "credibility": "approx",
        "approx": {
          "range": "约前2600–前1900前后",
          "basis": "印度河文明考古综述"
        },
        "recap": "印度河流域城市文化进入繁荣阶段（起讫"
      },
      {
        "id": "s02_world_02",
        "text": "两河流域城邦文书与神庙经济记录增多",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪前半",
          "basis": "楔形文书传统综述"
        },
        "recap": "两河流域城邦文书与神庙经济记录增多"
      },
      {
        "id": "s02_world_03",
        "text": "爱琴海区域出现早期宫殿经济迹象",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "爱琴考古综述"
        },
        "recap": "爱琴海区域出现早期宫殿经济迹象"
      }
    ],
    "people": [
      {
        "id": "s02_people_01",
        "text": "神庙泥板上有一批司书的名字，你未必撞见其中任一位。",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "楔形文书人名传统；本局不点名冒充相遇"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s02_people_02",
        "text": "有人会烧一种特别薄的陶，却没留下自己的名字。",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "手工业者匿名是常态"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s02_people_03",
        "text": "牧场上的带头人靠口令管牲口，不靠文书。",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "无文字牧区常见情形"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s02_d_01",
        "text": "你在{地点}蹲下拨开湿土，下面有虫在动。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_02",
        "text": "你蹲在{地点}，把掌心里的籽粒一颗颗数过。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_03",
        "text": "你顺着兽径走到{地点}，脚边惊起一只鸟。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_04",
        "text": "你把火绒架在石头缝里，烟往一边倒。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_05",
        "text": "你在{地点}削尖一根枝子，削到指腹发白。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_06",
        "text": "你跟着{称呼}绕过{地点}，谁也不先开口。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_07",
        "text": "你把沾泥的手在草叶上擦净，又继续走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_08",
        "text": "你在浅水里试水温，再慢慢把脚探下去。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_09",
        "text": "你听见{地点}那边有人咳嗽，停住脚听了听。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_10",
        "text": "你把干草捆好，背起来换一边肩。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_11",
        "text": "你在{地点}拾回几块能打火的石片。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_12",
        "text": "你撬开一只壳，里面的肉还凉。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s02_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s02_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s02_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s02_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s02_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s02_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s02_c_01",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s02_c_02",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s02_c_03",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s03": {
    "world": [
      {
        "id": "s03_world_01",
        "text": "安纳托利亚与东地中海沿岸城邦网络更密",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪中叶",
          "basis": "古代近东政治地理综述"
        },
        "recap": "安纳托利亚与东地中海沿岸城邦网络更密"
      },
      {
        "id": "s03_world_02",
        "text": "欧亚草原牧群移动路线成为长距离交流通道",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "欧亚草原考古综述"
        },
        "recap": "欧亚草原牧群移动路线成为长距离交流通"
      },
      {
        "id": "s03_world_03",
        "text": "中部美洲高地农作物驯化与村落生活延续",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "中美洲农业起源综述"
        },
        "recap": "中部美洲高地农作物驯化与村落生活延续"
      }
    ],
    "people": [
      {
        "id": "s03_people_01",
        "text": "渡口的摆渡人比任何王的名字都更常被提起。",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪中叶",
          "basis": "地方社会常识性推断"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s03_people_02",
        "text": "有个会治骨伤的人，报酬用粮食结算。",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "医疗史中的无名者"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s03_people_03",
        "text": "夜里守火的人换过好几班，谁也说不清姓。",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪",
          "basis": "无姓氏社会常见"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s03_d_01",
        "text": "你在{地点}蹲下拨开湿土，下面有虫在动。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_02",
        "text": "你蹲在{地点}，把掌心里的籽粒一颗颗数过。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_03",
        "text": "你顺着兽径走到{地点}，脚边惊起一只鸟。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_04",
        "text": "你把火绒架在石头缝里，烟往一边倒。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_05",
        "text": "你在{地点}削尖一根枝子，削到指腹发白。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_06",
        "text": "你跟着{称呼}绕过{地点}，谁也不先开口。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_07",
        "text": "你把沾泥的手在草叶上擦净，又继续走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_08",
        "text": "你在浅水里试水温，再慢慢把脚探下去。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_09",
        "text": "你听见{地点}那边有人咳嗽，停住脚听了听。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_10",
        "text": "你把干草捆好，背起来换一边肩。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_11",
        "text": "你在{地点}拾回几块能打火的石片。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_12",
        "text": "你撬开一只壳，里面的肉还凉。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s03_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s03_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s03_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s03_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s03_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s03_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s03_c_01",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s03_c_02",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s03_c_03",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s04": {
    "world": [
      {
        "id": "s04_world_01",
        "text": "东地中海晚青铜国家体系出现动荡与重组",
        "credibility": "approx",
        "approx": {
          "range": "约前1200前后数十年",
          "basis": "晚青铜崩溃研究综述；具体因果有争议"
        },
        "recap": "东地中海晚青铜国家体系出现动荡与重组"
      },
      {
        "id": "s04_world_02",
        "text": "黄河流域青铜礼制与高等级墓葬传统可见",
        "credibility": "approx",
        "approx": {
          "range": "约前两千纪后半至前一千纪初",
          "basis": "中国青铜时代考古综述"
        },
        "recap": "黄河流域青铜礼制与高等级墓葬传统可见"
      },
      {
        "id": "s04_world_03",
        "text": "西非与萨赫勒带人群的牧农生活延续，少同期本地文字",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪初已有人在场",
          "basis": "西非史前考古综述"
        },
        "recap": "西非与萨赫勒带人群的牧农生活延续，少"
      }
    ],
    "people": [
      {
        "id": "s04_people_01",
        "text": "沿海有人记得“海上来的人”把港口烧过，细节对不上。",
        "credibility": "approx",
        "approx": {
          "range": "约前1200前后",
          "basis": "晚青铜动荡的地方记忆形态（approx）"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s04_people_02",
        "text": "青铜作坊的学徒把手烫出泡，师傅只教手法不留名。",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪初",
          "basis": "手工业匿名"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s04_people_03",
        "text": "高原上的向导靠地貌认路，地图是后来的事。",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪初",
          "basis": "无文字导航传统"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s04_d_01",
        "text": "你在{地点}蹲下拨开湿土，下面有虫在动。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_02",
        "text": "你蹲在{地点}，把掌心里的籽粒一颗颗数过。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_03",
        "text": "你顺着兽径走到{地点}，脚边惊起一只鸟。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_04",
        "text": "你把火绒架在石头缝里，烟往一边倒。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_05",
        "text": "你在{地点}削尖一根枝子，削到指腹发白。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_06",
        "text": "你跟着{称呼}绕过{地点}，谁也不先开口。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_07",
        "text": "你把沾泥的手在草叶上擦净，又继续走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_08",
        "text": "你在浅水里试水温，再慢慢把脚探下去。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_09",
        "text": "你听见{地点}那边有人咳嗽，停住脚听了听。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_10",
        "text": "你把干草捆好，背起来换一边肩。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_11",
        "text": "你在{地点}拾回几块能打火的石片。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_12",
        "text": "你撬开一只壳，里面的肉还凉。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s04_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s04_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s04_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s04_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s04_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s04_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s04_c_01",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s04_c_02",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s04_c_03",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s05": {
    "world": [
      {
        "id": "s05_world_01",
        "text": "铁器在西亚—地中海—南亚等多地逐渐更常见",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪前半",
          "basis": "早期铁器时代综述；各地年代不一"
        },
        "recap": "铁器在西亚—地中海—南亚等多地逐渐更"
      },
      {
        "id": "s05_world_02",
        "text": "黄河流域列国文字材料开始增多",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪中叶前后",
          "basis": "中国古文字学通论常见口径"
        },
        "recap": "黄河流域列国文字材料开始增多"
      },
      {
        "id": "s05_world_03",
        "text": "安第斯山地聚落与驯化传统延续",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪",
          "basis": "安第斯考古综述"
        },
        "recap": "安第斯山地聚落与驯化传统延续"
      }
    ],
    "people": [
      {
        "id": "s05_people_01",
        "text": "铁匠铺的学徒一天到晚拉风箱，外面的人只叫他小名。",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪前半",
          "basis": "早期铁器时代社会常识"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s05_people_02",
        "text": "会唱长诗的人在火边换酒喝，诗比人长久。",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪",
          "basis": "口传传统"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s05_people_03",
        "text": "边境集市上有个会说两种话的中间人。",
        "credibility": "approx",
        "approx": {
          "range": "约前一千纪",
          "basis": "双语掮客现象综述性常见"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s05_d_01",
        "text": "你在{地点}蹲下拨开湿土，下面有虫在动。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_02",
        "text": "你蹲在{地点}，把掌心里的籽粒一颗颗数过。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_03",
        "text": "你顺着兽径走到{地点}，脚边惊起一只鸟。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_04",
        "text": "你把火绒架在石头缝里，烟往一边倒。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_05",
        "text": "你在{地点}削尖一根枝子，削到指腹发白。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_06",
        "text": "你跟着{称呼}绕过{地点}，谁也不先开口。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_07",
        "text": "你把沾泥的手在草叶上擦净，又继续走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_08",
        "text": "你在浅水里试水温，再慢慢把脚探下去。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_09",
        "text": "你听见{地点}那边有人咳嗽，停住脚听了听。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_10",
        "text": "你把干草捆好，背起来换一边肩。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_11",
        "text": "你在{地点}拾回几块能打火的石片。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_12",
        "text": "你撬开一只壳，里面的肉还凉。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s05_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s05_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s05_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s05_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s05_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s05_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s05_c_01",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s05_c_02",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s05_c_03",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s06": {
    "world": [
      {
        "id": "s06_world_01",
        "text": "周室东迁后，黄河中下游进入列国并立的政治局面。",
        "credibility": "fact",
        "source": "《史记·周本纪》",
        "recap": "周室东迁后，黄河中下游进入列国并立的"
      },
      {
        "id": "s06_world_02",
        "text": "地中海东部城邦与殖民活动活跃",
        "credibility": "approx",
        "approx": {
          "range": "约前8–前5世纪",
          "basis": "古希腊史通论"
        },
        "recap": "地中海东部城邦与殖民活动活跃"
      },
      {
        "id": "s06_world_03",
        "text": "伊朗高原政治体扩张影响西亚格局",
        "credibility": "approx",
        "approx": {
          "range": "约前6–前4世纪",
          "basis": "阿契美尼德史综述"
        },
        "recap": "伊朗高原政治体扩张影响西亚格局"
      }
    ],
    "people": [
      {
        "id": "s06_people_01",
        "text": "列国之间跑买卖的人比使者还勤。",
        "credibility": "approx",
        "approx": {
          "range": "约前8–前5世纪",
          "basis": "春秋战国商业活动综述"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s06_people_02",
        "text": "孔子周游与讲学的事迹见于早期儒家文献传统。",
        "credibility": "fact",
        "source": "《史记·孔子世家》等",
        "recap": "孔子周游与讲学的事迹见于"
      },
      {
        "id": "s06_people_03",
        "text": "希腊城邦里有许多只留下一行碑铭的人。",
        "credibility": "approx",
        "approx": {
          "range": "约前5世纪",
          "basis": "碑铭学匿名者"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s06_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s06_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s06_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s06_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s06_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s06_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s06_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s06_c_01",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s06_c_02",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s06_c_03",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s07": {
    "world": [
      {
        "id": "s07_world_01",
        "text": "秦始皇二十六年，秦灭六国后的统一秩序被记入正史。",
        "credibility": "fact",
        "source": "《史记·秦始皇本纪》",
        "recap": "秦始皇二十六年，秦灭六国后的统一秩序"
      },
      {
        "id": "s07_world_02",
        "text": "马其顿亚历山大东征改变西亚—中亚短时段政治地图",
        "credibility": "approx",
        "approx": {
          "range": "约前334–前323",
          "basis": "古希腊史学传统与现代军政史综述"
        },
        "recap": "马其顿亚历山大东征改变西亚—中亚短时"
      },
      {
        "id": "s07_world_03",
        "text": "南亚孔雀王朝等大型政治体出现（起讫细节有争议）",
        "credibility": "approx",
        "approx": {
          "range": "约前4–前2世纪",
          "basis": "早期印度史综述"
        },
        "recap": "南亚孔雀王朝等大型政治体出现（起讫细"
      }
    ],
    "people": [
      {
        "id": "s07_people_01",
        "text": "秦始皇巡游与制度更张见于《史记》。",
        "credibility": "fact",
        "source": "《史记·秦始皇本纪》",
        "recap": "秦始皇巡游与制度更张见于"
      },
      {
        "id": "s07_people_02",
        "text": "军团里的一名小队长，史书不会写到他。",
        "credibility": "approx",
        "approx": {
          "range": "约前4–前2世纪",
          "basis": "军队基层匿名"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s07_people_03",
        "text": "翻译官在军营门口来回跑，两边都嫌他慢。",
        "credibility": "approx",
        "approx": {
          "range": "约前3世纪",
          "basis": "早期帝国行政常识"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s07_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s07_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s07_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s07_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s07_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s07_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s07_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s07_c_01",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s07_c_02",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s07_c_03",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s08": {
    "world": [
      {
        "id": "s08_world_01",
        "text": "汉武帝时期的开边与制度更张见于正史记载。",
        "credibility": "fact",
        "source": "《汉书·武帝纪》",
        "recap": "汉武帝时期的开边与制度更张见于正史记"
      },
      {
        "id": "s08_world_02",
        "text": "地中海罗马政治体扩张至更大范围",
        "credibility": "approx",
        "approx": {
          "range": "约前1世纪至公元1世纪",
          "basis": "罗马史通论"
        },
        "recap": "地中海罗马政治体扩张至更大范围"
      },
      {
        "id": "s08_world_03",
        "text": "丝绸之路沿线绿洲城镇承担长距离贸易",
        "credibility": "approx",
        "approx": {
          "range": "约前后两个世纪",
          "basis": "丝路史综述"
        },
        "recap": "丝绸之路沿线绿洲城镇承担长距离贸易"
      }
    ],
    "people": [
      {
        "id": "s08_people_01",
        "text": "司马迁完成通史写作的志向见于其自序传统。",
        "credibility": "fact",
        "source": "《史记·太史公自序》",
        "recap": "司马迁完成通史写作的志向"
      },
      {
        "id": "s08_people_02",
        "text": "驿道上的邮人一年到头在换马。",
        "credibility": "approx",
        "approx": {
          "range": "约前后两个世纪",
          "basis": "邮驿制度研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s08_people_03",
        "text": "罗马行省城里的酒馆主人只出现在残片账本上。",
        "credibility": "approx",
        "approx": {
          "range": "约1世纪",
          "basis": "庞贝等遗址文书残片传统"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s08_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s08_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s08_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s08_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s08_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s08_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s08_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s08_c_01",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s08_c_02",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s08_c_03",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s09": {
    "world": [
      {
        "id": "s09_world_01",
        "text": "帝国边缘与内地同时出现行政与信仰的新组合",
        "credibility": "approx",
        "approx": {
          "range": "约2–3世纪",
          "basis": "古典晚期史综述"
        },
        "recap": "帝国边缘与内地同时出现行政与信仰的新"
      },
      {
        "id": "s09_world_02",
        "text": "中国东汉末至三国的战事与人口流动见于史籍",
        "credibility": "approx",
        "approx": {
          "range": "约2–3世纪",
          "basis": "《三国志》及相关纪传"
        },
        "recap": "中国东汉末至三国的战事与人口流动见于"
      },
      {
        "id": "s09_world_03",
        "text": "萨赫勒与东非裂谷带人群生活延续，文字材料仍稀",
        "credibility": "approx",
        "approx": {
          "range": "约2–3世纪",
          "basis": "非洲史前—早期历史综述"
        },
        "recap": "萨赫勒与东非裂谷带人群生活延续，文字"
      }
    ],
    "people": [
      {
        "id": "s09_people_01",
        "text": "病坊门口排队的人没有记下名字。",
        "credibility": "approx",
        "approx": {
          "range": "约2–3世纪",
          "basis": "慈善与医疗史中的无名者"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s09_people_02",
        "text": "边塞烽火台的戍卒靠口哨传更。",
        "credibility": "approx",
        "approx": {
          "range": "约2–3世纪",
          "basis": "边防制度常识"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s09_people_03",
        "text": "画匠在墓壁留下图案，不留下自己。",
        "credibility": "approx",
        "approx": {
          "range": "约2–3世纪",
          "basis": "墓葬艺术匿名"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s09_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s09_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s09_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s09_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s09_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s09_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s09_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s09_c_01",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s09_c_02",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s09_c_03",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s10": {
    "world": [
      {
        "id": "s10_world_01",
        "text": "欧亚多地出现大规模人群迁徙与政权更迭",
        "credibility": "approx",
        "approx": {
          "range": "约4–5世纪",
          "basis": "民族迁徙时代综述；名称与边界多有争议"
        },
        "recap": "欧亚多地出现大规模人群迁徙与政权更迭"
      },
      {
        "id": "s10_world_02",
        "text": "晋室南渡后的江左政权更迭见于正史。",
        "credibility": "fact",
        "source": "《晋书》相关本纪",
        "recap": "晋室南渡后的江左政权更迭见于正史。"
      },
      {
        "id": "s10_world_03",
        "text": "中部美洲城市文明进入更复杂阶段（具体王朝名慎用）",
        "credibility": "approx",
        "approx": {
          "range": "约4–6世纪",
          "basis": "中美洲古典期考古综述"
        },
        "recap": "中部美洲城市文明进入更复杂阶段（具体"
      }
    ],
    "people": [
      {
        "id": "s10_people_01",
        "text": "逃难的队伍里，带头的只是个认路的人。",
        "credibility": "approx",
        "approx": {
          "range": "约4–5世纪",
          "basis": "迁徙时代社会常识"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s10_people_02",
        "text": "僧院厨房的火常年不灭，执炊者轮换。",
        "credibility": "approx",
        "approx": {
          "range": "约5世纪",
          "basis": "修道院生活研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s10_people_03",
        "text": "渡江船家的价码一天一个样。",
        "credibility": "approx",
        "approx": {
          "range": "约4–5世纪",
          "basis": "战乱期交通常识"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s10_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s10_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s10_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s10_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s10_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s10_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s10_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s10_c_01",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s10_c_02",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s10_c_03",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s11": {
    "world": [
      {
        "id": "s11_world_01",
        "text": "阿拉伯半岛兴起的政治—信仰扩张迅速改变西亚北非地图",
        "credibility": "approx",
        "approx": {
          "range": "约7世纪",
          "basis": "早期伊斯兰史综述"
        },
        "recap": "阿拉伯半岛兴起的政治—信仰扩张迅速改"
      },
      {
        "id": "s11_world_02",
        "text": "唐高祖武德至太宗贞观年间的制度与开边见于两《唐书》。",
        "credibility": "fact",
        "source": "《旧唐书》《新唐书》本纪",
        "recap": "唐高祖武德至太宗贞观年间的制度与开边"
      },
      {
        "id": "s11_world_03",
        "text": "青藏高原与周边政权互动见于汉藏两侧记载（细节常有对读问题）",
        "credibility": "approx",
        "approx": {
          "range": "约7世纪",
          "basis": "唐蕃关系研究综述"
        },
        "recap": "青藏高原与周边政权互动见于汉藏两侧记"
      }
    ],
    "people": [
      {
        "id": "s11_people_01",
        "text": "沙漠商队的向导按星认路。",
        "credibility": "approx",
        "approx": {
          "range": "约7世纪",
          "basis": "沙漠交通传统"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s11_people_02",
        "text": "玄奘西行求法的经历见于其传记传统。",
        "credibility": "fact",
        "source": "《大唐大慈恩寺三藏法师传》",
        "recap": "玄奘西行求法的经历见于其"
      },
      {
        "id": "s11_people_03",
        "text": "运河纤夫的号子比衙门文告传得远。",
        "credibility": "approx",
        "approx": {
          "range": "约7–8世纪",
          "basis": "运河社会史常识"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s11_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s11_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s11_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s11_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s11_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s11_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s11_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s11_c_01",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s11_c_02",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s11_c_03",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s12": {
    "world": [
      {
        "id": "s12_world_01",
        "text": "印度洋与东南亚海域贸易网络更密",
        "credibility": "approx",
        "approx": {
          "range": "约8–9世纪",
          "basis": "印度洋贸易史综述"
        },
        "recap": "印度洋与东南亚海域贸易网络更密"
      },
      {
        "id": "s12_world_02",
        "text": "安史之乱及其后续藩镇格局见于两《唐书》。",
        "credibility": "fact",
        "source": "《旧唐书·肃宗纪》等",
        "recap": "安史之乱及其后续藩镇格局见于两《唐书"
      },
      {
        "id": "s12_world_03",
        "text": "西非林缘与萨赫勒的贸易城镇开始更频繁出现于外部记载",
        "credibility": "approx",
        "approx": {
          "range": "约8–10世纪",
          "basis": "西非早期国家研究综述；本地同期文字仍有限"
        },
        "recap": "西非林缘与萨赫勒的贸易城镇开始更频繁"
      }
    ],
    "people": [
      {
        "id": "s12_people_01",
        "text": "海船上的水手按港口换一小撮土产。",
        "credibility": "approx",
        "approx": {
          "range": "约8–9世纪",
          "basis": "印度洋贸易社会史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s12_people_02",
        "text": "藩镇牙兵里的一名什长，只在花名册上有一笔。",
        "credibility": "approx",
        "approx": {
          "range": "约8–9世纪",
          "basis": "唐藩镇研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s12_people_03",
        "text": "纸工坊的学徒手臂常年浸在纸浆里。",
        "credibility": "approx",
        "approx": {
          "range": "约9世纪",
          "basis": "造纸手工业史"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s12_d_01",
        "text": "你在{地点}扶正一行苗，土还是潮的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_02",
        "text": "你把{物件}靠在渠边，洗手再走。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_03",
        "text": "你跟着{称呼}从{地点}扛回一捆秸秆。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_04",
        "text": "你在场院晒开谷子，用{物件}赶开麻雀。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_05",
        "text": "你修补篱笆缺口，敲进一枚楔子。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_06",
        "text": "你在{地点}量过水位，在泥岸划了一道痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_07",
        "text": "你把磨过的{物件}挂回原处，木钩吱了一声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_08",
        "text": "你帮{称呼}抬起石碾，脚下的糠皮飞起来。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_09",
        "text": "你在仓房前清点袋数，把破口的那只换下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_10",
        "text": "你沿着田垄走完一圈，裤脚挂满露水。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_11",
        "text": "你把水桶放在门轴旁，听见屋里有人应声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_12",
        "text": "你在灶下添柴，烟从屋脊一侧冒出。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s12_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s12_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s12_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s12_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s12_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s12_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s12_c_01",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s12_c_02",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s12_c_03",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s13": {
    "world": [
      {
        "id": "s13_world_01",
        "text": "北宋建立与文官体制强化见于《宋史》。",
        "credibility": "fact",
        "source": "《宋史·太祖纪》",
        "recap": "北宋建立与文官体制强化见于《宋史》。"
      },
      {
        "id": "s13_world_02",
        "text": "西亚—中亚的大型伊斯兰王朝并立",
        "credibility": "approx",
        "approx": {
          "range": "约10–11世纪",
          "basis": "中世纪伊斯兰世界通史"
        },
        "recap": "西亚—中亚的大型伊斯兰王朝并立"
      },
      {
        "id": "s13_world_03",
        "text": "日本列岛王朝国家与地方社会并行",
        "credibility": "approx",
        "approx": {
          "range": "约10–11世纪",
          "basis": "日本古代中世史通论"
        },
        "recap": "日本列岛王朝国家与地方社会并行"
      }
    ],
    "people": [
      {
        "id": "s13_people_01",
        "text": "汴河码头的脚夫按件计价。",
        "credibility": "approx",
        "approx": {
          "range": "约10–11世纪",
          "basis": "北宋城市研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s13_people_02",
        "text": "波斯商人在客栈用自己的秤复核。",
        "credibility": "approx",
        "approx": {
          "range": "约11世纪",
          "basis": "陆上贸易社会史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s13_people_03",
        "text": "书院门外卖炊饼的人比山长更早开门。",
        "credibility": "approx",
        "approx": {
          "range": "约11世纪",
          "basis": "城市日常"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s13_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s13_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s13_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s13_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s13_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s13_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s13_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s13_c_01",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s13_c_02",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s13_c_03",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s14": {
    "world": [
      {
        "id": "s14_world_01",
        "text": "北宋末至南宋初的战事与迁都见于《宋史》。",
        "credibility": "fact",
        "source": "《宋史·钦宗纪》《宋史·高宗纪》",
        "recap": "北宋末至南宋初的战事与迁都见于《宋史"
      },
      {
        "id": "s14_world_02",
        "text": "西欧城市与大学开始更常见于记载",
        "credibility": "approx",
        "approx": {
          "range": "约12世纪",
          "basis": "欧洲中世纪城市史综述"
        },
        "recap": "西欧城市与大学开始更常见于记载"
      },
      {
        "id": "s14_world_03",
        "text": "东南亚大陆碑铭国家与水稻平原社会",
        "credibility": "approx",
        "approx": {
          "range": "约12世纪",
          "basis": "东南亚古代史综述"
        },
        "recap": "东南亚大陆碑铭国家与水稻平原社会"
      }
    ],
    "people": [
      {
        "id": "s14_people_01",
        "text": "宋钦宗在靖康之变中的命运见于《宋史》。",
        "credibility": "fact",
        "source": "《宋史·钦宗纪》",
        "recap": "宋钦宗在靖康之变中的命运"
      },
      {
        "id": "s14_people_02",
        "text": "逃难船上的稳婆一夜接生两个孩子。",
        "credibility": "approx",
        "approx": {
          "range": "约12世纪",
          "basis": "战乱人口流动常识"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s14_people_03",
        "text": "欧洲抄写室的修士手腕有墨斑。",
        "credibility": "approx",
        "approx": {
          "range": "约12世纪",
          "basis": "中世纪书籍制作"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s14_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s14_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s14_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s14_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s14_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s14_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s14_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s14_c_01",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s14_c_02",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s14_c_03",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s15": {
    "world": [
      {
        "id": "s15_world_01",
        "text": "蒙古政治体的扩张改变欧亚多个区域的短时段统治",
        "credibility": "approx",
        "approx": {
          "range": "约13世纪",
          "basis": "蒙元史与世界史综述；各地经历差异极大"
        },
        "recap": "蒙古政治体的扩张改变欧亚多个区域的短"
      },
      {
        "id": "s15_world_02",
        "text": "元世祖朝的统一与制度见于《元史》。",
        "credibility": "fact",
        "source": "《元史·世祖纪》",
        "recap": "元世祖朝的统一与制度见于《元史》。"
      },
      {
        "id": "s15_world_03",
        "text": "东非海岸贸易城镇见于阿拉伯旅行记载传统",
        "credibility": "approx",
        "approx": {
          "range": "约13世纪",
          "basis": "斯瓦希里海岸史综述"
        },
        "recap": "东非海岸贸易城镇见于阿拉伯旅行记载传"
      }
    ],
    "people": [
      {
        "id": "s15_people_01",
        "text": "驿站的通事会三种招呼语。",
        "credibility": "approx",
        "approx": {
          "range": "约13世纪",
          "basis": "蒙元驿站与通事"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s15_people_02",
        "text": "海上的船主按季风排船期。",
        "credibility": "approx",
        "approx": {
          "range": "约13世纪",
          "basis": "印度洋航海习惯"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s15_people_03",
        "text": "宫廷厨役只被叫作灶上的人。",
        "credibility": "approx",
        "approx": {
          "range": "约13世纪",
          "basis": "宫廷服役匿名"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s15_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s15_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s15_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s15_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s15_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s15_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s15_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s15_c_01",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s15_c_02",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s15_c_03",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s16": {
    "world": [
      {
        "id": "s16_world_01",
        "text": "欧亚多地经历气候异常、瘟疫与人口波动（因果复杂）",
        "credibility": "approx",
        "approx": {
          "range": "约14世纪",
          "basis": "中世纪晚期危机研究综述"
        },
        "recap": "欧亚多地经历气候异常、瘟疫与人口波动"
      },
      {
        "id": "s16_world_02",
        "text": "明太祖建国及相关制度见于《明史》。",
        "credibility": "fact",
        "source": "《明史·太祖纪》",
        "recap": "明太祖建国及相关制度见于《明史》。"
      },
      {
        "id": "s16_world_03",
        "text": "西非大型政治体与跨萨赫勒贸易",
        "credibility": "approx",
        "approx": {
          "range": "约14世纪",
          "basis": "西非中世纪史综述"
        },
        "recap": "西非大型政治体与跨萨赫勒贸易"
      }
    ],
    "people": [
      {
        "id": "s16_people_01",
        "text": "瘟疫过后，坟地的新土还没有长草。",
        "credibility": "approx",
        "approx": {
          "range": "约14世纪",
          "basis": "黑死病社会史；不写精确死亡率冒充"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s16_people_02",
        "text": "织户把成品背到城里，换回盐与铁。",
        "credibility": "approx",
        "approx": {
          "range": "约14世纪",
          "basis": "农村手工业"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s16_people_03",
        "text": "城门吏查路引查到眼酸。",
        "credibility": "approx",
        "approx": {
          "range": "约14世纪",
          "basis": "明清前夜城市管理传统"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s16_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s16_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s16_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s16_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s16_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s16_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s16_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s16_c_01",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s16_c_02",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s16_c_03",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s17": {
    "world": [
      {
        "id": "s17_world_01",
        "text": "跨大西洋航行开始把美洲与欧非贸易缠在一起",
        "credibility": "approx",
        "approx": {
          "range": "约15世纪末叶",
          "basis": "大航海时代综述；具体船队行程见航海日志传统"
        },
        "recap": "跨大西洋航行开始把美洲与欧非贸易缠在"
      },
      {
        "id": "s17_world_02",
        "text": "明成祖迁都北京及相关工程见于《明史》。",
        "credibility": "fact",
        "source": "《明史·成祖纪》",
        "recap": "明成祖迁都北京及相关工程见于《明史》"
      },
      {
        "id": "s17_world_03",
        "text": "印刷术在东亚与欧洲各自路径上改变文本传播",
        "credibility": "approx",
        "approx": {
          "range": "约15世纪",
          "basis": "书籍史综述"
        },
        "recap": "印刷术在东亚与欧洲各自路径上改变文本"
      }
    ],
    "people": [
      {
        "id": "s17_people_01",
        "text": "船队里的水手多数只留下花名。",
        "credibility": "approx",
        "approx": {
          "range": "约15世纪",
          "basis": "航海人员名录残缺是常态"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s17_people_02",
        "text": "印刷铺的排字工手指被铅块烫出茧。",
        "credibility": "approx",
        "approx": {
          "range": "约15世纪",
          "basis": "印刷手工业"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s17_people_03",
        "text": "运河上的闸工按水情起落板。",
        "credibility": "approx",
        "approx": {
          "range": "约15世纪",
          "basis": "运河工程社会史"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s17_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s17_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s17_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s17_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s17_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s17_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s17_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s17_c_01",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s17_c_02",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s17_c_03",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s18": {
    "world": [
      {
        "id": "s18_world_01",
        "text": "美洲、非洲与欧亚的强制迁徙与殖民统治造成长期断裂",
        "credibility": "approx",
        "approx": {
          "range": "约16世纪",
          "basis": "早期近代全球史综述；须避免殖民贬称"
        },
        "recap": "美洲、非洲与欧亚的强制迁徙与殖民统治"
      },
      {
        "id": "s18_world_02",
        "text": "明朝中后期的海禁、开海反复见于《明史》与实录传统。",
        "credibility": "fact",
        "source": "《明史》食货、外国等相关志传",
        "recap": "明朝中后期的海禁、开海反复见于《明史"
      },
      {
        "id": "s18_world_03",
        "text": "日本列岛政治统一进程加速",
        "credibility": "approx",
        "approx": {
          "range": "约16世纪后半",
          "basis": "日本战国—织丰期研究综述"
        },
        "recap": "日本列岛政治统一进程加速"
      }
    ],
    "people": [
      {
        "id": "s18_people_01",
        "text": "种植园账房里的名字成列，人却常常被写成货物。",
        "credibility": "approx",
        "approx": {
          "range": "约16世纪",
          "basis": "早期近代奴隶制研究；本条警惕物化，只点出现象"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s18_people_02",
        "text": "耶稣会士学当地话，发音总差一口气。",
        "credibility": "approx",
        "approx": {
          "range": "约16世纪",
          "basis": "传教语言学习记录传统"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s18_people_03",
        "text": "窑工在釉色配方上互相留一手。",
        "credibility": "approx",
        "approx": {
          "range": "约16世纪",
          "basis": "手工业秘密"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s18_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s18_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s18_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s18_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s18_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s18_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s18_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s18_c_01",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s18_c_02",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s18_c_03",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s19": {
    "world": [
      {
        "id": "s19_world_01",
        "text": "清朝入关及随后的制度调整见于《清史稿》等。",
        "credibility": "fact",
        "source": "《清史稿》本纪、志",
        "recap": "清朝入关及随后的制度调整见于《清史稿"
      },
      {
        "id": "s19_world_02",
        "text": "大西洋奴隶贸易规模在统计估算上达到高峰期之一",
        "credibility": "approx",
        "approx": {
          "range": "约17–18世纪之交前后",
          "basis": "奴隶贸易数量史研究（modeled/approx 口径）"
        },
        "recap": "大西洋奴隶贸易规模在统计估算上达到高"
      },
      {
        "id": "s19_world_03",
        "text": "科学学会与仪器观测在欧洲城市更常见",
        "credibility": "approx",
        "approx": {
          "range": "约17世纪",
          "basis": "科学革命史学综述"
        },
        "recap": "科学学会与仪器观测在欧洲城市更常见"
      }
    ],
    "people": [
      {
        "id": "s19_people_01",
        "text": "帆船厨师用有限的淡水算粥的稠度。",
        "credibility": "approx",
        "approx": {
          "range": "约17世纪",
          "basis": "航海日常生活研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s19_people_02",
        "text": "戏班里龙套比主角更常在路上。",
        "credibility": "approx",
        "approx": {
          "range": "约17世纪",
          "basis": "戏曲社会史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s19_people_03",
        "text": "显微镜旁的助手负责擦镜片。",
        "credibility": "approx",
        "approx": {
          "range": "约17世纪",
          "basis": "早期科学实践中的无名助手"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s19_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s19_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s19_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s19_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s19_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s19_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s19_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s19_c_01",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s19_c_02",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s19_c_03",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s20": {
    "world": [
      {
        "id": "s20_world_01",
        "text": "启蒙写作与革命政治在大西洋两岸互相激荡",
        "credibility": "approx",
        "approx": {
          "range": "约18世纪",
          "basis": "大西洋革命研究综述"
        },
        "recap": "启蒙写作与革命政治在大西洋两岸互相激"
      },
      {
        "id": "s20_world_02",
        "text": "乾隆朝的人口与垦殖压力常见于清实录与研究传统。",
        "credibility": "fact",
        "source": "《清高宗实录》及相关经济史综述",
        "recap": "乾隆朝的人口与垦殖压力常见于清实录与"
      },
      {
        "id": "s20_world_03",
        "text": "工业革命在部分地区改变纺织与动力方式",
        "credibility": "approx",
        "approx": {
          "range": "约18世纪后半",
          "basis": "经济史综述；地区极不均衡"
        },
        "recap": "工业革命在部分地区改变纺织与动力方式"
      }
    ],
    "people": [
      {
        "id": "s20_people_01",
        "text": "纺纱厂童工的身高刚过机台。",
        "credibility": "approx",
        "approx": {
          "range": "约18世纪后半",
          "basis": "工业革命劳动史；不美化"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s20_people_02",
        "text": "咖啡馆里传新闻的人比报纸快半步。",
        "credibility": "approx",
        "approx": {
          "range": "约18世纪",
          "basis": "公共领域研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s20_people_03",
        "text": "漕船水手在闸口打牌等水。",
        "credibility": "approx",
        "approx": {
          "range": "约18世纪",
          "basis": "漕运社会史"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s20_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s20_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s20_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s20_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s20_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s20_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s20_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s20_c_01",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s20_c_02",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s20_c_03",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s21": {
    "world": [
      {
        "id": "s21_world_01",
        "text": "蒸汽动力与铁路开始改变少数地区的旅行与货运",
        "credibility": "approx",
        "approx": {
          "range": "约1800–1850",
          "basis": "交通史综述"
        },
        "recap": "蒸汽动力与铁路开始改变少数地区的旅行"
      },
      {
        "id": "s21_world_02",
        "text": "鸦片战争及随后条约见于清季史料与研究。",
        "credibility": "fact",
        "source": "《筹办夷务始末》等；研究综述宜对照多方",
        "recap": "鸦片战争及随后条约见于清季史料与研究"
      },
      {
        "id": "s21_world_03",
        "text": "拉丁美洲多数地区结束伊比利亚殖民统治的形式",
        "credibility": "approx",
        "approx": {
          "range": "约19世纪前数十年",
          "basis": "拉丁美洲独立运动史综述"
        },
        "recap": "拉丁美洲多数地区结束伊比利亚殖民统治"
      }
    ],
    "people": [
      {
        "id": "s21_people_01",
        "text": "铁路测量队员在泥地里摔坏过两支标尺。",
        "credibility": "approx",
        "approx": {
          "range": "约1800–1850",
          "basis": "早期铁路工程记录传统"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s21_people_02",
        "text": "口岸翻译站着把两造的骂声压成官话。",
        "credibility": "approx",
        "approx": {
          "range": "约1840年代",
          "basis": "条约口岸社会史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s21_people_03",
        "text": "种植园逃亡者沿着河道夜里走。",
        "credibility": "approx",
        "approx": {
          "range": "约19世纪前半",
          "basis": "废奴与逃亡叙述传统；不写具体编造路线冒充史实"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s21_d_01",
        "text": "你在{地点}把{物件}递给{称呼}，对方在账上点了一笔。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_02",
        "text": "你扫过门前石阶，把积水往沟里赶。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_03",
        "text": "你在桥边等渡船，数过对面过来的人影。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_04",
        "text": "你把灯盏拨亮一点，继续誊那一页。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_05",
        "text": "你在巷口听到更声，把铺门重新闩好。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_06",
        "text": "你帮人抬过一箱瓷器，走到{地点}才换手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_07",
        "text": "你在河埠洗笔，墨汁把一圈水染开。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_08",
        "text": "你把湿鞋搁在灶沿，鞋里的沙沙作响。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_09",
        "text": "你替{称呼}送一封信托给过路的车。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_10",
        "text": "你在城门洞避雨，数着漏下来的水线。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_11",
        "text": "你磨平一块木牌，写上今晚的货名。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_12",
        "text": "你把剩饭热过，碗边一圈油还在。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s21_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s21_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s21_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s21_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s21_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s21_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s21_c_01",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s21_c_02",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s21_c_03",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s22": {
    "world": [
      {
        "id": "s22_world_01",
        "text": "太平天国战争造成长江流域巨大破坏，见于清季记载。",
        "credibility": "fact",
        "source": "《清史稿》及相关方志、研究",
        "recap": "太平天国战争造成长江流域巨大破坏，见"
      },
      {
        "id": "s22_world_02",
        "text": "帝国主义瓜分与不平等条约网络扩展到更多地区",
        "credibility": "approx",
        "approx": {
          "range": "约1850–1900",
          "basis": "帝国主义史综述"
        },
        "recap": "帝国主义瓜分与不平等条约网络扩展到更"
      },
      {
        "id": "s22_world_03",
        "text": "细菌学说开始改变部分城市的医疗与公共卫生实践",
        "credibility": "approx",
        "approx": {
          "range": "约19世纪后半",
          "basis": "医学史综述"
        },
        "recap": "细菌学说开始改变部分城市的医疗与公共"
      }
    ],
    "people": [
      {
        "id": "s22_people_01",
        "text": "电报生的手指终年是墨与铜的味道。",
        "credibility": "approx",
        "approx": {
          "range": "约19世纪后半",
          "basis": "电信史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s22_people_02",
        "text": "矿坑里的领班用哨声代替口令。",
        "credibility": "approx",
        "approx": {
          "range": "约19世纪后半",
          "basis": "矿业劳动史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s22_people_03",
        "text": "织厂女工把编号签别在衣襟内侧。",
        "credibility": "approx",
        "approx": {
          "range": "约19世纪后半",
          "basis": "工厂劳动史"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s22_d_01",
        "text": "你在{地点}核对一张单据，把日期描深。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_02",
        "text": "你把雨衣抖干，挂在楼梯口的钉上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_03",
        "text": "你挤上末班车，把{物件}夹在膝上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_04",
        "text": "你在菜场称过一把青菜，找回的硬币是热的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_05",
        "text": "你替夜班的人留了一壶水，壶盖没盖严。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_06",
        "text": "你在街口等开门，鞋底碾过一张旧票。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_07",
        "text": "你把收音机音量拧低，只留一点沙沙声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_08",
        "text": "你在弄堂晾被单，竹竿的影子横过墙。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_09",
        "text": "你排队寄信，柜台玻璃上有一道旧刮痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_10",
        "text": "你骑车过桥，车铃被风吹偏了一下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_11",
        "text": "你在站台数过进站的车厢，把包换到另一只手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_12",
        "text": "你关灯前又看了一眼门锁。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s22_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s22_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s22_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s22_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s22_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s22_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s22_c_01",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s22_c_02",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s22_c_03",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s23": {
    "world": [
      {
        "id": "s23_world_01",
        "text": "辛亥革命终结清朝统治，见于民初文献与研究。",
        "credibility": "fact",
        "source": "《临时政府公报》等；通史综述",
        "recap": "辛亥革命终结清朝统治，见于民初文献与"
      },
      {
        "id": "s23_world_02",
        "text": "1914年欧洲大战爆发，战火随后扩大。",
        "credibility": "fact",
        "source": "各国宣战文书与一战史档案传统",
        "recap": "1914年欧洲大战爆发，战火随后扩大"
      },
      {
        "id": "s23_world_03",
        "text": "1937年起中国全面抗战，苦难遍及南北。",
        "credibility": "fact",
        "source": "《抗战档案》与中国抗战史综述",
        "recap": "1937年起中国全面抗战，苦难遍及南"
      }
    ],
    "people": [
      {
        "id": "s23_people_01",
        "text": "战壕里的通信兵把湿掉的纸烤干再写。",
        "credibility": "approx",
        "approx": {
          "range": "约1914–1918",
          "basis": "一战士兵日常研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s23_people_02",
        "text": "逃难妇孺把钥匙缝进衣角。",
        "credibility": "approx",
        "approx": {
          "range": "约1930–1940s",
          "basis": "抗战迁徙社会史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s23_people_03",
        "text": "夜班的人用冷水洗脸提神。",
        "credibility": "approx",
        "approx": {
          "range": "约1900–1945",
          "basis": "工业劳动日常"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s23_d_01",
        "text": "你在{地点}核对一张单据，把日期描深。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_02",
        "text": "你把雨衣抖干，挂在楼梯口的钉上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_03",
        "text": "你挤上末班车，把{物件}夹在膝上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_04",
        "text": "你在菜场称过一把青菜，找回的硬币是热的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_05",
        "text": "你替夜班的人留了一壶水，壶盖没盖严。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_06",
        "text": "你在街口等开门，鞋底碾过一张旧票。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_07",
        "text": "你把收音机音量拧低，只留一点沙沙声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_08",
        "text": "你在弄堂晾被单，竹竿的影子横过墙。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_09",
        "text": "你排队寄信，柜台玻璃上有一道旧刮痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_10",
        "text": "你骑车过桥，车铃被风吹偏了一下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_11",
        "text": "你在站台数过进站的车厢，把包换到另一只手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_12",
        "text": "你关灯前又看了一眼门锁。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s23_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s23_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s23_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s23_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s23_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s23_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s23_c_01",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      },
      {
        "id": "s23_c_02",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s23_c_03",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s24": {
    "world": [
      {
        "id": "s24_world_01",
        "text": "1945年第二次世界大战结束。",
        "credibility": "fact",
        "source": "盟军受降文件与战后史综述",
        "recap": "1945年第二次世界大战结束。"
      },
      {
        "id": "s24_world_02",
        "text": "中华人民共和国成立。",
        "credibility": "fact",
        "source": "1949年开国文献",
        "recap": "中华人民共和国成立。"
      },
      {
        "id": "s24_world_03",
        "text": "去殖民化浪潮使亚洲非洲大批新国家出现",
        "credibility": "approx",
        "approx": {
          "range": "约1945–1970s",
          "basis": "去殖民化史综述"
        },
        "recap": "去殖民化浪潮使亚洲非洲大批新国家出现"
      }
    ],
    "people": [
      {
        "id": "s24_people_01",
        "text": "复员军人把军毯改成孩子的褥子。",
        "credibility": "approx",
        "approx": {
          "range": "约1945–1950s",
          "basis": "战后复员社会史"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s24_people_02",
        "text": "识字班的灯常熏黑鼻孔。",
        "credibility": "approx",
        "approx": {
          "range": "约1950s",
          "basis": "扫盲运动日常记忆传统"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s24_people_03",
        "text": "海关验货员用粉笔在箱上画记号。",
        "credibility": "approx",
        "approx": {
          "range": "约1960–1970s",
          "basis": "口岸工作日常"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s24_d_01",
        "text": "你在{地点}核对一张单据，把日期描深。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_02",
        "text": "你把雨衣抖干，挂在楼梯口的钉上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_03",
        "text": "你挤上末班车，把{物件}夹在膝上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_04",
        "text": "你在菜场称过一把青菜，找回的硬币是热的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_05",
        "text": "你替夜班的人留了一壶水，壶盖没盖严。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_06",
        "text": "你在街口等开门，鞋底碾过一张旧票。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_07",
        "text": "你把收音机音量拧低，只留一点沙沙声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_08",
        "text": "你在弄堂晾被单，竹竿的影子横过墙。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_09",
        "text": "你排队寄信，柜台玻璃上有一道旧刮痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_10",
        "text": "你骑车过桥，车铃被风吹偏了一下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_11",
        "text": "你在站台数过进站的车厢，把包换到另一只手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_12",
        "text": "你关灯前又看了一眼门锁。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s24_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s24_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s24_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s24_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s24_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s24_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s24_c_01",
        "text": "存粮只够再撑数日",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你带着{物件}出门远寻",
            "consequence": "走了很远才带回一点能吃的根茎",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去向邻人商借",
            "consequence": "借到半袋，约定月圆前归还",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把家里的份额再切细",
            "consequence": "每人更少，但多撑过了一场雨季",
            "tags": []
          }
        ],
        "recap": "短粮的日子"
      },
      {
        "id": "s24_c_02",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s24_c_03",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s25": {
    "world": [
      {
        "id": "s25_world_01",
        "text": "集装箱航运与电子通信改变长距离协作节奏",
        "credibility": "approx",
        "approx": {
          "range": "约1980–2000",
          "basis": "全球化经济史综述"
        },
        "recap": "集装箱航运与电子通信改变长距离协作节"
      },
      {
        "id": "s25_world_02",
        "text": "中国开始改革开放。",
        "credibility": "fact",
        "source": "中共十一届三中全会公报等",
        "recap": "中国开始改革开放。"
      },
      {
        "id": "s25_world_03",
        "text": "互联网从研究网络进入更广泛的民用",
        "credibility": "approx",
        "approx": {
          "range": "约1990年代",
          "basis": "互联网史综述"
        },
        "recap": "互联网从研究网络进入更广泛的民用"
      }
    ],
    "people": [
      {
        "id": "s25_people_01",
        "text": "外来务工的人把信件读许多遍。",
        "credibility": "approx",
        "approx": {
          "range": "约1980–1990s",
          "basis": "流动人口社会研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s25_people_02",
        "text": "传呼台的话务员嗓子哑了还接着接。",
        "credibility": "approx",
        "approx": {
          "range": "约1990s",
          "basis": "中国通信业转型日常"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s25_people_03",
        "text": "网吧里的计时条一截一截撕。",
        "credibility": "approx",
        "approx": {
          "range": "约1998–2000",
          "basis": "早期网吧文化记忆"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s25_d_01",
        "text": "你在{地点}核对一张单据，把日期描深。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_02",
        "text": "你把雨衣抖干，挂在楼梯口的钉上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_03",
        "text": "你挤上末班车，把{物件}夹在膝上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_04",
        "text": "你在菜场称过一把青菜，找回的硬币是热的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_05",
        "text": "你替夜班的人留了一壶水，壶盖没盖严。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_06",
        "text": "你在街口等开门，鞋底碾过一张旧票。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_07",
        "text": "你把收音机音量拧低，只留一点沙沙声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_08",
        "text": "你在弄堂晾被单，竹竿的影子横过墙。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_09",
        "text": "你排队寄信，柜台玻璃上有一道旧刮痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_10",
        "text": "你骑车过桥，车铃被风吹偏了一下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_11",
        "text": "你在站台数过进站的车厢，把包换到另一只手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_12",
        "text": "你关灯前又看了一眼门锁。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s25_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s25_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s25_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s25_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s25_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s25_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s25_c_01",
        "text": "孩子发了高热",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你彻夜用湿布敷额",
            "consequence": "天亮时热退了一点，你靠墙睡着了",
            "tags": []
          },
          {
            "id": "b",
            "text": "你去请懂草药的人",
            "consequence": "对方来时只带了几片苦叶和一句话",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把孩子背到通风处",
            "consequence": "风很大，孩子的呼吸慢慢稳了",
            "tags": []
          }
        ],
        "recap": "高热那夜"
      },
      {
        "id": "s25_c_02",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s25_c_03",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  },
  "s26": {
    "world": [
      {
        "id": "s26_world_01",
        "text": "智能手机与移动网络成为许多城市的日常基础设施",
        "credibility": "approx",
        "approx": {
          "range": "约2010年代",
          "basis": "数字媒介史综述"
        },
        "recap": "智能手机与移动网络成为许多城市的日常"
      },
      {
        "id": "s26_world_02",
        "text": "2020年起新冠疫情在全球暴发并改变出入与照护方式。",
        "credibility": "fact",
        "source": "WHO 相关通报与各国防疫文献",
        "recap": "2020年起新冠疫情在全球暴发并改变"
      },
      {
        "id": "s26_world_03",
        "text": "气候记录频频刷新“最热年份”类统计",
        "credibility": "approx",
        "approx": {
          "range": "约2000–2026",
          "basis": "IPCC 与气象机构统计口径；属观测统计"
        },
        "recap": "气候记录频频刷新“最热年份”类统计"
      }
    ],
    "people": [
      {
        "id": "s26_people_01",
        "text": "送件的人在雨里把面单塞进防水袋。",
        "credibility": "approx",
        "approx": {
          "range": "约2010s",
          "basis": "平台劳动研究"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s26_people_02",
        "text": "采样点的志愿者换了一箱手套。",
        "credibility": "approx",
        "approx": {
          "range": "约2020–2022",
          "basis": "疫情防疫现场常见记述"
        },
        "recap": "传闻中的人"
      },
      {
        "id": "s26_people_03",
        "text": "夜班写字的人把键帽敲到指节发响。",
        "credibility": "approx",
        "approx": {
          "range": "约2010–2026",
          "basis": "互联网从业日常；不上升为史实事件"
        },
        "recap": "传闻中的人"
      }
    ],
    "daily": [
      {
        "id": "s26_d_01",
        "text": "你在{地点}核对一张单据，把日期描深。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_02",
        "text": "你把雨衣抖干，挂在楼梯口的钉上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_03",
        "text": "你挤上末班车，把{物件}夹在膝上。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_04",
        "text": "你在菜场称过一把青菜，找回的硬币是热的。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_05",
        "text": "你替夜班的人留了一壶水，壶盖没盖严。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_06",
        "text": "你在街口等开门，鞋底碾过一张旧票。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "forage",
            "fish",
            "herd",
            "garden",
            "island"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_07",
        "text": "你把收音机音量拧低，只留一点沙沙声。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_08",
        "text": "你在弄堂晾被单，竹竿的影子横过墙。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_09",
        "text": "你排队寄信，柜台玻璃上有一道旧刮痕。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_10",
        "text": "你骑车过桥，车铃被风吹偏了一下。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90,
          "livelihoods": [
            "farm",
            "garden",
            "herd",
            "garden"
          ]
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_11",
        "text": "你在站台数过进站的车厢，把包换到另一只手。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_12",
        "text": "你关灯前又看了一眼门锁。",
        "credibility": "fiction",
        "when": {
          "minAge": 4,
          "maxAge": 90
        },
        "recap": "寻常一日"
      },
      {
        "id": "s26_d_infant_01",
        "text": "你还很小，只记得{称呼}怀里衣襟的气味。",
        "credibility": "fiction",
        "when": {
          "maxAge": 3
        },
        "recap": "怀里的气味"
      },
      {
        "id": "s26_d_infant_02",
        "text": "你发烧时，有人用湿布贴在你额上。",
        "credibility": "fiction",
        "when": {
          "maxAge": 5
        },
        "recap": "额上的凉"
      }
    ],
    "warm": [
      {
        "id": "s26_w_01",
        "text": "有人把干的那半边毯子悄悄挪到你这边。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s26_w_02",
        "text": "你醒来时，碗里的粥还冒着一点气。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s26_w_03",
        "text": "{称呼}把烤热的石块塞进你袖口。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      },
      {
        "id": "s26_w_04",
        "text": "雨停后，有人把门缝渗进的水擦干净。",
        "credibility": "fiction",
        "when": {
          "minAge": 5
        },
        "recap": "一点暖"
      }
    ],
    "choices": [
      {
        "id": "s26_c_01",
        "text": "夜里听见水面有异响",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你提着灯走下去看",
            "consequence": "脚下一滑，从此靠近深水会停半步",
            "tags": [
              "river_accident"
            ]
          },
          {
            "id": "b",
            "text": "你叫醒{称呼}一起听",
            "consequence": "原来是漂来的木箱，里面只有湿透的草",
            "tags": []
          },
          {
            "id": "c",
            "text": "你把门闩紧，假装没听见",
            "consequence": "第二天岸边多了一串陌生脚印",
            "tags": []
          }
        ],
        "recap": "夜里的水面"
      },
      {
        "id": "s26_c_02",
        "text": "路旁捡到一块光滑石片",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你收进袖口带走",
            "consequence": "后来许多年它一直在你随身的小袋里",
            "tags": [
              "keep_object"
            ]
          },
          {
            "id": "b",
            "text": "你交给路过的孩子",
            "consequence": "孩子把它跳着打出水花，笑了一阵",
            "tags": []
          },
          {
            "id": "c",
            "text": "你又放回原处",
            "consequence": "第二天去看，石片已经不在了",
            "tags": []
          }
        ],
        "recap": "光滑石片"
      },
      {
        "id": "s26_c_03",
        "text": "有人要你今晚换去守另一头",
        "credibility": "fiction",
        "when": {
          "minAge": 16
        },
        "options": [
          {
            "id": "a",
            "text": "你答应了",
            "consequence": "那一头风更大，你学会把领口系死",
            "tags": []
          },
          {
            "id": "b",
            "text": "你请求仍留原处",
            "consequence": "{称呼}看了你一眼，没再勉强",
            "tags": []
          },
          {
            "id": "c",
            "text": "你找人顶替自己",
            "consequence": "事后你把报酬分了一半给对方",
            "tags": []
          }
        ],
        "recap": "换岗一夜"
      }
    ],
    "names": {
      "style": "honorific_only",
      "pool": [
        "阿大",
        "阿宁",
        "小禾",
        "石子",
        "阿禾"
      ]
    }
  }
};
  Object.keys(DATA).forEach(function (sid) {
    TL.CONTENT[sid] = DATA[sid];
  });
  return TL;
});
