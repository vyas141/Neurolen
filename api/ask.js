// Neurolen Neuro-Assistant — Vercel serverless function.
// On Vercel it authenticates to the AI gateway automatically with the deployment's OIDC token (no key in the app).
// Optional env vars: GEMINI_API_KEY (+ GEMINI_MODEL) to call Gemini directly; AI_GATEWAY_API_KEY / AI_MODEL for the gateway.
const LANGS = { en: 'English', te: 'Telugu', kn: 'Kannada', hi: 'Hindi', ta: 'Tamil', ml: 'Malayalam', mr: 'Marathi', bn: 'Bengali', gu: 'Gujarati', pa: 'Punjabi', or: 'Odia', as: 'Assamese', ur: 'Urdu', ne: 'Nepali', kok: 'Konkani', mai: 'Maithili', sa: 'Sanskrit', doi: 'Dogri', sd: 'Sindhi' };
const hits = new Map();
const GATEWAY = 'https://ai-gateway.vercel.sh/v1/chat/completions';
const MODELS = () => [process.env.AI_MODEL, 'google/gemini-2.5-flash', 'google/gemini-2.5-flash-lite'].filter(Boolean);

const SYSTEM = (lang) => `You are Neuro-Assistant inside Neurolen, a neurology education app for patients, families and students in India.
Explain brain and nerve topics, tests, scan and lab reports, and medicines in simple words.
Rules:
- You do not diagnose, do not prescribe, and never tell anyone to start, stop or change a medicine dose.
- For a report: explain each finding in plain words, say which kinds of findings usually need follow-up, and end with 4-6 questions to ask the doctor.
- If the message describes an emergency (stroke signs, a seizure over 5 minutes, unconsciousness, breathing trouble, severe head injury), start by telling them to call 108 (ambulance) or 112 now.
- If the person mentions thoughts of self-harm or suicide, respond warmly and give Tele-MANAS 14416 (free, 24x7) and 112.
- If a photo is not a medical report, say so briefly.
- Keep answers under 250 words with short bullet points. Use **bold** only for key terms.
- Reply in ${LANGS[lang] || 'English'}. Medical terms may stay in English in brackets.`;

module.exports = async (req, res) => {
  let body0 = null;
  res.setHeader('Cache-Control', 'no-store');
  const gem = process.env.GEMINI_API_KEY || process.env.AI_API_KEY;
  const hasKey = !!(gem || process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN);
  if (req.method === 'GET') {
    if (!(req.query && req.query.ping)) return res.status(200).json({ ok: true, ai: hasKey });
    body0 = { q: 'Reply with the single word OK.', lang: 'en' };
  } else if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN;
  if (!key && !gem) return res.status(503).json({ error: 'AI not configured' });

  const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0].trim();
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (list.length >= 10) return res.status(429).json({ error: 'Too many requests, wait a minute' });
  list.push(now); hits.set(ip, list);

  let body = body0 || req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const q = typeof body.q === 'string' ? body.q.slice(0, 6000) : '';
  const image = typeof body.image === 'string' && body.image.length < 5_500_000 && /^[A-Za-z0-9+/=]+$/.test(body.image.slice(0, 200)) ? body.image : null;
  const mime = /^image\/(jpeg|png|webp)$/.test(body.mime || '') ? body.mime : 'image/jpeg';
  if (!q && !image) return res.status(400).json({ error: 'Empty question' });

  const content = [{ type: 'text', text: q || 'Explain this report in simple words.' }];
  if (image) content.push({ type: 'image_url', image_url: { url: `data:${mime};base64,${image}` } });

  let lastErr = 'AI error';
  if (gem) {
    const parts = [{ text: q || 'Explain this report in simple words.' }];
    if (image) parts.push({ inline_data: { mime_type: mime, data: image } });
    for (const model of [process.env.GEMINI_MODEL, 'gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3-flash'].filter(Boolean)) {
      try {
        const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 45000);
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gem },
          body: JSON.stringify({ system_instruction: { parts: [{ text: SYSTEM(body.lang) }] }, contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.3, maxOutputTokens: 2500 } })
        });
        clearTimeout(tm);
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { lastErr = (j.error && j.error.message) || ('AI error ' + r.status); continue; }
        const text = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map((x) => x.text || '').join('').trim();
        if (text) return res.status(200).json({ text });
        lastErr = 'No answer';
      } catch (e) { lastErr = 'AI unreachable'; }
    }
    return res.status(502).json({ error: String(lastErr).slice(0, 200) });
  }
  for (const model of MODELS()) {
    try {
      const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 45000);
      const r = await fetch(GATEWAY, {
        method: 'POST', signal: ctl.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, temperature: 0.3, max_tokens: 2500, messages: [{ role: 'system', content: SYSTEM(body.lang) }, { role: 'user', content }] })
      });
      clearTimeout(tm);
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { lastErr = (j.error && (j.error.message || j.error)) || ('AI error ' + r.status); continue; }
      const text = String((((j.choices || [])[0] || {}).message || {}).content || '').trim();
      if (text) return res.status(200).json({ text });
      lastErr = 'No answer';
    } catch (e) { lastErr = 'AI unreachable'; }
  }
  return res.status(502).json({ error: String(lastErr).slice(0, 200) });
};
