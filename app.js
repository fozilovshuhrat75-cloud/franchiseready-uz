{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const D = window.NK, P = D.products, byId = Object.fromEntries(P.map(p => [p.id, p]));
/* ---------- live catalog (admin panel → db) ---------- */
const BASE = D.products.map(p => ({ ...p })), BASE_IDS = new Set(BASE.map(p => p.id));
const SPIN = new Set(D.spin || []);
const okColor = c => /^#[0-9a-fA-F]{6}$/.test(c || '') ? c : '#dea06e';
const okId = v => typeof v === 'string' && /^[A-Za-z0-9_\-.~:@+]{1,200}$/.test(v);
const str = (v, n = 400) => typeof v === 'string' ? v.slice(0, n) : '';
const num = v => Math.max(0, Math.round(+v || 0));
function mergeRows(rows) {
  const over = {}, custom = [];
  for (const r of rows || []) {
    if (!r || !okId(r.id)) continue;
    if (BASE_IDS.has(r.id)) { over[r.id] = r; continue; }
    if (!str(r.name) || !num(r.price)) continue;
    custom.push({
      id: r.id, name: str(r.name, 80), cat: D.cats.some(c => c.id === r.cat && c.id !== 'all') ? r.cat : 'dress', group: r.id,
      price: num(r.price), old: num(r.old) > num(r.price) ? num(r.old) : 0, badge: str(r.badge, 20), color: okColor(r.color), colorName: str(r.colorName, 30) || '—',
      fabric: str(r.fabric, 40) || '—', comp: str(r.comp, 120) || '—', desc: str(r.desc, 600), photo: okId(r.photo) ? r.photo : '',
      spin: Array.isArray(r.spin) ? r.spin.filter(okId).slice(0, 72) : [], sizes: Array.isArray(r.sizes) ? r.sizes.filter(x => SIZES.includes(x)) : null,
      hidden: !!r.hidden, createdAt: num(r.createdAt), custom: true
    });
  }
  custom.sort((a, b) => b.createdAt - a.createdAt);
  const list = [...custom.filter(p => !p.hidden), ...BASE.map(b => {
    const o = over[b.id]; if (!o) return { ...b };
    const m = { ...b, hidden: !!o.hidden };
    if (num(o.price)) m.price = num(o.price);
    if (o.old !== undefined) m.old = num(o.old) > m.price ? num(o.old) : 0;
    if (typeof o.badge === 'string') m.badge = str(o.badge, 20);
    if (str(o.name)) m.name = str(o.name, 80);
    if (str(o.desc)) m.desc = str(o.desc, 600);
    if (Array.isArray(o.sizes)) m.sizes = o.sizes.filter(x => SIZES.includes(x));
    return m;
  }).filter(p => !p.hidden)];
  P.length = 0; P.push(...list);
  for (const k in byId) delete byId[k];
  for (const p of P) byId[p.id] = p;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => n.toLocaleString('ru-RU').replace(/ |,/g, ' ') + " so'm";
const img = id => { const p = byId[id]; return p && p.photo ? '/_blob/' + p.photo : `assets/p/${id}.webp`; };
const imgFull = id => { const p = byId[id]; return p && p.photo ? '/_blob/' + p.photo : `assets/p/full/${id}.webp`; };
const outOf = (p, s) => p.sizes ? !p.sizes.includes(s) : ((p.id.charCodeAt(0) + s.charCodeAt(0) * 3 + p.id.length) % 7) === 0;
const art = p => 'NK-' + (26000 + P.indexOf(p) * 137) + '-' + p.colorName.slice(0, 3).toUpperCase();
const catName = id => (D.cats.find(c => c.id === id) || {}).name || '';
const disc = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
const badge = p => p.badge ? `<span class="badge ${p.badge.startsWith('-') ? 'sale' : p.badge.includes('qoldi') ? 'low' : ''}">${esc(p.badge)}</span>` : '';
const priceHtml = p => `${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ''}`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('nk_' + k)) ?? d } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem('nk_' + k, JSON.stringify(v)) } catch (e) { } }
};
mergeRows(store.get('remote', []));
let cart = store.get('cart', []).filter(i => byId[i.id]);
let fav = store.get('fav', []).filter(id => byId[id]);

/* ---------- toast ---------- */
let tt;
function toast(msg, act, fn) {
  const t = $('#toast');
  t.innerHTML = `<span>${msg}</span>${act ? `<button>${act}</button>` : ''}`;
  if (fn) t.querySelector('button').onclick = fn;
  t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200);
}

/* ---------- overlays ---------- */
const scrim = $('#scrim');
let openEl = null;
function open(el) { close(); openEl = el; el.classList.add('on'); scrim.classList.add('on'); document.body.style.overflow = 'hidden'; }
function close() { if (openEl) openEl.classList.remove('on'); openEl = null; scrim.classList.remove('on'); document.body.style.overflow = ''; $('#search').classList.remove('on'); $('#modal').classList.remove('on'); }
scrim.onclick = close;
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

/* ---------- counts ---------- */
function counts() {
  const n = cart.reduce((a, i) => a + i.qty, 0);
  for (const el of [$('#cartCnt'), $('#cartCnt2')]) { el.textContent = n; el.dataset.z = n ? 0 : 1; }
  $('#favCnt').textContent = fav.length; $('#favCnt').dataset.z = fav.length ? 0 : 1;
  store.set('cart', cart); store.set('fav', fav);
}

