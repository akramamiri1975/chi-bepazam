/* The brain: safety filtering, weekly planner, fridge matching, nutrition report, taste learning. */
const Engine = (() => {
  const VEGAN_SWAP = ['dairy', 'egg', 'honey'];

  function blockedBy(id, p) {
    const g = ING[id] || {};
    const why = (g.a || []).filter(a => p.allergies.includes(a));
    if (p.diet === 'vegan' && VEGAN_SWAP.includes(g.c)) why.push('vegan');
    return why;
  }
  const dietOk = (id, p) => !(DIETS[p.diet] || []).includes((ING[id] || {}).c);

  function flags(r) {
    const f = r.f.slice();
    if (r.i.some(id => ING[id].c === 'shellfish')) f.push('shellfish');
    return f;
  }

  // null = not allowed; otherwise { subs: [{from, to, why}] }
  function check(r, p) {
    const subs = [];
    for (const id of r.i) {
      if (!dietOk(id, p)) return null;
      const why = blockedBy(id, p);
      if (!why.length) continue;
      if (typeof CORE === 'object' && (CORE[r.id] || []).includes(id)) return null;
      const alt = (ING[id].s || []).find(s => s === 'omit' || (dietOk(s, p) && !blockedBy(s, p).length));
      if (!alt) return null;
      subs.push({ from: id, to: alt, why: why[0] });
    }
    const fl = flags(r);
    for (const c of p.conditions) if ((CONDITIONS[c] || []).some(x => fl.includes(x))) return null;
    return { subs };
  }

  let cacheKey = '', cache = null;
  function allowed(p) {
    const key = JSON.stringify(p);
    if (key !== cacheKey) {
      cache = new Map();
      for (const r of RECIPES) { const c = check(r, p); if (c) cache.set(r.id, c); }
      cacheKey = key;
    }
    return cache;
  }

  const taste = (S, r) => (S.taste.r[r.id] || 0) + 0.6 * (S.taste.c[r.cu] || 0);

  /* plan preferences, shaped by the food culture of the country the person lives in */
  const hasRice = (r) => r.i.includes('rice');
  const CU_COUNT = {};
  RECIPES.forEach(r => CU_COUNT[r.cu] = (CU_COUNT[r.cu] || 0) + 1);
  const ENOUGH = 8;   // a cuisine needs this many dishes to fill a week

  const culture = (country) => CULTURES[COUNTRY_GROUP[country] || 'other'];

  function guessCountry(lang) {
    try {
      const reg = new Intl.Locale(navigator.language || '').maximize().region;
      if (reg && (COUNTRY_GROUP[reg] || COUNTRY_PICK.includes(reg)) && (!LANG_HOME[lang] || navigator.language.startsWith(lang))) return reg;
    } catch (e) { }
    return LANG_HOME[lang] || (lang === 'en' ? 'US' : 'other');
  }

  // home cuisines worth offering: the language's own first (an Iranian abroad), then the country lived in
  function homeOptions(country, lang) {
    return [...new Set([LANG_HOME[lang], country])].filter(c => c && CU_COUNT[c] >= ENOUGH);
  }

  function defaultPrefs(lang, country) {
    country = country || guessCountry(lang);
    const G = culture(country), homes = homeOptions(country, lang);
    return {
      country, cuisine: homes.length ? 'mostly' : 'world', home: homes[0] || null, picks: [],
      main: G.main, rice: G.rice, riceDinner: G.riceDinner, staples: G.staples.slice(),
      time: G.time || 0, lunch: G.lunch || 'cooked', spice: G.spice || 'mild', people: 2, goal: 'none', leftovers: null,
      kids: [], kidGoals: Object.keys(KID_GOALS), breakfast: true
    };
  }
  function prefs(S) {
    const P = Object.assign(defaultPrefs(S.lang || 'en', (S.prefs && S.prefs.country) || null), S.prefs || {});
    // "cook once, eat twice" is on by default for people who live alone
    if (P.leftovers == null) P.leftovers = P.people === 1;
    return P;
  }
  const MEALS = ['b', 'l', 'd'];
  const mealsOf = (P) => P.breakfast === false ? ['l', 'd'] : MEALS;
  const ids = (day) => MEALS.flatMap(m => day[m] || []);
  // breakfast-only dishes never go to lunch or dinner
  const fitsMeal = (r, m) => m === 'b' ? r.m.includes('b') : /[ld]/.test(r.m);

  // cheap and simple: no pricey proteins, few ingredients
  const PRICEY = ['salmon', 'shrimp', 'lamb', 'beef', 'saffron', 'paneer', 'avocado'];
  const cheap = (r) => !r.i.some(i => PRICEY.includes(i)) && r.i.length <= 7;

  const usesStaple = (r, st) => STAPLES[st].some(i => r.i.includes(i));
  const spicy = (r) => SPICY_IDS.includes(r.id) || r.i.some(i => SPICY_ING.includes(i));

  function cuisineW(P, r) {
    if (P.cuisine === 'home') return r.cu === P.home ? 1 : 0.01;
    // mostly: about two thirds from home, the rest shared fairly between the other countries
    if (P.cuisine === 'mostly') return (r.cu === P.home ? 2 * (Object.keys(CU_COUNT).length - 1) : 1) / CU_COUNT[r.cu];
    if (P.cuisine === 'pick' && P.picks.length) return P.picks.includes(r.cu) ? 1 : 0.01;
    return 1 / CU_COUNT[r.cu];   // international: every country gets a fair share
  }

  // slot = { meal: 'b'|'l'|'d', riceOk, weekend }
  function slotW(P, slot, r) {
    const ask = culture(P.country).ask;
    const kcal = r.n[0];
    let w = 1;
    // weekday mornings are short: quick breakfasts then, slower ones (adasi, kuku) at the weekend
    if (slot.meal === 'b') w *= slot.weekend ? (r.t >= 20 ? 1.6 : 0.8) : r.t <= 10 ? 2.5 : r.t <= 20 ? 1 : 0.35;
    if (P.main !== 'both' && slot.meal !== 'b') {
      if (slot.meal !== P.main) w *= kcal <= 480 ? 2.5 : kcal > 620 ? 0.25 : 0.8;   // light meal
      else w *= kcal >= 500 ? 1.8 : 0.8;                                            // main meal
    }
    if (hasRice(r)) w *= slot.riceOk ? 1.6 : 0.01;
    // favourite carbs
    const used = Object.keys(STAPLES).filter(st => usesStaple(r, st));
    if (used.length) w *= used.some(st => P.staples.includes(st)) ? 1.4 : 0.5;
    // weeknight cooking time (weekends are free)
    if (ask.includes('time') && P.time && !slot.weekend) w *= r.t <= P.time ? 1.3 : r.t > P.time * 1.6 ? 0.15 : 0.7;
    // quick packed-style lunches
    if (ask.includes('lunch') && P.lunch === 'quick' && slot.meal === 'l' && !slot.weekend) w *= (r.t <= 30 && kcal <= 550) ? 2 : r.t > 45 ? 0.2 : 0.7;
    if (spicy(r)) w *= P.spice === 'yes' ? 1.5 : ask.includes('spice') ? 0.35 : 1;
    if (P.goal === 'lose') w *= kcal <= 500 ? 1.6 : kcal > 650 ? 0.4 : 1;
    if (P.goal === 'muscle') w *= r.n[1] >= 30 ? 1.8 : 0.8;
    // alone or a student: quicker and cheaper on weekdays
    if (P.people === 1) { w *= cheap(r) ? 1.3 : 0.75; if (!slot.weekend) w *= r.t <= 35 ? 1.3 : r.t > 70 ? 0.4 : 1; }
    // children at home: lean towards what they need to grow, away from what to keep small
    if (P.kids.length) {
      const hits = r.g.filter(g => kidNut(P).includes(g)).length;
      w *= 1 + 0.25 * Math.min(3, hits);
      if (P.kidGoals.includes('weight')) w *= r.f.includes('fried') || r.f.includes('sweet') ? 0.5 : r.f.includes('highcarb') ? 0.75 : 1;
      if (P.kids.includes('toddler')) w *= r.f.includes('raw') ? 0.05 : spicy(r) ? 0.4 : 1;
    }
    return w;
  }
  const kidNut = (P) => [...new Set(P.kidGoals.flatMap(g => KID_GOALS[g] ? KID_GOALS[g].nut : []))];

  // which slots of the week may have rice, spread evenly, main meal first
  function riceSlots(P) {
    const G = culture(P.country);
    const n0 = G.ask.includes('rice') ? P.rice : (P.staples.includes('rice') ? G.rice : 1);
    const prim = [], sec = [];
    for (let d = 0; d < 7; d++) for (const m of ['l', 'd']) {
      if (m === 'd' && !P.riceDinner && P.main !== 'd') continue;
      (P.main === 'both' || m === P.main ? prim : sec).push(d + m);
    }
    const even = (arr, k) => Array.from({ length: k }, (_, j) => arr[Math.floor(j * arr.length / k)]);
    const n = Math.min(n0, prim.length + sec.length);
    return n <= prim.length ? even(prim, n) : [...prim, ...even(sec, n - prim.length)];
  }
  const riceOkFor = (S, key) => !S.plan || !S.plan.rice || S.plan.rice.includes(key);

  function isWeekend(P, start, k) {
    const [y, m, d] = start.split('-').map(Number);
    return culture(P.country).weekend.includes(new Date(y, m - 1, d + k).getDay());
  }
  const slotOf = (S, k, meal) => ({ meal, riceOk: meal !== 'b' && riceOkFor(S, k + meal), weekend: S.plan ? isWeekend(prefs(S), S.plan.start, k) : false });

  function pickWeighted(items, w) {
    const ws = items.map(w), total = ws.reduce((a, b) => a + b, 0);
    let x = Math.random() * total;
    for (let k = 0; k < items.length; k++) { x -= ws[k]; if (x <= 0) return items[k]; }
    return items[items.length - 1];
  }

  function ctx(S) {
    const used = new Map(), covered = {};
    if (S.plan) S.plan.days.forEach(d => MEALS.forEach(m => (d[m] || []).forEach(id => {
      if (!id) return;
      used.set(id, (used.get(id) || 0) + 1);
      RECIPE_BY[id].g.forEach(g => covered[g] = (covered[g] || 0) + 0.5);
    })));
    return { used, covered };
  }

  function pickOne(S, slot, exclude, c, last) {
    const ok = allowed(S.profile), P = prefs(S), meal = slot.meal, riceOk = slot.riceOk;
    // with a main/light meal set, size decides the slot instead of the lunch/dinner tag
    let cands = RECIPES.filter(r => ok.has(r.id) && fitsMeal(r, meal) && (meal === 'b' || P.main !== 'both' || r.m.includes(meal)) && !exclude.includes(r.id));
    if (!cands.length) cands = RECIPES.filter(r => ok.has(r.id) && fitsMeal(r, meal) && !exclude.includes(r.id));
    if (!cands.length) return null;
    if (!riceOk) { const noRice = cands.filter(r => !hasRice(r)); if (noRice.length) cands = noRice; }
    const r = pickWeighted(cands, r => {
      const t = Math.max(-6, Math.min(8, taste(S, r)));
      const fresh = 1 / (1 + 3 * (c.used.get(r.id) || 0));
      const newTags = r.g.filter(g => (c.covered[g] || 0) < NUTRIENTS[g].target).length;
      const wasLast = last && last.has(r.id) ? 0.6 : 1;
      const hated = (S.taste.r[r.id] || 0) <= -4 ? 0.05 : 1;
      return Math.exp(0.35 * t) * fresh * (1 + 0.12 * newTags) * wasLast * hated * cuisineW(P, r) * slotW(P, slot, r);
    });
    c.used.set(r.id, (c.used.get(r.id) || 0) + 1);
    r.g.forEach(g => c.covered[g] = (c.covered[g] || 0) + 0.5);
    return r.id;
  }

  // keep: { '0l': id } slots already cooked, which stay as they are
  function makePlan(S, start, keep = {}, useLast = true) {
    const last = new Set();
    if (useLast && S.plan) S.plan.days.forEach(d => ids(d).forEach(id => id && last.add(id)));
    const P = prefs(S), rice = riceSlots(P);
    const c = { used: new Map(), covered: {} };
    Object.values(keep).forEach(id => c.used.set(id, (c.used.get(id) || 0) + 1));
    const days = [];
    for (let k = 0; k < 7; k++) {
      const day = { b: [], l: [], d: [] };
      for (const m of mealsOf(P)) {
        if (keep[k + m]) day[m].push(keep[k + m]);
        const slot = { meal: m, riceOk: m !== 'b' && rice.includes(k + m), weekend: isWeekend(P, start, k) };
        while (day[m].length < 2) day[m].push(pickOne(S, slot, ids(day), c, last));
      }
      days.push(day);
    }
    return { start, days, done: Object.assign({}, keep), rice, people: P.people };
  }

  // new preferences: rebuild the current week, keeping what was already cooked
  function rebuild(S) {
    if (!S.plan) return;
    S.plan = makePlan(S, S.plan.start, S.plan.done, false);
  }

  // plans made before breakfast existed, or with breakfast just turned on: add the breakfast ideas
  function fillBreakfast(S) {
    if (!S.plan || prefs(S).breakfast === false) return false;
    let changed = false;
    const c = ctx(S);
    S.plan.days.forEach((day, k) => {
      day.b = day.b || [];
      while (day.b.length < 2) { day.b.push(pickOne(S, slotOf(S, k, 'b'), ids(day), c, null)); changed = true; }
    });
    return changed;
  }

  function swap(S, dayIdx, meal, opt) {
    const day = S.plan.days[dayIdx];
    const old = day[meal][opt];
    if (old) S.taste.r[old] = (S.taste.r[old] || 0) - 1;
    const c = ctx(S);
    day[meal][opt] = pickOne(S, slotOf(S, dayIdx, meal), ids(day), c, null) || old;
  }

  // after a profile change: replace options that are no longer safe (keeps what's ticked)
  function repair(S) {
    if (!S.plan) return;
    const ok = allowed(S.profile), c = ctx(S);
    S.plan.days.forEach((day, i) => MEALS.forEach(m => (day[m] || []).forEach((id, j) => {
      if (id && ok.has(id)) return;
      const key = i + m;
      day[m][j] = pickOne(S, slotOf(S, i, m), ids(day), c, null);
      if (S.plan.done[key] === id) delete S.plan.done[key];
    })));
  }

  function setCooked(S, key, id) {
    const prev = S.plan.done[key];
    if (prev) bump(S, prev, -2, -1);
    if (prev === id) { delete S.plan.done[key]; return; }
    S.plan.done[key] = id;
    const j = S.plan.days[+key.slice(0, -1)][key.slice(-1)].indexOf(id);
    if (j >= 0) { S.plan.pick = S.plan.pick || {}; S.plan.pick[key] = j; }
    bump(S, id, 2, 1);
  }

  function bump(S, id, dr, dc) {
    const r = RECIPE_BY[id]; if (!r) return;
    S.taste.r[id] = (S.taste.r[id] || 0) + dr;
    S.taste.c[r.cu] = (S.taste.c[r.cu] || 0) + dc;
  }

  function fridge(S, selected) {
    const sel = new Set(selected), ok = allowed(S.profile);
    return RECIPES.filter(r => ok.has(r.id)).map(r => {
      const subs = ok.get(r.id).subs;
      const shown = r.i.map(id => { const s = subs.find(x => x.from === id); return s ? s.to : id; }).filter(id => id !== 'omit');
      const have = shown.filter(id => sel.has(id));
      const missing = shown.filter(id => !have.includes(id));
      return { r, have, missing, total: shown.length, score: have.length / shown.length };
    }).filter(x => x.have.length)
      .sort((a, b) => b.score - a.score || b.have.length - a.have.length || taste(S, b.r) - taste(S, a.r));
  }

  function report(S) {
    const done = S.plan ? Object.values(S.plan.done).filter(id => RECIPE_BY[id]) : [];
    const count = {}; let kcal = 0, protein = 0;
    done.forEach(id => { const r = RECIPE_BY[id]; r.g.forEach(g => count[g] = (count[g] || 0) + 1); kcal += r.n[0]; protein += r.n[1]; });
    const rows = Object.keys(NUTRIENTS).map(k => {
      const have = count[k] || 0, target = NUTRIENTS[k].target;
      return { k, have, target, pct: Math.min(100, Math.round(100 * have / target)) };
    });
    const ok = allowed(S.profile);
    const low = rows.filter(x => x.have < x.target).sort((a, b) => a.pct - b.pct);
    const suggest = low.slice(0, 3).map(x => ({
      k: x.k,
      recipes: RECIPES.filter(r => ok.has(r.id) && r.g.includes(x.k)).sort((a, b) => taste(S, b) - taste(S, a)).slice(0, 2)
    })).filter(x => x.recipes.length);
    return {
      meals: done.length, kcal: done.length ? Math.round(kcal / done.length) : 0,
      protein: done.length ? Math.round(protein / done.length) : 0, rows, suggest
    };
  }

  /* ---------- amounts, the dish chosen for each meal, shopping, reminders ---------- */
  const SUB_G = { gf_pasta: 'g', gf_bread: 'g', corn_tortilla: 'g', coco_yogurt: 'd', oat_milk: 'd', vegan_cheese: 'd', coco_cream: 'd' };
  const groupOf = (id) => (ING[id] && ING[id].g) || SUB_G[id] || 'o';

  // per person, for one dish: the amount of an ingredient, or of what replaces it
  function amount(r, from, to) {
    const base = QTY[from] || [1, 'pc'], o = QTY_OVERRIDE[r.id];
    const n = o && o[from] != null ? o[from] : base[0];
    if (!to || to === from) return [n, base[1]];
    const q = QTY[to] || base;
    return [q[0] * n / base[0], q[1]];
  }
  // what this person actually buys for a dish, after safety swaps: [{ id, from, n, u }] per person
  function dishIngs(S, r) {
    const c = allowed(S.profile).get(r.id) || check(r, S.profile) || { subs: [] };
    return r.i.map(from => {
      const s = c.subs.find(x => x.from === from), id = s ? s.to : from;
      if (id === 'omit') return null;
      const [n, u] = amount(r, from, id);
      return { id, from, n, u };
    }).filter(Boolean);
  }

  // leftovers: the light meal (or the next day's lunch) is what was cooked the meal before
  const prevSlot = (k, m) => m === 'd' ? [k, 'l'] : k > 0 ? [k - 1, 'd'] : null;
  const leftDefault = (P, k, m) => P.leftovers && (P.main === 'l' ? m === 'd' : m === 'l' && k > 0);

  // 0 | 1 = which option is cooked, 'left' = leftovers, 'skip' = not cooking (eating out)
  function pickOf(S, k, m) {
    const key = k + m, list = S.plan.days[k][m] || [], p = S.plan.pick && S.plan.pick[key];
    if (p === 'left' || p === 'skip') return p;
    if (typeof p === 'number' && list[p]) return p;
    const done = S.plan.done[key];
    if (done) { const j = list.indexOf(done); if (j >= 0) return j; }
    return leftDefault(prefs(S), k, m) ? 'left' : 0;
  }
  // the cooking sessions of the week: [{ k, m, id, serv, double }]
  function cooks(S) {
    const P = prefs(S), at = {}, out = [];
    for (let k = 0; k < 7; k++) for (const m of mealsOf(P)) {
      const p = pickOf(S, k, m), id = typeof p === 'number' && (S.plan.days[k][m] || [])[p];
      if (id) { at[k + m] = { k, m, id, serv: P.people, double: false }; out.push(at[k + m]); }
    }
    for (let k = 0; k < 7; k++) for (const m of ['l', 'd']) {
      if (pickOf(S, k, m) !== 'left') continue;
      const pr = prevSlot(k, m), c = pr && at[pr[0] + pr[1]];
      if (c) { c.serv += P.people; c.double = true; }
    }
    return out;
  }
  // what is eaten at a meal: { id, left } or null
  function mealOf(S, k, m) {
    const p = pickOf(S, k, m);
    if (p === 'skip') return null;
    if (p === 'left') {
      const pr = prevSlot(k, m); if (!pr) return null;
      const q = pickOf(S, pr[0], pr[1]);
      const id = typeof q === 'number' && S.plan.days[pr[0]][pr[1]][q];
      return id ? { id, left: true } : null;
    }
    const id = (S.plan.days[k][m] || [])[p];
    return id ? { id, left: false } : null;
  }

  const PROTEIN = { red: ['beef', 'lamb', 'mince'], chicken: ['chicken'], fish: ['fish', 'salmon', 'shrimp'] };
  const G_ORDER = ['p', 'd', 'g', 'l', 'v', 'o'];

  // the week's shopping, added up, from day `from` on (what was already cooked is not counted)
  function shopping(S, from = 0) {
    const items = {}, list = cooks(S).filter(c => c.k >= from && !S.plan.done[c.k + c.m]);
    list.forEach(c => dishIngs(S, RECIPE_BY[c.id]).forEach(x => {
      const it = items[x.id] || (items[x.id] = { id: x.id, n: 0, u: x.u, g: groupOf(x.id), uses: [] });
      it.n += x.n * c.serv;
      if (!it.uses.includes(c.id)) it.uses.push(c.id);
    }));
    const all = Object.values(items).sort((a, b) => G_ORDER.indexOf(a.g) - G_ORDER.indexOf(b.g) || b.n - a.n);
    const protein = Object.entries(PROTEIN).map(([k, ids]) => [k, all.filter(x => ids.includes(x.id)).reduce((a, x) => a + x.n, 0)]).filter(x => x[1] > 0);
    return { items: all, protein, sessions: list.length };
  }

  // things to do today, in advance: [{ t, id, ing, n, when }]
  function reminders(S, ti) {
    const out = [];
    if (!S.plan || ti < 0 || ti > 6) return out;
    const list = cooks(S);
    list.filter(c => c.k === ti && !S.plan.done[c.k + c.m]).forEach(c => {
      const r = RECIPE_BY[c.id];
      if (c.double) out.push({ t: 'double', id: c.id, when: c.m === 'l' ? 'd' : 'l' });
      if (r.t >= 90) out.push({ t: 'long', id: c.id, n: r.t });
    });
    const seen = new Set();
    list.filter(c => c.k === ti + 1).forEach(c => dishIngs(S, RECIPE_BY[c.id]).forEach(x => {
      const t = DEFROST.includes(x.id) ? 'defrost' : SOAK.includes(x.id) ? 'soak' : '';
      if (t && !seen.has(t + x.id)) { seen.add(t + x.id); out.push({ t, id: c.id, ing: x.id }); }
    }));
    if (ti <= 1 && !Object.keys(S.plan.bought || {}).length) out.push({ t: 'shop' });
    return out;
  }

  /* ---------- children ---------- */
  const kidHits = (r, goal) => r.g.filter(g => KID_GOALS[goal].nut.includes(g)).length;
  const inPlan = (S, id) => S.plan && S.plan.days.some(d => ids(d).includes(id));

  // one dish to make sure to cook this week for each goal, from the plan if it has a good one
  function kidPicks(S) {
    const P = prefs(S), ok = allowed(S.profile), used = new Set(), out = [];
    for (const goal of P.kidGoals) {
      if (!KID_GOALS[goal]) continue;
      const cands = RECIPES.filter(r => ok.has(r.id) && !used.has(r.id) && kidHits(r, goal) >= 2 &&
        !(P.kids.includes('toddler') && r.f.includes('raw')) && !(goal === 'weight' && (r.f.includes('fried') || r.f.includes('sweet'))));
      if (!cands.length) continue;
      const score = (r) => kidHits(r, goal) * 2 + (inPlan(S, r.id) ? 3 : 0) + 0.3 * Math.max(-4, Math.min(4, taste(S, r))) + r.g.length * 0.1;
      const r = cands.sort((a, b) => score(b) - score(a))[0];
      used.add(r.id);
      let at = null;
      if (S.plan) S.plan.days.forEach((d, k) => MEALS.forEach(m => { if (!at && (d[m] || []).includes(r.id)) at = [k, m]; }));
      out.push({ goal, id: r.id, inPlan: !!at, at });
    }
    return out;
  }

  // put a dish in the week: as the second idea of the first free meal from today that suits it
  function addToPlan(S, id, from) {
    const r = RECIPE_BY[id]; if (!r || !S.plan) return false;
    for (let k = Math.max(0, from); k < 7; k++) for (const m of ['d', 'l', 'b']) {
      const day = S.plan.days[k];
      if (!day[m] || S.plan.done[k + m] || !r.m.includes(m) || ids(day).includes(id)) continue;
      if (hasRice(r) && !riceOkFor(S, k + m)) continue;
      day[m][1] = id;
      S.plan.pick = S.plan.pick || {};
      S.plan.pick[k + m] = 1;
      return k + m;
    }
    return false;
  }

  // how well this week's cooked meals covered each goal: 0–100
  function kidReport(S) {
    const P = prefs(S), done = S.plan ? Object.values(S.plan.done).filter(id => RECIPE_BY[id]) : [];
    const count = {};
    done.forEach(id => RECIPE_BY[id].g.forEach(g => count[g] = (count[g] || 0) + 1));
    return P.kidGoals.filter(g => KID_GOALS[g]).map(goal => {
      const nut = KID_GOALS[goal].nut;
      const pct = Math.round(100 * nut.reduce((a, n) => a + Math.min(1, (count[n] || 0) / NUTRIENTS[n].target), 0) / nut.length);
      return { goal, pct, low: nut.filter(n => (count[n] || 0) < NUTRIENTS[n].target) };
    });
  }

  function favourites(S) {
    const cu = Object.entries(S.taste.c).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const dishes = Object.entries(S.taste.r).filter(x => x[1] > 1 && RECIPE_BY[x[0]]).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => RECIPE_BY[x[0]]);
    return { cu, dishes };
  }

  const cuisines = () => [...new Set(RECIPES.map(r => r.cu))].sort((a, b) =>
    RECIPES.filter(r => r.cu === b).length - RECIPES.filter(r => r.cu === a).length);

  return { mealsOf, fillBreakfast, kidPicks, addToPlan, kidReport, kidHits, amount, dishIngs, pickOf, mealOf, cooks, shopping, reminders, groupOf, check, allowed, makePlan, rebuild, swap, repair, setCooked, bump, fridge, report, favourites, prefs, defaultPrefs, cuisines, culture, homeOptions, guessCountry, isWeekend };
})();
