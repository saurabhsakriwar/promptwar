// Fasal Saathi server: static PWA + Gemini proxy + tiny in-memory market board.
// The Gemini key lives only in the GEMINI_API_KEY env var, never in the client.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const PUB = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.css': 'text/css', '.webmanifest': 'application/manifest+json' };

const langName = l => (l === 'hi' ? 'Hindi (Devanagari script, very simple words)' : 'simple English');
const clip = (v, n = 200) => String(v ?? '').slice(0, n);

async function gemini(parts, maxTokens = 8192) {
  if (!KEY) throw Object.assign(new Error('not configured'), { code: 500 });
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
    body: JSON.stringify({ contents: [{ parts }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.3, maxOutputTokens: maxTokens, thinkingConfig: { thinkingBudget: 0 } } })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('gemini', r.status, JSON.stringify(data).slice(0, 300)); throw Object.assign(new Error('busy'), { code: 502 }); }
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  try { return JSON.parse(text.replace(/^```json|```$/g, '').trim()); }
  catch { throw Object.assign(new Error('parse'), { code: 502 }); }
}

const HONEST = `Rules: all money, yield and profit figures are rough ESTIMATES for planning, never guarantees; say ranges in Indian rupees. Do not invent government scheme names, subsidy amounts, prices or live data. If you are not sure something is verified, say "check with your KVK or district agriculture office". Be specific to Bihar.`;

function recommendPrompt(p, lang) {
  return `You are an agriculture advisor for Bihar, India. A farmer gave this profile (JSON): ${JSON.stringify(p)}.
Suggest 3 suitable ALTERNATIVE crops beyond plain rice and wheat (examples: strawberry, broccoli, capsicum, mushroom, dragon fruit, flowers, vegetables, pulses, spices; choose only what truly fits this land, soil, water, season, budget and market access). Language: ${langName(lang)}.
${HONEST}
Return ONLY JSON: {"crops":[{"name":"","description":"","why_suits":"","season":"","soil_climate":"","investment_inr_per_acre":"range text","planting_material":"","water":"","duration":"","yield_range":"per acre","markets":"","risks":"","revenue_profit_range":"per acre, estimate","water_level":"low|medium|high","risk_level":"low|medium|high","scheme_note":"say schemes must be checked with the district agriculture office unless certain"}],"note":"one line that figures are estimates"}`;
}

function guidePrompt(b, lang) {
  return `You are an agronomist writing a week-by-week farming guide for a small farmer in Bihar, India.
Crop: ${clip(b.crop, 60)}. Planting date: ${clip(b.date, 20)}. District: ${clip(b.district, 60)}. Land: ${clip(b.land, 40)}. Language: ${langName(lang)}.
Cover the first 12 weeks after planting (or land preparation week 1 if planting is later). Crop specific, not generic. Short sentences.
${HONEST} Do not recommend a named chemical without a dose and a safety line; prefer cultural and low-cost steps first.
Return ONLY JSON: {"crop":"","total_weeks":number,"harvest_window":"expected harvest period text","weeks":[{"week":1,"stage":"","happening":"","tasks":["2-4 short tasks"],"irrigation":"","nutrients":"","watch":"pests or disease signs to watch","precautions":"","next_week":""}]}`;
}

function doctorPrompt(lang) {
  return `You are an experienced crop doctor assisting a small farmer in Bihar, India. The photo shows a crop leaf or plant. Reply in ${langName(lang)}, short sentences.
This is NOT a confirmed diagnosis: give POSSIBLE causes and state uncertainty. Suggest safe, low-cost first steps. Mention a chemical only if crop-specific guidance is reliable, with dose per litre and a safety line; otherwise advise asking the KVK.
Return ONLY JSON: {"is_plant":true|false,"crop":"crop or unknown","possible_problems":[{"name":"disease, pest or nutrient deficiency","likelihood":"high|medium|low"}],"confidence":"high|medium|low","what_i_see":"one short sentence","severity":"low|medium|high","steps":["3-5 short safe steps"],"safety":"one line","see_expert":"when to contact the nearest Krishi Vigyan Kendra or agriculture officer (Kisan Call Centre 1800-180-1551)","uncertainty":"one honest line on what this photo cannot tell"}
If not a plant, set is_plant false and ask for a clear close daylight photo of one leaf.`;
}

// ---- tiny in-memory market board (resets on restart; seed rows are DEMO) ----
const GR = { A: 3, B: 2, C: 1 };
const supplies = [
  { id: 's1', demo: true, farmer: 'Demo farmer 1', district: 'Gaya', crop: 'Strawberry', qty: 120, grade: 'A', harvest: '2027-02-10', status: 'Submitted' },
  { id: 's2', demo: true, farmer: 'Demo farmer 2', district: 'Aurangabad', crop: 'Strawberry', qty: 80, grade: 'B', harvest: '2027-02-12', status: 'Submitted' },
  { id: 's3', demo: true, farmer: 'Demo farmer 3', district: 'Patna', crop: 'Strawberry', qty: 60, grade: 'A', harvest: '2027-02-15', status: 'Submitted' },
  { id: 's4', demo: true, farmer: 'Demo farmer 4', district: 'Bhagalpur', crop: 'Capsicum', qty: 200, grade: 'B', harvest: '2027-01-20', status: 'Submitted' }
];
const buyers = [
  { id: 'b1', demo: true, buyer: 'Demo Fresh Mart', crop: 'Strawberry', qty: 250, grade: 'B', location: 'Patna', date: '2027-02-20', price: 'Rs 150/kg (demo)' }
];
function matches() {
  return buyers.map(b => {
    const ok = supplies.filter(s => s.crop.toLowerCase() === b.crop.toLowerCase() && (GR[s.grade] || 0) >= (GR[b.grade] || 0));
    const total = ok.reduce((a, s) => a + s.qty, 0);
    return { buyer: b, supplies: ok, total, status: total >= b.qty ? 'Can be fulfilled' : (total ? 'Partly covered' : 'No supply yet'), gap: Math.max(0, b.qty - total) };
  });
}

