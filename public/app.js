const T = {
 en:{title:'Fasal Saathi',lang:'हिन्दी',n_crops:'Crops',n_guide:'My Crops',n_doc:'Doctor',n_mkt:'Market',n_news:'Updates',
 t_crops:'What should I grow?',crops_intro:'Tell us about your land. We suggest crops beyond rice and wheat. Figures are estimates, not promises.',
 f_name:'Name',f_district:'District',f_village:'Village',f_land:'Land size',f_budget:'Budget',f_soil:'Soil type',f_ph:'Soil pH (optional)',f_irr:'Irrigation',f_exp:'Experience',f_cur:'Current crops',f_cat:'Preferred type',
 go_reco:'Suggest crops',working:'Working… this can take 15 seconds',err:'Could not finish. Please try again.',
 est:'All money, yield and profit numbers are ESTIMATES for planning. Not guaranteed. Check schemes with your district agriculture office.',
 season:'Season',soilc:'Soil and climate',invest:'Investment (est.)',material:'Seeds / planting material',water:'Water',duration:'Duration',yield_:'Yield (est.)',markets:'Markets',risks:'Risks',profit:'Revenue and profit (est.)',scheme:'Schemes',why:'Why it may suit you',
 track:'Track this crop',plant_date:'Planting date',compare:'Compare',cmp_title:'Compare crops',risk:'Risk',water_l:'Water level',
 t_guide:'My crops and weekly guide',no_crops:'No crop yet. Get a suggestion and tap "Track this crop", or add one below.',add_crop:'Add a crop yourself',crop:'Crop',make_guide:'Make weekly guide',
 day:'Day',week:'Week',stage:'Stage',done:'done',pending:'pending',happening:'What is happening',tasks:'This week to do',irr:'Irrigation',nutr:'Nutrients',watch:'Watch for',prec:'Precautions',next:'Next week',harvest_w:'Expected harvest',remove:'Remove',all_weeks:'All weeks',reminder:'Due now',
 t_doc:'Crop Doctor',doc_intro:'Photo of one sick leaf, in daylight, close up. This gives possible causes only, not a confirmed diagnosis.',take:'📷 Take photo',pick:'🖼️ Choose from gallery',
 checking:'Checking your photo…',offline:'No internet. Photo saved. We will check it when the network is back.',retry:'Network is weak. Photo saved, will retry.',queued:'Waiting for network',
 offbar:'📴 No internet. Photos are saved and checked later. Crops you saved still open.',back:'Back online. Checking saved photos…',
 possible:'Possible causes',see:'What we see',todo:'Safe first steps',safe:'Safety',expert:'Ask an expert',unc:'How sure?',sev:{low:'Low risk',medium:'Medium risk',high:'High risk'},conf:{high:'Fairly sure',medium:'Not very sure',low:'Unsure'},notplant:'This does not look like a plant leaf.',
 t_mkt:'Sell together',mkt_intro:'Independent farmers pool produce to meet bigger buyer orders. Rows marked DEMO are samples, not real people. Logistics and payments are not automated in this version.',
 add_supply:'I have produce to sell',add_buyer:'I am a buyer',qty:'Quantity (kg)',grade:'Quality grade',harvest:'Expected harvest',buyer:'Buyer name',loc:'Delivery place',date:'Needed by',price:'Price expectation',submit:'Submit',
 matches:'Buyer needs and farmer supply',need:'Needs',have:'Available',gap:'Short by',farmers:'Farmers',flow:'Planned workflow (manual for now)',
 flowsteps:['Collection centre','Inspection','Sorting and grading','Packaging','Storage','Transport','Delivery'],my_sub:'My submissions (this phone)',pay:'Payment: not tracked yet',
 t_news:'Updates for you',news_intro:'Real weather for your district. For prices, schemes and alerts use the official sources below.',weather:'Show weather',sources:'Official sources',no_live:'Live mandi prices, scheme feeds and crop alerts are NOT connected in this version. We do not show made-up data.',
 rain:'rain',foot:'AI guidance, not a lab test or official advice. Kisan Call Centre: 1800-180-1551 (free).',saved:'Saved'},
 hi:{title:'फसल साथी',lang:'English',n_crops:'फसलें',n_guide:'मेरी फसल',n_doc:'डॉक्टर',n_mkt:'बाज़ार',n_news:'खबर',
 t_crops:'मैं क्या उगाऊं?',crops_intro:'अपनी जमीन के बारे में बताएं। हम धान और गेहूं के अलावा फसलें सुझाएंगे। आंकड़े अनुमान हैं, वादा नहीं।',
 f_name:'नाम',f_district:'जिला',f_village:'गांव',f_land:'जमीन',f_budget:'बजट',f_soil:'मिट्टी',f_ph:'मिट्टी pH (वैकल्पिक)',f_irr:'सिंचाई',f_exp:'अनुभव',f_cur:'अभी की फसलें',f_cat:'पसंद',
 go_reco:'फसल सुझाएं',working:'काम चल रहा है… 15 सेकंड लग सकते हैं',err:'पूरा नहीं हो पाया। फिर कोशिश करें।',
 est:'पैसा, उपज और मुनाफे के सब आंकड़े अनुमान हैं, गारंटी नहीं। योजनाओं के लिए जिला कृषि कार्यालय से पूछें।',
 season:'मौसम',soilc:'मिट्टी और जलवायु',invest:'लागत (अनुमान)',material:'बीज / पौध',water:'पानी',duration:'अवधि',yield_:'उपज (अनुमान)',markets:'बाज़ार',risks:'जोखिम',profit:'आमदनी और मुनाफा (अनुमान)',scheme:'योजनाएं',why:'आपके लिए क्यों ठीक',
 track:'यह फसल ट्रैक करें',plant_date:'बुवाई की तारीख',compare:'तुलना',cmp_title:'फसलों की तुलना',risk:'जोखिम',water_l:'पानी',
 t_guide:'मेरी फसल और साप्ताहिक गाइड',no_crops:'अभी कोई फसल नहीं। सुझाव लें और "ट्रैक करें" दबाएं, या नीचे खुद जोड़ें।',add_crop:'खुद फसल जोड़ें',crop:'फसल',make_guide:'साप्ताहिक गाइड बनाएं',
 day:'दिन',week:'हफ्ता',stage:'चरण',done:'पूरे',pending:'बाकी',happening:'क्या हो रहा है',tasks:'इस हफ्ते करें',irr:'सिंचाई',nutr:'खाद / पोषण',watch:'ध्यान रखें',prec:'सावधानी',next:'अगला हफ्ता',harvest_w:'कटाई का समय',remove:'हटाएं',all_weeks:'सभी हफ्ते',reminder:'अभी करना है',
 t_doc:'फसल डॉक्टर',doc_intro:'दिन की रोशनी में एक बीमार पत्ते की पास से फोटो लें। यह सिर्फ संभावित कारण बताता है, पक्की जांच नहीं।',take:'📷 फोटो लें',pick:'🖼️ गैलरी से चुनें',
 checking:'फोटो जांच रहे हैं…',offline:'इंटरनेट नहीं। फोटो सेव हो गई। नेटवर्क आते ही जांच होगी।',retry:'नेटवर्क कमजोर है। फोटो सेव है, फिर कोशिश करेंगे।',queued:'नेटवर्क का इंतजार',
 offbar:'📴 इंटरनेट नहीं है। फोटो सेव होती हैं, बाद में जांच होगी। सेव की हुई फसलें खुलती हैं।',back:'इंटरनेट वापस आया। सेव फोटो जांच रहे हैं…',
 possible:'संभावित कारण',see:'क्या दिखा',todo:'सुरक्षित पहले कदम',safe:'सावधानी',expert:'विशेषज्ञ से पूछें',unc:'कितना पक्का?',sev:{low:'कम खतरा',medium:'मध्यम खतरा',high:'ज्यादा खतरा'},conf:{high:'काफी पक्का',medium:'ज्यादा पक्का नहीं',low:'पक्का नहीं'},notplant:'यह पौधे का पत्ता नहीं लग रहा।',
 t_mkt:'मिलकर बेचें',mkt_intro:'अलग-अलग किसान मिलकर माल जोड़ते हैं ताकि बड़े खरीदार का ऑर्डर पूरा हो। DEMO वाली पंक्तियां नमूना हैं, असली लोग नहीं। इस वर्जन में लॉजिस्टिक्स और भुगतान अपने आप नहीं होते।',
 add_supply:'मेरे पास बेचने का माल है',add_buyer:'मैं खरीदार हूं',qty:'मात्रा (किलो)',grade:'गुणवत्ता ग्रेड',harvest:'कटाई कब',buyer:'खरीदार का नाम',loc:'डिलीवरी की जगह',date:'कब तक चाहिए',price:'दाम की उम्मीद',submit:'जमा करें',
 matches:'खरीदार की जरूरत और किसान का माल',need:'चाहिए',have:'उपलब्ध',gap:'कमी',farmers:'किसान',flow:'योजना (अभी हाथ से)',
 flowsteps:['संग्रह केंद्र','जांच','छंटाई और ग्रेडिंग','पैकिंग','भंडारण','परिवहन','डिलीवरी'],my_sub:'मेरी जमा की हुई (इस फोन पर)',pay:'भुगतान: अभी ट्रैक नहीं',
 t_news:'आपके लिए खबर',news_intro:'आपके जिले का असली मौसम। भाव, योजना और चेतावनी के लिए नीचे के सरकारी स्रोत देखें।',weather:'मौसम देखें',sources:'सरकारी स्रोत',no_live:'इस वर्जन में मंडी भाव, योजना फीड और फसल अलर्ट जुड़े नहीं हैं। हम नकली डेटा नहीं दिखाते।',
 rain:'बारिश',foot:'AI की सलाह है, लैब जांच या सरकारी सलाह नहीं। किसान कॉल सेंटर: 1800-180-1551 (मुफ्त)।',saved:'सेव हुआ'}
};
let lang = localStorage.getItem('lang') || 'en';
const $ = s => document.querySelector(s);
const t = k => T[lang][k] ?? T.en[k];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const post = async (u, b, ms = 70000) => {
  const c = new AbortController(); const to = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: c.signal, body: JSON.stringify(b) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error || 'err'); return j; } finally { clearTimeout(to); }
};
let lastReco = null;

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = t('lang'); netBar(); renderReco(); renderGuide(); renderSources(); loadMarket();
}
function netBar() { const n = $('#net'); n.style.display = navigator.onLine ? 'none' : 'block'; n.textContent = t('offbar'); }
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x.id === 'tab-' + b.dataset.tab));
  window.scrollTo(0, 0); if (b.dataset.tab === 'market') loadMarket();
});
const goTab = n => document.querySelector(`nav button[data-tab=${n}]`).click();
$('#lang').onclick = () => { lang = lang === 'en' ? 'hi' : 'en'; localStorage.setItem('lang', lang); applyLang(); };