/* ---------- cart ---------- */
function addToCart(id, size, qty = 1, silent) {
  const ex = cart.find(i => i.id === id && i.size === size);
  if (ex) ex.qty += qty; else cart.push({ id, size, qty });
  counts();
  if (!silent) toast(`${esc(byId[id].name)} savatga qo'shildi`, 'Savatni ochish', () => openCart());
}
const sub = () => cart.reduce((a, i) => a + byId[i.id].price * i.qty, 0);
const FREE = 500000;
function openCart() {
  const el = $('#cartDrawer');
  const s = sub(), left = Math.max(0, FREE - s);
  el.innerHTML = `<div class="dh"><h3>Savat (${cart.reduce((a, i) => a + i.qty, 0)})</h3><button class="icon-btn" data-x aria-label="Yopish">✕</button></div>
  <div class="db">${cart.length ? cart.map((i, k) => { const p = byId[i.id]; return `<div class="ci"><div class="th"><img src="${img(p.id)}" alt=""></div>
    <div><b>${esc(p.name)}</b><small>${esc(p.colorName)} · ${i.size}</small><span class="price">${money(p.price * i.qty)}</span>
    <div class="qty"><button data-q="${k}" data-d="-1" aria-label="Kamaytirish">−</button><span>${i.qty}</span><button data-q="${k}" data-d="1" aria-label="Ko'paytirish">+</button></div></div>
    <button class="rm" data-rm="${k}">O'chirish</button></div>` }).join('')
      : `<div class="empty"><p class="script">Savat hozircha bo'sh</p><p>Kolleksiyadan o'zingizga yoqqan kiyimni tanlang.</p><a class="btn dark" href="#kolleksiya" data-x>Kolleksiyaga o'tish</a></div>`}</div>
  ${cart.length ? `<div class="df">
    <div class="free">${left ? `Bepul yetkazishgacha yana <b>${money(left)}</b>` : 'Yetkazib berish bepul ✦'}<i><b style="width:${Math.min(100, s / FREE * 100)}%"></b></i></div>
    <div class="row"><span>Mahsulotlar</span><span>${money(s)}</span></div>
    <div class="row"><span>Yetkazib berish</span><span>${left ? money(30000) : 'Bepul'}</span></div>
    <div class="row tot"><span>Jami</span><b>${money(s + (left ? 30000 : 0))}</b></div>
    <button class="btn gold wide" id="checkout">Rasmiylashtirish</button></div>` : ''}`;
  el.onclick = e => {
    const t = e.target.closest('button,a'); if (!t) return;
    if (t.dataset.x !== undefined) return close();
    if (t.dataset.q) { const i = cart[+t.dataset.q]; i.qty += +t.dataset.d; if (i.qty < 1) cart.splice(+t.dataset.q, 1); counts(); openCart(); }
    if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); counts(); openCart(); }
    if (t.id === 'checkout') checkout();
  };
  if (openEl !== el) open(el);
}

function modal(html) {
  const m = $('#modal'); m.innerHTML = `<button class="icon-btn x" aria-label="Yopish">✕</button>${html}`;
  m.querySelector('.x').onclick = close;
  if (!openEl) { scrim.classList.add('on'); }
  if (openEl) { openEl.classList.remove('on'); openEl = null; }
  m.classList.add('on'); scrim.classList.add('on'); document.body.style.overflow = 'hidden';
  return m;
}

function checkout(items) {
  const list = items || cart;
  const s = list.reduce((a, i) => a + byId[i.id].price * i.qty, 0);
  const m = modal(`<h3>Buyurtmani rasmiylashtirish</h3><p class="free">${list.length} ta mahsulot · ${money(s)}</p>
  <form id="coForm">
    <div class="f"><label for="cn">Ismingiz</label><input id="cn" required autocomplete="name"></div>
    <div class="f"><label for="cp">Telefon</label><input id="cp" required inputmode="tel" value="+998 " autocomplete="tel"></div>
    <div class="f"><label>Yetkazib berish</label><div class="opts">
      <label><input type="radio" name="dl" value="kur" checked>Kuryer, Toshkent (24 soat)</label>
      <label><input type="radio" name="dl" value="vil">Viloyatlarga (1–3 kun)</label>
      <label><input type="radio" name="dl" value="pick">Do'kondan olib ketish</label>
      <label><input type="radio" name="dl" value="try">Kiyib ko'rib olish</label></div></div>
    <div class="f"><label for="ca">Manzil</label><textarea id="ca" rows="2" placeholder="Ko'cha, uy, xonadon"></textarea></div>
    <div class="f"><label>To'lov usuli</label><div class="opts">
      <label><input type="radio" name="pay" value="click" checked>Click</label><label><input type="radio" name="pay" value="payme">Payme</label>
      <label><input type="radio" name="pay" value="uzum">Uzum</label><label><input type="radio" name="pay" value="cash">Naqd / karta</label></div></div>
    <p class="err" id="coErr"></p>
    <button class="btn gold wide">Buyurtma berish · ${money(s)}</button>
    <p class="free">Bu sayt namunasi: buyurtma hech qayerga yuborilmaydi.</p>
  </form>`);
  $('#coForm', m).onsubmit = e => {
    e.preventDefault();
    const ph = $('#cp', m).value.replace(/\D/g, '');
    if (ph.length < 12) { $('#coErr', m).textContent = "Telefon raqamini to'liq kiriting: +998 XX XXX XX XX"; return; }
    const no = 'NK' + String(Date.now()).slice(-6);
    if (!items) { cart = []; counts(); }
    m.innerHTML = `<div class="ok"><p class="script">Rahmat!</p><h3>Buyurtma №${no} qabul qilindi</h3><p class="free">Operatorimiz 15 daqiqa ichida qo'ng'iroq qiladi.</p><button class="btn dark" id="okx">Xaridni davom ettirish</button></div>`;
    $('#okx', m).onclick = close;
  };
}

/* ---------- favourites ---------- */
function toggleFav(id) {
  const i = fav.indexOf(id); if (i >= 0) fav.splice(i, 1); else { fav.push(id); toast(`${esc(byId[id].name)} sevimlilarga qo'shildi`, "Ko'rish", openFav); }
  counts(); $$(`[data-fav="${id}"]`).forEach(b => b.classList.toggle('on', fav.includes(id)));
}
function openFav() {
  const el = $('#favDrawer');
  el.innerHTML = `<div class="dh"><h3>Sevimlilar (${fav.length})</h3><button class="icon-btn" data-x aria-label="Yopish">✕</button></div>
  <div class="db">${fav.length ? fav.map(id => { const p = byId[id]; return `<div class="ci"><div class="th"><img src="${img(id)}" alt=""></div><div><b>${esc(p.name)}</b><small>${esc(p.colorName)}</small><span class="price">${priceHtml(p)}</span></div><button class="btn dark sm" data-open="${id}">Tanlash</button></div>` }).join('')
      : `<div class="empty"><p class="script">Hali hech narsa yo'q</p><p>Kiyim kartasidagi yurakchani bosing.</p></div>`}</div>`;
  el.onclick = e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.x !== undefined) close(); if (t.dataset.open) openProduct(t.dataset.open); };
  open(el);
}

