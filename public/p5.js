/* Neurolen Phase 5 — tests guide, report explainer & vault, scale trends, drug engine. */
(function () {
  const N = window.NL; if (!N) return;
  const { V, AFTER, A, t, esc, $ } = N;
  const L = window.NLL, DISC = window.NL_DISC;
  const H2 = h => '<h2 style="font-size:17px">' + h + '</h2>';
  const pid = () => N.cur().id;
  const arr = k => (N.S[k] = N.S[k] || []);

  /* ---------- Tests deep guide ---------- */
  let MRI = { seq: 0, les: true }, EEGI = { k: 2 };
  V.tests = p => {
    if (p.id) {
      const x = TESTS.find(z => z.id === p.id), g = TEST_GROUPS.find(z => z[0] === x.g);
      let extra = '';
      if (x.extra === 'mri') extra = '<div class="card">' + H2(t('Interactive MRI sequence atlas')) + '<div class="row" style="margin-top:6px">' + MRI_SEQ.map((s, i) => '<button class="chip ' + (i === MRI.seq ? 'on' : '') + '" data-a="mriSeq" data-i="' + i + '">' + s[0] + '</button>').join('') + '<button class="chip ' + (MRI.les ? 'on' : '') + '" data-a="mriLes">' + t('Show lesions') + '</button></div><canvas id="mric" width="420" height="420" style="width:100%;max-width:420px;display:block;margin:10px auto 0;border-radius:14px;background:#000" role="img" aria-label="Synthetic MRI slice"></canvas><p class="sm" id="mrit"></p><div class="row sm" id="mril"></div></div>';
      if (x.extra === 'eeg') extra = '<div class="card">' + H2(t('Live EEG brainwave viewer')) + '<div class="row" style="margin-top:6px">' + EEGW.map((e, i) => '<button class="chip ' + (i === EEGI.k ? 'on' : '') + '" data-a="eegW" data-i="' + i + '">' + t(e[0]) + '</button>').join('') + '</div><canvas id="eegc" width="900" height="360" style="width:100%;margin-top:10px;border-radius:14px;background:#02040f" role="img" aria-label="EEG traces"></canvas><p class="sm" id="eegd"></p></div>';
      if (x.extra === 'ncs') extra = '<div class="card">' + H2(t('Axonal vs demyelinating')) + ncsSvg() + '</div>';
      if (x.extra === 'csf') extra = '<div class="card">' + H2(t('CSF comparison')) + '<div class="scroll"><table style="width:100%;font-size:13px;border-collapse:collapse;min-width:460px"><tr class="mute">' + ['Type', 'Look', 'Cells', 'Protein', 'Glucose'].map(h => '<th style="text-align:left;padding:4px">' + t(h) + '</th>').join('') + '</tr>' + CSF_T.map(r => '<tr style="border-top:1px solid var(--line)">' + r.map((c, j) => '<td style="padding:6px 4px">' + (j ? '' : '<b>') + esc(L(c)) + (j ? '' : '</b>') + '</td>').join('') + '</tr>').join('') + '</table></div></div>';
      if (x.extra === 'blood') extra = '<div class="card">' + H2(t('Neuro blood & antibody panel')) + '<div class="list">' + BLOOD_T.map(b => '<div class="li sm"><span class="g"><b>' + esc(b[0]) + '</b><br>' + esc(L(b[1])) + '</span></div>').join('') + '</div></div>';
      return N.header(t('Neuro tests guide')) + DISC() + '<div class="card" style="background:linear-gradient(160deg,rgba(34,211,238,.1),rgba(139,92,246,.12))"><div class="mute sm">' + esc(L(g[1])) + '</div><h1 style="font-size:23px;margin-top:4px">' + esc(L(x.n)) + '</h1></div>' + extra +
        TEST_FIELDS.map(f => '<div class="card"><div class="mute sm">' + esc(L(f[1])) + '</div><p style="margin:6px 0 0">' + esc(L(x[f[0]])) + '</p></div>').join('') + (x.g === 'bed' ? '<button class="btn p" data-a="go" data-v="exam" style="width:100%;margin-top:12px">' + t('Neuro-exam: 9 parts') + '</button>' : '');
    }
    return N.header(t('Neuro tests guide')) + DISC() + '<p class="mute sm">' + TESTS.length + ' ' + t('tests explained: what, how, preparation, results, when.') + '</p>' + TEST_GROUPS.map(g => '<div class="sec"><h2>' + esc(L(g[1])) + '</h2><div class="list">' + TESTS.filter(x => x.g === g[0]).map(x => '<button class="li" data-a="testOpen" data-id="' + x.id + '" style="text-align:left"><span class="g"><b>' + esc(L(x.n)) + '</b><br><span class="mute sm">' + esc(L(x.what)) + '</span></span>' + (x.extra ? '<span class="chip on" style="min-height:26px;font-size:11px">' + t('Interactive') + '</span>' : '') + '</button>').join('') + '</div></div>').join('');
  };
  A.testOpen = d => N.go('tests', { id: d.id });
  A.mriSeq = d => { MRI.seq = +d.i; document.querySelectorAll('[data-a=mriSeq]').forEach((b, i) => b.classList.toggle('on', i === MRI.seq)); drawMRI(); };
  A.mriLes = (d, el) => { MRI.les = !MRI.les; el.classList.toggle('on', MRI.les); drawMRI(); };
  function drawMRI() {
    const cv = $('#mric'); if (!cv) return; const ctx = cv.getContext('2d'), s = MRI_SEQ[MRI.seq], I = s[2], g = v => { const c = Math.round(v * 255); return 'rgb(' + c + ',' + c + ',' + c + ')'; };
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 420, 420);
    const el = (x, y, rx, ry, col, r) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, r || 0, 0, 6.2832); ctx.fill(); };
    el(210, 210, 178, 200, g(I.fat)); el(210, 210, 168, 190, g(I.skull)); el(210, 210, 158, 180, g(I.csf)); el(210, 210, 152, 174, g(I.gm)); el(210, 212, 128, 150, g(I.wm));
    ctx.strokeStyle = g(I.csf); ctx.lineWidth = 3; for (let a = 0; a < 6.28; a += 0.28) { ctx.beginPath(); ctx.moveTo(210 + Math.cos(a) * 152, 210 + Math.sin(a) * 174); ctx.lineTo(210 + Math.cos(a) * 128, 212 + Math.sin(a) * 150); ctx.stroke(); }
    ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(210, 30); ctx.lineTo(210, 395); ctx.stroke();
    el(188, 200, 14, 52, g(I.csf), 0.18); el(232, 200, 14, 52, g(I.csf), -0.18); el(210, 262, 10, 8, g(I.csf));
    ctx.strokeStyle = g(I.vessel); ctx.lineWidth = MRI.seq === 6 ? 4 : 3; ctx.beginPath(); ctx.arc(210, 228, 22, 0, 6.2832); ctx.moveTo(195, 214); ctx.quadraticCurveTo(150, 190, 108, 200); ctx.moveTo(225, 214); ctx.quadraticCurveTo(270, 190, 312, 200); ctx.moveTo(204, 207); ctx.lineTo(196, 110); ctx.moveTo(216, 207); ctx.lineTo(224, 110); ctx.moveTo(200, 248); ctx.quadraticCurveTo(176, 300, 170, 350); ctx.moveTo(220, 248); ctx.quadraticCurveTo(244, 300, 250, 350); ctx.stroke();
    const leg = [];
    if (MRI.les) {
      ctx.fillStyle = g(I.stroke); ctx.beginPath(); ctx.moveTo(150, 176); ctx.lineTo(84, 150); ctx.quadraticCurveTo(66, 210, 84, 262); ctx.closePath(); ctx.fill(); leg.push([t('Fresh stroke (left MCA)'), I.stroke]);
      ctx.fillStyle = g(I.plaque); [[176, 152, 9, 15, 0.6], [246, 158, 8, 13, -0.5], [252, 236, 7, 11, 0.4]].forEach(p => el(p[0], p[1], p[2], p[3], g(I.plaque), p[4])); leg.push([t('MS plaques'), I.plaque]);
      el(300, 268, 7, 7, g(I.bleed)); if (MRI.seq === 5) { ctx.fillStyle = 'rgba(0,0,0,.85)'; ctx.beginPath(); ctx.arc(300, 268, 12, 0, 6.2832); ctx.fill(); } leg.push([t('Old micro-bleed'), I.bleed]);
    }
    ctx.fillStyle = '#67E8F9'; ctx.font = '600 18px Inter, sans-serif'; ctx.fillText(s[0], 14, 28); ctx.font = '12px Inter, sans-serif'; ctx.fillText('R', 14, 214); ctx.fillText('L', 398, 214);
    $('#mrit').textContent = L(s[1]);
    $('#mril').innerHTML = [[t('CSF / fluid'), I.csf], [t('Grey matter'), I.gm], [t('White matter'), I.wm], [t('Arteries'), I.vessel]].concat(leg).map(x => '<span style="display:inline-flex;align-items:center;gap:6px;margin:4px 8px 0 0"><i style="width:14px;height:14px;border-radius:4px;border:1px solid #334;background:' + g(x[1]) + '"></i>' + esc(x[0]) + '</span>').join('');
  }
  const EEGW = [['Delta', 2, 80, 'Deep sleep · 0.5–4 Hz'], ['Theta', 6, 55, 'Drowsy, light sleep · 4–8 Hz'], ['Alpha', 10, 40, 'Awake, relaxed, eyes closed · 8–13 Hz'], ['Beta', 20, 18, 'Alert, thinking · 13–30 Hz'], ['Gamma', 40, 9, 'Focused processing · 30+ Hz'], ['Sleep spindles', 13, 30, 'Stage 2 sleep: 12–14 Hz bursts on a slower background'], ['3 Hz spike-and-wave', 3, 70, 'Typical of absence epilepsy']];
  AFTER.tests = p => {
    if (!p.id) return; drawMRI();
    const cv = $('#eegc'); if (!cv) return; const ctx = cv.getContext('2d'); let alive = true, ph = 0;
    const set = () => { const e = EEGW[EEGI.k]; $('#eegd').textContent = t(e[0]) + ' — ' + t(e[3]); }; set(); AFTER._eegSet = set;
    function draw() {
      if (!alive) return; requestAnimationFrame(draw); if (!N.reduced()) ph += 0.012;
      const e = EEGW[EEGI.k]; ctx.fillStyle = '#02040f'; ctx.fillRect(0, 0, 900, 360); ctx.strokeStyle = 'rgba(148,163,255,.12)'; ctx.lineWidth = 1; for (let x = 0; x < 900; x += 75) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 360); ctx.stroke(); }
      ['Fp1–F3', 'C3–P3', 'Fp2–F4', 'O1–O2'].forEach((ch, c) => {
        const y0 = 50 + c * 85; ctx.fillStyle = '#64748B'; ctx.font = '12px monospace'; ctx.fillText(ch, 6, y0 - 28);
        ctx.strokeStyle = ['#67E8F9', '#A78BFA', '#F472B6', '#4ADE80'][c]; ctx.lineWidth = 1.6; ctx.beginPath();
        for (let x = 0; x < 900; x++) {
          const tt = x / 300 + ph + c * 0.13; let y;
          if (EEGI.k === 6) { const cyc = (tt * 3) % 1; y = cyc < 0.08 ? -e[2] * Math.sin(cyc / 0.08 * Math.PI) : e[2] * 0.5 * Math.sin((cyc - 0.08) / 0.92 * Math.PI); }
          else if (EEGI.k === 5) { const env = Math.max(0, Math.sin(tt * 0.9 * 6.283)) ** 6; y = 22 * Math.sin(tt * 5 * 6.283 + c) + env * e[2] * Math.sin(tt * e[1] * 6.283); }
          else { const amp = e[2] * (EEGI.k === 2 && c < 2 ? 0.55 : 1); y = amp * Math.sin(tt * e[1] * 6.283 + c) + amp * 0.3 * Math.sin(tt * e[1] * 2.3 * 6.283 + 1.7 * c); }
          x ? ctx.lineTo(x, y0 + y * 0.45) : ctx.moveTo(x, y0 + y * 0.45);
        }
        ctx.stroke();
      });
    }
    draw(); N.loops.push(() => { alive = false; });
  };
  A.eegW = d => { EEGI.k = +d.i; document.querySelectorAll('[data-a=eegW]').forEach((b, i) => b.classList.toggle('on', i === EEGI.k)); AFTER._eegSet && AFTER._eegSet(); };
  function ncsSvg() {
    const wave = (lat, amp, wid) => { let s = ''; for (let x = 0; x <= 280; x += 4) { const tt = (x - lat) / wid; const y = tt < 0 ? 0 : -amp * Math.exp(-((tt - 1) ** 2) * 2) + amp * 0.35 * Math.exp(-((tt - 2.4) ** 2) * 2); s += (x ? ' L' : 'M') + (x + 10) + ' ' + (60 + y).toFixed(1); } return s; };
    const rows = [[t('Normal'), 40, 40, 22, '#4ADE80'], [t('Axonal: low amplitude, normal speed'), 42, 14, 22, '#FBBF24'], [t('Demyelinating: late and spread out'), 95, 26, 42, '#F472B6']];
    return rows.map(r => '<div style="margin-top:8px"><div class="sm">' + esc(r[0]) + '</div><svg viewBox="0 0 300 80" style="width:100%;max-width:420px;background:#05071a;border-radius:10px" role="img" aria-label="' + esc(r[0]) + '"><line x1="10" y1="60" x2="290" y2="60" stroke="#334" /><path d="' + wave(r[1], r[2], r[3]) + '" fill="none" stroke="' + r[4] + '" stroke-width="2.5"/></svg></div>').join('');
  }

  /* ---------- Report explainer (coded) + optional AI wording ---------- */
  let EXP = { text: '', img: null, type: 'MRI', res: null, ai: null };
  const TYPES = ['MRI', 'CT', 'EEG', 'EMG/NCS', 'Lab', 'Prescription', 'Other'];
  function explainCoded(text) {
    const low = (text || '').toLowerCase(), found = Object.keys(TERMS3).filter(k => low.includes(k));
    const qs = []; QBANK.forEach(q => { if (q[0][0] === '*' || q[0].some(k => found.includes(k))) qs.push(q[1]); });
    const generic = qs.slice(0, 5), specific = qs.slice(5);
    const emergency = /(midline shift|herniation of the brain|acute infarct|acute haemorrhage|acute hemorrhage|large vessel occlusion|subarachnoid)/.test(low);
    return { found: found, qs: specific.concat(generic).slice(0, 10), emergency: emergency };
  }
  V.explain = () => {
    const r = EXP.res;
    return N.header(t('Report explainer')) + DISC() + '<p class="mute sm">' + t('Paste or photograph an MRI, CT, EEG, EMG or lab report. Neurolen explains the medical words with its coded dictionary and builds questions for your neurologist. It never gives a diagnosis.') + '</p>' +
      '<div class="card"><label for="ex_t">' + t('Report type') + '</label><select id="ex_t">' + TYPES.map(x => '<option' + (x === EXP.type ? ' selected' : '') + '>' + x + '</option>').join('') + '</select><label for="ex_x">' + t('Report text') + '</label><textarea id="ex_x" style="min-height:140px">' + esc(EXP.text) + '</textarea><label for="ex_i">' + t('Photo of the report (optional)') + '</label><input type="file" id="ex_i" accept="image/*"><div id="ex_p">' + (EXP.img ? '<img src="' + EXP.img + '" alt="" style="max-width:100%;border-radius:12px;margin-top:8px">' : '') + '</div>' +
      '<div class="row" style="margin-top:12px"><button class="btn p" data-a="exRun">' + t('Explain') + '</button><button class="btn" data-a="exSave">' + t('Save to medical vault') + '</button></div></div>' +
      (r ? (r.emergency ? '<div class="alert">' + t('This report mentions findings that can be urgent. If symptoms are new or worsening, call 108 or go to hospital now.') + '</div>' : '') +
        '<div class="card">' + H2(t('Medical words explained')) + (r.found.length ? r.found.map(k => '<p class="sm"><b style="color:#67E8F9">' + esc(k) + '</b> — ' + esc(L(TERMS3[k])) + '</p>').join('') : '<p class="mute sm">' + t('No known terms found. Try pasting the "Impression" or "Findings" part of the report.') + '</p>') + '</div>' +
        '<div class="card">' + H2(t('Questions to ask your neurologist')) + '<ol class="sm">' + r.qs.map(q => '<li>' + esc(L(q)) + '</li>').join('') + '</ol><button class="btn sm" data-a="exCopyQ">' + t('Copy questions') + '</button></div>' +
        '<div class="card">' + H2(t('Plain-language summary (online AI)')) + (EXP.ai ? '<div class="sm">' + EXP.ai + '</div><p class="mute sm" style="margin-bottom:0">' + t('AI explanation, not a diagnosis. Check with your doctor.') + '</p>' : '<p class="mute sm">' + t('Optional: the online assistant rewrites the explanation in simple words. Scores and questions above are coded and work offline.') + '</p><button class="btn sm" data-a="exAI">' + t('Get AI wording') + '</button>') + '</div>' : '');
  };
  function readEx() { const x = $('#ex_x'), ty = $('#ex_t'); if (x) EXP.text = x.value; if (ty) EXP.type = ty.value; }
  A.exRun = () => { readEx(); if (!EXP.text.trim() && !EXP.img) { N.toast(t('Paste report text or add a photo')); return; } EXP.res = explainCoded(EXP.text); EXP.ai = null; N.render(); };
  A.exCopyQ = () => { if (EXP.res) N.copy(EXP.res.qs.map((q, i) => (i + 1) + '. ' + L(q)).join('\n')); };
  A.exAI = async () => {
    readEx(); const w = document.querySelector('[data-a=exAI]'); if (w) w.textContent = t('Neuro-Assistant is thinking…');
    let text = null;
    try { const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 30000); const r = await fetch('api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: 'Explain this ' + EXP.type + ' report in simple words for a patient. Do not diagnose.\n' + EXP.text, lang: N.S.lang, image: EXP.img ? EXP.img.split(',')[1] : null, mime: 'image/jpeg' }), signal: ctl.signal }); clearTimeout(tm); if (r.ok) { const j = await r.json(); text = j && j.text; } } catch (e) {}
    EXP.ai = text ? N.md(text) : '<p class="mute sm">' + t('AI is offline here — showing the built-in library answer.') + '</p>'; N.render();
  };
  A.exSave = () => { readEx(); if (!EXP.text.trim() && !EXP.img) { N.toast(t('Paste report text or add a photo')); return; } arr('vault').push({ id: N.uid(), pid: pid(), date: N.today(), type: EXP.type, title: EXP.type + ' · ' + N.today(), text: EXP.text, img: EXP.img, at: new Date().toISOString() }); N.save(); N.toast(t('Saved to medical vault')); };
  function shrink(file, cb) { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.72)); }; im.src = fr.result; }; fr.readAsDataURL(file); }
  document.addEventListener('change', e => {
    if (e.target.id === 'ex_i' && e.target.files[0]) { readEx(); shrink(e.target.files[0], u => { EXP.img = u; $('#ex_p').innerHTML = '<img src="' + u + '" alt="" style="max-width:100%;border-radius:12px;margin-top:8px">'; }); }
    if (e.target.id === 'vf_i' && e.target.files[0]) shrink(e.target.files[0], u => { VNEW.img = u; $('#vf_p').innerHTML = '<img src="' + u + '" alt="" style="max-width:100%;border-radius:12px;margin-top:8px">'; });
  });

  /* ---------- Medical vault ---------- */
  let VQ = { q: '', type: 'All' }, VNEW = { img: null };
  V.vault = p => {
    const all = arr('vault').filter(v => v.pid === pid());
    if (p.id) {
      const v = all.find(x => x.id === p.id); if (!v) return N.header(t('Medical vault')) + '<p>—</p>';
      return N.header(t('Medical vault')) + DISC() + '<div class="card"><div class="mute sm">' + esc(v.date) + ' · ' + esc(v.type) + '</div><h1 style="font-size:22px;margin-top:4px">' + esc(v.title) + '</h1>' + (v.img ? '<img src="' + v.img + '" alt="' + esc(v.title) + '" style="max-width:100%;border-radius:12px;margin-top:10px">' : '') + '<p style="white-space:pre-wrap">' + esc(v.text) + '</p></div><div class="row"><button class="btn p" data-a="vExplain" data-id="' + v.id + '">' + t('Explain this report') + '</button><button class="btn" data-a="vDel" data-id="' + v.id + '">' + t('Delete') + '</button></div>';
    }
    const q = VQ.q.toLowerCase(), list = all.filter(v => (VQ.type === 'All' || v.type === VQ.type) && (!q || (v.title + ' ' + v.text + ' ' + v.type + ' ' + v.date).toLowerCase().includes(q))).sort((a, b) => (b.date + b.at).localeCompare(a.date + a.at));
    const groups = {}; list.forEach(v => { const m = v.date.slice(0, 7); (groups[m] = groups[m] || []).push(v); });
    return N.header(t('Medical vault')) + DISC() + '<p class="mute sm">' + t('Reports, prescriptions and scan summaries for') + ' ' + esc(N.cur().name) + '. ' + t('Saved only on this device.') + '</p>' +
      '<details class="card"><summary style="cursor:pointer"><b>+ ' + t('Add a record') + '</b></summary><form id="vform"><label for="vf_d">' + t('Date') + '</label><input type="date" id="vf_d" value="' + N.today() + '"><label for="vf_ty">' + t('Report type') + '</label><select id="vf_ty">' + TYPES.map(x => '<option>' + x + '</option>').join('') + '</select><label for="vf_ti">' + t('Title') + '</label><input id="vf_ti" placeholder="' + esc(t('e.g. MRI brain at city hospital')) + '"><label for="vf_x">' + t('Notes or report text') + '</label><textarea id="vf_x"></textarea><label for="vf_i">' + t('Photo (optional)') + '</label><input type="file" id="vf_i" accept="image/*"><div id="vf_p"></div><button class="btn p" type="submit" style="width:100%;margin-top:12px">' + t('Save') + '</button></form></details>' +
      '<input id="vq" placeholder="' + esc(t('Search the vault')) + '" value="' + esc(VQ.q) + '" style="margin-top:12px"><div class="row scroll" style="flex-wrap:nowrap;margin-top:8px">' + ['All'].concat(TYPES).map(x => '<button class="chip ' + (VQ.type === x ? 'on' : '') + '" data-a="vType" data-t="' + x + '" style="flex:none">' + t(x) + '</button>').join('') + '</div>' +
      (list.length ? Object.keys(groups).map(m => '<div class="sec"><h2>' + esc(new Date(m + '-01T00:00').toLocaleDateString(undefined, { month: 'long', year: 'numeric' })) + '</h2><div class="list">' + groups[m].map(v => '<button class="li" data-a="vOpen" data-id="' + v.id + '" style="text-align:left"><span class="g"><b>' + esc(v.title) + '</b><br><span class="mute sm">' + esc(v.date) + ' · ' + esc(v.type) + (v.img ? ' · ' + t('photo') : '') + '</span></span>›</button>').join('') + '</div></div>').join('') : '<p class="mute">' + t('No records yet.') + '</p>');
  };
  A.vOpen = d => N.go('vault', { id: d.id });
  A.vType = d => { VQ.type = d.t; N.render(); };
  A.vExplain = d => { const v = arr('vault').find(x => x.id === d.id); EXP = { text: v.text, img: v.img, type: TYPES.includes(v.type) ? v.type : 'Other', res: explainCoded(v.text), ai: null }; N.go('explain'); };
  A.vDel = d => N.modal('<h2 style="font-size:18px">' + t('Delete this record?') + '</h2><p class="sm">' + t('This cannot be undone.') + '</p><div class="row"><button class="btn r" data-a="vDelYes" data-id="' + d.id + '">' + t('Delete') + '</button><button class="btn" data-a="closeModal">' + t('Cancel') + '</button></div>');
  A.vDelYes = d => { N.S.vault = arr('vault').filter(x => x.id !== d.id); N.save(); N.closeModal(); N.go('vault', {}, true); };
  document.addEventListener('input', e => { if (e.target.id === 'vq') { VQ.q = e.target.value; const pos = e.target.selectionStart; N.render(); const el = $('#vq'); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} } } });
  document.addEventListener('submit', e => { if (e.target.id !== 'vform') return; e.preventDefault(); const ti = $('#vf_ti').value.trim() || $('#vf_ty').value; arr('vault').push({ id: N.uid(), pid: pid(), date: $('#vf_d').value || N.today(), type: $('#vf_ty').value, title: ti, text: $('#vf_x').value, img: VNEW.img, at: new Date().toISOString() }); VNEW = { img: null }; N.save(); N.toast(t('Saved')); N.render(); });

  /* ---------- Scale trend graphs ---------- */
  const num = s => { const m = String(s).match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : null; };
  function trendSvg(rows) {
    const pts = rows.map(r => [r.at, num(r.score)]).filter(r => r[1] != null).slice(-12); if (pts.length < 2) return '<p class="mute sm">' + t('Take this scale at least twice to see a trend.') + '</p>';
    const vs = pts.map(p => p[1]), mn = Math.min(...vs), mx = Math.max(...vs), rg = (mx - mn) || 1;
    const xy = pts.map((p, i) => [20 + i / (pts.length - 1) * 280, 90 - (p[1] - mn) / rg * 70]);
    return '<svg viewBox="0 0 320 110" style="width:100%;background:#05071a;border-radius:12px" role="img" aria-label="' + esc(t('Score trend')) + '"><polyline fill="none" stroke="url(#tg)" stroke-width="3" points="' + xy.map(p => p.join(',')).join(' ') + '"/><defs><linearGradient id="tg"><stop offset="0" stop-color="#22D3EE"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs>' + xy.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#F9A8D4"/><text x="' + p[0] + '" y="' + (p[1] - 8) + '" fill="#E0E7FF" font-size="10" text-anchor="middle">' + pts[i][1] + '</text>').join('') + '<text x="20" y="106" fill="#94A3B8" font-size="9">' + esc(N.fmt(pts[0][0]).split(' ').slice(0, 2).join(' ')) + '</text><text x="300" y="106" fill="#94A3B8" font-size="9" text-anchor="end">' + esc(N.fmt(pts[pts.length - 1][0]).split(' ').slice(0, 2).join(' ')) + '</text></svg>';
  }
  const oldScale = V.scale;
  V.scale = p => { const rows = N.mine(N.S.scores).filter(x => x.sid === p.id); return oldScale(p) + '<div class="card">' + H2(t('Score trend')) + trendSvg(rows) + (rows.length ? '<div class="list">' + rows.slice(-5).reverse().map(r => '<div class="li sm"><span class="g">' + esc(N.fmt(r.at)) + '</span><b>' + esc(r.score) + ' · ' + esc(t(r.band)) + '</b></div>').join('') + '</div>' : '') + '</div>' + DISC(); };

  /* ---------- Drug encyclopedia ---------- */
  let DQ = { q: '', c: 'all' };
  V.drugs2 = () => {
    const q = DQ.q.toLowerCase(), list = DRUGS2.filter(d => (DQ.c === 'all' || d.c === DQ.c) && (!q || (d.n[0] + ' ' + d.k.join(' ')).toLowerCase().includes(q)));
    return N.header(t('Neuro drug encyclopedia')) + DISC() + '<input id="dq2" placeholder="' + esc(t('Search medicine or brand')) + '" value="' + esc(DQ.q) + '"><div class="row scroll" style="flex-wrap:nowrap;margin-top:8px"><button class="chip ' + (DQ.c === 'all' ? 'on' : '') + '" data-a="dCat" data-c="all" style="flex:none">' + t('All') + ' (' + DRUGS2.length + ')</button>' + DRUG_CATS.map(c => '<button class="chip ' + (DQ.c === c[0] ? 'on' : '') + '" data-a="dCat" data-c="' + c[0] + '" style="flex:none">' + esc(L(c[1])) + '</button>').join('') + '</div>' +
      '<div class="list">' + list.map(d => '<div class="card" style="margin-top:0"><b>' + esc(L(d.n)) + '</b> <span class="mute sm">· ' + esc(L(DRUG_CATS.find(c => c[0] === d.c)[1])) + '</span><div class="sm" style="margin-top:6px"><span class="mute">' + t('How it works') + ':</span> ' + esc(L(d.m)) + '<br><span class="mute">' + t('Common side effects') + ':</span> ' + esc(L(d.s)) + '<br><span class="mute">' + t('Monitoring') + ':</span> ' + esc(L(d.w)) + '</div></div>').join('') + '</div><p class="mute sm">' + t('Doses are never shown — always follow your prescription.') + '</p>';
  };
  A.dCat = d => { DQ.c = d.c; N.render(); };
  document.addEventListener('input', e => { if (e.target.id === 'dq2') { DQ.q = e.target.value; const pos = e.target.selectionStart; N.render(); const el = $('#dq2'); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} } } });

  /* ---------- Smart pill engine additions ---------- */
  const matchDrugs = pills => { const ids = new Set(), cats = new Set(); pills.forEach(p => { const n = (p.name || '').toLowerCase(); DRUGS2.forEach(d => { if (d.k.some(k => n.includes(k))) { ids.add(d.id); cats.add(d.c); } }); }); return { ids: ids, cats: cats }; };
  function mohDays() {
    const since = N.daysAgo(29), days = new Set();
    N.mine(N.S.logs).filter(l => l.type === 'migraine' && l.d && l.d.pk && l.at.slice(0, 10) >= since).forEach(l => days.add(l.at.slice(0, 10)));
    const painIds = new Set(N.mine(N.S.pills).filter(p => MOH_KEYS.some(k => (p.name || '').toLowerCase().includes(k))).map(p => p.id));
    N.mine(N.S.plog).filter(x => painIds.has(x.pill) && x.st === 'taken' && x.date >= since).forEach(x => days.add(x.date));
    return days.size;
  }
  function titrDose(tp, day) { const d0 = new Date(tp.start + 'T00:00'), d1 = new Date(day + 'T00:00'), n = Math.floor((d1 - d0) / 864e5); if (n < 0) return null; return Math.min(+tp.target, +tp.dose0 + +tp.step * Math.floor(n / Math.max(1, +tp.every))); }
  const oldPills = V.pills;
  V.pills = () => {
    const ps = N.mine(N.S.pills), m = matchDrugs(ps), life = LIFE.filter(r => r[0].some(k => m.ids.has(k) || m.cats.has(k))), moh = mohDays();
    const tps = arr('titr').filter(x => x.pid === pid());
    const extra = '<div class="card">' + H2(t('Medication-overuse headache counter')) + '<div class="row" style="justify-content:space-between"><span class="sm">' + t('Painkiller / triptan days in the last 30') + '</span><b class="big" style="font-size:24px;color:' + (moh >= 10 ? '#FB7185' : '#67E8F9') + '">' + moh + '</b></div><div class="bar" style="margin-top:6px"><i style="width:' + Math.min(100, moh / 15 * 100) + '%;' + (moh >= 10 ? 'background:#FB7185' : '') + '"></i></div><p class="mute sm" style="margin-bottom:0">' + t('Limits: under 10 days a month for triptans or combination painkillers, under 15 for simple painkillers.') + '</p>' + (moh >= 10 ? '<div class="alert">' + t('High use — this can cause medication-overuse headache. Talk to your doctor about prevention.') + '</div>' : '') + '</div>' +
      (life.length ? '<div class="card">' + H2(t('Lifestyle & interaction alerts')) + '<ul class="sm">' + life.map(r => '<li>' + esc(L(r[1])) + '</li>').join('') + '</ul></div>' : '') +
      '<div class="card">' + H2(t('Titration planner')) + (tps.length ? '<div class="list">' + tps.map(tp => { const td = titrDose(tp, N.today()); const sched = []; for (let i = 0; i < 6; i++) { const d = new Date(tp.start + 'T00:00'); d.setDate(d.getDate() + i * Math.max(1, +tp.every)); const ds = N.ymd(d), v = titrDose(tp, ds); if (!sched.length || sched[sched.length - 1][1] !== v) sched.push([ds, v]); } return '<div class="li" style="flex-direction:column;align-items:stretch"><div class="row" style="justify-content:space-between"><b>' + esc(tp.name) + '</b><span class="chip on" style="min-height:28px">' + t('Today') + ': ' + (td == null ? '—' : td + ' ' + esc(tp.unit)) + '</span></div><div class="mute sm">' + sched.map(s => esc(s[0].slice(5)) + ' → ' + s[1] + ' ' + esc(tp.unit)).join(' · ') + '</div><button class="btn sm" data-a="tpDel" data-id="' + tp.id + '" style="align-self:flex-start;margin-top:6px">' + t('Remove') + '</button></div>'; }).join('') + '</div>' : '<p class="mute sm">' + t('Enter the plan exactly as your doctor wrote it; Neurolen calculates the dose for each day.') + '</p>') +
      '<details style="margin-top:8px"><summary style="cursor:pointer"><b>+ ' + t('Add titration plan') + '</b></summary><form id="tpf"><label for="tp_n">' + t('Medicine') + '</label><input id="tp_n" required><div class="grid2"><div><label for="tp_d0">' + t('Start dose') + '</label><input id="tp_d0" type="number" inputmode="decimal" required></div><div><label for="tp_u">' + t('Unit') + '</label><input id="tp_u" value="mg"></div><div><label for="tp_s">' + t('Increase by') + '</label><input id="tp_s" type="number" inputmode="decimal" required></div><div><label for="tp_e">' + t('Every (days)') + '</label><input id="tp_e" type="number" inputmode="numeric" value="7"></div><div><label for="tp_t">' + t('Target dose') + '</label><input id="tp_t" type="number" inputmode="decimal" required></div><div><label for="tp_st">' + t('Start date') + '</label><input id="tp_st" type="date" value="' + N.today() + '"></div></div><button class="btn p" type="submit" style="width:100%;margin-top:12px">' + t('Save') + '</button></form></details></div>' +
      '<div class="grid2" style="margin-top:14px"><button class="tile" data-a="go" data-v="onoff"><b>' + t("Parkinson's ON/OFF scheduler") + '</b><small>' + t('Hour-by-hour diary') + '</small></button><button class="tile" data-a="go" data-v="drugs2"><b>' + t('Neuro drug encyclopedia') + '</b><small>' + DRUGS2.length + ' ' + t('medicines') + '</small></button></div>' + DISC();
    return oldPills() + extra;
  };
  A.tpDel = d => { N.S.titr = arr('titr').filter(x => x.id !== d.id); N.save(); N.render(); };
  document.addEventListener('submit', e => { if (e.target.id !== 'tpf') return; e.preventDefault(); arr('titr').push({ id: N.uid(), pid: pid(), name: $('#tp_n').value.trim(), dose0: +$('#tp_d0').value, unit: $('#tp_u').value.trim() || 'mg', step: +$('#tp_s').value, every: +$('#tp_e').value || 7, target: +$('#tp_t').value, start: $('#tp_st').value || N.today() }); N.save(); N.toast(t('Saved')); N.render(); });

  /* ---------- Parkinson's ON/OFF scheduler ---------- */
  const OS = [['', '·', 'rgba(255,255,255,.05)'], ['on', 'ON', '#16A34A'], ['off', 'OFF', '#DC2626'], ['dys', 'DYS', '#D97706'], ['sleep', 'Zz', '#4338CA']];
  let OD = null;
  V.onoff = () => {
    OD = OD || N.today(); const st = (N.S.onoff = N.S.onoff || {}), day = ((st[pid()] = st[pid()] || {})[OD] = st[pid()][OD] || {});
    const ld = N.mine(N.S.pills).filter(p => /levodopa|carbidopa|syndopa|sinemet|tidomet|stalevo/i.test(p.name)), doseH = new Set(); ld.forEach(p => p.times.forEach(tm => doseH.add(parseInt(tm, 10))));
    const hrs = []; for (let h = 6; h <= 23; h++) hrs.push(h);
    const cnt = k => hrs.filter(h => day[h] === k).length;
    let wear = 0; hrs.forEach(h => { if (day[h] === 'off' && (doseH.has(h + 1) || doseH.has(h))) wear++; });
    return N.header(t("Parkinson's ON/OFF scheduler")) + DISC() + '<div class="row" style="justify-content:space-between"><button class="btn sm" data-a="odShift" data-d="-1">‹</button><b>' + esc(OD) + '</b><button class="btn sm" data-a="odShift" data-d="1">›</button></div>' +
      '<p class="mute sm">' + t('Tap each hour to cycle: ON → OFF → dyskinesia → asleep. Pill markers show levodopa times from your medicine list.') + '</p><div class="grid3" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + hrs.map(h => { const s = OS.find(o => o[0] === (day[h] || '')) || OS[0]; return '<button data-a="odTap" data-h="' + h + '" style="min-height:52px;border-radius:12px;border:1px solid var(--line);background:' + s[2] + ';color:#fff;font-weight:600">' + String(h).padStart(2, '0') + ':00 · ' + s[1] + (doseH.has(h) ? ' •' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="card"><div class="grid2"><div><small class="mute">ON</small><div class="big" style="font-size:22px;color:#4ADE80">' + cnt('on') + ' h</div></div><div><small class="mute">OFF</small><div class="big" style="font-size:22px;color:#FB7185">' + cnt('off') + ' h</div></div><div><small class="mute">' + t('Dyskinesia') + '</small><div class="big" style="font-size:22px;color:#FBBF24">' + cnt('dys') + ' h</div></div><div><small class="mute">' + t('Wearing-off before a dose') + '</small><div class="big" style="font-size:22px">' + wear + '</div></div></div>' + (wear >= 2 ? '<p class="sm" style="color:#FDE68A">' + t('OFF periods just before doses suggest wearing-off — share this diary with your neurologist.') + '</p>' : '') + '</div>';
  };
  A.odTap = d => { const day = N.S.onoff[pid()][OD], i = OS.findIndex(o => o[0] === (day[d.h] || '')), nx = OS[(i + 1) % OS.length][0]; if (nx) day[d.h] = nx; else delete day[d.h]; N.save(); const y = scrollY; N.render(); scrollTo(0, y); };
  A.odShift = d => { const x = new Date(OD + 'T00:00'); x.setDate(x.getDate() + +d.d); OD = N.ymd(x); N.render(); };

  window.NL_HOME = window.NL_HOME || [];
  window.NL_HOME.push(() => [['tests', 'Neuro tests guide', TESTS.length + ' ' + t('tests')], ['explain', 'Report explainer', t('Medical words + doctor questions')], ['vault', 'Medical vault', arr('vault').filter(v => v.pid === pid()).length + ' ' + t('records')], ['drugs2', 'Neuro drug encyclopedia', DRUGS2.length + ' ' + t('medicines')]]);
})();
