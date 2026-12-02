# 文明转生模拟器

从约公元前 3000 年到 2026，一次次**完全随机**投胎，活过普通人的小日子。没有数值条、没有养成。

**玩：** 打开 [`axis/index.html`](./axis/index.html)（纯前端，双击即开）。

## 铁律（摘要）

- 转生随机；无平均寿命；年份只进不退
- 程序与内容分离：加内容只动 `timeline.data.js` / `content.fill*.js`，`engine.js` 不写死句子
- 无文字地区从轴起点就在场；中性地名；不贬低、不编造
- 世界层禁 `fiction`；个人层是绝对大头

详见 `docs/一局规格_v1.md`、`docs/内容规格_v1.md`。

## 自测

```bash
node axis/test_axis.js
node axis/check_sources.js
node axis/check_fallback.js
node axis/test_ui.js
```

重新生成每段最低底子（会覆盖 `content.fill.generated.js`）：

```bash
node axis/build_min_content.js
```

## 待先生定

- 真人抽取权重（默认暂约 21.5%，未拍板）
- 里程碑年龄档、多语言、成就清单（建议先不做）

## 现状（对标案例站）

| 指标 | 本仓库（生成后） | 案例站约数 |
|---|---|---|
| 总条目 | ~17920 | ~16647 |
| 正文字符 | ~32.9 万 | ~30.5 万 |
| 唯一日常句 | ~5600+ | （海量条目支撑低重复） |
| 单局内整句重复 | 自测约 <10% | 靠体量压低 |

引擎按童年／日常／家庭／节庆／疾患／老年多拍抽取，整局去重；短命世额外抢一句记得住的瞬间。

重生成厚内容：

```bash
node axis/build_rich_content.js
```

继续打磨手感只改种子／扩写器／生成物，不改引擎写死句。真人抽取权重仍【待先生定】。