/* ---------- product sheet ---------- */
function openProduct(id, size) {
  const p = byId[id]; const el = $('#pSheet');
  const sibs = P.filter(q => q.group === p.group);
  const recs = P.filter(q => q.id !== id && (q.cat === p.cat || D.look.includes(q.id))).slice(0, 6);
  let sel = size || null, qty = 1;
  const reviews = store.get('rev_' + id, []);
  el.innerHTML = `<div class="ps-img${p.photo ? ' photo' : ''}${spinFrames(p) ? ' spin' : ''}" id="psImg">${badge(p)}<img src="${spinFrames(p) && !p.custom ? spinFrames(p)[4] : img(id)}" alt="${esc(p.name)}" draggable="false">${spinFrames(p) ? `<div class="spin-ui"><span class="spin-hint"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 15.5-6.2M21 12a9 9 0 0 1-15.5 6.2"/><path d="M18.5 2.5v3.3h-3.3M5.5 21.5v-3.3h3.3"/></svg>Aylantirish uchun suring</span>${p.custom ? '' : `<span class="seg"><button class="on" data-side="0">Old tomoni</button><button data-side="1">Orqa tomoni</button></span>`}</div>` : ''}</div>
  <div class="ps-body">
    <button class="ps-x" data-x aria-label="Yopish">✕</button>
    <p class="eyebrow">Bosh sahifa › ${esc(catName(p.cat))}</p>
    <h3>${esc(p.name)}</h3>
    <p class="free">Art.: ${art(p)} · ${esc(p.fabric)}</p>
    <div class="ps-price price">${priceHtml(p)} ${p.old ? `<span class="badge sale" style="position:static;margin-left:8px;vertical-align:middle">−${disc(p)}%</span>` : ''}</div>
    <p class="ps-desc">${esc(p.desc)}</p>
    <div class="lbl-row"><span>Rang: <span style="font-weight:400">${esc(p.colorName)}</span></span></div>
    <div class="colors">${sibs.map(q => `<button class="${q.id === id ? 'on' : ''}" data-c="${q.id}" aria-label="${esc(q.colorName)}" title="${esc(q.colorName)}"><i style="background:${q.color}"></i></button>`).join('')}</div>
    <div class="lbl-row"><span>O'lcham</span><span><button data-sz>O'lchamlar jadvali</button> · <button data-help>Tanlashda yordam</button></span></div>
    <div class="sizes">${SIZES.map(s => `<button data-s="${s}" ${outOf(p, s) ? 'disabled title="Tugagan"' : ''} class="${s === sel ? 'on' : ''}">${s}</button>`).join('')}</div>
    <p class="err" id="szErr"></p>
    <div class="buy"><div class="qty"><button data-qd="-1" aria-label="Kamaytirish">−</button><span id="qv">1</span><button data-qd="1" aria-label="Ko'paytirish">+</button></div>
      <button class="btn dark" data-add>Savatga</button>
      <button class="heart ${fav.includes(id) ? 'on' : ''}" data-fav="${id}" aria-label="Sevimlilarga"><svg viewBox="0 0 24 24"><path d="M12 20.3 4.9 13.4C3 11.6 2.5 10.5 2.5 8.7 2.5 6 4.6 4 7.2 4c1.9 0 3.4.9 4.8 2.7C13.4 4.9 14.9 4 16.8 4c2.6 0 4.7 2 4.7 4.7 0 1.8-.5 2.9-2.4 4.7z"/></svg></button></div>
    <button class="btn gold wide" data-now>Hoziroq sotib olish</button>
    ${TOUR.n ? `<button class="see3d" data-3d>3D do'konda qayerda turganini ko'rish →</button>` : ''}
    <div class="acc">
      <details open><summary>Yetkazib berish va to'lov</summary><p>Toshkent bo'ylab 24 soat ichida, viloyatlarga 1–3 kun. 500 000 so'mdan ortiq xaridda bepul. Kuryer oldida kiyib ko'rish mumkin. To'lov: Click, Payme, Uzum, naqd yoki karta.</p></details>
      <details><summary>Xususiyatlar</summary><p>Tarkib: ${esc(p.comp)}<br>Mato: ${esc(p.fabric)} · Rang: ${esc(p.colorName)}<br>Parvarish: 30° da qo'lda yuvish, past haroratda dazmollash.</p></details>
      <details><summary>Sharhlar (${reviews.length})</summary><div id="revs">${reviews.length ? reviews.map(r => `<p><b>${esc(r.n)}</b> · ${'★'.repeat(r.s)}<br>${esc(r.t)}</p>`).join('') : '<p>Hozircha sharhlar yo\'q. Birinchi bo\'lib fikr qoldiring.</p>'}</div><p><button class="btn line sm" data-rev>Sharh yozish</button></p></details>
    </div>
    <div class="lbl-row" style="margin-top:22px"><span>Sizga yoqishi mumkin</span></div>
    <div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none">${recs.map(q => `<div class="lc" style="width:130px;padding:8px" data-o="${q.id}"><div class="im"><img src="${img(q.id)}" alt=""></div><b>${esc(q.name)}</b><span>${money(q.price)}</span></div>`).join('')}</div>
  </div>`;
  const imgBox = $('#psImg', el);
  if (spinFrames(p)) spinner(imgBox, p); else imgBox.onclick = () => imgBox.classList.toggle('zoom');
  imgBox.onmousemove = e => { const r = imgBox.getBoundingClientRect(); imgBox.style.setProperty('--zx', (e.clientX - r.left) / r.width * 100 + '%'); imgBox.style.setProperty('--zy', (e.clientY - r.top) / r.height * 100 + '%'); };
  el.onclick = e => {
    const t = e.target.closest('button,[data-o]'); if (!t) return;
    if (t.dataset.x !== undefined) return close();
    if (t.dataset.c) return openProduct(t.dataset.c, sel);
    if (t.dataset.o) return openProduct(t.dataset.o);
    if (t.dataset.s) { sel = t.dataset.s; $$('.sizes button', el).forEach(b => b.classList.toggle('on', b === t)); $('#szErr', el).textContent = ''; }
    if (t.dataset.qd) { qty = Math.max(1, qty + +t.dataset.qd); $('#qv', el).textContent = qty; }
    if (t.dataset.fav) toggleFav(id);
    if (t.dataset.add !== undefined || t.dataset.now !== undefined) {
      if (!sel) { $('#szErr', el).textContent = "Iltimos, o'lchamni tanlang"; return; }
      if (t.dataset.now !== undefined) return checkout([{ id, size: sel, qty }]);
      addToCart(id, sel, qty);
    }
    if (t.dataset.sz !== undefined) sizeTable();
    if (t.dataset.help !== undefined) sizeHelp(s => { openProduct(id, s); });
    if (t.dataset['3d'] !== undefined) { close(); goToProduct(id); }
    if (t.dataset.rev !== undefined) review(id);
  };
  open(el);
}

function sizeTable() {
  const rows = [['XS', 42, 84, 64, 92], ['S', 44, 88, 68, 96], ['M', 46, 92, 72, 100], ['L', 48, 96, 76, 104], ['XL', 50, 100, 80, 108], ['2XL', 52, 104, 84, 112]];
  modal(`<h3>O'lchamlar jadvali</h3><p class="free">Santimetrda. Ikki o'lcham orasida bo'lsangiz, kattarog'ini tanlang.</p>
  <table class="sz"><tr><th>Xalqaro</th><th>Rossiya</th><th>Ko'krak</th><th>Bel</th><th>Son</th></tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`);
}
function sizeHelp(cb) {
  const m = modal(`<h3>O'lchamni tanlashda yordam</h3><p class="free">Ko'krak aylanasini kiriting, mos o'lchamni aytamiz.</p>
  <form id="shf"><div class="f"><label for="ch">Ko'krak aylanasi, sm</label><input id="ch" type="number" min="70" max="130" required></div><p class="err" id="shr"></p><button class="btn dark wide">Hisoblash</button></form>`);
  $('#shf', m).onsubmit = e => {
    e.preventDefault(); const v = +$('#ch', m).value; const map = [[86, 'XS'], [90, 'S'], [94, 'M'], [98, 'L'], [102, 'XL'], [999, '2XL']];
    const s = map.find(x => v <= x[0])[1];
    $('#shr', m).innerHTML = `<span style="color:var(--choc)">Sizga <b>${s}</b> o'lcham mos keladi.</span> <button class="btn gold sm" id="usz" type="button">${s} ni tanlash</button>`;
    $('#usz', m).onclick = () => { $('#modal').classList.remove('on'); cb(s); };
  };
}
function review(id) {
  const m = modal(`<h3>Sharh yozish</h3><form id="rf"><div class="f"><label for="rn">Ismingiz</label><input id="rn" required></div>
  <div class="f"><label>Baho</label><div class="sizes">${[5, 4, 3, 2, 1].map(s => `<label class="opts" style="display:block"><input type="radio" name="st" value="${s}" ${s === 5 ? 'checked' : ''}> ${'★'.repeat(s)}</label>`).join('')}</div></div>
  <div class="f"><label for="rt">Fikringiz</label><textarea id="rt" rows="3" required></textarea></div><button class="btn dark wide" style="margin-top:14px">Yuborish</button></form>`);
  $('#rf', m).onsubmit = e => {
    e.preventDefault(); const list = store.get('rev_' + id, []);
    list.push({ n: $('#rn', m).value, t: $('#rt', m).value, s: +m.querySelector('[name=st]:checked').value }); store.set('rev_' + id, list);
    $('#modal').classList.remove('on'); openProduct(id); toast('Sharhingiz uchun rahmat!');
  };
}

