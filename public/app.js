const T = {
  en: { title:'Fasal Doctor', intro:'Take a close photo of one sick leaf in daylight. We tell you the problem and what to do.',
    take:'📷 Take leaf photo', pick:'🖼️ Choose from gallery', foot:'This is guidance, not a lab test. For bad damage, ask your Krishi Vigyan Kendra or agriculture officer. Kisan Call Centre: 1800-180-1551 (free).',
    checking:'Checking your leaf…', offline:'No internet. Photo saved. We will check it when the network comes back.',
    queued:'Waiting for network', retry:'Network is weak. Photo saved, will retry.', error:'Could not check. Try again.',
    crop:'Crop', problem:'Problem', see:'What we see', todo:'What to do', safe:'Safety', expert:'Ask an expert', sev:{low:'Low risk',medium:'Medium risk',high:'High risk'},
    conf:{high:'Sure',medium:'Fairly sure',low:'Not very sure'}, back:'You are online again. Checking saved photos…', offbar:'📴 No internet. You can still take photos. They will be checked later.', other:'Other photo', lang:'हिन्दी', notplant:'This does not look like a plant leaf.' },
  hi: { title:'फसल डॉक्टर', intro:'दिन की रोशनी में एक बीमार पत्ते की पास से फोटो लें। हम बताएंगे क्या बीमारी है और क्या करना है।',
    take:'📷 पत्ते की फोटो लें', pick:'🖼️ गैलरी से चुनें', foot:'यह सलाह है, लैब जांच नहीं। ज्यादा नुकसान हो तो कृषि विज्ञान केंद्र या कृषि अधिकारी से पूछें। किसान कॉल सेंटर: 1800-180-1551 (मुफ्त)।',
    checking:'पत्ता जांच रहे हैं…', offline:'इंटरनेट नहीं है। फोटो सेव हो गई। नेटवर्क आते ही जांच होगी।',
    queued:'नेटवर्क का इंतजार', retry:'नेटवर्क कमजोर है। फोटो सेव है, फिर कोशिश करेंगे।', error:'जांच नहीं हो पाई। फिर कोशिश करें।',
    crop:'फसल', problem:'समस्या', see:'क्या दिखा', todo:'क्या करें', safe:'सावधानी', expert:'विशेषज्ञ से पूछें', sev:{low:'कम खतरा',medium:'मध्यम खतरा',high:'ज्यादा खतरा'},
    conf:{high:'पक्का',medium:'लगभग पक्का',low:'पक्का नहीं'}, back:'इंटरनेट वापस आ गया। सेव फोटो जांच रहे हैं…', offbar:'📴 इंटरनेट नहीं है। फोटो ले सकते हैं, बाद में जांच होगी।', other:'दूसरी फोटो', lang:'English', notplant:'यह पौधे का पत्ता नहीं लग रहा।' }
};
let lang = localStorage.getItem('lang') || 'en';
const $ = id => document.getElementById(id);
const t = k => T[lang][k];

// ---- tiny IndexedDB queue for photos taken offline ----
const dbp = new Promise((res, rej) => { const r = indexedDB.open('fasal', 1); r.onupgradeneeded = () => r.result.createObjectStore('q', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, fn) => { const db = await dbp; return new Promise((res, rej) => { const s = db.transaction('q', mode).objectStore('q'); const r = fn(s); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); };
const qAdd = i => tx('readwrite', s => s.put(i));
const qDel = id => tx('readwrite', s => s.delete(id));
const qAll = () => tx('readonly', s => s.getAll());

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('lang').textContent = t('lang');
  netBar();
}
function netBar() { const n = $('net'); n.style.display = navigator.onLine ? 'none' : 'block'; n.textContent = t('offbar'); }

// shrink photo to ~1000px JPEG so it uploads fast on a weak network
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(); const u = URL.createObjectURL(file);
    img.onload = () => {
      const m = 1000, s = Math.min(1, m / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      const d = c.toDataURL('image/jpeg', 0.7); res(d);
    };
    img.onerror = rej; img.src = u;
  });
}

async function send(dataUrl, l) {
  const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 45000);
  try {
    const r = await fetch('/api/diagnose', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
      body: JSON.stringify({ image: dataUrl.split(',')[1], mime: 'image/jpeg', lang: l }) });
    if (!r.ok) throw new Error('http ' + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}

function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function show(d) {
  const L = T[lang];
  if (d.is_plant === false) { $('result').innerHTML = `<div class="card warn">${esc(d.what_i_see || L.notplant)}</div>`; return; }
  const steps = (d.steps || []).map(s => `<li>${esc(s)}</li>`).join('');
  $('result').innerHTML = `<div class="card">
    <div class="tag ${esc(d.severity)}">${esc(L.sev[d.severity] || d.severity)}</div> <span class="hint">${esc(L.conf[d.confidence] || '')}</span>
    <p><b>${L.crop}:</b> ${esc(d.crop)}</p><h2>${esc(d.problem)}</h2><p>${esc(d.what_i_see)}</p></div>
    <div class="card"><b>${L.todo}</b><ol>${steps}</ol></div>
    <div class="card warn"><b>${L.safe}:</b> ${esc(d.safety)}</div>
    <div class="card"><b>${L.expert}:</b> ${esc(d.see_expert)}</div>`;
  window.scrollTo({ top: $('result').offsetTop - 10, behavior: 'smooth' });
}

async function renderQueue() {
  const items = await qAll();
  $('queue').innerHTML = items.length ? `<div class="card"><b>${t('queued')} (${items.length})</b>` +
    items.map(i => `<div class="item"><img src="${i.img}" alt=""><span>⏳</span></div>`).join('') + '</div>' : '';
}

async function handle(file) {
  if (!file) return;
  $('result').innerHTML = '';
  const img = await shrink(file);
  $('preview').src = img; $('preview').style.display = 'block';
  if (!navigator.onLine) { await qAdd({ id: Date.now(), img, lang }); $('status').textContent = t('offline'); renderQueue(); return; }
  $('status').textContent = t('checking');
  try { const d = await send(img, lang); $('status').textContent = ''; show(d); }
  catch { await qAdd({ id: Date.now(), img, lang }); $('status').textContent = t('retry'); renderQueue(); setTimeout(flush, 15000); }
}

let flushing = false;
async function flush() {
  if (flushing || !navigator.onLine) return; flushing = true;
  try {
    for (const i of await qAll()) {
      try { $('status').textContent = t('checking'); $('preview').src = i.img; $('preview').style.display = 'block';
        const d = await send(i.img, i.lang || lang); await qDel(i.id); $('status').textContent = ''; show(d); }
      catch { $('status').textContent = t('retry'); setTimeout(flush, 20000); break; }
    }
  } finally { flushing = false; renderQueue(); }
}

$('cam').onchange = e => { handle(e.target.files[0]); e.target.value = ''; };
$('gal').onchange = e => { handle(e.target.files[0]); e.target.value = ''; };
$('lang').onclick = () => { lang = lang === 'en' ? 'hi' : 'en'; localStorage.setItem('lang', lang); applyLang(); };
addEventListener('online', () => { netBar(); $('status').textContent = t('back'); flush(); });
addEventListener('offline', netBar);
applyLang(); renderQueue(); flush();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
