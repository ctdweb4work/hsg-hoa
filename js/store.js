/* store.js — tiến độ + lặp ngắt quãng (Leitner 5 hộp) lưu ở localStorage */
window.Store = (function () {
  const K = "hsg-hoa-v1";
  let db = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(K)) || blank(); }
    catch (e) { return blank(); }
  }
  function blank() { return { steps: {}, custom: [], streak: 0, lastDay: null }; }
  function save() { try { localStorage.setItem(K, JSON.stringify(db)); } catch (e) {} }

  const DAY = 864e5;
  const GAP = [0, 1, 2, 4, 8, 16]; // hộp 1..5 → số ngày chờ

  function id(p, s) { return p + "::" + s; }

  function rec(pid, sid) {
    const k = id(pid, sid);
    return db.steps[k] || (db.steps[k] = { box: 1, ok: 0, fail: 0, hints: 0, last: 0, revealed: false });
  }

  function mark(pid, sid, correct, hintsUsed) {
    const r = rec(pid, sid);
    r.last = Date.now();
    r.hints = Math.max(r.hints, hintsUsed || 0);
    if (correct) { r.ok++; r.box = Math.min(5, r.box + (hintsUsed > 1 ? 0 : 1)); }
    else { r.fail++; r.box = 1; }
    touchStreak();
    save();
    return r;
  }
  function reveal(pid, sid) { const r = rec(pid, sid); r.revealed = true; r.box = 1; save(); }

  function touchStreak() {
    const today = Math.floor(Date.now() / DAY);
    if (db.lastDay === today) return;
    db.streak = db.lastDay === today - 1 ? db.streak + 1 : 1;
    db.lastDay = today;
  }

  function due() {
    const out = [], now = Date.now();
    for (const k in db.steps) {
      const r = db.steps[k];
      if (!r.last) continue;
      if (now - r.last >= GAP[r.box] * DAY) {
        const [pid, sid] = k.split("::");
        out.push({ pid, sid, box: r.box, fail: r.fail });
      }
    }
    return out.sort((a, b) => a.box - b.box || b.fail - a.fail);
  }

  function problemStats(p) {
    let done = 0;
    p.steps.forEach(s => { const r = db.steps[id(p.id, s.id)]; if (r && r.ok > 0) done++; });
    return { done, total: p.steps.length, pct: Math.round(done / p.steps.length * 100) };
  }

  function summary() {
    let ok = 0, fail = 0, seen = 0, revealed = 0;
    for (const k in db.steps) { const r = db.steps[k]; seen++; ok += r.ok; fail += r.fail; if (r.revealed) revealed++; }
    return { seen, ok, fail, revealed, streak: db.streak, acc: ok + fail ? Math.round(ok / (ok + fail) * 100) : 0 };
  }

  function addCustom(p) { db.custom = db.custom.filter(x => x.id !== p.id); db.custom.push(p); save(); }
  function customs() { return db.custom || []; }
  function reset() { db = blank(); save(); }

  return { rec, mark, reveal, due, problemStats, summary, addCustom, customs, reset };
})();
