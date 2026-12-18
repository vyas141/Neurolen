/* Neurolen app logic — plain JS, all data stays on this device (IndexedDB) */
{
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const nowLocal = () => { const d = new Date(); return ymd(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const fmt = s => { const d = new Date(s); return isNaN(d) ? esc(s) : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
const ICON = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', track: '<path d="M3 12h4l3-8 4 16 3-8h4"/>', gym: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h6v6H9z"/>',
  pill: '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/><path d="M9.5 8.5l5 6"/>', more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', back: '<path d="M15 18l-6-6 6-6"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
};
const ic = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg>';

/* ---------- state & storage ---------- */
const DEF = () => ({ v: 1, lang: 'en', pin: '', mig: false, active: 'p1', profiles: [{ id: 'p1', name: 'Self', rel: 'Self', med: {} }], logs: [], pills: [], plog: [], scores: [], gym: [], water: {}, notes: [] });
let S = DEF();
const DB = {
  db: null,
  open() { return new Promise(r => { try { const q = indexedDB.open('neurolen', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onsuccess = () => { this.db = q.result; r(); }; q.onerror = () => r(); } catch (e) { r(); } }); },
  get() { return new Promise(r => { if (!this.db) { try { r(JSON.parse(localStorage.getItem(window.NL_DBKEY && window.NL_DBKEY !== 'state' ? 'neurolen:' + window.NL_DBKEY : 'neurolen') || 'null')); } catch (e) { r(null); } return; } try { const q = this.db.transaction('kv').objectStore('kv').get(window.NL_DBKEY || 'state'); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); } catch (e) { r(null); } }); },
  put(v) { try { if (this.db) this.db.transaction('kv', 'readwrite').objectStore('kv').put(v, window.NL_DBKEY || 'state'); else localStorage.setItem(window.NL_DBKEY && window.NL_DBKEY !== 'state' ? 'neurolen:' + window.NL_DBKEY : 'neurolen', JSON.stringify(v)); } catch (e) {} }
};
const save = () => DB.put(JSON.parse(JSON.stringify(S)));
const t = k => (S.lang !== 'en' && I18N[S.lang] && I18N[S.lang][k]) || k;
const cur = () => S.profiles.find(p => p.id === S.active) || S.profiles[0];
const mine = arr => arr.filter(x => x.pid === cur().id);
let unlocked = false;

/* ---------- routing ---------- */
let R = { v: 'home', p: {} }, hist = [];
function go(v, p, noPush) { if (!noPush) hist.push(R); R = { v: v, p: p || {} }; stopLoops(); render(); scrollTo(0, 0); }
function back() { const b = hist.pop() || { v: 'home', p: {} }; R = b; stopLoops(); render(); }
let loops = [];
function stopLoops() { loops.forEach(f => f()); loops = []; }
function toast(m) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
function modal(html) { $('#layer').innerHTML = '<div class="modal" data-a="closeModal"><div class="sheet" data-stop="1">' + html + '</div></div>'; }
function closeModal() { $('#layer').innerHTML = ''; }

function header(title) {
  if (!title) return '<div class="top"><img class="logo" src="logo.png" alt="Neurolen logo"><div class="t"><div class="n">NEUROLEN</div><div class="s">' + t('Your brain, illuminated') + '</div></div>' +
    '<button class="ib" data-a="lang" aria-label="' + t('Language') + '">' + ic('globe') + '</button><button class="ib" data-a="mig" aria-label="' + t('Migraine mode') + '">' + ic('moon') + '</button><button class="ib" data-a="menu" aria-label="' + t('Menu') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>';
  return '<div class="top"><button class="ib" data-a="back" aria-label="' + t('Back') + '">' + ic('back') + '</button><div class="t"><div class="n" style="letter-spacing:0;font-size:20px">' + esc(t(title)) + '</div><div class="s">' + esc(cur().name) + '</div></div><button class="ib" data-a="menu" aria-label="' + t('Menu') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>';
}
function nav() {
  const items = [['home', 'Home', 'home'], ['track', 'Track', 'track'], ['gym', 'Gym', 'gym'], ['pills', 'Pills', 'pill'], ['more', 'More', 'more']];
  const top = { cond: 'track', scale: 'more', scales: 'more', game: 'gym' }[R.v] || R.v;
  $('#nav').innerHTML = items.map(i => '<button data-a="go" data-v="' + i[0] + '" class="' + (top === i[0] ? 'on' : '') + '">' + ic(i[2]) + t(i[1]) + '</button>').join('');
  $('#nav').style.display = (S.pin && !unlocked) ? 'none' : 'flex';
}
function render() {
  document.body.classList.toggle('mig', !!S.mig);
  document.documentElement.lang = S.lang; document.documentElement.dir = (window.NL_RTL || []).includes(S.lang) ? 'rtl' : 'ltr';
  if (S.pin && !unlocked) { $('#app').innerHTML = lockView(); nav(); return; }
  const v = V[R.v] || V.home;
  $('#app').innerHTML = v(R.p);
  nav();
  if (AFTER[R.v]) AFTER[R.v](R.p);
}

/* ---------- 3D brain ---------- */
let BRAINDATA = null;
function brainData(cb) { if (BRAINDATA) return cb(BRAINDATA); setTimeout(() => { BRAINDATA = nlBuildBrain(); cb(BRAINDATA); }, 20); }
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function mountBrain(cv, cap, opts) {
  if (!cv) return null;
  const st = { ry: 1.2, rx: 0.18, z: 1, zoom: 1, spin: !reduced(), drag: null, tt: 0, last: 0, target: null };
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, img = ctx.createImageData(W, H), zb = new Float32Array(W * H);
  let raf = 0, alive = true;
  ctx.fillStyle = '#7DD3FC'; ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Building 3D brain…', W / 2, H / 2);
  function frame(ts) {
    if (!alive) return; raf = requestAnimationFrame(frame);
    if (!BRAINDATA) return;
    const dt = st.last ? Math.min(0.05, (ts - st.last) / 1000) : 0; st.last = ts;
    if (!reduced()) st.tt += dt;
    if (st.spin && !st.drag && !reduced()) st.ry += dt * 0.45;
    if (st.target) { st.ry += (st.target.ry - st.ry) * 0.08; st.rx += (st.target.rx - st.rx) * 0.08; if (Math.abs(st.target.ry - st.ry) < 0.003 && Math.abs(st.target.rx - st.rx) < 0.003) st.target = null; }
    st.z += (st.zoom - st.z) * 0.12;
    const sp = nlRender(BRAINDATA, img, zb, W, H, st.ry, st.rx, st.z, reduced() ? 1 : st.tt);
    ctx.putImageData(img, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < sp.length; i++) {
      const s = sp[i];
      for (let j = i + 1; j < sp.length; j++) { const o = sp[j], d = Math.hypot(o[0] - s[0], o[1] - s[1]); if (d < 110) { ctx.strokeStyle = 'rgba(186,230,253,' + (0.5 * Math.min(s[2], o[2])) + ')'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.quadraticCurveTo((s[0] + o[0]) / 2, (s[1] + o[1]) / 2 - 18, o[0], o[1]); ctx.stroke(); } }
      const g = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], 16); g.addColorStop(0, 'rgba(255,255,255,' + s[2] + ')'); g.addColorStop(0.3, 'rgba(125,211,252,' + (0.7 * s[2]) + ')'); g.addColorStop(1, 'rgba(139,92,246,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s[0], s[1], 16, 0, 6.2832); ctx.fill();
    }
    ctx.restore();
  }
  brainData(() => { if (alive) raf = requestAnimationFrame(frame); });
  cv.addEventListener('pointerdown', e => { st.drag = { x: e.clientX, y: e.clientY }; st.target = null; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (!st.drag) return; st.ry += (e.clientX - st.drag.x) * 0.012; st.rx = Math.max(-1.3, Math.min(1.3, st.rx + (e.clientY - st.drag.y) * 0.01)); st.drag = { x: e.clientX, y: e.clientY }; });
  const up = () => { st.drag = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  loops.push(() => { alive = false; cancelAnimationFrame(raf); });
  return {
    st: st,
    toggleSpin() { st.spin = !st.spin; return st.spin; },
    toggleZoom() { st.zoom = st.zoom > 1 ? 1 : 1.35; return st.zoom > 1; },
    view(ry, rx) { const base = Math.round((st.ry - ry) / 6.2832) * 6.2832; st.target = { ry: ry + base, rx: rx }; st.spin = false; }
  };
}
let BR = null, inspectI = -1;

/* ---------- views ---------- */
const V = {}, AFTER = {};
function tile(c) { return '<button class="tile" data-a="cond" data-id="' + c.id + '"><span class="dot" style="background:linear-gradient(135deg,' + c.c[0] + ',' + c.c[1] + ')"></span><b>' + esc(t(c.name)) + '</b><small>' + lastLogText(c.id) + '</small></button>'; }
function lastLogText(id) { const l = mine(S.logs).filter(x => x.type === id); return l.length ? l.length + ' ' + t('entries') + ' · ' + fmt(l[l.length - 1].at).split(' ').slice(0, 2).join(' ') : t('Tap to log'); }

function todayHealth() {
  const p = cur().id, d = today(), parts = [];
  const sched = S.pills.filter(x => x.pid === p).reduce((a, x) => a + x.times.length, 0);
  const taken = S.plog.filter(x => x.pid === p && x.date === d && x.st === 'taken').length;
  if (sched) parts.push(Math.min(1, taken / sched));
  const w = (S.water[p] || {})[d] || 0; if (w) parts.push(Math.min(1, w / 2500));
  const sl = mine(S.logs).filter(x => x.type === 'sleep').pop(); let sh = null;
  if (sl) { sh = sleepHours(sl.d); if (sh != null) parts.push(Math.max(0, 1 - Math.abs(8 - sh) / 5)); }
  const md = mine(S.logs).filter(x => x.type === 'mood' && x.at.slice(0, 10) === d).pop(); if (md) parts.push(md.d.m / 5);
  const score = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100) : null;
  return { score: score, sched: sched, taken: taken, w: w, sh: sh, mood: md ? md.d.m : null };
}
function sleepHours(d) { if (!d.bed || !d.wake) return null; const [a, b] = d.bed.split(':').map(Number), [c, e] = d.wake.split(':').map(Number); let m = (c * 60 + e) - (a * 60 + b); if (m <= 0) m += 1440; return Math.round(m / 6) / 10; }

V.home = () => {
  const h = todayHealth(), deg = h.score == null ? 0 : h.score * 2.64;
  const moods = ['Low', 'Down', 'Okay', 'Good', 'Great'];
  return header() +
  '<div class="row" style="margin-top:4px">' + S.profiles.map(p => '<button class="chip ' + (p.id === S.active ? 'on' : '') + '" data-a="prof" data-id="' + p.id + '">' + esc(p.name) + '</button>').join('') + '<button class="chip" data-a="go" data-v="profiles" aria-label="Manage profiles">+ ' + t('Family') + '</button></div>' +
  '<section class="hero" style="margin-top:12px"><div class="lab">LIVE 3D BRAIN</div><div class="live"><i></i>' + t('Synapses firing') + '</div><canvas id="brain" width="510" height="450" role="img" aria-label="Interactive 3D brain, drag to rotate"></canvas><div class="cap" id="cap">' + t('Drag to rotate 360°') + '</div>' +
  '<div class="ctl"><button class="btn" data-a="spin">360°</button><button class="btn" data-a="zoom">' + t('Zoom') + '</button><button class="btn p" data-a="inspect">' + t('Inspect') + '</button></div></section>' +
  '<div class="card"><div class="row" style="justify-content:space-between"><h2 style="font-size:17px">' + t('Daily brain health') + '</h2><span class="mute sm">' + t('Today') + '</span></div>' +
  '<div class="row" style="margin-top:10px;flex-wrap:nowrap;gap:14px"><div style="position:relative;width:96px;height:96px;flex:none"><svg viewBox="0 0 100 100" width="96" height="96" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22D3EE"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8"/><circle cx="50" cy="50" r="42" fill="none" stroke="url(#hg)" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + deg + ' 264" transform="rotate(-90 50 50)"/></svg><div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="big" style="font-size:26px">' + (h.score == null ? '—' : h.score) + '</div><div class="mute" style="font-size:11px">' + t('score') + '</div></div></div></div>' +
  '<div class="grid2" style="flex:1"><button class="tile" style="min-height:64px" data-a="go" data-v="pills"><small>' + t('Meds') + '</small><b>' + (h.sched ? h.taken + ' / ' + h.sched : t('Add')) + '</b></button><button class="tile" style="min-height:64px" data-a="water"><small>' + t('Water') + ' +250 ml</small><b>' + (h.w / 1000).toFixed(2) + ' L</b></button>' +
  '<button class="tile" style="min-height:64px" data-a="cond" data-id="sleep"><small>' + t('Sleep') + '</small><b>' + (h.sh == null ? t('Log') : h.sh + ' h') + '</b></button><div class="tile" style="min-height:64px"><small>' + t('Mood') + '</small><b>' + (h.mood ? t(moods[h.mood - 1]) : '—') + '</b></div></div></div>' +
  '<div class="row" style="margin-top:10px;gap:6px">' + moods.map((m, i) => '<button class="chip" data-a="mood" data-m="' + (i + 1) + '">' + t(m) + '</button>').join('') + '</div><p class="mute sm" style="margin:8px 0 0">' + t('Score averages today’s medicines, water, last sleep and mood.') + '</p></div>' +
  '<div class="sec"><h2>' + t('Emergency') + '</h2><div class="grid2">' +
  '<button class="tile" data-a="go" data-v="sos" style="border:0;background:linear-gradient(160deg,#FF3B5C,#9F1239);color:#fff;box-shadow:0 0 26px rgba(255,59,92,.4)"><b class="big" style="font-size:22px">SOS</b><small style="color:#FFE4E6">' + t('Stroke check') + ' · BE-FAST</small></button>' +
  '<button class="tile" data-a="go" data-v="seizure" style="border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.1)"><b style="color:#FDE68A">' + t('Seizure timer') + '</b><small>' + t('Live timer + first aid') + '</small></button>' +
  '<button class="tile" data-a="go" data-v="medid"><b>' + t('Medical ID') + '</b><small>' + t('Blood group, meds, allergies') + '</small></button>' +
  '<button class="tile" data-a="go" data-v="flags" style="border-color:rgba(167,139,250,.45)"><b>' + t('Red flags') + '</b><small>' + t('Meningitis, head injury, spine') + '</small></button></div></div>' +
  '<div class="sec"><div class="row" style="justify-content:space-between"><h2>' + t('My trackers') + '</h2><button class="btn sm" data-a="go" data-v="track">' + t('All 15') + '</button></div><div class="grid3" style="margin-top:8px">' + CONDITIONS.slice(0, 6).map(tile).join('') + '</div></div>' +
  '<div class="sec"><div class="grid2"><button class="tile" data-a="go" data-v="scales"><b>' + t('Scales') + '</b><small>' + SCALES.length + ' ' + t('coded scales and tests') + '</small></button><button class="tile" data-a="go" data-v="insights"><b>' + t('Insights') + '</b><small>' + t('Patterns & triggers') + '</small></button><button class="tile" data-a="go" data-v="report"><b>' + t('Doctor report') + '</b><small>PDF, WhatsApp, QR</small></button><button class="tile" data-a="go" data-v="atlas"><b>' + t('Brain atlas') + '</b><small>' + t('Regions, nerves, scans') + '</small></button></div></div>' +
  '<div class="sec"><h2>' + t('Explore') + '</h2><div class="grid2">' + [['neuron', 'Neuron & synapse', 'Firing, myelin, ANS'], ['vision', 'Vision simulators', 'Fields, diplopia, pupils'], ['derm', 'Dermatomes & nerves', 'Body map, myotomes'], ['localize', 'Lesion localiser', 'Symptoms → level']].map(x => '<button class="tile" data-a="go" data-v="' + x[0] + '"><b>' + t(x[1]) + '</b><small>' + t(x[2]) + '</small></button>').join('') + '</div></div>' +
  '<button class="card" data-a="go" data-v="assistant" style="width:100%;text-align:left;display:flex;gap:12px;align-items:center;border:1px solid rgba(139,92,246,.5)"><span style="width:40px;height:40px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 35%,#67E8F9,#6D28D9);box-shadow:0 0 16px rgba(103,232,249,.6)"></span><span style="flex:1"><b>' + t('Ask Neuro-Assistant') + '</b><br><span class="mute sm">' + t('Explanations & report helper — not a diagnosis') + '</span></span></button>';
};
AFTER.home = () => { BR = mountBrain($('#brain')); inspectI = -1; };

/* emergency */
const BEFAST = [['B', 'Balance', 'Sudden loss of balance or dizziness?'], ['E', 'Eyes', 'Sudden vision loss or double vision?'], ['F', 'Face', 'Ask them to smile. Does one side droop?'], ['A', 'Arms', 'Raise both arms. Does one drift down?'], ['S', 'Speech', 'Repeat a simple sentence. Slurred or strange?'], ['T', 'Time', 'Any yes above? Note the time and call 108.']];
V.sos = p => {
  const yes = p.yes || {}, any = Object.keys(yes).some(k => yes[k]);
  const sos = (cur().med.sos || []).filter(c => c.phone);
  return header('Emergency') +
  '<div style="text-align:center;margin-top:10px"><a href="tel:108" style="display:inline-grid;place-items:center;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF6B85,#E11D48 55%,#881337);box-shadow:0 0 50px rgba(255,59,92,.65);color:#fff;text-decoration:none"><span><span class="big" style="font-size:44px;display:block">SOS</span>' + t('Call 108') + '</span></a>' +
  '<p class="sm" style="color:#FDA4AF">' + t('Ambulance 108 · Emergency 112. If the call button does not open your dialer, dial the number yourself.') + '</p></div>' +
  '<div class="card warn"><h2 style="font-size:17px">' + t('BE-FAST stroke check') + '</h2><div class="list">' + BEFAST.map(b => '<div class="li"><span class="big" style="font-size:24px;color:#FB7185;width:28px">' + b[0] + '</span><div class="g"><b>' + t(b[1]) + '</b><div class="mute sm">' + t(b[2]) + '</div></div>' + (b[0] === 'T' ? '' : '<button class="chip ' + (yes[b[0]] ? 'on' : '') + '" data-a="befast" data-k="' + b[0] + '">' + (yes[b[0]] ? t('Yes') : t('No')) + '</button>') + '</div>').join('') + '</div>' +
  (any ? '<div class="alert"><b>' + t('Possible stroke. Call 108 now.') + '</b> ' + t('Clot treatment works best very early, often within 4.5 hours. Do not give food, water or tablets.') + ' ' + (p.at ? t('Time noted') + ': <b>' + esc(p.at) + '</b>' : '<button class="btn r sm" data-a="notetime" style="margin-top:8px">' + t('Note the time now') + '</button>') + '</div>' : '') + '</div>' +
  (sos.length ? '<div class="card"><h2 style="font-size:17px">' + t('SOS contacts') + '</h2><div class="list">' + sos.map(c => '<a class="li" href="tel:' + esc(c.phone) + '" style="color:inherit;text-decoration:none"><div class="g"><b>' + esc(c.name) + '</b><div class="mute sm">' + esc(c.phone) + '</div></div>Call</a>').join('') + '</div></div>' : '<div class="card"><p class="mute sm" style="margin:0">' + t('Add SOS contacts in Medical ID so they show here.') + '</p><button class="btn sm" data-a="go" data-v="medid" style="margin-top:8px">' + t('Open Medical ID') + '</button></div>') +
  '<div class="card"><button class="btn p" data-a="copySOS" style="width:100%">' + t('Copy emergency message with Medical ID') + '</button></div>';
};
let SZ = { start: 0, acc: 0, run: false };
V.seizure = () => header('Seizure timer') +
  '<div class="card" style="border-color:rgba(251,191,36,.5);background:linear-gradient(160deg,rgba(251,191,36,.14),rgba(251,191,36,.03));text-align:center"><div id="szt" class="big" style="font-size:72px;color:#FDE68A;text-shadow:0 0 24px rgba(251,191,36,.5)">00:00</div><div class="bar" style="margin:6px 0 12px"><i id="szb" style="width:0%;background:linear-gradient(90deg,#FBBF24,#F97316)"></i></div><div id="sza"></div>' +
  '<div class="row" style="justify-content:center"><button class="btn p" data-a="szToggle" id="szbtn">' + (SZ.run ? t('Stop') : t('Start')) + '</button><button class="btn" data-a="szReset">' + t('Reset') + '</button><button class="btn" data-a="szSave">' + t('Save to epilepsy log') + '</button></div></div>' +
  '<div class="card"><h2 style="font-size:17px">' + t('First aid, step by step') + '</h2><ol>' + SEIZURE_STEPS.map(s => '<li>' + t(s) + '</li>').join('') + '</ol><p class="sm mute">' + t('Give rescue medicine only as your doctor prescribed.') + '</p></div>' +
  '<div class="card warn"><h2 style="font-size:17px">' + t('Call 108 if') + '</h2><ul>' + SEIZURE_CALL.map(s => '<li>' + t(s) + '</li>').join('') + '</ul><a class="btn r" href="tel:108" style="display:inline-grid;place-items:center;text-decoration:none">' + t('Call 108') + '</a></div>';
AFTER.seizure = () => {
  let alive = true;
  const tick = () => { if (!alive) return; const ms = SZ.acc + (SZ.run ? Date.now() - SZ.start : 0), s = Math.floor(ms / 1000); const el = $('#szt'); if (!el) return; el.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60); $('#szb').style.width = Math.min(100, s / 3) + '%'; $('#sza').innerHTML = s >= 300 ? '<div class="alert"><b>' + t('Over 5 minutes — call 108 now') + '</b> ' + t('and give rescue medicine if prescribed.') + '</div>' : ''; setTimeout(tick, 250); };
  tick(); loops.push(() => { alive = false; });
};
V.flags = () => header('Red flags') + '<p class="mute sm">' + t('Any of these means emergency care now — call 108 or go to the nearest hospital.') + '</p>' + REDFLAGS.map(r => '<div class="card warn"><h2 style="font-size:17px">' + t(r.t) + '</h2><ul>' + r.x.map(x => '<li>' + t(x) + '</li>').join('') + '</ul></div>').join('') + '<a class="btn r" href="tel:108" style="display:grid;place-items:center;text-decoration:none;margin-top:14px">' + t('Call 108') + '</a>';

V.medid = p => {
  const m = cur().med, sos = m.sos || [];
  if (!p.edit) return header('Medical ID') +
    '<div class="card" style="background:linear-gradient(135deg,#0B1030,#160B33);border-color:rgba(34,211,238,.4)"><div class="row"><img src="logo.png" alt="" width="40" height="40" style="border-radius:50%"><div style="flex:1"><div class="big" style="font-size:20px">' + esc(cur().name) + '</div><div class="mute sm">' + t('Emergency Medical ID') + '</div></div><div class="big" style="font-size:28px;color:#FB7185">' + esc(m.blood || '—') + '</div></div>' +
    [['Conditions', m.cond], ['Medicines', m.meds], ['Allergies', m.allergy], ['Doctor', [m.doc, m.docPh].filter(Boolean).join(' · ')], ['Notes', m.note]].map(r => '<div style="margin-top:10px"><div class="mute sm">' + t(r[0]) + '</div><div>' + (esc(r[1]) || '<span class="mute">' + t('Not added') + '</span>') + '</div></div>').join('') +
    '<div style="margin-top:10px"><div class="mute sm">' + t('SOS contacts') + '</div>' + (sos.filter(c => c.name).map(c => '<div>' + esc(c.name) + ' · <a href="tel:' + esc(c.phone) + '">' + esc(c.phone) + '</a></div>').join('') || '<span class="mute">' + t('Not added') + '</span>') + '</div></div>' +
    '<button class="btn p" data-a="go" data-v="medid" data-edit="1" style="width:100%;margin-top:14px">' + t('Edit Medical ID') + '</button>';
  const f = (id, l, v, ph) => '<label for="' + id + '">' + l + '</label><input id="' + id + '" value="' + esc(v) + '" placeholder="' + (ph || '') + '">';
  return header('Edit Medical ID') + '<form class="card" id="medf">' +
    '<label for="m_blood">Blood group</label><select id="m_blood">' + ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(b => '<option ' + (m.blood === b ? 'selected' : '') + '>' + b + '</option>').join('') + '</select>' +
    f('m_cond', 'Conditions', m.cond, 'e.g. Epilepsy, Migraine') + f('m_meds', 'Medicines', m.meds) + f('m_allergy', 'Allergies', m.allergy) + f('m_doc', 'Doctor name', m.doc) + f('m_docPh', 'Doctor phone', m.docPh) + f('m_note', 'Other notes', m.note) +
    [0, 1, 2].map(i => f('m_sn' + i, 'SOS contact ' + (i + 1) + ' name', (sos[i] || {}).name) + f('m_sp' + i, 'SOS contact ' + (i + 1) + ' phone', (sos[i] || {}).phone)).join('') +
    '<button class="btn p" type="submit" style="width:100%;margin-top:14px">' + t('Save') + '</button></form>';
};

/* trackers */
V.track = () => header(t('My trackers')) + '<p class="mute sm">' + t('15 neurology trackers. Every entry stays on this phone.') + '</p><div class="grid2">' + CONDITIONS.map(tile).join('') + '</div>';
function field(f) {
  const id = 'f_' + f.k;
  if (f.t === 'range') return '<label for="' + id + '">' + t(f.l) + ': <b id="' + id + '_v">5</b>/10</label><input type="range" id="' + id + '" min="0" max="10" value="5" data-out="' + id + '_v">';
  if (f.t === 'select') return '<label for="' + id + '">' + t(f.l) + '</label><select id="' + id + '">' + f.o.map(o => '<option value="' + esc(o) + '">' + esc(t(o)) + '</option>').join('') + '</select>';
  if (f.t === 'bool') return '<label style="display:flex;gap:10px;align-items:center;color:var(--ink)"><input type="checkbox" id="' + id + '">' + t(f.l) + '</label>';
  if (f.t === 'multi') return '<label>' + t(f.l) + '</label><div class="row" id="' + id + '">' + f.o.map(o => '<button type="button" class="chip" data-a="tog" data-val="' + esc(o) + '">' + esc(t(o)) + '</button>').join('') + '</div>';
  return '<label for="' + id + '">' + t(f.l) + '</label><input id="' + id + '" type="' + (f.t === 'number' ? 'number' : f.t === 'time' ? 'time' : 'text') + '"' + (f.t === 'number' ? ' inputmode="decimal"' : '') + '>';
}
function readForm(fs) {
  const d = {};
  fs.forEach(f => { const el = $('#f_' + f.k); if (!el) return; if (f.t === 'bool') d[f.k] = el.checked; else if (f.t === 'multi') d[f.k] = [...el.querySelectorAll('.chip.on')].map(b => b.dataset.val); else if (f.t === 'range' || f.t === 'number') d[f.k] = el.value === '' ? null : Number(el.value); else d[f.k] = el.value; });
  return d;
}
function describe(c, d) {
  return c.f.map(f => { const v = d[f.k]; if (v == null || v === '' || v === false || (Array.isArray(v) && !v.length)) return ''; return '<span class="mute">' + esc(t(f.l).split(' (')[0]) + ':</span> ' + (v === true ? t('Yes') : esc(Array.isArray(v) ? v.map(t).join(', ') : t(v))); }).filter(Boolean).join(' · ');
}
function condAlerts(id, d) {
  const out = [];
  if (id === 'infection' && d.fever && (d.ha || d.neck || d.conf || d.rash)) out.push('Fever with these signs can be meningitis or encephalitis. Go to hospital now / call 108.');
  if (id === 'spine' && d.bb) out.push('New bladder or bowel change with back pain can be cauda equina syndrome — emergency, same day.');
  if (id === 'eyes' && (d.loss || d.dbl)) out.push('Sudden vision loss or new double vision needs urgent same-day care; with face/arm weakness call 108.');
  if (id === 'ms' && d.newsym) out.push(d.heat ? 'Symptoms that came with heat often settle on cooling (Uhthoff). If they last over 24 hours after cooling, tell your neurologist.' : 'A new symptom lasting over 24 hours may be a relapse — contact your neurologist.');
  if (id === 'epilepsy' && d.sec >= 300) out.push('Seizures over 5 minutes need emergency care.');
  if (id === 'peds' && d.fs) out.push('Febrile seizure plan: time it, lay the child on their side, nothing in mouth. Call 108 if over 5 minutes, first ever, or child does not wake normally.');
  if (id === 'peds' && d.temp >= 38) out.push('Fever: keep the child cool and hydrated; give fever medicine only at the label or doctor dose.');
  if (id === 'concussion' && d.sym >= 6) out.push('Symptoms are high — stay at or drop back one stage.');
  return out;
}
V.cond = p => {
  const c = CONDITIONS.find(x => x.id === p.id), logs = mine(S.logs).filter(x => x.type === c.id);
  let extra = '';
  if (c.id === 'migraine') {
    const pk = new Set(logs.filter(l => l.d.pk && l.at.slice(0, 10) >= daysAgo(30)).map(l => l.at.slice(0, 10))).size;
    extra += pk >= 10 ? '<div class="alert">Painkillers on ' + pk + ' days in the last 30. Using them on 10 or more days a month can cause medication-overuse headache — talk to your doctor.</div>' : '<p class="mute sm">Painkiller days in last 30: <b>' + pk + '</b> (keep under 10).</p>';
  }
  if (c.id === 'sleep' && logs.length) { const l = logs[logs.length - 1].d, h = sleepHours(l); if (h) { const eff = Math.max(0, Math.round((h * 60 - (l.lat || 0) - (l.awk || 0) * 10) / (h * 60) * 100)); extra += '<p class="sm">Last night: <b>' + h + ' h</b> in bed · estimated sleep efficiency <b>' + eff + '%</b> (85%+ is good).</p>'; } }
  const num = c.f.find(f => f.t === 'range');
  const chart = num ? chartHTML(logs.map(l => ({ at: l.at, v: l.d[num.k] })), 10, num.l) : '';
  const tools = (c.tools || []).map(tl => '<button class="btn sm" data-a="tool" data-t="' + tl + '">' + t({ spiral: 'Archimedes spiral test', tap: 'Finger-tap speed test', epley: 'Epley · Semont · Brandt-Daroff', ground: '5-4-3-2-1 grounding', circadian: 'Circadian reset planner', orient: 'Orientation board', hc: 'Head circumference trend' }[tl]) + '</button>').join('');
  return header(c.name) + '<p class="mute sm">' + t(c.about) + '</p>' + extra + (tools ? '<div class="row" style="margin-top:8px">' + tools + '</div>' : '') +
    '<form class="card" id="condf" data-id="' + c.id + '"><h2 style="font-size:17px">' + t('New entry') + '</h2><label for="f_at">' + t('When') + '</label><input type="datetime-local" id="f_at" value="' + nowLocal() + '">' + c.f.map(field).join('') + '<label for="f_note">' + t('Notes') + '</label><input id="f_note"><button class="btn p" type="submit" style="width:100%;margin-top:14px">' + t('Save') + '</button><div id="calert"></div></form>' +
    (chart ? '<div class="card">' + chart + '</div>' : '') +
    '<div class="card"><h2 style="font-size:17px">' + t('History') + ' (' + logs.length + ')</h2><div class="list">' + (logs.slice(-15).reverse().map(l => '<div class="li"><div class="g"><b class="sm">' + fmt(l.at) + '</b><div class="sm">' + (describe(c, l.d) || '<span class="mute">—</span>') + (l.note ? ' · ' + esc(l.note) : '') + '</div></div><button class="btn sm" data-a="dellog" data-id="' + l.id + '" aria-label="Delete entry">✕</button></div>').join('') || '<p class="mute sm">' + t('No entries yet.') + '</p>') + '</div></div>';
};
function chartHTML(pts, max, label) {
  const by = {}; pts.forEach(p => { if (p.v != null) by[p.at.slice(0, 10)] = p.v; });
  const days = []; for (let i = 13; i >= 0; i--) days.push(daysAgo(i));
  if (!Object.keys(by).length) return '';
  return '<h2 style="font-size:15px">' + esc(t(label)) + ' · ' + t('last 14 days') + '</h2><div class="chart">' + days.map(d => '<i title="' + d + '" style="height:' + (by[d] == null ? 0 : Math.max(4, by[d] / max * 100)) + '%;opacity:' + (by[d] == null ? 0.15 : 1) + '"></i>').join('') + '</div><div class="row mute" style="justify-content:space-between;font-size:12px"><span>' + days[0].slice(5) + '</span><span>' + t('Today') + '</span></div>';
}

/* tools */
function toolView(tl) {
  const x3 = toolView3(tl); if (x3) return x3;
  if (tl === 'spiral') return '<h2 style="font-size:18px">Archimedes spiral test</h2><p class="mute sm">Trace the faint spiral from the centre outward with one finger, without lifting.</p><canvas id="spc" width="600" height="600" style="width:100%;aspect-ratio:1;background:#05071a;border-radius:18px;touch-action:none"></canvas><div id="spr" class="sm" style="margin-top:8px"></div><div class="row" style="margin-top:10px"><button class="btn" data-a="spClear">Clear</button><button class="btn p" data-a="spSave">Save result</button></div>';
  if (tl === 'tap') return '<h2 style="font-size:18px">Finger-tap speed test</h2><p class="mute sm">Tap the two pads one after the other as fast as you can for 10 seconds.</p><div class="row" style="flex-wrap:nowrap;margin-top:10px"><button class="btn" data-a="tapPad" data-s="L" style="flex:1;height:120px;font-size:20px">Left</button><button class="btn" data-a="tapPad" data-s="R" style="flex:1;height:120px;font-size:20px">Right</button></div><div id="tapr" class="big" style="text-align:center;font-size:28px;margin-top:10px">Tap to start</div>';
  if (tl === 'epley') return '<h2 style="font-size:18px">Repositioning manoeuvres</h2><p class="mute sm">Only for BPPV confirmed by a doctor. Have someone with you. Stop if you have neck problems.</p>' +
    [['Epley (right ear)', ['Sit on bed, turn head 45° to the right.', 'Lie back quickly, head hanging slightly over edge. Hold 30–60 s.', 'Turn head 90° to the left. Hold 30–60 s.', 'Roll onto left side, nose pointing down. Hold 30–60 s.', 'Sit up slowly.']], ['Semont (right ear)', ['Sit on the edge of the bed, turn head 45° to the left.', 'Drop quickly onto your right side. Hold 60 s.', 'In one quick move swing to the left side without turning the head. Hold 60 s.', 'Sit up slowly.']], ['Brandt-Daroff (home exercise)', ['Sit, turn head 45° left, lie on right side 30 s.', 'Sit up 30 s.', 'Turn head 45° right, lie on left side 30 s.', 'Sit up. Repeat 5 times, 3 sessions a day.']]].map(m => '<div class="card"><b>' + m[0] + '</b><ol>' + m[1].map(s => '<li>' + s + '</li>').join('') + '</ol></div>').join('') + '<p class="mute sm">For the left ear use the mirror image.</p>';
  if (tl === 'ground') return '<h2 style="font-size:18px">5-4-3-2-1 grounding</h2><ol><li>Name <b>5</b> things you can see.</li><li>Notice <b>4</b> things you can feel.</li><li>Listen for <b>3</b> sounds.</li><li>Find <b>2</b> smells.</li><li>Notice <b>1</b> taste.</li></ol><p class="mute sm">Then breathe slowly: in 4, out 6, five times.</p>';
}
let SP = null;
function mountSpiral() {
  const cv = $('#spc'); if (!cv) return; const ctx = cv.getContext('2d'); SP = { pts: [], down: false };
  const guide = () => { ctx.clearRect(0, 0, 600, 600); ctx.strokeStyle = 'rgba(125,211,252,.25)'; ctx.lineWidth = 10; ctx.beginPath(); for (let a = 0; a < 6 * Math.PI; a += 0.05) { const r = 14 * a; ctx.lineTo(300 + r * Math.cos(a), 300 + r * Math.sin(a)); } ctx.stroke(); };
  guide(); SP.guide = guide;
  const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * 600 / b.width, (e.clientY - b.top) * 600 / b.height]; };
  cv.addEventListener('pointerdown', e => { SP.down = true; SP.pts = []; guide(); SP.pts.push(pos(e)); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (!SP.down) return; const p = pos(e), l = SP.pts[SP.pts.length - 1]; SP.pts.push(p); ctx.strokeStyle = '#A78BFA'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); });
  cv.addEventListener('pointerup', () => { SP.down = false; const r = spiralScore(SP.pts); $('#spr').innerHTML = r == null ? 'Draw a longer spiral.' : 'Steadiness score: <b>' + r + '/100</b> (higher is smoother). Compare with your own past results.'; SP.score = r; });
}
function spiralScore(pts) {
  if (pts.length < 40) return null;
  let th = 0, prev = null, xs = [];
  pts.forEach(p => { const a = Math.atan2(p[1] - 300, p[0] - 300), r = Math.hypot(p[0] - 300, p[1] - 300); if (prev != null) { let d = a - prev; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; th += d; } prev = a; xs.push([Math.abs(th), r]); });
  let num = 0, den = 0; xs.forEach(x => { num += x[0] * x[1]; den += x[0] * x[0]; }); if (!den) return null; const b = num / den;
  let err = 0, jit = 0; xs.forEach((x, i) => { err += Math.abs(x[1] - b * x[0]); if (i > 1) jit += Math.abs(xs[i][1] - 2 * xs[i - 1][1] + xs[i - 2][1]); });
  const rmax = Math.max.apply(null, xs.map(x => x[1])) || 1;
  return Math.max(0, Math.min(100, Math.round(100 - (err / xs.length) / rmax * 250 - (jit / xs.length) * 6)));
}
let TAP = null;