/* ---------- cards ---------- */
const card = p => `<article class="card${p.photo ? ' photo' : ''}" data-o="${p.id}">
  <div class="im">${badge(p)}<button class="heart ${fav.includes(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="Sevimlilarga"><svg viewBox="0 0 24 24"><path d="M12 20.3 4.9 13.4C3 11.6 2.5 10.5 2.5 8.7 2.5 6 4.6 4 7.2 4c1.9 0 3.4.9 4.8 2.7C13.4 4.9 14.9 4 16.8 4c2.6 0 4.7 2 4.7 4.7 0 1.8-.5 2.9-2.4 4.7z"/></svg></button>
  <img src="${img(p.id)}" alt="${esc(p.name)}" loading="lazy"><button class="quick" data-o="${p.id}">Tez ko'rish</button></div>
  <div class="ttl"><h3>${esc(p.name)}</h3><span class="swatches">${P.filter(q => q.group === p.group).map(q => `<i class="sw" style="background:${q.color}"></i>`).join('')}</span></div>
  <div class="price">${priceHtml(p)}</div>
</article>`;
document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (f && !f.closest('#pSheet')) { e.stopPropagation(); toggleFav(f.dataset.fav); return; }
  const o = e.target.closest('[data-o]'); if (o && !o.closest('#pSheet')) { openProduct(o.dataset.o); return; }
  const c = e.target.closest('[data-cat]'); if (c) { e.preventDefault(); setCat(c.dataset.cat === 'top' ? 'top' : c.dataset.cat); $('#katalog').scrollIntoView(); return; }
  const inf = e.target.closest('[data-info]'); if (inf) { e.preventDefault(); info(inf.dataset.info); return; }
  const op = e.target.closest('[data-open]'); if (op && op.closest('.tabbar')) { op.dataset.open === 'cart' ? openCart() : openFav(); }
});
function info(k) {
  if (k === 'size') return sizeTable();
  const t = { delivery: ["Yetkazib berish", "Toshkent bo'ylab 24 soat ichida, viloyatlarga 1–3 kun. 500 000 so'mdan ortiq xaridda bepul, qolgan holda 30 000 so'm. Kuryer kelganda kiyib ko'rish mumkin."], return: ["Qaytarish va almashtirish", "Xariddan keyin 14 kun ichida, yorlig'i va ko'rinishi saqlangan kiyimni qaytarishingiz yoki almashtirishingiz mumkin. Pul 3 ish kunida qaytariladi."] }[k];
  modal(`<h3>${t[0]}</h3><p class="ps-desc" style="margin-top:12px">${t[1]}</p>`);
}