// ---------- Module 1: crop recommendations ----------
$('#rform').onsubmit = async e => {
  e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); f.lang = lang;
  $('#rout').innerHTML = `<div class="spin">${t('working')}</div>`;
  try { lastReco = await post('/api/recommend', f); lastReco.district = f.district; lastReco.land = f.land; localStorage.setItem('reco', JSON.stringify(lastReco)); renderReco(); }
  catch { $('#rout').innerHTML = `<div class="card">${t('err')}</div>`; }
};
function renderReco() {
  lastReco = lastReco || LS('reco', null); if (!lastReco?.crops) return;
  const rows = [['season', 'season'], ['soilc', 'soil_climate'], ['invest', 'investment_inr_per_acre'], ['material', 'planting_material'], ['water', 'water'], ['duration', 'duration'], ['yield_', 'yield_range'], ['markets', 'markets'], ['risks', 'risks'], ['profit', 'revenue_profit_range'], ['scheme', 'scheme_note']];
  const cards = lastReco.crops.map((c, i) => `<div class="card"><h2>${esc(c.name)}</h2><p>${esc(c.description)}</p>
   <p><b>${t('why')}:</b> ${esc(c.why_suits)}</p><dl>${rows.map(([l, k]) => c[k] ? `<dt>${t(l)}</dt><dd>${esc(c[k])}</dd>` : '').join('')}</dl>
   <div class="est">${t('est')}</div><button class="sm" data-i="${i}">${t('track')}</button></div>`).join('');
  const cmp = `<div class="card"><h3>${t('cmp_title')}</h3><div style="overflow:auto"><table><tr><th></th>${lastReco.crops.map(c => `<th>${esc(c.name)}</th>`).join('')}</tr>
   ${[['invest', 'investment_inr_per_acre'], ['water_l', 'water_level'], ['duration', 'duration'], ['yield_', 'yield_range'], ['markets', 'markets'], ['risk', 'risk_level'], ['profit', 'revenue_profit_range']].map(([l, k]) => `<tr><td><b>${t(l)}</b></td>${lastReco.crops.map(c => `<td>${esc(c[k])}</td>`).join('')}</tr>`).join('')}</table></div></div>`;
  $('#rout').innerHTML = cards + cmp;
  $('#rout').querySelectorAll('button[data-i]').forEach(b => b.onclick = () => addCrop(lastReco.crops[b.dataset.i].name, lastReco.district, lastReco.land));
}

