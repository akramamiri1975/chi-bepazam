/* Saving. Always on this device (localStorage). Inside Claude, also in the person's own private
   space in their Claude account, so it follows them across devices. Later this file is the one
   place to swap in a real backend. */
const Store = (() => {
  const KEY = 'chibepazam.v1';
  const defaults = () => ({
    v: 1, lang: null, onboarded: false, prefs: null, prefsDone: false,
    profile: { allergies: [], conditions: [], diet: 'none' },
    plan: null, taste: { r: {}, c: {} }, fridge: [], history: [], updatedAt: 0
  });

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) return Object.assign(defaults(), s);
    } catch (e) { }
    return defaults();
  }

  let ref = null, timer = null, writing = false, pending = null;
  const cloud = { on: false };

  function save(S) {
    S.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
    if (!ref) return;
    pending = JSON.parse(JSON.stringify(S));
    clearTimeout(timer);
    timer = setTimeout(flush, 1200);
  }

  async function flush() {
    if (writing || !pending || !ref) return;
    writing = true;
    const body = pending; pending = null;
    try { await ref.set(body); }
    catch (e) { if (e && (e.code === 'invalid_argument' || e.code === 'revoked' || e.code === 'not_granted')) { ref = null; cloud.on = false; } }
    writing = false;
    if (pending) flush();
  }

  // onRemote(state) is called if the account copy is newer than this device's copy
  async function connect(S, onRemote) {
    try {
      if (!window.claude || !window.claude.use) return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      const r = db.doc('data/users/' + id + '/app');
      const snap = await Promise.race([r.get(), new Promise((_, no) => setTimeout(() => no('timeout'), 10000))]);
      ref = r; cloud.on = true;
      const remote = snap.exists ? snap.data() : null;
      if (remote && remote.v === 1 && (remote.updatedAt || 0) > (S.updatedAt || 0)) {
        const fresh = Object.assign(defaults(), JSON.parse(JSON.stringify(remote)));
        try { localStorage.setItem(KEY, JSON.stringify(fresh)); } catch (e) { }
        onRemote(fresh);
      } else if (S.onboarded) { pending = JSON.parse(JSON.stringify(S)); flush(); }
      else onRemote(null);
    } catch (e) { ref = null; cloud.on = false; }
  }

  return { load, save, connect, defaults, cloud, KEY };
})();