/* ---------- rail ---------- */
const railOrder = ['terra', 'karamel', 'bahor', 'shokolad', 'sut', 'asal', 'shalfey', 'kakao', 'qaymoq', 'oltin', 'zaytun', 'yumshoq', 'tun', 'plise', 'qahva'];
const rail = $('#rail');
const renderRail = () => rail.innerHTML = railOrder.filter(id => byId[id]).map(id => { const p = byId[id]; return `<div class="hang" data-r="${id}">${badge(p)}<img src="${imgFull(id)}" alt="${esc(p.name)}" draggable="false"><div class="lbl"><b>${esc(p.name)}</b><span>${money(p.price)}</span></div></div>` }).join('');
let railSel = 'terra';
function selRail(id, scroll) {
  railSel = id; const p = byId[id];
  $$('.hang', rail).forEach(h => h.classList.toggle('sel', h.dataset.r === id));
  $('#rfName').textContent = p.name; $('#rfMeta').textContent = `${p.fabric} · ${p.colorName}`; $('#rfPrice').innerHTML = priceHtml(p);
  if (scroll) rail.querySelector(`[data-r="${id}"]`).scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}
rail.onclick = e => { const h = e.target.closest('.hang'); if (!h) return; if (h.dataset.r === railSel) openProduct(railSel); else selRail(h.dataset.r, true); };
$('#rfOpen').onclick = () => openProduct(railSel);
const step = d => { const R = railOrder.filter(id => byId[id]); const i = R.indexOf(railSel); selRail(R[(i + d + R.length) % R.length], true); };
$('#railPrev').onclick = () => step(-1); $('#railNext').onclick = () => step(1);
rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) } });
renderRail(); selRail(byId.terra ? 'terra' : railOrder.find(id => byId[id]));