async function weather(district) {
  const g = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(district)}&count=1&country=IN`)).json();
  const p = g.results?.[0]; if (!p) return { error: 'District not found' };
  const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=5`)).json();
  return { place: `${p.name}, ${p.admin1 || ''}`, daily: w.daily, source: 'Open-Meteo (open weather data)', link: 'https://open-meteo.com' };
}

const ROUTES = {
  'POST /api/recommend': async b => ({ status: 200, json: await gemini([{ text: recommendPrompt({
    name: clip(b.name, 60), district: clip(b.district, 60), village: clip(b.village, 60), land: clip(b.land, 40), soil: clip(b.soil, 60), ph: clip(b.ph, 10),
    irrigation: clip(b.irrigation, 60), water_source: clip(b.water_source, 60), current_crops: clip(b.current_crops, 100), experience: clip(b.experience, 40),
    budget: clip(b.budget, 40), category: clip(b.category, 60) }, b.lang) }]) }),
  'POST /api/guide': async b => ({ status: 200, json: await gemini([{ text: guidePrompt(b, b.lang) }]) }),
  'POST /api/diagnose': async b => {
    if (!b.image || typeof b.image !== 'string' || b.image.length > 6_000_000) return { status: 400, json: { error: 'Bad image.' } };
    return { status: 200, json: await gemini([{ text: doctorPrompt(b.lang) }, { inline_data: { mime_type: b.mime || 'image/jpeg', data: b.image } }], 2048) };
  },
  'POST /api/supply': async b => {
    const q = Number(b.qty); if (!b.crop || !(q > 0)) return { status: 400, json: { error: 'Crop and quantity needed.' } };
    if (supplies.length > 300) supplies.splice(4, 1);
    const s = { id: 's' + Date.now(), demo: false, farmer: clip(b.farmer, 60) || 'Farmer', district: clip(b.district, 60), crop: clip(b.crop, 50), qty: q, grade: ['A', 'B', 'C'].includes(b.grade) ? b.grade : 'B', harvest: clip(b.harvest, 20), status: 'Submitted' };
    supplies.push(s); return { status: 200, json: s };
  },
  'POST /api/buyer': async b => {
    const q = Number(b.qty); if (!b.crop || !(q > 0)) return { status: 400, json: { error: 'Crop and quantity needed.' } };
    if (buyers.length > 300) buyers.splice(1, 1);
    const x = { id: 'b' + Date.now(), demo: false, buyer: clip(b.buyer, 60) || 'Buyer', crop: clip(b.crop, 50), qty: q, grade: ['A', 'B', 'C'].includes(b.grade) ? b.grade : 'B', location: clip(b.location, 60), date: clip(b.date, 20), price: clip(b.price, 40) };
    buyers.push(x); return { status: 200, json: x };
  },
  'GET /api/market': async () => ({ status: 200, json: { supplies, buyers, matches: matches() } }),
  'GET /api/weather': async (_b, q) => ({ status: 200, json: await weather(clip(q.get('district'), 60)) }),
  'GET /healthz': async () => ({ status: 200, json: { ok: true } })
};

http.createServer(async (req, res) => {
  const send = (s, o, t = 'application/json') => { res.writeHead(s, { 'Content-Type': t }); res.end(typeof o === 'string' ? o : JSON.stringify(o)); };
  const u = new URL(req.url, 'http://x');
  const h = ROUTES[`${req.method} ${u.pathname}`];
  if (h) {
    let raw = ''; let size = 0;
    req.on('data', c => { size += c.length; if (size > 7_000_000) req.destroy(); else raw += c; });
    req.on('end', async () => {
      try { const out = await h(raw ? JSON.parse(raw) : {}, u.searchParams); send(out.status, out.json); }
      catch (e) { console.error(e.message); send(e.code || 500, { error: e.code === 502 ? 'AI service busy. Please try again.' : 'Something went wrong.' }); }
    });
    return;
  }
  if (req.method !== 'GET') return send(405, { error: 'no' });
  let p = decodeURIComponent(u.pathname); if (p === '/') p = '/index.html';
  const f = path.normalize(path.join(PUB, p));
  if (!f.startsWith(PUB)) return send(403, 'no', 'text/plain');
  fs.readFile(f, (err, buf) => {
    if (err) return send(404, 'Not found', 'text/plain');
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': p === '/sw.js' ? 'no-cache' : 'public, max-age=300' });
    res.end(buf);
  });
}).listen(PORT, () => console.log('Fasal Saathi on', PORT));
