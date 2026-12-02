'use strict';
module.exports={choices:[
  {
    "text": "旱季第三个月，水坑只剩一层浑泥。孩子们嘴唇起皮，犬也卧着不动。",
    "options": [
      {
        "id": "a",
        "text": "你带两只空囊去更远的岩缝找渗水",
        "consequence": "夜里才回来，囊底只有半掌深的清水，却够把嘴唇润开",
        "tags": [
          "water_seek"
        ]
      },
      {
        "id": "b",
        "text": "你提议把营地迁到记得的旧泉边",
        "consequence": "迁营走了两天，泉还在，但路上丢了一半干粮",
        "tags": [
          "migrate"
        ]
      },
      {
        "id": "c",
        "text": "你把仅剩的水按人数均分，自己少喝一口",
        "consequence": "没人渴死，你却头晕了一整天",
        "tags": [
          "share"
        ]
      }
    ],
    "recap": "旱季分水源",
    "when": {
      "livelihoods": [
        "forage",
        "herd"
      ]
    }
  },
  {
    "text": "猎迹在灌丛里断了。天色将暗，你听见身后有低吼，分不清是风还是兽。",
    "options": [
      {
        "id": "a",
        "text": "你把同伴拉进岩荫，屏息等声响过去",
        "consequence": "低吼远去。你们空手回营，但都还活着",
        "tags": [
          "hide"
        ]
      },
      {
        "id": "b",
        "text": "你举起火把朝声响处走两步试探",
        "consequence": "灌丛里窜出野猪，你们合力赶走，却有人小腿被擦伤",
        "tags": [
          "confront"
        ]
      },
      {
        "id": "c",
        "text": "你扔下诱饵肉块，绕另一条兽径回撤",
        "consequence": "诱饵换来脱身。夜里犬一直对着黑暗叫",
        "tags": [
          "bait"
        ]
      }
    ],
    "recap": "灌丛低吼",
    "when": {
      "livelihoods": [
        "forage"
      ]
    }
  },
  {
    "text": "蜂巢挂在高枝。烟能熏走蜂，但木杆太短，够不着；爬树的人上周摔伤了腕。",
    "options": [
      {
        "id": "a",
        "text": "你接长木杆，站在别人肩上捅巢",
        "consequence": "蜜淌下来烫手，够分一小队，腕伤的人只在下面接着",
        "tags": [
          "honey"
        ]
      },
      {
        "id": "b",
        "text": "你决定改采低处的浆果与块茎",
        "consequence": "晚饭没有甜味，却也没有新伤",
        "tags": [
          "forgo"
        ]
      },
      {
        "id": "c",
        "text": "你把伤腕的人留下守火，自己慢慢爬",
        "consequence": "取到半巢，下降时被螫三针，手臂肿到第二天",
        "tags": [
          "climb"
        ]
      }
    ],
    "recap": "高枝蜂巢",
    "when": {
      "livelihoods": [
        "forage"
      ]
    }
  },
  {
    "text": "岩棚里发现别人留下的火塘灰还温着。脚印比你们多，方向朝水源。",
    "options": [
      {
        "id": "a",
        "text": "你派人跟着脚印去看看是敌是友",
        "consequence": "对方是迁徙的小营，交换了盐与消息，双方都紧张地笑",
        "tags": [
          "contact"
        ]
      },
      {
        "id": "b",
        "text": "你立刻拔营，改走另一条山脊",
        "consequence": "避开了碰面，也错过了可能的盐路",
        "tags": [
          "avoid"
        ]
      },
      {
        "id": "c",
        "text": "你把最好的位置让出，自己退到下风处",
        "consequence": "对方夜里路过点头致谢，没有停",
        "tags": [
          "yield"
        ]
      }
    ],
    "recap": "温灰脚印",
    "when": {
      "livelihoods": [
        "forage",
        "herd"
      ]
    }
  },
  {
    "text": "孩子把有毒的浆果塞进嘴里。你只来得及看见紫汁沾在唇边。",
    "options": [
      {
        "id": "a",
        "text": "你抠开他的嘴，逼他吐出残渣并灌水",
        "consequence": "他哭哑了，夜里发了一场汗，天亮能坐起",
        "tags": [
          "purge"
        ]
      },
      {
        "id": "b",
        "text": "你找会认药草的长辈要催吐的根",
        "consequence": "根苦得他呕吐，但比硬抠少伤牙龈",
        "tags": [
          "herb"
        ]
      },
      {
        "id": "c",
        "text": "你把孩子背去下游找冷泉浸泡降温",
        "consequence": "紫汁味淡了，回程他在你背上睡着",
        "tags": [
          "cool"
        ]
      }
    ],
    "recap": "紫汁浆果",
    "when": {
      "livelihoods": [
        "forage",
        "garden",
        "island"
      ]
    }
  },
  {
    "text": "季风提前转向。港外浪头打过礁盘，你们的干鱼还晒在架上，小舟缆绳咯吱响。",
    "options": [
      {
        "id": "a",
        "text": "你先冲去收干鱼，再回头加固缆绳",
        "consequence": "干鱼大半保住，小舟却被浪拽斜，船舷裂了一道",
        "tags": [
          "salvage"
        ]
      },
      {
        "id": "b",
        "text": "你先死死系牢船缆，干鱼交给别人抢收",
        "consequence": "船保住了。干鱼湿了一半，夜里只能熏着吃",
        "tags": [
          "secure_boat"
        ]
      },
      {
        "id": "c",
        "text": "你喊全营一起动手，自己站在浪线指挥",
        "consequence": "东西都撤上高滩，你膝盖被礁石磕破",
        "tags": [
          "lead"
        ]
      }
    ],
    "recap": "季风抢收",
    "when": {
      "livelihoods": [
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "退潮后礁盘上躺着一条还在喘的大鱼。你一人拖不动，潮很快回涨。",
    "options": [
      {
        "id": "a",
        "text": "你跑回去喊人，自己留下用石压住鱼尾",
        "consequence": "人来时潮已漫过半身，鱼还在，大家合力拖上岸",
        "tags": [
          "hold"
        ]
      },
      {
        "id": "b",
        "text": "你先割下最肥的一段肉带走",
        "consequence": "安全带回一餐，大鱼其余被潮卷走",
        "tags": [
          "cut"
        ]
      },
      {
        "id": "c",
        "text": "你把鱼推回深一点的水槽，做记号改天来",
        "consequence": "第二天记号还在，鱼却不见了",
        "tags": [
          "mark"
        ]
      }
    ],
    "recap": "礁盘大鱼",
    "when": {
      "livelihoods": [
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "淡水葫芦在舱底碎了一只。去下一岛还有两天航程，每人只剩浅浅一层。",
    "options": [
      {
        "id": "a",
        "text": "你下令白天少说话少动，夜里按勺计量",
        "consequence": "口干难忍，却撑到靠岸，无人昏倒",
        "tags": [
          "ration"
        ]
      },
      {
        "id": "b",
        "text": "你改道去最近的已知淡水点，哪怕绕远",
        "consequence": "多走半日，灌满葫芦，原航线的风却错过了",
        "tags": [
          "detour"
        ]
      },
      {
        "id": "c",
        "text": "你提议有体力的人少喝，把水留给孩子与伤者",
        "consequence": "孩子们平安。有两个成年人上岸后腿软跪倒",
        "tags": [
          "priority"
        ]
      }
    ],
    "recap": "碎葫芦航程",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "夜里渔火里，邻舟有人示意你们靠近——对方船舷挂着陌生样式的网坠。",
    "options": [
      {
        "id": "a",
        "text": "你划近招呼，用比手画脚换消息与火种",
        "consequence": "他们指向一条更肥的回流，并警告有暗礁",
        "tags": [
          "trade_talk"
        ]
      },
      {
        "id": "b",
        "text": "你保持距离，只挥手致意后驶开",
        "consequence": "安全，但第二天你们仍在贫瘠水域空转",
        "tags": [
          "distance"
        ]
      },
      {
        "id": "c",
        "text": "你让会一点对方口音的少年去对话",
        "consequence": "少年带回方向，也带回对方要的一串干鱼交换",
        "tags": [
          "envoy"
        ]
      }
    ],
    "recap": "渔火邻舟",
    "when": {
      "livelihoods": [
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "草场一夜被邻部牧群啃秃。你们的幼畜跟着母畜乱叫，界石被人挪过。",
    "options": [
      {
        "id": "a",
        "text": "你带着证人去对方帐前论理，要求让出一片未啃地",
        "consequence": "对方退了半日路程的草，双方约定新界石位置",
        "tags": [
          "negotiate"
        ]
      },
      {
        "id": "b",
        "text": "你连夜把畜群赶到更远的河谷",
        "consequence": "避开冲突，幼畜跑瘦了两头",
        "tags": [
          "move_herd"
        ]
      },
      {
        "id": "c",
        "text": "你把界石挪回原处，并派人轮流夜守",
        "consequence": "草没立刻长回来，但再也没人深夜挪石",
        "tags": [
          "guard"
        ]
      }
    ],
    "recap": "挪界石",
    "when": {
      "livelihoods": [
        "herd"
      ],
      "zones": [
        "steppe",
        "near_east",
        "africa",
        "east_asia"
      ]
    }
  },
  {
    "text": "暴风雪封住山口。帐绳被扯响，畜群挤成一团取暖，饲料只够两天。",
    "options": [
      {
        "id": "a",
        "text": "你把人畜都压进背风洼地，烧掉多余木器取暖",
        "consequence": "挺过暴风。几件鞍具没了，人畜都在",
        "tags": [
          "shelter"
        ]
      },
      {
        "id": "b",
        "text": "你试着破雪开道，把最弱的幼畜先送去下坡旧营",
        "consequence": "开道的人冻伤了手，幼畜到了下坡",
        "tags": [
          "break_trail"
        ]
      },
      {
        "id": "c",
        "text": "你宰一头病畜分食，把省下的饲料留给其余",
        "consequence": "良心沉，畜群却撑到雪停",
        "tags": [
          "cull"
        ]
      }
    ],
    "recap": "暴风雪封山",
    "when": {
      "livelihoods": [
        "herd"
      ],
      "zones": [
        "steppe",
        "arctic",
        "europe",
        "east_asia"
      ]
    }
  },
  {
    "text": "挤奶时发现母畜乳房红肿发热。若不隔离，可能传开；隔离则奶量骤减。",
    "options": [
      {
        "id": "a",
        "text": "你立刻隔离病畜，用温盐水清洗并单喂",
        "consequence": "奶量少了几天，但没有第二头病倒",
        "tags": [
          "isolate"
        ]
      },
      {
        "id": "b",
        "text": "你先继续混群挤奶，晚上再处理",
        "consequence": "第二天又有两头发热，忙乱了整周",
        "tags": [
          "delay"
        ]
      },
      {
        "id": "c",
        "text": "你向邻帐换健康母畜暂挤，自己的病畜慢慢养",
        "consequence": "欠下一笔人情，孩子们却不断奶",
        "tags": [
          "borrow"
        ]
      }
    ],
    "recap": "乳房发热",
    "when": {
      "livelihoods": [
        "herd"
      ]
    }
  },
  {
    "text": "渠水被人在上游截走大半。你的田垄裂开，邻人田里却水光闪闪。",
    "options": [
      {
        "id": "a",
        "text": "你带着锄头去上游理论，要求按时放水",
        "consequence": "争了半日，对方答应隔日轮灌，今天你的苗仍蔫着",
        "tags": [
          "water_rights"
        ]
      },
      {
        "id": "b",
        "text": "你连夜挖浅井，用陶罐一点一点浇根",
        "consequence": "救回中央几垄，边缘的苗枯死",
        "tags": [
          "well"
        ]
      },
      {
        "id": "c",
        "text": "你改种耐旱杂粮，把水让给已灌满的邻人换谷种",
        "consequence": "今年收成变杂，却少了械斗",
        "tags": [
          "adapt"
        ]
      }
    ],
    "recap": "上游截水",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "蝗群从头顶飞过，沙沙作响。地里的穗刚刚灌浆。",
    "options": [
      {
        "id": "a",
        "text": "你敲锣喊人进田拍打驱赶，连夜守",
        "consequence": "蝗群被赶偏，你们的穗保住大半，锣敲裂了",
        "tags": [
          "drive"
        ]
      },
      {
        "id": "b",
        "text": "你抢在蝗落前收割能收的青穗",
        "consequence": "谷未熟，磨出的粉发涩，但仓里不空",
        "tags": [
          "early_harvest"
        ]
      },
      {
        "id": "c",
        "text": "你点燃田边湿草造烟幕",
        "consequence": "烟呛人畜，蝗群绕开一片，另几垄仍被啃",
        "tags": [
          "smoke"
        ]
      }
    ],
    "recap": "蝗群过顶",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "仓房门槛发现新鲜鼠洞。若今夜不堵，半月口粮可能被掏空。",
    "options": [
      {
        "id": "a",
        "text": "你连夜堵洞、转移粮袋到陶缸并压石",
        "consequence": "老鼠改咬别家，你的粮保住",
        "tags": [
          "seal"
        ]
      },
      {
        "id": "b",
        "text": "你养一只猫进仓房，白天再补洞",
        "consequence": "猫抓到两只鼠，也打翻了一袋豆子",
        "tags": [
          "cat"
        ]
      },
      {
        "id": "c",
        "text": "你把粮分藏到三处亲戚家",
        "consequence": "运输漏了少许，但不再集中冒险",
        "tags": [
          "split"
        ]
      }
    ],
    "recap": "仓房鼠洞",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "霜降比往年早。畦里的菜还嫩，若不今夜加盖，明早可能冻黑。",
    "options": [
      {
        "id": "a",
        "text": "你拆下旧席与草帘，把菜畦严严盖住",
        "consequence": "菜保住了。屋里少了两张席，睡得更凉",
        "tags": [
          "cover"
        ]
      },
      {
        "id": "b",
        "text": "你提前连夜采收能收的菜，腌进缸里",
        "consequence": "新鲜味没了，冬菜却够吃",
        "tags": [
          "pickle"
        ]
      },
      {
        "id": "c",
        "text": "你把火塘余烬分装陶盆，埋进畦间取暖",
        "consequence": "局部没冻，边角仍有焦叶",
        "tags": [
          "embers"
        ]
      }
    ],
    "recap": "早霜菜畦",
    "when": {
      "livelihoods": [
        "garden",
        "farm"
      ]
    }
  },
  {
    "text": "收税的人站在场院，木牌上的数目比你记得的高出两成。",
    "options": [
      {
        "id": "a",
        "text": "你把账簿与木牌对读，请乡邻作证",
        "consequence": "数目改回原额，你却被记了“刁民”一笔",
        "tags": [
          "appeal"
        ]
      },
      {
        "id": "b",
        "text": "你先按高额交一部分，余下分期",
        "consequence": "当场过关，后两个月更紧",
        "tags": [
          "pay_partial"
        ]
      },
      {
        "id": "c",
        "text": "你把新收的粮藏一半到亲戚窖里再露面",
        "consequence": "瞒过了这次，夜里却睡不踏实",
        "tags": [
          "hide_grain"
        ]
      }
    ],
    "recap": "木牌税数",
    "when": {
      "livelihoods": [
        "farm"
      ],
      "zones": [
        "east_asia",
        "near_east",
        "europe",
        "south_asia"
      ]
    }
  },
  {
    "text": "冰面出现新裂纹，猎路中央一条黑水。犬队在裂隙前停住，不肯迈。",
    "options": [
      {
        "id": "a",
        "text": "你改道绕远，多走半日回营",
        "consequence": "安全到家，猎物轻了，犬却都在",
        "tags": [
          "reroute"
        ]
      },
      {
        "id": "b",
        "text": "你试探用橇板架桥，让犬分批过",
        "consequence": "橇板断裂，一人落水被拽起，皮衣湿透",
        "tags": [
          "bridge"
        ]
      },
      {
        "id": "c",
        "text": "你就地扎临时雪墙，等裂纹一夜后再看",
        "consequence": "裂纹更宽。第二天你们彻底放弃这条猎路",
        "tags": [
          "wait"
        ]
      }
    ],
    "recap": "冰裂猎路",
    "when": {
      "livelihoods": [
        "fish",
        "forage"
      ],
      "zones": [
        "arctic"
      ]
    }
  },
  {
    "text": "极夜燃油只够再点三夜灯。缝补与守夜都需要光。",
    "options": [
      {
        "id": "a",
        "text": "你把灯芯剪到最短，缝补改到触觉完成",
        "consequence": "手指被针刺多次，却省下两夜油",
        "tags": [
          "trim"
        ]
      },
      {
        "id": "b",
        "text": "你合并两帐共灯，轮流借用",
        "consequence": "隐私少了，油耗降了一半",
        "tags": [
          "share_lamp"
        ]
      },
      {
        "id": "c",
        "text": "你白天尽量睡，夜里集中用灯做关键活",
        "consequence": "节奏颠倒，有人头晕，灯油撑到补给",
        "tags": [
          "shift"
        ]
      }
    ],
    "recap": "极夜燃油",
    "when": {
      "livelihoods": [
        "fish",
        "forage",
        "herd"
      ],
      "zones": [
        "arctic"
      ]
    }
  },
  {
    "text": "高坡霜打过后，一半薯块发黑。窖里的好薯不够撑到下一熟。",
    "options": [
      {
        "id": "a",
        "text": "你把好薯挑出单窖，黑薯晒干磨粉掺食",
        "consequence": "味道发苦，却能把缺口补上",
        "tags": [
          "sort"
        ]
      },
      {
        "id": "b",
        "text": "你下山用毛织品换平原的粮",
        "consequence": "换回够吃的玉米，织品少了一件御寒",
        "tags": [
          "trade"
        ]
      },
      {
        "id": "c",
        "text": "你缩小口粮，优先给重活与孩子",
        "consequence": "成年人瘦了，无人倒在坡上",
        "tags": [
          "ration_andes"
        ]
      }
    ],
    "recap": "霜打薯窖",
    "when": {
      "livelihoods": [
        "garden",
        "herd",
        "forage"
      ],
      "zones": [
        "americas"
      ]
    }
  },
  {
    "text": "汛期河水漫进园圃土台。种子若再不移高，会烂在水里。",
    "options": [
      {
        "id": "a",
        "text": "你连夜加高土台，把种子筐迁上",
        "consequence": "腰累到发抖，种子干着",
        "tags": [
          "raise"
        ]
      },
      {
        "id": "b",
        "text": "你改在独木舟上架盆临时育苗",
        "consequence": "苗活了，上岸移栽时死了一部分",
        "tags": [
          "canoe"
        ]
      },
      {
        "id": "c",
        "text": "你向高岸邻人借一角旱地暂种",
        "consequence": "欠下帮工，汛退后还人情",
        "tags": [
          "borrow_land"
        ]
      }
    ],
    "recap": "汛期土台",
    "when": {
      "livelihoods": [
        "garden",
        "forage",
        "fish"
      ],
      "zones": [
        "americas"
      ]
    }
  },
  {
    "text": "井边排队吵起来。前一队说你们加塞，水桶已经见底。",
    "options": [
      {
        "id": "a",
        "text": "你把水桶让给对方，自己排到队尾",
        "consequence": "冲突熄了。你回家更晚，汤凉了",
        "tags": [
          "yield_well"
        ]
      },
      {
        "id": "b",
        "text": "你请村里公认的长辈来公断排队次序",
        "consequence": "长辈定了轮次，双方都嘀咕但照做",
        "tags": [
          "elder"
        ]
      },
      {
        "id": "c",
        "text": "你带人去更远的旧井，避开争吵",
        "consequence": "路远水浑，却不再打架",
        "tags": [
          "far_well"
        ]
      }
    ],
    "recap": "井边争吵",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "garden"
      ],
      "zones": [
        "africa"
      ]
    }
  },
  {
    "text": "旱季市集上盐块涨价一倍。没有盐，肉晒不了多久。",
    "options": [
      {
        "id": "a",
        "text": "你用两张兽皮换一小块盐",
        "consequence": "盐够这一季，皮少了御寒",
        "tags": [
          "salt_trade"
        ]
      },
      {
        "id": "b",
        "text": "你改熏制，少用盐多加烟",
        "consequence": "肉带烟苦，能存更久",
        "tags": [
          "smoke_meat"
        ]
      },
      {
        "id": "c",
        "text": "你联合几家凑盐，轮流保管",
        "consequence": "省了钱，也多了一次清点麻烦",
        "tags": [
          "pool"
        ]
      }
    ],
    "recap": "盐价翻倍",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm"
      ],
      "zones": [
        "africa",
        "steppe",
        "near_east"
      ]
    }
  },
  {
    "text": "雨季屋柱被白蚁蛀空一角。再下一场暴雨，屋顶可能塌。",
    "options": [
      {
        "id": "a",
        "text": "你立刻换柱，全家借住邻屋三天",
        "consequence": "新柱立稳，欠下三天人情饭",
        "tags": [
          "replace_post"
        ]
      },
      {
        "id": "b",
        "text": "你先用硬木撑住，等雨季后再大修",
        "consequence": "撑过了两场雨，心里一直悬着",
        "tags": [
          "brace"
        ]
      },
      {
        "id": "c",
        "text": "你把草顶减薄减轻负重，再补柱",
        "consequence": "屋里更热，柱压小了",
        "tags": [
          "lighten"
        ]
      }
    ],
    "recap": "白蚁屋柱",
    "when": {
      "livelihoods": [
        "island",
        "garden",
        "fish"
      ],
      "zones": [
        "se_asia",
        "oceania",
        "pacific",
        "africa"
      ]
    }
  },
  {
    "text": "潟湖口漂来一只破损的外地船骸，上面有还能用的绳与陶罐，也有不明的气味。",
    "options": [
      {
        "id": "a",
        "text": "你只取绳与空罐，其余推回深水",
        "consequence": "用具更新，夜里没人敢靠近那片水",
        "tags": [
          "scavenge_safe"
        ]
      },
      {
        "id": "b",
        "text": "你整船拖上岸仔细翻检",
        "consequence": "多得几件铁钉，两人之后发了皮疹",
        "tags": [
          "scavenge_all"
        ]
      },
      {
        "id": "c",
        "text": "你报给村里，由公议决定如何处置",
        "consequence": "公议后焚烧船骸，绳罐归公用",
        "tags": [
          "council"
        ]
      }
    ],
    "recap": "漂来船骸",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ],
      "zones": [
        "pacific",
        "oceania",
        "se_asia",
        "americas"
      ]
    }
  },
  {
    "text": "夜里门外有人压低声音叫你的乳名。你听不出是谁，门闩还插着。",
    "options": [
      {
        "id": "a",
        "text": "你隔门询问来意，手按住门闩",
        "consequence": "对方说是逃难的远亲，你开门后确有几分眉眼像",
        "tags": [
          "door"
        ]
      },
      {
        "id": "b",
        "text": "你叫醒屋里的人一起听，不立刻开门",
        "consequence": "叫门的人走了。天亮在门槛外看见一串脚印",
        "tags": [
          "wake"
        ]
      },
      {
        "id": "c",
        "text": "你从后窗绕出去看清楚再决定",
        "consequence": "看见是个陌生少年，怀里抱着婴儿，你把他们带回屋",
        "tags": [
          "scout"
        ]
      }
    ],
    "recap": "夜叫乳名"
  },
  {
    "text": "同屋的人连续三天把干粮藏进自己的铺底。你今晚撞见了。",
    "options": [
      {
        "id": "a",
        "text": "你当面说开，要求把存粮公开再分",
        "consequence": "吵了一架，粮被摊开，此后互不信任却公平些",
        "tags": [
          "confront_food"
        ]
      },
      {
        "id": "b",
        "text": "你假装没看见，把自己的份也开始藏",
        "consequence": "两人都瞒，气氛冷，谁也没饿着",
        "tags": [
          "mirror"
        ]
      },
      {
        "id": "c",
        "text": "你把多余的那一点悄悄补回公共袋",
        "consequence": "对方后来少藏了。你们没谈破",
        "tags": [
          "repair"
        ]
      }
    ],
    "recap": "铺底藏粮"
  },
  {
    "text": "孩子问你：死人去了哪里。火塘边的人都停住，等你开口。",
    "options": [
      {
        "id": "a",
        "text": "你说他们回到土与水里，变成草与雨",
        "consequence": "孩子点头，追问草会不会记得名字",
        "tags": [
          "answer_soft"
        ]
      },
      {
        "id": "b",
        "text": "你说你也不知道，但我们会记得他们做过的事",
        "consequence": "孩子安静了。有人把你的话又复述了一遍",
        "tags": [
          "answer_honest"
        ]
      },
      {
        "id": "c",
        "text": "你让孩子去问更老的人，自己去添柴",
        "consequence": "老人讲了很长的故事。你听着，也第一次认真想",
        "tags": [
          "defer_elder"
        ]
      }
    ],
    "recap": "死人去哪"
  },
  {
    "text": "你捡到一串别人遗落的珠饰，样式不像本村。若归还，不知该找谁；若留下，心里不安。",
    "options": [
      {
        "id": "a",
        "text": "你挂在村口告示桩上三日等人认领",
        "consequence": "第三天被外路人领走，对方塞给你一小块盐",
        "tags": [
          "return"
        ]
      },
      {
        "id": "b",
        "text": "你交给公认的管事保管入公",
        "consequence": "珠饰成了公用信物，再也没人私藏",
        "tags": [
          "public"
        ]
      },
      {
        "id": "c",
        "text": "你先藏起来，等有人急着找再拿出来",
        "consequence": "一个月后有人哭着寻，你还出，对方千恩万谢",
        "tags": [
          "hold"
        ]
      }
    ],
    "recap": "遗落珠饰"
  },
  {
    "text": "有人诬你偷了工具。证据只是“看见你在附近”。围过来的脸都很熟。",
    "options": [
      {
        "id": "a",
        "text": "你要求当众搜自己的铺与筐",
        "consequence": "搜空了。诬你的人讪讪走开，关系裂了缝",
        "tags": [
          "search"
        ]
      },
      {
        "id": "b",
        "text": "你冷静复述那天的行踪，请两人作证",
        "consequence": "证言对上，风波平息，你累得说不出话",
        "tags": [
          "alibi"
        ]
      },
      {
        "id": "c",
        "text": "你把自家一把同类工具借给丢主应急",
        "consequence": "风波淡了。有人仍偷偷议论",
        "tags": [
          "lend"
        ]
      }
    ],
    "recap": "诬偷工具"
  },
  {
    "text": "产期提前。稳婆在邻村，雨把路泡烂，你只能先自己应付。",
    "options": [
      {
        "id": "a",
        "text": "你按记得的步骤备水、备布、安顿产妇侧卧",
        "consequence": "孩子顺利落地，你双手抖到端不稳碗",
        "tags": [
          "midwife_diy"
        ]
      },
      {
        "id": "b",
        "text": "你冒雨跑去邻村请稳婆，留人在家看守",
        "consequence": "稳婆赶到时孩子已在哭，稳婆帮你处理了善后",
        "tags": [
          "fetch"
        ]
      },
      {
        "id": "c",
        "text": "你敲开最近会接生的妇人的门求援",
        "consequence": "她来了。事后你答应帮她家耕两日田",
        "tags": [
          "neighbor"
        ]
      }
    ],
    "recap": "产期雨夜"
  },
  {
    "text": "传染病的说法在营里传开。有人要赶走咳嗽的一家，有人要封锁营门。",
    "options": [
      {
        "id": "a",
        "text": "你主张把病家隔离到上风处，送水送粮不接触",
        "consequence": "病家熬过十天，营里没有第二家倒下",
        "tags": [
          "quarantine"
        ]
      },
      {
        "id": "b",
        "text": "你反对驱赶，组织人手轮流照看",
        "consequence": "多人轻度发热，但无人被扔到荒野",
        "tags": [
          "care"
        ]
      },
      {
        "id": "c",
        "text": "你同意暂时限制进出，同时查清谁先病",
        "consequence": "查出是外来商旅带的，商旅已被吓走",
        "tags": [
          "lockdown"
        ]
      }
    ],
    "recap": "咳嗽传言"
  },
  {
    "text": "你发现少年在夜里把火种私自带出营地练手。火绒差点燃着干草。",
    "options": [
      {
        "id": "a",
        "text": "你没收火种，罚他连续守夜三晚学规矩",
        "consequence": "他恨你几天，后来成了最稳的守火人",
        "tags": [
          "discipline"
        ]
      },
      {
        "id": "b",
        "text": "你带他到安全空地正式教取火与灭火",
        "consequence": "他学会了，还教会两个更小的孩子",
        "tags": [
          "teach"
        ]
      },
      {
        "id": "c",
        "text": "你告诉长辈，由公议决定如何罚",
        "consequence": "公议让他背水七日。你没再插手",
        "tags": [
          "report"
        ]
      }
    ],
    "recap": "私带火种"
  },
  {
    "text": "网在暗礁挂破大口。修补要半天，此刻正是鱼群过境的窗口。",
    "options": [
      {
        "id": "a",
        "text": "你先用备用小网去窗口碰运气",
        "consequence": "小网捞到一些，破网夜里补好",
        "tags": [
          "backup_net"
        ]
      },
      {
        "id": "b",
        "text": "你立刻坐下来密缝破口",
        "consequence": "错过窗口，网却能再用一季",
        "tags": [
          "mend"
        ]
      },
      {
        "id": "c",
        "text": "你请邻舟借网，答应用渔获分成回报",
        "consequence": "分走三成，篓里仍不空",
        "tags": [
          "borrow_net"
        ]
      }
    ],
    "recap": "暗礁破网",
    "when": {
      "livelihoods": [
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "牧场水源被动物尸体污染。若不清，畜群会病；若清，你们得下水。",
    "options": [
      {
        "id": "a",
        "text": "你用绳钩拖走尸体，再挖引水旁道",
        "consequence": "水清了，你呕了两次",
        "tags": [
          "clear"
        ]
      },
      {
        "id": "b",
        "text": "你把畜群赶到更远的次等水坑",
        "consequence": "水少畜瘦，无人下水",
        "tags": [
          "relocate"
        ]
      },
      {
        "id": "c",
        "text": "你烧开少量水只供人饮，畜群暂时忍耐",
        "consequence": "人没事，两头弱畜倒下",
        "tags": [
          "boil"
        ]
      }
    ],
    "recap": "水源尸体",
    "when": {
      "livelihoods": [
        "herd",
        "forage"
      ]
    }
  },
  {
    "text": "谷种袋被雨淋湿发芽。若今日不播，芽会缠死；地里却还没整完垄。",
    "options": [
      {
        "id": "a",
        "text": "你停下整垄，立刻把湿种播进半整的地",
        "consequence": "出苗不齐，但种子没全废",
        "tags": [
          "sow_now"
        ]
      },
      {
        "id": "b",
        "text": "你把湿种摊开晾，赌明天雨停",
        "consequence": "一半芽枯，一半勉强能用",
        "tags": [
          "dry"
        ]
      },
      {
        "id": "c",
        "text": "你向邻人换干种，把自己的湿种贱卖做饲料",
        "consequence": "地里用上干种，心里像被割了一刀",
        "tags": [
          "swap"
        ]
      }
    ],
    "recap": "湿种发芽",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "渡口唯一的船缆断了。对岸有急病的人等药，河水又快又浑。",
    "options": [
      {
        "id": "a",
        "text": "你试着泅渡过河送药",
        "consequence": "送到了。回程被人用绳拉上岸，几乎没力",
        "tags": [
          "swim"
        ]
      },
      {
        "id": "b",
        "text": "你沿河找浅滩绕行，多走半日",
        "consequence": "药晚到半日，病人还在",
        "tags": [
          "ford"
        ]
      },
      {
        "id": "c",
        "text": "你把药绑在箭上射向对岸会射箭的人",
        "consequence": "第一次落水，第二次被接住",
        "tags": [
          "arrow"
        ]
      }
    ],
    "recap": "断缆送药",
    "when": {
      "livelihoods": [
        "farm",
        "fish",
        "forage",
        "herd",
        "garden",
        "island"
      ]
    }
  },
  {
    "text": "市集尾声，有人用不足秤的秤砣买你的货。你看见了砝码底部的缺口。",
    "options": [
      {
        "id": "a",
        "text": "你当众指出缺口，要求复秤",
        "consequence": "对方补差额走人，周围人开始检查自己的秤",
        "tags": [
          "call_out"
        ]
      },
      {
        "id": "b",
        "text": "你抬高一点价把差额暗补回来",
        "consequence": "钱够了，你厌恶这种聪明",
        "tags": [
          "adjust"
        ]
      },
      {
        "id": "c",
        "text": "你宁可少卖，收摊走人",
        "consequence": "今天少赚，夜里睡得稳",
        "tags": [
          "walk"
        ]
      }
    ],
    "recap": "缺口秤砣",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "fish",
        "herd"
      ]
    }
  },
  {
    "text": "学徒把珍贵的釉料配错比例。整窑若继续烧，可能全毁；若停窑，燃料白费。",
    "options": [
      {
        "id": "a",
        "text": "你停窑重配，骂归骂，先救人的手艺",
        "consequence": "燃料亏了，窑货保住大半品相",
        "tags": [
          "stop_kiln"
        ]
      },
      {
        "id": "b",
        "text": "你冒险继续烧，把错釉的那几件单独标记",
        "consequence": "错釉的件废了，其余意外成了更好的色",
        "tags": [
          "continue"
        ]
      },
      {
        "id": "c",
        "text": "你让学徒自己决定并承担后果",
        "consequence": "学徒选择停窑。他后来成了最谨慎的配釉人",
        "tags": [
          "apprentice"
        ]
      }
    ],
    "recap": "釉料配错",
    "when": {
      "livelihoods": [
        "farm"
      ],
      "zones": [
        "east_asia",
        "near_east",
        "europe"
      ]
    }
  },
  {
    "text": "战乱传言逼近。有人要埋粮逃进山，有人要留下守屋。",
    "options": [
      {
        "id": "a",
        "text": "你埋下大半粮，带家人进山三天观望",
        "consequence": "屋被翻过，粮还在。回来后修门",
        "tags": [
          "bury"
        ]
      },
      {
        "id": "b",
        "text": "你留下与壮劳力守屋，老弱先走",
        "consequence": "盗贼试探过一次被吓退，你一夜没合眼",
        "tags": [
          "hold_house"
        ]
      },
      {
        "id": "c",
        "text": "你把余粮分给要走的邻人，换取日后互通消息",
        "consequence": "自己更紧，消息网却活着",
        "tags": [
          "share_flee"
        ]
      }
    ],
    "recap": "战乱埋粮",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd",
        "forage"
      ]
    }
  },
  {
    "text": "你的名字第一次被写进簿册。问你的人等着你按手印。",
    "options": [
      {
        "id": "a",
        "text": "你按了，并要求念给你听每一栏含义",
        "consequence": "你进了册。有些税从此跟着名字走",
        "tags": [
          "enroll"
        ]
      },
      {
        "id": "b",
        "text": "你按了假名常用的乳名",
        "consequence": "暂时避开了，后来对不上户籍很麻烦",
        "tags": [
          "alias"
        ]
      },
      {
        "id": "c",
        "text": "你拒绝，说自己不识字怕被骗",
        "consequence": "对方嘲笑你，改日又来，你仍不按",
        "tags": [
          "refuse"
        ]
      }
    ],
    "recap": "簿册手印",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "east_asia",
        "near_east",
        "europe",
        "south_asia"
      ]
    }
  },
  {
    "text": "潮讯异常提早。礁上采集的人还没回来，浪已经漫过标记石。",
    "options": [
      {
        "id": "a",
        "text": "你吹号召集，自己涉水去接最后几人",
        "consequence": "人都上来了，你丢了一只鞋",
        "tags": [
          "horn"
        ]
      },
      {
        "id": "b",
        "text": "你先撤已上岸的人与筐，再派人探礁",
        "consequence": "筐保住，礁上两人晚一刻才涉回，吓得不说话",
        "tags": [
          "evacuate"
        ]
      },
      {
        "id": "c",
        "text": "你把小舟放下，顶浪去接",
        "consequence": "舟差点翻，接下三人，桨断了一支",
        "tags": [
          "boat_rescue"
        ]
      }
    ],
    "recap": "提早潮讯",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "新来的通事翻译错了关键一句，两边都以为对方在侮辱。手已经按上刀柄。",
    "options": [
      {
        "id": "a",
        "text": "你打断翻译，用实物比划重说一遍",
        "consequence": "刀放下了。通事脸红到耳根",
        "tags": [
          "rephrase"
        ]
      },
      {
        "id": "b",
        "text": "你把两边首领拉开到各自火边冷静",
        "consequence": "当夜没打起来，次日重谈",
        "tags": [
          "separate"
        ]
      },
      {
        "id": "c",
        "text": "你让通事立刻当着双方更正并道歉",
        "consequence": "更正成功，通事威信大损",
        "tags": [
          "correct"
        ]
      }
    ],
    "recap": "通事错译",
    "when": {
      "livelihoods": [
        "farm",
        "herd",
        "fish",
        "forage",
        "island",
        "garden"
      ]
    }
  },
  {
    "text": "夜里粮袋被咬开，脚印像是犬，又像是人。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你点灯沿脚印查到畜栏",
        "consequence": "是自家犬拖走干肉，犬被拴紧",
        "tags": [
          "cx_1jiavr1"
        ]
      },
      {
        "id": "b",
        "text": "你把余粮改藏高处陶缸",
        "consequence": "此后再没被咬，取粮更费事",
        "tags": [
          "cx_1u08a56"
        ]
      },
      {
        "id": "c",
        "text": "你设空袋陷阱看是否有人再来",
        "consequence": "第二天空袋动过，没抓住人",
        "tags": [
          "cx_wc7q6i"
        ]
      }
    ],
    "recap": "粮袋夜警",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm"
      ]
    }
  },
  {
    "text": "桥被山洪冲歪，对岸有你们的田与畜。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你涉水探深，用绳牵人过",
        "consequence": "过了人，湿透发烧一人",
        "tags": [
          "cx_1h7e4a0"
        ]
      },
      {
        "id": "b",
        "text": "你砍树做临时独木架",
        "consequence": "架歪但能过轻载，畜过不了",
        "tags": [
          "cx_i9qde4"
        ]
      },
      {
        "id": "c",
        "text": "你绕上游半日找浅滩",
        "consequence": "安全到对岸，耽误农时",
        "tags": [
          "cx_1e27ww0"
        ]
      }
    ],
    "recap": "桥被山洪冲歪，对",
    "when": {
      "livelihoods": [
        "farm",
        "herd"
      ]
    }
  },
  {
    "text": "老人要把最后一口药让给孙子。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你支持老人，另寻草药给老人顶着",
        "consequence": "孙子好了，老人咳了很久才缓",
        "tags": [
          "cx_tkspy7"
        ]
      },
      {
        "id": "b",
        "text": "你把药掰开两半，谁也不肯多吃",
        "consequence": "两人好得慢，都活着",
        "tags": [
          "cx_greyiu"
        ]
      },
      {
        "id": "c",
        "text": "你连夜去邻营求药",
        "consequence": "求来第二份，欠下一张皮",
        "tags": [
          "cx_1gpkqg9"
        ]
      }
    ],
    "recap": "让药孙子",
    "when": {
      "livelihoods": [
        "forage",
        "farm",
        "garden",
        "herd",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "猎队有人主张今夜偷袭邻部牲口。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你反对，主张按旧约谈判补偿",
        "consequence": "谈判成功换回两头，没有血",
        "tags": [
          "cx_fke0cm"
        ]
      },
      {
        "id": "b",
        "text": "你同意但只偷走走失的散畜",
        "consequence": "散畜牵回，结下仇",
        "tags": [
          "cx_y2a6lh"
        ]
      },
      {
        "id": "c",
        "text": "你向长辈告发这个主张",
        "consequence": "偷袭取消，主张者恨你",
        "tags": [
          "cx_1nffq1"
        ]
      }
    ],
    "recap": "猎队有人主张今夜",
    "when": {
      "livelihoods": [
        "herd",
        "forage"
      ]
    }
  },
  {
    "text": "船上淡水与酒只剩其一还能喝尽。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你留淡水，把酒倒掉减载",
        "consequence": "渴感可忍，醉意没了也清静",
        "tags": [
          "cx_n6qjo4"
        ]
      },
      {
        "id": "b",
        "text": "你按人配比淡水，酒只给寒战者",
        "consequence": "公平中带一点偏心，无人哗变",
        "tags": [
          "cx_nh0ud9"
        ]
      },
      {
        "id": "c",
        "text": "你赌两日内靠岸，淡酒混着喝",
        "consequence": "靠岸当天壶底见了，险",
        "tags": [
          "cx_1eokup0"
        ]
      }
    ],
    "recap": "船上淡水与酒只剩",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "你的孩子被选去远方学手艺，一去可能数年。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你答应，缝好行囊送走",
        "consequence": "村里少个帮手，书信偶尔来",
        "tags": [
          "cx_13icyus"
        ]
      },
      {
        "id": "b",
        "text": "你拒绝，留孩子在本地学粗活",
        "consequence": "孩子后来抱怨你误他，手艺也扎实",
        "tags": [
          "cx_125goav"
        ]
      },
      {
        "id": "c",
        "text": "你要求先试学三个月再定",
        "consequence": "三个月后孩子自己决定留下继续",
        "tags": [
          "cx_ycof10"
        ]
      }
    ],
    "recap": "孩去远方",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "祭日需要一头牲口，你家只剩最后一匹能干活的。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你献出，换村里帮工两周",
        "consequence": "地没荒，心里空",
        "tags": [
          "sacrifice_help"
        ]
      },
      {
        "id": "b",
        "text": "你献出病弱的那头，说明实情",
        "consequence": "有人不满，祭司点头接受",
        "tags": [
          "sacrifice_weak"
        ]
      },
      {
        "id": "c",
        "text": "你凑钱买邻家的次等牲口献",
        "consequence": "钱紧一季，主干牲口还在",
        "tags": [
          "sacrifice_buy"
        ]
      }
    ],
    "recap": "祭日需要一头牲口",
    "when": {
      "livelihoods": [
        "herd",
        "farm"
      ]
    }
  },
  {
    "text": "陌生人愿意高价买你的水权片刻。你必须立刻定夺。",
    "options": [
      {
        "id": "a",
        "text": "你卖半天水，价够买盐与铁",
        "consequence": "田旱了半日，盐铁进了屋",
        "tags": [
          "cx_16s1n0v"
        ]
      },
      {
        "id": "b",
        "text": "你拒绝，水先尽自家人畜",
        "consequence": "价钱飞了，心安",
        "tags": [
          "cx_jsqa7e"
        ]
      },
      {
        "id": "c",
        "text": "你卖水但派人盯着对方不挖深渠",
        "consequence": "钱拿到，渠没被毁",
        "tags": [
          "cx_1hzt4r4"
        ]
      }
    ],
    "recap": "陌生人愿意高价买",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "africa",
        "near_east",
        "steppe"
      ]
    }
  },
  {
    "text": "黎明前，守夜的人睡着了。火塘只剩余烬，远处林子有动静。",
    "options": [
      {
        "id": "a",
        "text": "你轻轻叫醒他，自己添柴到天亮",
        "consequence": "火旺了。他羞愧得不敢看你",
        "tags": [
          "watch"
        ]
      },
      {
        "id": "b",
        "text": "你不叫醒，自己守到换班",
        "consequence": "他以为瞒过了，你没揭穿",
        "tags": [
          "cx_153br2n"
        ]
      },
      {
        "id": "c",
        "text": "你把余烬拨灭，改用不引人注意的暗火",
        "consequence": "林子动静停了，屋里更冷",
        "tags": [
          "cx_12lc6s8"
        ]
      }
    ],
    "recap": "守夜睡着",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "island"
      ]
    }
  },
  {
    "text": "你的配偶被另一家人提亲式地“请去喝茶”。对方户主有权势。",
    "options": [
      {
        "id": "a",
        "text": "你一同前往，公开表明不愿分开",
        "consequence": "场面僵住，对方收回话，你们回家路上手握紧",
        "tags": [
          "cx_1x92hh6"
        ]
      },
      {
        "id": "b",
        "text": "你让对方先走，自己随后带见证人",
        "consequence": "证人在，事情没闹大，心里结了疤",
        "tags": [
          "cx_1jlix71"
        ]
      },
      {
        "id": "c",
        "text": "你假装答应考虑，连夜带家人换营地",
        "consequence": "躲过逼迫，丢下半季收成",
        "tags": [
          "migrate"
        ]
      }
    ],
    "recap": "被请喝茶",
    "when": {
      "livelihoods": [
        "farm",
        "herd",
        "forage",
        "garden"
      ]
    }
  },
  {
    "text": "挖窖时挖出一具无主旧骨。老人说动土不祥，年轻人说别管。",
    "options": [
      {
        "id": "a",
        "text": "你停工，请人按习俗安放后再挖旁边",
        "consequence": "窖晚了三日，夜里睡得安稳",
        "tags": [
          "cx_jjbexm"
        ]
      },
      {
        "id": "b",
        "text": "你继续挖，把骨移到界外浅埋",
        "consequence": "窖按时成，有人不再与你同餐",
        "tags": [
          "cx_1ugxz9l"
        ]
      },
      {
        "id": "c",
        "text": "你把骨送交公认管事，由公议处置",
        "consequence": "公议立小石标，窖位改到东侧",
        "tags": [
          "cx_4r58df"
        ]
      }
    ],
    "recap": "窖中旧骨",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "forage"
      ]
    }
  },
  {
    "text": "商队出价买走你唯一会治伤的人做随队医。钱够你家两年盐粮。",
    "options": [
      {
        "id": "a",
        "text": "你拒绝，治伤的人留下",
        "consequence": "钱飞了，村里伤者仍有依靠",
        "tags": [
          "cx_1jbjkmw"
        ]
      },
      {
        "id": "b",
        "text": "你同意，但约定雨季必须回来",
        "consequence": "两年盐粮进门，雨季他果然回来",
        "tags": [
          "cx_xtz9pa"
        ]
      },
      {
        "id": "c",
        "text": "你让本人自己决定，家中不施压",
        "consequence": "本人留下。你既安慰又失落",
        "tags": [
          "cx_1e5h1e0"
        ]
      }
    ],
    "recap": "买走治伤人",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm",
        "garden",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "雨把泥砖墙泡塌一角。孩子的床正在那一角。",
    "options": [
      {
        "id": "a",
        "text": "你先挪床再堵墙",
        "consequence": "孩子没压着，墙洞灌进泥水到半夜",
        "tags": [
          "cx_u4jv67"
        ]
      },
      {
        "id": "b",
        "text": "你先堵墙，让孩子睡到中间",
        "consequence": "墙稳住，孩子被泥点溅醒大哭",
        "tags": [
          "cx_1c66zge"
        ]
      },
      {
        "id": "c",
        "text": "你把全家撤到邻屋，天亮再修",
        "consequence": "人情债加一笔，无人受伤",
        "tags": [
          "cx_anvkq8"
        ]
      }
    ],
    "recap": "泥墙塌角",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "渔获里混进一条你们族里禁忌不吃的鱼。老人盯着你。",
    "options": [
      {
        "id": "a",
        "text": "你立刻放生，并清洗网具",
        "consequence": "老人点头。篓里少了一条大鱼",
        "tags": [
          "cx_13xvvrd"
        ]
      },
      {
        "id": "b",
        "text": "你主张腌了换给外族商旅",
        "consequence": "换来盐。老人三天不与你共火",
        "tags": [
          "cx_1kbop31"
        ]
      },
      {
        "id": "c",
        "text": "你请公议决定，自己不先动刀",
        "consequence": "公议放生。你保住了两边面子",
        "tags": [
          "cx_1dw5csg"
        ]
      }
    ],
    "recap": "禁忌之鱼",
    "when": {
      "livelihoods": [
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "草场过牧，土露出红筋。再不轮牧，明年可能沙化。",
    "options": [
      {
        "id": "a",
        "text": "你强制分群轮牧，得罪习惯旧道的人",
        "consequence": "草开始回绿，闲话不断",
        "tags": [
          "cx_ecn16p"
        ]
      },
      {
        "id": "b",
        "text": "你只劝说，不强制",
        "consequence": "少数听了，整体仍恶化",
        "tags": [
          "cx_1r03juh"
        ]
      },
      {
        "id": "c",
        "text": "你用自己的好草场先做示范轮牧",
        "consequence": "示范成功，跟来的人多了",
        "tags": [
          "cx_18guxpp"
        ]
      }
    ],
    "recap": "过牧红土",
    "when": {
      "livelihoods": [
        "herd"
      ],
      "zones": [
        "steppe",
        "africa",
        "near_east",
        "east_asia"
      ]
    }
  },
  {
    "text": "你在市集认出被卖走的本家少年。卖主索要原价三倍赎人。",
    "options": [
      {
        "id": "a",
        "text": "你凑钱赎回",
        "consequence": "人回来了，家中一贫如洗",
        "tags": [
          "redeem"
        ]
      },
      {
        "id": "b",
        "text": "你告官/告长辈寻求公断",
        "consequence": "公断减价赎回，卖主记恨",
        "tags": [
          "cx_14a7my6"
        ]
      },
      {
        "id": "c",
        "text": "你先跟踪卖主，寻机带走少年",
        "consequence": "成功带走，成为被追缉的人",
        "tags": [
          "cx_gxkmjw"
        ]
      }
    ],
    "recap": "市集认亲",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd",
        "fish"
      ]
    }
  },
  {
    "text": "新渠要穿过你家祖坟边。公差说改道成本太高。",
    "options": [
      {
        "id": "a",
        "text": "你坚持改道，愿出部分人工",
        "consequence": "渠绕开了，你累垮一季",
        "tags": [
          "cx_yrf3ha"
        ]
      },
      {
        "id": "b",
        "text": "你接受穿边，要求立石护坟",
        "consequence": "坟在，石上刻了名字",
        "tags": [
          "cx_115q9dj"
        ]
      },
      {
        "id": "c",
        "text": "你迁坟到更高处，换取渠成后优先灌溉",
        "consequence": "水优先到了，祭日你哭了很久",
        "tags": [
          "cx_15jmtl5"
        ]
      }
    ],
    "recap": "渠穿祖坟",
    "when": {
      "livelihoods": [
        "farm"
      ],
      "zones": [
        "east_asia",
        "near_east",
        "europe",
        "south_asia"
      ]
    }
  },
  {
    "text": "同行有人偷藏了集体的火种筒。被发现时他跪着。",
    "options": [
      {
        "id": "a",
        "text": "你主张公开惩戒以立规矩",
        "consequence": "规矩立了，他被疏远一整年",
        "tags": [
          "cx_lgs2zl"
        ]
      },
      {
        "id": "b",
        "text": "你私下收回火种，让他戴罪立功守夜",
        "consequence": "他守得极好，无人再提",
        "tags": [
          "cx_614u5d"
        ]
      },
      {
        "id": "c",
        "text": "你交公议，自己不投票",
        "consequence": "公议罚他背水。你保持中立",
        "tags": [
          "cx_dxprnz"
        ]
      }
    ],
    "recap": "偷藏火种",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "冰下捕猎时，同伴落水。你抓住他的手，冰缘在裂。",
    "options": [
      {
        "id": "a",
        "text": "你用尽全力把他拖上，自己滑进齐胸深水",
        "consequence": "他活了。你被剥湿衣裹进皮袋回温",
        "tags": [
          "rescue"
        ]
      },
      {
        "id": "b",
        "text": "你把绳套给他，自己趴稳拉",
        "consequence": "拉上来了，耗时长，他几乎失去意识",
        "tags": [
          "cx_1l5d6jt"
        ]
      },
      {
        "id": "c",
        "text": "你喊犬队过来助拉",
        "consequence": "犬拽绳成功，一人手被绳勒伤",
        "tags": [
          "cx_155594f"
        ]
      }
    ],
    "recap": "冰缘落水",
    "when": {
      "livelihoods": [
        "fish",
        "forage"
      ],
      "zones": [
        "arctic"
      ]
    }
  },
  {
    "text": "玉米仓夜哨发现有人挖墙洞。你抓住的是个饿瘦的外乡人。",
    "options": [
      {
        "id": "a",
        "text": "你给他一餐，令他天亮离开",
        "consequence": "他走了。墙上洞你连夜堵上",
        "tags": [
          "cx_ebvbml"
        ]
      },
      {
        "id": "b",
        "text": "你交给管事按偷窃处置",
        "consequence": "他被罚劳役。你不安",
        "tags": [
          "cx_1dbaynd"
        ]
      },
      {
        "id": "c",
        "text": "你让他留下帮工换粮，受监视",
        "consequence": "他留下一季，后来成了可靠的人",
        "tags": [
          "cx_1q53g5r"
        ]
      }
    ],
    "recap": "挖仓外乡人",
    "when": {
      "livelihoods": [
        "garden",
        "farm"
      ],
      "zones": [
        "americas",
        "africa",
        "east_asia",
        "europe"
      ]
    }
  },
  {
    "text": "独木舟裂缝进水。离岸不远，但浪开始抬高。",
    "options": [
      {
        "id": "a",
        "text": "你用树脂临时糊缝并回划",
        "consequence": "勉强靠岸，舟需大修",
        "tags": [
          "cx_iunnor"
        ]
      },
      {
        "id": "b",
        "text": "你弃舟游回，先救人货",
        "consequence": "人货上岸，舟漂走",
        "tags": [
          "cx_tunjiw"
        ]
      },
      {
        "id": "c",
        "text": "你喊邻近舟来拖带",
        "consequence": "被拖回，欠下一网渔获",
        "tags": [
          "cx_kykji"
        ]
      }
    ],
    "recap": "舟裂进水",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "你被要求在仇杀的两边选一边站队，否则两头不讨好。",
    "options": [
      {
        "id": "a",
        "text": "你拒绝站队，主张赔偿和解",
        "consequence": "两边都骂你，仇杀仍停了",
        "tags": [
          "feud_peace"
        ]
      },
      {
        "id": "b",
        "text": "你站血亲一边，接受后果",
        "consequence": "夜里有了守护，也有了敌人",
        "tags": [
          "feud_kin"
        ]
      },
      {
        "id": "c",
        "text": "你带走能走的人避到远地",
        "consequence": "避开血，失去家园",
        "tags": [
          "feud_flee"
        ]
      }
    ],
    "recap": "仇杀站队",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm",
        "garden",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "疫病后人手不够收割。穗已低头，再拖会发芽。",
    "options": [
      {
        "id": "a",
        "text": "你发动全家连夜割",
        "consequence": "割完了，人人手破",
        "tags": [
          "cx_16mkamu"
        ]
      },
      {
        "id": "b",
        "text": "你答应把收成分给来帮工的外村",
        "consequence": "粮少了，地清了",
        "tags": [
          "cx_16bhao6"
        ]
      },
      {
        "id": "c",
        "text": "你先割熟透的，其余改作饲料",
        "consequence": "口粮紧，畜过了冬",
        "tags": [
          "cx_lwvm0e"
        ]
      }
    ],
    "recap": "人手不够收",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "你发现账房把寡妇的份额少记了一成。账房是你的亲戚。",
    "options": [
      {
        "id": "a",
        "text": "你当众更正账目",
        "consequence": "寡妇得回份额，亲戚与你绝交",
        "tags": [
          "cx_qmae1r"
        ]
      },
      {
        "id": "b",
        "text": "你私下补差额给寡妇，不揭穿",
        "consequence": "寡妇活命，弊病仍在",
        "tags": [
          "cx_a7lyau"
        ]
      },
      {
        "id": "c",
        "text": "你向上级/长辈匿名举报",
        "consequence": "调查开始，你被怀疑是告密者",
        "tags": [
          "cx_1agg72w"
        ]
      }
    ],
    "recap": "寡妇少记",
    "when": {
      "livelihoods": [
        "farm"
      ],
      "zones": [
        "east_asia",
        "near_east",
        "europe",
        "south_asia"
      ]
    }
  },
  {
    "text": "沙暴前夜，邻帐的绳桩不够。他们向你借桩与毡。",
    "options": [
      {
        "id": "a",
        "text": "你借出，自己的帐略松",
        "consequence": "邻帐稳住，你的帐角掀起进沙",
        "tags": [
          "cx_3qfqaf"
        ]
      },
      {
        "id": "b",
        "text": "你只借一半，留足自保",
        "consequence": "双方都狼狈，但没垮",
        "tags": [
          "cx_k6feht"
        ]
      },
      {
        "id": "c",
        "text": "你让两帐靠拢共用外墙",
        "consequence": "挤，却都挺过沙暴",
        "tags": [
          "cx_u4h9s4"
        ]
      }
    ],
    "recap": "沙暴借桩",
    "when": {
      "livelihoods": [
        "herd"
      ],
      "zones": [
        "steppe",
        "africa",
        "near_east"
      ]
    }
  },
  {
    "text": "孩子拒绝学习你们这一行的危险活计，想去学别的。",
    "options": [
      {
        "id": "a",
        "text": "你强迫他先学会保命的基本功",
        "consequence": "他恨你，基本功却扎实",
        "tags": [
          "cx_3bjdht"
        ]
      },
      {
        "id": "b",
        "text": "你允许他去学别的，条件是雨季回来帮忙",
        "consequence": "他走了，雨季真的回来",
        "tags": [
          "cx_wk9411"
        ]
      },
      {
        "id": "c",
        "text": "你带他看一次真实的风险与收获再让他选",
        "consequence": "他留下了，眼界却开了",
        "tags": [
          "cx_1y3hvum"
        ]
      }
    ],
    "recap": "拒学本行",
    "when": {
      "livelihoods": [
        "forage",
        "fish",
        "herd",
        "farm",
        "garden",
        "island"
      ]
    }
  },
  {
    "text": "河里漂来油污，鱼翻白。有人说是上游新作坊。",
    "options": [
      {
        "id": "a",
        "text": "你带人上游交涉要求停排",
        "consequence": "争了三天，排放减了",
        "tags": [
          "cx_6hl33o"
        ]
      },
      {
        "id": "b",
        "text": "你改去更远的支流捕鱼",
        "consequence": "路远，鱼还干净",
        "tags": [
          "cx_hhf5r4"
        ]
      },
      {
        "id": "c",
        "text": "你收集死鱼作证，找更大范围的公议",
        "consequence": "公议慢，证据发臭，事最终被重视",
        "tags": [
          "cx_5mbl5y"
        ]
      }
    ],
    "recap": "河漂油污",
    "when": {
      "livelihoods": [
        "fish",
        "farm"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "你的印记被人冒用去借粮。债主找上门。",
    "options": [
      {
        "id": "a",
        "text": "你澄清并愿帮债主追冒用者",
        "consequence": "债主半信半疑，关系紧绷",
        "tags": [
          "cx_eugwow"
        ]
      },
      {
        "id": "b",
        "text": "你先垫还，再慢慢查",
        "consequence": "粮空了，名声保住",
        "tags": [
          "cx_1ey0cwk"
        ]
      },
      {
        "id": "c",
        "text": "你拒绝认账，要求当众对证",
        "consequence": "对证成功，冒用者逃了",
        "tags": [
          "cx_o9d1hp"
        ]
      }
    ],
    "recap": "印记冒用",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd"
      ]
    }
  },
  {
    "text": "祭仪需要你讲述祖先故事，但你记得的版本与祭司不同。",
    "options": [
      {
        "id": "a",
        "text": "你按祭司版本讲，把差异咽下",
        "consequence": "仪式顺，你觉得嘴脏",
        "tags": [
          "cx_7ur7gw"
        ]
      },
      {
        "id": "b",
        "text": "你讲自己记得的版本",
        "consequence": "现场骚动，老人有人点头",
        "tags": [
          "cx_19oq50l"
        ]
      },
      {
        "id": "c",
        "text": "你说两版都听过，请公议择一",
        "consequence": "仪式延长，最终折中",
        "tags": [
          "cx_3sswcj"
        ]
      }
    ],
    "recap": "祖先故事",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm",
        "garden",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "雪洞塌方，堵住了归路。里面还有人和犬。",
    "options": [
      {
        "id": "a",
        "text": "你从上方挖通气孔再扩",
        "consequence": "挖通了，指甲翻开",
        "tags": [
          "rescue"
        ]
      },
      {
        "id": "b",
        "text": "你绕山找另一出口",
        "consequence": "找到了，耗时更久，里面的人已缺氧发紫但救回",
        "tags": [
          "cx_1lf95v7"
        ]
      },
      {
        "id": "c",
        "text": "你喊外面的人运木支撑再挖",
        "consequence": "支撑稳住，救出全部",
        "tags": [
          "cx_1mavf9m"
        ]
      }
    ],
    "recap": "雪洞塌方",
    "when": {
      "livelihoods": [
        "forage",
        "fish",
        "herd"
      ],
      "zones": [
        "arctic",
        "europe"
      ]
    }
  },
  {
    "text": "外地商旅用玻璃珠换你们的粮食，价钱诱人。老人说珠子不能吃。",
    "options": [
      {
        "id": "a",
        "text": "你少换一点，只换盐与铁器",
        "consequence": "务实，珠子诱惑减退",
        "tags": [
          "cx_k5ie37"
        ]
      },
      {
        "id": "b",
        "text": "你大量换珠，想去更远转卖",
        "consequence": "转卖失败，粮紧一冬",
        "tags": [
          "cx_hptw5z"
        ]
      },
      {
        "id": "c",
        "text": "你拒绝，坚持物物换粮",
        "consequence": "商旅走了，老人满意",
        "tags": [
          "cx_5tlxna"
        ]
      }
    ],
    "recap": "玻璃珠换粮",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "你负责分配救济粮。熟人队伍排到后面，陌生人排到前面。",
    "options": [
      {
        "id": "a",
        "text": "你按排队次序，不给熟人插队",
        "consequence": "熟人骂你，规矩保住",
        "tags": [
          "cx_c7cqx6"
        ]
      },
      {
        "id": "b",
        "text": "你给熟人暗中多一勺",
        "consequence": "公平破裂，你被盯上",
        "tags": [
          "cx_1sccc23"
        ]
      },
      {
        "id": "c",
        "text": "你公开说明标准并让熟人监票",
        "consequence": "过程慢，怨言少",
        "tags": [
          "cx_jp2h4x"
        ]
      }
    ],
    "recap": "救济粮次序",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "forage",
        "herd"
      ]
    }
  },
  {
    "text": "船队有人主张抛弃病号以赶上季风。病号是你的表亲。",
    "options": [
      {
        "id": "a",
        "text": "你反对抛弃，愿留下一舟陪护",
        "consequence": "季风误了，人活着",
        "tags": [
          "cx_c2spj3"
        ]
      },
      {
        "id": "b",
        "text": "你同意抛弃，把水粮留给病号岸上",
        "consequence": "你此后不敢见家人",
        "tags": [
          "cx_ehax5n"
        ]
      },
      {
        "id": "c",
        "text": "你提出改短途港停靠就医",
        "consequence": "多数同意，日程改写",
        "tags": [
          "cx_e955c4"
        ]
      }
    ],
    "recap": "季风与病号",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "田契上的界线与你父亲指认的沟不一致。邻人已经种过界。",
    "options": [
      {
        "id": "a",
        "text": "你按旧沟主张，请丈量",
        "consequence": "丈量支持你，邻人拔掉越界苗",
        "tags": [
          "cx_wbn0qg"
        ]
      },
      {
        "id": "b",
        "text": "你让出一条窄垄换永久和好",
        "consequence": "地少一点，争执停",
        "tags": [
          "cx_131jdiy"
        ]
      },
      {
        "id": "c",
        "text": "你也越界种回去迫使谈判",
        "consequence": "险些械斗，终于重谈",
        "tags": [
          "cx_2urttd"
        ]
      }
    ],
    "recap": "田契界线",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "夜里你听见婴儿在弃婴常出现的树下哭。",
    "options": [
      {
        "id": "a",
        "text": "你抱回养育",
        "consequence": "口粮更紧，家中多了一口",
        "tags": [
          "adopt"
        ]
      },
      {
        "id": "b",
        "text": "你抱到有乳的人家门口敲门",
        "consequence": "孩子有奶，你留下一件信物",
        "tags": [
          "cx_dddy6k"
        ]
      },
      {
        "id": "c",
        "text": "你报给管事按村规处理",
        "consequence": "村规送去乳母家，你跟去送粮",
        "tags": [
          "cx_1a302k0"
        ]
      }
    ],
    "recap": "树下弃婴",
    "when": {
      "livelihoods": [
        "forage",
        "farm",
        "garden",
        "herd",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "你的工具被借用后弄断。借主穷，赔不起。",
    "options": [
      {
        "id": "a",
        "text": "你接受以工抵债",
        "consequence": "工具迟点再买，劳力多了",
        "tags": [
          "cx_lm69yk"
        ]
      },
      {
        "id": "b",
        "text": "你坚持要赔，哪怕分期",
        "consequence": "关系冷，钱慢慢回来",
        "tags": [
          "cx_1c9xxud"
        ]
      },
      {
        "id": "c",
        "text": "你当礼物免了，另找代用",
        "consequence": "心宽，活更慢",
        "tags": [
          "cx_1iiwczn"
        ]
      }
    ],
    "recap": "借断工具",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "forage",
        "fish",
        "herd",
        "island"
      ]
    }
  },
  {
    "text": "干旱使两村争同一条溪。两边都带了棍。",
    "options": [
      {
        "id": "a",
        "text": "你站中间建议按日轮流取水",
        "consequence": "棍放下，轮流执行不完美但可用",
        "tags": [
          "cx_1ttow2d"
        ]
      },
      {
        "id": "b",
        "text": "你站本村一边",
        "consequence": "溪水暂到手，仇恨加深",
        "tags": [
          "cx_wwhnjk"
        ]
      },
      {
        "id": "c",
        "text": "你提议共同挖蓄水塘分摊人工",
        "consequence": "工程辛苦，争斗降温",
        "tags": [
          "cx_ltn2sj"
        ]
      }
    ],
    "recap": "两村争溪",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd",
        "forage"
      ]
    }
  },
  {
    "text": "你在旅途中可以出卖同伴的位置换通行。对方许诺黄金与安全。",
    "options": [
      {
        "id": "a",
        "text": "你拒绝出卖",
        "consequence": "通行更难，良心干净",
        "tags": [
          "cx_1q305i5"
        ]
      },
      {
        "id": "b",
        "text": "你假装答应，带对方绕开同伴",
        "consequence": "骗过对方，自己成了双面人",
        "tags": [
          "cx_nuy730"
        ]
      },
      {
        "id": "c",
        "text": "你警告同伴后一起改道",
        "consequence": "安全，行程延误",
        "tags": [
          "cx_19burgc"
        ]
      }
    ],
    "recap": "出卖同伴",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "fish",
        "island",
        "farm"
      ]
    }
  },
  {
    "text": "匠人要收你的孩子为徒，但契约写明十年不得回家。",
    "options": [
      {
        "id": "a",
        "text": "你签字",
        "consequence": "孩子走了，家中少了笑声十年",
        "tags": [
          "cx_8x91yi"
        ]
      },
      {
        "id": "b",
        "text": "你改条件为三年可探亲一次",
        "consequence": "匠人勉强同意",
        "tags": [
          "cx_2xgwjl"
        ]
      },
      {
        "id": "c",
        "text": "你不签，留孩子在本地",
        "consequence": "机会没了，羁绊还在",
        "tags": [
          "cx_1g585aj"
        ]
      }
    ],
    "recap": "十年学徒契",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "海啸预警只是老人的骨头痛。年轻人笑。天边的海却退得太远。",
    "options": [
      {
        "id": "a",
        "text": "你相信老人，立刻往高地撤",
        "consequence": "人们骂你惊慌，海回来时你在高处",
        "tags": [
          "evacuate"
        ]
      },
      {
        "id": "b",
        "text": "你半信半疑，先把孩子送高处",
        "consequence": "孩子安全，你差点没跑上来",
        "tags": [
          "cx_so8jti"
        ]
      },
      {
        "id": "c",
        "text": "你留下看热闹",
        "consequence": "你被浪砸晕，被人拖上沙滩",
        "tags": [
          "cx_iplouy"
        ]
      }
    ],
    "recap": "海退太远",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ],
      "zones": [
        "pacific",
        "oceania",
        "se_asia",
        "americas",
        "east_asia"
      ]
    }
  },
  {
    "text": "你发现自己的名字被人写进了征兵/劳役名单，而你家已无壮劳力。",
    "options": [
      {
        "id": "a",
        "text": "你去申诉替换老弱不当役",
        "consequence": "申诉成功一半，仍要交代役钱",
        "tags": [
          "cx_12lgdiz"
        ]
      },
      {
        "id": "b",
        "text": "你买人顶替",
        "consequence": "钱空，人暂时留下",
        "tags": [
          "cx_192tdfq"
        ]
      },
      {
        "id": "c",
        "text": "你连夜带走能走的人躲进山",
        "consequence": "躲过此轮，产业丢了",
        "tags": [
          "cx_1u54r8f"
        ]
      }
    ],
    "recap": "劳役名单",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "北极的给养船误期。你们开始讨论谁该少吃。",
    "options": [
      {
        "id": "a",
        "text": "你主张按劳动强度分配",
        "consequence": "重活者多吃，老弱怨",
        "tags": [
          "cx_17dj56k"
        ]
      },
      {
        "id": "b",
        "text": "你主张平均，自己再让一口",
        "consequence": "大家都饿，气氛齐",
        "tags": [
          "cx_wq4y8h"
        ]
      },
      {
        "id": "c",
        "text": "你主张优先孩子与伤员",
        "consequence": "壮劳力饿得发抖，仍去狩猎",
        "tags": [
          "cx_miixky"
        ]
      }
    ],
    "recap": "给养误期",
    "when": {
      "livelihoods": [
        "fish",
        "forage"
      ],
      "zones": [
        "arctic"
      ]
    }
  },
  {
    "text": "梯田坍了一层。若不连夜抢修，下层全部泡毁。",
    "options": [
      {
        "id": "a",
        "text": "你敲锣全村抢修",
        "consequence": "修好了，人人泥人",
        "tags": [
          "cx_1qyolds"
        ]
      },
      {
        "id": "b",
        "text": "你只救自己下层，不管邻田",
        "consequence": "己田保住，被邻人孤立",
        "tags": [
          "cx_b12fia"
        ]
      },
      {
        "id": "c",
        "text": "你开闸泄洪牺牲最下层保中上层",
        "consequence": "中上保住，最下层的人家哭",
        "tags": [
          "cx_ferjoa"
        ]
      }
    ],
    "recap": "梯田坍层",
    "when": {
      "livelihoods": [
        "garden",
        "farm"
      ],
      "zones": [
        "americas",
        "east_asia",
        "se_asia"
      ]
    }
  },
  {
    "text": "通婚提议来自敌对部族，附带停战条件。",
    "options": [
      {
        "id": "a",
        "text": "你支持通婚换停战",
        "consequence": "停战了，家里多了外族成员",
        "tags": [
          "marry_peace"
        ]
      },
      {
        "id": "b",
        "text": "你反对，宁愿继续紧张对峙",
        "consequence": "对峙继续，年轻人失望",
        "tags": [
          "marry_refuse"
        ]
      },
      {
        "id": "c",
        "text": "你提出人质互换代替通婚",
        "consequence": "方案被接受，婚姻压力解除",
        "tags": [
          "marry_hostage"
        ]
      }
    ],
    "recap": "通婚停战",
    "when": {
      "livelihoods": [
        "herd",
        "forage",
        "farm"
      ]
    }
  },
  {
    "text": "你的手艺秘密被学徒偷学并准备另立门户。",
    "options": [
      {
        "id": "a",
        "text": "你公开赶走学徒",
        "consequence": "秘密暂保，口碑变苛刻",
        "tags": [
          "cx_1yh3ei1"
        ]
      },
      {
        "id": "b",
        "text": "你留下学徒，改收正式拜师礼",
        "consequence": "另立取消，关系复杂",
        "tags": [
          "cx_6s57e7"
        ]
      },
      {
        "id": "c",
        "text": "你允许另立，但要求不得用你的记号",
        "consequence": "市场上多了对手，你反而更精进",
        "tags": [
          "cx_1xhmnlk"
        ]
      }
    ],
    "recap": "学徒偷学",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "fish"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "河流改道，你的渡口生意一夜没了。",
    "options": [
      {
        "id": "a",
        "text": "你搬家追随新河道",
        "consequence": "生意重建，旧屋空了",
        "tags": [
          "cx_16864vr"
        ]
      },
      {
        "id": "b",
        "text": "你改营客栈服务改道过客",
        "consequence": "初期冷清，后来稳定",
        "tags": [
          "cx_yhzrt"
        ]
      },
      {
        "id": "c",
        "text": "你组织人挖引回旧道",
        "consequence": "工程巨大，部分成功",
        "tags": [
          "cx_wa6umk"
        ]
      }
    ],
    "recap": "河流改道",
    "when": {
      "livelihoods": [
        "fish",
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "有人用你的名义许诺了姻事。女方家族已带着礼物上门。",
    "options": [
      {
        "id": "a",
        "text": "你澄清误会并致歉",
        "consequence": "礼物退回，脸面扫地但诚实",
        "tags": [
          "cx_1d0cjdj"
        ]
      },
      {
        "id": "b",
        "text": "你接受姻事，事后再处理冒名者",
        "consequence": "联姻成了，冒名者被你追责",
        "tags": [
          "cx_1jw2p1m"
        ]
      },
      {
        "id": "c",
        "text": "你请长辈主持，改成双方自愿择日",
        "consequence": "节奏慢下来，没人下不了台",
        "tags": [
          "cx_1uuzdgj"
        ]
      }
    ],
    "recap": "名义许婚",
    "when": {
      "livelihoods": [
        "farm",
        "herd",
        "garden",
        "forage"
      ]
    }
  },
  {
    "text": "仓库钥匙只有一把。掌钥人病重。很多人盯着钥匙。",
    "options": [
      {
        "id": "a",
        "text": "你当众封存钥匙，等公议指定新掌钥",
        "consequence": "几天取粮不便，没人私开",
        "tags": [
          "cx_12g9x6l"
        ]
      },
      {
        "id": "b",
        "text": "你临时掌钥并每日公示进出",
        "consequence": "流言说你专权，账却清楚",
        "tags": [
          "cx_t50nna"
        ]
      },
      {
        "id": "c",
        "text": "你配临时第二钥给两人互监",
        "consequence": "安全，也更慢",
        "tags": [
          "cx_13nxtms"
        ]
      }
    ],
    "recap": "掌钥病重",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "孩子们在禁地边界玩耍。禁地传说会吞人。",
    "options": [
      {
        "id": "a",
        "text": "你严厉带回并讲述真实危险（沼泽/猛兽）",
        "consequence": "孩子怕了，但懂了",
        "tags": [
          "cx_shlozk"
        ]
      },
      {
        "id": "b",
        "text": "你带他们安全地远观一次边界",
        "consequence": "好奇心满足，规矩仍在",
        "tags": [
          "cx_1vxms1a"
        ]
      },
      {
        "id": "c",
        "text": "你罚他们劳动一日",
        "consequence": "劳动完成，有人仍偷偷靠近",
        "tags": [
          "cx_11zy25o"
        ]
      }
    ],
    "recap": "禁地玩耍",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm",
        "garden",
        "island"
      ]
    }
  },
  {
    "text": "你可以用假度量骗过一次税吏，救下全家冬粮。",
    "options": [
      {
        "id": "a",
        "text": "你用假度量",
        "consequence": "冬粮保住，夜里反复洗手",
        "tags": [
          "cx_yjdqa0"
        ]
      },
      {
        "id": "b",
        "text": "你按实度量，另想办法借粮",
        "consequence": "税过了，借粮的辱跟着",
        "tags": [
          "cx_1udg853"
        ]
      },
      {
        "id": "c",
        "text": "你招待税吏留宿，用人情换减缓",
        "consequence": "减缓成功，人情债更重",
        "tags": [
          "cx_1iogi1p"
        ]
      }
    ],
    "recap": "假度量",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "风暴把岛一分为二的沙洲冲开。亲友在另一侧。",
    "options": [
      {
        "id": "a",
        "text": "你冒险划过去联络",
        "consequence": "联络上，舟差点毁",
        "tags": [
          "cx_17xch5y"
        ]
      },
      {
        "id": "b",
        "text": "你等待潮稳再找陆桥",
        "consequence": "等了三日，对岸竖起信号旗",
        "tags": [
          "cx_yy3qft"
        ]
      },
      {
        "id": "c",
        "text": "你点燃大火让对岸看见",
        "consequence": "他们看见了，也引来陌生船只",
        "tags": [
          "cx_iafred"
        ]
      }
    ],
    "recap": "沙洲冲开",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ],
      "zones": [
        "pacific",
        "oceania",
        "se_asia",
        "americas"
      ]
    }
  },
  {
    "text": "你得知明天的集体狩猎路线会经过幼兽育幼区。",
    "options": [
      {
        "id": "a",
        "text": "你提出改路线",
        "consequence": "改了，收获变少，幼兽安全",
        "tags": [
          "cx_w29z3k"
        ]
      },
      {
        "id": "b",
        "text": "你沉默，按原路线",
        "consequence": "收获好，你此后避开谈幼兽",
        "tags": [
          "cx_hkits7"
        ]
      },
      {
        "id": "c",
        "text": "你私下在育幼区做标记让队伍绕开",
        "consequence": "队伍抱怨多走，没有人发现你的标记",
        "tags": [
          "cx_8i9nko"
        ]
      }
    ],
    "recap": "猎路育幼区",
    "when": {
      "livelihoods": [
        "forage",
        "herd"
      ]
    }
  },
  {
    "text": "铁匠要你的孩子拉一天风箱换一把刀。孩子年纪还小。",
    "options": [
      {
        "id": "a",
        "text": "你同意并陪同",
        "consequence": "刀到手，孩子手臂抖",
        "tags": [
          "cx_ngsfog"
        ]
      },
      {
        "id": "b",
        "text": "你自己去拉风箱换刀",
        "consequence": "刀到手，孩子没受伤",
        "tags": [
          "cx_hzr1xs"
        ]
      },
      {
        "id": "c",
        "text": "你拒绝，继续用旧石刃",
        "consequence": "旧刃仍能用，活更慢",
        "tags": [
          "cx_c55f9v"
        ]
      }
    ],
    "recap": "风箱换刀",
    "when": {
      "livelihoods": [
        "forage",
        "farm",
        "herd",
        "garden"
      ]
    }
  },
  {
    "text": "村中公议要流放屡偷者。屡偷者是孤儿。",
    "options": [
      {
        "id": "a",
        "text": "你投票流放",
        "consequence": "规矩硬，心里难受",
        "tags": [
          "cx_iowv9v"
        ]
      },
      {
        "id": "b",
        "text": "你投票反对，提议监管劳役",
        "consequence": "劳役通过，你负责盯防",
        "tags": [
          "cx_1ysb4qx"
        ]
      },
      {
        "id": "c",
        "text": "你收容孤儿到自家严管",
        "consequence": "偷窃停了，你家口粮更紧",
        "tags": [
          "cx_1qfqu4o"
        ]
      }
    ],
    "recap": "流放孤儿",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "forage",
        "herd",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "你抓到间谍。对方说自己只是迷路的牧人。",
    "options": [
      {
        "id": "a",
        "text": "你当间谍交上去",
        "consequence": "赏赐有一点，真相成谜",
        "tags": [
          "cx_6ez077"
        ]
      },
      {
        "id": "b",
        "text": "你当迷路者放走",
        "consequence": "放走后敌营动向果然变了，你被责",
        "tags": [
          "cx_1avi8wy"
        ]
      },
      {
        "id": "c",
        "text": "你扣留审讯三日再定",
        "consequence": "审出真是探路，按规矩处置",
        "tags": [
          "cx_6t1cy9"
        ]
      }
    ],
    "recap": "间谍或牧人",
    "when": {
      "livelihoods": [
        "herd",
        "farm",
        "forage"
      ]
    }
  },
  {
    "text": "泉水突然变苦。有人说是诅咒，有人说是矿物。",
    "options": [
      {
        "id": "a",
        "text": "你组织迁营找新泉",
        "consequence": "苦泉抛下，路途辛苦",
        "tags": [
          "migrate"
        ]
      },
      {
        "id": "b",
        "text": "你试验过滤与煮沸再饮",
        "consequence": "可饮了，燃料消耗大",
        "tags": [
          "cx_36elnq"
        ]
      },
      {
        "id": "c",
        "text": "你请外族识泉人来看",
        "consequence": "识泉人要价高，指出上游污染源",
        "tags": [
          "cx_78712j"
        ]
      }
    ],
    "recap": "泉水变苦",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "garden",
        "farm"
      ]
    }
  },
  {
    "text": "你的搭档把集体的份额多拿了，并说“反正没人数”。",
    "options": [
      {
        "id": "a",
        "text": "你当场数清并退回",
        "consequence": "搭档羞怒，集体信任回升",
        "tags": [
          "cx_be4wjy"
        ]
      },
      {
        "id": "b",
        "text": "你事后私下让对方吐出",
        "consequence": "吐出了，你成了告密形象",
        "tags": [
          "cx_822udn"
        ]
      },
      {
        "id": "c",
        "text": "你向上汇报",
        "consequence": "正式惩戒，队伍分裂风险上升",
        "tags": [
          "cx_2c6hro"
        ]
      }
    ],
    "recap": "多拿份额",
    "when": {
      "livelihoods": [
        "forage",
        "fish",
        "herd",
        "island",
        "farm"
      ]
    }
  },
  {
    "text": "新年将至，你可以把积蓄买一件好看的衣，或修漏雨的屋顶。",
    "options": [
      {
        "id": "a",
        "text": "你修屋顶",
        "consequence": "雨停了，衣还是旧的",
        "tags": [
          "cx_aol3a2"
        ]
      },
      {
        "id": "b",
        "text": "你买衣",
        "consequence": "典礼上光鲜，夜里接雨",
        "tags": [
          "cx_1itng3z"
        ]
      },
      {
        "id": "c",
        "text": "你两样都少做一点",
        "consequence": "屋顶补了主要漏点，衣饰简单得体",
        "tags": [
          "cx_3g05vi"
        ]
      }
    ],
    "recap": "衣或屋顶",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd",
        "forage",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "外族军队征粮，许诺事后保护。你看他们的刀比他们的笑更亮。",
    "options": [
      {
        "id": "a",
        "text": "你交一部分粮换通行证",
        "consequence": "粮少了，通行证后来有用",
        "tags": [
          "cx_1hvm675"
        ]
      },
      {
        "id": "b",
        "text": "你藏粮不交",
        "consequence": "被搜出一部分，挨了打",
        "tags": [
          "cx_197wl50"
        ]
      },
      {
        "id": "c",
        "text": "你带着人避进山，空屋留给他们",
        "consequence": "屋被占，人活着",
        "tags": [
          "cx_n745dh"
        ]
      }
    ],
    "recap": "征粮许诺",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd"
      ]
    }
  },
  {
    "text": "你在梦里连续三夜看见渡口塌陷。第四天有人约你去渡口赶集。",
    "options": [
      {
        "id": "a",
        "text": "你改期，劝对方一起改",
        "consequence": "对方笑你，自己去了，渡口那天真出了事",
        "tags": [
          "cx_1e27z4m"
        ]
      },
      {
        "id": "b",
        "text": "你照去，但多加小心",
        "consequence": "渡口没事，你虚惊",
        "tags": [
          "cx_16jpvt0"
        ]
      },
      {
        "id": "c",
        "text": "你先去检查渡口绳桩再决定",
        "consequence": "你发现绳磨损，修好后才赶集",
        "tags": [
          "cx_1bp3qx3"
        ]
      }
    ],
    "recap": "梦兆渡口",
    "when": {
      "livelihoods": [
        "farm",
        "fish",
        "garden",
        "forage"
      ]
    }
  },
  {
    "text": "老人把传家的导航星歌只愿传给你，不传给更年长的兄姐。",
    "options": [
      {
        "id": "a",
        "text": "你接受，并承诺公开教给愿意学的人",
        "consequence": "星歌流传更广，兄姐释然些",
        "tags": [
          "cx_f4bw4p"
        ]
      },
      {
        "id": "b",
        "text": "你接受并保守秘密",
        "consequence": "你成为唯一会者，压力巨大",
        "tags": [
          "cx_cko5x0"
        ]
      },
      {
        "id": "c",
        "text": "你拒绝，请求老人按长幼传",
        "consequence": "老人改传兄姐，你失去特殊位置",
        "tags": [
          "cx_qwrxo9"
        ]
      }
    ],
    "recap": "星歌单传",
    "when": {
      "livelihoods": [
        "island",
        "fish",
        "forage"
      ],
      "zones": [
        "pacific",
        "oceania",
        "se_asia",
        "arctic"
      ]
    }
  },
  {
    "text": "霜夜你值守粮囤，听见撬门声越来越近。你只有一根木棍和一声能喊醒邻居的嗓子。",
    "options": [
      {
        "id": "a",
        "text": "你先喊人再持棍冲向门口",
        "consequence": "撬门的人逃了，门轴歪了",
        "tags": [
          "cx_1qnuhha"
        ]
      },
      {
        "id": "b",
        "text": "你不出声，从后窗绕到对方身后",
        "consequence": "你吓跑对方，自己也被吓到腿软",
        "tags": [
          "cx_b9iu72"
        ]
      },
      {
        "id": "c",
        "text": "你把粮囤门顶死，自己从屋顶翻走报信",
        "consequence": "粮保住，你摔伤了手腕",
        "tags": [
          "cx_1rbs10"
        ]
      }
    ],
    "recap": "霜夜撬囤",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "渡船超载。船主要再拉两人，船舷已经贴水。对岸有急病要送。",
    "options": [
      {
        "id": "a",
        "text": "你坚持先卸货再上人",
        "consequence": "船稳了，急病晚到半个时辰",
        "tags": [
          "cx_jtbbzz"
        ]
      },
      {
        "id": "b",
        "text": "你让强壮者下水扶舷，腾出浮力",
        "consequence": "险些翻，人终于过河",
        "tags": [
          "cx_1fyai7k"
        ]
      },
      {
        "id": "c",
        "text": "你改走上游浅滩，放弃这班船",
        "consequence": "晚更多，但没人落水",
        "tags": [
          "cx_24yky3"
        ]
      }
    ],
    "recap": "超载渡船",
    "when": {
      "livelihoods": [
        "farm",
        "fish",
        "garden",
        "forage"
      ]
    }
  },
  {
    "text": "你的捕获里有一只怀崽的母兽。同伴主张立刻杀了分食，你犹豫。",
    "options": [
      {
        "id": "a",
        "text": "你放生母兽，改找其他猎物",
        "consequence": "当晚汤更清，你心里轻",
        "tags": [
          "cx_1h3mvbl"
        ]
      },
      {
        "id": "b",
        "text": "你按同伴意思处理",
        "consequence": "肉够分，夜里你睡不着",
        "tags": [
          "cx_trki6z"
        ]
      },
      {
        "id": "c",
        "text": "你只取公兽，母兽驱走",
        "consequence": "收获减半，无人再争",
        "tags": [
          "cx_sv6aeg"
        ]
      }
    ],
    "recap": "怀崽母兽",
    "when": {
      "livelihoods": [
        "forage",
        "herd"
      ]
    }
  },
  {
    "text": "盐田的水闸被人半夜拧开，卤水淡了。嫌疑指向邻户。",
    "options": [
      {
        "id": "a",
        "text": "你去对质并要求赔偿晒盐日",
        "consequence": "邻户赔了工，关系破了",
        "tags": [
          "cx_lvrf4s"
        ]
      },
      {
        "id": "b",
        "text": "你先修复闸再暗中查脚印",
        "consequence": "闸修好，脚印对上外村人",
        "tags": [
          "cx_1ipax0g"
        ]
      },
      {
        "id": "c",
        "text": "你联合几户轮流夜守闸",
        "consequence": "此后没再被拧开",
        "tags": [
          "cx_1ebzwxs"
        ]
      }
    ],
    "recap": "盐闸被拧",
    "when": {
      "livelihoods": [
        "farm",
        "fish"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east"
      ]
    }
  },
  {
    "text": "孩子把贵重的针线包丢在河边。水流会把它带走。",
    "options": [
      {
        "id": "a",
        "text": "你涉水去捞",
        "consequence": "捞回了，衣裤全湿",
        "tags": [
          "cx_18rxqto"
        ]
      },
      {
        "id": "b",
        "text": "你做新的替代，不追究",
        "consequence": "包没了，孩子学到轻省的教训",
        "tags": [
          "cx_12tcvdb"
        ]
      },
      {
        "id": "c",
        "text": "你让孩子自己想办法并陪伴",
        "consequence": "孩子用钩捞回一半，针锈了",
        "tags": [
          "cx_1hm7fsr"
        ]
      }
    ],
    "recap": "针线包落河",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "forage",
        "fish",
        "herd",
        "island"
      ]
    }
  },
  {
    "text": "外族通婚宴上有人起哄要你喝下不明的酒。拒绝可能失礼，喝下可能出事。",
    "options": [
      {
        "id": "a",
        "text": "你礼貌拒绝并解释身体原因",
        "consequence": "有人讪笑，主人点头理解",
        "tags": [
          "cx_ogaou2"
        ]
      },
      {
        "id": "b",
        "text": "你只沾唇示意，把酒换给地面祭",
        "consequence": "场面圆过去，你保持清醒",
        "tags": [
          "cx_185qi5v"
        ]
      },
      {
        "id": "c",
        "text": "你喝下但立刻找可靠的人看着你",
        "consequence": "你不适了一阵，被人护着没出事",
        "tags": [
          "cx_u7p75b"
        ]
      }
    ],
    "recap": "不明的酒",
    "when": {
      "livelihoods": [
        "herd",
        "farm",
        "forage",
        "garden"
      ]
    }
  },
  {
    "text": "仓里的种子发霉了一角。若混播，整片可能坏；若丢弃，播种面积不够。",
    "options": [
      {
        "id": "a",
        "text": "你全部丢弃霉种并缩小播种",
        "consequence": "出苗齐，收成面积小",
        "tags": [
          "cx_ye2mq2"
        ]
      },
      {
        "id": "b",
        "text": "你严格挑拣，只播干净的",
        "consequence": "费时费眼，苗尚可",
        "tags": [
          "cx_n3q6to"
        ]
      },
      {
        "id": "c",
        "text": "你把霉种单独试播边角观察",
        "consequence": "边角失败，主田安全",
        "tags": [
          "cx_cfg1qi"
        ]
      }
    ],
    "recap": "霉种一角",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "你在雾中与队伍走散。远处有两处火光：一处像本营，一处更亮更陌生。",
    "options": [
      {
        "id": "a",
        "text": "你朝像本营的火走",
        "consequence": "走对了，训斥少不了",
        "tags": [
          "cx_gv9hj9"
        ]
      },
      {
        "id": "b",
        "text": "你朝更亮处走求问",
        "consequence": "那是外族猎队，他们指了路也收了你一把干肉",
        "tags": [
          "cx_1n7wvsz"
        ]
      },
      {
        "id": "c",
        "text": "你原地生小火等雾散",
        "consequence": "雾散后自己认路，耗尽半日",
        "tags": [
          "cx_1ja8016"
        ]
      }
    ],
    "recap": "雾中两火",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "公议要通过一项对穷人更苛的水规。你一票可能改变结果。",
    "options": [
      {
        "id": "a",
        "text": "你投反对并公开说明理由",
        "consequence": "水规未过，富人记恨",
        "tags": [
          "cx_1nmikyf"
        ]
      },
      {
        "id": "b",
        "text": "你投赞成以求自己灌溉优先",
        "consequence": "你水顺了，夜里不安",
        "tags": [
          "cx_1b0qnv8"
        ]
      },
      {
        "id": "c",
        "text": "你弃权并提议另开专议听穷人",
        "consequence": "专议召开，最终折中",
        "tags": [
          "cx_e5izno"
        ]
      }
    ],
    "recap": "水规一票",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ]
    }
  },
  {
    "text": "船上厨灶起火。淡水有限，海风助燃。",
    "options": [
      {
        "id": "a",
        "text": "你用毯子闷灭，舍不得水",
        "consequence": "火灭了，毯子废了，毯边焦了一圈",
        "tags": [
          "cx_1qqq79e"
        ]
      },
      {
        "id": "b",
        "text": "你用少量淡水定点浇灭火源",
        "consequence": "火灭，饮水更紧",
        "tags": [
          "cx_1qz3ecq"
        ]
      },
      {
        "id": "c",
        "text": "你把着火箱扔进海里",
        "consequence": "火患解除，损失一箱给养",
        "tags": [
          "cx_1prqbtg"
        ]
      }
    ],
    "recap": "船灶起火",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "你的老师临终把未完成的星图托付你，并叮嘱不可示人。",
    "options": [
      {
        "id": "a",
        "text": "你遵守，独自续绘",
        "consequence": "星图成了，无人核对对错",
        "tags": [
          "cx_4hs8vs"
        ]
      },
      {
        "id": "b",
        "text": "你找可信同伴一起完成",
        "consequence": "更快更准，秘密不再绝对",
        "tags": [
          "cx_j0rric"
        ]
      },
      {
        "id": "c",
        "text": "你把星图交公以免私藏嫌疑",
        "consequence": "公藏了，你失去独占位置",
        "tags": [
          "cx_1kjbr3a"
        ]
      }
    ],
    "recap": "托付星图",
    "when": {
      "livelihoods": [
        "island",
        "fish",
        "forage"
      ],
      "zones": [
        "pacific",
        "oceania",
        "arctic",
        "se_asia"
      ]
    }
  },
  {
    "text": "邻家失火。风朝你家吹。你先救人还是先拆自家篱笆开隔离带。",
    "options": [
      {
        "id": "a",
        "text": "你先冲进邻家救人",
        "consequence": "人救出，你家屋角被燎黑",
        "tags": [
          "cx_p1d6f5"
        ]
      },
      {
        "id": "b",
        "text": "你先拆隔离带再回去帮",
        "consequence": "火势没窜过来，邻家损失更大",
        "tags": [
          "cx_1lotzmw"
        ]
      },
      {
        "id": "c",
        "text": "你喊人分工：一队救人一队开带",
        "consequence": "两边兼顾，你喊到失声",
        "tags": [
          "cx_1s5pgac"
        ]
      }
    ],
    "recap": "邻家失火",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd",
        "forage"
      ]
    }
  },
  {
    "text": "你得到一张可免一季劳役的条子，但来路可疑。",
    "options": [
      {
        "id": "a",
        "text": "你不用，按正常服役",
        "consequence": "累，但不怕被追责",
        "tags": [
          "cx_15e1wsj"
        ]
      },
      {
        "id": "b",
        "text": "你用，并准备好说辞",
        "consequence": "免了役，后背发凉",
        "tags": [
          "cx_ukdfka"
        ]
      },
      {
        "id": "c",
        "text": "你上交条子并说明来路",
        "consequence": "条子作废，你得了老实之名",
        "tags": [
          "cx_b1cmzj"
        ]
      }
    ],
    "recap": "可疑免役条",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "潮间带发现一箱封蜡完好的货。打开可能暴富，也可能触怒船主势力。",
    "options": [
      {
        "id": "a",
        "text": "你上交村公议",
        "consequence": "公议奖你一小份，大事化了",
        "tags": [
          "cx_1eio5z5"
        ]
      },
      {
        "id": "b",
        "text": "你秘密打开取一部分再封回",
        "consequence": "暴富一点，整夜做噩梦",
        "tags": [
          "cx_14h8mnd"
        ]
      },
      {
        "id": "c",
        "text": "你守着箱子派人找失主",
        "consequence": "失主重谢，你成了可靠的人",
        "tags": [
          "cx_acf23b"
        ]
      }
    ],
    "recap": "封蜡货箱",
    "when": {
      "livelihoods": [
        "island",
        "fish",
        "farm"
      ]
    }
  },
  {
    "text": "牧道上的死畜引来狼群。绕路要多一天，直穿可能遇狼。",
    "options": [
      {
        "id": "a",
        "text": "你绕路",
        "consequence": "多耗粮，无人受伤",
        "tags": [
          "cx_byv2ys"
        ]
      },
      {
        "id": "b",
        "text": "你结队持火把直穿",
        "consequence": "狼远远跟着，没扑",
        "tags": [
          "cx_6yh8kc"
        ]
      },
      {
        "id": "c",
        "text": "你白天休息夜里快速通过",
        "consequence": "夜凉难走，冲突最少",
        "tags": [
          "cx_64hfkc"
        ]
      }
    ],
    "recap": "死畜引狼",
    "when": {
      "livelihoods": [
        "herd",
        "forage"
      ],
      "zones": [
        "steppe",
        "europe",
        "east_asia",
        "near_east"
      ]
    }
  },
  {
    "text": "你的孩子与仇家孩子成了朋友。两边大人都反对。",
    "options": [
      {
        "id": "a",
        "text": "你允许来往，自己承担闲话",
        "consequence": "孩子们快乐，你被骂",
        "tags": [
          "cx_8tsyff"
        ]
      },
      {
        "id": "b",
        "text": "你禁止来往",
        "consequence": "孩子们偷见，裂痕传代",
        "tags": [
          "cx_1d0iasz"
        ]
      },
      {
        "id": "c",
        "text": "你约对方家长当面定界限",
        "consequence": "定了探视规矩，紧张降温",
        "tags": [
          "cx_cf1rio"
        ]
      }
    ],
    "recap": "仇家孩子",
    "when": {
      "livelihoods": [
        "farm",
        "herd",
        "forage",
        "garden",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "井绳断在深处。没有备用绳，全村饮水告急。",
    "options": [
      {
        "id": "a",
        "text": "你用衣物撕开接绳冒险下井",
        "consequence": "接到了，衣服没了",
        "tags": [
          "cx_19sngno"
        ]
      },
      {
        "id": "b",
        "text": "你组织人去远井挑水顶着",
        "consequence": "累垮几人，撑到新绳织好",
        "tags": [
          "cx_6c9g55"
        ]
      },
      {
        "id": "c",
        "text": "你拆帐篷绳应急并连夜织新绳",
        "consequence": "帐松一晚，井绳恢复",
        "tags": [
          "cx_1a1kgri"
        ]
      }
    ],
    "recap": "井绳断裂",
    "when": {
      "livelihoods": [
        "forage",
        "herd",
        "farm",
        "garden"
      ],
      "zones": [
        "africa",
        "near_east",
        "steppe",
        "east_asia"
      ]
    }
  },
  {
    "text": "你在战场边缘找到受伤的敌兵。他举手求水。",
    "options": [
      {
        "id": "a",
        "text": "你给水并离开",
        "consequence": "他活未知，你没杀人",
        "tags": [
          "cx_1ggr4az"
        ]
      },
      {
        "id": "b",
        "text": "你给水并带去收容点",
        "consequence": "多了一个俘虏要养",
        "tags": [
          "cx_2rnxr1"
        ]
      },
      {
        "id": "c",
        "text": "你不给，快速离开",
        "consequence": "你安全，良心沉",
        "tags": [
          "cx_1qq3ndx"
        ]
      }
    ],
    "recap": "敌兵求水",
    "when": {
      "livelihoods": [
        "farm",
        "herd",
        "forage"
      ]
    }
  },
  {
    "text": "制作药剂的关键草只生在禁猎崖壁。病人等不及。",
    "options": [
      {
        "id": "a",
        "text": "你偷采并接受可能的惩罚",
        "consequence": "病人好转，你被罚劳役",
        "tags": [
          "cx_12aozyy"
        ]
      },
      {
        "id": "b",
        "text": "你公开请求特许",
        "consequence": "特许下来已晚半日，病人仍得救",
        "tags": [
          "cx_1827tmo"
        ]
      },
      {
        "id": "c",
        "text": "你用次等草药顶替",
        "consequence": "病情缓，未根治",
        "tags": [
          "cx_rd1o7q"
        ]
      }
    ],
    "recap": "禁崖药草",
    "when": {
      "livelihoods": [
        "forage",
        "garden",
        "farm"
      ]
    }
  },
  {
    "text": "你的伴侣想迁去更富庶的地方，你的父母走不动。",
    "options": [
      {
        "id": "a",
        "text": "你留下照顾父母",
        "consequence": "伴侣抱怨，家稳住",
        "tags": [
          "cx_nbk3oo"
        ]
      },
      {
        "id": "b",
        "text": "你迁走并安排堂亲照顾",
        "consequence": "新地更富，孝道成了寄托",
        "tags": [
          "cx_1i95s5r"
        ]
      },
      {
        "id": "c",
        "text": "你先送父母到可同行的亲戚处再迁",
        "consequence": "折中耗时，最终都动了",
        "tags": [
          "cx_17a4vmk"
        ]
      }
    ],
    "recap": "迁与父母",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd",
        "forage",
        "fish",
        "island"
      ]
    }
  },
  {
    "text": "制作舟缝的树脂用尽。出航窗口只剩两天。",
    "options": [
      {
        "id": "a",
        "text": "你进林采脂，可能误期",
        "consequence": "脂够了，刚好赶上窗口",
        "tags": [
          "cx_6v8du7"
        ]
      },
      {
        "id": "b",
        "text": "你用次等胶凑合",
        "consequence": "出航了，中途渗水要不停舀",
        "tags": [
          "cx_1kmydd5"
        ]
      },
      {
        "id": "c",
        "text": "你联合两家拼一舟先走",
        "consequence": "人挤，货少，安全到港",
        "tags": [
          "cx_7y2zrx"
        ]
      }
    ],
    "recap": "树脂用尽",
    "when": {
      "livelihoods": [
        "island",
        "fish"
      ]
    }
  },
  {
    "text": "有人要买断你的水井使用权一年。价钱够迁居。",
    "options": [
      {
        "id": "a",
        "text": "你卖井迁居",
        "consequence": "钱在手，乡愁重",
        "tags": [
          "cx_1gbcuvw"
        ]
      },
      {
        "id": "b",
        "text": "你不卖，继续守井",
        "consequence": "穷一点，根还在",
        "tags": [
          "cx_1dvv213"
        ]
      },
      {
        "id": "c",
        "text": "你卖一半时段给对方共用",
        "consequence": "钱有一些，争执也有一些",
        "tags": [
          "cx_3ag7ox"
        ]
      }
    ],
    "recap": "买断水井",
    "when": {
      "livelihoods": [
        "farm",
        "garden",
        "herd"
      ],
      "zones": [
        "africa",
        "near_east",
        "east_asia",
        "europe"
      ]
    }
  },
  {
    "text": "学徒在关键工序偷懒被你抓到，产品已流出一半。",
    "options": [
      {
        "id": "a",
        "text": "你召回产品并公开惩戒",
        "consequence": "信誉回升，人手一时怕你",
        "tags": [
          "cx_1nhy5vc"
        ]
      },
      {
        "id": "b",
        "text": "你默默返工，私下警告",
        "consequence": "流出止住，规矩软",
        "tags": [
          "cx_upmjg7"
        ]
      },
      {
        "id": "c",
        "text": "你让学徒自行召回并道歉",
        "consequence": "他做到了，成长快",
        "tags": [
          "cx_6w3zxf"
        ]
      }
    ],
    "recap": "工序偷懒",
    "when": {
      "livelihoods": [
        "farm",
        "garden"
      ],
      "zones": [
        "east_asia",
        "europe",
        "near_east",
        "south_asia"
      ]
    }
  },
  {
    "text": "极光之夜有人主张停止狩猎“以免触怒天”。粮袋将空。",
    "options": [
      {
        "id": "a",
        "text": "你主张照常短猎",
        "consequence": "猎有所获，有人指责你不敬",
        "tags": [
          "cx_g5hb8d"
        ]
      },
      {
        "id": "b",
        "text": "你同意停猎一日改陷阱",
        "consequence": "收获少，议论停",
        "tags": [
          "cx_10qbaoh"
        ]
      },
      {
        "id": "c",
        "text": "你把决定交老人，自己准备两手",
        "consequence": "老人令短猎，你执行得稳",
        "tags": [
          "cx_1l308r8"
        ]
      }
    ],
    "recap": "极光停猎",
    "when": {
      "livelihoods": [
        "fish",
        "forage"
      ],
      "zones": [
        "arctic"
      ]
    }
  },
  {
    "text": "河岸坍塌吞了你一半菜畦。邻人安然，且曾拒绝借你护岸石。",
    "options": [
      {
        "id": "a",
        "text": "你先自救，不纠缠旧怨",
        "consequence": "畦抢救回一点，怨气咽下",
        "tags": [
          "cx_1lmage1"
        ]
      },
      {
        "id": "b",
        "text": "你要求邻人现在出力补偿",
        "consequence": "邻人出了力，关系尴尬",
        "tags": [
          "cx_1xfhft1"
        ]
      },
      {
        "id": "c",
        "text": "你联合下游一起修岸",
        "consequence": "工程大，岸稳了",
        "tags": [
          "cx_m4xyzq"
        ]
      }
    ],
    "recap": "河岸坍塌",
    "when": {
      "livelihoods": [
        "garden",
        "farm"
      ]
    }
  }
]};