/* ---------- loop ---------- */
const loopIds = ['karamel', 'terra', 'shokolad', 'asal', 'bahor', 'sut', 'kakao', 'shalfey', 'qaymoq', 'oltin'];
function renderLoop() {
const ids = [...P.filter(p => p.custom).map(p => p.id), ...loopIds.filter(id => byId[id])].slice(0, 14);
const lc = ids.map(id => { const p = byId[id]; return `<div class="lc" data-o="${id}"><div class="im"><img src="${img(id)}" alt="" loading="lazy"></div><b>${esc(p.name)}</b><span>${money(p.price)}</span></div>` }).join('');
$('#loopTrack').innerHTML = lc + lc;
}
renderLoop();

/* ---------- catalog ---------- */
let cat = 'all', sort = 'new';
function setCat(c) { cat = c; renderGrid(); }
function renderGrid() {
  $('#chips').innerHTML = D.cats.map(c => `<button class="chip ${c.id === cat ? 'on' : ''}" data-chip="${c.id}" role="tab" aria-selected="${c.id === cat}">${c.name}<small>${c.id === 'all' ? P.length : P.filter(p => p.cat === c.id).length}</small></button>`).join('');
  let list = P.filter(p => cat === 'all' || p.cat === cat);
  if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
  $('#grid').innerHTML = list.map(card).join('');
}
$('#chips').onclick = e => { const b = e.target.closest('[data-chip]'); if (b) setCat(b.dataset.chip); };
$('#sort').onchange = e => { sort = e.target.value; renderGrid(); };
renderGrid();

/* ---------- look ---------- */
function renderLook() {
if (!D.look.every(id => byId[id])) { $('#look').style.display = 'none'; return; } $('#look').style.display = '';
$('#lookArt').innerHTML = D.look.map(id => `<img src="${imgFull(id)}" alt="${esc(byId[id].name)}" data-o="${id}">`).join('');
$('#lookList').innerHTML = D.look.map(id => { const p = byId[id]; return `<li data-o="${id}"><img src="${img(id)}" alt=""><div><b>${esc(p.name)}</b><small>${esc(p.fabric)} · ${esc(p.colorName)}</small></div><span class="price">${money(p.price)}</span></li>` }).join('');
$('#lookTotal').textContent = money(D.look.reduce((a, id) => a + byId[id].price, 0));
}
renderLook();
$('#lookAdd').onclick = () => { D.look.forEach(id => addToCart(id, 'M', 1, true)); toast("Obraz savatga qo'shildi (M o'lcham)", 'Savatni ochish', openCart); };

/* ---------- zones ---------- */
$('#zones').innerHTML = D.zones.map(z => `<div class="zone" data-ch="${z.ch}" tabindex="0"><img src="assets/zones/${z.id}.jpg" alt="${esc(z.name)}" loading="lazy"><div>${TOUR.n ? '<em>3D da ko\'rish →</em>' : ''}<b>${esc(z.name)}</b><span>${esc(z.text)}</span></div></div>`).join('');
$('#zones').onclick = e => { const z = e.target.closest('.zone'); if (z && TOUR.n) goToChapter(+z.dataset.ch); };

/* ---------- header / menu / search ---------- */
$('#openCart').onclick = openCart; $('#openFav').onclick = openFav;
$('#burger').onclick = () => { const el = $('#menuDrawer'); el.innerHTML = `<div class="dh"><img src="assets/brand/logo_choc.webp" alt="NIKOZA" style="height:24px"><button class="icon-btn" data-x aria-label="Yopish">✕</button></div><nav class="mnav">${[['#tour', "3D do'kon"], ['#kolleksiya', 'Yangi kolleksiya'], ['#katalog', 'Katalog'], ['#look', 'Obrazlar'], ['#zonalar', 'Zonalar'], ['#aloqa', "Manzil va ish vaqti"]].map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav><div class="df"><p class="free">Ish vaqti: har kuni 10:00 – 22:00</p></div>`; el.onclick = e => { if (e.target.closest('a,[data-x]')) close(); }; open(el); };
const sr = $('#search'), q = $('#q');
$('#openSearch').onclick = () => { close(); sr.classList.add('on'); q.value = ''; doSearch(); setTimeout(() => q.focus(), 50); };
$('#closeSearch').onclick = () => sr.classList.remove('on');
function doSearch() {
  const v = q.value.trim().toLowerCase();
  const list = P.filter(p => !v || (p.name + ' ' + p.colorName + ' ' + catName(p.cat) + ' ' + p.fabric).toLowerCase().includes(v));
  $('#qRes').innerHTML = (v ? '' : `<p class="hint">Mashhur: ko'ylak, abaya, trench, shoyi, plise</p>`) + (list.length ? list.map(card).join('') : `<p class="hint">“${esc(v)}” bo'yicha hech narsa topilmadi.</p>`);
}
q.oninput = doSearch;
$('#qRes').addEventListener('click', e => { if (e.target.closest('[data-o]')) sr.classList.remove('on'); });
$('#newsForm').onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Obuna bo'ldingiz! Yangiliklarni birinchi bo'lib olasiz."); };

// nav highlight
const secs = ['tour', 'kolleksiya', 'katalog', 'look', 'aloqa'].map(id => document.getElementById(id));
const navObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => navObs.observe(s));

