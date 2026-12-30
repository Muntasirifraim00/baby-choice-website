// Baby Choice: behaviour for the HTML version. No framework.
{
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const bnNum = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const enNum = s => String(s).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
const num = s => +enNum(s).replace(/[^\d]/g, '') || 0;
const taka = n => '৳ ' + n.toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>';
const CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>';

/* ---- cart (kept in this browser only) ---- */
let cart = load('bc-html-cart', []), wish = load('bc-html-wish', []), toastT;
const chrome = $('#chrome');
chrome.innerHTML = '<div class="toast" role="status"></div><div class="sr-only" role="status" id="cb-say"></div>';
const toast = t => { const e = $('.toast', chrome); e.textContent = t; e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), 1800) };
const count = () => cart.reduce((a, l) => a + l.qty, 0);
function badges() {
  const n = count();
  $$('.hm-cart-count,.hm-m-cart .hm-m-cnt,a[aria-label^="Cart"] span:not(.pg-tab span)').filter(e => /^[\d০-৯]+$/.test(e.textContent.trim())).forEach(e => e.textContent = bnNum(n));
  $$('.pg-tabbar a[href^="cart"]').forEach(a => { let i = $('.cb-dot', a); if (!i) { a.insertAdjacentHTML('beforeend', '<i class="cb-dot"></i>'); i = $('.cb-dot', a) } i.textContent = bnNum(n); i.hidden = !n });
  $$('.sv-c .add').forEach(b => { const l = cart.find(x => x.name === b.dataset.name); b.classList.toggle('in', !!l); $('span', b).textContent = l ? `কার্টে ${bnNum(l.qty)}টি` : 'যোগ করুন' });
  cartBar(); document.dispatchEvent(new Event('bc-cart'));
}
/* ---- cart bar: stays on screen on every page while the cart has items ---- */
let barT, barMsg = '';
function cartBar() {
  let e = $('.cb', chrome); const n = count();
  if ($('#cart-lines,.cp-cart,.cp-ck') || !n) { e?.remove(); return document.body.classList.remove('has-cb') }
  if (!e) { chrome.insertAdjacentHTML('beforeend', '<a class="cb" href="cart.html"></a>'); e = $('.cb', chrome); document.body.classList.add('has-cb') }
  const sum = '৳' + bnNum(cart.reduce((a, l) => a + l.price * l.qty, 0).toLocaleString('en-IN'));
  e.setAttribute('aria-label', `কার্ট দেখুন, ${bnNum(n)}টি পণ্য, মোট ${sum}`);
  e.innerHTML = `<span class="cb-pics">${cart.slice(-3).map(l => `<img src="${esc(l.img)}" alt="">`).join('')}</span><span class="cb-txt"><small>${barMsg ? '✓ কার্টে যোগ হয়েছে' : `কার্টে ${bnNum(n)}টি পণ্য`}</small><b>${barMsg ? esc(barMsg) : 'মোট ' + sum}</b></span><span class="cb-go">${CART}কার্ট দেখুন<i>${bnNum(n)}</i></span>`;
  e.classList.toggle('ok', !!barMsg);
}
function justAdded(name) {
  barMsg = name; cartBar(); $('#cb-say').textContent = 'কার্টে যোগ হয়েছে: ' + name;
  if (!$('.cb', chrome)) toast('কার্টে যোগ হয়েছে ✓');
  const e = $('.cb', chrome); if (e) { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') }
  clearTimeout(barT); barT = setTimeout(() => { barMsg = ''; cartBar() }, 2600);
}
function add(p, qty = 1, quiet) {
  const l = cart.find(x => x.name === p.name);
  l ? l.qty += qty : cart.push({ ...p, qty });
  save('bc-html-cart', cart); badges(); drawCart();
  if (!quiet) justAdded(p.name);
}
function drawCart() {
  const box = $('#cart-lines'); if (!box) return;
  box.hidden = !cart.length; $('#cart-empty').hidden = !!cart.length; $('#cart-empty').style.display = cart.length ? 'none' : '';
  $$('.ct-top-title p,.ct-desk-title p').forEach(e => e.textContent = cart.length ? count() + ' items' : 'No items yet');
  box.innerHTML = '<div class="bc-lines">' + cart.map((l, i) => `<div class="bc-line"><img src="${esc(l.img)}" alt=""><div><b>${esc(l.name)}</b><small>${taka(l.price)}</small></div><div class="bc-q"><button data-q="-1" data-i="${i}" aria-label="কমান">−</button><b>${l.qty}</b><button data-q="1" data-i="${i}" aria-label="বাড়ান">+</button></div></div>`).join('')
    + `<div class="bc-total"><span>মোট</span><span>${taka(cart.reduce((a, l) => a + l.price * l.qty, 0))}</span></div><button type="button" class="bc-order"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.700-5A8.500 8.500 0 1 1 8 19.300z"/></svg>WhatsApp-এ অর্ডার করুন</button></div>`;
  const o = $('.bc-order', box); if (o) o.onclick = () => wsend('আসসালামু আলাইকুম, এগুলো অর্ডার করতে চাই:\n' + cart.map((l, i) => `${bnNum(i + 1)}. ${l.name}, ${bnNum(l.qty)}টি, ৳${bnNum((l.price * l.qty).toLocaleString('en-IN'))}`).join('\n') + `\nমোট ৳${bnNum(cart.reduce((a, l) => a + l.price * l.qty, 0).toLocaleString('en-IN'))}`);
}

/* ---- shared sections and shelves ---- */
const T = $('#age-and-categories');
if (T) $$('[data-shared="age-and-categories"]').forEach(e => e.replaceWith(T.content.cloneNode(true)));
const ALL = {};
// How each shelf looks: [layout, Bangla name, short line, banner picture, light colour, deep colour, button colour, short name, product count]
// Layouts: row = wide banner over 6 products, half = two shelves side by side, side / side rev = tall banner left / right.
const LOOK = {
  'cat-feeding-essentials': ['row', 'খাওয়ানো', 'বোতল, কৌটা, টিফিন আর খাওয়ানোর সব জিনিস', 'baby-feeding', '#fff0c4', '#ffc94d', '#a65400', 'খাওয়ানো', '৮২৫'],
  'cat-bedding-towels-and-baby-care': ['half', 'বিছানা, তোয়ালে ও যত্ন', 'নরম কাপড়, বিব আর তোয়ালে', 'baby-clothing', '#dcebff', '#86bdff', '#1d4fb8', 'কাঁথা ও বিব'],
  'cat-baby-skincare-and-bath': ['half', 'ত্বক ও গোসল', 'কোমল ত্বকের ক্রিম ও লোশন', 'baby-tub', '#d9f4fb', '#7fd3ea', '#0b6d88', 'ত্বক ও গোসল'],
  'cat-toys-and-learning': ['side', 'খেলনা ও শেখা', 'খেলতে খেলতেই শেখা হোক', 'baby-toys', '#dcf7e2', '#6fd38f', '#0c7540', 'খেলনা'],
  'cat-strollers-walkers-and-baby-gear': ['row', 'স্ট্রলার, ওয়াকার ও গিয়ার', 'বাবুকে নিয়ে বাইরে যাওয়া হোক সহজ', 'baby-gear', '#ffe9d3', '#ffb46b', '#b0440a', 'স্ট্রলার', '১২৭'],
  'cat-diapering-and-potty': ['half', 'ডায়াপার ও পটি', 'সারা দিন সারা রাত শুকনো', 'baby-diaper', '#d8f5ea', '#84dcbb', '#0a7058', 'ডায়াপার'],
  'cat-health-and-baby-safety': ['half', 'স্বাস্থ্য ও নিরাপত্তা', 'ঘরে রাখার দরকারি জিনিস', 'baby-health', '#e0e9ff', '#9db8ff', '#2947b8', 'স্বাস্থ্য'],
  'cat-baby-shoes-and-socks': ['side rev', 'জুতা ও মোজা', 'প্রথম হাঁটার প্রথম জুতা', 'ban-shoes', '#e9e3ff', '#ab97ff', '#5330c4', 'জুতা-মোজা'],
  'cat-mom-and-maternity-care': ['half', 'মায়ের যত্ন', 'মায়েরও তো যত্ন দরকার', 'cat-mom', '#f0e6ff', '#cdb0f7', '#7135ab', 'মায়ের যত্ন'],
  'cat-home-and-kitchen': ['half', 'হোম ও কিচেন', 'গোছানো ঘর, ঝামেলা কম', 'cat-home', '#d8f4f1', '#8edbd3', '#08706a', 'হোম ও কিচেন'],
  'cat-gifts-and-party': ['row', 'গিফট ও পার্টি', 'নতুন বাবুর জন্য মনে রাখার মতো উপহার', 'ban-gifts', '#fff1c9', '#ffd05c', '#945800', 'গিফট']
};
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const card = p => `<article class="card sv-c" data-product="${esc(p.id)}"><div class="sv-img"><button class="media" aria-label="${esc(p.bn)}, বিস্তারিত দেখুন"><img src="${esc(p.img)}" alt="${esc(p.alt)}" loading="lazy"></button>
<button class="fav${wish.includes(p.id) ? ' on' : ''}" aria-pressed="${wish.includes(p.id)}" aria-label="পছন্দের তালিকায় রাখুন">${HEART}</button></div>
<div class="sv-b"><span class="sv-type">${esc(p.type)}</span><h4 title="${esc(p.en)}">${esc(p.bn)}</h4><span class="sv-p">${esc(p.price)}</span><button class="add" data-name="${esc(p.en)}" aria-label="${esc(p.bn)} কার্টে যোগ করুন">${CART}<span>যোগ করুন</span></button></div></article>`;
const shelf = s => { const [lay, bn, line, img, a, b, c, , n] = LOOK[s.id], href = s.tile.match(/href="([^"]+)"/)[1];
  return `<section class="sv-s ${lay} ${img}" data-shelf="${s.id}" style="--a:${a};--b:${b};--c:${c}"><a class="sv-ban" href="${href}"><span class="sv-t"><b>${bn}</b><small>${line}</small><i>সব দেখুন ${ARROW}</i></span>${n ? `<span class="sv-num"><b>${n}টি</b>পণ্য আছে</span>` : ''}<img alt="" loading="lazy" src="img/${img}.webp"></a><div class="sv-g">${s.products.map(card).join('')}</div></section>` };