/* scales */
const SGROUPS = ['Headache', 'Sleep', 'Stroke & critical', 'Cognition, pain & mood'];
V.scales = () => header(t('Scales')) + '<p class="mute sm">' + SCALES.length + ' ' + t('coded scales and tests') + '</p>' + SGROUPS.map(g => '<div class="sec"><h2>' + t(g) + '</h2><div class="list">' + SCALES.filter(s => s.group === g).map(s => { const last = mine(S.scores).filter(x => x.sid === s.id).pop(); return '<button class="li" data-a="scale" data-id="' + s.id + '" style="text-align:left"><div class="g"><b>' + s.name + '</b><div class="mute sm">' + (last ? t('Last') + ': ' + esc(last.score) + ' · ' + esc(t(last.band)) + ' · ' + fmt(last.at) : t('Not taken yet')) + '</div></div>›</button>'; }).join('') + '</div></div>').join('');
V.scale = p => {
  const s = SCALES.find(x => x.id === p.id);
  if (s.custom) return header(s.name) + '<p class="mute sm">' + t(s.about) + '</p><div id="cust"></div>';
  if (s.entry) return header(s.name) + '<div class="card"><p class="sm" style="margin-top:0">' + t(s.src) + '</p><form id="scf" data-id="' + s.id + '"><label for="se_v">' + t('Total score') + ' (' + s.entry[0] + '–' + s.entry[1] + ')</label><input id="se_v" type="number" inputmode="numeric" min="' + s.entry[0] + '" max="' + s.entry[1] + '"><div id="scres" style="margin-top:10px"></div><button class="btn p" type="submit" style="width:100%;margin-top:12px">' + t('Save') + '</button></form></div>' + bandTable(s);
  const items = s.items || s.q.map(q => ({ l: q, o: s.opts.map((o, i) => [i, o]) }));
  const compact = s.opts && s.opts.length > 5;
  return header(s.name) + '<p class="mute sm">' + t(s.about) + '</p>' + (S.lang !== 'en' && !s.items ? '<p class="mute sm">' + t('Validated questionnaire wording is shown in English; a translated helper line is shown under each item.') + '</p>' : '') + '<form id="scf" data-id="' + s.id + '">' + items.map((it, i) => '<div class="card" style="margin-top:10px"><b class="sm">' + (i + 1) + '. ' + esc(it.l) + '</b>' + (t(it.l) !== it.l ? '<div class="mute sm">' + esc(t(it.l)) + '</div>' : '') + (compact ? '<div class="row" style="margin-top:8px;gap:6px">' + it.o.map(o => '<label class="chip" style="margin:0;display:inline-flex;align-items:center;gap:4px;color:var(--ink)"><input type="radio" name="q' + i + '" value="' + o[0] + '" style="width:18px;min-height:18px;height:18px">' + esc(t(o[1])) + '</label>').join('') + '</div>' : '<div class="list">' + it.o.map(o => '<label class="li" style="margin:0;color:var(--ink)"><input type="radio" name="q' + i + '" value="' + o[0] + '" style="width:22px;min-height:22px"> ' + esc(t(o[1])) + (s.items ? ' <span class="mute">(' + o[0] + ')</span>' : '') + '</label>').join('') + '</div>') + '</div>').join('') +
    '<div id="scres" class="card" style="position:sticky;bottom:86px;background:#0A0D24"></div><button class="btn p" type="submit" style="width:100%;margin-top:10px">' + t('Save') + '</button></form>' + bandTable(s) + '<p class="mute sm">' + t('Scales support conversations with your doctor; they are not a diagnosis.') + '</p>';
};
function bandTable(s) { return s.bands ? '<div class="card"><b class="sm">' + t('Score bands') + '</b><div class="list">' + s.bands.map((b, i) => '<div class="li sm"><span class="g">' + esc(t(b[1])) + '</span><b>' + (i ? s.bands[i - 1][0] + 1 : (s.entry ? s.entry[0] : 0)) + '–' + b[0] + '</b></div>').join('') + '</div></div>' : ''; }
function bandFor(s, sum) { if (!s.bands) return sum + ' / ' + s.max + (s.id === 'four' ? ' · lower = less responsive' : ''); return (s.bands.find(b => sum <= b[0]) || s.bands[s.bands.length - 1])[1]; }
function scaleCalc(id) {
  const s = SCALES.find(x => x.id === id);
  if (s.entry) { const el = $('#se_v'), v = el && el.value !== '' ? Number(el.value) : null; const ok = v != null && v >= s.entry[0] && v <= s.entry[1]; return { sum: v, done: ok ? 1 : 0, n: 1, band: ok ? bandFor(s, v) : '', q9: 0 }; }
  const n = s.items ? s.items.length : s.q.length; let sum = 0, done = 0, q9 = 0, sym = 0;
  for (let i = 0; i < n; i++) { const c = document.querySelector('input[name=q' + i + ']:checked'); if (c) { const v = Number(c.value); sum += v; done++; if (v > 0) sym++; if (id === 'phq9' && i === 8) q9 = v; } }
  let band = bandFor(s, sum); if (s.symptoms) band = sym + ' symptoms · severity ' + sum + '/' + s.max;
  return { sum: sum, done: done, n: n, band: band, q9: q9 };
}
function scaleResult(id) {
  const r = scaleCalc(id), el = $('#scres'); if (!el) return;
  el.innerHTML = '<div class="row" style="justify-content:space-between"><span class="mute sm">' + r.done + '/' + r.n + ' ' + t('answered') + '</span><span class="big" style="font-size:20px">' + (r.sum == null ? '—' : r.sum) + (r.band ? ' · ' + esc(t(r.band)) : '') + '</span></div>' + (r.q9 > 0 ? '<div class="alert">' + t('You marked thoughts of self-harm. You deserve support now: call Tele-MANAS 14416 (free, 24×7) or 112 in an emergency, and tell someone you trust.') + '</div>' : '');
}
function scoreSave(sid, score, band) { S.scores.push({ id: uid(), pid: cur().id, sid: sid, score: score, band: band, at: new Date().toISOString() }); save(); toast(t('Saved') + ': ' + score); }
function drawPad(cv, guide) {
  const ctx = cv.getContext('2d'), W = cv.width; let down = false, last = null, ink = 0;
  const clear = () => { ctx.clearRect(0, 0, W, W); if (guide) { ctx.strokeStyle = 'rgba(125,211,252,.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(W / 2, W / 2, W * 0.42, 0, 6.2832); ctx.stroke(); } ink = 0; };
  const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * W / b.height]; };
  cv.addEventListener('pointerdown', e => { down = true; last = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (!down) return; const p = pos(e); ctx.strokeStyle = '#E9D5FF'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ink += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; });
  const up = () => { down = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  clear(); return { clear: clear, ink: () => ink };
}
const padHTML = id => '<canvas id="' + id + '" width="600" height="600" style="width:100%;max-width:420px;display:block;margin:10px auto 0;aspect-ratio:1;background:#05071a;border-radius:18px;touch-action:none;border:1px solid var(--line)"></canvas>';
const CLOCKCHK = ['All 12 numbers are there', 'Numbers in the right order and places', 'Two hands are drawn', 'Hands point to 11 and 2'];
const CUSTOM = {
  trails() {
    const box = $('#cust'); let part = 'A', seq = [], pos = [], next = 0, t0 = 0, errs = 0, res = {}, tm;
    function layout() {
      seq = part === 'A' ? Array.from({ length: 25 }, (_, i) => String(i + 1)) : [].concat.apply([], Array.from({ length: 13 }, (_, i) => i < 12 ? [String(i + 1), 'ABCDEFGHIJKL'[i]] : [String(i + 1)]));
      pos = []; let tries = 0;
      while (pos.length < seq.length && tries < 5000) { tries++; const p = [6 + Math.random() * 82, 4 + Math.random() * 86]; if (pos.every(q => Math.hypot((q[0] - p[0]) * 1, (q[1] - p[1]) * 1.15) > 13.5)) pos.push(p); }
      while (pos.length < seq.length) pos.push([6 + Math.random() * 82, 4 + Math.random() * 86]);
      next = 0; t0 = 0; errs = 0;
      box.innerHTML = '<div class="row" style="justify-content:space-between;margin-top:10px"><b>' + t('Part') + ' ' + part + '</b><span id="tmt" class="big">0.0 s</span></div><div id="tbox" style="position:relative;width:100%;aspect-ratio:3/4;max-height:70vh;background:#05071a;border-radius:18px;border:1px solid var(--line);margin-top:8px">' + seq.map((v, i) => '<button data-i="' + i + '" style="position:absolute;left:' + pos[i][0] + '%;top:' + pos[i][1] + '%;width:44px;height:44px;border-radius:50%;border:2px solid #7DD3FC;background:rgba(34,211,238,.08);color:#E0F2FE;font-weight:700">' + v + '</button>').join('') + '</div><p class="mute sm">' + (part === 'A' ? t('Tap 1, 2, 3 … up to 25.') : t('Alternate: 1, A, 2, B, 3, C … up to 13.')) + '</p>';
      box.querySelectorAll('#tbox button').forEach(b => b.onclick = () => tap(Number(b.dataset.i), b));
    }
    function tick() { const e = $('#tmt'); if (!e || !t0) return; e.textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s'; tm = setTimeout(tick, 100); }
    function tap(i, b) {
      if (i !== next) { errs++; b.style.borderColor = '#FF3B5C'; setTimeout(() => { if (b.dataset.done !== '1') b.style.borderColor = '#7DD3FC'; }, 350); return; }
      if (!t0) { t0 = Date.now(); tick(); }
      b.dataset.done = '1'; b.style.background = 'linear-gradient(135deg,#0891B2,#7C3AED)'; b.style.borderColor = '#A78BFA'; next++;
      if (next === seq.length) { clearTimeout(tm); const sec = Math.round((Date.now() - t0) / 100) / 10; res[part] = { sec: sec, errs: errs };
        if (part === 'A') box.insertAdjacentHTML('beforeend', '<div class="card"><b>' + t('Part') + ' A: ' + sec + ' s · ' + errs + ' ' + t('errors') + '</b><button class="btn p" id="tb" style="width:100%;margin-top:10px">' + t('Start part B') + '</button></div>'), $('#tb').onclick = () => { part = 'B'; layout(); };
        else { const slow = res.A.sec > 78 || res.B.sec > 273, band = slow ? 'Slower than common cut-offs — discuss with your doctor' : 'Within common cut-offs'; scoreSave('trails', 'A ' + res.A.sec + ' s · B ' + res.B.sec + ' s', band); box.insertAdjacentHTML('beforeend', '<div class="card"><b>A ' + res.A.sec + ' s · B ' + res.B.sec + ' s</b><p class="sm">' + band + '. ' + t('Normal times depend a lot on age and schooling; compare with your own past results.') + '</p><button class="btn" id="tr">' + t('Again') + '</button></div>'); $('#tr').onclick = () => { part = 'A'; res = {}; layout(); }; }
      }
    }
    layout(); loops.push(() => clearTimeout(tm));
  },
  minicog() {
    const box = $('#cust'), sets = [['Lemon', 'Window', 'Tiger'], ['Pencil', 'Ocean', 'Jacket'], ['Mango', 'Bridge', 'Doctor']], w = sets[Math.floor(Math.random() * 3)]; let pad, clock = 0;
    function s1() { box.innerHTML = '<div class="stage"><div><p class="mute">' + t('Say these 3 words out loud and remember them:') + '</p><div class="big" style="font-size:30px;line-height:1.6">' + w.join(' · ') + '</div></div></div><button class="btn p" id="m1" style="width:100%;margin-top:12px">' + t('Next: draw a clock') + '</button>'; $('#m1').onclick = s2; }
    function s2() { box.innerHTML = '<p class="sm">' + t('Draw all the numbers on the clock and set the hands to 10 past 11.') + '</p>' + padHTML('mcv') + '<div class="row" style="margin-top:10px"><button class="btn" id="mc">' + t('Clear') + '</button><button class="btn p" id="m2">' + t('Done') + '</button></div>'; pad = drawPad($('#mcv'), true); $('#mc').onclick = () => pad.clear(); $('#m2').onclick = s3; }
    function s3() { box.innerHTML = '<div class="card"><b>' + t('Carer: is the clock normal?') + '</b><p class="sm mute">' + t('Normal = all numbers in the right order and places, and hands pointing to 11 and 2.') + '</p><div class="row"><button class="btn p" id="cy">' + t('Normal') + '</button><button class="btn" id="cn">' + t('Not normal') + '</button></div></div>'; $('#cy').onclick = () => { clock = 2; s4(); }; $('#cn').onclick = () => { clock = 0; s4(); }; }
    function s4() { box.innerHTML = '<div class="card"><b>' + t('Now ask: what were the 3 words?') + '</b><p class="sm mute">' + t('Carer ticks each word recalled without hints.') + '</p>' + w.map((x, i) => '<label style="display:flex;gap:10px;align-items:center;color:var(--ink)"><input type="checkbox" id="mw' + i + '">' + x + '</label>').join('') + '<button class="btn p" id="m4" style="width:100%;margin-top:12px">' + t('See result') + '</button></div>'; $('#m4').onclick = () => { const rec = [0, 1, 2].filter(i => $('#mw' + i).checked).length, sc = rec + clock, band = sc < 3 ? 'Screen positive — see a doctor for a full memory assessment' : 'No concern on this quick screen'; scoreSave('minicog', sc + '/5', band); box.innerHTML = '<div class="card"><div class="big" style="font-size:30px">' + sc + ' / 5</div><p class="sm">' + t('Words') + ' ' + rec + '/3 · ' + t('Clock') + ' ' + clock + '/2</p><p>' + band + '</p><p class="mute sm">' + t('Low mood, poor sleep, hearing problems and low schooling can lower the score.') + '</p></div>'; }; }
    s1();
  },
  clock() {
    const box = $('#cust'); box.innerHTML = padHTML('ccv') + '<div class="row" style="margin-top:10px"><button class="btn" id="cc">' + t('Clear') + '</button></div><div class="card"><b>' + t('Check the drawing') + '</b>' + CLOCKCHK.map((c, i) => '<label style="display:flex;gap:10px;align-items:center;color:var(--ink)"><input type="checkbox" id="ck' + i + '">' + t(c) + '</label>').join('') + '<button class="btn p" id="cs" style="width:100%;margin-top:12px">' + t('Save') + '</button></div>';
    const pad = drawPad($('#ccv'), true); $('#cc').onclick = () => pad.clear();
    $('#cs').onclick = () => { if (pad.ink() < 200) { toast(t('Draw the clock first')); return; } const sc = CLOCKCHK.filter((_, i) => $('#ck' + i).checked).length, band = sc === 4 ? 'Normal drawing' : sc === 3 ? 'Minor errors' : 'Several errors — discuss with your doctor'; scoreSave('clock', sc + '/4', band); go('scales'); };
  }
};
AFTER.scale = p => { const s = SCALES.find(x => x.id === p.id); if (s.custom) CUSTOM[s.custom](); };

/* gym */
const GAMES = [['reaction', 'Reaction speed', 'Tap the moment the circle turns green'], ['stroop', 'Stroop colour test', 'Tap the ink colour, not the word'], ['digits', 'Digit span', 'Remember the number sequence'], ['nback', '2-back memory', 'Tap when the letter matches 2 steps back'], ['fluency', 'Verbal fluency', 'Say as many animals as you can in 60 s'], ['breathe', 'Paced breathing', 'Box breathing and 4-7-8 vagus breathing'], ['noise', 'Pink & brown noise', 'Calming sound for focus and sleep'], ['voice', 'Speech & aphasia cards', 'Name the picture word, practise sounds']];
V.gym = () => {
  const g = mine(S.gym), days = new Set(g.map(x => x.at.slice(0, 10))).size;
  return header(t('Gym')) + '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="mute sm">' + t('30-day neuroplasticity plan') + '</div><div class="big" style="font-size:26px">' + t('Day') + ' ' + Math.min(30, days) + ' / 30</div></div><div class="mute sm" style="text-align:right">' + g.length + ' ' + t('sessions') + '</div></div><div class="bar" style="margin-top:10px"><i style="width:' + Math.min(100, days / 30 * 100) + '%"></i></div><p class="mute sm" style="margin:8px 0 0">' + t('Do at least two games a day. Each day you train counts.') + '</p></div>' +
  '<div class="grid2" style="margin-top:14px">' + GAMES.map(x => { const best = g.filter(y => y.game === x[0]).map(y => y.score); return '<button class="tile" data-a="game" data-id="' + x[0] + '"><b>' + t(x[1]) + '</b><small>' + t(x[2]) + (best.length ? ' · ' + esc(best[best.length - 1]) : '') + '</small></button>'; }).join('') + '</div>';
};
V.game = p => header(t(GAMES.find(x => x[0] === p.id)[1])) + '<div id="gstage" class="stage"></div><div id="gctl" class="row" style="justify-content:center;margin-top:12px"></div><div id="ghist"></div>';
AFTER.game = p => { GAME[p.id](); const h = mine(S.gym).filter(x => x.game === p.id).slice(-7); if (h.length) $('#ghist').innerHTML = '<div class="card"><b class="sm">Recent</b><div class="list">' + h.reverse().map(x => '<div class="li sm"><span class="g">' + fmt(x.at) + '</span><b>' + esc(x.score) + '</b></div>').join('') + '</div></div>'; };
function gymSave(game, score) { S.gym.push({ id: uid(), pid: cur().id, game: game, score: score, at: new Date().toISOString() }); save(); }
const GAME = {
  reaction() {
    const st = $('#gstage'); let res = [], t0 = 0, tm = 0, state = 'idle';
    const draw = (c, txt) => { st.innerHTML = '<button id="rx" style="width:200px;height:200px;border-radius:50%;border:0;background:' + c + ';color:#fff;font-size:18px;font-weight:600">' + txt + '</button>'; $('#rx').onclick = hit; };
    function next() { state = 'wait'; draw('#7C3AED', 'Wait…'); tm = setTimeout(() => { state = 'go'; t0 = performance.now(); draw('#16A34A', 'TAP!'); }, 1200 + Math.random() * 2000); }
    function hit() { if (state === 'idle' || state === 'done') { res = []; next(); } else if (state === 'wait') { clearTimeout(tm); draw('#B91C1C', 'Too soon — tap to retry'); state = 'idle'; } else { res.push(Math.round(performance.now() - t0)); if (res.length < 5) next(); else { const avg = Math.round(res.reduce((a, b) => a + b) / 5); state = 'done'; draw('#0891B2', avg + ' ms average · tap to play again'); gymSave('reaction', avg + ' ms'); } } }
    draw('#0891B2', 'Tap to start'); loops.push(() => clearTimeout(tm));
  },
  stroop() {
    const C = [['RED', '#EF4444'], ['GREEN', '#22C55E'], ['BLUE', '#3B82F6'], ['YELLOW', '#EAB308']], st = $('#gstage'), ctl = $('#gctl'); let ok = 0, bad = 0, end = 0, cur2 = null, tm;
    function q() { const w = C[Math.floor(Math.random() * 4)], ink = C[Math.floor(Math.random() * 4)]; cur2 = ink[0]; st.innerHTML = '<div><div class="big" style="font-size:52px;color:' + ink[1] + '">' + w[0] + '</div><div class="mute sm" id="stt"></div></div>'; }
    function tick() { const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); const e = $('#stt'); if (e) e.textContent = left + ' s · ' + ok + ' correct'; if (left <= 0) { st.innerHTML = '<div class="big" style="font-size:28px">' + ok + ' correct, ' + bad + ' wrong</div>'; ctl.innerHTML = '<button class="btn p" id="sgo">Play again</button>'; $('#sgo').onclick = start; gymSave('stroop', ok + ' correct'); return; } tm = setTimeout(tick, 250); }
    function start() { ok = 0; bad = 0; end = Date.now() + 30000; q(); ctl.innerHTML = C.map(c => '<button class="btn" data-c="' + c[0] + '" style="border-color:' + c[1] + ';color:' + c[1] + '">' + c[0] + '</button>').join(''); ctl.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.c === cur2) ok++; else bad++; q(); }); tick(); }
    st.innerHTML = '<p>30 seconds. Tap the colour of the ink.</p>'; ctl.innerHTML = '<button class="btn p" id="sgo">Start</button>'; $('#sgo').onclick = start; loops.push(() => clearTimeout(tm));
  },
  digits() {
    const st = $('#gstage'), ctl = $('#gctl'); let len = 3, seq = '', tm;
    function show() { seq = Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join(''); st.innerHTML = '<div class="big" style="font-size:48px;letter-spacing:.2em">' + seq + '</div>'; ctl.innerHTML = ''; tm = setTimeout(ask, 800 + len * 600); }
    function ask() { st.innerHTML = '<div style="width:100%"><label for="dg">Type the numbers</label><input id="dg" inputmode="numeric" autocomplete="off"></div>'; ctl.innerHTML = '<button class="btn p" id="dok">Check</button>'; $('#dg').focus(); $('#dok').onclick = () => { if ($('#dg').value.trim() === seq) { len++; toast('Correct! ' + len + ' digits next'); show(); } else { st.innerHTML = '<div class="big" style="font-size:26px">Your span: ' + (len - 1) + ' digits</div><p class="mute sm">It was ' + seq + '</p>'; gymSave('digits', (len - 1) + ' digits'); ctl.innerHTML = '<button class="btn p" id="dre">Again</button>'; $('#dre').onclick = () => { len = 3; show(); }; } }; }
    st.innerHTML = '<p>Numbers flash, then type them back. Starts at 3 digits.</p>'; ctl.innerHTML = '<button class="btn p" id="dst">Start</button>'; $('#dst').onclick = show; loops.push(() => clearTimeout(tm));
  },
  nback() {
    const st = $('#gstage'), ctl = $('#gctl'), L = 'BCDFGHKL'; let seq = [], i = 0, hits = 0, miss = 0, fa = 0, pressed = false, tm;
    function step() { if (i > 1 && !pressed && seq[i - 1] === seq[i - 3]) miss++; if (i >= 22) { const sc = Math.max(0, Math.round(hits / Math.max(1, hits + miss) * 100) - fa * 5); st.innerHTML = '<div class="big" style="font-size:26px">' + sc + '% accuracy</div><p class="mute sm">' + hits + ' hits · ' + miss + ' missed · ' + fa + ' false taps</p>'; gymSave('nback', sc + '%'); ctl.innerHTML = '<button class="btn p" id="ngo">Again</button>'; $('#ngo').onclick = start; return; } pressed = false; const c = i > 1 && Math.random() < 0.3 ? seq[i - 2] : L[Math.floor(Math.random() * L.length)]; seq.push(c); st.innerHTML = '<div class="big" style="font-size:80px">' + c + '</div>'; i++; tm = setTimeout(step, 2000); }
    function start() { seq = []; i = 0; hits = 0; miss = 0; fa = 0; ctl.innerHTML = '<button class="btn p" id="nm" style="min-width:200px">Match!</button>'; $('#nm').onclick = () => { if (pressed) return; pressed = true; if (i > 2 && seq[i - 1] === seq[i - 3]) hits++; else fa++; }; step(); }
    st.innerHTML = '<p>Letters appear every 2 s. Tap Match when the letter is the same as two letters before.</p>'; ctl.innerHTML = '<button class="btn p" id="ngo">Start</button>'; $('#ngo').onclick = start; loops.push(() => clearTimeout(tm));
  },
  fluency() {
    const st = $('#gstage'), ctl = $('#gctl'); let n = 0, end = 0, tm;
    function tick() { const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); st.innerHTML = '<div><div class="big" style="font-size:64px">' + n + '</div><div class="mute">' + left + ' s left — tap + for each animal you say</div></div>'; if (left <= 0) { gymSave('fluency', n + ' animals'); ctl.innerHTML = '<button class="btn p" id="fgo">Again</button>'; $('#fgo').onclick = start; return; } tm = setTimeout(tick, 250); }
    function start() { n = 0; end = Date.now() + 60000; ctl.innerHTML = '<button class="btn p" id="fp" style="min-width:200px;font-size:22px">+1</button>'; $('#fp').onclick = () => n++; tick(); }
    st.innerHTML = '<p>Say animal names out loud for 60 seconds. Most adults name 15 or more.</p>'; ctl.innerHTML = '<button class="btn p" id="fgo">Start</button>'; $('#fgo').onclick = start; loops.push(() => clearTimeout(tm));
  },
  breathe() {
    const st = $('#gstage'), ctl = $('#gctl'); let tm, alive = true;
    const P = { box: [['Breathe in', 4], ['Hold', 4], ['Breathe out', 4], ['Hold', 4]], vagus: [['Breathe in', 4], ['Hold', 7], ['Breathe out slowly', 8]] };
    function run(k) { let i = 0, rounds = 0; const ph = P[k]; function nx() { if (!alive) return; const p = ph[i % ph.length], big = /in/.test(p[0]); st.innerHTML = '<div><div style="width:' + (big ? 190 : 110) + 'px;height:' + (big ? 190 : 110) + 'px;border-radius:50%;margin:0 auto;background:radial-gradient(circle,#67E8F9,#6D28D9);box-shadow:0 0 50px rgba(103,232,249,.5);transition:all ' + p[1] + 's ease-in-out"></div><div class="big" style="font-size:22px;margin-top:14px">' + p[0] + ' · ' + p[1] + ' s</div></div>'; i++; if (i % ph.length === 0) { rounds++; if (rounds === 4) gymSave('breathe', k + ' 4 rounds'); } tm = setTimeout(nx, p[1] * 1000); } nx(); }
    st.innerHTML = '<p>Pick a pattern. Calms the vagus nerve and lowers stress.</p>'; ctl.innerHTML = '<button class="btn p" id="bb">Box 4-4-4-4</button><button class="btn" id="bv">4-7-8</button>'; $('#bb').onclick = () => run('box'); $('#bv').onclick = () => run('vagus');
    loops.push(() => { alive = false; clearTimeout(tm); });
  },
  noise() {
    const st = $('#gstage'), ctl = $('#gctl'); let ac = null, src = null;
    function play(kind) { stop(); try { ac = new (window.AudioContext || window.webkitAudioContext)(); const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); let b0 = 0, b1 = 0, b2 = 0, last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (kind === 'pink') { b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.12; } else { last = (last + 0.02 * w) / 1.02; d[i] = last * 3; } } src = ac.createBufferSource(); src.buffer = buf; src.loop = true; const g = ac.createGain(); g.gain.value = 0.6; src.connect(g).connect(ac.destination); src.start(); st.innerHTML = '<div class="big" style="font-size:24px">Playing ' + kind + ' noise</div>'; } catch (e) { st.innerHTML = '<p>Sound is not available here.</p>'; } }
    function stop() { try { src && src.stop(); ac && ac.close(); } catch (e) {} src = null; ac = null; st.innerHTML = '<p>Pink noise is softer; brown noise is deeper. Keep the volume low.</p>'; }
    stop(); ctl.innerHTML = '<button class="btn p" id="np">Pink</button><button class="btn p" id="nb">Brown</button><button class="btn" id="ns">Stop</button>'; $('#np').onclick = () => play('pink'); $('#nb').onclick = () => play('brown'); $('#ns').onclick = stop; loops.push(stop);
  },
  voice() {
    const W = [['Cup', 'You drink tea from it'], ['Key', 'Opens a lock'], ['Chair', 'You sit on it'], ['Clock', 'Shows the time'], ['Spoon', 'You eat rice with it'], ['Shoe', 'You wear it on your foot'], ['Book', 'You read it'], ['Phone', 'You call people with it'], ['Tree', 'Has leaves and branches'], ['Bus', 'Big vehicle for many people']];
    const D = ['pa-ta-ka × 10, slowly then faster', 'Say “la-la-la” then “ma-ma-ma”', 'Read aloud: “The red bus stops at the big gate.”', 'Hold “aaah” as long and loud as you can'];
    const st = $('#gstage'), ctl = $('#gctl'); let i = 0, ok = 0;
    function card() { if (i >= W.length) { st.innerHTML = '<div class="big" style="font-size:24px">' + ok + ' / ' + W.length + ' named</div>'; gymSave('voice', ok + '/' + W.length); ctl.innerHTML = '<button class="btn p" id="vg">Again</button>'; $('#vg').onclick = () => { i = 0; ok = 0; card(); }; return; } st.innerHTML = '<div><div class="mute sm">Clue ' + (i + 1) + '/' + W.length + '</div><div class="big" style="font-size:24px;margin:10px 0">' + W[i][1] + '</div><div id="vw" class="mute">Say the word, then reveal</div></div>'; ctl.innerHTML = '<button class="btn" id="vr">Reveal</button><button class="btn p" id="vy">I said it</button><button class="btn" id="vn">Skip</button>'; $('#vr').onclick = () => $('#vw').innerHTML = '<b class="big" style="font-size:30px;color:#67E8F9">' + W[i][0] + '</b>'; $('#vy').onclick = () => { ok++; i++; card(); }; $('#vn').onclick = () => { i++; card(); }; }
    card(); $('#ghist').insertAdjacentHTML('beforebegin', '<div class="card"><b>Articulation drills</b><ul>' + D.map(d => '<li>' + d + '</li>').join('') + '</ul></div>');
  }
};