/* ================= 3D TOUR ================= */
const T = window.TOUR, cv = $('#tourCanvas'), cx = cv.getContext('2d'), tour = $('#tour');
const frames = new Array(T.n); let loaded = 0, cur = 0, target = 0, lastDrawn = -1;
const chapters = D.chapters;
$('#chapDots').innerHTML = chapters.map((c, i) => `<button data-i="${i}"><span>${c.name}</span><i></i></button>`).join('');
$('#chapDots').onclick = e => { const b = e.target.closest('button'); if (b) goToChapter(+b.dataset.i); };
function chapterStart(i) { const k = chapters[i].key; const f = T.frames.findIndex(fr => fr.c === k); return Math.max(0, f); }
function scrollToFrame(f) {
  const top = tour.offsetTop, h = tour.offsetHeight - innerHeight;
  scrollTo({ top: top + h * (f / (T.n - 1)) + 2, behavior: 'smooth' });
}
function goToChapter(i) { scrollToFrame(chapterStart(i) + (i ? 2 : 0)); }
function goToProduct(id) {
  let best = -1, bd = 9;
  T.frames.forEach((fr, i) => fr.h.forEach(h => { if (h[0] === id) { const d = Math.abs(h[1] - .5) + h[3] / 10; if (d < bd) { bd = d; best = i; } } }));
  if (best >= 0) scrollToFrame(best); else tour.scrollIntoView();
}
$('#startTour').onclick = () => scrollToFrame(4);

function size() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; lastDrawn = -1;
}
addEventListener('resize', size);
function cover() {
  const W = cv.width, H = cv.height, s = Math.max(W / T.w, H / T.h);
  return { s, ox: (W - T.w * s) / 2, oy: (H - T.h * s) / 2 };
}
function nearestLoaded(i) { for (let d = 0; d < T.n; d++) { if (frames[i - d] && frames[i - d].ok) return i - d; if (frames[i + d] && frames[i + d].ok) return i + d; } return -1; }
function draw(f) {
  const i0 = Math.floor(f), i1 = Math.min(T.n - 1, i0 + 1), t = f - i0;
  const a = nearestLoaded(i0); if (a < 0) return;
  const { s, ox, oy } = cover();
  cx.globalAlpha = 1; cx.drawImage(frames[a].im, ox, oy, T.w * s, T.h * s);
  const al = Math.min(1, Math.max(0, (t - 0.2) / 0.6)), ae = al * al * (3 - 2 * al);
  if (ae > 0.01 && frames[i1] && frames[i1].ok && a === i0) { cx.globalAlpha = ae; cx.drawImage(frames[i1].im, ox, oy, T.w * s, T.h * s); cx.globalAlpha = 1; }
}
// hotspots
const hl = $('#hotLayer'); const pool = {};
function hots(f) {
  const fr = T.frames[Math.round(f)]; if (!fr) return;
  const cw = cv.clientWidth, ch = cv.clientHeight, sc = Math.max(cw / T.w, ch / T.h), ox = (cw - T.w * sc) / 2, oy = (ch - T.h * sc) / 2;
  const seen = {}; const used = new Set();
  const list = fr.h.slice().sort((a, b) => a[3] - b[3]).slice(0, innerWidth < 640 ? 4 : 7);
  const placed = [];
  for (const h of list) {
    const [id, x, y, z] = h; seen[id] = (seen[id] || 0) + 1; const key = id + seen[id];
    const px = ox + x * T.w * sc, py = oy + y * T.h * sc;
    if (px < 10 || px > cw - 150 || py < 80 || py > ch - 60) continue;
    if (placed.some(([qx, qy]) => Math.abs(qx - px) < 130 && Math.abs(qy - py) < 46)) continue;
    placed.push([px, py]); used.add(key);
    let el = pool[key];
    if (!el) {
      el = document.createElement('button'); pool[key] = el; hl.appendChild(el);
      const p = byId[id], inf = D.info[id];
      el.className = 'hs' + (inf ? ' info' : '');
      el.innerHTML = `<i class="dot"></i><span class="tag"><small>${esc(p ? p.name : inf.name)}</small><b>${p ? money(p.price) : esc(inf.text.split('.')[0])}</b></span>`;
      el.setAttribute('aria-label', p ? `${p.name}, ${money(p.price)}` : inf.name);
      el.onclick = () => p ? openProduct(id) : modal(`<h3>${esc(inf.name)}</h3><p class="ps-desc" style="margin-top:12px">${esc(inf.text)}</p>`);
    }
    el.style.opacity = 1; el.style.transform = `translate(${px}px,${py}px)`;
    el.classList.toggle('far', z > 4.5); el.classList.toggle('mini', z > 6.2);
  }
  for (const k in pool) if (!used.has(k)) pool[k].style.opacity = 0, pool[k].style.pointerEvents = 'none';
  for (const k of used) pool[k].style.pointerEvents = 'auto';
}
let chapIdx = -1;
function ui(f, prog) {
  $('#intro').style.opacity = Math.max(0, 1 - prog * 30); $('#intro').style.pointerEvents = prog > 0.02 ? 'none' : 'auto';
  hl.style.opacity = prog > 0.035 ? 1 : 0;
  $('#tourBar').style.width = prog * 100 + '%';
  const c = T.frames[Math.round(f)].c; const i = chapters.findIndex(x => x.key === c);
  $('#chapter').classList.toggle('show', prog > 0.03); $('#chapDots').classList.toggle('show', prog > 0.03);
  if (i !== chapIdx && i >= 0) {
    chapIdx = i; $('#chapNo').textContent = `0${i + 1} / 0${chapters.length}`; $('#chapName').textContent = chapters[i].name; $('#chapText').textContent = chapters[i].text;
    $$('#chapDots button').forEach((b, k) => b.classList.toggle('on', k === i));
  }
}
let lastScrollT = 0; addEventListener('scroll', () => { lastScrollT = performance.now(); }, { passive: true });
function progress() { const r = tour.getBoundingClientRect(); const h = tour.offsetHeight - innerHeight; return Math.min(1, Math.max(0, -r.top / h)); }
function loop() {
  const prog = progress(); target = prog * (T.n - 1);
  if (performance.now() - lastScrollT > 220) target = Math.round(target);
  cur += (target - cur) * 0.18; if (Math.abs(target - cur) < 0.002) cur = target;
  if (Math.abs(cur - lastDrawn) > 0.001) { draw(cur); hots(cur); ui(cur, prog); lastDrawn = cur; }
  requestAnimationFrame(loop);
}
function load() {
  size();
  const order = []; const seen = new Set();
  for (let stepN = 16; stepN >= 1; stepN = Math.floor(stepN / 2)) for (let i = 0; i < T.n; i += stepN) if (!seen.has(i)) { seen.add(i); order.push(i); }
  let started = false, inflight = 0, k = 0;
  const next = () => {
    while (inflight < 6 && k < order.length) {
      const i = order[k++]; const im = new Image(); inflight++;
      frames[i] = { im, ok: false };
      im.onload = () => { frames[i].ok = true; loaded++; inflight--; tick(); next(); };
      im.onerror = () => { loaded++; inflight--; tick(); next(); };
      im.src = T.src(i);
    }
  };
  const tick = () => {
    const pct = Math.round(loaded / T.n * 100);
    $('#loadTxt').textContent = `3D do'kon yuklanmoqda… ${pct}%`; $('#loadBar').style.width = pct + '%';
    if (!started && frames[0] && frames[0].ok && loaded >= Math.min(T.n, 9)) { started = true; $('#loader').classList.add('done'); lastDrawn = -1; requestAnimationFrame(loop); }
  };
  next();
}
if (T.n) load();
else { $('#loader').classList.add('done'); cv.style.background = `center/cover url(${T.poster})`; tour.style.height = '100vh'; }
counts();