SHELVES.forEach(s => s.products.forEach(p => ALL[p.id] = p));
$$('[data-shelves]').forEach(b => b.innerHTML = SHELVES.map(shelf).join(''));
$$('.sv-nav').forEach(n => { n.innerHTML = SHELVES.map(s => `<button data-go="${s.id}" style="--b:${LOOK[s.id][5]}">${LOOK[s.id][7]}</button>`).join(''); n.onclick = e => { const g = e.target.closest('[data-go]'); g && $(`[data-shelf="${g.dataset.go}"]`, n.parentElement).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }) } });
const item = p => ({ name: p.en, img: p.img, price: num(p.price) });

/* ---- products on every other page: read from the cards themselves ---- */
const slugOf = a => decodeURIComponent((a.getAttribute('href').split('/product/')[1] || '').split(/[?#]/)[0]);
const priceIn = r => { // the selling price: never the struck-out one or a "Save" amount
  const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); let n;
  while (n = w.nextNode()) { const m = n.data.match(/৳\s*([\d,০-৯]+)/), e = n.parentElement; if (m && !e.closest('s,del') && !/save|সাশ্রয়|বাঁচবে/i.test(e.textContent)) return num(m[1]) }
  return 0;
};
const PAGE = {}, CARDS = {};
$$('a[href*="/product/"]').forEach(a => {
  const id = slugOf(a); let r = a;
  while (r && r !== document.body && !($('img', r) && priceIn(r))) r = r.parentElement;
  if (!r || r === document.body || $$('a[href*="/product/"]', r).some(x => slugOf(x) !== id)) return;
  (CARDS[id] ||= new Set()).add(r);
  if (PAGE[id]) { const w = num($('s,del', r)?.textContent || ''); if (!PAGE[id].was && w > num(PAGE[id].price)) PAGE[id].was = w; return }
  const im = $('img', r), alt = im.alt || '', smp = /নমুনা ছবি/.test(alt + r.textContent), price = priceIn(r), was = num($('s,del', r)?.textContent || '');
  const t = $('h3,h4', r) || $$('b', r).find(b => !/৳/.test(b.textContent) && /[^\d\s#]/.test(b.textContent)), name = (t?.textContent || $('.hm-m-dname,.ct-fname', r)?.textContent || a.getAttribute('aria-label') || alt).trim();
  if (!name || name === alt && smp) return;
  PAGE[id] = ALL[id] ? { ...ALL[id], url: a.href } : { id, bn: name, en: $('.pk-en', r)?.textContent || name, img: im.getAttribute('src'), alt: name, type: /—\s*নমুনা ছবি/.test(alt) ? alt.split('—')[0].trim() : '', price: '৳' + bnNum(price.toLocaleString('en-IN')), was: was > price ? was : 0, sample: smp, url: a.href };
});

/* ---- one page shows every product: product.html#its-name ---- */
const ONE = 'product.html';
$$('a[href*="/product/"]').forEach(a => { a.href = ONE + '#' + slugOf(a); a.removeAttribute('target') });

const like = p => { wish = wish.includes(p.id) ? wish.filter(x => x !== p.id) : [...wish, p.id]; save('bc-html-wish', wish); $$(`[data-product="${p.id}"] .fav`).forEach(f => { f.classList.toggle('on', wish.includes(p.id)); f.setAttribute('aria-pressed', wish.includes(p.id)) }); hearts(p.id); wished() };
const HB = '.mh-heart,.hd-heart,.pk-heart,[aria-label*="wishlist"]';
const hearts = id => CARDS[id]?.forEach(c => $$(HB, c).forEach(h => h.setAttribute('aria-pressed', wish.includes(id))));
wish.forEach(hearts);
function wished() { $$('.m-bar a[href="wishlist.html"],.pg-desk a[href="wishlist.html"],.hm-root a[href="wishlist.html"],.hm-m a[href="wishlist.html"]').forEach(a => { if (a.textContent.replace(/[০-৯]/g, '').trim()) return; let i = $('.bc-wn', a); if (!i) { a.insertAdjacentHTML('beforeend', '<i class="bc-wn"></i>'); i = $('.bc-wn', a); a.style.position = 'relative' } i.textContent = bnNum(wish.length); i.hidden = !wish.length }); document.dispatchEvent(new Event('bc-wish')) }
wished();

/* ---- clicks ---- */
const near = b => { // product details around any other add button
  const id = Object.keys(CARDS).find(i => PAGE[i] && [...CARDS[i]].some(c => c.contains(b))); if (id) return { ...item(PAGE[id]), name: (b.getAttribute('aria-label') || '').match(/^Add (.*?)( to cart)?$/)?.[1] || PAGE[id].en };
  const c = b.closest('article,li,.hm-m-deal,.hm-m-trow,.mh-ess-row,.mh-pc,div'); let r = c;
  while (r && !($('img', r) && priceIn(r))) r = r.parentElement;
  if (!r) return; const t = $('h3,h4,b,.hm-m-dname', r);
  return { name: (b.getAttribute('aria-label') || '').replace(/^Add (.*?)( to cart)?$/, '$1') || t.textContent.trim(), img: $('img', r).getAttribute('src'), price: priceIn(r) };
};
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  const whole = !b && e.target.closest('.sv-c'); if (whole) return location.assign(ONE + '#' + whole.dataset.product);
  if (!b) return;
  const c = b.closest('article.card'), p = c && ALL[c.dataset.product];
  if (p) {
    if (b.matches('.media')) return location.assign(ONE + '#' + p.id);
    if (b.matches('.add')) add(item(p));
    if (b.matches('.fav')) like(p);
    return;
  }
  if (b.dataset.q) { const l = cart[b.dataset.i]; l.qty += +b.dataset.q; if (l.qty < 1) cart.splice(b.dataset.i, 1); save('bc-html-cart', cart); badges(); return drawCart() }
  if (b.matches('.hm-allcats')) return mega(b);
  if (b.matches('.hm-m-x')) return b.closest('.hm-m-peek').classList.remove('on');
  if (b.matches('.hm-pause,.hm-m-pause')) { const h = document.documentElement; return h.dataset.motion = h.dataset.motion === 'paused' ? '' : 'paused' }
  if (b.matches(HB)) { const id = Object.keys(CARDS).find(i => [...CARDS[i]].some(c => c.contains(b))); if (id && PAGE[id]) return like(PAGE[id]) }
  if (b.matches(HB)) return b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  if (b.closest('.hd-gift')) return toast('🎁 আজকের উপহার শীঘ্রই আসছে');
  if (/^Go back$/.test(b.getAttribute('aria-label'))) return history.length > 1 ? history.back() : location.assign('index.html');
  if (/^(\+?\s*Add( to cart)?|যোগ)$/.test(b.textContent.trim()) || /^Add .* to cart$/.test(b.getAttribute('aria-label') || '')) { const i = near(b); i && add(i) }
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.matches('[role=search]')) { const q = ($('input', e.target)?.value || '').trim(); if (window.BC.find) return q && window.BC.find(q); try { q && sessionStorage.setItem('bc-q', q) } catch {} location.assign('search.html' + (q ? '?q=' + encodeURIComponent(q) : '')) } else toast('এটা এখন পাঠানো যাচ্ছে না। WhatsApp-এ লিখুন') });

/* ---- age selector + category search ---- */
$$('.uh-wrap').forEach(w => {
  const bs = $$('.ages .c', w), res = $('.res', w);
  const pick = (i, keep) => {
    const a = AGES[i], b = bs[i];
    bs.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-checked', i === j); x.tabIndex = i === j ? 0 : -1 });
    res.dataset.age = a.id;
    res.innerHTML = `<div class="rt"><small>আপনি বেছে নিয়েছেন</small>${a.title}</div><div class="chips">${a.chips.map(c => `<a class="chip" href="${c[2]}"><span>${c[0]}</span>${c[1]}</a>`).join('')}</div><div class="tip"><i>💡</i>${a.tip}</div><a class="acta" href="categories.html">${a.cta}</a>`;
    const arrow = () => res.style.setProperty('--arrow', b.offsetLeft + b.offsetWidth / 2 - res.offsetLeft + 'px'); arrow(); new ResizeObserver(arrow).observe(w);
    keep && save('bc-html-age', i);
  };
  if (bs.length) {
  bs.forEach((b, i) => { b.onclick = () => pick(i, 1); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + bs.length) % bs.length; pick(n, 1); bs[n].focus() } } });
  pick(load('bc-html-age', 4));
  }
  const q = $('.search input', w);
  if (q) { const f = () => { const v = q.value.trim().toLowerCase(); let n = 0; $$('.cg-t', w).forEach(t => { const ok = (t.textContent + ' ' + t.dataset.k).toLowerCase().includes(v); t.style.display = ok ? '' : 'none'; n += ok }); $('.cg', w).classList.toggle('find', !!v); $('.cg-none', w).hidden = !!n }; q.oninput = f; const x = $('.search .x', w); if (x) x.onclick = () => { q.value = ''; f() } }
});