/* pills */
function interactions(pills) {
  const names = pills.map(p => p.name.toLowerCase()), out = [];
  INTERACT.forEach(x => { if (x[0].every(k => names.some(n => n.includes(k)))) out.push(x[1]); }); return out;
}
V.pills = () => {
  const ps = mine(S.pills), d = today(), plog = mine(S.plog);
  let due = 0, tk = 0; for (let i = 0; i < 7; i++) { const dd = daysAgo(i); ps.forEach(p => { if (p.start <= dd) { due += p.times.length; tk += plog.filter(x => x.pill === p.id && x.date === dd && x.st === 'taken').length; } }); }
  const adh = due ? Math.round(tk / due * 100) : null, inter = interactions(ps);
  return header(t('Pills')) + '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="mute sm">' + t('7-day adherence') + '</div><div class="big" style="font-size:30px">' + (adh == null ? '—' : adh + '%') + '</div></div><button class="btn p" data-a="addPill">+ ' + t('Add') + '</button></div>' + (adh != null ? '<div class="bar" style="margin-top:8px"><i style="width:' + adh + '%"></i></div>' : '') + '</div>' +
  inter.map(x => '<div class="alert">' + esc(x) + '</div>').join('') +
  '<div class="sec"><h2>' + t('Today') + '</h2><div class="list">' + (ps.length ? ps.flatMap(p => p.times.map(tm => { const l = plog.find(x => x.pill === p.id && x.date === d && x.time === tm); return '<div class="li"><div class="g"><b>' + esc(tm) + ' · ' + esc(p.name) + '</b><div class="mute sm">' + esc(p.dose) + (p.stock != null && p.stock !== '' ? ' · ' + p.stock + ' left' : '') + '</div></div>' + (l ? '<span class="sm" style="color:' + (l.st === 'taken' ? '#86EFAC' : '#FDA4AF') + '">' + (l.st === 'taken' ? t('Taken') : t('Skipped')) + '</span>' : '<button class="btn sm p" data-a="take" data-id="' + p.id + '" data-tm="' + esc(tm) + '">' + t('Take') + '</button><button class="btn sm" data-a="skip" data-id="' + p.id + '" data-tm="' + esc(tm) + '">' + t('Skip') + '</button>') + '</div>'; })).sort().join('') : '<p class="mute sm">' + t('No medicines yet. Add one to get your daily schedule.') + '</p>') + '</div></div>' +
  ps.filter(p => p.stock !== '' && p.stock != null && p.stock <= 5).map(p => '<div class="alert">' + t('Refill soon') + ': ' + esc(p.name) + ' has ' + p.stock + ' left.</div>').join('') +
  '<div class="sec"><h2>' + t('Medicines') + '</h2><div class="list">' + ps.map(p => '<div class="li"><div class="g"><b>' + esc(p.name) + '</b><div class="mute sm">' + esc(p.dose) + ' · ' + esc(p.times.join(', ')) + (p.titr ? ' · Titration: ' + esc(p.titr) : '') + '</div></div><button class="btn sm" data-a="delPill" data-id="' + p.id + '" aria-label="Remove medicine">✕</button></div>').join('') + '</div></div>' +
  '<div class="sec"><h2>' + t('Side-effect log') + '</h2><form id="sef" class="row" style="flex-wrap:nowrap"><input id="se_t" placeholder="e.g. dizzy after morning dose"><button class="btn p" type="submit">' + t('Save') + '</button></form><div class="list">' + mine(S.logs).filter(x => x.type === 'side').slice(-6).reverse().map(l => '<div class="li sm"><span class="g">' + esc(l.note) + '</span><span class="mute">' + fmt(l.at) + '</span></div>').join('') + '</div></div>' +
  '<button class="btn" data-a="go" data-v="drugs" style="width:100%;margin-top:16px">' + t('Drug guide') + ' — ' + t('mechanism, side effects, monitoring') + '</button>' + reminderCard();
};
V.drugs = p => header(t('Drug guide')) + '<input id="dq" placeholder="Search medicine" value="' + esc(p.q || '') + '" style="margin-top:8px"><div class="list" id="dl">' + drugList(p.q || '') + '</div>';
function drugList(q) { q = q.toLowerCase(); return DRUGS.filter(d => !q || (d.n + d.u).toLowerCase().includes(q)).map(d => '<div class="card" style="margin-top:0"><b>' + d.n + '</b> <span class="mute sm">· ' + d.u + '</span><div class="sm" style="margin-top:6px"><span class="mute">How it works:</span> ' + d.m + '<br><span class="mute">Side effects:</span> ' + d.s + '<br><span class="mute">Watch / tests:</span> ' + d.w + '</div></div>').join(''); }

