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
    return function () {
      a |= 0; a = a + 0x6d2b79f5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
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
    var tiers = RULES.gapTiers.map(function (t) {
      return { tier: t, weight: w[t.id] || 1 };
    });
    var chosen = pickWeighted(rng, tiers, function (x) { return x.weight; }).tier;
    var span = chosen.min + Math.floor(rng() * (chosen.max - chosen.min + 1));
    var remain = META.axisEnd - fromYear;
    if (remain <= 0) return 0;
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

  function rollLifespan(rng, birthYear) {
    var mort = mortalityForBirth(birthYear);
    var age = 0;
    var maxAge = 105;
    while (age < maxAge) {
      if (rng() < pDeathAtAge(mort, age)) break;
      age++;
      /* 轴尾：活到 axisEnd 那年为止 */
      if (birthYear + age >= META.axisEnd) break;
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

  function fillSlots(rng, text, region, year, livelihood) {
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
      if (!pool.length) return '…';
      return pick(rng, pool);
    });
  }

  function whenOk(when, ctx) {
    if (!when) return true;
    if (when.minAge != null && ctx.age < when.minAge) return false;
    if (when.maxAge != null && ctx.age > when.maxAge) return false;
    if (when.segments && when.segments.indexOf(ctx.segmentId) < 0) return false;
    if (when.regions && when.regions.indexOf(ctx.regionId) < 0) return false;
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
    var pool = contentPool(ctx.segmentId, kind).filter(function (item) {
      return idFree(item) && textFree(item) && stageOk(item) && whenOk(item.when, ctx);
    });
    if (!pool.length) {
      /* 正文已用尽时：仍避本世 id，且继续禁止 infant 串味 */
      pool = contentPool(ctx.segmentId, kind).filter(function (item) {
        if (usedIds[item.id]) return false;
        return stageOk(item) && whenOk(item.when, ctx);
      });
    }
    if (!pool.length) return null;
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
    var filled = fillFn(item.text, birthYear + (age || 0));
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

  function buildLife(rng, state, birthYear) {
    var segs = segmentForYear(birthYear);
    if (!segs) throw new Error('空白段: year=' + birthYear);

    var candidates = regionsForYear(birthYear);
    if (!candidates.length) throw new Error('无可用落点: year=' + birthYear);
    var region = pick(rng, candidates);
    var livelihood = primaryLivelihood(rng, region);
    var lifeRoll = rollLifespan(rng, birthYear);
    var ageAtDeath = lifeRoll.ageAtDeath;
    var deathYear = lifeRoll.deathYear;
    var writing = hasWriting(region, birthYear);
    var used = {};
    var lines = [];
    var sources = [];
    var recapBits = [];
    var tags = [];

    var ctxBase = {
      segmentId: segs.id,
      regionId: region.id,
      livelihoods: livelihood ? [livelihood] : region.livelihoods,
      hasWriting: writing,
      tags: tags,
      runUsed: state.usedContentIds,
      runUsedText: state.usedContentTexts
    };

    function fill(text, year) {
      return fillSlots(rng, text, region, year, livelihood);
    }
    function tmpl(key, year) {
      var list = TEMPLATES[key];
      if (!list || !list.length) return '';
      return fill(pick(rng, list), year);
    }
    function noteItem(item) {
      if (!item) return;
      if (item.recap) recapBits.push(item.recap);
      if (item.source) sources.push(item.source);
    }

    /* 出生 */
    lines.push({
      kind: 'birth',
      age: 0,
      text: tmpl('birth', birthYear)
    });

    var isInfantOnly = ageAtDeath <= (RULES.infantMaxAge || 3);

    if (isInfantOnly) {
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
      /* 短命世再抢一句记得住的瞬间（仍走 infant 闸门） */
      if (ageAtDeath <= 2) {
        var mem = pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, ageAtDeath, 'infant', fill);
        if (mem) noteItem(mem);
      }
      lines.push({
        kind: 'death',
        age: ageAtDeath,
        text: tmpl('infantDeath', deathYear)
      });
    } else {
      /* 童年 */
      if (ageAtDeath >= 6) {
        var childItem = pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.min(9, ageAtDeath - 1), 'child', fill);
        if (!childItem) {
          lines.push({
            kind: 'childhood',
            age: Math.min(7, ageAtDeath - 1),
            text: tmpl('childhood', birthYear + 7),
            fallback: true
          });
        } else noteItem(childItem);
      }

      /* 成年日常（可两拍）；短命世不硬套成年标签 */
      var dailyAge = Math.min(Math.max(ageAtDeath >= 12 ? 12 : 6, Math.floor(ageAtDeath * 0.4)), ageAtDeath - 1);
      var adultStage = ageAtDeath >= 12 ? 'adult' : null;
      var d1 = pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, dailyAge, adultStage, fill);
      if (d1) noteItem(d1);
      else {
        lines.push({
          kind: 'daily',
          age: dailyAge,
          text: tmpl('daily', birthYear + dailyAge),
          fallback: true
        });
      }
      if (ageAtDeath >= 25) {
        var d2 = pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.min(Math.floor(ageAtDeath * 0.55), ageAtDeath - 1), 'adult', fill);
        if (d2) noteItem(d2);
      }

      /* 家庭 / 节庆 / 疾患 / 老年：按寿命择要插入 */
      if (ageAtDeath >= 20 && rng() < 0.55) {
        noteItem(pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.min(28, ageAtDeath - 1), 'family', fill));
      }
      if (ageAtDeath >= 12 && rng() < 0.35) {
        noteItem(pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.min(Math.floor(ageAtDeath * 0.5), ageAtDeath - 1), 'festival', fill));
      }
      if (ageAtDeath >= 8 && rng() < 0.4) {
        noteItem(pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.min(Math.floor(ageAtDeath * 0.65), ageAtDeath - 1), 'illness', fill));
      }
      if (ageAtDeath >= 58) {
        noteItem(pushContentLine(lines, rng, 'daily', ctxBase, used, region, birthYear, Math.min(ageAtDeath - 1, Math.max(58, ageAtDeath - 3)), 'old', fill));
      }

      /* 暖意（可两拍） */
      var warmAge = Math.min(Math.floor(ageAtDeath * 0.6), ageAtDeath - 1);
      var warm = pickContent(rng, 'warm', Object.assign({}, ctxBase, { age: warmAge }), used);
      if (warm) {
        lines.push({ kind: 'warm', age: warmAge, text: fill(warm.text, birthYear + warmAge), id: warm.id });
        noteItem(warm);
      } else if (ageAtDeath >= 10) {
        lines.push({
          kind: 'warm',
          age: warmAge,
          text: tmpl('warm', birthYear + warmAge),
          fallback: true
        });
      }
      if (ageAtDeath >= 30 && rng() < 0.45) {
        var warm2 = pickContent(rng, 'warm', Object.assign({}, ctxBase, { age: Math.min(ageAtDeath - 1, warmAge + 5) }), used);
        if (warm2) {
          lines.push({ kind: 'warm', age: warmAge, text: fill(warm2.text, birthYear + warmAge), id: warm2.id });
          noteItem(warm2);
        }
      }

      /* 世界层 */
      var world = pickContent(rng, 'world', Object.assign({}, ctxBase, { age: warmAge }), used);
      if (world) {
        lines.push({
          kind: 'world',
          age: null,
          text: fill(world.text, birthYear),
          credibility: world.credibility,
          source: world.source,
          approx: world.approx,
          id: world.id
        });
        noteItem(world);
      }

      /* 真人层【待先生定权重】 */
      if (rng() < (RULES.personHitDefault || 0.215)) {
        var person = pickContent(rng, 'people', Object.assign({}, ctxBase, { age: warmAge }), used);
        if (person) {
          lines.push({
            kind: 'people',
            age: null,
            text: fill(person.text, birthYear),
            credibility: person.credibility,
            source: person.source,
            approx: person.approx,
            id: person.id
          });
          noteItem(person);
        }
      }

      /* 抉择 */
      if (ageAtDeath >= 14) {
        var chAge = Math.min(Math.floor(ageAtDeath * 0.7), ageAtDeath - 1);
        var choice = pickContent(rng, 'choices', Object.assign({}, ctxBase, { age: chAge }), used);
        if (choice && choice.options && choice.options.length >= 2) {
          var opt = pick(rng, choice.options);
          var consequence = fill(opt.consequence, birthYear + chAge);
          var optText = stripEndPunct(fill(opt.text, birthYear + chAge));
          lines.push({
            kind: 'choice',
            age: chAge,
            text: optText + '，' + stripEndPunct(consequence) + '。',
            id: choice.id,
            optionId: opt.id,
            tags: opt.tags || []
          });
          noteItem(choice);
          if (opt.tags) tags = tags.concat(opt.tags);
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
      }

      IMPRINTS.forEach(function (im) {
        if (state.imprints[im.id] !== true) return;
        if ((im.readIn || []).indexOf('daily') >= 0 || (im.readIn || []).indexOf('warm') >= 0) {
          lines.push({ kind: 'imprint', age: null, text: im.text, id: im.id });
          if (im.recap) recapBits.push(im.recap);
          state.imprints[im.id] = 'shown'; /* 跨世印记每局只亮一次，避免刷屏 */
        }
      });

      lines.push({
        kind: 'death',
        age: ageAtDeath,
        text: tmpl('death', deathYear)
      });
    }

    /* 兜底：任何残留花括号视为错误，替换为中性词 */
    lines.forEach(function (ln) {
      if (ln.text && ln.text.indexOf('{') >= 0) {
        ln.text = fill(ln.text, birthYear);
        ln.text = ln.text.replace(/\{[^}]+\}/g, '物件');
      }
    });

    return {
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
      hasWriting: writing,
      writingFrom: region.writingFrom,
      mortalityCredibility: lifeRoll.mortality.credibility,
      mortalityBasis: lifeRoll.mortality.basis,
      lines: lines,
      sources: sources,
      recapBits: recapBits,
      infantOnly: isInfantOnly
    };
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

  function nextLife(state) {
    if (state.ended) return null;
    if (state.yearCursor >= META.axisEnd) {
      state.ended = true;
      state.endReason = 'modern';
      return null;
    }
    /* 若已有一世，先推进间隔 */
    if (state.lives.length) {
      var last = state.lives[state.lives.length - 1];
      var gap = rollGap(state.rng, last.deathYear);
      var nextYear = last.deathYear + Math.max(1, gap);
      if (nextYear >= META.axisEnd) {
        state.ended = true;
        state.endReason = 'modern';
        return null;
      }
      state.yearCursor = nextYear;
    }

    var life = buildLife(state.rng, state, state.yearCursor);
    state.lives.push(life);
    state.yearCursor = life.deathYear;
    if (life.deathYear >= META.axisEnd) {
      state.ended = true;
      state.endReason = 'modern';
    }
    return life;
  }

  function endNow(state) {
    state.ended = true;
    state.endReason = 'manual';
    return recap(state);
  }

  function runToModern(state, maxSteps) {
    maxSteps = maxSteps || 500;
    var n = 0;
    while (!state.ended && n < maxSteps) {
      var life = nextLife(state);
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
    SEGMENTS: SEGMENTS,
    REGIONS: REGIONS,
    yearLabel: yearLabel,
    segmentForYear: segmentForYear,
    regionsForYear: regionsForYear,
    createState: createState,
    nextLife: nextLife,
    endNow: endNow,
    runToModern: runToModern,
    recap: recap,
    diagnose: diagnose,
    hasWriting: hasWriting,
    fillSlots: fillSlots,
    stripEndPunct: stripEndPunct
  };
});