/* ---- mobile hero carousel ---- */
$$('.mh-offer').forEach(o => {
  const t = $('.mh-offer-track', o), sl = $$('.mh-offer-slide', o), d = $$('.mh-dots button', o); let i = 0, sx;
  const go = n => { i = (n + sl.length) % sl.length; t.style.transform = `translateX(-${i * 100}%)`; sl.forEach((s, j) => { s.inert = i !== j; s.setAttribute('aria-hidden', i !== j) }); d.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-current', i === j) }) };
  d.forEach((b, j) => b.onclick = () => go(j)); $('.mh-offer-next', o).onclick = () => go(i + 1);
  o.ontouchstart = e => sx = e.touches[0].clientX; o.ontouchend = e => { const m = e.changedTouches[0].clientX - sx; Math.abs(m) > 40 && go(i + (m < 0 ? 1 : -1)) };
  matchMedia('(prefers-reduced-motion:reduce)').matches || setInterval(() => o.offsetWidth && document.documentElement.dataset.motion !== 'paused' && go(i + 1), 6000);
});

/* ---- flash timer: time left today ---- */
const tick = () => { const n = new Date(), s = Math.floor((new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n) / 1000), v = [s / 3600, s / 60 % 60, s % 60].map(x => String(Math.floor(x)).padStart(2, '0'));
  $$('.hd-timer').forEach(t => $$('.box b', t).forEach((b, i) => b.textContent = v[i])); $$('.mh-timer').forEach(t => $$('span', t).forEach((b, i) => b.textContent = v[i])); $$('.fd-timer').forEach(t => $$('b', t).forEach((b, i) => b.textContent = bnNum(v[i]))) };
if ($('.hd-timer,.mh-timer,.fd-timer')) { tick(); setInterval(tick, 1000) }

/* ---- diaper size finder ---- */
const SIZES = [['NB', 'up to 5 kg', 0], ['S', '3–8 kg', 5], ['M', '6–11 kg', 7], ['L', '9–14 kg', 11], ['XL', '12–17 kg', 14], ['XXL', '15+ kg', 17]];
$$('.mh-size').forEach(b => { let kg = 8; const [a, c] = $$('.mh-stepper button', b);
  const draw = () => { const s = SIZES.filter(x => kg >= x[2]).pop(); $('.mh-stepper b', b).textContent = kg; $('.mh-size-badge b', b).textContent = s[0]; $('.mh-size-txt b', b).textContent = 'Best fit: size ' + s[0]; $('.mh-size-txt small', b).textContent = `Fits about ${s[1]}. Check the pack chart: sizes vary by brand.`; $('.mh-size-cta', b).textContent = `Shop size ${s[0]} diapers →` };
  a.onclick = () => { kg = Math.max(2, kg - 1); draw() }; c.onclick = () => { kg = Math.min(20, kg + 1); draw() } });

/* ---- all categories menu, on every page ---- */
const MENU = [['feeding-essentials', 'ফিডিং', 'baby-feeding', '#ffd668'], ['baby-skincare-and-bath', 'ত্বক ও গোসল', 'baby-tub', '#8edcff'], ['diapering-and-potty', 'ডায়াপার ও পটি', 'baby-diaper', '#7fdcc6'], ['bedding-towels-and-baby-care', 'বিছানা ও তোয়ালে', 'baby-clothing', '#b9aef6'], ['toys-and-learning', 'খেলনা ও শেখা', 'baby-toys', '#ff9d6e'], ['baby-shoes-and-socks', 'জুতা ও মোজা', 'home-66-45', '#ffc27f'], ['strollers-walkers-and-baby-gear', 'স্ট্রলার ও গিয়ার', 'cat-gear', '#9cc8ff'], ['health-and-baby-safety', 'স্বাস্থ্য ও নিরাপত্তা', 'baby-health', '#93e0b4'], ['mom-and-maternity-care', 'মায়ের যত্ন', 'cat-mom', '#f0bfa3'], ['home-and-kitchen', 'হোম ও কিচেন', 'cat-home', '#8fd8cf'], ['gifts-and-party', 'গিফট ও পার্টি', 'home-66-64', '#c9b1ff']];
let mm;
function mega(b) {
  if (!mm) { mm = document.createElement('div'); mm.className = 'mm'; mm.innerHTML = `<div class="mm-in"><nav aria-label="সব ক্যাটাগরি">${MENU.map(([k, n, i, c]) => `<a href="categories_${k}.html" style="--k:${c}"><span><img src="img/${i}.webp" alt="" class="${/^home-66/.test(i) ? 'w' : ''}"></span><b>${n}</b></a>`).join('')}<a class="mm-all" href="categories.html"><b>সব একসাথে দেখুন</b>${ARROW}</a></nav></div>`; b.closest('header').append(mm) }
  const on = !mm.classList.contains('on'); void mm.offsetWidth; mm.classList.toggle('on', on); b.setAttribute('aria-expanded', on); mm.inert = !on; if (on) $('a', mm).focus({ preventScroll: true });
}
const shut = back => { if (mm && mm.classList.contains('on')) { const b = $$('.hm-allcats').find(x => x.offsetWidth); mm.classList.remove('on'); mm.inert = true; b.setAttribute('aria-expanded', false); if (back) b.focus() } };
document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(1) });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.mm,.hm-allcats')) shut() });

