/* Neurolen — neon icons for every feature tile (added after each render; no data changes). */
(function () {
  const P = {
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3"/>',
    idcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.5 16c.6-1.8 5.4-1.8 6 0M14 10h4M14 13h4"/><path d="M17 5V3"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.3"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    printer: '<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z"/><path d="M7 10h3M14 10h3M7 15h3M14 14h3"/>',
    neuron: '<circle cx="9" cy="10" r="3"/><path d="M9 7V3M6.5 8.5L3 6M6 11l-3 2M11.5 12.5L20 20M16 16l2-3M18 18l3-1"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    body: '<circle cx="12" cy="4" r="2"/><path d="M12 6v8M6 9l6-1 6 1M9 21l3-7 3 7"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4z"/><path d="M12 5v16"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.4-2L14 9V3"/><path d="M7.5 15h9"/>',
    docsearch: '<path d="M14 3H6v18h6"/><path d="M14 3l4 4v3"/><circle cx="16" cy="16" r="3"/><path d="M18.2 18.2L21 21M9 9h4M9 13h2"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    capsule: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.6 8.6l4.8 6.8"/>',
    pill: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.6 8.6l4.8 6.8"/>',
    sparkle: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 3v4M17 5h4"/>',
    scatter: '<path d="M4 20V4M4 20h16"/><circle cx="8" cy="15" r="1.2"/><circle cx="11" cy="12" r="1.2"/><circle cx="14" cy="13" r="1.2"/><circle cx="17" cy="8" r="1.2"/><path d="M7 17L19 6" stroke-dasharray="2 2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c.5-4 11.5-4 12 0"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.5c2.8-.6 5.5.6 5.5 4"/>',
    scan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="4"/><path d="M12 8v8"/>',
    stetho: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
    apple: '<path d="M12 7c-3-2-8-1-8 5 0 5 3 9 5 9 1.5 0 2-1 3-1s1.5 1 3 1c2 0 5-4 5-9 0-6-5-7-8-5z"/><path d="M12 7c0-2 1-4 3-4"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6M12 17v.4"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/>',
    balance: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-2.5 6a2.5 2.5 0 0 0 5 0zM20 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
    toggle: '<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="3"/>',
    pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    dumb: '<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
    note: '<path d="M5 3h14v18H5z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    heartwave: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/><path d="M7 11h3l1-2 2 4 1-2h3"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 0 0-9 3"/><path d="M20 12a8 8 0 0 1-14 5l-2 2v-6h6l-2 2a5 5 0 0 0 9-3"/>',
    sunclock: '<circle cx="12" cy="12" r="5"/><path d="M12 9.5V12l1.5 1.5M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
    puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z"/>',
    bolt: '<circle cx="12" cy="12" r="9"/><path d="M13 6l-4 7h4l-2 5"/>',
    ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-2 4-3 5s-1 3-2.5 4.5A2.5 2.5 0 0 1 7 17"/><path d="M10 9a2 2 0 0 1 4 0c0 1.5-2 2-2 3"/>',
    vagus: '<path d="M12 2v4c-3 2 3 4 0 6s3 4 0 6v4"/><circle cx="7" cy="11" r="2"/><circle cx="17" cy="15" r="2"/><path d="M9 11h2M13 15h2"/>',
    hands: '<circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><path d="M3 20c0-5 2-8 4-8s3 2 5 2 3-2 5-2 4 3 4 8"/><path d="M12 17.5l-1.5-1.3a1.2 1.2 0 0 1 1.5-1.9 1.2 1.2 0 0 1 1.5 1.9z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    network: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 7l3 3.5M17 7l-3 3.5M7 17l3-3.5M17 17l-3-3.5"/>',
    lotus: '<path d="M12 20c-3-2-4-6-4-9 0-3 2-6 4-8 2 2 4 5 4 8 0 3-1 7-4 9z"/><path d="M12 20c-4 0-8-3-9-8 3 0 6 1 8 4M12 20c4 0 8-3 9-8-3 0-6 1-8 4"/>',
    drop: '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    hash: '<path d="M9 3L7 21M17 3l-2 18M4 9h17M3 15h17"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
    wave: '<path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0 2 2 2 2"/>',
    hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5a1.5 1.5 0 0 1 3 0v8c0 4-2.5 8-7 8-3 0-4.5-2-6-5l-1-3a1.5 1.5 0 0 1 2.6-1.4L8 14"/>',
    volume: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    headbolt: '<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 5 3 6v4h8v-3h2a2 2 0 0 0 2-2v-3l2-1-2-3a8 8 0 0 0-7-6z"/><path d="M12 7l-2 4h3l-2 4"/>',
    zig: '<path d="M3 12h3l2-5 3 10 3-10 3 10 2-5h2"/>',
    spiral: '<path d="M12 12a1.5 1.5 0 1 1 1.5-1.5 4 4 0 0 1-4 4 6 6 0 0 1 6-6 8.5 8.5 0 0 1-8.5 8.5"/>',
    spine: '<rect x="9" y="2" width="6" height="4" rx="1.5"/><rect x="9" y="8" width="6" height="4" rx="1.5"/><rect x="9" y="14" width="6" height="4" rx="1.5"/><path d="M12 18v4M6 4h3M15 4h3M6 10h3M15 10h3M6 16h3M15 16h3"/>',
    helmet: '<path d="M3 15a9 9 0 0 1 18 0v2H3z"/><path d="M12 6v5M3 17h6l1 3h4"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5v.5M15 9.5v.5"/>',
    virus: '<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19M5 19l3.5-3.5M15.5 8.5L19 5"/>'
  };
  const C = { red: ['#FF3B5C', '#9F1239'], cy: ['#22D3EE', '#6D28D9'], vi: ['#A78BFA', '#4C1D95'], amb: ['#FBBF24', '#C2410C'], pink: ['#F472B6', '#7C3AED'], gr: ['#4ADE80', '#0F766E'], blu: ['#60A5FA', '#1E3A8A'] };
  const M = {
    sos: ['alert', 'red'], seizure: ['timer', 'amb'], medid: ['idcard', 'red'], flags: ['flag', 'red'],
    scales: ['gauge', 'cy'], insights: ['chart', 'cy'], report: ['file', 'blu'], report2: ['printer', 'blu'], track: ['pulse', 'cy'], gym: ['dumb', 'gr'], pills: ['pill', 'pink'], onoff: ['toggle', 'pink'], drugs: ['capsule', 'pink'], drugs2: ['capsule', 'pink'], notes: ['note', 'blu'], settings: ['gear', 'blu'], profiles: ['users', 'blu'], assistant: ['chat', 'vi'],
    atlas: ['brain', 'vi'], neuron: ['neuron', 'vi'], vision: ['eye', 'vi'], derm: ['body', 'vi'], localize: ['target', 'vi'], syndromes: ['book', 'vi'], academy: ['cap', 'vi'], srs: ['cards', 'vi'], synquiz: ['check', 'vi'], cases: ['quiz', 'vi'], myths: ['balance', 'vi'], learn: ['cards', 'vi'], scans: ['scan', 'vi'], exam: ['stetho', 'vi'], nutrition: ['apple', 'gr'],
    tests: ['flask', 'cy'], explain: ['docsearch', 'cy'], vault: ['archive', 'cy'],
    discover: ['sparkle', 'pink'], patterns: ['scatter', 'cy'], reserve: ['shield', 'gr'], neurosim: ['network', 'pink'], dopa: ['zap', 'amb'], emotion: ['heartwave', 'pink'], habits: ['repeat', 'gr'], chrono: ['sunclock', 'amb'], memory: ['puzzle', 'vi'], pain: ['bolt', 'red'], sensory: ['ear', 'cy'], vagus: ['vagus', 'gr'], empathy: ['hands', 'pink'], braintech: ['chip', 'blu'], whoami: ['lotus', 'vi'],
    water: ['drop', 'cy'],
    reaction: ['zap', 'gr'], stroop: ['palette', 'gr'], digits: ['hash', 'gr'], nback: ['repeat', 'gr'], fluency: ['mic', 'gr'], breathe: ['wind', 'gr'], noise: ['wave', 'gr'], voice: ['mic', 'gr'], dexterity: ['hand', 'gr'], gaze: ['eye', 'gr'], balance: ['body', 'gr'], volume: ['volume', 'gr'],
    migraine: ['headbolt'], epilepsy: ['zap'], stroke: ['brain'], parkinson: ['hand'], neuropathy: ['zig'], ms: ['shield'], sleep: ['moon'], vertigo: ['spiral'], eyes: ['eye'], spine: ['spine'], concussion: ['helmet'], peds: ['smile'], infection: ['virus'], fnd: ['wave']
  };
  const css = document.createElement('style');
  css.textContent = '.tico{flex:0 0 auto;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,var(--i1),var(--i2));box-shadow:0 0 16px color-mix(in srgb,var(--i1) 45%,transparent),inset 0 1px 0 rgba(255,255,255,.25)}' +
    '.tico svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
    '.tile.hasico{justify-content:flex-start}.tile.hasico .tico{margin-bottom:4px}' +
    '.tile.mini .tico{width:28px;height:28px;border-radius:9px}.tile.mini .tico svg{width:16px;height:16px}' +
    '.card.hasico{display:flex;align-items:center;gap:12px;text-align:left}' +
    'body.mig .tico{box-shadow:none;filter:saturate(.6) brightness(.85)}';
  document.head.appendChild(css);
  const make = (k, cols) => { const m = M[k]; if (!m) return null; const c = cols || C[m[1] || 'cy']; const s = document.createElement('span'); s.className = 'tico'; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i1', c[0]); s.style.setProperty('--i2', c[1]); s.innerHTML = '<svg viewBox="0 0 24 24">' + P[m[0]] + '</svg>'; return s; };
  function decorate() {
    const app = document.getElementById('app'); if (!app) return;
    app.querySelectorAll('.tile:not(.hasico), button.card[data-a="go"]:not(.hasico)').forEach(b => {
      const a = b.dataset.a, key = a === 'go' ? b.dataset.v : (a === 'cond' || a === 'game') ? b.dataset.id : a;
      let cols = null; const dot = b.querySelector(':scope > .dot');
      if (dot) { const g = (dot.getAttribute('style') || '').match(/#[0-9a-fA-F]{3,8}/g); if (g && g.length > 1) cols = [g[0], g[1]]; }
      const s = key && make(key, cols || (a === 'cond' ? C.cy : null)); if (!s) return;
      if (dot) dot.replaceWith(s); else b.insertBefore(s, b.firstChild);
      b.classList.add('hasico'); if ((b.getAttribute('style') || '').includes('min-height:64px')) b.classList.add('mini');
      if (key === 'sos') { s.style.setProperty('--i1', 'rgba(255,255,255,.28)'); s.style.setProperty('--i2', 'rgba(255,255,255,.08)'); }
    });
  }
  window.NL_ICON = { P: P, M: M, decorate: decorate };
  const start = () => { const app = document.getElementById('app'); if (!app) return; new MutationObserver(decorate).observe(app, { childList: true }); decorate(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