/* more */
V.more = () => header(t('More')) + '<div class="grid2" style="margin-top:8px">' + [['medid', t('Medical ID'), 'Emergency card'], ['profiles', 'Family profiles', 'Self, parents, family'], ['scales', t('Scales'), 'PHQ-9, GCS, ABCD² …'], ['insights', t('Insights'), 'Patterns & triggers'], ['report', t('Doctor report'), 'PDF, WhatsApp, QR'], ['notes', t('Caregiver notes'), 'Daily handoff'], ['atlas', t('Brain atlas'), 'Regions & nerves'], ['scans', 'Scans & EEG', 'MRI, CT, EEG, CSF'], ['learn', t('Learn'), 'Flashcards, myths'], ['drugs', t('Drug guide'), DRUGS.length + ' medicines'], ['assistant', 'Neuro-Assistant', 'Explain words & reports'], ['neuron', 'Neuron & synapse', 'Firing, myelin, ANS'], ['derm', 'Dermatomes & nerves', 'Body map, myotomes'], ['exam', 'Neuro-exam guide', 'MRC power, reflexes'], ['vision', 'Vision simulators', 'Fields, diplopia, pupils'], ['localize', 'Lesion localiser', 'Symptoms → level'], ['nutrition', 'Brain nutrition', 'Food & water'], ['cases', 'Clinical case quiz', '15 cases'], ['settings', t('Settings'), 'PIN, language, backup']].map(x => '<button class="tile" data-a="go" data-v="' + x[0] + '"><b>' + t(x[1]) + '</b><small>' + t(x[2]) + '</small></button>').join('') + '</div>';
V.profiles = () => header('Family profiles') + '<div class="list">' + S.profiles.map(p => '<div class="li"><div class="g"><b>' + esc(p.name) + '</b><div class="mute sm">' + esc(p.rel) + '</div></div><button class="btn sm ' + (p.id === S.active ? 'p' : '') + '" data-a="prof" data-id="' + p.id + '">' + (p.id === S.active ? 'Active' : 'Switch') + '</button>' + (S.profiles.length > 1 ? '<button class="btn sm" data-a="delProf" data-id="' + p.id + '" aria-label="Delete profile">✕</button>' : '') + '</div>').join('') + '</div><form id="pf" class="card"><h2 style="font-size:17px">' + t('Add') + ' profile</h2><label for="pf_n">Name</label><input id="pf_n" required><label for="pf_r">Relation</label><select id="pf_r"><option>Mother</option><option>Father</option><option>Spouse</option><option>Child</option><option>Grandparent</option><option>Other</option></select><button class="btn p" type="submit" style="width:100%;margin-top:14px">' + t('Save') + '</button></form>';

V.insights = () => {
  const L = mine(S.logs).filter(l => l.at.slice(0, 10) >= daysAgo(30));
  const counts = CONDITIONS.map(c => [c, L.filter(l => l.type === c.id).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...counts.map(x => x[1]));
  const mig = L.filter(l => l.type === 'migraine'), trig = {};
  mig.forEach(l => (l.d.trig || []).forEach(x => trig[x] = (trig[x] || 0) + 1));
  const tr = Object.entries(trig).sort((a, b) => b[1] - a[1]), tmax = Math.max(1, ...tr.map(x => x[1]));
  const sl = L.filter(l => l.type === 'sleep'); let corr = '';
  if (sl.length >= 3 && mig.length) { const mDays = new Set(mig.map(l => l.at.slice(0, 10))); let sh = [0, 0], ok = [0, 0]; sl.forEach(l => { const h = sleepHours(l.d); if (h == null) return; const nx = new Date(l.at); nx.setDate(nx.getDate() + (l.d.bed > l.d.wake ? 0 : 0)); const day = l.at.slice(0, 10); const hit = mDays.has(day) ? 1 : 0; if (h < 6) { sh[0]++; sh[1] += hit; } else { ok[0]++; ok[1] += hit; } }); if (sh[0] && ok[0]) corr = '<p class="sm">Migraine on <b>' + Math.round(sh[1] / sh[0] * 100) + '%</b> of days after under 6 h sleep vs <b>' + Math.round(ok[1] / ok[0] * 100) + '%</b> after 6 h or more.</p>'; }
  const sc = mine(S.scores).slice(-6).reverse();
  return header(t('Insights')) + '<p class="mute sm">Last 30 days for ' + esc(cur().name) + '. All graphs come from your own entries.</p>' +
    '<div class="card"><h2 style="font-size:17px">Entries by tracker</h2>' + (counts.length ? counts.map(x => '<div style="margin-top:8px"><div class="row sm" style="justify-content:space-between"><span>' + x[0].name + '</span><b>' + x[1] + '</b></div><div class="bar"><i style="width:' + x[1] / max * 100 + '%"></i></div></div>').join('') : '<p class="mute sm">' + t('No entries yet.') + '</p>') + '</div>' +
    '<div class="card"><h2 style="font-size:17px">Top migraine triggers</h2>' + (tr.length ? tr.map(x => '<div style="margin-top:8px"><div class="row sm" style="justify-content:space-between"><span>' + esc(x[0]) + '</span><b>' + x[1] + '×</b></div><div class="bar"><i style="width:' + x[1] / tmax * 100 + '%"></i></div></div>').join('') : '<p class="mute sm">Log migraines with triggers to see patterns.</p>') + corr + '</div>' +
    '<div class="card"><h2 style="font-size:17px">Latest scale scores</h2>' + (sc.length ? sc.map(s => '<div class="li sm" style="margin-top:6px"><span class="g">' + esc((SCALES.find(x => x.id === s.sid) || {}).name) + '</span><b>' + s.score + ' · ' + esc(s.band) + '</b></div>').join('') : '<p class="mute sm">None yet.</p>') + '</div>';
};

function summaryText() {
  const p = cur(), m = p.med, L = mine(S.logs).filter(l => l.at.slice(0, 10) >= daysAgo(30));
  const lines = ['NEUROLEN REPORT — ' + p.name + ' (' + today() + ')', 'Blood group: ' + (m.blood || '-'), 'Conditions: ' + (m.cond || '-'), 'Allergies: ' + (m.allergy || '-'), 'Medicines: ' + (mine(S.pills).map(x => x.name + ' ' + x.dose + ' @' + x.times.join('/')).join('; ') || m.meds || '-')];
  CONDITIONS.forEach(c => { const n = L.filter(l => l.type === c.id).length; if (n) lines.push(c.name + ': ' + n + ' entries in 30 days'); });
  mine(S.scores).slice(-4).forEach(s => lines.push((SCALES.find(x => x.id === s.sid) || {}).name + ': ' + s.score + ' (' + s.band + ')'));
  return lines.join('\n');
}
V.report = () => {
  const p = cur(), L = mine(S.logs).filter(l => l.at.slice(0, 10) >= daysAgo(30) && CONDITIONS.some(c => c.id === l.type)).slice(-20).reverse(), txt = summaryText();
  return header(t('Doctor report')) + '<div class="row" style="margin-top:8px"><button class="btn p" data-a="print">' + t('Print / Save PDF') + '</button><button class="btn" data-a="copySum">' + t('Copy summary') + '</button><a class="btn" style="display:inline-grid;place-items:center;text-decoration:none" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">WhatsApp</a></div>' +
    '<div class="card" id="rep" style="background:#fff;color:#111"><div class="row"><img src="logo.png" alt="" width="40" height="40" style="border-radius:50%"><div style="flex:1"><b style="font-size:18px">Neurolen clinical summary</b><div style="font-size:13px;color:#444">' + esc(p.name) + ' · ' + today() + '</div></div></div><pre style="white-space:pre-wrap;font:13px/1.5 Inter,sans-serif;color:#111">' + esc(txt) + '</pre>' +
    '<b style="font-size:14px">Recent entries</b><table style="width:100%;font-size:12px;border-collapse:collapse;margin-top:6px">' + L.map(l => { const c = CONDITIONS.find(x => x.id === l.type); return '<tr style="border-top:1px solid #ddd"><td style="padding:4px;white-space:nowrap">' + fmt(l.at) + '</td><td style="padding:4px"><b>' + c.name + '</b><br>' + describe(c, l.d).replace(/class="mute"/g, 'style="color:#555"') + '</td></tr>'; }).join('') + '</table><div style="display:flex;gap:12px;align-items:center;margin-top:12px"><div id="qr" style="background:#fff;padding:6px"></div><span style="font-size:12px;color:#444">Scan at clinic for the summary text.</span></div></div>';
};
AFTER.report = () => { try { new QRCode($('#qr'), { text: summaryText().slice(0, 700), width: 128, height: 128, correctLevel: QRCode.CorrectLevel.L }); } catch (e) { $('#qr').textContent = 'QR unavailable'; } };

V.notes = () => header(t('Caregiver notes')) + '<form id="nf" class="card"><label for="n_by">Written by</label><input id="n_by" placeholder="e.g. Night carer"><label for="n_t">Handoff note</label><textarea id="n_t" placeholder="Meals, medicines given, mood, falls, appointments"></textarea><button class="btn p" type="submit" style="width:100%;margin-top:12px">' + t('Save') + '</button></form><div class="list">' + mine(S.notes).slice().reverse().map(n => '<div class="card" style="margin-top:0"><div class="mute sm">' + fmt(n.at) + (n.by ? ' · ' + esc(n.by) : '') + '</div><div style="white-space:pre-wrap">' + esc(n.t) + '</div></div>').join('') + '</div>';

V.atlas = p => header(t('Brain atlas')) + '<section class="hero"><canvas id="brain" width="510" height="450" role="img" aria-label="3D brain atlas, drag to rotate"></canvas><div class="cap" id="cap">' + t('Drag to rotate 360°') + '</div><div class="ctl"><button class="btn" data-a="spin">360°</button><button class="btn" data-a="zoom">Zoom</button></div></section>' +
  '<div class="list">' + BRAIN.map((b, i) => '<button class="li" data-a="region" data-i="' + i + '" style="text-align:left;flex-direction:column;align-items:stretch"><b>' + b.n + '</b><span class="sm">' + b.f + '</span><span class="sm" style="color:#FDA4AF">If damaged: ' + b.d + '</span></button>').join('') + '</div>' +
  '<div class="card"><h2 style="font-size:17px">12 cranial nerves</h2><div class="list">' + CRANIAL.map(c => '<div class="li sm"><b style="width:36px;color:#67E8F9">' + c[0] + '</b><span class="g"><b>' + c[1] + '</b> — ' + c[2] + '</span></div>').join('') + '</div></div>' +
  '<div class="card"><h2 style="font-size:17px">Circle of Willis & stroke territories</h2><ul class="sm"><li><b>Anterior cerebral artery</b> — leg more than arm weakness, behaviour change.</li><li><b>Middle cerebral artery</b> — face and arm weakness, speech loss (left) or neglect (right).</li><li><b>Posterior cerebral artery</b> — loss of half the vision field.</li><li><b>Vertebrobasilar</b> — vertigo, double vision, swallowing trouble, imbalance.</li></ul></div>';
AFTER.atlas = () => { BR = mountBrain($('#brain')); };
V.scans = () => header('Scans & EEG') + '<div class="card"><h2 style="font-size:17px">Live EEG brainwave viewer</h2><div class="row" id="eegb">' + EEG.map((e, i) => '<button class="chip ' + (i === 2 ? 'on' : '') + '" data-a="eeg" data-i="' + i + '">' + e[0] + '</button>').join('') + '</div><canvas id="eeg" width="900" height="240" style="width:100%;height:140px;margin-top:10px;background:#02040f;border-radius:14px"></canvas><p class="sm" id="eegt"></p></div>' +
  '<div class="card"><h2 style="font-size:17px">MRI & CT atlas</h2><div class="list">' + SCANS.map(s => '<div class="li sm"><span class="g"><b>' + s[0] + '</b> — ' + s[1] + '</span></div>').join('') + '</div></div>' +
  '<div class="card"><h2 style="font-size:17px">CSF patterns</h2><div class="scroll"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr class="mute"><th style="text-align:left">Type</th><th style="text-align:left">Look</th><th style="text-align:left">Cells</th><th style="text-align:left">Protein</th><th style="text-align:left">Glucose</th></tr>' + CSF.map(r => '<tr style="border-top:1px solid var(--line)">' + r.map(x => '<td style="padding:6px 4px">' + x + '</td>').join('') + '</tr>').join('') + '</table></div></div>' +
  '<div class="card"><h2 style="font-size:17px">EMG & nerve conduction</h2><ul class="sm"><li><b>Slow conduction velocity, long latency</b> — demyelinating neuropathy (e.g. GBS, CIDP).</li><li><b>Low amplitude, normal speed</b> — axonal neuropathy (e.g. diabetes).</li><li><b>Fibrillations on EMG</b> — nerve damage to that muscle.</li><li><b>Decrement on repetitive stimulation</b> — myasthenia gravis.</li></ul></div>';
AFTER.scans = () => {
  const cv = $('#eeg'), ctx = cv.getContext('2d'); let alive = true, k = 2, ph = 0;
  const F = [2, 6, 10, 20, 40, 3];
  const set = i => { k = i; $('#eegt').innerHTML = '<b>' + EEG[i][0] + '</b> ' + EEG[i][1] + ' — ' + EEG[i][2]; };
  set(2); AFTER._eeg = set;
  function draw() { if (!alive) return; requestAnimationFrame(draw); if (!reduced()) ph += 0.016; ctx.fillStyle = '#02040f'; ctx.fillRect(0, 0, 900, 240); ctx.strokeStyle = 'rgba(148,163,255,.12)'; for (let x = 0; x < 900; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 240); ctx.stroke(); }
    ctx.strokeStyle = '#67E8F9'; ctx.lineWidth = 2; ctx.shadowColor = '#22D3EE'; ctx.shadowBlur = 8; ctx.beginPath(); const f = F[k];
    for (let x = 0; x < 900; x++) { const tt = x / 300 + ph; let y; if (k === 5) { const c = (tt * 3) % 1; y = c < 0.08 ? -90 * Math.sin(c / 0.08 * Math.PI) : 50 * Math.sin((c - 0.08) / 0.92 * Math.PI); } else { const amp = [90, 60, 45, 22, 12][k]; y = amp * Math.sin(tt * f * 6.283) + amp * 0.3 * Math.sin(tt * f * 2.1 * 6.283 + 1); } ctx.lineTo(x, 120 + y); }
    ctx.stroke(); ctx.shadowBlur = 0; }
  draw(); loops.push(() => { alive = false; });
};
let FC = { i: 0, show: false };
V.learn = () => { const c = CARDS[FC.i % CARDS.length]; return header(t('Learn')) + '<div class="card" style="text-align:center;min-height:200px;display:grid;place-items:center;background:linear-gradient(160deg,rgba(34,211,238,.1),rgba(139,92,246,.12))"><div><div class="mute sm">Flashcard ' + (FC.i % CARDS.length + 1) + ' / ' + CARDS.length + '</div><div class="big" style="font-size:20px;margin:10px 0">' + c[0] + '</div>' + (FC.show ? '<div style="color:#67E8F9;font-size:18px">' + c[1] + '</div>' : '') + '</div></div><div class="row" style="margin-top:10px"><button class="btn" data-a="fcFlip">' + (FC.show ? 'Hide' : 'Show answer') + '</button><button class="btn p" data-a="fcNext">Next</button></div>' +
  '<div class="sec"><h2>Myth or fact?</h2>' + MYTHS.map(m => '<details class="card"><summary style="cursor:pointer;min-height:24px"><b>' + m[0] + '</b></summary><p class="sm">' + m[1] + '</p></details>').join('') + '</div>'; };