/* ---- used by hub.js ---- */
window.BC = { empty: () => { cart.length = 0; save('bc-html-cart', cart); badges() }, setQty: (name, q) => { const i = cart.findIndex(l => l.name === name); if (i < 0) return; q < 1 ? cart.splice(i, 1) : cart[i].qty = q; save('bc-html-cart', cart); badges() }, putBack: (l, i) => { cart.splice(i, 0, l); save('bc-html-cart', cart); badges() }, like, cart: () => cart, wish: () => wish, toast, add, esc, tk: n => '৳' + bnNum(Number(n).toLocaleString('en-IN')), num, bn: bnNum, PAGE, CARDS, liked: id => wish.includes(id), ask: m => wsend(m) };

/* ---- WhatsApp number for orders, reviews and questions ---- */
const WA = '8801675392754', wsend = m => { const a = document.createElement('a'); a.href = `https://wa.me/${WA}?text=` + encodeURIComponent(m); a.target = '_blank'; a.rel = 'noopener'; a.hidden = true; document.body.append(a); a.click(); a.remove() };

/* ---- reviews: add only real customers here, they then show above the form ---- */
// { name: '', area: '', stars: 5, text: '', product: '', photo: 'img/…' }
const REVIEWS = [];
const WORD = ['তারায় চাপ দিন', 'ভালো লাগেনি', 'মোটামুটি', 'ঠিক আছে', 'ভালো লেগেছে', 'দারুণ লেগেছে!'];
$$('[data-rv]').forEach(w => {
  let n = 0; const stars = $$('.rv-stars button', w), card = $('.rv-card', w), chips = $$('.rv-chips button', w), v = s => $(s, w).value.trim();
  const lines = () => [...chips.filter(c => c.classList.contains('on')).map(c => c.textContent), v('textarea')].filter(Boolean).join('। ');
  const paint = k => stars.forEach((b, i) => b.classList.toggle('on', i < k));
  const draw = () => {
    paint(n); stars.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === n)); $('.rv-w', w).textContent = WORD[n];
    $$('.rv-cs svg', w).forEach((x, i) => x.classList.toggle('on', i < n)); $('.rv-ph img', w).src = `img/step-${n || 5}.webp`;
    $('blockquote', card).textContent = lines() || 'আপনার লেখা এখানে দেখা যাবে'; $('blockquote', card).classList.toggle('no', !lines());
    $('figcaption', card).textContent = [v('.rv-name') || 'আপনার নাম', v('.rv-area')].filter(Boolean).join(', ');
  };
  const pop = () => { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop') };
  stars.forEach((b, i) => { b.onmouseenter = () => paint(i + 1); b.onclick = () => { n = i + 1; draw(); pop() } }); $('.rv-stars', w).onmouseleave = () => paint(n);
  chips.forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.classList.toggle('on')); draw(); pop() });
  w.addEventListener('input', draw);
  $('.rv-send', w).onclick = () => { if (!n) { $('.rv-stars', w).classList.add('ask'); setTimeout(() => $('.rv-stars', w).classList.remove('ask'), 600); stars[4].focus(); return toast('আগে তারা দিন') }
    wsend(`আসসালামু আলাইকুম, আমার রিভিউ:\n${'⭐'.repeat(n)} (${bnNum(n)}/৫)\n${lines()}\n${[v('.rv-name'), v('.rv-area')].filter(Boolean).join(', ')}`.trim()) };
  if (REVIEWS.length) { const r = $('.rv-real', w); r.hidden = false; r.innerHTML = REVIEWS.map(x => `<figure>${x.photo ? `<img src="${esc(x.photo)}" alt="" loading="lazy">` : ''}<div class="rv-cs">${$('.rv-cs', w).innerHTML}</div><blockquote>${esc(x.text)}</blockquote><figcaption>${esc([x.name, x.area].filter(Boolean).join(', '))}${x.product ? `<small>${esc(x.product)}</small>` : ''}</figcaption></figure>`).join(''); $$('figure', r).forEach((f, i) => $$('.rv-cs svg', f).forEach((s, j) => s.classList.toggle('on', j < REVIEWS[i].stars))) }
  draw();
});

