/* Cart page: a shopping trolley that holds what the customer picked. Runs after site.js and find-data.js */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { add, setQty, putBack, like, cart, wish, esc, tk, num, bn, PAGE } = window.BC;
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const flat = s => s.replace(/[’']/g, "'").toLowerCase(), I = FIND.items.map(([id, n, t, g, price, img, was]) => ({ id, n, t, g, price, was, img: `img/${img}.webp` })), BY = Object.fromEntries(I.map(p => [flat(p.n), p])), BN = {}; I.forEach(p => BN[flat(p.n)] = INAMES[p.id][0]); const base = n => n.split(' | ')[0], size = n => n.split(' | ')[1] || '';
I.forEach(p => PAGE[p.id] ||= { id: p.id, bn: p.n, en: p.n, img: p.img, alt: p.n, type: p.t, price: tk(p.price), was: p.was, url: 'product.html' });
const root = $('.cp-cart'), ol = $('.ca-l ol'), undo = $('.ca-u'), note = $('.ca-nt textarea'), info = l => BY[flat(base(l.name))] || {}, name = l => (BN[flat(base(l.name))] || base(l.name)) + (size(l.name) ? `, ${size(l.name)}` : '');
const HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.500 3.800 12.400a5.400 5.400 0 0 1 8.200-7 5.400 5.400 0 0 1 8.200 7z"/></svg>', BIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>', PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
note.value = read('bc-html-note', ''); note.oninput = () => { try { localStorage.setItem('bc-html-note', JSON.stringify(note.value)) } catch {} };
let seen = new Set(cart().map(l => l.name)), first = true;

const total = () => cart().reduce((a, l) => a + l.price * l.qty, 0), count = () => cart().reduce((a, l) => a + l.qty, 0);
/* the trolley: every product in the cart is a parcel inside it */
const SPOT = { 1: [[138, 22, 122, -4]], 2: [[92, 34, 108, -7], [204, 28, 108, 7]], 3: [[80, 44, 92, -8], [158, 14, 96, 3], [238, 46, 90, 9]], 4: [[126, 30, 74, -8], [204, 34, 74, 9], [100, 100, 72, 3], [220, 98, 72, -4]], 5: [[116, 32, 72, -9], [182, 22, 74, 3], [246, 38, 66, 11], [112, 102, 70, 4], [204, 102, 70, -5]], 6: [[108, 34, 70, -9], [176, 20, 72, 2], [246, 36, 66, 11], [96, 104, 68, 5], [166, 106, 68, -3], [234, 102, 66, 6]] };
const inn = $('.ca-hero .ca-in'); let had = null;
const load = l => { const v = l.slice(-6), k = JSON.stringify(l.map(x => [x.name, x.qty])); if (k === had) return; const old = had && JSON.parse(had).map(x => x[0]); inn.innerHTML = v.map((x, i) => { const [a, b, w, r] = SPOT[v.length][i]; return `<span class="${!old || !old.includes(x.name) ? 'in' : ''}" style="left:${a / 3.6}%;top:${b / 2.62}%;width:${w / 3.6}%;--r:${r}deg;--i:${old ? 0 : i}"><img src="${esc(x.img)}" alt="">${x.qty > 1 ? `<i>${bn(x.qty)}</i>` : ''}</span>` }).join(''); if (old && !calm()) $('.ca-hero .ca-t').animate([{ transform: 'none' }, { transform: 'translateX(9px) rotate(1.5deg)' }, { transform: 'translateX(-6px) rotate(-1deg)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); had = k };

/* delivery area: chosen here, remembered at the checkout. Same charges as in checkout.js */
const FEE = { in: 70, out: 130 }, ck = () => { try { return JSON.parse(sessionStorage.getItem('bc-ck')) || {} } catch { return {} } }; let zone = ck().zone || read('bc-html-me', {}).zone || '';
$$('[name=zone]').forEach(e => { e.checked = e.value === zone; e.onchange = () => { zone = e.value; try { sessionStorage.setItem('bc-ck', JSON.stringify({ ...ck(), zone })) } catch {} draw() } }); $('.ca-nt').open = !!note.value;

const draw = () => {
  const l = cart(), n = count(), sum = total(), save = l.reduce((a, x) => a + Math.max(0, (info(x).was || 0) - x.price) * x.qty, 0), was = document.activeElement, keep = was && ol.contains(was) ? [was.closest('li').dataset.n, was.dataset.a] : 0;
  root.classList.toggle('none', !l.length); $('.ca-e').hidden = !!l.length;
  $('.ca-hd p').textContent = `${bn(n)}টি পণ্য আছে`; $('.ca-no').textContent = bn(n); load(l);
  ol.innerHTML = l.map((x, i) => { const p = info(x), en = BN[flat(base(x.name))] ? base(x.name) : ''; return `<li data-n="${esc(x.name)}" class="${first || !seen.has(x.name) ? 'new' : ''}" style="--i:${first ? i : 0}"><a class="ca-i" href="product.html#${info(x).id || ''}" tabindex="-1" aria-hidden="true"><img src="${esc(x.img)}" alt=""></a><div class="ca-n"><a href="product.html#${info(x).id || ''}">${esc(name(x))}</a>${en ? `<small>${esc(en)}</small>` : ''}<span>${tk(x.price)}${p.was > x.price ? ` <s>${tk(p.was)}</s>` : ''}</span></div><div class="ca-q" role="group" aria-label="পরিমাণ"><button type="button" data-a="-" aria-label="${x.qty > 1 ? 'একটা কমান' : 'কার্ট থেকে সরান'}">${x.qty > 1 ? '−' : `<i>−</i>${BIN}`}</button><b>${bn(x.qty)}</b><button type="button" data-a="+" aria-label="একটা বাড়ান">+</button></div><em>${tk(x.price * x.qty)}</em><div class="ca-x">${p.id ? `<button type="button" data-a="later">${HEART}<span>পরে নেব</span></button>` : ''}<button type="button" data-a="x" aria-label="${esc(name(x))} সরান">${BIN}<span>সরান</span></button></div></li>` }).join('');
  if (keep) $(`li[data-n="${CSS.escape(keep[0])}"] [data-a="${keep[1]}"]`, ol)?.focus({ preventScroll: true });
  seen = new Set(l.map(x => x.name)); first = false;
  const fee = FEE[zone] || 0;
  $('.ca-p dl').innerHTML = `<div><dt>${bn(n)}টি পণ্যের দাম</dt><dd>${save ? `<s>${tk(sum + save)}</s> ` : ''}${tk(sum)}</dd></div>` + (fee ? `<div><dt>ডেলিভারি চার্জ</dt><dd>${tk(fee)}</dd></div>` : '') + `<div class="t"><dt>${fee ? 'সব মিলিয়ে' : 'মোট'}</dt><dd>${tk(sum + fee)}</dd></div>` + (save ? `<div class="ok">অফারে ${tk(save)} বাঁচল</div>` : '');
  $('.ca-b small').textContent = fee ? 'ডেলিভারিসহ মোট' : `${bn(n)}টি পণ্যের দাম`; $('.ca-b b').textContent = tk(sum + fee);
  $('.ca-2').textContent = wish().length ? `পছন্দের ${bn(wish().length)}টি পণ্য দেখুন` : 'সেরা বাছাই দেখুন'; $('.ca-2').href = wish().length ? 'wishlist.html' : 'trending.html';
};

/* removed products can be brought back for a few seconds */
let ut; const gone = (l, i, t) => { undo.innerHTML = `<span>${esc(name(l))} ${t}</span><button type="button">ফিরিয়ে আনুন</button>`; undo.classList.add('on'); clearTimeout(ut); ut = setTimeout(() => undo.classList.remove('on'), 7000); $('button', undo).onclick = () => { undo.classList.remove('on'); putBack(l, i); if (t.startsWith('পছন্দ')) { const p = info(l); if (wish().includes(p.id)) like(PAGE[p.id]) } } };
const out = (li, l, how) => { const i = cart().indexOf(l), go = () => { if (how === 'later') { const p = info(l); if (!wish().includes(p.id)) like(PAGE[p.id]) } setQty(l.name, 0); gone(l, i, how === 'later' ? 'পছন্দের তালিকায় গেছে' : 'সরানো হয়েছে') }; if (calm()) return go(); li.inert = true; li.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: how === 'later' ? 'translateY(-34px) scale(.9)' : 'translateX(-70px)' }], { duration: 230, easing: 'ease-in', fill: 'forwards' }).onfinish = go };
ol.onclick = e => { const b = e.target.closest('button'); if (!b) return; const li = b.closest('li'), l = cart().find(x => x.name === li.dataset.n), a = b.dataset.a; if (a === '+') setQty(l.name, l.qty + 1); else if (a === '-' && l.qty > 1) setQty(l.name, l.qty - 1); else out(li, { ...l } && l, a === 'later' ? 'later' : 'x') };

/* on a phone a product can be swiped away to the left */
{ let g; ol.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' || e.target.closest('button')) return; const li = e.target.closest('li'); if (li) g = { li, x: e.clientX, id: e.pointerId, d: 0 } });
  ol.addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; g.d = Math.min(0, e.clientX - g.x); if (g.d < -8) { g.li.classList.add('sw'); g.li.style.transform = `translateX(${g.d}px)` } });
  const end = e => { if (!g || e.pointerId !== g.id) return; const { li, d } = g; g = 0; if (e.type === 'pointerup' && d < -110) { const l = cart().find(x => x.name === li.dataset.n), i = cart().indexOf(l); setQty(l.name, 0); gone(l, i, 'সরানো হয়েছে') } else { li.style.transform = ''; setTimeout(() => li.classList.remove('sw'), 50) } };
  ol.addEventListener('pointerup', end); ol.addEventListener('pointercancel', end); ol.addEventListener('click', e => { if (e.target.closest('.sw')) e.preventDefault() }, true) }

/* what usually goes with what is in the cart */
const PAIR = { 'ডায়াপার': ['ওয়াইপস', 'র‍্যাশ ক্রিম ও ক্লিনজার', 'চেঞ্জিং প্যাড'], 'ওয়াইপস': ['ডায়াপার', 'র‍্যাশ ক্রিম ও ক্লিনজার'], 'ফিডিং': ['বোতলের ব্রাশ', 'বোতল ক্লিনজার', 'বিব'], 'ফর্মুলা': ['দুধের কৌটা', 'বোতলের ব্রাশ', 'ফিডিং'], 'গোসল': ['গোসলের খেলনা', 'ওয়াশক্লথ', 'পাউডার'], 'ক্রিম': ['ওয়াশক্লথ', 'গোসল', 'সানস্ক্রিন'], 'স্ট্রলার': ['ডায়াপার ব্যাগ', 'সানস্ক্রিন', 'ক্যারিয়ার'], 'খাট': ['ইউরিন ম্যাট', 'রকার'], 'পোশাক': ['মোজা', 'স্নিকার', 'হ্যাঙ্গার'], 'স্নিকার': ['মোজা', 'নবজাতকের মোজা'], 'খেলনা': ['কাপড়ের বই', 'টিথার', 'গোসলের খেলনা'], 'হাই চেয়ার': ['বিব', 'ফিডিং'] };
const START = ['ডায়াপার', 'ওয়াইপস', 'গোসল', 'খেলনা', 'মোজা', 'বিব', 'ফিডিং', 'থার্মোমিটার'];
const more = () => { const l = cart(), have = new Set(l.map(x => flat(base(x.name)))), ty = l.map(x => info(x).t).filter(Boolean), want = [...new Set([...ty.flatMap(t => PAIR[t] || []), ...START])].filter(t => !ty.includes(t)), r = []; for (const t of want) { const p = I.filter(x => x.t === t && !have.has(flat(x.n))).sort((a, b) => a.price - b.price)[0]; if (p) r.push(p); if (r.length === 6) break }
  $('.ca-m h2').innerHTML = l.length ? 'কিছু <mark>ভুলে যাচ্ছেন</mark> না তো?' : 'এখান থেকে <mark>শুরু করুন</mark>'; $('.ca-m div').innerHTML = r.map(p => `<article data-id="${esc(p.id)}"><a href="product.html#${esc(p.id)}"><span><img src="${p.img}" alt="" loading="lazy"></span><b>${esc(BN[flat(p.n)] || p.n)}</b></a><p><em>${tk(p.price)}</em><button type="button" aria-label="${esc(p.n)}, কার্টে নিন">${PLUS}</button></p></article>`).join('') };
$('.ca-m div').onclick = e => { const b = e.target.closest('button'); if (!b) return; const p = I.find(x => x.id === b.closest('article').dataset.id); add({ name: p.n, img: p.img, price: p.price }, 1, true); more() };

/* on a computer the suggestions sit under the products, beside the trolley; on a phone they come after it */
const wide = matchMedia('(min-width:900px)'), M = $('.ca-m'), home = document.createComment(''); M.before(home); const place = () => wide.matches && cart().length ? $('.ca-l').append(M) : home.after(M); wide.addEventListener('change', place);
document.addEventListener('bc-cart', () => { const e = root.classList.contains('none'); draw(); if (e !== root.classList.contains('none')) { more(); place() } }); document.addEventListener('bc-wish', draw); draw(); more(); place();
}
