/* Neurolen shell — sign-in (email + password, guest mode, forgot password), hamburger menu, themes, language picker.
   Accounts live on this device: passwords are stored only as salted PBKDF2 hashes, each account has its own IndexedDB record. */
(function () {
  const N = window.NL; if (!N) return;
  const { V, A, t, esc, $ } = N;
  const AUTH_K = 'nl_auth', SES_K = 'nl_session', THEME_K = 'nl_theme', LANG_K = 'nl_lang_pending';
  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ses = lsGet(SES_K);
  window.NL_DBKEY = ses && ses.mode === 'user' && ses.email ? 'u:' + ses.email : 'state';
  window.NL_SESSION = ses;

  /* ---------- theme (device-wide, applies before first paint) ---------- */
  const THEMES = [
    ['neon', 'Neon Night', ['#22D3EE', '#8B5CF6', '#03040C']], ['royal', 'Royal Navy', ['#93C5FD', '#C9A86A', '#071233']],
    ['aurora', 'Aurora', ['#34D399', '#22D3EE', '#03140F']], ['sunset', 'Sunset', ['#FB923C', '#F472B6', '#180812']],
    ['amoled', 'AMOLED Black', ['#E5E7EB', '#64748B', '#000000']]
  ];
  const applyTheme = th => { document.body.dataset.theme = th || 'neon'; const m = document.querySelector('meta[name=theme-color]'); const T = THEMES.find(x => x[0] === th) || THEMES[0]; if (m) m.content = T[2][2]; };
  const css = document.createElement('style');
  css.textContent = `
body[data-theme=royal]:not(.mig){--bg:#050B1F;--card:rgba(201,168,106,.05);--line:rgba(201,168,106,.2);--cy:#93C5FD;--vi:#1E40AF;--vi2:#C9A86A;background:radial-gradient(120% 60% at 50% 0%,#12286B 0%,#0A1638 45%,#040918 100%) fixed}
body[data-theme=royal]:not(.mig) .btn.p{background:linear-gradient(90deg,#1E40AF,#B08D57);box-shadow:0 0 18px rgba(201,168,106,.35)}
body[data-theme=royal]:not(.mig) .top{background:rgba(5,11,31,.94)}
body[data-theme=aurora]:not(.mig){--bg:#02110D;--card:rgba(52,211,153,.05);--line:rgba(52,211,153,.18);--cy:#34D399;--vi:#0D9488;--vi2:#5EEAD4;background:radial-gradient(120% 60% at 50% 0%,#064E3B 0%,#04221C 45%,#020B08 100%) fixed}
body[data-theme=aurora]:not(.mig) .btn.p{background:linear-gradient(90deg,#059669,#0891B2);box-shadow:0 0 18px rgba(52,211,153,.35)}
body[data-theme=aurora]:not(.mig) .top{background:rgba(2,17,13,.94)}
body[data-theme=sunset]:not(.mig){--bg:#13060E;--card:rgba(251,146,60,.05);--line:rgba(244,114,182,.2);--cy:#FB923C;--vi:#BE185D;--vi2:#F472B6;background:radial-gradient(120% 60% at 50% 0%,#5B1A3A 0%,#2A0A1C 45%,#0D0409 100%) fixed}
body[data-theme=sunset]:not(.mig) .btn.p{background:linear-gradient(90deg,#EA580C,#DB2777);box-shadow:0 0 18px rgba(244,114,182,.35)}
body[data-theme=sunset]:not(.mig) .top{background:rgba(19,6,14,.94)}
body[data-theme=amoled]:not(.mig){--bg:#000;--card:rgba(255,255,255,.04);--line:rgba(255,255,255,.12);--cy:#E5E7EB;--vi:#475569;--vi2:#94A3B8;background:#000}
body[data-theme=amoled]:not(.mig) .btn.p{background:linear-gradient(90deg,#334155,#64748B);box-shadow:none}
body[data-theme=amoled]:not(.mig) .top{background:rgba(0,0,0,.95)}
.modal{z-index:70!important}
.ib svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round}
[dir=rtl] [data-a=back] svg,[dir=rtl] .zback svg{transform:scaleX(-1)}
/* drawer */
.drw{position:fixed;inset:0;z-index:40;display:flex}
.drw .bk{position:absolute;inset:0;background:rgba(0,0,0,.6);animation:dfade .25s ease}
.drw .pn{position:relative;width:min(340px,86vw);height:100%;overflow-y:auto;background:linear-gradient(180deg,rgba(14,20,60,.98),rgba(4,6,18,.98));border-inline-end:1px solid var(--line);box-shadow:0 0 40px rgba(0,0,0,.6);padding:18px 16px 30px;animation:dslide .28s cubic-bezier(.2,.8,.2,1)}
body[data-theme=royal] .drw .pn{background:linear-gradient(180deg,rgba(18,40,107,.98),rgba(4,9,24,.98))}
body[data-theme=aurora] .drw .pn{background:linear-gradient(180deg,rgba(6,78,59,.98),rgba(2,11,8,.98))}
body[data-theme=sunset] .drw .pn{background:linear-gradient(180deg,rgba(91,26,58,.98),rgba(13,4,9,.98))}
body[data-theme=amoled] .drw .pn{background:#000}
.drw .hd{display:flex;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.drw .hd img{width:56px;height:56px;border-radius:50%;box-shadow:0 0 22px rgba(56,189,248,.45)}
.drw .hd b{font-family:var(--h);letter-spacing:.14em;font-size:18px;display:block}
.drw .acct{margin:14px 0 6px;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--card);font-size:13px;color:var(--mute);word-break:break-all}
.drw .acct b{color:var(--ink);font-size:15px;display:block}
.drw .it{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:8px 10px;border:0;background:none;border-radius:12px;font-size:15px;text-align:start;color:var(--ink)}
.drw .it:hover,.drw .it:focus-visible{background:var(--card)}
.drw .it svg{width:22px;height:22px;flex:none;stroke:var(--cy);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.drw .it .v{margin-inline-start:auto;color:var(--mute);font-size:13px}
.drw .sw{display:flex;gap:10px;flex-wrap:wrap;padding:6px 10px 10px 44px}
[dir=rtl] .drw .sw{padding:6px 44px 10px 10px}
.drw .sw button{width:44px;height:44px;border-radius:50%;border:2px solid transparent}
.drw .sw button.on{border-color:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.2)}
.drw .sec{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin:16px 10px 4px}
@keyframes dfade{from{opacity:0}}@keyframes dslide{from{transform:translateX(-100%)}}
[dir=rtl] .drw .pn{animation-name:dslider}@keyframes dslider{from{transform:translateX(100%)}}
/* language grid */
.lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;max-height:60vh;overflow-y:auto;margin-top:8px}
.lgrid button{min-height:56px;border-radius:14px;border:1px solid var(--line);background:var(--card);text-align:start;padding:8px 12px}
.lgrid button b{display:block;font-size:16px}.lgrid button small{color:var(--mute);font-size:12px}
.lgrid button.on{border-color:var(--cy);background:linear-gradient(90deg,rgba(34,211,238,.18),rgba(139,92,246,.18))}
/* sign-in */
.auth{position:fixed;inset:0;z-index:55;overflow-y:auto;background:radial-gradient(90% 55% at 50% 12%,#16307A 0%,#0A1638 42%,#03040C 100%)}
body[data-theme=aurora] .auth{background:radial-gradient(90% 55% at 50% 12%,#065F46 0%,#04221C 42%,#020B08 100%)}
body[data-theme=sunset] .auth{background:radial-gradient(90% 55% at 50% 12%,#6B1F45 0%,#2A0A1C 42%,#0D0409 100%)}
body[data-theme=amoled] .auth{background:#000}
.auth .in{max-width:420px;margin:0 auto;padding:28px 20px 40px;display:flex;flex-direction:column;align-items:center}
.auth .lg{position:relative;width:150px;height:150px;margin:10px 0 6px}
.auth .lg img{width:100%;height:100%;border-radius:50%;position:relative;z-index:1;box-shadow:0 0 50px rgba(59,130,246,.45),0 0 120px rgba(139,92,246,.25)}
.auth .lg::before{content:"";position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(from 0deg,#22D3EE,#8B5CF6,#C9A86A,#22D3EE);filter:blur(14px);opacity:.55;animation:aspin 8s linear infinite}
@keyframes aspin{to{transform:rotate(360deg)}}
.auth h1{font-family:var(--h);letter-spacing:.24em;font-size:26px;margin:14px 0 2px;background:linear-gradient(90deg,#E5E7EB,#C9D6FF,#E5E7EB);-webkit-background-clip:text;background-clip:text;color:transparent}
.auth .tag{color:var(--mute);font-size:14px;margin-bottom:18px}
.auth .box{width:100%;background:rgba(10,16,48,.6);border:1px solid rgba(148,163,255,.2);border-radius:24px;padding:20px;backdrop-filter:blur(14px);box-shadow:0 20px 60px rgba(0,0,0,.45)}
.auth .tabs{display:flex;gap:6px;padding:4px;border-radius:14px;background:rgba(0,0,0,.3);margin-bottom:6px}
.auth .tabs button{flex:1;min-height:42px;border-radius:11px;border:0;background:none;color:var(--mute);font-weight:600;font-size:14px}
.auth .tabs button.on{background:linear-gradient(90deg,rgba(34,211,238,.25),rgba(139,92,246,.3));color:#fff}
.auth .pw{position:relative}.auth .pw input{padding-inline-end:70px}
.auth .pw button{position:absolute;inset-inline-end:6px;top:6px;height:34px;border:0;background:none;color:var(--cy);font-size:13px;padding:0 8px}
.auth .err{min-height:20px;color:#FDA4AF;font-size:13px;margin-top:10px}
.auth .go{width:100%;margin-top:8px;min-height:50px;font-size:16px}
.auth .lnk{background:none;border:0;color:var(--cy);font-size:14px;padding:10px 4px;min-height:44px}
.auth .or{display:flex;align-items:center;gap:10px;color:var(--mute);font-size:12px;margin:14px 0 4px;width:100%}.auth .or::before,.auth .or::after{content:"";flex:1;height:1px;background:var(--line)}
.auth .guest{width:100%;min-height:50px;border-radius:14px;border:1px solid rgba(201,168,106,.45);background:rgba(201,168,106,.08);color:#F5E6C8;font-weight:600;font-size:15px}
.auth .tl{position:absolute;top:14px;inset-inline-end:14px;display:flex;gap:8px;z-index:2}
.auth .tl button{min-height:40px;border-radius:999px;border:1px solid var(--line);background:rgba(0,0,0,.35);padding:0 14px;font-size:13px;color:var(--ink);display:flex;align-items:center;gap:6px}
.auth .tl svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8}
.auth .code{font-family:ui-monospace,monospace;font-size:22px;letter-spacing:.08em;text-align:center;padding:16px;border-radius:14px;border:1px dashed rgba(201,168,106,.6);background:rgba(201,168,106,.08);color:#F5E6C8;margin:10px 0;user-select:all}
.auth .note{color:var(--mute);font-size:12px;text-align:center;margin-top:16px;line-height:1.5}
.auth label.ck{display:flex;gap:10px;align-items:center;color:var(--ink);font-size:13px}
.auth label.ck input{width:20px;min-height:20px}`;
  document.head.appendChild(css);
  const startTheme = () => applyTheme(lsGet(THEME_K) || 'neon');
  if (document.body) startTheme(); else document.addEventListener('DOMContentLoaded', startTheme);

  /* ---------- crypto helpers ---------- */
  const enc = new TextEncoder();
  const b64 = buf => btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const rand = n => crypto.getRandomValues(new Uint8Array(n));
  async function pbkdf2(secret, saltB64) {
    const key = await crypto.subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveBits']);
    return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unb64(saltB64), iterations: 150000, hash: 'SHA-256' }, key, 256));
  }
  const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const newCode = () => Array.from(rand(16), b => ALPH[b % 32]).join('').replace(/(.{4})(?=.)/g, '$1-');
  const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const normEmail = e => String(e || '').trim().toLowerCase();
  const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  const users = () => (lsGet(AUTH_K) || { users: {} }).users;
  const saveUsers = u => lsSet(AUTH_K, { v: 1, users: u });

  /* raw IndexedDB copy (guest data → new account) */
  function idbCopy(from, to) {
    return new Promise(res => {
      try {
        const q = indexedDB.open('neurolen', 1);
        q.onupgradeneeded = () => q.result.createObjectStore('kv');
        q.onsuccess = () => { const db = q.result; try { const g = db.transaction('kv').objectStore('kv').get(from); g.onsuccess = () => { if (!g.result) return res(false); const w = db.transaction('kv', 'readwrite'); w.objectStore('kv').put(g.result, to); w.oncomplete = () => res(true); w.onerror = () => res(false); }; g.onerror = () => res(false); } catch (e) { res(false); } };
        q.onerror = () => res(false);
      } catch (e) { res(false); }
    });
  }
  const restart = () => { try { location.reload(); } catch (e) { N.go('home'); } };

  /* ---------- sign-in view ---------- */
  let AU = { mode: 'in', err: '', code: '', busy: false, show: false };
  const ICO = {
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  const fld = (id, label, type, ac, ph) => '<label for="' + id + '">' + esc(t(label)) + '</label>' + (type === 'password' ? '<div class="pw"><input id="' + id + '" type="' + (AU.show ? 'text' : 'password') + '" autocomplete="' + ac + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '><button type="button" data-a="auShow">' + esc(t('Show')) + '</button></div>' : '<input id="' + id + '" type="' + type + '" autocomplete="' + ac + '"' + (type === 'email' ? ' inputmode="email" autocapitalize="off" spellcheck="false"' : '') + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>');
  V.signin = p => {
    if (p && p.mode && !AU.touched) { AU.mode = p.mode; }
    const s = window.NL_SESSION, closeBtn = s ? '<button data-a="back" aria-label="' + esc(t('Back')) + '">' + ICO.close + '</button>' : '';
    const langName = ((window.NL_LANGS || []).find(l => l[0] === N.S.lang) || ['', 'English'])[1];
    let body;
    if (AU.mode === 'code') body = '<h2 style="font-size:18px;margin:0">' + esc(t('Your recovery code')) + '</h2><div class="code">' + esc(AU.code) + '</div><p class="sm" style="color:#F5E6C8">' + esc(t('Save this code safely. It is the only way to reset your password on this device.')) + '</p><div class="row"><button class="btn" data-a="auCopy">' + esc(t('Copy')) + '</button></div><button class="btn p go" data-a="auDone">' + esc(t('I have saved it')) + '</button>';
    else if (AU.mode === 'forgot') body = '<h2 style="font-size:18px;margin:0 0 4px">' + esc(t('Reset password')) + '</h2><form id="auF" novalidate>' + fld('au_e', 'Email', 'email', 'username') + fld('au_c', 'Recovery code', 'text', 'off', 'XXXX-XXXX-XXXX-XXXX') + fld('au_p', 'New password', 'password', 'new-password') + fld('au_p2', 'Confirm password', 'password', 'new-password') + '<div class="err" role="alert">' + esc(AU.err) + '</div><button class="btn p go" type="submit"' + (AU.busy ? ' disabled' : '') + '>' + esc(t('Reset password')) + '</button></form><div style="text-align:center"><button class="lnk" data-a="auMode" data-m="in">' + esc(t('Back')) + ' · ' + esc(t('Sign in')) + '</button></div>';
    else body = '<div class="tabs" role="tablist"><button role="tab" aria-selected="' + (AU.mode === 'in') + '" class="' + (AU.mode === 'in' ? 'on' : '') + '" data-a="auMode" data-m="in">' + esc(t('Sign in')) + '</button><button role="tab" aria-selected="' + (AU.mode === 'up') + '" class="' + (AU.mode === 'up' ? 'on' : '') + '" data-a="auMode" data-m="up">' + esc(t('Create account')) + '</button></div>' +
      '<form id="auF" novalidate>' + (AU.mode === 'up' ? fld('au_n', 'Name', 'text', 'name') : '') + fld('au_e', 'Email', 'email', AU.mode === 'up' ? 'email' : 'username', 'name@example.com') + fld('au_p', 'Password', 'password', AU.mode === 'up' ? 'new-password' : 'current-password') + (AU.mode === 'up' ? fld('au_p2', 'Confirm password', 'password', 'new-password') + '<label class="ck" style="margin-top:12px"><input type="checkbox" id="au_mv" checked> ' + esc(t('Bring this device\'s guest data into the new account')) + '</label>' : '') +
      '<div class="err" role="alert">' + esc(AU.err) + '</div><button class="btn p go" type="submit"' + (AU.busy ? ' disabled' : '') + '>' + esc(t(AU.mode === 'up' ? 'Create account' : 'Sign in')) + '</button></form>' +
      (AU.mode === 'in' ? '<div style="text-align:center"><button class="lnk" data-a="auMode" data-m="forgot">' + esc(t('Forgot password?')) + '</button></div>' : '');
    return '<div class="auth"><div class="tl"><button data-a="lang" aria-label="' + esc(t('Language')) + '">' + ICO.globe + esc(langName) + '</button>' + closeBtn + '</div><div class="in"><div class="lg"><img src="logo.png" alt="Neurolen logo"></div><h1>NEUROLEN</h1><div class="tag">' + esc(t('Your brain, illuminated')) + '</div><div class="box">' + body + '</div>' +
      (AU.mode !== 'code' ? '<div class="or">' + esc(t('or')) + '</div><button class="guest" data-a="auGuest">' + esc(t('Continue as guest')) + '</button>' : '') +
      '<p class="note">' + esc(t('Accounts are kept securely on this device.')) + '<br>' + esc(t('For learning & tracking only — not a medical diagnosis.')) + '</p></div></div>';
  };
  A.auMode = d => { AU.mode = d.m; AU.err = ''; AU.touched = true; N.render(); };
  A.auShow = () => { const vals = {}; document.querySelectorAll('.auth input').forEach(i => vals[i.id] = i.type === 'checkbox' ? i.checked : i.value); AU.show = !AU.show; N.render(); Object.keys(vals).forEach(k => { const i = document.getElementById(k); if (i) { if (i.type === 'checkbox') i.checked = vals[k]; else i.value = vals[k]; } }); };
  A.auCopy = () => N.copy(AU.code);
  A.auDone = () => { AU.code = ''; restart(); };
  A.auGuest = () => { lsSet(SES_K, { mode: 'guest', at: Date.now() }); if (window.NL_DBKEY !== 'state') return restart(); window.NL_SESSION = { mode: 'guest' }; AU = { mode: 'in', err: '' }; N.go('home'); };
  const fail = m => { AU.err = t(m); AU.busy = false; const keep = {}; document.querySelectorAll('.auth input').forEach(i => keep[i.id] = i.type === 'checkbox' ? i.checked : i.value); N.render(); Object.keys(keep).forEach(k => { const i = document.getElementById(k); if (i && !/^au_p/.test(k)) { if (i.type === 'checkbox') i.checked = keep[k]; else i.value = keep[k]; } }); };
  document.addEventListener('submit', async e => {
    if (e.target.id !== 'auF') return; e.preventDefault(); if (AU.busy) return;
    const v = id => { const i = document.getElementById(id); return i ? i.value : ''; };
    const email = normEmail(v('au_e')), pw = v('au_p');
    if (!window.crypto || !crypto.subtle) return fail('Secure sign-in needs HTTPS. Continue as guest or open the secure link.');
    if (!okEmail(email)) return fail('Enter a valid email');
    const U = users();
    AU.busy = true;
    try {
      if (AU.mode === 'in') {
        const u = U[email]; if (!u || await pbkdf2(pw, u.salt) !== u.hash) return fail('Wrong email or password');
        lsSet(SES_K, { mode: 'user', email: email, at: Date.now() }); lsSet(LANG_K, N.S.lang); restart();
      } else if (AU.mode === 'up') {
        if (U[email]) return fail('An account with this email already exists');
        if (pw.length < 8) return fail('Password must be at least 8 characters');
        if (pw !== v('au_p2')) return fail('Passwords do not match');
        const salt = b64(rand(16)), rsalt = b64(rand(16)), code = newCode();
        U[email] = { name: v('au_n').trim().slice(0, 60), salt: salt, hash: await pbkdf2(pw, salt), rsalt: rsalt, rhash: await pbkdf2(normCode(code), rsalt), created: new Date().toISOString() };
        saveUsers(U);
        const mv = document.getElementById('au_mv'); if (mv && mv.checked) await idbCopy('state', 'u:' + email);
        lsSet(SES_K, { mode: 'user', email: email, at: Date.now() }); lsSet(LANG_K, N.S.lang);
        AU = { mode: 'code', code: code, err: '', touched: true }; N.render();
      } else if (AU.mode === 'forgot') {
        const u = U[email]; if (!u) return fail('Recovery code does not match');
        if (await pbkdf2(normCode(v('au_c')), u.rsalt) !== u.rhash) return fail('Recovery code does not match');
        if (pw.length < 8) return fail('Password must be at least 8 characters');
        if (pw !== v('au_p2')) return fail('Passwords do not match');
        u.salt = b64(rand(16)); u.hash = await pbkdf2(pw, u.salt); saveUsers(U);
        AU = { mode: 'in', err: '', touched: true }; N.toast(t('Password changed — please sign in')); N.render();
      }
    } catch (err) { fail('Something went wrong. Please try again.'); }
  });
  A.signOut = () => { lsSet(SES_K, null); closeDrawer(); restart(); };
  A.goSignin = () => { closeDrawer(); AU = { mode: 'in', err: '', touched: true }; N.go('signin', { mode: 'in' }); };

  /* ---------- language picker ---------- */
  A.lang = () => {
    closeDrawer();
    N.modal('<h2 style="font-size:18px;margin:0">' + esc(t('Language')) + '</h2><div class="lgrid">' + (window.NL_LANGS || []).map(l => '<button class="' + (N.S.lang === l[0] ? 'on' : '') + '" data-a="setLang" data-l="' + l[0] + '" lang="' + l[0] + '"><b>' + esc(l[1]) + '</b><small>' + esc(l[2]) + '</small></button>').join('') + '</div>' +
      (['en', 'te', 'kn'].includes(N.S.lang) ? '' : '<p class="mute sm" style="margin-top:10px">' + esc(t('Content shown in English where a translation is not yet available.')) + '</p>') +
      '<button class="btn" data-a="closeModal" style="width:100%;margin-top:12px">' + esc(t('Done')) + '</button>');
  };
  A.setLang = d => { N.S.lang = d.l; N.save(); N.closeModal(); N.render(); A.lang(); };

  /* ---------- hamburger drawer ---------- */
  const SV = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', who: '<path d="M12 20c-3-2-4-6-4-9 0-3 2-6 4-8 2 2 4 5 4 8 0 3-1 7-4 9z"/><path d="M12 20c-4 0-8-3-9-8 3 0 6 1 8 4M12 20c4 0 8-3 9-8-3 0-6 1-8 4"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M14 10h4M14 13h4"/>', fam: '<circle cx="9" cy="8" r="3"/><path d="M3 20c.5-4 11.5-4 12 0"/><circle cx="17" cy="9" r="2.3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    save: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/>',
    out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>', in: '<path d="M9 4H5v16h4M14 8l4 4-4 4M18 12H8"/>', sos: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>'
  };
  const sv = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + SV[k] + '</svg>';
  function closeDrawer() { const d = document.getElementById('drw'); if (d) d.remove(); }
  A.menu = () => {
    closeDrawer();
    const s = window.NL_SESSION, U = users(), me = s && s.mode === 'user' ? U[s.email] : null, th = lsGet(THEME_K) || 'neon';
    const langName = ((window.NL_LANGS || []).find(l => l[0] === N.S.lang) || ['', 'English'])[1];
    const it = (a, icon, label, extra, v) => '<button class="it" data-a="' + a + '"' + (v ? ' data-v="' + v + '"' : '') + '>' + sv(icon) + '<span>' + esc(label) + '</span>' + (extra ? '<span class="v">' + esc(extra) + '</span>' : '') + '</button>';
    const d = document.createElement('div'); d.id = 'drw'; d.className = 'drw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', t('Menu'));
    d.innerHTML = '<div class="bk" data-a="drwClose"></div><nav class="pn"><div class="hd"><img src="logo.png" alt=""><div><b>NEUROLEN</b><span class="sm mute">' + esc(t('Your brain, illuminated')) + '</span></div></div>' +
      '<div class="acct">' + (me ? esc(t('Signed in as')) + (/:\s*$/.test(t('Signed in as')) ? '' : ': ') + '<b>' + esc(me.name || s.email) + '</b>' + esc(s.email) : '<b>' + esc(t('Guest')) + '</b>' + esc(t('Accounts are kept securely on this device.'))) + '</div>' +
      (me ? it('signOut', 'out', t('Sign out')) : it('goSignin', 'in', t('Sign in') + ' / ' + t('Create account'))) +
      '<div class="sec">' + esc(t('Menu')) + '</div>' +
      it('drwGo', 'home', t('Home'), '', 'home') + it('drwGo', 'who', t('Who You Are'), '', 'whoami') + it('drwGo', 'sos', t('Stroke check'), '', 'sos') + it('drwGo', 'id', t('Medical ID'), '', 'medid') + it('drwGo', 'fam', t('Family profiles'), '', 'profiles') +
      '<div class="sec">' + esc(t('Settings')) + '</div>' +
      it('lang', 'globe', t('Language'), langName) +
      '<div class="it" style="cursor:default">' + sv('palette') + '<span>' + esc(t('Themes')) + '</span><span class="v">' + esc((THEMES.find(x => x[0] === th) || THEMES[0])[1]) + '</span></div><div class="sw">' + THEMES.map(x => '<button class="' + (x[0] === th ? 'on' : '') + '" data-a="setTheme" data-th="' + x[0] + '" aria-label="' + x[1] + '" title="' + x[1] + '" style="background:radial-gradient(circle at 30% 30%,' + x[2][0] + ',' + x[2][1] + ' 60%,' + x[2][2] + ')"></button>').join('') + '</div>' +
      it('drwMig', 'moon', t('Migraine mode'), N.S.mig ? 'ON' : 'OFF') + it('drwLock', 'lock', 'PIN', N.S.pin ? 'ON' : 'OFF') + it('drwGo', 'gear', t('Settings'), '', 'settings') + it('drwGo', 'save', t('Backup & restore'), '', 'settings') + it('drwAbout', 'info', t('About')) +
      '</nav>';
    document.body.appendChild(d);
    const first = d.querySelector('.it'); if (first) first.focus();
  };
  A.drwClose = () => closeDrawer();
  A.drwGo = dd => { closeDrawer(); if (N.R.v !== dd.v) N.go(dd.v); };
  A.drwMig = () => { N.S.mig = !N.S.mig; N.save(); N.render(); A.menu(); };
  A.drwLock = () => { closeDrawer(); if (N.S.pin) A.lockNow(); else N.go('settings'); };
  A.setTheme = dd => { lsSet(THEME_K, dd.th); applyTheme(dd.th); A.menu(); };
  A.drwAbout = () => { closeDrawer(); N.modal('<div style="text-align:center"><img src="logo.png" alt="" width="110" height="110" style="border-radius:50%"><h2 style="letter-spacing:.18em">NEUROLEN</h2><p class="mute">' + esc(t('Your brain, illuminated')) + '</p><p class="sm">' + esc(t('For learning & tracking only — not a medical diagnosis.')) + '</p><p class="sm mute">19 ' + esc(t('Language')) + ' · v7</p></div><button class="btn" data-a="closeModal" style="width:100%">' + esc(t('Done')) + '</button>'); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  /* ---------- boot: pending language, first-run sign-in ---------- */
  window.NL_BOOT = window.NL_BOOT || [];
  window.NL_BOOT.push(() => {
    const pl = lsGet(LANG_K); if (pl) { if (!N.S._langSet) { N.S.lang = pl; N.S._langSet = 1; N.save(); } lsSet(LANG_K, null); }
    if (!window.NL_SESSION) N.go('signin', { mode: 'in' }, true);
  });
  /* safety net: a screen that fails to draw shows a friendly card instead of a blank page */
  window.NL_BOOT.push(() => {
    const DEF = { cond: () => ({ id: (window.CONDITIONS || [{}])[0].id }), scale: () => ({ id: (window.SCALES || [{}])[0].id }) };
    Object.keys(V).forEach(k => {
      const f = V[k]; if (typeof f !== 'function' || f._safe) return;
      const g = p => {
        p = p || {};
        if (DEF[k] && !(k === 'cond' ? (window.CONDITIONS || []).some(c => c.id === p.id) : (window.SCALES || []).some(s => s.id === p.id))) Object.assign(p, DEF[k]());
        try { return f(p); } catch (e) {
          if (k === 'home') throw e;
          try { console.warn('view', k, e); } catch (x) {}
          return N.header(k === 'game' ? 'Gym' : 'Neurolen') + '<div class="card" style="text-align:center"><p>' + esc(t('Something went wrong. Please try again.')) + '</p><button class="btn p" data-a="go" data-v="' + (k === 'game' ? 'gym' : 'home') + '">' + esc(t(k === 'game' ? 'Gym' : 'Home')) + '</button></div>';
        }
      };
      g._safe = 1; V[k] = g;
    });
    const AF = N.AFTER; Object.keys(AF).forEach(k => { const f = AF[k]; if (typeof f !== 'function' || f._safe) return; const g = p => { try { return f(p); } catch (e) { try { console.warn('after', k, e); } catch (x) {} } }; g._safe = 1; AF[k] = g; });
  });
  /* extra strings for this file (en → te, kn) */
  window.NL_TR = (window.NL_TR || []).concat([
    ["Bring this device's guest data into the new account", 'ఈ పరికరంలోని అతిథి డేటాను కొత్త ఖాతాలోకి తీసుకురండి', 'ಈ ಸಾಧನದ ಅತಿಥಿ ಡೇಟಾವನ್ನು ಹೊಸ ಖಾತೆಗೆ ತನ್ನಿ'],
    ['Secure sign-in needs HTTPS. Continue as guest or open the secure link.', 'సురక్షిత సైన్-ఇన్‌కు HTTPS కావాలి. అతిథిగా కొనసాగండి లేదా సురక్షిత లింక్ తెరవండి.', 'ಸುರಕ್ಷಿತ ಸೈನ್-ಇನ್‌ಗೆ HTTPS ಬೇಕು. ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಸಿ ಅಥವಾ ಸುರಕ್ಷಿತ ಲಿಂಕ್ ತೆರೆಯಿರಿ.'],
    ['Copy', 'కాపీ', 'ನಕಲಿಸಿ'],
    ['Something went wrong. Please try again.', 'ఏదో తప్పు జరిగింది. మళ్ళీ ప్రయత్నించండి.', 'ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.']
  ]);
})();