/* ---- ask us ---- */
$$('[data-ct]').forEach(w => {
  const f = $('.ct-f input', w), q = $$('.ct-q button', w), say = $('.ct-say', w); let i = 0, own = 0;
  const show = t => { say.textContent = t; say.classList.remove('in'); void say.offsetWidth; say.classList.add('in') };
  q.forEach(b => b.onclick = () => { own = 1; f.value = b.textContent; q.forEach(x => x.classList.toggle('on', x === b)); show(b.textContent) });
  f.oninput = () => { own = 1; q.forEach(x => x.classList.toggle('on', x.textContent === f.value)); say.textContent = f.value || 'জিজ্ঞেস করুন!' };
  const go = () => { if (!f.value.trim()) { f.focus(); return toast('আগে একটা প্রশ্ন বেছে নিন') } wsend('আসসালামু আলাইকুম, ' + f.value.trim()) };
  $('.ct-s', w).onclick = go; f.onkeydown = e => { if (e.key === 'Enter') go() };
  show(q[0].textContent); setInterval(() => { if (!own && !calm() && document.documentElement.dataset.motion !== 'paused' && w.offsetParent) show(q[++i % q.length].textContent) }, 3200);
});

/* ---- footer: showrooms light up while they are open (Sat-Thu 9am-10pm, Dhaka time) ---- */
$$('.ft').forEach(f => {
  // on phones the two link lists open on tap
  const ph = matchMedia('(max-width:899px)'), lists = $$('nav', f), fold = () => lists.forEach(n => { const h = $('h3', n), t = h.textContent; h.textContent = t; if (!ph.matches) return n.classList.remove('op'); h.innerHTML = `<button type="button" aria-expanded="${n.classList.contains('op')}">${esc(t)}</button>`; $('button', h).onclick = e => e.currentTarget.setAttribute('aria-expanded', n.classList.toggle('op')) }); fold(); ph.addEventListener('change', fold);
  const o = $('[data-open]', f), tick = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])), h = +p.hour, fri = p.weekday === 'Fri', on = !fri && h >= 9 && h < 22;
    f.classList.toggle('shut', !on); $('b', o).textContent = on ? 'এখন খোলা আছে' : 'এখন বন্ধ'; o.lastChild.textContent = on ? 'আজ রাত ১০টা পর্যন্ত' : fri || p.weekday === 'Thu' && h >= 22 ? 'শনিবার সকাল ৯টায় খুলবে' : h < 9 ? 'আজ সকাল ৯টায় খুলবে' : 'কাল সকাল ৯টায় খুলবে' };
  tick(); setInterval(tick, 60000); $('.ft-up', f).onclick = () => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
});

