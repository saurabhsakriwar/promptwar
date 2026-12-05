// Fasal Doctor server: serves the static PWA and proxies photo diagnosis to Gemini.
// The API key lives only in the GEMINI_API_KEY environment variable, never in the client.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const PUB = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.css': 'text/css', '.webmanifest': 'application/manifest+json' };

function prompt(lang) {
  const l = lang === 'hi' ? 'Hindi (Devanagari script, very simple words)' : 'simple English';
  return `You are an experienced crop doctor helping a small farmer in Bihar, India. The photo shows a crop leaf or plant.
Reply in ${l}. Use short sentences a farmer with little schooling can follow.
Return ONLY JSON with this shape:
{"is_plant":true|false,
 "crop":"crop name or unknown",
 "problem":"disease or pest name, or 'Looks healthy', or 'Not sure'",
 "confidence":"high|medium|low",
 "what_i_see":"one short sentence",
 "severity":"low|medium|high",
 "steps":["3 to 5 short action steps, cheap and locally available first (neem oil, removing infected leaves, proper spacing, water management), then a named fungicide or pesticide with dose per litre of water only if really needed"],
 "safety":"one short safety line",
 "see_expert":"when to call the nearest Krishi Vigyan Kendra or agriculture officer (Kisan Call Centre 1800-180-1551)"}
If the photo is not a plant, set is_plant false and ask for a clear close photo of one leaf in daylight. If unsure, say so and set confidence low. Never invent certainty.`;
}

async function diagnose(body) {
  if (!KEY) return { status: 500, json: { error: 'Server is not configured.' } };
  const { image, mime, lang } = body;
  if (!image || typeof image !== 'string' || image.length > 6_000_000) return { status: 400, json: { error: 'Bad image.' } };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt(lang) }, { inline_data: { mime_type: mime || 'image/jpeg', data: image } }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2, thinkingConfig: { thinkingBudget: 0 } }
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('gemini error', r.status, JSON.stringify(data).slice(0, 300)); return { status: 502, json: { error: 'AI service busy. Try again.' } }; }
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  try { return { status: 200, json: JSON.parse(text.replace(/^```json|```$/g, '').trim()) }; }
  catch { return { status: 502, json: { error: 'Could not read the answer. Try again.' } }; }
}

http.createServer(async (req, res) => {
  const send = (s, o, t = 'application/json') => { res.writeHead(s, { 'Content-Type': t }); res.end(typeof o === 'string' ? o : JSON.stringify(o)); };
  if (req.method === 'GET' && req.url === '/healthz') return send(200, { ok: true });
  if (req.method === 'POST' && req.url === '/api/diagnose') {
    let raw = ''; let size = 0;
    req.on('data', c => { size += c.length; if (size > 7_000_000) { req.destroy(); } else raw += c; });
    req.on('end', async () => {
      try { const out = await diagnose(JSON.parse(raw)); send(out.status, out.json); }
      catch (e) { console.error(e); send(500, { error: 'Something went wrong.' }); }
    });
    return;
  }
  if (req.method !== 'GET') return send(405, { error: 'no' });
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.normalize(path.join(PUB, p));
  if (!f.startsWith(PUB)) return send(403, 'no', 'text/plain');
  fs.readFile(f, (err, buf) => {
    if (err) return send(404, 'Not found', 'text/plain');
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream',
      'Cache-Control': p === '/sw.js' ? 'no-cache' : 'public, max-age=300' });
    res.end(buf);
  });
}).listen(PORT, () => console.log('Fasal Doctor on', PORT));