// ---------- Module 2: weekly guide ----------
let crops = LS('mycrops', []);
const save = () => localStorage.setItem('mycrops', JSON.stringify(crops));
async function addCrop(name, district, land, date) {
  const d = date || prompt(t('plant_date') + ' (YYYY-MM-DD)', new Date().toISOString().slice(0, 10)); if (!d) return;
  const c = { id: Date.now(), crop: name, date: d, district: district || '', land: land || '', guide: null, done: {}, glang: lang }; crops.push(c); save(); goTab('guide');
  $('#gout').insertAdjacentHTML('afterbegin', `<div class="spin" id="gwait">${t('working')}</div>`);
  try { c.guide = await post('/api/guide', { crop: name, date: d, district: c.district, land: c.land, lang }); save(); } catch { alert(t('err')); }
  renderGuide();
}
$('#gout').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const c = crops.find(x => x.id == b.dataset.id); if (!c) return;
  if (b.dataset.act === 'rm') { crops = crops.filter(x => x !== c); save(); renderGuide(); }
  if (b.dataset.act === 'regen') { crops = crops.filter(x => x !== c); save(); addCrop(c.crop, c.district, c.land, c.date); }
  if (b.dataset.act === 'add') { const n = $('#nc').value.trim(); if (n) addCrop(n, $('#ncd').value, '', $('#ncp').value || new Date().toISOString().slice(0, 10)); }
});
$('#gout').addEventListener('change', e => { if (e.target.dataset.task) { const c = crops.find(x => x.id == e.target.dataset.id); c.done[e.target.dataset.task] = e.target.checked; save(); renderGuide(); } });
function renderGuide() {
  const addf = `<div class="card"><h3>${t('add_crop')}</h3><label>${t('crop')}</label><input id="nc" placeholder="Strawberry"><div class="row"><div><label>${t('f_district')}</label><input id="ncd"></div><div><label>${t('plant_date')}</label><input id="ncp" type="date" value="${new Date().toISOString().slice(0, 10)}"></div></div><button class="big" data-act="add">${t('make_guide')}</button></div>`;
  const wait = $('#gwait') ? `<div class="spin" id="gwait">${t('working')}</div>` : '';
  if (!crops.length) { $('#gout').innerHTML = wait + `<p class="hint">${t('no_crops')}</p>` + addf; return; }
  $('#gout').innerHTML = wait + crops.map(c => {
    const days = Math.max(0, Math.floor((Date.now() - new Date(c.date)) / 864e5)); const wk = Math.floor(days / 7) + 1;
    const g = c.guide; const ws = g?.weeks || []; const cur = ws.find(w => w.week === Math.min(wk, ws.length)) || ws[0];
    const all = ws.flatMap(w => (w.tasks || []).map((_, i) => `${w.week}-${i}`)); const dn = all.filter(k => c.done[k]).length;
    const body = !g ? `<p class="hint">${t('err')}</p><button class="sm" data-act="regen" data-id="${c.id}">${t('make_guide')}</button>` : `
     <p><b>${t('stage')}:</b> ${esc(cur?.stage)} · <b>${t('week')}</b> ${cur?.week} / ${esc(g.total_weeks)}</p>
     <div class="bar"><i style="width:${all.length ? dn * 100 / all.length : 0}%"></i></div><p class="hint">${dn} ${t('done')} · ${all.length - dn} ${t('pending')} · ${t('harvest_w')}: ${esc(g.harvest_window)}</p>
     ${cur ? weekHtml(c, cur, true) : ''}
     <details><summary><b>${t('all_weeks')}</b></summary>${ws.map(w => weekHtml(c, w, false)).join('')}</details>`;
    return `<div class="card"><h2>${esc(c.crop)}</h2><p class="hint">${esc(c.district)} · ${t('plant_date')}: ${esc(c.date)} · ${t('day')} ${days}</p>${body}
     <button class="sm alt" data-act="rm" data-id="${c.id}">${t('remove')}</button><div class="est">${t('est')}</div></div>`; }).join('') + addf;
}
function weekHtml(c, w, due) {
  return `<div style="${due ? 'border-left:5px solid #2e7d32;padding-left:10px' : 'margin-top:10px;border-top:1px solid #dde'}"><h3>${due ? '⏰ ' + t('reminder') + ': ' : ''}${t('week')} ${w.week}: ${esc(w.stage)}</h3><p>${esc(w.happening)}</p>
   ${(w.tasks || []).map((x, i) => `<label class="chk"><input type="checkbox" data-id="${c.id}" data-task="${w.week}-${i}" ${c.done[`${w.week}-${i}`] ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}
   <dl><dt>${t('irr')}</dt><dd>${esc(w.irrigation)}</dd><dt>${t('nutr')}</dt><dd>${esc(w.nutrients)}</dd><dt>${t('watch')}</dt><dd>${esc(w.watch)}</dd><dt>${t('prec')}</dt><dd>${esc(w.precautions)}</dd><dt>${t('next')}</dt><dd>${esc(w.next_week)}</dd></dl></div>`;
}

// ---------- Crop Doctor (offline queue) ----------
const dbp = new Promise((res, rej) => { const r = indexedDB.open('fasal', 1); r.onupgradeneeded = () => r.result.createObjectStore('q', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (m, fn) => { const db = await dbp; return new Promise((res, rej) => { const r = fn(db.transaction('q', m).objectStore('q')); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); };
const qAdd = i => tx('readwrite', s => s.put(i)), qDel = id => tx('readwrite', s => s.delete(id)), qAll = () => tx('readonly', s => s.getAll());
function shrink(file) { return new Promise((res, rej) => { const img = new Image(), u = URL.createObjectURL(file);
  img.onload = () => { const s = Math.min(1, 1000 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', 0.7)); }; img.onerror = rej; img.src = u; }); }
const sendPhoto = (d, l) => post('/api/diagnose', { image: d.split(',')[1], mime: 'image/jpeg', lang: l }, 45000);
function showDoc(d) {
  if (d.is_plant === false) { $('#dout').innerHTML = `<div class="card est">${esc(d.what_i_see || t('notplant'))}</div>`; return; }
  $('#dout').innerHTML = `<div class="card"><span class="tag ${esc(d.severity)}">${esc(t('sev')[d.severity] || d.severity)}</span> <span class="hint">${esc(t('conf')[d.confidence] || '')}</span>
   <p><b>${t('crop')}:</b> ${esc(d.crop)}</p><h3>${t('possible')}</h3><ul>${(d.possible_problems || []).map(p => `<li>${esc(p.name)} <span class="hint">(${esc(p.likelihood)})</span></li>`).join('')}</ul><p>${esc(d.what_i_see)}</p></div>
   <div class="card"><b>${t('todo')}</b><ol>${(d.steps || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
   <div class="card est"><b>${t('unc')}</b> ${esc(d.uncertainty)}</div><div class="card est"><b>${t('safe')}:</b> ${esc(d.safety)}</div><div class="card"><b>${t('expert')}:</b> ${esc(d.see_expert)}</div>`;
}
async function renderQ() { const it = await qAll(); $('#dqueue').innerHTML = it.length ? `<div class="card"><b>${t('queued')} (${it.length})</b>${it.map(i => `<div><img src="${i.img}" width="56" style="border-radius:8px"> ⏳</div>`).join('')}</div>` : ''; }
async function handle(file) {
  if (!file) return; $('#dout').innerHTML = ''; const img = await shrink(file); $('#preview').src = img; $('#preview').style.display = 'block';
  if (!navigator.onLine) { await qAdd({ id: Date.now(), img, lang }); $('#dstatus').textContent = t('offline'); renderQ(); return; }
  $('#dstatus').textContent = t('checking');
  try { const d = await sendPhoto(img, lang); $('#dstatus').textContent = ''; showDoc(d); }
  catch { await qAdd({ id: Date.now(), img, lang }); $('#dstatus').textContent = t('retry'); renderQ(); setTimeout(flush, 15000); }
}
let flushing = false;
async function flush() { if (flushing || !navigator.onLine) return; flushing = true;
  try { for (const i of await qAll()) { try { $('#dstatus').textContent = t('checking'); $('#preview').src = i.img; $('#preview').style.display = 'block';
    const d = await sendPhoto(i.img, i.lang || lang); await qDel(i.id); $('#dstatus').textContent = ''; showDoc(d); } catch { $('#dstatus').textContent = t('retry'); setTimeout(flush, 20000); break; } } }
  finally { flushing = false; renderQ(); } }
$('#cam').onchange = e => { handle(e.target.files[0]); e.target.value = ''; };
$('#gal').onchange = e => { handle(e.target.files[0]); e.target.value = ''; };
addEventListener('online', () => { netBar(); $('#dstatus').textContent = t('back'); flush(); });
addEventListener('offline', netBar);

// ---------- Module 3: market board ----------
async function loadMarket() {
  let m; try { m = await (await fetch('/api/market')).json(); } catch { return; }
  const tag = d => d ? ' <span class="demo">DEMO</span>' : '';
  $('#mout').innerHTML = `<div class="card"><h3>${t('matches')}</h3>` + m.matches.map(x => `<div style="margin:10px 0;padding-bottom:8px;border-bottom:1px solid #dde">
   <b>${esc(x.buyer.buyer)}</b>${tag(x.buyer.demo)}: ${esc(x.buyer.crop)}, ${t('need')} ${x.buyer.qty} kg, ${t('grade')} ${esc(x.buyer.grade)}+, ${esc(x.buyer.location)}
   <div class="bar"><i style="width:${Math.min(100, x.total * 100 / x.buyer.qty)}%"></i></div>
   <p><b>${esc(x.status)}</b>: ${t('have')} ${x.total} kg${x.gap ? ` · ${t('gap')} ${x.gap} kg` : ''}</p>
   <div class="hint">${t('farmers')}: ${x.supplies.map(s => `${esc(s.district)} ${s.qty}kg (${esc(s.grade)})${s.demo ? ' DEMO' : ''}`).join(', ') || '-'}</div></div>`).join('') +
   `<div class="hint"><b>${t('flow')}:</b> ${t('flowsteps').map((s, i) => `${i + 1}. ${s}`).join(' → ')}</div></div>`;
  const mine = LS('mysupply', []); $('#mine').innerHTML = mine.length ? `<div class="card"><h3>${t('my_sub')}</h3>${mine.map(s => `<p>${esc(s.crop)} ${s.qty} kg, ${t('grade')} ${esc(s.grade)} · ${esc(s.status)} · ${t('pay')}</p>`).join('')}</div>` : '';
}
for (const [id, url, key] of [['#sform', '/api/supply', 'mysupply'], ['#bform', '/api/buyer', null]])
  $(id).onsubmit = async e => { e.preventDefault(); try { const r = await post(url, Object.fromEntries(new FormData(e.target)), 15000);
    if (key) { const a = LS(key, []); a.push(r); localStorage.setItem(key, JSON.stringify(a)); } e.target.reset(); await loadMarket(); alert(t('saved')); } catch { alert(t('err')); } };

// ---------- Updates ----------
const SRC = [['AGMARKNET (mandi prices)', 'https://agmarknet.gov.in'], ['e-NAM (national agri market)', 'https://enam.gov.in'], ['IMD (India Meteorological Department)', 'https://mausam.imd.gov.in'], ['ICAR', 'https://icar.org.in'], ['data.gov.in', 'https://data.gov.in']];
function renderSources() { $('#src').innerHTML = SRC.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join(''); }
$('#wgo').onclick = async () => {
  const d = $('#wd').value.trim(); if (!d) return; $('#wout').textContent = '…';
  try { const w = await (await fetch('/api/weather?district=' + encodeURIComponent(d))).json(); if (w.error) { $('#wout').textContent = w.error; return; }
    $('#wout').innerHTML = `<p><b>${esc(w.place)}</b></p><table>${w.daily.time.map((x, i) => `<tr><td>${x}</td><td>${Math.round(w.daily.temperature_2m_min[i])}-${Math.round(w.daily.temperature_2m_max[i])}°C</td><td>${t('rain')} ${w.daily.precipitation_sum[i]} mm (${w.daily.precipitation_probability_max[i]}%)</td></tr>`).join('')}</table><p class="hint">Source: <a href="${w.link}" target="_blank" rel="noopener">${esc(w.source)}</a></p>`; }
  catch { $('#wout').textContent = t('err'); }
};

applyLang(); renderQ(); flush();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