/* ---- kit builder ---- */
const KIT = [
  { id: 'diaper', bn: 'নবজাতকের ডায়াপার', from: 'home-66-35' }, { id: 'wipes', bn: 'বেবি ওয়াইপস', en: 'Johnson’s Baby Wipes', img: 'img/johnsons-baby-wipes.webp', price: 320 },
  { id: 'shampoo', bn: 'বেবি শ্যাম্পু', en: 'Johnson’s Baby Shampoo', img: 'img/johnsons-baby-shampoo.webp', price: 620 }, { id: 'cream', bn: 'বেবি ক্রিম', from: 'home-66-16' },
  { id: 'body', bn: 'বডিস্যুট, ৩ পিস', en: 'Baby Girl 3-Pack Cotton Bodysuit Set', img: 'img/carters-girl-bodysuit-set.webp', price: 1250 }, { id: 'swab', bn: 'কটন সোয়াব', from: 'home-66-40' },
  { id: 'thermo', bn: 'থার্মোমিটার', from: 'home-66-39' }, { id: 'bib', bn: 'খরগোশ বিব', from: 'home-66-07' }, { id: 'book', bn: 'কাপড়ের বই', from: 'home-66-21' },
  { id: 'milk', bn: 'দুধের কৌটা', from: 'home-66-04' }, { id: 'shoe', bn: 'সিংহ স্নিকার', from: 'home-66-45' }, { id: 'romper', bn: 'রম্পার ও ক্যাপ সেট', from: 'home-66-64' }
].map(k => { const p = k.from && Object.values(ALL).find(x => x.img.includes(k.from)); return p ? { ...k, en: p.en, img: p.img, price: num(p.price) } : k });
const IDEAS = [['নবজাতক কিট', 'body', ['diaper', 'wipes', 'cream', 'swab', 'body']], ['গোসল কিট', 'shampoo', ['shampoo', 'cream', 'wipes', 'swab']], ['খাওয়ানোর কিট', 'bib', ['bib', 'milk', 'wipes']], ['গিফট বক্স', 'romper', ['romper', 'shoe', 'book', 'bib', 'shampoo']]];
// where each item sits in the box: [left %, bottom %, tilt, layer]
const SPOT = [[50, 36, -3, 6], [28, 37, -9, 6], [72, 37, 8, 6], [39, 55, 6, 4], [61, 56, -7, 4], [17, 55, -12, 4], [83, 55, 12, 4], [50, 74, 3, 2], [29, 74, -8, 2], [71, 74, 9, 2], [10, 73, -14, 1], [90, 73, 14, 1]];
function calm() { return matchMedia('(prefers-reduced-motion:reduce)').matches }
$$('[data-kit]').forEach(w => {
  let box = [], top = 0, seen; const at = k => KIT.find(x => x.id === k), items = $('.kb-items', w), grid = $('.kb-grid', w), scene = $('.kb-scene', w), name = $('.kb-name input', w);
  grid.innerHTML = KIT.map(k => `<button type="button" class="kb-i" data-k="${k.id}" aria-pressed="false" aria-label="${k.bn}, ৳${bnNum(k.price.toLocaleString('en-IN'))}"><span class="kb-pic"><img src="${k.img}" alt="" loading="lazy"></span><b>${k.bn}</b><em>৳${bnNum(k.price.toLocaleString('en-IN'))}</em><i aria-hidden="true"></i></button>`).join('');
  $('.kb-ideas div', w).innerHTML = IDEAS.map((d, i) => `<button type="button" data-idea="${i}"><img src="${at(d[1]).img}" alt="" loading="lazy"><span>${d[0]}<small>${bnNum(d[2].length)}টি পণ্য</small></span></button>`).join('');
  const draw = () => {
    const n = box.length, sum = box.reduce((a, k) => a + at(k).price, 0), lv = n >= 8 ? 3 : n >= 5 ? 2 : n >= 3 ? 1 : 0;
    $$('.kb-i', grid).forEach(b => { const on = box.includes(b.dataset.k); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) });
    $$('[data-idea]', w).forEach(b => { const d = IDEAS[b.dataset.idea][2]; b.classList.toggle('on', d.length === n && d.every(k => box.includes(k))) });
    items.innerHTML = box.map((k, i) => { const [x, y, r, z] = SPOT[i]; return `<button type="button" data-out="${k}" title="${at(k).bn}, বাক্স থেকে সরান" aria-label="${at(k).bn}, বাক্স থেকে সরান" style="left:${x}%;bottom:${y}%;--r:${r}deg;z-index:${z}"><img src="${at(k).img}" alt=""></button>` }).join('');
    w.classList.toggle('empty', !n); $('.kb-lv p', w).textContent = !n ? 'একটা জিনিস দিয়ে শুরু করুন' : n < 3 ? `আর ${bnNum(3 - n)}টি নিলেই ছোট একটা কিট তৈরি` : n < 5 ? `দারুণ শুরু! আর ${bnNum(5 - n)}টি নিলে বাক্সটা জমে উঠবে` : n < 8 ? `বাহ, সুন্দর হচ্ছে! আর ${bnNum(8 - n)}টি নিলে পুরো ভর্তি বক্স` : 'অসাধারণ! বাবুর জন্য ভর্তি একটা বক্স তৈরি';
    $('.kb-bar i', w).style.width = Math.min(100, n / 8 * 100) + '%'; $$('.kb-bar span', w).forEach((e, i) => e.classList.toggle('on', lv > i));
    $('.kb-n', w).textContent = `বাক্সে ${bnNum(n)}টি পণ্য`; $('.kb-t', w).textContent = '৳' + bnNum(sum.toLocaleString('en-IN')); $('.kb-add', w).disabled = !n;
    const who = name.value.trim(); $('.kb-tag b', w).textContent = who || 'সোনামণি';
    const wa = $('.kb-wa', w); wa.toggleAttribute('hidden', !n); wa.href = `https://wa.me/${WA}?text=` + encodeURIComponent(`আসসালামু আলাইকুম, আমি এই বেবি বক্সটা অর্ডার করতে চাই${who ? ` (বাবুর নাম: ${who})` : ''}:\n` + box.map((k, i) => `${bnNum(i + 1)}. ${at(k).bn} (${at(k).en}) ৳${bnNum(at(k).price.toLocaleString('en-IN'))}`).join('\n') + `\nমোট: ৳${bnNum(sum.toLocaleString('en-IN'))}`);
    if (lv > top && lv > 1 && seen && !calm()) party(); top = lv;
  };
  const party = () => { const f = $('.kb-fx', w); f.innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="left:${50 + (Math.random() - .5) * 30}%;--x:${(Math.random() - .5) * 420}px;--y:${-120 - Math.random() * 190}px;--t:${Math.random() * 720}deg;background:${['#ffd04a', '#2f7dff', '#4fd18b', '#ff7a3d', '#fff'][i % 5]};animation-delay:${Math.random() * .15}s"></i>`).join(''); setTimeout(() => f.innerHTML = '', 1900) };
  const fly = (k, src) => { // the picture travels from its card into the box
    const el = $(`[data-out="${k}"]`, items); if (calm() || !el) return; const a = src && src.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (!a || !a.width) return el.animate([{ transform: 'translate(-50%,-190px) rotate(-30deg) scale(.7)', opacity: 0 }, { transform: 'translate(-50%,8px) rotate(var(--r))', opacity: 1, offset: .75 }, { transform: 'translate(-50%,0) rotate(var(--r))' }], { duration: 560, easing: 'cubic-bezier(.3,.7,.4,1)' });
    const g = document.createElement('img'); g.src = at(k).img; g.className = 'kb-fly'; g.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.width}px`; document.body.append(g); el.style.opacity = 0;
    const dx = b.left - a.left, dy = b.top - a.top, sc = b.width / a.width;
    const done = () => { g.remove(); el.style.opacity = ''; scene.classList.remove('hop'); void scene.offsetWidth; scene.classList.add('hop') };
    g.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${Math.min(dy, 0) - 90}px) scale(${(1 + sc) / 2}) rotate(-14deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(${sc})` }], { duration: 620, easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = done;
  };
  const flip = (k, src) => { if (box.includes(k)) { box = box.filter(x => x !== k); return draw() } box.push(k); draw(); fly(k, src) };
  const fill = list => { box = []; draw(); const go = i => { if (i >= list.length) return; if (!box.includes(list[i])) { box.push(list[i]); draw(); fly(list[i]) } setTimeout(() => go(i + 1), calm() ? 0 : 170) }; clearTimeout(w.t); go(0) };
  w.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.dataset.k) flip(b.dataset.k, $('.kb-pic', b)); else if (b.dataset.out) { flip(b.dataset.out); $(`[data-k="${b.dataset.out}"]`, grid).focus({ preventScroll: true }) }
    else if (b.dataset.idea) fill(IDEAS[b.dataset.idea][2]); else if (b.matches('.kb-clr')) { box = []; draw() }
    else if (b.matches('.kb-add') && box.length) { box.forEach(k => add({ name: at(k).en, img: at(k).img, price: at(k).price }, 1, 1)); justAdded(`${bnNum(box.length)}টি পণ্যের বেবি বক্স`) }
  });
  name.oninput = draw; draw();
  new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { o.disconnect(); setTimeout(() => { if (!box.length) fill(['diaper', 'wipes', 'shampoo']); seen = 1 }, 250) } }, { threshold: .45 }).observe($('.kb-stage', w));
});

/* ---- category chips scroll to the visible shelf ---- */
$$('.hd-chips').forEach(n => $$('a,button', n).forEach((c, i) => c.addEventListener('click', e => { e.preventDefault(); $$('.hd-rail', n.closest('section'))[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' }) })));
$$('video[autoplay]').forEach(v => { v.muted = true; v.play?.().catch(() => {}) });
setTimeout(() => $$('.hm-m-peek.on').forEach(p => p.classList.remove('on')), 5000);
badges(); drawCart();
}

/* ---- suggestions under every search bar: loaded after the page itself ---- */
addEventListener('load', () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/suggest.css'; document.head.append(l); const s = document.createElement('script'); s.src = 'js/suggest.js'; document.body.append(s) });

/* ---- quick view: the eye on every product card ---- */
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/quick.css'; const s = document.createElement('script'); s.src = 'js/quick.js'; l.onload = () => document.body.append(s); document.head.append(l) }
/* ---- side menu, on every page ---- */
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/menu.css'; const s = document.createElement('script'); s.src = 'js/menu.js'; l.onload = () => document.body.append(s); document.head.append(l) }