/* assistant */
const REPORT_TERMS = { hyperintensity: 'An area brighter than normal on MRI. On T2/FLAIR it can be from small vessel change, inflammation (like MS) or old injury — meaning depends on size and place.', hypointensity: 'An area darker than normal on the scan.', infarct: 'Brain tissue damaged by lack of blood flow — a stroke. Acute means new; chronic means old.', lacunar: 'A small deep stroke from a tiny blocked artery.', ischemi: 'Reduced blood supply to tissue.', gliosis: 'Scar tissue in the brain after an old injury.', atrophy: 'Shrinkage of brain tissue; some is normal with age.', 'white matter': 'The brain wiring under the surface. Spots here are common with age, high BP, diabetes or migraine.', demyelinat: 'Damage to the insulating coat of nerves, as in MS.', enhancement: 'Contrast dye collecting in an area — suggests active inflammation, infection or tumour.', edema: 'Swelling.', oedema: 'Swelling.', 'midline shift': 'The brain is pushed to one side by swelling or blood — urgent.', hemorrhage: 'Bleeding.', haemorrhage: 'Bleeding.', microbleed: 'Tiny old bleeds seen on SWI, linked with blood pressure or amyloid.', aneurysm: 'A balloon-like bulge in an artery.', stenosis: 'Narrowing of an artery or the spinal canal.', 'disc bulge': 'The spinal disc spreads outward a little; very common, often no symptoms.', herniation: 'Disc material pushes out and may press a nerve.', protrusion: 'A disc pushing out, a type of herniation.', foraminal: 'The hole where the nerve root leaves the spine is narrowed.', spondylosis: 'Wear-and-tear changes of the spine with age.', epileptiform: 'EEG patterns that suggest a tendency to seizures.', 'sharp wave': 'A pointed EEG wave that can mean seizure tendency.', slowing: 'Slower EEG waves — can be from drowsiness, medicine or a brain problem in that area.', 'conduction velocity': 'Speed of signals along a nerve; slow suggests damaged nerve coating.', amplitude: 'Strength of the nerve or muscle signal; low suggests nerve fibre loss.', latency: 'Time a nerve signal takes; long means slow nerve.', axonal: 'Damage to the nerve fibre itself.', b12: 'Vitamin B12 — low levels cause numbness, memory trouble and anaemia.', tsh: 'Thyroid hormone test; thyroid problems can cause tiredness, low mood and tingling.', 'normal study': 'No problem found on this test.', unremarkable: 'Normal — nothing worrying found.' };
function knowledge() {
  const K = [];
  BRAIN.forEach(b => K.push([b.n, b.f + ' If damaged: ' + b.d]));
  CRANIAL.forEach(c => K.push(['Cranial nerve ' + c[0] + ' ' + c[1], c[2]]));
  SCANS.forEach(s => K.push([s[0], s[1]]));
  EEG.forEach(e => K.push([e[0] + ' waves', e[1] + ', ' + e[2]]));
  DRUGS.forEach(d => K.push([d.n, d.u + '. ' + d.m + '. Side effects: ' + d.s + '. Watch: ' + d.w]));
  CONDITIONS.forEach(c => K.push([c.name, c.about]));
  REDFLAGS.forEach(r => K.push([r.t + ' warning signs', r.x.join('; ')]));
  CARDS.forEach(c => K.push([c[0], c[1]]));
  Object.keys(REPORT_TERMS).forEach(k => K.push([k, REPORT_TERMS[k]]));
  return K;
}
V.assistant = p => { AIMG = null; return header('Neuro-Assistant') + '<p class="mute sm">' + t('Ask about a brain part, test, medicine or condition — or paste or photograph your MRI / CT / EEG / NCS report. Answers are explanations, not a diagnosis.') + '</p>' +
  '<form id="af" class="card"><label for="aq">Your question or report text</label><textarea id="aq" placeholder="e.g. What is FLAIR? or paste: Few T2/FLAIR hyperintensities in periventricular white matter…">' + esc(p.q || '') + '</textarea><label for="aimg">' + t('Photo of MRI / CT / EEG / lab report (optional)') + '</label><input type="file" id="aimg" accept="image/*"><div id="aimgp"></div><button class="btn p" type="submit" style="width:100%;margin-top:10px">' + t('Explain') + '</button></form><div id="ans"></div>'; };
