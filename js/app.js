/* Screens and interaction. */
{
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let S = Store.load();
  // people set up before "Where do you live?" existed answer the new questions once
  const migrate = (s) => { s.rate = s.rate || {}; s.badges = s.badges || []; if (s.onboarded && !(s.prefs && s.prefs.country)) s.prefsDone = false; return s; };
  migrate(S);
  const VIEWS = ['week', 'shop', 'fridge', 'report', 'me'];
  let view = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'week';
  const linkedDish = () => { const m = /^#r=([a-z_]+)$/.exec(location.hash); return m && RECIPE_BY[m[1]] ? m[1] : null; };
  let obStep = 0, fq = '', fShow = 5;
  let ai = { loading: false, res: null, err: '' };
  let prefsDirty = false;

  const L = () => S.lang || guessLang();
  const T = (k, v) => I18N.t(L(), k, v);
  const nm = (o) => I18N.name(L(), o);
  const N = (n) => I18N.num(L(), n);
  const save = () => Store.save(S);

  function guessLang() {
    const n = (navigator.language || 'en').slice(0, 2);
    return LANGS[n] ? n : 'en';
  }

  const ICON = {
    week: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    shop: '<svg viewBox="0 0 24 24"><path d="M2.5 4h2.8l2.3 11h10.6L20.8 7.5H6.4"/><circle cx="9.5" cy="19.5" r="1.6"/><circle cx="17" cy="19.5" r="1.6"/></svg>',
    fridge: '<svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M5 10h14M9 5v2M9 13v3"/></svg>',
    report: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    me: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    tick: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  /* ---------- dates ---------- */
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dateOf = (start, k) => { const [y, m, d] = start.split('-').map(Number); return new Date(y, m - 1, d + k); };
  function todayIdx() {
    if (!S.plan) return -1;
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.round((t - dateOf(S.plan.start, 0)) / 864e5);
  }
  const fmt = (d, o) => { try { return new Intl.DateTimeFormat(L(), o).format(d); } catch (e) { return d.toDateString(); } };

  function ensurePlan() {
    if (!S.plan) { S.plan = Engine.makePlan(S, iso(new Date())); save(); }
    else if (Engine.fillBreakfast(S)) save();
  }
  const mealName = (m) => T(m === 'b' ? 'breakfast' : m === 'l' ? 'lunch' : 'dinner');
  const myMeals = () => Engine.mealsOf(Engine.prefs(S));

  function applyLang() {
    document.documentElement.lang = L();
    document.documentElement.dir = LANGS[L()].dir;
    document.title = T('app');
    $('#brand').textContent = T('app');
    document.body.style.zoom = String(S.textSize || 1);
    const tb = $('#tsz'); if (tb) { tb.setAttribute('aria-label', T('text_size')); tb.title = T('text_size'); }
  }

  const SIZES = [1, 1.15, 1.3];
  function textSizeField() {
    return `<div class="tsize-row"><span>${esc(T('text_size'))}</span><div class="tsize">` +
      SIZES.map(z => `<button class="chip${(S.textSize || 1) === z ? ' on' : ''}" aria-pressed="${(S.textSize || 1) === z}" data-tsize="${z}">A</button>`).join('') + '</div></div>';
  }

  /* ---------- shared bits ---------- */
  function metaLine(r) {
    return `${esc(I18N.country(L(), r.cu))} · ${esc(T('min', { n: N(r.t) }))} · ${esc(T('kcal', { n: N(r.n[0]) }))}`;
  }

  function chip(label, on, attrs) {
    return `<button class="chip${on ? ' on' : ''}" aria-pressed="${on}" ${attrs}>${esc(label)}</button>`;
  }

  /* pictures */
  const TINTS = ['#fff3c4', '#ffe2d8', '#dcf5e5', '#e3f0ff', '#f1e6ff', '#ffe4f0', '#e9f6d2'];
  const DAY_COLORS = ['#22995a', '#3d9df2', '#ff7a45', '#9b6bf0', '#e0569b', '#e0a800', '#14a3a3'];
  const tintOf = (id) => TINTS[[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % TINTS.length];
  // a real photo when there is one, otherwise the dish's emoji on a coloured plate
  const PH = typeof PHOTOS === 'object' ? PHOTOS : {};
  const dishPic = (r) => PH[r.id]
    ? `<span class="dish photo" aria-hidden="true"><img src="img/s/${r.id}.jpg" alt="" loading="lazy" decoding="async"><span class="flag">${I18N.flag(r.cu)}</span></span>`
    : `<span class="dish" style="--tint:${tintOf(r.id)}" aria-hidden="true">${RECIPE_EMOJI[r.id] || '🍽️'}<span class="flag">${I18N.flag(r.cu)}</span></span>`;
  const ingLabel = (id) => (ING_EMOJI[id] ? ING_EMOJI[id] + ' ' : '') + nm(ING[id]);

  /* amounts: in the recipe as they are, on the shopping list rounded up to what a shop sells */
  function frac(v) {
    let i = Math.floor(v), f = v - i;
    if (f >= 0.75) { i++; f = 0; }
    const half = f >= 0.25;
    if (L() === 'fa' && half) return i ? N(i) + ' و نیم' : 'نیم';
    return (i ? N(i) : '') + (half ? '½' : '') || N(0);
  }
  function amt(n, u, shop) {
    n = Math.round(n * 1000) / 1000;
    const up = shop ? Math.ceil : Math.round;
    if (u === 'g' || u === 'ml') {
      const step = n < 100 ? (shop ? 10 : 5) : (shop ? 50 : 10), r = Math.max(step, up(n / step) * step);
      if (r >= 1000) return N(up(n / 100) / 10) + ' ' + T(u === 'g' ? 'u_kg' : 'u_l');
      return N(r) + ' ' + T('u_' + u);
    }
    if (u === 'clove') { const c = Math.max(1, Math.ceil(n)); return shop && c >= 10 ? T('u_head_n', { n: N(Math.ceil(c / 10)) }) : N(c) + ' ' + T('u_clove'); }
    if (u === 'pinch') return N(Math.max(1, Math.ceil(n))) + ' ' + T('u_pinch');
    const unit = T('u_pc');
    return (shop ? N(Math.max(1, Math.ceil(n))) : frac(n)) + (unit ? ' ' + unit : '');
  }
  const abroadTip = (id) => Engine.prefs(S).country !== 'IR' && ABROAD[id] ? (ABROAD[id][L()] || ABROAD[id].en) : '';

  // things to do today so tomorrow is easy
  const REM_ICON = { double: '🍲', long: '⏰', defrost: '🧊', soak: '💧', shop: '🛒' };
  function remindCard(ti) {
    const rem = Engine.reminders(S, ti);
    if (!rem.length) return '';
    const dn = (id) => nm(RECIPE_BY[id].name);
    return `<section class="remind"><h2>${esc(T('rem_title'))}</h2><ul>` + rem.map(x => {
      const text = x.t === 'shop' ? T('r_shop')
        : T('r_' + x.t, { x: dn(x.id), n: N(x.n || 0), i: x.ing ? nm(ING[x.ing]) : '', when: x.when ? T('when_' + x.when) : '' });
      return `<li><i aria-hidden="true">${REM_ICON[x.t]}</i><span>${esc(text)}</span>${x.t === 'shop' ? `<button class="btn" data-nav="shop">${esc(T('r_shop_btn'))}</button>` : ''}</li>`;
    }).join('') + '</ul></section>';
  }

  /* ---------- children ---------- */
  function kidsCard() {
    const P = Engine.prefs(S);
    if (!P.kids.length) {
      if (S.kidsAsked) return '';
      return `<div class="banner kidask"><p>${esc(T('kids_ask'))}</p><div class="rate"><button class="btn" data-act="kidsyes">${esc(T('kids_yes'))}</button>
        <button class="btn ghost" data-act="kidsno">${esc(T('kids_no'))}</button></div></div>`;
    }
    const picks = Engine.kidPicks(S);
    let h = `<section class="kids"><h2>${esc(T('kids_title'))}</h2><p class="hint">${esc(T('kids_sub'))}</p><div class="klist">`;
    picks.forEach(p => {
      const r = RECIPE_BY[p.id], g = KID_GOALS[p.goal];
      h += `<div class="krow"><span class="kgoal">${g.e} ${esc(nm(g))}</span>
        <button class="opt-main" data-open="${r.id}">${dishPic(r)}<span class="opt-text"><span class="opt-name">${esc(nm(r.name))}</span><span class="opt-meta">${metaLine(r)}</span></span></button>
        ${p.inPlan ? `<span class="kin">${esc(T('kid_in_plan'))}: ${esc(fmt(dateOf(S.plan.start, p.at[0]), { weekday: 'long' }))} · ${esc(mealName(p.at[1]))}</span>` : `<button class="btn kadd" data-kadd="${r.id}">${esc(T('kid_add'))}</button>`}</div>`;
    });
    return h + `</div><button class="btn ghost wide" data-act="kidsguide">${esc(T('kids_guide'))}</button></section>`;
  }

  function kidsField() {
    const P = Engine.prefs(S);
    let h = `<div id="kids"><h3>${esc(T('kids_q'))}</h3><p class="hint">${esc(T('kids_hint'))}</p><div class="chips">` +
      Object.entries(KID_AGES).map(([k, a]) => chip(a.e + ' ' + nm(a), P.kids.includes(k), `data-kid="${k}"`)).join('') + '</div>';
    if (P.kids.length) h += `<h3>${esc(T('kid_goals_q'))}</h3><div class="chips">` +
      Object.entries(KID_GOALS).map(([k, g]) => chip(g.e + ' ' + nm(g), P.kidGoals.includes(k), `data-kgoal="${k}"`)).join('') + '</div>';
    return h + '</div>';
  }

  const blockedFor = (id) => {
    const p = S.profile, g = ING[id] || {};
    return (g.a || []).some(a => p.allergies.includes(a)) || (DIETS[p.diet] || []).includes(g.c) || (p.diet === 'vegan' && ['dairy', 'egg', 'honey'].includes(g.c));
  };

  function openKidsGuide() {
    const P = Engine.prefs(S), ok = Engine.allowed(S.profile);
    const ages = P.kids.length ? P.kids : Object.keys(KID_AGES);
    const goals = P.kidGoals.length ? P.kidGoals : Object.keys(KID_GOALS);
    const tip = (o) => L() === 'fa' ? o.tfa : o.ten;
    let h = `<div class="rtop"><h2>${esc(T('guide_title'))}</h2><button class="icon-btn" data-act="close" aria-label="${esc(T('close'))}">${ICON.close}</button></div>`;
    h += ages.map(k => `<div class="kage"><b class="emo">${KID_AGES[k].e} ${esc(nm(KID_AGES[k]))}</b><p>${esc(tip(KID_AGES[k]))}</p></div>`).join('');
    goals.forEach(k => {
      const g = KID_GOALS[k];
      const dishes = RECIPES.filter(r => ok.has(r.id) && Engine.kidHits(r, k) >= 2 && !(k === 'weight' && (r.f.includes('fried') || r.f.includes('sweet'))))
        .sort((a, b) => Engine.kidHits(b, k) - Engine.kidHits(a, k)).slice(0, 4);
      h += `<div class="kg"><h3 class="emo">${g.e} ${esc(nm(g))}</h3><p>${esc(tip(g))}</p>
        <p class="kl">${esc(T('cook_more'))}</p><div class="ichips">` + g.foods.filter(id => !blockedFor(id)).map(id => `<span class="ich">${esc(ingLabel(id))}</span>`).join('') + '</div>';
      if (dishes.length) h += `<p class="kl">${esc(T('good_dishes'))}</p><div class="chips">` + dishes.map(r => `<button class="chip" data-open="${r.id}">${RECIPE_EMOJI[r.id] || ''} ${esc(nm(r.name))}</button>`).join('') + '</div>';
      h += '</div>';
    });
    const lim = [...KID_LIMIT.all, ...(ages.includes('toddler') ? KID_LIMIT.toddler : []), ...(ages.includes('teen') ? KID_LIMIT.teen : [])];
    h += `<div class="klimit"><h3>${esc(T('limit_title'))}</h3><ul>` + lim.map(x => `<li><i class="emo" aria-hidden="true">${x.e}</i><span>${esc(nm(x))}</span></li>`).join('') + '</ul></div>';
    h += `<p class="fine">${esc(T('kid_doc'))}</p>`;
    showSheet(h);
  }

  function helpCard() {
    if (S.helpSeen) return '';
    return `<section class="help"><h2>${esc(T('help_title'))}</h2><ol>
      <li><b class="emo">👆</b><span>${esc(T('help_1'))}</span></li>
      <li><b>${ICON.tick}</b><span>${esc(T('help_2'))}</span></li>
      <li><b>${ICON.swap}</b><span>${esc(T('help_3'))}</span></li>
      <li><b class="emo">📊</b><span>${esc(T('help_4'))}</span></li></ol>
      <button class="btn" data-act="helpok">${esc(T('help_ok'))}</button></section>`;
  }

  /* ---------- week ---------- */
  function renderWeek() {
    ensurePlan();
    const P = S.plan, ti = todayIdx();
    const doneN = Object.keys(P.done).length;
    const total = 7 * myMeals().length;
    const end = dateOf(P.start, 6);
    let h = `<section class="hero">
      <div class="hero-top"><div><h1>${esc(T('week_title'))}</h1>
      <p class="sub">${esc(fmt(dateOf(P.start, 0), { day: 'numeric', month: 'long' }))} – ${esc(fmt(end, { day: 'numeric', month: 'long' }))} · ${esc(T('for_people', { n: N(Engine.prefs(S).people) }))}</p></div>
      <button class="btn ghost" data-act="newweek">${esc(T('new_week'))}</button></div>
      <p class="hint">${esc(T('week_sub'))}</p>
      <div class="prog"><div class="bar"><i style="width:${Math.round(100 * doneN / total)}%"></i></div>
      <span>${esc(T('cooked_progress', { n: N(doneN), t: N(total) }))}</span></div></section>`;
    h += helpCard();
    h += remindCard(ti);
    h += occasionCard();
    h += challengeCard();
    h += kidsCard();
    if (ti >= 7) h += `<div class="banner"><p>${esc(T('week_over'))}</p><button class="btn" data-nav="report">${esc(T('see_report'))}</button></div>`;
    if (!P.days.some(d => d.l[0] || d.d[0])) h += `<div class="banner warn"><p>${esc(T('no_match'))}</p></div>`;
    h += '<div class="days">';
    const doubled = new Set(Engine.cooks(S).filter(c => c.double).map(c => c.k + c.m));
    P.days.forEach((day, k) => {
      const d = dateOf(P.start, k);
      h += `<article class="day${k === ti ? ' is-today' : ''}${k < ti ? ' past' : ''}" id="day-${k}" style="--dc:${DAY_COLORS[d.getDay()]}">
        <header><h2>${esc(fmt(d, { weekday: 'long' }))}</h2><span class="date">${esc(fmt(d, { day: 'numeric', month: 'short' }))}</span>
        ${k === ti ? `<span class="badge">${esc(T('today'))}</span>` : ''}
        ${Engine.isWeekend(Engine.prefs(S), P.start, k) ? `<span class="light">${esc(T('weekend'))}</span>` : ''}</header><div class="body">`;
      for (const m of myMeals()) {
        const key = k + m, done = P.done[key];
        const pr = Engine.prefs(S), isLight = m !== 'b' && pr.main !== 'both' && pr.main !== m;
        const pk = Engine.pickOf(S, k, m), eat = Engine.mealOf(S, k, m);
        h += `<div class="meal${m === 'b' ? ' bfast' : ''}"><h3>${m === 'b' ? '☀️ ' : ''}${esc(mealName(m))}${isLight ? ` <span class="light">${esc(T('light'))}</span>` : ''}</h3>`;
        if (pk === 'left' && eat && !done) h += `<button class="leftn" data-open="${eat.id}">${esc(T('left_note', { x: nm(RECIPE_BY[eat.id].name) }))}</button>`;
        if (pk === 'skip' && !done) h += `<p class="leftn skip">${esc(T('pick_skip'))}</p>`;
        h += '<div class="opts">';
        (day[m] || []).forEach((id, j) => {
          const r = RECIPE_BY[id];
          if (!r) return;
          const isDone = done === id, muted = (done && !isDone) || (!done && typeof pk !== 'number');
          const dbl = !done && pk === j && doubled.has(key);
          h += `<div class="opt${isDone ? ' done' : ''}${muted ? ' muted' : ''}">
            <button class="opt-main" data-open="${r.id}">${dishPic(r)}
            <span class="opt-text"><span class="opt-name">${esc(nm(r.name))}</span><span class="opt-meta">${metaLine(r)}</span>${dbl ? `<span class="dtag">${esc(T('double_tag'))}</span>` : ''}</span></button>
            <div class="opt-acts">
              ${isDone ? '' : `<button class="swapb" data-swap="${k}|${m}|${j}">${ICON.swap}<span>${esc(T('swap_short'))}</span></button>`}
              <button class="tick" data-tick="${key}|${r.id}" aria-pressed="${isDone}">${ICON.tick}<span>${esc(T(isDone ? 'marked' : 'mark'))}</span></button>
              ${isDone ? photoBtn(r.id, 'photob') : m === 'b' ? '' : orderLink(r, 'orderb')}
            </div></div>`;
        });
        h += '</div></div>';
      }
      h += '</div></article>';
    });
    return h + '</div>';
  }

  /* ---------- ordering in, and what's missing for a dish ---------- */
  const orderCfg = () => ORDER[Engine.prefs(S).country] || ORDER.other;
  const plainName = (r, lang) => (r.name[lang] || r.name.en).split(' (')[0];
  function orderLink(r, cls) {
    const f = orderCfg().food; if (!f) return '';
    const url = f.url.replace('{q}', encodeURIComponent(plainName(r, f.lang)));
    return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">🛵 <span>${esc(T(cls === 'orderb' ? 'order_short' : 'order_long', { s: nm(f) }))}</span></a>`;
  }
  // the ingredients of a dish as this person buys them, after swaps
  const dishItems = (r) => Engine.dishIngs(S, r);
  const missingOf = (r) => dishItems(r).filter(x => !S.fridge.includes(x.id));
  function missingText(r) {
    const people = Engine.prefs(S).people;
    return [T('missing_for', { x: nm(r.name) }), ...missingOf(r).map(x => '• ' + nm(ING[x.id]) + ': ' + amt(x.n * people, x.u, true))].join('\n');
  }

  /* ---------- recipe sheet ---------- */
  function openRecipe(id, keep) {
    const r = RECIPE_BY[id]; if (!r) return;
    const chk = Engine.check(r, S.profile) || { subs: [] };
    const subOf = (i) => chk.subs.find(s => s.from === i);
    const rate = S.rate[id] || 0;
    const why = (w) => T('a_' + w);
    const people = Engine.prefs(S).people;
    // allergens actually left in the dish after swaps
    const eff = r.i.map(i => { const s = subOf(i); return s ? s.to : i; }).filter(i => i !== 'omit');
    const present = new Set(eff.flatMap(i => ING[i].a || []));
    const mine = S.profile.allergies.length > 0;
    // only for people who told us their allergies: confirms at a glance the dish is safe for them
    const free = mine ? S.profile.allergies.filter(a => !present.has(a)) : [];

    const ph = PH[r.id];
    let h = ph ? `<div class="rhead hasphoto"><figure class="rphoto"><img src="img/l/${r.id}.jpg" alt="${esc(nm(r.name))}">
      <button class="icon-btn" data-act="close" aria-label="${esc(T('close'))}">${ICON.close}</button>
      <figcaption>📷 ${ph.src ? `<a href="${esc(ph.src)}" target="_blank" rel="noopener">${esc(ph.by || 'Wikimedia Commons')}</a>` : esc(ph.by || '')} · ${esc(ph.lic)}</figcaption></figure>`
      : `<div class="rhead" style="--tint:${tintOf(r.id)}">
      <div class="rtop">${dishPic(r)}
      <button class="icon-btn" data-act="close" aria-label="${esc(T('close'))}">${ICON.close}</button></div>`;
    h += `<h2>${esc(nm(r.name))}</h2>
      <div class="pills"><span class="emo">${I18N.flag(r.cu)} ${esc(I18N.country(L(), r.cu))}</span><span>${esc(T('min', { n: N(r.t) }))}</span>
      <span>${esc(T('kcal', { n: N(r.n[0]) }))} · ${esc(T('per_person'))}</span><span>${esc(T('for_people', { n: N(people) }))}</span></div></div>`;
    h += `<div class="lazy"><span>${esc(T('lazy_q'))}</span>${orderLink(r, 'btn orderbig')}</div>`;
    if (free.length) {
      h += `<div class="free"><b>${esc(T('safe_for_you'))}</b>` +
        free.map(a => `<span class="okp">${ICON.tick}${esc(T('free_from', { x: T('a_' + a) }))}</span>`).join('') + '</div>';
    }
    const kp = Engine.prefs(S);
    if (kp.kids.length) {
      const fits = kp.kidGoals.filter(g => KID_GOALS[g] && Engine.kidHits(r, g) >= 2);
      if (fits.length) h += `<div class="kidfor emo"><b>${esc(T('kid_good_for'))}</b> ${fits.map(g => KID_GOALS[g].e + ' ' + esc(nm(KID_GOALS[g]))).join(' · ')}</div>`;
    }
    const DV = [0, 50, 275, 78, 28];
    h += '<div class="tiles">' + [['t_protein', 1, '#e8503a'], ['t_carbs', 2, '#d99a00'], ['t_fat', 3, '#3d9df2'], ['t_fiber', 4, '#22995a']].map(([k, i, c]) => {
      const pct = Math.round(100 * r.n[i] / DV[i]);
      return `<div class="tile" style="--c:${c}"><span class="tl">${esc(T(k))}</span><b>${N(r.n[i])}<small>g</small></b>
        <div class="tbar"><i style="width:${Math.min(100, pct)}%"></i></div><span class="tp">${N(pct)}${esc(T('of_daily'))}</span></div>`;
    }).join('') + '</div>';
    if (chk.subs.length) {
      h += `<div class="subs"><h3>${esc(T('subs_title'))}</h3>` + chk.subs.map(s =>
        `<div class="subrow"><span class="from emo">${esc(ingLabel(s.from))}</span><span class="arrow" aria-hidden="true">${L() === 'fa' ? '←' : '→'}</span>
        <span class="to emo">${esc(ingLabel(s.to))}</span><small>${esc(T('because', { why: why(s.why) }))}</small></div>`).join('') + '</div>';
    }
    h += `<h3 class="st">${esc(T('benefits'))}</h3><div class="bens">` + r.g.map(g =>
      `<div class="ben" style="--c:${NUTRIENTS[g].c}"><i aria-hidden="true">${NUT_EMOJI[g]}</i><b>${esc(nm(NUTRIENTS[g]))}</b><span>${esc(L() === 'fa' ? NUTRIENTS[g].bfa : NUTRIENTS[g].ben)}</span></div>`).join('') + '</div>';
    h += `<h3 class="st" id="ings">${esc(T('ingredients'))} <small>${esc(T('amounts_for', { n: N(people) }))}</small></h3><p class="hint">${esc(T('have_hint'))}</p><div class="ilist">` + r.i.map(i => {
      const s = subOf(i), to = s ? s.to : i;
      const pic = (x) => `<span class="emo" aria-hidden="true">${ING_EMOJI[x] || '•'}</span>`;
      const [n, u] = Engine.amount(r, i, to);
      if (to === 'omit') return `<div class="irow swap">${pic(i)}<span><s>${esc(nm(ING[i]))}</s></span></div>`;
      const have = S.fridge.includes(to);
      const q = `<b class="iq">${esc(amt(n * people, u, false))}</b>`;
      const label = s ? `<span><s>${esc(nm(ING[i]))}</s> ${esc(nm(ING[to]))}</span>` : `<span>${esc(nm(ING[i]))}</span>`;
      return `<button class="irow${s ? ' swap' : ''}${have ? ' have' : ''}" data-have="${to}|${r.id}" aria-pressed="${have}"><span class="hbox" aria-hidden="true">${have ? ICON.tick : ''}</span>${pic(to)}${label}${q}</button>`;
    }).join('') + `</div><p class="staple">${esc(T('plus_staples'))}</p>`;
    const miss = missingOf(r);
    if (miss.length) {
      const g = orderCfg().grocery;
      h += `<div class="missing"><h3>${esc(T('missing_title', { n: N(miss.length) }))}</h3><p>${miss.map(x => esc(ingLabel(x.id))).join(L() === 'fa' ? '، ' : ', ')}</p>
        <div class="mbtns"><button class="btn" data-addmiss="${r.id}">🛒 ${esc(T('miss_to_list'))}</button>
        <button class="btn ghost" data-sharemiss="${r.id}">📤 ${esc(T('miss_share'))}</button>
        ${g ? `<a class="btn ghost" href="${esc(g.url)}" target="_blank" rel="noopener" data-copymiss="${r.id}">🛵 ${esc(T('miss_online', { s: nm(g) }))}</a>` : ''}</div>
        ${g ? `<p class="fine">${esc(T('miss_online_note', { s: nm(g) }))}</p>` : ''}</div>`;
    } else h += `<div class="missing ok"><h3>${esc(T('all_have_title'))}</h3></div>`;
    const tips = eff.filter(i => abroadTip(i));
    if (tips.length) h += `<div class="abroad"><h3>${esc(T('abroad_title'))}</h3>` + tips.map(i => `<p><b>${esc(ingLabel(i))}:</b> ${esc(abroadTip(i))}</p>`).join('') + '</div>';
    h += `<h3 class="st">${esc(T('steps'))}</h3><ol class="nsteps">` + (r.steps[L()] || r.steps.en).map(s => `<li>${esc(s)}</li>`).join('') + '</ol>' + (r.tip ? `<div class="rtip">💡 ${esc(r.tip[L()] || r.tip.en)}</div>` : '');
    h += `<div class="sharebox"><h3>${esc(T('share_title'))}</h3><div class="mbtns"><button class="btn ghost" data-cooking="${r.id}">📣 ${esc(T('share_cooking_btn'))}</button>${photoBtn(r.id, 'btn')}</div></div>`;
    h += `<div class="rate"><button class="btn${rate > 0 ? '' : ' ghost'} emo" data-rate="${r.id}|1" aria-pressed="${rate > 0}">😋 ${esc(T('like'))}</button>
      <button class="btn${rate < 0 ? ' warn' : ' ghost'} emo" data-rate="${r.id}|-1" aria-pressed="${rate < 0}">🙅 ${esc(T('dislike'))}</button></div>
      <p class="fine">${esc(T('approx'))} ${esc(T('disclaimer'))}</p>`;
    showSheet(h, keep);
  }

  function showSheet(html, keep) {
    const el = $('#sheet');
    const top = keep && el.querySelector('.sheet-card') ? el.querySelector('.sheet-card').scrollTop : 0;
    el.innerHTML = `<div class="sheet-card" role="dialog" aria-modal="true">${html}</div>`;
    el.hidden = false;
    document.body.classList.add('locked');
    if (keep) { el.querySelector('.sheet-card').scrollTop = top; return; }
    const f = el.querySelector('button'); if (f) f.focus({ preventScroll: true });
  }
  function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; document.body.classList.remove('locked'); }

  function confirmBox(text, yes) {
    showSheet(`<p class="confirm">${esc(text)}</p><div class="rate"><button class="btn" data-act="yes">${esc(T('yes'))}</button>
      <button class="btn ghost" data-act="close">${esc(T('cancel'))}</button></div>`);
    confirmYes = yes;
  }
  let confirmYes = null;

  /* ---------- fridge ---------- */
  function renderFridge() {
    let h = `<section class="hero"><h1>${esc(T('fridge_title'))}</h1><p class="hint">${esc(T('fridge_sub'))}</p>
      <div class="search"><input id="fq" type="search" placeholder="${esc(T('search'))}" value="${esc(fq)}" autocomplete="off">
      <button class="btn ghost" data-act="fclear">${esc(T('clear'))}</button></div>
      <p class="sub" id="fcount">${esc(T('selected', { n: N(S.fridge.length) }))}</p></section>
      <div id="fchips"></div><div id="fres"></div>`;
    return h;
  }

  function fillFridge() {
    const q = fq.trim().toLowerCase();
    const groups = { p: [], d: [], g: [], l: [], v: [], o: [] };
    Object.entries(ING).forEach(([id, g]) => {
      if (g.h) return;
      if (q && !(g.fa.includes(q) || g.en.toLowerCase().includes(q) || nm(g).toLowerCase().includes(q))) return;
      groups[g.g].push(id);
    });
    $('#fchips').innerHTML = Object.entries(groups).filter(x => x[1].length).map(([k, ids]) =>
      `<div class="cgroup"><h3>${esc(T('g_' + k))}</h3><div class="chips">` +
      ids.map(id => chip(ingLabel(id), S.fridge.includes(id), `data-ing="${id}"`)).join('') + '</div></div>').join('');
    $('#fcount').textContent = T('selected', { n: N(S.fridge.length) });

    let h = '';
    if (!S.fridge.length) h = `<p class="empty">${esc(T('fridge_empty'))}</p>`;
    else {
      const res = Engine.fridge(S, S.fridge);
      if (!res.length) h = `<p class="empty">${esc(T('no_results'))}</p>`;
      else {
        h = '<div class="results">' + res.slice(0, fShow).map(x => `
          <div class="res"><button class="opt-main" data-open="${x.r.id}">${dishPic(x.r)}
          <span class="opt-text"><span class="opt-name">${esc(nm(x.r.name))}</span><span class="opt-meta">${metaLine(x.r)}</span>
          <span class="match"><span class="mbar"><i style="width:${Math.round(x.score * 100)}%"></i></span>${esc(T('have', { h: N(x.have.length), t: N(x.total) }))}</span>
          <span class="miss">${x.missing.length ? esc(T('missing')) + ' ' + x.missing.map(i => esc(ingLabel(i))).join(L() === 'fa' ? '، ' : ', ') : esc(T('all_have'))}</span>
          </span></button></div>`).join('') + '</div>';
        if (res.length > fShow) h += `<button class="btn ghost wide" data-act="fmore">${esc(T('show_more'))}</button>`;
      }
    }
    if (AI.available() && S.fridge.length) {
      h += `<section class="ai"><h2>${esc(T('ai_title'))}</h2><p class="hint">${esc(T('ai_sub'))}</p>
        <button class="btn" data-act="ai" ${ai.loading ? 'disabled' : ''}>${esc(T(ai.loading ? 'ai_loading' : 'ai_btn'))}</button>
        <div id="aires" aria-live="polite"></div></section>`;
    }
    $('#fres').innerHTML = h;
    if ($('#aires')) fillAI();
  }

  function fillAI() {
    const box = $('#aires'); if (!box) return;
    box.innerHTML = '';
    if (ai.err) { const p = document.createElement('p'); p.className = 'empty'; p.textContent = ai.err; box.append(p); return; }
    if (!ai.res) return;
    ai.res.dishes.forEach(d => {
      const det = document.createElement('details'); det.className = 'aid';
      const sum = document.createElement('summary');
      const code = /^[A-Z]{2}$/.test(String(d.country || '').toUpperCase()) ? String(d.country).toUpperCase() : '';
      sum.textContent = (code ? I18N.flag(code) + '  ' : '') + d.name + (code ? ' · ' + I18N.country(L(), code) : '') + (d.minutes ? ' · ' + T('min', { n: N(Number(d.minutes) || 0) }) : '');
      det.append(sum);
      const add = (tag, text, cls) => { if (!text) return; const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; det.append(e); };
      add('p', d.benefit, 'aben');
      if (Array.isArray(d.missing) && d.missing.length) add('p', T('missing') + ' ' + d.missing.map(String).join(', '), 'miss');
      if (Array.isArray(d.steps)) { const ol = document.createElement('ol'); ol.className = 'steps'; d.steps.forEach(s => { const li = document.createElement('li'); li.textContent = String(s); ol.append(li); }); det.append(ol); }
      box.append(det);
    });
    const note = document.createElement('p'); note.className = 'fine';
    note.textContent = (ai.res.removed ? T('ai_filtered', { n: N(ai.res.removed) }) + ' ' : '') + T('ai_note');
    box.append(note);
  }

  async function runAI() {
    ai = { loading: true, res: null, err: '' }; fillFridge();
    try { ai.res = await AI.fridgeIdeas(S, S.fridge, LANGS[L()].ai); }
    catch (e) { ai.err = T('ai_err'); }
    ai.loading = false;
    if (view === 'fridge') fillFridge();
  }

  /* ---------- shopping ---------- */
  function pickerHtml(from) {
    let h = '<div class="picker">';
    for (let k = from; k < 7; k++) {
      const d = dateOf(S.plan.start, k);
      h += `<div class="pday" style="--dc:${DAY_COLORS[d.getDay()]}"><h3>${esc(fmt(d, { weekday: 'long' }))}</h3>`;
      for (const m of myMeals()) {
        const pk = Engine.pickOf(S, k, m), done = S.plan.done[k + m];
        h += `<div class="prow"><span class="pm">${esc(mealName(m))}</span><div class="chips">`;
        (S.plan.days[k][m] || []).forEach((id, j) => { const r = RECIPE_BY[id]; if (r) h += chip((RECIPE_EMOJI[id] || '🍽️') + ' ' + nm(r.name), pk === j, `data-slot="${k}|${m}|${j}"`); });
        if (!done) {
          if (m !== 'b' && (k > 0 || m === 'd')) h += chip(T('pick_left'), pk === 'left', `data-slot="${k}|${m}|left"`);
          h += chip(T('pick_skip'), pk === 'skip', `data-slot="${k}|${m}|skip"`);
        }
        h += '</div></div>';
      }
      h += '</div>';
    }
    return h + '</div>';
  }

  const PROT_ICON = { red: '🥩', chicken: '🍗', fish: '🐟' };
  function shopFrom() { return Math.max(0, todayIdx()); }

  function renderShop() {
    ensurePlan();
    const P = S.plan, from = shopFrom(), people = Engine.prefs(S).people;
    P.bought = P.bought || {};
    let h = `<section class="hero"><h1>${esc(T('shop_title'))}</h1><p class="hint">${esc(T('shop_sub'))}</p></section>`;
    const X = Object.entries(S.extra || {});
    if (X.length) {
      h += `<section class="extra"><h2>${esc(T('extra_title'))}</h2><div class="slist">` + X.map(([id, x]) =>
        `<button class="sitem${x.got ? ' got' : ''}" data-xbuy="${id}" aria-pressed="${!!x.got}"><span class="sic" aria-hidden="true">${x.got ? ICON.tick : (ING_EMOJI[id] || '🛒')}</span>
        <span class="stx"><b>${esc(nm(ING[id]))}</b><small>${esc(T('shop_for', { x: x.uses.map(u => RECIPE_BY[u] ? nm(RECIPE_BY[u].name) : '').join(L() === 'fa' ? '، ' : ', ') }))}</small></span>
        <b class="samt">${esc(amt(x.n, x.u, true))}</b></button>`).join('') +
        `</div><button class="btn ghost wide" data-act="xclear">${esc(T('extra_clear'))}</button></section>`;
    }
    if (from >= 7) return h + `<div class="banner"><p>${esc(T('week_over'))}</p><button class="btn" data-act="newweek">${esc(T('new_week'))}</button></div>`;
    if (!P.confirmed) return h + `<h2 class="sec">${esc(T('shop_choose'))}</h2>${pickerHtml(from)}
      <button class="btn wide big" data-act="shopok">${esc(T('shop_confirm'))}</button>`;
    const L0 = Engine.shopping(S, from);
    const got = L0.items.filter(x => P.bought[x.id]).length;
    h += `<section class="shopsum"><h2>${esc(T('shop_week'))}</h2>`;
    if (L0.protein.length) h += '<div class="pbig">' + L0.protein.map(([k, n]) =>
      `<div class="pb"><i aria-hidden="true">${PROT_ICON[k]}</i><b>${esc(amt(n, 'g', true))}</b><span>${esc(T('p_' + k))}</span></div>`).join('') + '</div>';
    h += `<p class="sub">${esc(T('shop_sessions', { n: N(L0.sessions), p: T('for_people', { n: N(people) }) }))}</p>`;
    if (from > 0) h += `<p class="sub">${esc(T('shop_from_today'))}</p>`;
    h += '</section>';
    if (!L0.items.length) h += `<p class="empty">${esc(T('shop_empty'))}</p>`;
    else {
      h += `<div class="prog shopprog"><div class="bar"><i style="width:${Math.round(100 * got / L0.items.length)}%"></i></div><span>${esc(T('shop_progress', { n: N(got), t: N(L0.items.length) }))}</span></div>
        <p class="hint">${esc(T('shop_tap'))}</p>`;
      let g0 = '';
      L0.items.forEach(x => {
        if (x.g !== g0) { if (g0) h += '</div>'; g0 = x.g; h += `<h3 class="sgh">${esc(T('g_' + x.g))}</h3><div class="slist">`; }
        const b = !!P.bought[x.id], tip = abroadTip(x.id);
        const uses = x.uses.slice(0, 3).map(id => nm(RECIPE_BY[id].name)).join(L() === 'fa' ? '، ' : ', ') + (x.uses.length > 3 ? '…' : '');
        h += `<button class="sitem${b ? ' got' : ''}" data-buy="${x.id}" aria-pressed="${b}"><span class="sic" aria-hidden="true">${b ? ICON.tick : (ING_EMOJI[x.id] || '🛒')}</span>
          <span class="stx"><b>${esc(nm(ING[x.id]))}</b><small>${esc(T('shop_for', { x: uses }))}</small>${tip ? `<small class="abr">🌍 ${esc(tip)}</small>` : ''}</span>
          <b class="samt">${esc(amt(x.n, x.u, true))}</b></button>`;
      });
      h += `</div><p class="staple">${esc(T('plus_staples'))}</p>
        <button class="btn wide big" data-act="share">${esc(T('shop_share'))}</button>`;
    }
    h += `<details class="pickbox"><summary>${esc(T('shop_edit'))}</summary>${pickerHtml(from)}</details>`;
    return h;
  }

  function shopText() {
    const L0 = Engine.shopping(S, shopFrom()), out = [T('shop_text_title')];
    let g0 = '';
    L0.items.filter(x => !(S.plan.bought || {})[x.id]).forEach(x => {
      if (x.g !== g0) { g0 = x.g; out.push('', '— ' + T('g_' + x.g)); }
      out.push('• ' + nm(ING[x.id]) + ': ' + amt(x.n, x.u, true));
    });
    const X = Object.entries(S.extra || {}).filter(([, x]) => !x.got);
    if (X.length) { out.push('', '— ' + T('extra_title')); X.forEach(([id, x]) => out.push('• ' + nm(ING[id]) + ': ' + amt(x.n, x.u, true))); }
    return out.join('\n');
  }
  async function copyText(text) { try { await navigator.clipboard.writeText(text); toast(T('shop_copied')); } catch (e) { } }
  async function shareText(text, title) {
    try { if (navigator.share) { await navigator.share({ title, text }); return; } }
    catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast(T('shop_copied')); }
    catch (e) { showSheet(`<textarea class="copybox" readonly>${esc(text)}</textarea><div class="rate"><button class="btn" data-act="close">${esc(T('close'))}</button></div>`); }
  }
  async function shareList() {
    const text = shopText();
    try { if (navigator.share) { await navigator.share({ title: T('shop_text_title'), text }); return; } }
    catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast(T('shop_copied')); }
    catch (e) { showSheet(`<textarea class="copybox" readonly>${esc(text)}</textarea><div class="rate"><button class="btn" data-act="close">${esc(T('close'))}</button></div>`); }
  }
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
    document.body.append(t); setTimeout(() => t.remove(), 2200);
  }

  /* ---------- sharing (no server: through WhatsApp, Telegram, Instagram…) ---------- */
  const appLink = () => location.origin + location.pathname.replace(/index\.html$/, '');
  const dishLink = (id) => appLink() + '#r=' + id;
  const photoBtn = (id, cls) => `<label class="${cls} photol">📸 <span>${esc(T(cls === 'photob' ? 'photo_short' : 'photo_long'))}</span><input type="file" accept="image/*" data-photo="${id}" hidden></label>`;
  let card = null;   // { blob, url, name }

  // a portrait card: the photo, the dish name and the app, ready for a chat or a story
  async function makeCard(file, r) {
    if (!r) return;
    toast(T('card_making'));
    try {
      const url = URL.createObjectURL(file);
      const im = new Image(); im.src = url; await im.decode();
      try { await document.fonts.load('800 60px Vazirmatn'); } catch (e) { }
      const W = 1080, H = 1350, PH = 1000, c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('2d');
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
      const s = Math.max(W / im.naturalWidth, PH / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
      g.drawImage(im, (W - w) / 2, (PH - h) / 2, w, h);
      URL.revokeObjectURL(url);
      g.fillStyle = '#22995a'; g.fillRect(0, PH, W, 10);
      const rtl = LANGS[L()].dir === 'rtl';
      g.direction = rtl ? 'rtl' : 'ltr'; g.textAlign = 'center'; g.fillStyle = '#1d2b22';
      g.font = '800 64px Vazirmatn, sans-serif'; g.fillText(fit(g, (RECIPE_EMOJI[r.id] || '🍽️') + ' ' + nm(r.name), W - 80), W / 2, PH + 120);
      g.font = '500 40px Vazirmatn, sans-serif'; g.fillStyle = '#4b5d51'; g.fillText(T('card_line'), W / 2, PH + 195);
      g.font = '700 34px Vazirmatn, sans-serif'; g.fillStyle = '#17784a'; g.fillText('🍳 ' + T('app'), W / 2, PH + 285);
      const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.88));
      if (card) URL.revokeObjectURL(card.url);
      card = { blob, url: URL.createObjectURL(blob), name: nm(r.name), id: r.id };
      showSheet(`<div class="cardprev"><h2>${esc(T('card_title'))}</h2><img src="${card.url}" alt="">
        <div class="mbtns"><button class="btn" data-sendcard="1">📤 ${esc(T('card_send'))}</button>
        <a class="btn ghost" href="${card.url}" download="${esc(r.id)}.jpg">⬇️ ${esc(T('card_save'))}</a>
        <button class="btn ghost" data-act="close">${esc(T('close'))}</button></div>
        <p class="fine">${esc(T('card_note'))}</p></div>`);
    } catch (e) { toast(T('card_err')); }
  }
  function fit(g, text, max) { while (g.measureText(text).width > max && text.length > 4) text = text.slice(0, -2) + '…'; return text; }
  async function sendCard() {
    if (!card) return;
    const file = new File([card.blob], card.id + '.jpg', { type: 'image/jpeg' });
    const text = T('card_text', { x: card.name }) + '\n' + dishLink(card.id);
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    toast(T('card_saveinstead'));
  }

  /* ---------- occasions (Yalda, Nowruz…) ---------- */
  function occasionNow() {
    const P = Engine.prefs(S), d = new Date(), md = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    return (typeof OCCASIONS === 'object' ? OCCASIONS : []).find(o =>
      (o.cc.includes(P.country) || o.cc.includes(P.home)) && (o.from <= o.to ? md >= o.from && md <= o.to : md >= o.from || md <= o.to));
  }
  function occasionCard() {
    const o = occasionNow(); if (!o) return '';
    const tx = o[L()] || o.en, ok = Engine.allowed(S.profile);
    const dishes = o.dishes.filter(id => ok.has(id)).slice(0, 3);
    const nuts = tx.nuts && !S.profile.allergies.includes('nuts') ? ' ' + tx.nuts : '';
    return `<section class="occ"><h2>${o.e} ${esc(tx.title)}</h2><p>${esc(tx.text + nuts)}</p>` +
      (dishes.length ? `<p class="hint">${esc(T('occ_try'))}</p><div class="occd">` + dishes.map(id => { const r = RECIPE_BY[id];
        return `<div class="occi"><button class="opt-main" data-open="${id}">${dishPic(r)}<span class="opt-text"><span class="opt-name">${esc(nm(r.name))}</span></span></button>
          <button class="btn ghost kadd" data-kadd="${id}">${esc(T('occ_add'))}</button></div>`; }).join('') + '</div>' : '') + '</section>';
  }

  /* ---------- weekly challenge ---------- */
  // this week's challenge: rotates by week, skipping ones the plan has no dishes for; progress = cooked dishes with the nutrient
  function challengeNow() {
    if (!S.plan || typeof CHALLENGES !== 'object') return null;
    const wk = Math.floor(new Date(S.plan.start + 'T00:00:00').getTime() / 6048e5);
    const all = S.plan.days.flatMap(d => [...(d.b || []), ...d.l, ...d.d]).filter(id => RECIPE_BY[id]);
    for (let j = 0; j < CHALLENGES.length; j++) {
      const ch = CHALLENGES[(wk + j) % CHALLENGES.length];
      const inPlan = [...new Set(all.filter(id => RECIPE_BY[id].g.includes(ch.k)))];
      if (inPlan.length < ch.n) continue;
      const have = Object.values(S.plan.done).filter(id => RECIPE_BY[id] && RECIPE_BY[id].g.includes(ch.k)).length;
      return { k: ch.k, n: ch.n, have: Math.min(have, ch.n), done: have >= ch.n, ideas: inPlan.slice(0, 3), week: S.plan.start };
    }
    return null;
  }
  function awardBadge(c) { if (!S.badges.some(b => b.w === c.week)) S.badges.push({ w: c.week, k: c.k }); }
  function challengeCard() {
    const c = challengeNow(); if (!c) return '';
    const nu = NUTRIENTS[c.k];
    return `<section class="chal${c.done ? ' won' : ''}"><h2>🏆 ${esc(T('ch_title'))}</h2>
      <p class="chq">${NUT_EMOJI[c.k] || ''} ${esc(T('ch_goal', { n: N(c.n), x: nm(nu) }))}</p><p class="hint">${esc(nm({ fa: nu.bfa, en: nu.ben }))}</p>
      <div class="prog"><div class="bar"><i style="width:${Math.round(100 * c.have / c.n)}%"></i></div><span>${esc(c.done ? T('ch_done') : T('ch_prog', { a: N(c.have), b: N(c.n) }))}</span></div>
      ${c.done ? '' : `<p class="hint">${esc(T('ch_ideas'))} ${c.ideas.map(id => `<button class="chlink" data-open="${id}">${esc(nm(RECIPE_BY[id].name))}</button>`).join(L() === 'fa' ? '، ' : ', ')}</p>`}
      <div class="chfoot">${S.badges.length ? `<span class="badges">🏅 ${esc(T('ch_badges', { n: N(S.badges.length) }))}</span>` : '<span></span>'}
      <button class="btn ghost" data-chshare="1">📣 ${esc(T(c.done ? 'ch_tell_won' : 'ch_tell'))}</button></div></section>`;
  }

  /* ---------- report ---------- */
  function renderReport() {
    ensurePlan();
    const R = Engine.report(S), F = Engine.favourites(S);
    let h = `<section class="hero"><h1>${esc(T('report_title'))}</h1><p class="hint">${esc(T('report_sub'))}</p>
      <div class="stats"><div><b>${N(R.meals)}</b><span>${esc(T('r_meals'))}</span></div>
      <div><b>${R.meals ? N(R.kcal) : '–'}</b><span>${esc(T('r_kcal'))}</span></div>
      <div><b>${R.meals ? N(R.protein) + 'g' : '–'}</b><span>${esc(T('r_protein'))}</span></div></div></section>`;
    if (!R.meals) h += `<p class="empty">${esc(T('r_none'))}</p>`;
    else {
      h += '<div class="nrows">' + R.rows.map(x => {
        const st = x.have >= x.target ? 'ok' : x.have ? 'mid' : 'low';
        const nu = NUTRIENTS[x.k];
        return `<div class="nrow ${st}" style="--c:${nu.c}"><div class="nhead"><b><span class="emo" aria-hidden="true">${NUT_EMOJI[x.k]}</span>${esc(nm(nu))}</b>
          <span class="tag">${esc(T(st === 'ok' ? 'enough' : st === 'mid' ? 'partly' : 'low'))}</span></div>
          <div class="nbar"><i style="width:${Math.max(4, x.pct)}%"></i></div>
          <p>${esc(L() === 'fa' ? nu.bfa : nu.ben)}</p></div>`;
      }).join('') + '</div>';
      if (R.suggest.length) {
        h += `<h2 class="sec">${esc(T('eat_more'))}</h2><div class="results">` + R.suggest.map(s =>
          s.recipes.map(r => `<div class="res"><button class="opt-main" data-open="${r.id}">${dishPic(r)}
          <span class="opt-text"><span class="opt-name">${esc(nm(r.name))}</span><span class="opt-meta">+ ${NUT_EMOJI[s.k]} ${esc(nm(NUTRIENTS[s.k]))} · ${metaLine(r)}</span></span></button></div>`).join('')
        ).join('') + '</div>';
      }
    }
    const KP = Engine.prefs(S);
    if (KP.kids.length && R.meals) {
      h += `<h2 class="sec">${esc(T('kids_report'))}</h2><div class="nrows">` + Engine.kidReport(S).map(x => {
        const g = KID_GOALS[x.goal];
        return `<div class="nrow ${x.pct >= 80 ? 'ok' : x.pct >= 40 ? 'mid' : 'low'}" style="--c:#e0569b"><div class="nhead"><b><span class="emo" aria-hidden="true">${g.e}</span>${esc(nm(g))}</b></div>
          <div class="nbar"><i style="width:${Math.max(4, x.pct)}%"></i></div>
          <p>${esc(x.low.length ? T('kid_low', { x: x.low.map(n => nm(NUTRIENTS[n])).join(L() === 'fa' ? '، ' : ', ') }) : T('kid_ok'))}</p></div>`;
      }).join('') + `</div><button class="btn ghost wide" data-act="kidsguide">${esc(T('kids_guide'))}</button>`;
    }
    h += `<section class="taste"><h2 class="sec">${esc(T('taste_title'))}</h2><p class="hint">${esc(T('taste_sub'))}</p>`;
    if (!F.cu.length && !F.dishes.length) h += `<p class="empty">${esc(T('taste_empty'))}</p>`;
    else {
      const max = F.cu.length ? F.cu[0][1] : 1;
      if (F.cu.length) h += `<h3>${esc(T('fav_cuisines'))}</h3>` + F.cu.map(([c, v]) =>
        `<div class="trow"><span>${I18N.flag(c)} ${esc(I18N.country(L(), c))}</span><div class="nbar"><i style="width:${Math.round(100 * v / max)}%"></i></div></div>`).join('');
      if (F.dishes.length) h += `<h3>${esc(T('fav_dishes'))}</h3><div class="chips">` + F.dishes.map(r => `<button class="chip" data-open="${r.id}">${RECIPE_EMOJI[r.id] || ''} ${esc(nm(r.name))}</button>`).join('') + '</div>';
    }
    return h + '</section>';
  }

  /* ---------- profile ---------- */
  function profileFields() {
    const p = S.profile;
    return `<h3>${esc(T('allergies'))}</h3><p class="hint">${esc(T('allergy_hint'))}</p><div class="chips">` +
      ALLERGENS.map(a => chip(T('a_' + a), p.allergies.includes(a), `data-allergy="${a}"`)).join('') + '</div>' +
      `<h3>${esc(T('conditions'))}</h3><p class="hint">${esc(T('cond_hint'))}</p><div class="chips">` +
      Object.keys(CONDITIONS).map(c => chip(T('c_' + c), p.conditions.includes(c), `data-cond="${c}"`)).join('') + '</div>' +
      `<h3>${esc(T('diet'))}</h3><div class="chips">` +
      Object.keys(DIETS).map(d => chip(T('d_' + d), p.diet === d, `data-diet="${d}"`)).join('') + '</div>';
  }
  function langButtons() {
    return '<div class="chips">' + Object.entries(LANGS).map(([k, v]) => chip(v.label, L() === k, `data-lang="${k}"`)).join('') + '</div>';
  }

  function renderMe() {
    return `<section class="hero"><h1>${esc(T('profile_title'))}</h1></section>
      <div class="panel">${textSizeField()}<h3>${esc(T('language'))}</h3>${langButtons()}
      <h3>${esc(T('country'))}</h3>${countryField()}${profileFields()}${goalField()}
      <div class="prefbox"><h2>${esc(T('plan_prefs'))}</h2><h3>${esc(T('ob_cuisine'))}</h3>${cuisineField()}${mealsField()}
      <button class="btn${prefsDirty ? '' : ' ghost'} wide" data-act="rebuild">${esc(T('rebuild'))}</button></div>
      <p class="fine">${esc(T(Store.cloud.on ? 'sync_on' : 'sync_off'))}</p>
      <p class="fine"><a class="plink" href="privacy.html">🔒 ${esc(T('privacy'))}</a></p>
      <p class="disc">${esc(T('disclaimer'))}</p>
      <button class="btn ghost warn" data-act="reset">${esc(T('reset'))}</button></div>`;
  }

  /* ---------- plan preferences (asked according to the food culture of where you live) ---------- */
  function ensurePrefs() {
    if (!S.prefs || !S.prefs.country) {
      const keep = S.prefs ? { people: S.prefs.people, goal: S.prefs.goal } : {};
      S.prefs = Object.assign(Engine.defaultPrefs(L()), JSON.parse(JSON.stringify(keep)));
    }
  }
  function setCountry(c) {
    const old = Engine.prefs(S);
    S.prefs = Object.assign(Engine.defaultPrefs(L(), c), { people: old.people, goal: old.goal });
  }
  const countryName = (c) => c === 'other' ? T('other_country') : I18N.country(L(), c);

  function countryField() {
    const P = Engine.prefs(S);
    const list = COUNTRY_PICK.includes(P.country) || P.country === 'other' ? COUNTRY_PICK : [P.country, ...COUNTRY_PICK];
    return '<div class="chips">' + list.map(c => chip(I18N.flag(c) + ' ' + countryName(c), P.country === c, `data-country="${c}"`)).join('') +
      chip(T('other_country'), P.country === 'other', 'data-country="other"') + '</div>';
  }

  function cuisineField() {
    const P = Engine.prefs(S);
    const homes = Engine.homeOptions(P.country, L());
    const opts = [];
    homes.forEach((h, k) => { if (k === 0) opts.push(['home', h]); opts.push(['mostly', h]); });
    opts.push(['world', ''], ['pick', '']);
    let h = '<div class="chips col">' + opts.map(([o, c]) =>
      chip(T('cu_' + o, { c: c ? I18N.country(L(), c) : '' }), P.cuisine === o && (!c || P.home === c), `data-cu="${o}|${c}"`)).join('') + '</div>';
    if (P.cuisine === 'pick') {
      h += `<p class="hint">${esc(T('pick_hint'))}</p><div class="chips">` + Engine.cuisines().map(c =>
        chip(I18N.flag(c) + ' ' + I18N.country(L(), c), P.picks.includes(c), `data-pick="${c}"`)).join('') + '</div>';
    }
    return h;
  }

  // only the questions that make sense in this person's food culture
  function mealsField(withNote) {
    const P = Engine.prefs(S), ask = Engine.culture(P.country).ask;
    const group = (q, opts, val, key) => `<h3>${esc(T(q))}</h3><div class="chips">` +
      opts.map(o => chip(T(key + '_' + o), val === o, `data-pref="${key}|${o}"`)).join('') + '</div>';
    let h = withNote && P.country !== 'other' ? `<p class="hint">${esc(T('culture_note', { c: countryName(P.country) }))}</p>` : '';
    for (const q of ask) {
      if (q === 'main') h += group('main_q', ['l', 'd', 'both'], P.main, 'main');
      if (q === 'rice') {
        h += group('rice_q', [0, 3, 5, 7], P.rice, 'rice');
        if (P.rice && P.main !== 'd') h += '<div class="chips gap">' + chip(T('rice_dinner'), !P.riceDinner, `data-pref="riceDinner|${P.riceDinner ? 0 : 1}"`) + '</div>';
      }
      if (q === 'time') h += group('time_q', [20, 30, 45, 0], P.time, 'time') + `<p class="hint">${esc(T('time_hint'))}</p>`;
      if (q === 'lunch') h += `<h3>${esc(T('lunch_q'))}</h3><div class="chips col">` +
        ['quick', 'cooked'].map(o => chip(T('lunch_' + o), P.lunch === o, `data-pref="lunch|${o}"`)).join('') + '</div>';
      if (q === 'staples') h += `<h3>${esc(T('staples_q'))}</h3><div class="chips">` +
        Object.keys(STAPLES).map(st => chip(T('st_' + st), P.staples.includes(st), `data-staple="${st}"`)).join('') + '</div>';
      if (q === 'spice') h += group('spice_q', ['yes', 'mild'], P.spice, 'spice');
      if (q === 'people') h += `<h3>${esc(T('people_q'))}</h3><div class="chips">` +
        [1, 2, 3, 4, 5, 6].map(n => chip(n === 1 ? T('people_solo') : T('people_n', { n: N(n) }) + (n === 6 ? '+' : ''), P.people === n, `data-pref="people|${n}"`)).join('') + '</div>' +
        `<div class="chips gap">${chip('🍲 ' + T('leftovers_q'), P.leftovers, `data-pref="leftovers|${P.leftovers ? 0 : 1}"`)}</div><p class="hint">${esc(T('leftovers_hint'))}</p>`;
    }
    h += `<div class="chips gap">${chip('☀️ ' + T('breakfast_q'), P.breakfast !== false, `data-pref="breakfast|${P.breakfast !== false ? 0 : 1}"`)}</div>`;
    return h + kidsField();
  }
  function goalField() {
    const P = Engine.prefs(S);
    return `<h3>${esc(T('goal_q'))}</h3><div class="chips">` +
      ['none', 'lose', 'muscle'].map(g => chip(T('goal_' + g), P.goal === g, `data-pref="goal|${g}"`)).join('') + '</div>';
  }

  /* ---------- onboarding ---------- */
  // a new person sees every step; someone who set up an older version only the new ones
  const obSeq = () => S.onboarded ? ['country', 'cuisine', 'meals'] : ['lang', 'country', 'allergy', 'health', 'cuisine', 'meals'];

  function renderOnboarding() {
    const seq = obSeq();
    obStep = Math.min(obStep, seq.length - 1);
    const id = seq[obStep];
    if (id !== 'lang') ensurePrefs();
    const body = {
      lang: () => `<h2>${esc(T('ob_lang'))}</h2>${langButtons()}<div style="margin-top:18px">${textSizeField()}</div>`,
      country: () => `<h2>${esc(T('ob_country'))}</h2><p class="hint">${esc(T('country_hint'))}</p>${countryField()}`,
      allergy: () => `<h2>${esc(T('ob_allergy'))}</h2><p class="hint">${esc(T('ob_hint'))}</p><div class="chips">` +
        ALLERGENS.map(a => chip(T('a_' + a), S.profile.allergies.includes(a), `data-allergy="${a}"`)).join('') + '</div>',
      health: () => `<h2>${esc(T('ob_health'))}</h2><p class="hint">${esc(T('ob_hint'))}</p><div class="chips">` +
        Object.keys(CONDITIONS).map(c => chip(T('c_' + c), S.profile.conditions.includes(c), `data-cond="${c}"`)).join('') +
        '</div><div class="chips gap">' + Object.keys(DIETS).map(d => chip(T('d_' + d), S.profile.diet === d, `data-diet="${d}"`)).join('') + '</div>' + goalField(),
      cuisine: () => `<h2>${esc(T('ob_cuisine'))}</h2>${cuisineField()}`,
      meals: () => `<h2>${esc(T('ob_meals'))}</h2>${mealsField(true)}`
    }[id]();
    const last = obStep === seq.length - 1;
    return `<div class="ob"><div class="ob-art" aria-hidden="true">${plateArt()}</div>
      <h1>${esc(T('app'))}</h1><p class="lead">${esc(T(S.onboarded ? 'setup_new' : 'ob_hi'))}</p>
      <div class="dots">${seq.map((_, k) => `<i class="${k === obStep ? 'on' : ''}"></i>`).join('')}</div>
      <div class="ob-step">${body}</div>
      <div class="ob-nav">${id !== 'lang' && id !== 'country' ? `<button class="btn ghost" data-act="obskip">${esc(T('skip'))}</button>` : ''}
      <button class="btn" data-act="obnext">${esc(T(last ? 'start' : 'next'))}</button></div>
      ${last ? `<p class="fine">${esc(T('disclaimer'))}</p>` : ''}</div>`;
  }

  function plateArt() {
    return `<svg viewBox="0 0 200 120"><ellipse cx="100" cy="104" rx="78" ry="10" fill="rgba(0,0,0,.12)"/>
      <ellipse cx="100" cy="72" rx="86" ry="34" fill="#fff" stroke="#dfe6df" stroke-width="2"/><ellipse cx="100" cy="70" rx="62" ry="22" fill="#f3efe6"/>
      <ellipse cx="80" cy="66" rx="30" ry="13" fill="#f2b21b"/><ellipse cx="80" cy="63" rx="24" ry="8" fill="#f8cf5c"/>
      <circle cx="122" cy="64" r="11" fill="#e0472b"/><circle cx="119" cy="60" r="3" fill="#ff8a70"/>
      <circle cx="137" cy="72" r="9" fill="#e0472b"/><path d="M104 74c6-10 18-14 26-12-6 2-14 8-18 16z" fill="#2f8f5b"/>
      <path d="M92 78c-4-9 0-18 8-22-2 7-2 15 0 22z" fill="#2f8f5b"/></svg>`;
  }

  /* ---------- main render ---------- */
  function render() {
    applyLang();
    const main = $('#main'), nav = $('#nav');
    if (!S.onboarded || !S.prefsDone) {
      nav.hidden = true; main.innerHTML = renderOnboarding(); return;
    }
    nav.hidden = false;
    nav.innerHTML = VIEWS.map(v =>
      `<button data-nav="${v}" class="${v === view ? 'on' : ''}" aria-current="${v === view ? 'page' : 'false'}">${ICON[v]}<span>${esc(T('nav_' + (v === 'me' ? 'profile' : v)))}</span></button>`).join('');
    if (view === 'week') main.innerHTML = renderWeek();
    else if (view === 'fridge') { main.innerHTML = renderFridge(); fillFridge(); }
    else if (view === 'report') main.innerHTML = renderReport();
    else if (view === 'shop') main.innerHTML = renderShop();
    else main.innerHTML = renderMe();
  }

  function go(v) {
    closeSheet();
    view = v;
    if (location.hash.slice(1) !== v) history.replaceState(null, '', '#' + v);
    render(); window.scrollTo(0, 0);
    if (v === 'week') scrollToday();
  }
  function scrollToday() {
    const el = document.getElementById('day-' + todayIdx());
    if (el && todayIdx() > 0) el.scrollIntoView({ block: 'start' });
  }

  function finishSetup() {
    ensurePrefs();
    S.onboarded = true; S.prefsDone = true; S.kidsAsked = true;
    if (S.plan) Engine.rebuild(S); else ensurePlan();
    save(); go('week');
  }

  function toggle(arr, v) { const i = arr.indexOf(v); i < 0 ? arr.push(v) : arr.splice(i, 1); }
  function profileChanged() { Engine.repair(S); save(); }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    // leaving for a grocery app: copy the missing list first so it can be pasted there
    const a = e.target.closest('a[data-copymiss]');
    if (a) { const r = RECIPE_BY[a.dataset.copymiss]; if (r) copyText(missingText(r)); return; }
    const b = e.target.closest('button'); if (!b) {
      if (e.target.id === 'sheet') closeSheet();
      return;
    }
    const d = b.dataset;
    if (d.nav) { closeSheet(); go(d.nav); return; }
    if (d.open) { openRecipe(d.open); return; }
    if (d.tick) {
      const [key, id] = d.tick.split('|');
      const before = challengeNow();
      Engine.setCooked(S, key, id);
      const after = challengeNow();
      if (after && after.done && !(before && before.done)) { awardBadge(after); toast(T('ch_won')); }
      save(); render(); return;
    }
    if (d.cooking) { const r = RECIPE_BY[d.cooking]; shareText(T('share_cooking_text', { x: nm(r.name) }) + '\n' + dishLink(r.id), nm(r.name)); return; }
    if (d.sendcard) { sendCard(); return; }
    if (d.chshare) { const c = challengeNow(); if (c) shareText(T(c.done ? 'ch_share_won' : 'ch_share', { n: N(c.n), x: nm(NUTRIENTS[c.k]) }) + '\n' + appLink(), T('app')); return; }
    if (d.swap) {
      const [k, m, j] = d.swap.split('|');
      Engine.swap(S, +k, m, +j); save(); render(); return;
    }
    if (d.rate) {
      const [id, v] = d.rate.split('|'); const val = +v, prev = S.rate[id] || 0;
      const w = (x) => x > 0 ? [3, 1.5] : [-4, -1.5];
      if (prev) { const [a, c] = w(prev); Engine.bump(S, id, -a, -c); }
      if (prev === val) delete S.rate[id]; else { S.rate[id] = val; const [a, c] = w(val); Engine.bump(S, id, a, c); }
      save(); openRecipe(id); return;
    }
    if (d.kid || d.kgoal) {
      ensurePrefs();
      const P0 = Engine.prefs(S);
      S.prefs.kids = P0.kids.slice(); S.prefs.kidGoals = P0.kidGoals.slice();
      if (d.kid) toggle(S.prefs.kids, d.kid); else toggle(S.prefs.kidGoals, d.kgoal);
      S.kidsAsked = true; prefsDirty = true; save(); render(); return;
    }
    if (d.kadd) {
      const key = Engine.addToPlan(S, d.kadd, Math.max(0, todayIdx()));
      save(); render();
      if (key) {
        const k = +key.slice(0, -1), m = key.slice(-1);
        toast(T('kid_added', { d: fmt(dateOf(S.plan.start, k), { weekday: 'long' }) + ' · ' + mealName(m) }));
      } else toast(T('kid_full'));
      return;
    }
    if (d.have) {
      const [ing, rid] = d.have.split('|');
      toggle(S.fridge, ing); ai.res = null; save(); openRecipe(rid, true); return;
    }
    if (d.addmiss) {
      const r = RECIPE_BY[d.addmiss], people = Engine.prefs(S).people;
      S.extra = S.extra || {};
      missingOf(r).forEach(x => {
        const it = S.extra[x.id] || (S.extra[x.id] = { n: 0, u: x.u, uses: [] });
        if (!it.uses.includes(r.id)) { it.n += x.n * people; it.uses.push(r.id); }
      });
      save(); toast(T('miss_added')); return;
    }
    if (d.sharemiss) { shareText(missingText(RECIPE_BY[d.sharemiss]), T('missing_title', { n: '' })); return; }
    if (d.xbuy) { if (S.extra && S.extra[d.xbuy]) { S.extra[d.xbuy].got = !S.extra[d.xbuy].got; save(); render(); } return; }
    if (d.slot) {
      const [k, m, v] = d.slot.split('|');
      S.plan.pick = S.plan.pick || {};
      S.plan.pick[k + m] = v === 'left' || v === 'skip' ? v : Number(v);
      save(); render(); return;
    }
    if (d.buy) {
      S.plan.bought = S.plan.bought || {};
      if (S.plan.bought[d.buy]) delete S.plan.bought[d.buy]; else S.plan.bought[d.buy] = true;
      save(); render(); return;
    }
    if (d.ing) { toggle(S.fridge, d.ing); ai.res = null; ai.err = ''; save(); fillFridge(); return; }
    if (d.tsize) { S.textSize = Number(d.tsize); save(); render(); return; }
    if (b.id === 'tsz') { const i = SIZES.indexOf(S.textSize || 1); S.textSize = SIZES[(i + 1) % SIZES.length]; save(); render(); return; }
    if (d.lang) { S.lang = d.lang; save(); render(); return; }
    if (d.allergy) { toggle(S.profile.allergies, d.allergy); profileChanged(); render(); return; }
    if (d.cond) { toggle(S.profile.conditions, d.cond); profileChanged(); render(); return; }
    if (d.diet) { S.profile.diet = d.diet; profileChanged(); render(); return; }
    if (d.pref) {
      ensurePrefs();
      const [k, v] = d.pref.split('|');
      S.prefs[k] = k === 'riceDinner' || k === 'leftovers' || k === 'breakfast' ? v === '1' : /^\d+$/.test(v) ? Number(v) : v;
      prefsDirty = true; save(); render(); return;
    }
    if (d.pick) { ensurePrefs(); toggle(S.prefs.picks, d.pick); prefsDirty = true; save(); render(); return; }
    if (d.country) { setCountry(d.country); prefsDirty = true; save(); render(); return; }
    if (d.cu) {
      ensurePrefs();
      const [o, c] = d.cu.split('|');
      S.prefs.cuisine = o; if (c) S.prefs.home = c;
      if (o === 'pick' && !S.prefs.picks.length && S.prefs.home) S.prefs.picks = [S.prefs.home];
      prefsDirty = true; save(); render(); return;
    }
    if (d.staple) { ensurePrefs(); toggle(S.prefs.staples, d.staple); prefsDirty = true; save(); render(); return; }
    switch (d.act) {
      case 'close': closeSheet(); break;
      case 'yes': { const f = confirmYes; confirmYes = null; closeSheet(); if (f) f(); break; }
      case 'newweek': confirmBox(T('new_week_q'), () => {
        if (S.plan) S.history = [{ start: S.plan.start, done: S.plan.done }, ...S.history].slice(0, 12);
        S.plan = Engine.makePlan(S, iso(new Date())); save(); go('week');
      }); break;
      case 'reset': confirmBox(T('reset_q'), () => {
        const lang = S.lang; S = Store.defaults(); S.rate = {}; S.lang = lang; save(); obStep = 0; render();
      }); break;
      case 'fclear': S.fridge = []; fq = ''; ai.res = null; save(); render(); break;
      case 'fmore': fShow += 5; fillFridge(); break;
      case 'ai': runAI(); break;
      case 'kidsno': S.kidsAsked = true; save(); render(); break;
      case 'kidsyes': S.kidsAsked = true; save(); go('me'); { const el = document.getElementById('kids'); if (el) el.scrollIntoView({ block: 'start' }); } break;
      case 'kidsguide': openKidsGuide(); break;
      case 'shopok': S.plan.confirmed = true; save(); render(); window.scrollTo(0, 0); break;
      case 'share': shareList(); break;
      case 'xclear': S.extra = {}; save(); render(); break;
      case 'helpok': S.helpSeen = true; save(); render(); break;
      case 'obnext':
      case 'obskip':
        if (!S.lang) S.lang = L();
        if (obStep < obSeq().length - 1) { obStep++; render(); window.scrollTo(0, 0); }
        else finishSetup();
        break;
      case 'rebuild': confirmBox(T('rebuild_q'), () => { ensurePlan(); Engine.rebuild(S); prefsDirty = false; save(); go('week'); }); break;
    }
  });

  document.addEventListener('change', (e) => {
    const f = e.target.closest('input[data-photo]');
    if (f && f.files && f.files[0]) { makeCard(f.files[0], RECIPE_BY[f.dataset.photo]); f.value = ''; }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'fq') { fq = e.target.value; fillFridge(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });
  window.addEventListener('hashchange', () => {
    if (linkedDish()) { openRecipe(linkedDish()); return; }
    const v = location.hash.slice(1);
    if (VIEWS.includes(v) && v !== view) go(v);
  });

  render();
  if (view === 'week') scrollToday();
  if (linkedDish() && S.onboarded && S.prefsDone) openRecipe(linkedDish());

  Store.connect(S, (remote) => {
    if (remote) S = migrate(remote);
    render();
  });
  AI.ready.then(ok => { if (ok && view === 'fridge' && S.onboarded) fillFridge(); });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && window.self === window.top) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
}
