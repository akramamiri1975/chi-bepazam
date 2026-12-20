/* AI ideas. Inside Claude it uses the person's own Claude plan (no API key, no extra cost).
   Later, a server that calls the Claude API can be plugged in here without touching the rest. */
const AI = (() => {
  let sample = null;
  const ready = (async () => {
    try { if (window.claude && window.claude.use) sample = await window.claude.use('sample'); } catch (e) { sample = null; }
    return !!sample;
  })();

  // words that betray an allergen, checked on every AI answer as a second safety net
  const WORDS = {
    gluten: ['wheat', 'flour', 'bread', 'pasta', 'noodle', 'couscous', 'bulgur', 'barley', 'seitan', 'tortilla', 'gluten', 'گندم', 'آرد', 'نان', 'ماکارونی', 'پاستا', 'رشته', 'بلغور', 'کوسکوس'],
    dairy: ['milk', 'cheese', 'butter', 'cream', 'yogurt', 'yoghurt', 'paneer', 'feta', 'ghee', 'kashk', 'شیر', 'پنیر', 'کره', 'خامه', 'ماست', 'کشک', 'دوغ'],
    egg: ['egg', 'mayonnaise', 'تخم‌مرغ', 'تخم مرغ', 'سس مایونز'],
    nuts: ['walnut', 'almond', 'pistachio', 'cashew', 'hazelnut', 'pecan', 'گردو', 'بادام', 'پسته', 'بادام‌هندی', 'فندق'],
    peanut: ['peanut', 'بادام‌زمینی', 'بادام زمینی'],
    fish: ['fish', 'salmon', 'tuna', 'cod', 'anchov', 'sardine', 'ماهی', 'ماهی تن'],
    shellfish: ['shrimp', 'prawn', 'crab', 'lobster', 'mussel', 'clam', 'oyster', 'squid', 'میگو', 'خرچنگ', 'صدف', 'لابستر'],
    soy: ['soy', 'tofu', 'miso', 'edamame', 'tempeh', 'سویا', 'توفو'],
    sesame: ['sesame', 'tahini', 'کنجد', 'ارده', 'تاهینی']
  };

  function unsafe(dish, allergies) {
    const text = JSON.stringify(dish).toLowerCase();
    return allergies.some(a => (WORDS[a] || []).some(w => text.includes(w)));
  }

  async function fridgeIdeas(S, selected, langName) {
    if (!sample) throw { code: 'unavailable' };
    const p = S.profile;
    const names = selected.map(id => ING[id] ? ING[id].en : id).join(', ');
    const prompt = [
      'You are a friendly world-cuisine home cook and nutrition helper.',
      `Write every text field in ${langName}.`,
      `Ingredients the person has: ${names}. Salt, oil, water and common spices are also available.`,
      p.allergies.length ? `STRICT: they are allergic to ${p.allergies.join(', ')}. Never include these or anything made from them.` : '',
      p.diet !== 'none' ? `Diet: ${p.diet}.` : '',
      p.conditions.length ? `Health: ${p.conditions.join(', ')}. Only suggest dishes suitable for this.` : '',
      'Suggest 5 home dishes from 5 different countries that mostly use these ingredients. Prefer dishes needing few extra items.',
      'Reply with JSON only: an array of objects {"name": string, "country": ISO 3166 two-letter code, "minutes": number,',
      '"uses": [ingredients they have], "missing": [extra ingredients needed], "steps": [3 to 5 short steps], "benefit": one short sentence on what it is good for (e.g. skin, hair, energy)}.'
    ].filter(Boolean).join('\n');

    let out;
    try { out = await sample.json(prompt); }
    catch (e) {
      if (e && (e.code === 'not_granted' || e.code === 'rate_limited')) throw e;
      const res = await sample(prompt);
      const m = (res.text || '').match(/\[[\s\S]*\]/);
      out = m ? JSON.parse(m[0]) : [];
    }
    if (!Array.isArray(out)) out = (out && Array.isArray(out.dishes)) ? out.dishes : [];
    const clean = out.filter(d => d && typeof d.name === 'string').slice(0, 6);
    const safe = clean.filter(d => !unsafe(d, p.allergies));
    return { dishes: safe, removed: clean.length - safe.length };
  }

  return { ready, fridgeIdeas, available: () => !!sample };
})();