function answer(q) {
  const low = q.toLowerCase();
  if (/(not breathing|unconscious|face droop|can.?t speak|seizure now|stroke now|fits now|collapsed)/.test(low)) return '<div class="alert"><b>This sounds like an emergency. Call 108 now.</b> <button class="btn r sm" data-a="go" data-v="sos">Open SOS</button></div>';
  const found = Object.keys(REPORT_TERMS).filter(k => low.includes(k));
  let html = '';
  if (q.length > 60 && found.length) html += '<div class="card"><h2 style="font-size:17px">Your report in simple words</h2>' + found.map(k => '<p class="sm"><b style="color:#67E8F9">' + esc(k) + '</b> — ' + REPORT_TERMS[k] + '</p>').join('') + '<h2 style="font-size:15px;margin-top:10px">Questions to ask your doctor</h2><ul class="sm"><li>What do these findings mean for me?</li><li>Are they new, or were they there before?</li><li>Do I need any more tests or a repeat scan?</li><li>Does this change my medicines or daily activity?</li><li>What warning signs should make me come back early?</li></ul></div>';
  const words = low.split(/[^a-z0-9]+/).filter(w => w.length > 2 && !['what', 'the', 'and', 'for', 'does', 'how', 'why', 'with', 'are', 'this', 'that', 'mean', 'means', 'about'].includes(w));
  const hits = knowledge().map(k => { const tx = (k[0] + ' ' + k[1]).toLowerCase(); let s = 0; words.forEach(w => { if (k[0].toLowerCase().includes(w)) s += 3; else if (tx.includes(w)) s += 1; }); return [s, k]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 4);
  if (hits.length) html += hits.map(h => '<div class="card"><b>' + esc(h[1][0]) + '</b><p class="sm" style="margin:6px 0 0">' + esc(h[1][1]) + '</p></div>').join('');
  return html || '<div class="card"><p class="sm" style="margin:0">I could not find that in the library yet. Try a simpler word like “FLAIR”, “seizure” or “levodopa”, or ask your doctor.</p></div>';
}


/* reminders */
const notifOn = () => { try { return 'Notification' in window && Notification.permission === 'granted'; } catch (e) { return false; } };
function reminderCard() { return '<div class="card"><h2 style="font-size:17px">' + t('Reminders') + '</h2><p class="mute sm">' + t('Add your medicine times to the phone calendar for alarms that ring even when Neurolen is closed.') + '</p><div class="row"><button class="btn p" data-a="ics">' + t('Add to phone calendar') + '</button><button class="btn" data-a="notif">' + (notifOn() ? t('Notifications on') : t('Turn on notifications')) + '</button></div></div>'; }
function icsText() {
  const d = new Date(), base = ymd(d).replace(/-/g, ''), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Neurolen//EN', 'CALSCALE:GREGORIAN'];
  S.pills.forEach(p => { const who = (S.profiles.find(x => x.id === p.pid) || {}).name || ''; p.times.forEach((tm, i) => { const m = /^(\d{1,2}):(\d{2})$/.exec(tm); if (!m) return; L.push('BEGIN:VEVENT', 'UID:' + p.id + '-' + i + '@neurolen', 'DTSTAMP:' + base + 'T000000', 'DTSTART:' + base + 'T' + pad(m[1]) + m[2] + '00', 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:' + ('Take ' + p.name + ' ' + (p.dose || '') + (who ? ' (' + who + ')' : '')).replace(/[,;\\]/g, ' ').trim(), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Neurolen medicine reminder', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'); }); });
  L.push('END:VCALENDAR'); return L.join('\r\n');
}
let notified = {};
function checkDue() {
  if (!notifOn()) return; const d = new Date(), hm = pad(d.getHours()) + ':' + pad(d.getMinutes()), day = ymd(d);
  S.pills.forEach(p => p.times.forEach(tm => { const k = day + p.id + tm; if (tm.replace(/^(\d):/, '0$1:') !== hm || notified[k]) return; if (S.plog.some(x => x.pill === p.id && x.date === day && x.time === tm)) return; notified[k] = 1;
    const who = (S.profiles.find(x => x.id === p.pid) || {}).name || '', title = 'Neurolen · ' + p.name, body = (p.dose || '') + ' — ' + tm + (who ? ' · ' + who : '');
    try { if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then(r => r.showNotification(title, { body: body, icon: 'icon-192.png', tag: k })); else new Notification(title, { body: body, icon: 'icon-192.png' }); } catch (e) {} }));
}
setInterval(checkDue, 30000);

/* AI */
let AIMG = null;
function md(txt) { return esc(txt).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\n/).map(l => /^\s*[-*•]\s+/.test(l) ? '<li>' + l.replace(/^\s*[-*•]\s+/, '') + '</li>' : (l.trim() ? '<p style="margin:6px 0">' + l + '</p>' : '')).join('').replace(/(<li>.*?<\/li>)+/g, m => '<ul>' + m + '</ul>'); }
async function askAI(q) {
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 30000);
  try { const r = await fetch('api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q, lang: S.lang, image: AIMG && AIMG.data, mime: AIMG && AIMG.mime }), signal: ctl.signal }); clearTimeout(tm); if (!r.ok) return null; const j = await r.json(); return j && j.text ? j.text : null; } catch (e) { clearTimeout(tm); return null; }
}
function loadImg(file) {
  const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const url = c.toDataURL('image/jpeg', 0.85); AIMG = { data: url.split(',')[1], mime: 'image/jpeg' }; const pv = $('#aimgp'); if (pv) pv.innerHTML = '<img src="' + url + '" alt="Report photo" style="max-width:100%;border-radius:12px;margin-top:8px">'; }; im.src = fr.result; }; fr.readAsDataURL(file);
}

/* settings */
V.settings = () => header(t('Settings')) + '<div class="card"><label for="s_lang">' + t('Language') + '</label><select id="s_lang">' + (window.NL_LANGS || [['en', 'English', 'English']]).map(l => '<option value="' + l[0] + '"' + (S.lang === l[0] ? ' selected' : '') + '>' + l[1] + (l[0] !== 'en' ? ' · ' + l[2] : '') + '</option>').join('') + '</select>' +
  '<label style="display:flex;gap:10px;align-items:center;color:var(--ink);margin-top:16px"><input type="checkbox" id="s_mig"' + (S.mig ? ' checked' : '') + '>' + t('Migraine mode') + ' — ultra-dark, low glare</label></div>' +
  '<form class="card" id="pinf"><h2 style="font-size:17px">' + t('4-digit PIN lock') + '</h2><p class="mute sm">' + (S.pin ? 'PIN ✓' : 'PIN —') + '</p><label for="s_pin">' + t('New PIN') + '</label><input id="s_pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off"><div class="row" style="margin-top:12px"><button class="btn p" type="submit">' + t('Set PIN') + '</button>' + (S.pin ? '<button class="btn" type="button" data-a="pinOff">' + t('Turn off PIN') + '</button>' : '') + '</div></form>' +
  '<div class="card"><h2 style="font-size:17px">' + t('Backup & restore') + '</h2><p class="mute sm">' + t('Your data lives only on this device (IndexedDB). Keep a backup file.') + '</p><div class="row"><button class="btn p" data-a="backup">' + t('Download backup') + '</button><button class="btn" data-a="copyBackup">' + t('Copy backup text') + '</button></div><label for="s_file">' + t('Restore from file') + '</label><input type="file" id="s_file" accept="application/json,.json"><label for="s_paste">' + t('…or paste backup text') + '</label><textarea id="s_paste"></textarea><button class="btn" data-a="restorePaste" style="margin-top:8px">Restore pasted backup</button></div>' +
  '<div class="card warn"><button class="btn r" data-a="wipe">' + t('Delete all Neurolen data') + '</button></div><p class="mute sm" style="text-align:center">' + t('Accounts on this device · works offline after first load') + '</p>';

/* lock */
let PINBUF = '';
function lockView() { return '<div style="text-align:center;padding-top:60px"><img class="logo" src="logo.png" alt="Neurolen" style="width:110px;height:110px"><h1 style="margin-top:16px;letter-spacing:.16em">NEUROLEN</h1><p class="mute">' + t('Enter your 4-digit PIN') + '</p><div class="pd">' + [0, 1, 2, 3].map(i => '<i class="' + (i < PINBUF.length ? 'f' : '') + '"></i>').join('') + '</div><div class="pin">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : '<button data-a="pinKey" data-k="' + k + '">' + k + '</button>').join('') + '</div><a href="tel:108" class="btn r" style="display:inline-grid;place-items:center;margin-top:26px;text-decoration:none">' + t('Emergency') + ' 108</a></div>'; }


/* ================= PHASE 3 ================= */
const cardH = (h) => '<h2 style="font-size:17px">' + h + '</h2>';
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* --- neuron & synapse explorer + ANS lab --- */
let NEU = { myelin: true, ms: false, nt: 0 };
V.neuron = () => header('Neuron & synapse') + '<p class="mute sm">' + t('Fire the neuron and watch the signal jump along the axon, then release messengers across the synapse.') + '</p>' +
  '<canvas id="neu" width="900" height="560" style="width:100%;aspect-ratio:900/560;background:#02040f;border-radius:18px;border:1px solid var(--line)" role="img" aria-label="Animated neuron and synapse"></canvas>' +
  '<div class="row" style="margin-top:10px"><button class="btn p" data-a="fire">' + t('Fire signal') + '</button><button class="chip ' + (NEU.myelin ? 'on' : '') + '" data-a="neuMy">' + t('Myelin') + '</button><button class="chip ' + (NEU.ms ? 'on' : '') + '" data-a="neuMs">' + t('MS damage') + '</button></div>' +
  '<div class="row" style="margin-top:8px">' + NT.map((n, i) => '<button class="chip ' + (i === NEU.nt ? 'on' : '') + '" data-a="neuNt" data-i="' + i + '" style="border-color:' + n[2] + '">' + n[0] + '</button>').join('') + '</div>' +
  '<div class="card" id="neut"></div>' +
  '<div class="card">' + cardH(t('Autonomic nervous system')) + '<div class="scroll"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr class="mute"><th style="text-align:left"></th><th style="text-align:left">' + t('Sympathetic') + '</th><th style="text-align:left">' + t('Parasympathetic') + '</th></tr>' + ANS.map(r => '<tr style="border-top:1px solid var(--line)"><td style="padding:6px 4px"><b>' + r[0] + '</b></td><td style="padding:6px 4px">' + r[1] + '</td><td style="padding:6px 4px">' + r[2] + '</td></tr>').join('') + '</table></div></div>' +
  '<div class="card">' + cardH(t('Spinal tracts')) + '<div class="list">' + TRACTS.map(r => '<div class="li sm"><span class="g"><b>' + r[0] + '</b> — ' + r[1] + '. <span class="mute">' + r[2] + '.</span></span></div>').join('') + '</div></div>';
AFTER.neuron = () => {
  const cv = $('#neu'), ctx = cv.getContext('2d'); let alive = true, pulse = -1, parts = [], post = 0, last = 0, stage = 0;
  const AX0 = 230, AX1 = 700, Y = 220, nodes = []; for (let x = AX0 + 20; x < AX1; x += 70) nodes.push(x);
  const dmg = i => NEU.ms && (i === 2 || i === 3 || i === 5);
  const info = () => { const n = NT[NEU.nt]; $('#neut').innerHTML = '<b style="color:' + n[2] + '">' + n[0] + '</b><p class="sm" style="margin:6px 0">' + n[1] + '</p><p class="sm mute" style="margin:0">' + ['Resting: inside of the neuron is negative (about −70 mV).', 'Na⁺ channels open → the axon depolarises; the spike travels.', 'K⁺ channels open → repolarisation; the next segment fires.', 'Ca²⁺ enters the terminal → vesicles release ' + n[0] + ' into the synaptic cleft.', 'Messenger binds receptors on the next neuron.'][stage] + (NEU.myelin ? ' ' + t('Myelin makes the signal jump from node to node (saltatory conduction) — much faster.') : ' ' + t('Without myelin the signal creeps along slowly.')) + (NEU.ms ? ' ' + t('In MS, damaged myelin slows or blocks the signal.') : '') + '</p>'; };
  info(); AFTER._neuInfo = info;
  AFTER._fire = () => { if (pulse < 0) { pulse = 0; stage = 1; info(); } };
  function draw(ts) {
    if (!alive) return; requestAnimationFrame(draw); const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
    const col = NT[NEU.nt][2];
    ctx.fillStyle = '#02040f'; ctx.fillRect(0, 0, 900, 560);
    ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(125,211,252,.75)'; ctx.lineWidth = 4;
    [[-1.2, 90], [-0.6, 110], [0.1, 100], [0.7, 95], [1.3, 85], [2.4, 80], [-2.4, 85]].forEach(d => { const a = Math.PI + d[0] * 0.5, x1 = 170 + Math.cos(a) * d[1], y1 = Y + Math.sin(a) * d[1]; ctx.beginPath(); ctx.moveTo(170, Y); ctx.lineTo(x1, y1); ctx.lineTo(x1 + Math.cos(a - 0.4) * 35, y1 + Math.sin(a - 0.4) * 35); ctx.moveTo(x1, y1); ctx.lineTo(x1 + Math.cos(a + 0.5) * 30, y1 + Math.sin(a + 0.5) * 30); ctx.stroke(); });
    const g = ctx.createRadialGradient(160, Y - 10, 5, 170, Y, 55); g.addColorStop(0, '#A5F3FC'); g.addColorStop(1, '#4338CA'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(170, Y, 50, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#1E1B4B'; ctx.beginPath(); ctx.arc(175, Y, 16, 0, 6.283); ctx.fill();
    ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(218, Y); ctx.lineTo(AX1 + 40, Y); ctx.stroke();
    if (NEU.myelin) nodes.forEach((x, i) => { if (dmg(i)) { ctx.strokeStyle = 'rgba(244,114,182,.5)'; ctx.setLineDash([4, 6]); ctx.lineWidth = 2; ctx.strokeRect(x + 6, Y - 14, 52, 28); ctx.setLineDash([]); return; } const mg = ctx.createLinearGradient(0, Y - 14, 0, Y + 14); mg.addColorStop(0, '#C4B5FD'); mg.addColorStop(1, '#6D28D9'); ctx.fillStyle = mg; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x + 6, Y - 14, 52, 28, 12) : ctx.rect(x + 6, Y - 14, 52, 28); ctx.fill(); });
    ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 4; [[-50], [0], [50]].forEach(d => { ctx.beginPath(); ctx.moveTo(AX1 + 40, Y); ctx.quadraticCurveTo(AX1 + 70, Y + d[0] * 0.5, AX1 + 100, Y + d[0]); ctx.stroke(); ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(AX1 + 106, Y + d[0], 10, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = 'rgba(165,180,252,.25)'; ctx.fillRect(AX1 + 128, Y - 80, 40, 160);
    ctx.font = '600 16px Inter, sans-serif'; ctx.fillStyle = '#BAE6FD'; ctx.fillText('Dendrites', 30, 90); ctx.fillText('Soma', 150, 300); ctx.fillText('Axon' + (NEU.myelin ? ' + myelin' : ''), 400, 180); ctx.fillText('Terminal', AX1 + 60, 110); ctx.fillText('Node of Ranvier', 280, 270);
    if (pulse >= 0) {
      const speed = NEU.myelin ? 900 : 180; pulse += dt * speed * (reduced() ? 3 : 1);
      let px = AX0 + pulse;
      if (NEU.myelin) { const k = nodes.findIndex(n => n > px); const blocked = NEU.ms && nodes.slice(0, Math.max(0, k)).some((n, i) => dmg(i)); if (blocked) pulse -= dt * speed * 0.8; px = k < 0 ? px : (k === 0 ? AX0 : nodes[k - 1] + 3); }
      if (pulse > 120 && stage < 2) { stage = 2; info(); }
      const sg = ctx.createRadialGradient(px, Y, 0, px, Y, 30); sg.addColorStop(0, 'rgba(255,255,255,.95)'); sg.addColorStop(1, 'rgba(34,211,238,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(px, Y, 30, 0, 6.283); ctx.fill();
      if (AX0 + pulse > AX1 + 60) { pulse = -1; stage = 3; info(); for (let i = 0; i < 40; i++) parts.push({ x: 560 + Math.random() * 30, y: 430 + (Math.random() - 0.5) * 60, vx: 40 + Math.random() * 60, vy: (Math.random() - 0.5) * 30, life: 1 }); }
    }
    ctx.strokeStyle = 'rgba(148,163,255,.35)'; ctx.lineWidth = 1; ctx.strokeRect(470, 330, 410, 210); ctx.fillStyle = '#93C5FD'; ctx.fillText(t('Synapse zoom'), 482, 352);
    ctx.fillStyle = '#1E3A8A'; ctx.beginPath(); ctx.ellipse(530, 435, 70, 85, 0, 0, 6.283); ctx.fill();
    for (let i = 0; i < 7; i++) { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(510 + (i % 3) * 18, 395 + Math.floor(i / 3) * 30, 9, 0, 6.283); ctx.stroke(); }
    ctx.fillStyle = '#312E81'; ctx.fillRect(700, 345, 160, 180); ctx.fillStyle = '#A78BFA'; for (let i = 0; i < 6; i++) ctx.fillRect(694, 360 + i * 28, 10, 14);
    post = Math.max(0, post - dt * 0.6);
    parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x > 690) { p.life = 0; post = Math.min(1, post + 0.05); if (stage === 3) { stage = 4; info(); } } ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 6.283); ctx.fill(); });
    parts = parts.filter(p => p.life > 0);
    if (post > 0) { ctx.fillStyle = 'rgba(167,139,250,' + post * 0.5 + ')'; ctx.fillRect(700, 345, 160, 180); }
    ctx.fillStyle = '#E0E7FF'; ctx.font = '13px Inter, sans-serif'; ctx.fillText('Pre-synaptic', 490, 528); ctx.fillText('Post-synaptic', 735, 538);
  }
  requestAnimationFrame(draw); loops.push(() => { alive = false; });
};

/* --- dermatomes, myotomes, nerves --- */
V.derm = p => {
  const sel = DERM.find(d => d.k === p.k);
  return header('Dermatomes & nerves') + '<p class="mute sm">' + t('Tap a dot to see which spinal nerve supplies that skin area.') + '</p>' +
  '<div class="card" style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start"><svg viewBox="0 0 300 560" style="width:200px;flex:none" role="img" aria-label="Body map with dermatome points"><defs><linearGradient id="bodyg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E7490" stop-opacity=".45"/><stop offset="1" stop-color="#6D28D9" stop-opacity=".45"/></linearGradient></defs><g fill="url(#bodyg)" stroke="#67E8F9" stroke-width="2"><circle cx="150" cy="50" r="34"/><rect x="138" y="82" width="24" height="20"/><path d="M95 104 Q150 92 205 104 L212 210 L192 300 L108 300 L88 210 Z"/><path d="M95 108 L66 220 L44 322 L66 328 L90 230 L106 150 Z"/><path d="M205 108 L230 220 L252 320 L238 326 L214 230 L196 150 Z"/><ellipse cx="56" cy="338" rx="15" ry="20"/><ellipse cx="244" cy="338" rx="15" ry="20"/><path d="M110 300 L104 420 L110 530 L96 548 L132 548 L130 420 L148 305 Z"/><path d="M190 300 L196 420 L190 530 L204 548 L168 548 L170 420 L152 305 Z"/></g>' +
  DERM.filter(d => !d.back).map(d => '<g data-a="derm" data-k="' + d.k + '" style="cursor:pointer"><circle cx="' + d.x + '" cy="' + d.y + '" r="12" fill="transparent"/><circle cx="' + d.x + '" cy="' + d.y + '" r="' + (sel && sel.k === d.k ? 7 : 5) + '" fill="' + (sel && sel.k === d.k ? '#F472B6' : '#FDE68A') + '" stroke="#02040f" stroke-width="1.5"/></g>').join('') + '</svg>' +
  '<div style="flex:1;min-width:180px">' + (sel ? '<div class="big" style="font-size:34px;color:#F9A8D4">' + sel.k + '</div><p>' + sel.a + '</p>' + (MYO.find(m => m[0] === sel.k) ? '<p class="sm"><span class="mute">' + t('Muscle test') + ':</span> ' + MYO.find(m => m[0] === sel.k)[1] + '<br><span class="mute">' + t('Reflex') + ':</span> ' + MYO.find(m => m[0] === sel.k)[2] + '</p>' : '') : '<p class="mute sm">' + t('Back-of-body levels') + ':</p>') + '<div class="list">' + DERM.filter(d => d.back).map(d => '<div class="li sm"><b style="width:46px">' + d.k + '</b><span class="g">' + d.a + '</span></div>').join('') + '</div></div></div>' +
  '<div class="card">' + cardH(t('Myotomes & reflexes')) + '<div class="list">' + MYO.map(m => '<div class="li sm"><b style="width:36px;color:#67E8F9">' + m[0] + '</b><span class="g">' + m[1] + '<br><span class="mute">' + m[2] + '</span></span></div>').join('') + '</div></div>' +
  '<div class="card">' + cardH(t('Peripheral nerves & plexus')) + '<div class="list">' + NERVES.map(n => '<div class="li sm"><span class="g"><b>' + n[0] + '</b><br>' + n[1] + '</span></div>').join('') + '</div></div>' +
  '<div class="card">' + cardH(t('Spinal cord syndromes')) + '<div class="list">' + CORD.map(n => '<div class="li sm"><span class="g"><b>' + n[0] + '</b><br>' + n[1] + '</span></div>').join('') + '</div></div>';
};

/* --- neuro exam guide with MRC grader --- */
const MUSC = [['Shoulder abduction', 'C5'], ['Elbow flexion', 'C5–6'], ['Wrist extension', 'C6'], ['Elbow extension', 'C7'], ['Finger flexion', 'C8'], ['Finger spreading', 'T1'], ['Hip flexion', 'L2'], ['Knee extension', 'L3'], ['Ankle dorsiflexion', 'L4'], ['Big-toe extension', 'L5'], ['Ankle plantarflexion', 'S1']];
const REFL = [['Biceps', 'C5–6'], ['Triceps', 'C7'], ['Knee', 'L3–4'], ['Ankle', 'S1']];
const EXAM = [
  ['Mental status', ['Alert? Oriented to time, place and person?', 'Attention: months of the year backwards.', 'Language: naming, repeating, following a 3-step command.', 'Memory: recall 3 words after 5 minutes.']],
  ['Cranial nerves', ['II: acuity, fields by confrontation, pupils and fundus.', 'III, IV, VI: follow a finger in an H pattern; ask about double vision.', 'V: face sensation; clench jaw.', 'VII: raise eyebrows, close eyes tight, smile (forehead spared in a stroke, involved in Bell palsy).', 'VIII: whisper test; IX/X: say "aah", watch the palate; XI: shrug; XII: tongue out — points to the weak side.']],
  ['Motor', ['Look for wasting and twitching (fasciculations).', 'Tone: slow and fast passive movement — spasticity (catch) or rigidity (lead-pipe, cogwheel).', 'Pronator drift: arms out, palms up, eyes closed for 10 s.', 'Power: grade each muscle with the MRC scale below.']],
  ['Reflexes', ['Grade 0 absent, 1 reduced, 2 normal, 3 brisk, 4 clonus.', 'Plantar: stroke the outer sole — big toe up (extensor) is a Babinski sign = upper motor neuron.']],
  ['Sensation', ['Pin-prick and temperature (spinothalamic).', 'Vibration with a 128 Hz tuning fork and joint position (dorsal columns).', 'Look for a level on the trunk, a dermatome pattern, or glove-and-stocking loss.']],
  ['Coordination & gait', ['Finger-nose and heel-shin tests; rapid alternating hand movements.', 'Romberg: feet together, eyes closed — falling suggests a position-sense problem.', 'Walk, turn, heel-to-toe walk. Note shuffling, wide base, foot drop or spastic gait.']]
];
const MRC = ['0 · No contraction', '1 · Flicker', '2 · Moves with gravity removed', '3 · Moves against gravity', '4 · Against some resistance', '5 · Normal'];
V.exam = () => header('Neuro-exam guide') + EXAM.map(s => '<details class="card"><summary style="cursor:pointer;min-height:24px"><b>' + t(s[0]) + '</b></summary><ul class="sm">' + s[1].map(x => '<li>' + x + '</li>').join('') + '</ul></details>').join('') +
  '<form id="mrcf" class="card">' + cardH(t('MRC power & reflex chart')) + '<p class="mute sm">' + MRC.join(' · ') + '</p><div class="scroll"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr class="mute"><th style="text-align:left">' + t('Muscle') + '</th><th>R</th><th>L</th></tr>' +
  MUSC.map((m, i) => '<tr style="border-top:1px solid var(--line)"><td style="padding:4px">' + m[0] + ' <span class="mute">' + m[1] + '</span></td>' + ['R', 'L'].map(s => '<td style="padding:4px"><select id="mr' + s + i + '" aria-label="' + m[0] + ' ' + s + '" style="min-height:36px;padding:4px">' + [5, 4, 3, 2, 1, 0].map(v => '<option>' + v + '</option>').join('') + '</select></td>').join('') + '</tr>').join('') +
  REFL.map((m, i) => '<tr style="border-top:1px solid var(--line)"><td style="padding:4px">' + m[0] + ' ' + t('reflex') + ' <span class="mute">' + m[1] + '</span></td>' + ['R', 'L'].map(s => '<td style="padding:4px"><select id="rf' + s + i + '" aria-label="' + m[0] + ' reflex ' + s + '" style="min-height:36px;padding:4px">' + [2, 3, 4, 1, 0].map(v => '<option>' + v + '</option>').join('') + '</select></td>').join('') + '</tr>').join('') +
  '<tr style="border-top:1px solid var(--line)"><td style="padding:4px">' + t('Plantar') + '</td>' + ['R', 'L'].map(s => '<td style="padding:4px"><select id="pl' + s + '" style="min-height:36px;padding:4px"><option>Down</option><option>Up</option></select></td>').join('') + '</tr></table></div>' +
  '<button class="btn p" type="submit" style="width:100%;margin-top:12px">' + t('Check & save') + '</button><div id="mrcr"></div></form>';
function examSummary() {
  const out = [], weak = [];
  MUSC.forEach((m, i) => { const r = +$('#mrR' + i).value, l = +$('#mrL' + i).value; if (r < 5 || l < 5) weak.push(m[0] + ' R' + r + '/L' + l); if (Math.abs(r - l) >= 1) out.push(m[0] + ' differs between sides (' + m[1] + ')'); });
  const rf = REFL.map((m, i) => [m[0], +$('#rfR' + i).value, +$('#rfL' + i).value]);
  const brisk = rf.some(x => x[1] >= 3 || x[2] >= 3), low = rf.some(x => x[1] <= 1 || x[2] <= 1), bab = $('#plR').value === 'Up' || $('#plL').value === 'Up';
  let pat = '';
  if (bab || brisk) pat = 'Upper motor neuron pattern (brain or spinal cord).';
  else if (low && weak.length) pat = 'Lower motor neuron pattern (nerve root, nerve or anterior horn).';
  else if (weak.length) pat = 'Weakness with normal reflexes — consider muscle or neuromuscular junction.';
  return { weak: weak, notes: out, pat: pat, bab: bab };
}

/* --- vision: fields, diplopia, pupils --- */
let VF = 0, DIP = { p: 0, g: [0, 0] }, PUP = { c: 0, light: '', near: false };
V.vision = () => header('Vision simulators') +
  '<div class="card">' + cardH(t('Visual field defects')) + '<select id="vfsel" aria-label="Choose a field defect" style="margin-top:6px">' + VFIELDS.map((v, i) => '<option value="' + i + '"' + (i === VF ? ' selected' : '') + '>' + t(v.n) + '</option>').join('') + '</select>' +
  '<div class="grid2" style="margin-top:10px"><div><div class="mute sm">' + t('Left eye') + '</div><canvas id="vfl" width="300" height="220" style="width:100%;border-radius:12px"></canvas></div><div><div class="mute sm">' + t('Right eye') + '</div><canvas id="vfr" width="300" height="220" style="width:100%;border-radius:12px"></canvas></div></div><p class="sm" id="vft"></p></div>' +
  '<div class="card">' + cardH(t('Double vision (diplopia)')) + '<div class="row">' + ['Right CN VI palsy', 'Right CN IV palsy', 'Right CN III palsy'].map((n, i) => '<button class="chip ' + (i === DIP.p ? 'on' : '') + '" data-a="dipP" data-i="' + i + '">' + t(n) + '</button>').join('') + '</div>' +
  '<canvas id="dip" width="600" height="300" style="width:100%;margin-top:10px;border-radius:12px;background:#05071a"></canvas><div class="row" style="justify-content:center;margin-top:8px">' + [['Look left', -1, 0], ['Look up', 0, -1], ['Straight', 0, 0], ['Look down', 0, 1], ['Look right', 1, 0]].map(g => '<button class="btn sm" data-a="dipG" data-x="' + g[1] + '" data-y="' + g[2] + '">' + t(g[0]) + '</button>').join('') + '</div><p class="sm" id="dipt"></p></div>' +
  '<div class="card">' + cardH(t('Pupil reflexes')) + '<select id="pupsel" aria-label="Choose a pupil condition">' + PUPILS.map((v, i) => '<option value="' + i + '"' + (i === PUP.c ? ' selected' : '') + '>' + t(v.n) + '</option>').join('') + '</select>' +
  '<svg id="pupsvg" viewBox="0 0 400 140" style="width:100%;margin-top:10px" role="img" aria-label="Two eyes with pupils"></svg><div class="row" style="justify-content:center"><button class="btn sm" data-a="pupL" data-s="R">' + t('Light: right eye') + '</button><button class="btn sm" data-a="pupL" data-s="L">' + t('Light: left eye') + '</button><button class="btn sm" data-a="pupL" data-s="">' + t('Dark') + '</button><button class="btn sm" data-a="pupN">' + t('Look near') + '</button></div><p class="sm" id="pupt"></p></div>';
function scene(ctx) {
  const W = 300, H = 220, g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#60A5FA'); g.addColorStop(0.6, '#BAE6FD'); g.addColorStop(0.61, '#4ADE80'); g.addColorStop(1, '#166534'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(250, 40, 20, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#B45309'; ctx.fillRect(40, 100, 60, 45); ctx.fillStyle = '#991B1B'; ctx.beginPath(); ctx.moveTo(32, 102); ctx.lineTo(70, 72); ctx.lineTo(108, 102); ctx.fill();
  ctx.fillStyle = '#78350F'; ctx.fillRect(205, 110, 10, 40); ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(210, 100, 26, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(150, 120, 9, 0, 6.283); ctx.fill(); ctx.fillRect(144, 129, 12, 28);
  ctx.strokeStyle = '#F43F5E'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(144, 110); ctx.lineTo(156, 110); ctx.moveTo(150, 104); ctx.lineTo(150, 116); ctx.stroke();
}
function drawFields() {
  const v = VFIELDS[VF]; [['L', '#vfl'], ['R', '#vfr']].forEach(e => { const cv = $(e[1]); if (!cv) return; const ctx = cv.getContext('2d'); scene(ctx); const img = ctx.getImageData(0, 0, 300, 220), d = img.data;
    for (let y = 0; y < 220; y++) for (let x = 0; x < 300; x++) { const nx = (x - 150) / 150, ny = (y - 110) / 110; if (v.m(e[0], nx, ny)) { const o = (y * 300 + x) * 4; d[o] = d[o + 1] = d[o + 2] = 8; } }
    ctx.putImageData(img, 0, 0); });
  $('#vft').textContent = t(v.l);
}
function drawDip() {
  const cv = $('#dip'); if (!cv) return; const ctx = cv.getContext('2d'), gx = DIP.g[0], gy = DIP.g[1];
  let ax, ay, ptosis = false;
  if (DIP.p === 0) { ax = Math.min(gx, 0) - (gx >= 0 ? 0.15 : 0); ay = gy; }
  else if (DIP.p === 1) { ax = gx; ay = gy > 0 ? gy * (gx < 0 ? 0.15 : 0.6) - 0.15 : gy - 0.15; }
  else { ax = Math.max(gx, 0.55); ay = 0.45; ptosis = true; }
  const dx = (gx - ax), dy = (gy - ay);
  ctx.fillStyle = '#05071a'; ctx.fillRect(0, 0, 600, 300);
  const lamp = (x, y, a) => { ctx.globalAlpha = a; ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(x, y, 26, 0, 6.283); ctx.fill(); ctx.fillStyle = '#A16207'; ctx.fillRect(x - 5, y + 24, 10, 40); ctx.globalAlpha = 1; };
  lamp(300, 70, 1); if (Math.hypot(dx, dy) > 0.05) lamp(300 + dx * 70, 70 + dy * 50, 0.45);
  const eye = (cx, ix, iy, lid, dil) => { ctx.fillStyle = '#F1F5F9'; ctx.beginPath(); ctx.ellipse(cx, 220, 70, 40, 0, 0, 6.283); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.ellipse(cx, 220, 70, 40, 0, 0, 6.283); ctx.clip(); ctx.fillStyle = '#0E7490'; ctx.beginPath(); ctx.arc(cx + ix * 34, 220 + iy * 18, 24, 0, 6.283); ctx.fill(); ctx.fillStyle = '#020617'; ctx.beginPath(); ctx.arc(cx + ix * 34, 220 + iy * 18, dil ? 15 : 9, 0, 6.283); ctx.fill(); if (lid) { ctx.fillStyle = '#C08457'; ctx.fillRect(cx - 80, 170, 160, 48); } ctx.restore(); };
  eye(190, -ax, ay, ptosis, ptosis); eye(410, -gx, gy, false, false);
  ctx.fillStyle = '#94A3B8'; ctx.font = '14px Inter, sans-serif'; ctx.fillText(t('Right eye'), 160, 285); ctx.fillText(t('Left eye'), 382, 285);
  $('#dipt').textContent = t(['Right CN VI (abducens): the right eye cannot turn outward. Double images sit side by side and separate most when looking right. Causes: raised brain pressure, diabetes, stroke.', 'Right CN IV (trochlear): vertical double vision, worst looking down and to the left (reading, stairs). People tilt the head away from the weak side.', 'Right CN III (oculomotor): eye down and out, droopy lid, large pupil. A painful one with a big pupil can be an aneurysm — emergency.'][DIP.p]);
}
function drawPup() {
  const svg = $('#pupsvg'); if (!svg) return; const c = PUP.c, L = PUP.light; let r = 5, l = 5, pr = 0, pl = 0, irr = false;
  if (c === 0) { if (L) { r = l = 2.5; } }
  if (c === 1) { if (L === 'R') r = l = 2.5; if (L === 'L') r = l = 4.2; }
  if (c === 2) { r = 7; pr = 1; if (L === 'L' || L === 'R') l = 2.5; }
  if (c === 3) { l = 3; r = 5; pl = 0.4; if (L) { r = 2.6; l = 2; } }
  if (c === 4) { r = l = 2.4; irr = true; if (PUP.near) r = l = 1.7; }
  if (PUP.near && c !== 4) { if (c !== 2) r = Math.min(r, 2.6); l = Math.min(l, 2.6); }
  const eye = (cx, p, lid, lit) => '<ellipse cx="' + cx + '" cy="70" rx="80" ry="45" fill="#F1F5F9"/><circle cx="' + cx + '" cy="70" r="34" fill="#4D7C0F"/><' + (irr ? 'ellipse rx="' + p * 4.6 + '" ry="' + p * 3.8 + '"' : 'circle r="' + p * 4.6 + '"') + ' cx="' + cx + '" cy="70" fill="#020617" style="transition:all .6s"/>' + (lid ? '<rect x="' + (cx - 82) + '" y="20" width="164" height="' + (lid * 50 + 4) + '" fill="#C08457"/>' : '') + (lit ? '<circle cx="' + cx + '" cy="16" r="10" fill="#FDE047"/>' : '');
  svg.innerHTML = eye(100, r, pr, L === 'R') + eye(300, l, pl, L === 'L') + '<text x="70" y="135" fill="#94A3B8" font-size="13">' + esc(t('Right eye')) + '</text><text x="272" y="135" fill="#94A3B8" font-size="13">' + esc(t('Left eye')) + '</text>';
  $('#pupt').textContent = t(PUPILS[c].d);
}
AFTER.vision = () => { drawFields(); drawDip(); drawPup(); };

/* --- lesion localiser --- */
V.localize = () => header('Lesion localiser') + '<p class="mute sm">' + t('Tick the findings. Neurolen suggests the most likely level using classic localisation rules — a teaching aid, not a diagnosis.') + '</p><form id="locf" class="card">' + FINDS.map(f => '<label style="display:flex;gap:10px;align-items:center;color:var(--ink)"><input type="checkbox" id="lf_' + f[0] + '">' + f[1] + '</label>').join('') + '<button class="btn p" type="submit" style="width:100%;margin-top:12px">' + t('Localise') + '</button></form><div id="locr"></div>';
function localise() {
  const on = {}; FINDS.forEach(f => on[f[0]] = $('#lf_' + f[0]).checked);
  const sc = LOCS.map(l => [Object.keys(l.w).reduce((a, k) => a + (on[k] ? l.w[k] : 0), 0), l]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 3);
  if (!sc.length) return '<div class="card"><p class="sm" style="margin:0">' + t('Tick at least one finding.') + '</p></div>';
  const max = sc[0][0];
  return '<div class="card">' + cardH(t('Most likely level')) + sc.map((x, i) => '<div style="margin-top:10px"><div class="row" style="justify-content:space-between"><b style="' + (i ? '' : 'color:#67E8F9') + '">' + x[1].n + '</b><span class="mute sm">' + Math.round(x[0] / max * 100) + '%</span></div><div class="bar"><i style="width:' + x[0] / max * 100 + '%"></i></div><p class="sm" style="margin:6px 0 0">' + x[1].d + '</p></div>').join('') + (on.umn && on.lmn ? '<p class="sm" style="color:#FDE68A">' + t('Both upper and lower motor neuron signs: think of motor neuron disease or cervical myeloradiculopathy.') + '</p>' : '') + '<p class="mute sm">' + t('New weakness, speech or vision loss — call 108.') + '</p></div>';
}

/* --- nutrition & hydration --- */
V.nutrition = () => {
  const p = cur().id, d = today(); S.nut = S.nut || {}; S.nut[p] = S.nut[p] || {}; const n = S.nut[p][d] || {};
  const score = nd => NUTR.reduce((a, x) => a + (x[2] === 1 ? Math.min(nd[x[0]] || 0, 2) : x[2] === -1 ? -Math.min(nd[x[0]] || 0, 2) : 0), 0);
  const days = []; for (let i = 6; i >= 0; i--) days.push(daysAgo(i));
  const w = (S.water[p] || {})[d] || 0;
  return header('Brain nutrition') + '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="mute sm">' + t('Brain food score today') + '</div><div class="big" style="font-size:32px">' + Math.max(0, score(n)) + ' / 16</div></div><div style="text-align:right"><div class="mute sm">' + t('Water') + '</div><div class="big" style="font-size:22px">' + (w / 1000).toFixed(2) + ' / 2.5 L</div><button class="btn sm" data-a="water">+250 ml</button></div></div><div class="bar" style="margin-top:8px"><i style="width:' + Math.min(100, w / 25) + '%"></i></div></div>' +
  '<div class="list" style="margin-top:12px">' + NUTR.map(x => '<div class="li"><div class="g"><b class="sm">' + t(x[1]) + '</b><div class="mute" style="font-size:12px">' + (x[2] === 1 ? t('Aim for 1–2 a day') : x[2] === -1 ? t('Keep low') : t('Stop caffeine 8 h before bed')) + '</div></div><button class="btn sm" data-a="nut" data-k="' + x[0] + '" data-d="-1" aria-label="Less">−</button><b style="width:24px;text-align:center">' + (n[x[0]] || 0) + '</b><button class="btn sm p" data-a="nut" data-k="' + x[0] + '" data-d="1" aria-label="More">+</button></div>').join('') + '</div>' +
  '<div class="card">' + cardH(t('Last 7 days')) + '<div class="chart">' + days.map(dd => { const s = Math.max(0, score(S.nut[p][dd] || {})); return '<i title="' + dd + '" style="height:' + Math.max(3, s / 16 * 100) + '%"></i>'; }).join('') + '</div><p class="mute sm">' + t('Based on MIND-style eating: greens, berries, nuts, fish, whole grains and pulses support brain health.') + '</p></div>';
};

/* --- flashcards & case quiz --- */
function buildCards() {
  const C = [];
  const add = (topic, q, a) => C.push([topic, q, a]);
  CRANIAL.forEach(c => { add('Cranial nerves', 'Cranial nerve ' + c[0] + ' is called?', c[1]); add('Cranial nerves', 'Which cranial nerve: ' + c[2].toLowerCase() + '?', c[0] + ' — ' + c[1]); add('Cranial nerves', 'What does the ' + c[1] + ' nerve do?', c[2]); });
  DERM.forEach(d => { add('Dermatomes', 'Which skin area does ' + d.k + ' supply?', d.a); add('Dermatomes', 'Which dermatome covers: ' + d.a.toLowerCase() + '?', d.k); });
  MYO.forEach(m => { add('Myotomes & reflexes', 'Main movement tested for ' + m[0] + '?', m[1]); add('Myotomes & reflexes', 'Which root: ' + m[1].toLowerCase() + '?', m[0]); if (m[2] !== '—') add('Myotomes & reflexes', 'Reflex linked to ' + m[0] + '?', m[2]); });
  DRUGS.forEach(d => { add('Drugs', d.n + ' is used for?', d.u); add('Drugs', 'How does ' + d.n + ' work?', d.m); add('Drugs', 'What to monitor with ' + d.n + '?', d.w); add('Drugs', 'Common side effects of ' + d.n + '?', d.s); });
  BRAIN.forEach(b => { add('Brain regions', 'Function of the ' + b.n.toLowerCase() + '?', b.f); add('Brain regions', 'Damage to the ' + b.n.toLowerCase() + ' causes?', b.d); });
  BSTEM.forEach(b => { add('Brainstem syndromes', b[0] + ' — where is the lesion?', b[1]); add('Brainstem syndromes', b[0] + ' — key signs?', b[2]); add('Brainstem syndromes', 'Name the syndrome: ' + b[2].toLowerCase(), b[0]); });
  TRACTS.forEach(r => { add('Tracts & cord', r[0] + ' carries?', r[1]); add('Tracts & cord', 'Where does the ' + r[0].toLowerCase() + ' cross?', r[2]); });
  CORD.forEach(r => { add('Tracts & cord', r[0] + ' — features?', r[1]); add('Tracts & cord', 'Name the cord syndrome: ' + r[1].toLowerCase(), r[0]); });
  NT.forEach(n => { add('Neurotransmitters', 'Role of ' + n[0] + '?', n[1]); add('Neurotransmitters', 'Which messenger: ' + n[1].split(';')[0].toLowerCase() + '?', n[0]); });
  NERVES.forEach(n => { add('Peripheral nerves', n[0] + ' — features?', n[1]); add('Peripheral nerves', 'Which nerve: ' + n[1].split(';')[0].toLowerCase() + '?', n[0]); });
  EEG.forEach(e => { add('EEG & scans', e[0] + ' EEG frequency?', e[1]); add('EEG & scans', e[0] + ' waves are seen in?', e[2]); });
  SCANS.forEach(s => { add('EEG & scans', 'What does ' + s[0] + ' show?', s[1]); });
  CSF.forEach(c => add('EEG & scans', 'CSF in ' + c[0].toLowerCase() + ' meningitis/state: cells, protein, glucose?', c[2] + '; protein ' + c[3].toLowerCase() + '; glucose ' + c[4].toLowerCase()));
  VFIELDS.slice(1).forEach(v => { add('Vision', 'Lesion causing ' + v.n.toLowerCase() + '?', v.l); });
  PUPILS.slice(1).forEach(v => add('Vision', 'Features of ' + v.n + '?', v.d));
  ANS.forEach(r => add('Autonomic', 'Sympathetic vs parasympathetic effect on ' + r[0].toLowerCase() + '?', r[1] + ' / ' + r[2]));
  SCALES.filter(s => s.bands).forEach(s => s.bands.forEach((b, i) => add('Scales', s.name.split(' ·')[0] + ' score up to ' + b[0] + (i ? ' (from ' + (s.bands[i - 1][0] + 1) + ')' : '') + ' means?', b[1])));
  REDFLAGS.forEach(r => r.x.forEach(x => add('Red flags', 'Is this a red flag in ' + r.t.toLowerCase() + ': ' + x.toLowerCase() + '?', 'Yes — emergency care')));
  MRC.forEach(m => add('Exam', 'MRC power grade ' + m.split(' · ')[0] + '?', m.split(' · ')[1]));
  ['Absent', 'Reduced', 'Normal', 'Brisk', 'Clonus'].forEach((r, i) => add('Exam', 'Reflex grade ' + i + '?', r));
  SCALES.filter(s => s.id === 'gcs')[0].items.forEach(it => it.o.forEach(o => add('Scales', 'GCS ' + it.l.toLowerCase() + ' score ' + o[0] + '?', o[1])));
  CARDS.forEach(c => add('Clinical pearls', c[0], c[1]));
  MYTHS.forEach(m => add('Myth or fact', m[0], m[1]));
  PEARLS.forEach(c => add('Clinical pearls', c[0], c[1]));
  return C;
}
let DECK = null, FC3 = { topic: 'All', i: 0, show: false, order: null };
V.learn = () => {
  DECK = DECK || buildCards();
  const topics = ['All'].concat(Array.from(new Set(DECK.map(c => c[0]))));
  const list = DECK.filter(c => FC3.topic === 'All' || c[0] === FC3.topic);
  if (!FC3.order || FC3.order.length !== list.length) FC3.order = shuffle(list.map((_, i) => i));
  const c = list[FC3.order[FC3.i % list.length]];
  return header(t('Learn')) + '<div class="card" style="display:flex;justify-content:space-between;align-items:center"><div><div class="big" style="font-size:28px">' + DECK.length + '</div><div class="mute sm">' + t('flashcards') + ' · ' + (topics.length - 1) + ' ' + t('topics') + '</div></div><button class="btn p" data-a="go" data-v="cases">' + t('Clinical case quiz') + '</button></div>' +
  '<div class="row scroll" style="flex-wrap:nowrap;margin-top:12px;padding-bottom:4px">' + topics.map(tp => '<button class="chip ' + (tp === FC3.topic ? 'on' : '') + '" data-a="fcTopic" data-t="' + esc(tp) + '" style="flex:none">' + esc(t(tp)) + '</button>').join('') + '</div>' +
  '<div class="card" style="text-align:center;min-height:210px;display:grid;place-items:center;background:linear-gradient(160deg,rgba(34,211,238,.1),rgba(139,92,246,.12))"><div><div class="mute sm">' + esc(t(c[0])) + ' · ' + (FC3.i % list.length + 1) + ' / ' + list.length + '</div><div class="big" style="font-size:19px;margin:10px 0">' + esc(c[1]) + '</div>' + (FC3.show ? '<div style="color:#67E8F9;font-size:17px">' + esc(c[2]) + '</div>' : '') + '</div></div><div class="row" style="margin-top:10px"><button class="btn" data-a="fcFlip">' + (FC3.show ? t('Hide') : t('Show answer')) + '</button><button class="btn p" data-a="fcNext">' + t('Next') + '</button></div>' +
  '<div class="sec"><h2>' + t('Brainstem syndromes') + '</h2>' + BSTEM.map(b => '<details class="card"><summary style="cursor:pointer"><b>' + b[0] + '</b> <span class="mute sm">· ' + b[1] + '</span></summary><p class="sm">' + b[2] + '</p></details>').join('') + '</div>' +
  '<div class="sec"><h2>' + t('Myth or fact?') + '</h2>' + MYTHS.map(m => '<details class="card"><summary style="cursor:pointer;min-height:24px"><b>' + m[0] + '</b></summary><p class="sm">' + m[1] + '</p></details>').join('') + '</div>';
};
let CQ = null;
V.cases = () => {
  if (!CQ) CQ = { order: shuffle(CASES.map((_, i) => i)), i: 0, score: 0, pick: null, opts: null };
  if (CQ.i >= CASES.length) { const s = CQ.score; return header('Clinical case quiz') + '<div class="card" style="text-align:center"><div class="big" style="font-size:40px">' + s + ' / ' + CASES.length + '</div><p>' + (s >= 12 ? t('Excellent localisation!') : s >= 8 ? t('Good — review the ones you missed.') : t('Keep practising with the flashcards.')) + '</p><button class="btn p" data-a="cqAgain">' + t('Again') + '</button></div>'; }
  const c = CASES[CQ.order[CQ.i]]; if (!CQ.opts) CQ.opts = shuffle(c[1].map((o, i) => [o, i === c[2]]));
  return header('Clinical case quiz') + '<div class="mute sm">' + t('Case') + ' ' + (CQ.i + 1) + ' / ' + CASES.length + ' · ' + t('Score') + ' ' + CQ.score + '</div><div class="card"><p style="margin-top:0">' + t(c[0]) + '</p><b class="sm">' + t('Where is the lesion?') + '</b><div class="list">' + CQ.opts.map((o, i) => '<button class="li" data-a="cqPick" data-i="' + i + '" style="text-align:left;' + (CQ.pick != null ? (o[1] ? 'border-color:#4ADE80;background:rgba(74,222,128,.12)' : (CQ.pick === i ? 'border-color:#FB7185;background:rgba(251,113,133,.12)' : '')) : '') + '">' + t(o[0]) + '</button>').join('') + '</div>' + (CQ.pick != null ? '<button class="btn p" data-a="cqNext" style="width:100%;margin-top:12px">' + t('Next') + '</button>' : '') + '</div>';
};

/* --- extra tools: circadian planner, orientation board, head-circumference trend --- */
function toolView3(tl) {
  if (tl === 'circadian') return '<h2 style="font-size:18px">' + t('Circadian reset planner') + '</h2><label for="cw">' + t('Wake-up time you want') + '</label><input type="time" id="cw" value="06:30"><label for="cs">' + t('Hours of sleep you need') + '</label><input type="number" id="cs" value="8" min="5" max="10" step="0.5"><button class="btn p" data-a="circ" style="width:100%;margin-top:12px">' + t('Make my plan') + '</button><div id="cplan"></div>';
  if (tl === 'orient') { const d = new Date(); return '<div style="text-align:center;padding:20px 0"><div class="big" style="font-size:44px">' + d.toLocaleDateString(undefined, { weekday: 'long' }) + '</div><div class="big" style="font-size:30px;color:#67E8F9;margin-top:8px">' + d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) + '</div><div class="big" style="font-size:56px;margin-top:14px">' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</div><div style="font-size:22px;margin-top:10px">' + (d.getHours() < 12 ? t('Morning') : d.getHours() < 17 ? t('Afternoon') : t('Evening')) + '</div><p class="mute" style="margin-top:16px">' + t('You are at home, safe. Your family is nearby.') + '</p></div>'; }
  if (tl === 'hc') { const L = mine(S.logs).filter(l => l.type === 'peds' && l.d.age != null && l.d.hc != null).sort((a, b) => a.d.age - b.d.age); if (L.length < 2) return '<h2 style="font-size:18px">' + t('Head circumference trend') + '</h2><p class="sm">' + t('Log age and head circumference at least twice to see the curve.') + '</p>'; const ax = Math.max(...L.map(l => l.d.age)) || 1, mn = Math.min(...L.map(l => l.d.hc)) - 1, mx = Math.max(...L.map(l => l.d.hc)) + 1; const pts = L.map(l => [20 + l.d.age / ax * 260, 180 - (l.d.hc - mn) / (mx - mn) * 160]); return '<h2 style="font-size:18px">' + t('Head circumference trend') + '</h2><svg viewBox="0 0 300 200" style="width:100%;background:#05071a;border-radius:12px" role="img" aria-label="Head circumference by age"><polyline fill="none" stroke="#67E8F9" stroke-width="3" points="' + pts.map(p => p.join(',')).join(' ') + '"/>' + pts.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#F9A8D4"/><text x="' + p[0] + '" y="' + (p[1] - 8) + '" fill="#E0E7FF" font-size="10" text-anchor="middle">' + L[i].d.hc + '</text>').join('') + '</svg><p class="mute sm">' + t('Compare with the WHO growth chart at your paediatrician; a sudden jump across lines needs review.') + '</p>'; }
  return null;
}

/* ---------- actions ---------- */
const A = {
  go: d => go(d.v, d.edit ? { edit: 1 } : {}), back: back, closeModal: closeModal,
  lang: () => { S.lang = { en: 'te', te: 'kn', kn: 'en' }[S.lang]; save(); render(); },
  mig: () => { S.mig = !S.mig; save(); render(); toast(S.mig ? 'Migraine mode on' : 'Migraine mode off'); },
  lockNow: () => { if (!S.pin) { toast('Set a PIN in Settings first'); go('settings'); return; } unlocked = false; PINBUF = ''; stopLoops(); render(); },
  pinKey: d => { if (d.k === '⌫') PINBUF = PINBUF.slice(0, -1); else if (PINBUF.length < 4) PINBUF += d.k; if (PINBUF.length === 4) { if (PINBUF === S.pin) { unlocked = true; PINBUF = ''; render(); return; } PINBUF = ''; toast('Wrong PIN'); } render(); },
  prof: d => { S.active = d.id; save(); render(); },
  spin: () => { if (BR) toast(BR.toggleSpin() ? '360° rotation on' : 'Rotation paused'); },
  zoom: () => { if (BR) BR.toggleZoom(); },
  inspect: () => { if (!BR) return; inspectI = (inspectI + 1) % BRAIN.length; const b = BRAIN[inspectI]; BR.view(b.v[0], b.v[1]); $('#cap').innerHTML = '<b>' + b.n + '</b> — ' + b.f; },
  region: d => { const b = BRAIN[d.i]; if (BR) BR.view(b.v[0], b.v[1]); $('#cap').innerHTML = '<b>' + b.n + '</b> — ' + b.f; scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); },
  water: () => { const p = cur().id; S.water[p] = S.water[p] || {}; S.water[p][today()] = (S.water[p][today()] || 0) + 250; save(); render(); },
  mood: d => { S.logs.push({ id: uid(), pid: cur().id, type: 'mood', at: nowLocal(), d: { m: Number(d.m) } }); save(); render(); },
  cond: d => go('cond', { id: d.id }),
  tog: (d, el) => el.classList.toggle('on'),
  dellog: d => { S.logs = S.logs.filter(l => l.id !== d.id); save(); render(); },
  befast: d => { const y = Object.assign({}, R.p.yes); y[d.k] = !y[d.k]; R.p = Object.assign({}, R.p, { yes: y }); render(); },
  notetime: () => { const d = new Date(), tm = pad(d.getHours()) + ':' + pad(d.getMinutes()); R.p = Object.assign({}, R.p, { at: tm }); S.logs.push({ id: uid(), pid: cur().id, type: 'stroke', at: nowLocal(), d: {}, note: 'BE-FAST positive — symptoms noted ' + tm + ': ' + Object.keys(R.p.yes || {}).filter(k => R.p.yes[k]).join(', ') }); save(); render(); },
  copySOS: () => { const m = cur().med; copy('EMERGENCY — ' + cur().name + ' needs help. Ambulance 108.\nBlood group: ' + (m.blood || '-') + '\nConditions: ' + (m.cond || '-') + '\nMedicines: ' + (m.meds || '-') + '\nAllergies: ' + (m.allergy || '-') + '\nDoctor: ' + (m.doc || '-') + ' ' + (m.docPh || '')); },
  szToggle: () => { if (SZ.run) { SZ.acc += Date.now() - SZ.start; SZ.run = false; } else { SZ.start = Date.now(); SZ.run = true; } $('#szbtn').textContent = SZ.run ? t('Stop') : t('Start'); },
  szReset: () => { SZ = { start: 0, acc: 0, run: false }; $('#szbtn').textContent = t('Start'); },
  szSave: () => { const sec = Math.round((SZ.acc + (SZ.run ? Date.now() - SZ.start : 0)) / 1000); if (!sec) { toast('Start the timer first'); return; } S.logs.push({ id: uid(), pid: cur().id, type: 'epilepsy', at: nowLocal(), d: { sec: sec, type: 'Not sure' }, note: 'From live timer' }); save(); toast('Saved: ' + sec + ' s seizure'); },
  tool: d => { modal('<div class="row" style="justify-content:flex-end"><button class="btn sm" data-a="closeModal">Close</button></div>' + toolView(d.t)); if (d.t === 'spiral') mountSpiral(); if (d.t === 'tap') TAP = null; },
  spClear: () => { if (SP) { SP.pts = []; SP.guide(); $('#spr').textContent = ''; } },
  spSave: () => { if (!SP || SP.score == null) { toast('Draw the spiral first'); return; } S.logs.push({ id: uid(), pid: cur().id, type: 'parkinson', at: nowLocal(), d: {}, note: 'Spiral steadiness ' + SP.score + '/100' }); save(); closeModal(); render(); toast('Spiral result saved'); },
  tapPad: d => { const now = Date.now(); if (!TAP) { TAP = { n: 0, last: '', end: now + 10000 }; const tk = () => { const r = $('#tapr'); if (!r || !TAP) return; const left = Math.max(0, Math.ceil((TAP.end - Date.now()) / 1000)); if (left <= 0) { r.textContent = TAP.n + ' taps in 10 s'; S.logs.push({ id: uid(), pid: cur().id, type: 'parkinson', at: nowLocal(), d: {}, note: 'Finger taps ' + TAP.n + ' in 10 s' }); save(); TAP = null; return; } r.textContent = TAP.n + ' taps · ' + left + ' s'; setTimeout(tk, 100); }; tk(); } if (TAP && now < TAP.end && d.s !== TAP.last) { TAP.n++; TAP.last = d.s; } },
  scale: d => go('scale', { id: d.id }),
  game: d => go('game', { id: d.id }),
  addPill: () => modal('<h2 style="font-size:18px">Add medicine</h2><form id="pillf"><label for="pl_n">Medicine name</label><input id="pl_n" required><label for="pl_d">Dose</label><input id="pl_d" placeholder="e.g. 500 mg"><label for="pl_t">Times (comma separated)</label><input id="pl_t" value="08:00, 20:00"><label for="pl_s">Tablets in stock</label><input id="pl_s" type="number" inputmode="numeric"><label for="pl_ti">Titration plan (optional)</label><input id="pl_ti" placeholder="e.g. increase 25 mg every 2 weeks"><div class="row" style="margin-top:14px"><button class="btn p" type="submit">' + t('Save') + '</button><button class="btn" type="button" data-a="closeModal">Cancel</button></div></form>'),
  take: d => pillMark(d, 'taken'), skip: d => pillMark(d, 'skipped'),
  delPill: d => { S.pills = S.pills.filter(p => p.id !== d.id); save(); render(); },
  delProf: d => modal('<h2 style="font-size:18px">Delete this profile?</h2><p class="sm">All its entries will be removed. This cannot be undone.</p><div class="row"><button class="btn r" data-a="delProfYes" data-id="' + d.id + '">Delete</button><button class="btn" data-a="closeModal">Cancel</button></div>'),
  delProfYes: d => { ['logs', 'pills', 'plog', 'scores', 'gym', 'notes'].forEach(k => S[k] = S[k].filter(x => x.pid !== d.id)); S.profiles = S.profiles.filter(p => p.id !== d.id); if (S.active === d.id) S.active = S.profiles[0].id; save(); closeModal(); render(); },
  print: () => { try { window.print(); } catch (e) { toast('Printing is blocked here — open the installed app'); } },
  copySum: () => copy(summaryText()),
  eeg: (d, el) => { document.querySelectorAll('#eegb .chip').forEach(c => c.classList.remove('on')); el.classList.add('on'); AFTER._eeg && AFTER._eeg(Number(d.i)); },
  fcFlip: () => { FC.show = !FC.show; render(); }, fcNext: () => { FC.i++; FC.show = false; render(); },
  pinOff: () => { S.pin = ''; save(); render(); toast('PIN turned off'); },
  backup: () => { try { const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'neurolen-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); toast('Backup downloaded'); } catch (e) { toast('Download blocked — use Copy backup text'); } },
  copyBackup: () => copy(JSON.stringify(S)),
  restorePaste: () => restore($('#s_paste').value),
  wipe: () => modal('<h2 style="font-size:18px">Delete all data?</h2><p class="sm">Every profile, log and setting on this device will be erased. Download a backup first if you may need it. This cannot be undone.</p><div class="row"><button class="btn r" data-a="wipeYes">Delete everything</button><button class="btn" data-a="closeModal">Cancel</button></div>'),
  ics: () => { if (!S.pills.length) { toast(t('Add a medicine first')); return; } try { const b = new Blob([icsText()], { type: 'text/calendar' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'neurolen-medicines.ics'; document.body.appendChild(a); a.click(); a.remove(); toast(t('Open the file to add reminders to your calendar')); } catch (e) { toast(t('Download blocked — use the installed app')); } },
  notif: () => { try { if (!('Notification' in window)) { toast(t('Notifications are not supported here')); return; } Notification.requestPermission().then(p => { toast(p === 'granted' ? t('Notifications on') : t('Notifications blocked')); render(); }); } catch (e) { toast(t('Notifications are not supported here')); } },
  wipeYes: () => { S = DEF(); save(); unlocked = true; closeModal(); go('home'); toast('All data deleted'); }
};
function pillMark(d, st) { const p = S.pills.find(x => x.id === d.id); S.plog.push({ pid: cur().id, pill: d.id, date: today(), time: d.tm, st: st, at: new Date().toISOString() }); if (st === 'taken' && p && p.stock !== '' && p.stock != null) p.stock = Math.max(0, Number(p.stock) - 1); save(); render(); }
function copy(txt) { try { navigator.clipboard.writeText(txt).then(() => toast('Copied'), () => fallbackCopy(txt)); } catch (e) { fallbackCopy(txt); } }
function fallbackCopy(txt) { modal('<h2 style="font-size:18px">Copy this text</h2><textarea style="min-height:220px" readonly>' + esc(txt) + '</textarea><button class="btn" data-a="closeModal" style="margin-top:10px">Close</button>'); }
function restore(txt) { try { const d = JSON.parse(txt); if (!d || !Array.isArray(d.profiles)) throw 0; S = Object.assign(DEF(), d); save(); toast('Backup restored'); go('home'); } catch (e) { toast('That is not a Neurolen backup'); } }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  if (el.dataset.a === 'closeModal' && e.target.closest('[data-stop]') && el.classList.contains('modal')) return;
  const f = A[el.dataset.a]; if (f) { e.preventDefault(); f(el.dataset, el); }
});
document.addEventListener('input', e => {
  const o = e.target.dataset && e.target.dataset.out; if (o) $('#' + o).textContent = e.target.value;
  if (e.target.id === 'dq') $('#dl').innerHTML = drugList(e.target.value);
  if ($('#scf') && ((e.target.name && /^q\d+$/.test(e.target.name)) || e.target.id === 'se_v')) scaleResult($('#scf').dataset.id);
});
document.addEventListener('change', e => {
  const id = e.target.id;
  if (id === 's_lang') { S.lang = e.target.value; save(); render(); }
  if (id === 's_mig') { S.mig = e.target.checked; save(); render(); }
  if (id === 'aimg' && e.target.files[0]) loadImg(e.target.files[0]);
  if (id === 's_file' && e.target.files[0]) { const r = new FileReader(); r.onload = () => restore(r.result); r.readAsText(e.target.files[0]); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'condf') { const c = CONDITIONS.find(x => x.id === f.dataset.id), d = readForm(c.f), al = condAlerts(c.id, d); S.logs.push({ id: uid(), pid: cur().id, type: c.id, at: $('#f_at').value || nowLocal(), d: d, note: $('#f_note').value }); save(); render(); toast(t('Saved')); if (al.length) $('#calert').innerHTML = al.map(a => '<div class="alert">' + t(a) + '</div>').join(''); }
  if (f.id === 'scf') { const r = scaleCalc(f.dataset.id); if (r.done < r.n) { toast(r.n === 1 ? t('Enter a score in range') : t('Answer all items') + ' (' + r.n + ')'); return; } scoreSave(f.dataset.id, r.sum, r.band); if (r.q9 > 0) scaleResult(f.dataset.id); else go('scales'); }
  if (f.id === 'medf') { const g = k => $('#m_' + k).value.trim(); cur().med = { blood: $('#m_blood').value, cond: g('cond'), meds: g('meds'), allergy: g('allergy'), doc: g('doc'), docPh: g('docPh'), note: g('note'), sos: [0, 1, 2].map(i => ({ name: g('sn' + i), phone: g('sp' + i) })) }; save(); toast('Medical ID saved'); R.p = {}; render(); }
  if (f.id === 'pillf') { const ti = $('#pl_t').value.split(',').map(s => s.trim()).filter(Boolean); S.pills.push({ id: uid(), pid: cur().id, name: $('#pl_n').value.trim(), dose: $('#pl_d').value.trim(), times: ti.length ? ti : ['08:00'], stock: $('#pl_s').value === '' ? '' : Number($('#pl_s').value), titr: $('#pl_ti').value.trim(), start: today() }); save(); closeModal(); render(); }
  if (f.id === 'sef') { const v = $('#se_t').value.trim(); if (v) { S.logs.push({ id: uid(), pid: cur().id, type: 'side', at: nowLocal(), d: {}, note: v }); save(); render(); } }
  if (f.id === 'pf') { const id = 'p' + uid(); S.profiles.push({ id: id, name: $('#pf_n').value.trim(), rel: $('#pf_r').value, med: {} }); S.active = id; save(); render(); }
  if (f.id === 'nf') { const v = $('#n_t').value.trim(); if (v) { S.notes.push({ id: uid(), pid: cur().id, by: $('#n_by').value.trim(), t: v, at: new Date().toISOString() }); save(); render(); } }
  if (f.id === 'pinf') { const v = $('#s_pin').value; if (!/^\d{4}$/.test(v)) { toast('PIN must be 4 digits'); return; } S.pin = v; unlocked = true; save(); render(); toast('PIN set'); }
  if (f.id === 'af') { let q = $('#aq').value.trim(); if (!q && !AIMG) return; if (!q) q = 'Explain this report in simple words.'; const lib = answer(q); if (/108 now/.test(lib)) { $('#ans').innerHTML = lib; return; } $('#ans').innerHTML = '<div class="card" id="aiw"><span class="mute sm">' + t('Neuro-Assistant is thinking…') + '</span></div>' + (lib ? '<p class="mute sm" style="margin-top:14px">' + t('From the Neurolen library') + '</p>' + lib : ''); askAI(q).then(a => { const w = $('#aiw'); if (!w) return; w.innerHTML = a ? '<div class="row" style="gap:8px"><span style="width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#67E8F9,#6D28D9)"></span><b>Neuro-Assistant AI</b></div><div class="sm">' + md(a) + '</div><p class="mute sm" style="margin-bottom:0">' + t('AI explanation, not a diagnosis. Check with your doctor.') + '</p>' : '<p class="mute sm" style="margin:0">' + (AIMG ? t('Photo explanations need the online AI, which is not connected here.') + ' ' : '') + t('AI is offline here — showing the built-in library answer.') + '</p>'; }); }
});


/* ================= PHASE 3 actions & rehab ================= */
GAMES.push(['dexterity', 'Hand dexterity taps', 'Tap the glowing square as fast as you can'], ['gaze', 'Gaze stabilisation', 'Keep eyes on the letter while turning the head'], ['balance', 'Balance timer', 'Feet together, tandem or one leg'], ['volume', 'Voice volume meter', 'Practise speaking loud and clear']);
GAME.dexterity = () => {
  const st = $('#gstage'), ctl = $('#gctl'); let on = -1, hits = 0, miss = 0, end = 0, t0 = 0, rts = [], tm, hand = 'Right';
  function grid() { st.innerHTML = '<div style="display:grid;grid-template-columns:repeat(3,72px);gap:10px">' + Array.from({ length: 9 }, (_, i) => '<button data-c="' + i + '" style="width:72px;height:72px;border-radius:16px;border:1px solid var(--line);background:' + (i === on ? 'linear-gradient(135deg,#22D3EE,#8B5CF6);box-shadow:0 0 20px #22D3EE' : 'rgba(255,255,255,.05)') + '"></button>').join('') + '</div>'; st.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (!end) return; if (+b.dataset.c === on) { hits++; rts.push(Date.now() - t0); next(); } else miss++; }); }
  function next() { let n; do { n = Math.floor(Math.random() * 9); } while (n === on); on = n; t0 = Date.now(); grid(); }
  function tick() { const left = Math.ceil((end - Date.now()) / 1000); if (left <= 0) { end = 0; on = -1; const avg = rts.length ? Math.round(rts.reduce((a, b) => a + b) / rts.length) : 0; st.innerHTML = '<div><div class="big" style="font-size:30px">' + hits + ' taps</div><p class="mute">' + hand + ' hand · ' + avg + ' ms average · ' + miss + ' misses</p></div>'; gymSave('dexterity', hand + ' ' + hits + ' taps'); start0(); return; } ctl.querySelector('#dxt') && (ctl.querySelector('#dxt').textContent = left + ' s'); tm = setTimeout(tick, 200); }
  function go2(h) { hand = h; hits = 0; miss = 0; rts = []; end = Date.now() + 30000; ctl.innerHTML = '<b id="dxt" class="big">30 s</b>'; next(); tick(); }
  function start0() { ctl.innerHTML = '<button class="btn p" id="dxr">Right hand</button><button class="btn p" id="dxl">Left hand</button>'; $('#dxr').onclick = () => go2('Right'); $('#dxl').onclick = () => go2('Left'); }
  st.innerHTML = '<p>30 seconds. Use one hand. Compare both sides over weeks.</p>'; start0(); loops.push(() => clearTimeout(tm));
};
GAME.gaze = () => {
  const st = $('#gstage'), ctl = $('#gctl'); let tm, raf, alive = true, end = 0, mode = 'vor', bpm = 80, beat = 0;
  function run(m) { mode = m; end = Date.now() + 60000; beat = 0; frame(); }
  function frame() { if (!alive) return; const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (left <= 0) { st.innerHTML = '<div class="big" style="font-size:26px">Done — 60 s</div>'; gymSave('gaze', mode + ' ' + bpm + ' bpm'); return; } const tt = Date.now() / 1000, on = Math.floor(tt * bpm / 60) !== beat; if (on) beat = Math.floor(tt * bpm / 60);
    if (mode === 'vor') st.innerHTML = '<div><div class="big" style="font-size:90px;color:' + (on ? '#67E8F9' : '#E0E7FF') + '">E</div><p class="mute">Turn your head side to side with each beat · ' + left + ' s</p></div>';
    else { const x = reduced() ? 50 : 50 + 40 * Math.sin(tt * 1.6); st.innerHTML = '<div style="position:relative;width:100%;height:160px"><span style="position:absolute;left:' + x + '%;top:50%;width:26px;height:26px;margin:-13px;border-radius:50%;background:#F472B6;box-shadow:0 0 20px #F472B6"></span></div><p class="mute">Follow the dot with your eyes only · ' + left + ' s</p>'; }
    raf = setTimeout(frame, 60); }
  st.innerHTML = '<p>Gaze stabilisation (VOR ×1): keep the letter clear while moving your head. Stop if dizziness is severe. Sit down for the first sessions.</p>';
  ctl.innerHTML = '<label for="bpm" class="sm">Speed</label><select id="bpm" style="width:110px"><option>60</option><option selected>80</option><option>100</option><option>120</option></select><button class="btn p" id="gv">Head turns</button><button class="btn" id="gp">Eye pursuit</button>';
  $('#bpm').onchange = e => bpm = +e.target.value; $('#gv').onclick = () => run('vor'); $('#gp').onclick = () => run('pursuit');
  loops.push(() => { alive = false; clearTimeout(raf); clearTimeout(tm); });
};
GAME.balance = () => {
  const st = $('#gstage'), ctl = $('#gctl'); let t0 = 0, tm, mode = 'Feet together, eyes open';
  const modes = ['Feet together, eyes open', 'Feet together, eyes closed', 'Heel-to-toe (tandem)', 'One leg, eyes open', 'One leg, eyes closed'];
  function tick() { if (!t0) return; st.innerHTML = '<div><div class="big" style="font-size:60px">' + ((Date.now() - t0) / 1000).toFixed(1) + ' s</div><p class="mute">' + mode + '</p></div>'; tm = setTimeout(tick, 100); }
  st.innerHTML = '<p>Stand near a wall or sturdy chair. Have someone with you for eyes-closed tests.</p>';
  ctl.innerHTML = '<select id="bm" aria-label="Balance position" style="width:100%">' + modes.map(m => '<option>' + m + '</option>').join('') + '</select><button class="btn p" id="bs">Start</button><button class="btn" id="bx">Stop & save</button>';
  $('#bm').onchange = e => mode = e.target.value; $('#bs').onclick = () => { t0 = Date.now(); tick(); };
  $('#bx').onclick = () => { if (!t0) return; const s = ((Date.now() - t0) / 1000).toFixed(1); t0 = 0; clearTimeout(tm); gymSave('balance', mode + ' ' + s + ' s'); st.innerHTML = '<div class="big" style="font-size:30px">' + s + ' s saved</div>'; };
  loops.push(() => clearTimeout(tm));
};
GAME.volume = () => {
  const st = $('#gstage'), ctl = $('#gctl'); let stream = null, ac = null, raf = 0, best = 0;
  function stop() { cancelAnimationFrame(raf); try { stream && stream.getTracks().forEach(x => x.stop()); ac && ac.close(); } catch (e) {} stream = null; ac = null; }
  async function start() {
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { st.innerHTML = '<p>Microphone is not available here. Open Neurolen from your own link (installed app) and allow the microphone.</p>'; return; }
    ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaStreamSource(stream), an = ac.createAnalyser(); an.fftSize = 1024; src.connect(an); const buf = new Float32Array(an.fftSize);
    const loop = () => { raf = requestAnimationFrame(loop); an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const db = 20 * Math.log10(Math.sqrt(s / buf.length) + 1e-6), lvl = Math.max(0, Math.min(100, (db + 60) * 1.8)); best = Math.max(best, lvl);
      st.innerHTML = '<div style="width:100%"><div class="big" style="font-size:40px">' + Math.round(lvl) + '</div><div style="position:relative;height:26px;border-radius:13px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:10px"><span style="position:absolute;left:60%;width:25%;top:0;bottom:0;background:rgba(74,222,128,.25)"></span><span style="position:absolute;left:0;top:0;bottom:0;width:' + lvl + '%;background:linear-gradient(90deg,#22D3EE,#8B5CF6)"></span></div><p class="mute sm">Keep your voice in the green zone. Say "aah" loudly, then read a sentence.</p></div>'; };
    loop(); ctl.innerHTML = '<button class="btn" id="vs">Stop & save</button>'; $('#vs').onclick = () => { stop(); gymSave('volume', 'peak ' + Math.round(best)); start0(); };
  }
  function start0() { ctl.innerHTML = '<button class="btn p" id="vg">Start microphone</button>'; $('#vg').onclick = start; }
  st.innerHTML = '<p>Loud-voice practice for Parkinson\'s and stroke speech rehab. Levels are relative, not exact decibels.</p>'; start0(); loops.push(stop);
};

Object.assign(A, {
  fire: () => AFTER._fire && AFTER._fire(),
  neuMy: () => { NEU.myelin = !NEU.myelin; render(); }, neuMs: () => { NEU.ms = !NEU.ms; if (NEU.ms) NEU.myelin = true; render(); },
  neuNt: d => { NEU.nt = +d.i; render(); },
  derm: d => { R.p = { k: d.k }; render(); },
  dipP: d => { DIP.p = +d.i; document.querySelectorAll('[data-a=dipP]').forEach((b, i) => b.classList.toggle('on', i === DIP.p)); drawDip(); },
  dipG: d => { DIP.g = [+d.x, +d.y]; drawDip(); },
  pupL: d => { PUP.light = d.s; PUP.near = false; drawPup(); }, pupN: () => { PUP.near = !PUP.near; PUP.light = ''; drawPup(); },
  nut: d => { const p = cur().id, dd = today(); S.nut = S.nut || {}; S.nut[p] = S.nut[p] || {}; const n = S.nut[p][dd] = S.nut[p][dd] || {}; n[d.k] = Math.max(0, (n[d.k] || 0) + Number(d.d)); save(); render(); },
  fcTopic: d => { FC3.topic = d.t; FC3.i = 0; FC3.show = false; FC3.order = null; render(); },
  fcFlip: () => { FC3.show = !FC3.show; render(); }, fcNext: () => { FC3.i++; FC3.show = false; render(); },
  cqPick: d => { if (CQ.pick != null) return; CQ.pick = +d.i; const ok = CQ.opts[CQ.pick][1]; if (ok) CQ.score++; S.caseStats = S.caseStats || {}; const k = CQ.order[CQ.i], cs = S.caseStats[k] = S.caseStats[k] || { seen: 0, ok: 0 }; cs.seen++; if (ok) cs.ok++; save(); render(); },
  cqNext: () => { CQ.i++; CQ.pick = null; CQ.opts = null; render(); }, cqAgain: () => { if (CQ) { S.caseBest = Math.max(S.caseBest || 0, CQ.score); S.caseRuns = (S.caseRuns || 0) + 1; } if (CQ) S.gym.push({ id: uid(), pid: cur().id, game: 'cases', score: CQ.score + '/' + CASES.length, at: new Date().toISOString() }); save(); CQ = null; render(); },
  circ: () => {
    const w = $('#cw').value || '06:30', need = Number($('#cs').value) || 8, [h, m] = w.split(':').map(Number), wm = h * 60 + m;
    const at = x => { x = ((x % 1440) + 1440) % 1440; return pad(Math.floor(x / 60)) + ':' + pad(x % 60); }, bed = wm - need * 60;
    $('#cplan').innerHTML = '<div class="list" style="margin-top:12px">' + [[at(wm), 'Wake up at the same time every day, weekends too'], [at(wm + 15), '20–30 minutes of outdoor morning light'], [at(bed - 8 * 60), 'Last tea or coffee'], [at(bed - 180), 'Finish dinner'], [at(bed - 60), 'Dim lights, screens off, wind-down routine'], [at(bed), 'Lights out']].map(r => '<div class="li sm"><b style="width:56px;color:#67E8F9">' + r[0] + '</b><span class="g">' + t(r[1]) + '</span></div>').join('') + '</div><p class="mute sm">' + t('If you sleep much later now, move bedtime 15 minutes earlier every 2–3 days.') + '</p>';
  }
});
document.addEventListener('submit', e => {
  const f = e.target;
  if (f.id === 'mrcf') { e.preventDefault(); const r = examSummary(); $('#mrcr').innerHTML = '<div class="card" style="margin-top:12px">' + (r.pat ? '<b style="color:#67E8F9">' + r.pat + '</b>' : '<b>' + t('Power and reflexes normal.') + '</b>') + (r.notes.length ? '<ul class="sm">' + r.notes.map(n => '<li>' + esc(n) + '</li>').join('') + '</ul>' : '') + (r.bab ? '<p class="sm">' + t('Babinski sign present — upper motor neuron.') + '</p>' : '') + '<p class="mute sm">' + t('Saved to the exam log for your doctor report.') + '</p></div>'; S.logs.push({ id: uid(), pid: cur().id, type: 'exam', at: nowLocal(), d: {}, note: 'Neuro exam: ' + (r.pat || 'normal') + (r.weak.length ? ' Weak: ' + r.weak.join(', ') : '') }); save(); }
  if (f.id === 'locf') { e.preventDefault(); $('#locr').innerHTML = localise(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'vfsel') { VF = +e.target.value; drawFields(); }
  if (e.target.id === 'pupsel') { PUP.c = +e.target.value; PUP.light = ''; PUP.near = false; drawPup(); }
});

/* ---------- extension API (Phases 4–6 live in their own files) ---------- */
window.NL = {
  V: V, AFTER: AFTER, A: A, loops: loops,
  get S() { return S; }, save: save, t: t, esc: esc, $: $, header: header, toast: toast, go: go, back: back, render: render,
  cur: cur, mine: mine, uid: uid, nowLocal: nowLocal, today: today, daysAgo: daysAgo, fmt: fmt, pad: pad, ymd: ymd, reduced: reduced,
  modal: modal, closeModal: closeModal, copy: copy, gymSave: gymSave, sleepHours: sleepHours, describe: describe, condAlerts: condAlerts,
  md: md, askAI: askAI, summaryText: summaryText, scoreSave: scoreSave, bandFor: bandFor, mountBrain: mountBrain, drawPad: drawPad,
  get R() { return R; }, setP: p => { R.p = p; }, shuffle: shuffle, answer: answer, todayHealth: todayHealth, icsText: icsText
};
/* ---------- boot ---------- */
window.addEventListener('DOMContentLoaded', () => DB.open().then(() => DB.get()).then(d => { if (d && d.profiles) S = Object.assign(DEF(), d); unlocked = !S.pin; (window.NL_BOOT || []).forEach(f => { try { f(); } catch (e) {} }); render(); brainData(() => {}); }));
}
