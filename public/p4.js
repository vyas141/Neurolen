/* Neurolen Phase 4 — syndromes, localiser pro, 9-part exam, academy. Uses window.NL from app.js. */
(function () {
  const N = window.NL; if (!N) return;
  const { V, AFTER, A, t, esc, $ } = N;
  const LI = () => ({ en: 0, te: 1, kn: 2 }[N.S.lang] || 0);
  const L = a => { if (!Array.isArray(a)) return a; const i = { en: 0, te: 1, kn: 2 }[N.S.lang]; return i != null ? (a[i] || a[0]) : N.t(a[0]); };
  window.NLL = L;
  const DISC = () => '<p class="sm" style="margin:10px 0;padding:8px 12px;border-radius:12px;background:rgba(251,191,36,.1);border:1px solid rgba(251,191,36,.35);color:#FDE68A">' + t('For learning & tracking only — not a medical diagnosis.') + '</p>';
  window.NL_DISC = DISC;
  const H2 = h => '<h2 style="font-size:17px">' + h + '</h2>';
  window.NL_BOOT = window.NL_BOOT || [];
  window.NL_BOOT.push(() => { (window.NL_TR || []).forEach(r => { I18N.te[r[0]] = r[1]; I18N.kn[r[0]] = r[2]; }); });

  /* ---- Syndrome encyclopedia ---- */
  let SQ = { q: '', cat: 'all' };
  V.syndromes = p => {
    if (p.id) {
      const s = SYN.find(x => x.id === p.id), cat = SYN_CATS.find(c => c[0] === s.cat);
      return N.header(t('Syndromes A–Z')) + DISC() + '<div class="card" style="background:linear-gradient(160deg,rgba(34,211,238,.1),rgba(139,92,246,.12))"><div class="mute sm">' + esc(L(cat[1])) + '</div><h1 style="font-size:24px;margin-top:4px">' + esc(L(s.name)) + '</h1></div>' +
        SYN_FIELDS.map(f => '<div class="card"' + (f[0] === 'red' ? ' style="border-color:rgba(255,59,92,.45);background:rgba(255,59,92,.07)"' : '') + '><div class="mute sm">' + esc(L(f[1])) + '</div><p style="margin:6px 0 0">' + esc(L(s[f[0]])) + '</p></div>').join('') +
        '<button class="btn p" data-a="srsFrom" data-id="' + s.id + '" style="width:100%;margin-top:14px">' + t('Learn this syndrome as flashcards') + '</button>';
    }
    const q = SQ.q.toLowerCase();
    const list = SYN.filter(s => (SQ.cat === 'all' || s.cat === SQ.cat) && (!q || [s.name, s.site, s.triad, s.path].some(a => a.join(' ').toLowerCase().includes(q)))).sort((a, b) => L(a.name).localeCompare(L(b.name)));
    return N.header(t('Syndromes A–Z')) + DISC() + '<input id="synq" placeholder="' + esc(t('Search syndromes')) + '" value="' + esc(SQ.q) + '" aria-label="' + esc(t('Search syndromes')) + '">' +
      '<div class="row scroll" style="flex-wrap:nowrap;margin-top:10px;padding-bottom:4px"><button class="chip ' + (SQ.cat === 'all' ? 'on' : '') + '" data-a="synCat" data-c="all" style="flex:none">' + t('All') + ' (' + SYN.length + ')</button>' + SYN_CATS.map(c => '<button class="chip ' + (SQ.cat === c[0] ? 'on' : '') + '" data-a="synCat" data-c="' + c[0] + '" style="flex:none">' + esc(L(c[1])) + ' (' + SYN.filter(s => s.cat === c[0]).length + ')</button>').join('') + '</div>' +
      '<p class="mute sm">' + list.length + ' ' + t('syndromes') + '</p><div class="list" id="synl">' + (list.map(s => '<button class="li" data-a="synOpen" data-id="' + s.id + '" style="text-align:left;flex-direction:column;align-items:stretch"><b>' + esc(L(s.name)) + '</b><span class="mute sm">' + esc(L(s.site)) + '</span></button>').join('') || '<p class="mute">' + t('No match. Try another word.') + '</p>') + '</div>';
  };
  A.synOpen = d => N.go('syndromes', { id: d.id });
  A.synCat = d => { SQ.cat = d.c; N.render(); };
  document.addEventListener('input', e => { if (e.target.id === 'synq') { SQ.q = e.target.value; const pos = e.target.selectionStart; N.render(); const el = $('#synq'); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} } } });

  /* ---- Localiser Pro ---- */
  let LSEL = {};
  function locScore() {
    const sc = {}; LEVELS.forEach(l => sc[l[0]] = 0); const why = {};
    Object.keys(LSEL).filter(k => LSEL[k]).forEach(k => { const f = LFIND.find(x => x[0] === k); Object.keys(f[1]).forEach(lv => { sc[lv] += f[1][lv]; (why[lv] = why[lv] || []).push(f); }); });
    const ranked = LEVELS.map(l => [l, sc[l[0]]]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
    return { ranked: ranked, why: why, max: ranked.length ? ranked[0][1] : 0 };
  }
  V.localize = () => {
    const r = locScore(), top = r.ranked.slice(0, 3).map(x => x[0][0]);
    const axis = '<div class="card">' + H2(t('Neuraxis')) + '<div style="position:relative;margin-top:8px;padding-left:18px"><div style="position:absolute;left:7px;top:6px;bottom:6px;width:3px;border-radius:2px;background:linear-gradient(#22D3EE,#8B5CF6)"></div>' +
      LEVELS.map(l => { const s = r.ranked.find(x => x[0][0] === l[0]), on = top.indexOf(l[0]), w = s ? s[1] / r.max : 0; return '<div style="position:relative;display:flex;align-items:center;gap:10px;margin:4px 0"><span style="position:absolute;left:-16px;width:12px;height:12px;border-radius:50%;background:' + (on === 0 ? '#F472B6' : on > 0 ? '#67E8F9' : '#1E2350') + ';box-shadow:' + (on >= 0 ? '0 0 14px ' + (on === 0 ? '#F472B6' : '#22D3EE') : 'none') + '"></span><span class="sm" style="flex:1;' + (on === 0 ? 'color:#F9A8D4;font-weight:700' : on > 0 ? 'color:#A5F3FC' : 'color:var(--mute)') + '">' + esc(L(l[1])) + '</span><span style="width:70px;height:6px;border-radius:4px;background:rgba(255,255,255,.07);overflow:hidden"><i style="display:block;height:100%;width:' + Math.round(w * 100) + '%;background:linear-gradient(90deg,#22D3EE,#8B5CF6)"></i></span></div>'; }).join('') + '</div></div>';
    const res = r.ranked.length ? '<div class="card">' + H2(t('Most likely level')) + r.ranked.slice(0, 3).map((x, i) => '<div style="margin-top:10px"><div class="row" style="justify-content:space-between"><b style="' + (i ? '' : 'color:#F9A8D4') + '">' + esc(L(x[0][1])) + '</b><span class="mute sm">' + Math.round(x[1] / r.max * 100) + '%</span></div><div class="sm mute" style="margin-top:4px">' + t('Why') + ':</div><ul class="sm" style="margin-top:2px">' + (r.why[x[0][0]] || []).map(f => '<li>' + esc(L(f[3])) + '</li>').join('') + '</ul></div>').join('') + (LSEL.umn && LSEL.lmn ? '<p class="sm" style="color:#FDE68A">' + t('Both upper and lower motor neuron signs: think of motor neuron disease or cervical myeloradiculopathy.') + '</p>' : '') + '<p class="mute sm">' + t('New weakness, speech or vision loss — call 108.') + '</p></div>' : '<p class="mute sm">' + t('Pick findings to see the level light up.') + '</p>';
    return N.header(t('Lesion localiser Pro')) + DISC() + '<p class="mute sm">' + t('Pick the findings you see. The coded rule engine marks the most likely level on the neuraxis and explains why.') + '</p>' +
      '<div class="card"><div class="list" style="margin-top:0">' + LFIND.map(f => '<label class="li" style="margin:0;color:var(--ink);cursor:pointer"><input type="checkbox" data-lf="' + f[0] + '"' + (LSEL[f[0]] ? ' checked' : '') + ' style="width:22px;min-height:22px">' + esc(L(f[2])) + '</label>').join('') + '</div><button class="btn" data-a="locClear" style="margin-top:10px">' + t('Clear all') + '</button></div>' + res + axis;
  };
  A.locClear = () => { LSEL = {}; N.render(); };
  document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.lf; if (k) { LSEL[k] = e.target.checked; const y = scrollY; N.render(); scrollTo(0, y); } });

  /* ---- 9-part exam (keeps the MRC chart form from Phase 3) ---- */
  const oldExam = V.exam;
  V.exam = () => {
    const old = oldExam(), i = old.indexOf('<form id="mrcf"'), form = i >= 0 ? old.slice(i) : '';
    return N.header(t('Neuro-exam: 9 parts')) + DISC() + EXAM9.map((s, n) => '<details class="card"' + (n === 0 ? ' open' : '') + '><summary style="cursor:pointer;min-height:24px"><b>' + (n + 1) + '. ' + esc(L(s[0])) + '</b></summary><ol class="sm">' + s[1].map(x => '<li>' + esc(L(x)) + '</li>').join('') + '</ol></details>').join('') + form;
  };

  /* ---- Academy: spaced repetition ---- */
  const BOXDAYS = [0, 1, 3, 7, 14, 30];
  function deck() {
    const D = [];
    SYN.forEach(s => { D.push({ id: 's1-' + s.id, topic: 'Syndromes', q: () => L(s.name) + ' — ' + t('What is the lesion site?'), a: () => L(s.site) }); D.push({ id: 's2-' + s.id, topic: 'Syndromes', q: () => L(s.name) + ' — ' + t('What are the classic features?'), a: () => L(s.triad) }); D.push({ id: 's3-' + s.id, topic: 'Syndromes', q: () => t('Name the syndrome') + ': ' + L(s.triad), a: () => L(s.name) }); });
    TRACTS.forEach((r, i) => { D.push({ id: 'p1-' + i, topic: 'Pathways', q: () => t(r[0]) + ' — ' + t('What does it carry?'), a: () => t(r[1]) }); D.push({ id: 'p2-' + i, topic: 'Pathways', q: () => t(r[0]) + ' — ' + t('Where does it cross?'), a: () => t(r[2]) }); });
    CRANIAL.forEach((c, i) => { D.push({ id: 'c1-' + i, topic: 'Cranial nerves', q: () => t('Cranial nerve') + ' ' + c[0] + ' — ' + t('What does this nerve do?'), a: () => t(c[1]) + ': ' + t(c[2]) }); D.push({ id: 'c2-' + i, topic: 'Cranial nerves', q: () => t(c[2]) + ' — ' + t('Cranial nerve') + '?', a: () => c[0] + ' · ' + t(c[1]) }); });
    (window.DRUGS2 || []).forEach(d => { D.push({ id: 'd1-' + d.id, topic: 'Neuro-drugs', q: () => L(d.n) + ' — ' + t('How does it work?'), a: () => L(d.m) }); D.push({ id: 'd2-' + d.id, topic: 'Neuro-drugs', q: () => L(d.n) + ' — ' + t('What to monitor?'), a: () => L(d.w) }); });
    return D;
  }
  let SRS = { topic: 'All', cur: null, show: false };
  const srsState = () => (N.S.srs = N.S.srs || {});
  function dueList(D) { const st = srsState(), td = N.today(); return D.filter(c => (SRS.topic === 'All' || c.topic === SRS.topic)).filter(c => !st[c.id] || st[c.id].due <= td); }
  V.srs = () => {
    const D = deck(), st = srsState(), td = N.today();
    const due = dueList(D), seenDue = due.filter(c => st[c.id]), newOnes = due.filter(c => !st[c.id]);
    const newToday = Object.values(st).filter(x => x.first === td).length, queue = seenDue.concat(newOnes.slice(0, Math.max(0, 20 - newToday)));
    if (!SRS.cur || !queue.find(c => c.id === SRS.cur)) { SRS.cur = queue.length ? queue[0].id : null; SRS.show = false; }
    const c = D.find(x => x.id === SRS.cur), mastered = Object.values(st).filter(x => x.box >= 5).length;
    const topics = ['All', 'Syndromes', 'Pathways', 'Cranial nerves', 'Neuro-drugs'];
    return N.header(t('Spaced-repetition deck')) + DISC() + '<div class="grid3"><div class="tile" style="min-height:70px"><small>' + t('Due today') + '</small><b class="big" style="font-size:22px">' + queue.length + '</b></div><div class="tile" style="min-height:70px"><small>' + t('Mastered') + '</small><b class="big" style="font-size:22px">' + mastered + '</b></div><div class="tile" style="min-height:70px"><small>' + t('Deck') + '</small><b class="big" style="font-size:22px">' + D.length + '</b></div></div>' +
      '<div class="row scroll" style="flex-wrap:nowrap;margin-top:10px">' + topics.map(tp => '<button class="chip ' + (SRS.topic === tp ? 'on' : '') + '" data-a="srsTopic" data-t="' + tp + '" style="flex:none">' + t(tp) + '</button>').join('') + '</div>' +
      (c ? '<div class="card" style="text-align:center;min-height:200px;display:grid;place-items:center;background:linear-gradient(160deg,rgba(34,211,238,.1),rgba(139,92,246,.12))"><div><div class="mute sm">' + t(c.topic) + ' · ' + t('Box') + ' ' + ((st[c.id] && st[c.id].box) || 0) + (st[c.id] ? '' : ' · ' + t('New')) + '</div><div class="big" style="font-size:18px;margin:10px 0">' + esc(c.q()) + '</div>' + (SRS.show ? '<div style="color:#67E8F9">' + esc(c.a()) + '</div>' : '') + '</div></div>' +
        (SRS.show ? '<div class="row"><button class="btn" data-a="srsGrade" data-g="0" style="flex:1">' + t('Not yet') + '</button><button class="btn p" data-a="srsGrade" data-g="1" style="flex:1">' + t('I knew it') + '</button></div>' : '<button class="btn p" data-a="srsShow" style="width:100%">' + t('Show answer') + '</button>')
        : '<div class="card" style="text-align:center"><div class="big" style="font-size:22px">' + t('All done for today!') + '</div><p class="mute sm">' + t('Come back tomorrow — reviews are spaced 1, 3, 7, 14 and 30 days apart.') + '</p></div>');
  };
  A.srsTopic = d => { SRS.topic = d.t; SRS.cur = null; N.render(); };
  A.srsShow = () => { SRS.show = true; N.render(); };
  A.srsGrade = d => { const st = srsState(), td = N.today(), c = st[SRS.cur] || { box: 0, first: td }; c.box = +d.g ? Math.min(5, c.box + 1) : 1; const dt = new Date(); dt.setDate(dt.getDate() + BOXDAYS[c.box]); c.due = N.ymd(dt); c.last = td; st[SRS.cur] = c; N.save(); SRS.cur = null; SRS.show = false; N.render(); };
  A.srsFrom = d => { SRS.topic = 'Syndromes'; SRS.cur = 's1-' + d.id; SRS.show = false; N.go('srs'); };

  /* ---- Syndrome quiz (coded MCQ) ---- */
  let SZQ = null;
  function newQ() { const s = SYN[Math.floor(Math.random() * SYN.length)], same = SYN.filter(x => x.cat === s.cat && x.id !== s.id), opts = N.shuffle(N.shuffle(same).slice(0, 3).concat([s])); return { s: s, opts: opts, pick: null }; }
  V.synquiz = () => {
    if (!SZQ) SZQ = { n: 0, ok: 0, q: newQ() };
    const q = SZQ.q, st = N.S.synQuiz || { n: 0, ok: 0 };
    return N.header(t('Syndrome quiz')) + DISC() + '<div class="mute sm">' + t('Score') + ' ' + SZQ.ok + ' / ' + SZQ.n + ' · ' + t('Best score') + ' ' + (st.best || 0) + '%</div><div class="card"><b class="sm">' + t('Which syndrome is this?') + '</b><p>' + esc(L(q.s.triad)) + '</p><p class="mute sm">' + esc(L(q.s.site)) + '</p><div class="list">' + q.opts.map((o, i) => '<button class="li" data-a="szPick" data-i="' + i + '" style="text-align:left;' + (q.pick != null ? (o.id === q.s.id ? 'border-color:#4ADE80;background:rgba(74,222,128,.12)' : (q.pick === i ? 'border-color:#FB7185;background:rgba(251,113,133,.12)' : '')) : '') + '">' + esc(L(o.name)) + '</button>').join('') + '</div>' +
      (q.pick != null ? '<p><b>' + (q.opts[q.pick].id === q.s.id ? t('Correct!') : t('Not quite.')) + '</b></p><button class="btn p" data-a="szNext" style="width:100%">' + t('Next') + '</button>' : '') + '</div>';
  };
  A.szPick = d => { const q = SZQ.q; if (q.pick != null) return; q.pick = +d.i; SZQ.n++; if (q.opts[q.pick].id === q.s.id) SZQ.ok++; const st = N.S.synQuiz = N.S.synQuiz || { n: 0, ok: 0, best: 0 }; st.n++; if (q.opts[q.pick].id === q.s.id) st.ok++; if (SZQ.n >= 10) st.best = Math.max(st.best || 0, Math.round(SZQ.ok / SZQ.n * 100)); N.save(); N.render(); };
  A.szNext = () => { SZQ.q = newQ(); N.render(); };

  /* ---- Myth vs science ---- */
  let MOPEN = {};
  V.myths = () => N.header(t('Myth vs science')) + DISC() + MYTH2.map((m, i) => '<button class="card" data-a="mythT" data-i="' + i + '" style="display:block;width:100%;text-align:left"><div class="mute sm" style="color:#FDA4AF">' + t('Myth') + '</div><b>' + esc(L(m[0])) + '</b>' + (MOPEN[i] ? '<div class="mute sm" style="margin-top:8px;color:#86EFAC">' + t('Science') + '</div><p style="margin:4px 0 0">' + esc(L(m[1])) + '</p>' : '<div class="mute sm" style="margin-top:6px">' + t('Tap to reveal the science') + '</div>') + '</button>').join('');
  A.mythT = d => { MOPEN[d.i] = !MOPEN[d.i]; N.render(); };

  /* ---- Academy hub ---- */
  V.academy = () => {
    const st = srsState(), D = deck(), due = dueList(D).length, cs = N.S.caseStats || {}, mastered = Object.values(cs).filter(x => x.ok >= 2).length;
    const tiles = [['srs', 'Spaced-repetition deck', due + ' ' + t('Due today')], ['cases', 'Clinical case quiz', mastered + ' / ' + CASES.length + ' ' + t('cases mastered')], ['synquiz', 'Syndrome quiz', SYN.length + ' ' + t('syndromes')], ['syndromes', 'Syndromes A–Z', SYN_CATS.length + ' ' + t('topics')], ['myths', 'Myth vs science', MYTH2.length + ''], ['learn', 'Classic flashcards (English)', '509']];
    return N.header(t('Student Academy')) + DISC() + '<div class="grid2">' + tiles.map(x => '<button class="tile" data-a="go" data-v="' + x[0] + '"><b>' + t(x[1]) + '</b><small>' + esc(x[2]) + '</small></button>').join('') + '</div>' +
      '<div class="card">' + H2(t('Case progress')) + '<p class="sm">' + t('Best score') + ': <b>' + (N.S.caseBest || 0) + ' / ' + CASES.length + '</b> · ' + (N.S.caseRuns || 0) + ' ' + t('attempts') + '</p><div class="row" style="gap:4px">' + CASES.map((c, i) => { const x = cs[i]; return '<span title="' + (i + 1) + '" style="width:18px;height:18px;border-radius:5px;background:' + (!x ? 'rgba(255,255,255,.08)' : x.ok >= 2 ? '#4ADE80' : x.ok ? '#FBBF24' : '#FB7185') + '"></span>'; }).join('') + '</div></div>';
  };

  /* ---- entry points ---- */
  const oldMore = V.more;
  V.more = () => { const html = oldMore(); const add = [['syndromes', 'Syndromes A–Z', SYN.length + ' ' + t('syndromes')], ['academy', 'Student Academy', t('Spaced-repetition deck')]].map(x => '<button class="tile" data-a="go" data-v="' + x[0] + '"><b>' + t(x[1]) + '</b><small>' + esc(x[2]) + '</small></button>').join(''); return html.replace('<div class="grid2" style="margin-top:8px">', '<div class="grid2" style="margin-top:8px">' + add); };
  window.NL_HOME = window.NL_HOME || [];
  window.NL_HOME.push(() => [['syndromes', 'Syndromes A–Z', SYN.length + ' ' + t('syndromes')], ['academy', 'Student Academy', t('Spaced-repetition deck')]]);
})();