/* ---------- 360° spinner ---------- */
function spinFrames(p) {
  if (p.custom) return p.spin && p.spin.length > 3 ? p.spin.map(x => '/_blob/' + x) : null;
  return SPIN.has(p.id) ? Array.from({ length: 18 }, (_, k) => `assets/spin/${p.id}/s_${String(k).padStart(2, '0')}.webp`) : null;
}
function spinner(box, p) {
  const fr = spinFrames(p), cyc = !!p.custom, n = cyc ? fr.length : 9;
  const im = box.querySelector('img'); let side = 0, k = cyc ? 0 : 4;
  fr.forEach(u => { const i = new Image(); i.src = u; });
  const show = () => { im.src = fr[cyc ? k : side * 9 + k]; };
  let sx = null, sk = 0, moved = false, hint = true;
  const pxPer = () => box.clientWidth / (cyc ? n : 11);
  box.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; sx = e.clientX; sk = k; moved = false; box.setPointerCapture(e.pointerId); box.classList.add('grab'); });
  box.addEventListener('pointermove', e => {
    if (sx === null) return; const d = Math.round((e.clientX - sx) / pxPer()); if (!d) return;
    moved = true; if (hint) { hint = false; box.classList.add('used'); }
    k = cyc ? ((sk - d) % n + n) % n : Math.max(0, Math.min(8, sk + (side ? -d : d))); show();
  });
  const end = () => { sx = null; box.classList.remove('grab'); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  box.querySelectorAll('[data-side]').forEach(b => b.onclick = ev => {
    ev.stopPropagation(); side = +b.dataset.side; k = 4; show();
    box.querySelectorAll('[data-side]').forEach(x => x.classList.toggle('on', x === b));
  });
  if (!cyc && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const seq = [5, 6, 7, 6, 5, 4, 3, 2, 1, 2, 3, 4]; let i = 0;
    setTimeout(function tickH() { if (!hint || !box.isConnected) return; k = seq[i++]; show(); if (i < seq.length) setTimeout(tickH, 90); }, 900);
  }
}

/* ---------- live data from the admin panel ---------- */
function rerenderAll() {
  renderGrid(); renderLoop(); renderLook(); renderRail(); selRail(byId[railSel] ? railSel : railOrder.find(id => byId[id]));
  cart = cart.filter(i => byId[i.id]); fav = fav.filter(id => byId[id]); counts();
}
(async () => {
  try {
    if (!window.claude || !claude.use) return;
    const db = await claude.use('db'); if (!db) return;
    db.collection('products').onSnapshot(snap => {
      if (snap.metadata.fromCache && snap.empty) return;
      const rows = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      store.set('remote', rows); mergeRows(rows); rerenderAll();
    }, () => { });
  } catch (e) { }
})();
}
