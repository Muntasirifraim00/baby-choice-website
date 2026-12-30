/* Quick view: opens from the eye on every product card. Computer: a floating stage. Phone: a sheet you can swipe and pull down. Runs after site.js. */
{
const B = window.BC, { add, cart, esc, tk, bn, num, ask, like, PAGE, CARDS } = B, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const phone = matchMedia('(max-width:899px)'), calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.dataset.motion === 'paused', root = document.documentElement;
const svg = (d, w = 2.4) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const EYE = svg('<path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 2.3), X = svg('<path d="M6 6l12 12M18 6 6 18"/>', 3), OK = svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>', 3.4), GO = svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.6), L = svg('<path d="m15 5-7 7 7 7"/>', 3), R = svg('<path d="m9 5 7 7-7 7"/>', 3), PLUS = svg('<path d="M12 5v14M5 12h14"/>', 3), BAG = svg('<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.050 2.050h2l2.660 12.420a2 2 0 0 0 2 1.580h9.780a2 2 0 0 0 1.950-1.570l1.650-7.430H5.120"/>', 2.3), VAN = svg('<path d="M14 17V6H2v11h2M14 9h4l4 4v4h-2M9 17h6"/><circle cx="6.500" cy="17.500" r="2.300"/><circle cx="17.500" cy="17.500" r="2.300"/>', 2.1), HEART = svg('<path d="M12 20.500S3 15.300 3 9a4.800 4.800 0 0 1 9-2.400A4.800 4.800 0 0 1 21 9c0 6.300-9 11.500-9 11.500z"/>', 2.3), CHAT = svg('<path d="M3 21l1.700-5A8.500 8.500 0 1 1 8 19.300z"/>', 2.3), LOOKIN = svg('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.800-4.800M10.500 8v5M8 10.500h5"/>', 2.4);

/* ---- the products come from js/item-core.js, fetched when somebody is near a card ---- */
const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s) });
let K, ready; const boot = () => ready ||= (async () => { await Promise.all([window.FIND || load('js/find-data.js'), window.QSETS || load('js/quick-sets.js'), window.INAMES || load('js/item-names.js')]); if (!window.BCF) await load('js/find-core.js'); if (!window.ITEM) await load('js/item-core.js'); K = window.ITEM })().catch(() => { ready = null });
const make = id => K.make(id);

/* which product a card shows */
const idOf = c => { const d = c.dataset; if (d.product || d.id) return d.product || d.id; if (d.n && K.idOf(d.n)) return K.idOf(d.n);
  const k = Object.keys(CARDS).find(i => PAGE[i] && [...CARDS[i]].some(x => x === c || c.contains(x) || x.contains(c))); if (k) return k;
  for (const e of $$('h3,h4,b,.pk-en', c)) { const i = K.idOf(e.textContent); if (i) return i } };

/* ---- the eye on the cards: [card, where the button goes] ---- */
const SPOT = [['.sv-c', '.sv-img'], ['.spc-card', '.spc-art'], ['.pk-c', 0], ['.fd-c', 0], ['.fd-big', 0], ['.m-p', 0], ['.tr-s', 0], ['.tr-m li', 0], ['.tr-w li', 0], ['.ca-m article', 0], ['.wl-l>li', '.wl-c'], ['.it-c', '.it-ci']];
const SEL = SPOT.map(s => s[0]).join();
const wire = () => SPOT.forEach(([c, at]) => $$(c).forEach(e => { const to = at ? $(at, e) : e; if (!to || e.querySelector('.qk-see')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'qk-see'; const n = ($('h3,h4', e) || $('a b', e) || $('b', e))?.textContent.trim() || ''; b.setAttribute('aria-label', `${n}, কুইক ভিউ`); b.innerHTML = `${EYE}<span>কুইক ভিউ</span>`; to.append(b); e.classList.add('qk-on') }));
let wt; new MutationObserver(l => { if (l.some(m => m.addedNodes.length && !m.target.closest?.('.qk,#chrome'))) { cancelAnimationFrame(wt); wt = requestAnimationFrame(wire) } }).observe(document.body, { childList: true, subtree: true });
document.addEventListener('click', e => { const b = e.target.closest('.qk-see'); if (!b) return; e.preventDefault(); e.stopPropagation(); start(b) }, true);
document.addEventListener('pointerover', e => { if (e.target.closest?.('.qk-on')) boot() }, { passive: true });
/* the neighbours are the cards the person sees around this one */
const start = async b => { const c = b.closest(SEL); await Promise.race([boot(), new Promise(r => setTimeout(r, 2500))]); const id = K && idOf(c); if (!id) return location.assign($('a[href^="product"]', c)?.href || 'product.html');
  let box = c.parentElement, l; for (; box && box !== document.body; box = box.parentElement) { l = $$(SEL, box).filter(x => x.offsetWidth); if (l.length > 2) break }
  const ids = [...new Set((l || [c]).map(idOf).filter(Boolean))]; open(id, ids, b, $('img', c)) };

/* ---- the view itself ---- */
const FEE = { in: 70, out: 130 }, ck = () => { try { return JSON.parse(sessionStorage.getItem('bc-ck')) || {} } catch { return {} } }, me = () => { try { return JSON.parse(localStorage.getItem('bc-html-me')) || {} } catch { return {} } };
let v = null; // { el, l: ids, k: index, q, pick, zone, from, img }
const cur = () => make(v.l[v.k]), sum = () => cur().price * v.q + [...v.pick].reduce((a, i) => a + make(i).price, 0), have = p => cart().reduce((a, l) => a + (K.base(l.name) === p.en ? l.qty : 0), 0);
const LINKS = `<div class="qk-lk"><a href="product.html" class="qk-pg">পণ্যের সব তথ্য ${GO}</a><button type="button" data-wa>${CHAT}WhatsApp-এ জিজ্ঞেস করুন</button></div>`;
const pic = p => `<img src="${esc(p.img)}" alt="" draggable="false">`;

const open = (id, l, from, img) => {
  if (v) return; const el = document.createElement('div'); el.className = 'qk'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'qk-t');
  if (!l.includes(id)) l = [id]; v = { el, l, k: l.indexOf(id), q: 1, size: '', pick: new Set(), zone: ck().zone || me().zone || '', from, img, cards: {} };
  el.innerHTML = `<div class="qk-bg" data-x></div><button type="button" class="qk-pk p" data-go="-1" tabindex="-1"></button><button type="button" class="qk-pk n" data-go="1" tabindex="-1"></button>
<div class="qk-box" tabindex="-1"><i class="qk-gr" aria-hidden="true"></i><button type="button" class="qk-x" data-x aria-label="বন্ধ করুন">${X}</button><button type="button" class="qk-fv" aria-label="পছন্দের তালিকায় রাখুন">${HEART}</button>
<div class="qk-mn" aria-hidden="true"></div>
<div class="qk-sc"><section class="qk-st"><i class="qk-ha" aria-hidden="true"></i><div class="qk-ps"></div><i class="qk-ln" aria-hidden="true"></i><button type="button" class="qk-ar p" data-go="-1" aria-label="আগের পণ্য">${L}</button><button type="button" class="qk-ar n" data-go="1" aria-label="পরের পণ্য">${R}</button>
<div class="qk-un"><p class="qk-ct"></p><p class="qk-nt">${LOOKIN}<span class="d">নমুনা ছবি, মাউস নিলে বড় হবে</span><span class="m">নমুনা ছবি, চাপ দিলে বড় হবে</span></p></div>
${LINKS}</section><section class="qk-in"></section></div>
<footer class="qk-ac"><div class="qk-q" role="group" aria-label="পরিমাণ"><button type="button" data-n="-1" aria-label="একটি কমান">−</button><b aria-live="polite"></b><button type="button" data-n="1" aria-label="একটি বাড়ান">+</button></div><button type="button" class="qk-ad">${BAG}<span></span><em></em></button><button type="button" class="qk-by">এখনই কিনুন</button><div class="qk-ok" role="status" hidden></div></footer></div><p class="qk-sr" role="status"></p>`;
  document.body.append(el); const bar = innerWidth - root.clientWidth; root.classList.add('qk-op'); if (bar > 0) document.body.style.paddingRight = bar + 'px';
  $$('body>*').forEach(e => { if (e !== el && !e.inert && !/SCRIPT|STYLE|LINK/.test(e.tagName)) { e.inert = true; e.dataset.qkIn = '' } });
  draw(0); place(0, false); $('.qk-box', el).focus({ preventScroll: true }); enter(); gestures();
  if (phone.matches) history.pushState({ qk: 1 }, '');
};
/* the way in and out: the picture travels between its card and the view */
const fly = (a, b, src, ms, done, r0 = 18, r1 = 34) => { const g = new Image(); g.src = src; g.className = 'qk-fly'; g.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`; document.body.append(g); const s = a.width / b.width, t = `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${s})`;
  const an = g.animate([{ transform: t, borderRadius: r0 / s + 'px' }, { transform: 'none', borderRadius: r1 + 'px' }], { duration: ms, easing: 'cubic-bezier(.3,1.15,.4,1)', fill: 'both' }); an.onfinish = () => { done(); requestAnimationFrame(() => g.remove()) } };
const seen = r => r && r.width && r.bottom > 40 && r.top < innerHeight - 40 && r.right > 0 && r.left < innerWidth;
const enter = () => { const box = $('.qk-box', v.el), c = v.cards[v.k], a = v.img?.getBoundingClientRect(); if (calm()) return; const ph = phone.matches;
  v.el.classList.add('go'); const b = c.getBoundingClientRect(); // measured before anything moves
  $('.qk-bg', v.el).animate([{ opacity: 0 }, { opacity: 1 }], 260); $$('.qk-pk', v.el).forEach(e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 260, fill: 'backwards' })); box.animate(ph ? [{ transform: 'translateY(100%)' }, { transform: 'none' }] : [{ opacity: 0, transform: 'translateY(34px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: ph ? 420 : 380, easing: 'cubic-bezier(.2,.9,.3,1)' });
  if (seen(a) && !ph) { c.style.visibility = 'hidden'; const m = Math.min(a.width, a.height); fly({ left: a.left + (a.width - m) / 2, top: a.top + (a.height - m) / 2, width: m, height: m }, b, cur().img, 480, () => c.style.visibility = '') } };
const shut = (how) => { if (!v) return; const o = v; v = null; clearTimeout(o.okT); removeEventListener('keydown', keys, true); const end = () => { o.el.remove(); root.classList.remove('qk-op'); document.body.style.paddingRight = ''; $$('[data-qk-in]').forEach(e => { e.inert = false; delete e.dataset.qkIn }); if (how !== 'leave') (o.from?.isConnected ? o.from : null)?.focus({ preventScroll: true }) };
  if (how !== 'pop' && how !== 'leave' && history.state?.qk) history.back(); if (calm() || how === 'leave') return end();
  const box = $('.qk-box', o.el), ph = phone.matches, c = o.cards[o.k]; $('.qk-bg', o.el).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'both' }); $$('.qk-pk', o.el).forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'both' }));
  const y = ph ? new DOMMatrix(getComputedStyle(box).transform).f : 0; box.animate(ph ? [{ transform: `translateY(${y}px)` }, { transform: 'translateY(100%)' }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(26px) scale(.96)' }], { duration: ph ? 260 : 230, easing: 'cubic-bezier(.4,0,.9,.5)', fill: 'both' }).onfinish = end };
addEventListener('popstate', () => { if (v && !history.state?.qk) shut('pop') });
/* leaving for another page: on phones the view's own step in the history is replaced, so "back" returns to the list */
const leave = u => { const r = history.state?.qk; shut('leave'); r ? location.replace(u) : location.assign(u) };

/* ---- pictures: the one in the middle and its neighbours ---- */
const place = (dx = 0, anim = true) => { const box = $('.qk-ps', v.el), n = v.l.length; for (const i in v.cards) if (Math.abs(i - v.k) > 2) { v.cards[i].remove(); delete v.cards[i] }
  for (let i = v.k - 2; i <= v.k + 2; i++) { if (i < 0 || i >= n) continue; let c = v.cards[i]; const p = make(v.l[i]); if (!c) { c = document.createElement('div'); c.className = 'qk-pc'; c.innerHTML = pic(p); c.dataset.i = i; c.style.setProperty('--k', i - v.k + (i > v.k ? .6 : -.6)); box.append(c); v.cards[i] = c }
    const im = $('img', c); if (im.getAttribute('src') !== p.img) im.src = p.img; const k = i - v.k + dx; if (anim) void c.offsetWidth; c.style.transition = anim ? '' : 'none'; c.style.setProperty('--k', k); c.style.setProperty('--m', Math.min(1, Math.abs(k))); c.classList.toggle('on', i === v.k); c.classList.remove('zo') } };
const go = d => { $('.qk-ln', v.el).classList.remove('on'); const t = v.k + d; if (t < 0 || t >= v.l.length) return place(0); v.k = t; v.q = 1; v.size = ''; v.pick.clear(); place(0, !calm()); draw(d) };
const swap = id => { v.l[v.k] = id; v.size = ''; const c = v.cards[v.k]; draw(0, true); place(0); if (!calm()) c.animate([{ transform: 'rotateY(70deg) scale(.94)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1)' }) };

/* ---- words and buttons ---- */
const draw = (d = 0, same) => { const p = cur(), el = v.el, g = p.g >= 0 ? p.g : 0, [a, b, c] = K.TONE[g], off = p.was ? Math.round(100 - p.price / p.was * 100) : 0; el.style.cssText = `--a:${a};--b:${b};--c:${c}`;
  const s = K.set(p), w = K.pairs(p), e = K.each(p), z = p.sz.length > 1, inn = $('.qk-in', el), top = inn.scrollTop;
  inn.innerHTML = `<p class="qk-ey">${[p.br, p.t].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</p><h2 id="qk-t">${esc(p.nm)}</h2>${p.nm !== p.en ? `<p class="qk-en">${esc(p.en)}</p>` : ''}
<div class="qk-pr"><b>${tk(p.price)}</b>${p.was ? `<s>${tk(p.was)}</s><i>${tk(p.was - p.price)} বাঁচবে</i>` : ''}${e ? `<span>${e}</span>` : ''}</div>
${s ? `<div class="qk-vr"><h3>${s[0]}</h3><div role="group" aria-label="${s[0]}">${s[1].map(([i, t]) => { const x = make(i); return x ? `<button type="button" data-v="${esc(i)}" class="${i === p.id ? 'on' : ''}" aria-pressed="${i === p.id}">${pic(x)}<span>${K.lab(t, tk(x.price))}</span></button>` : '' }).join('')}</div></div>` : ''}
${z ? `<div class="qk-vr qk-sz"><h3>কোন সাইজ?</h3><div role="group" aria-label="কোন সাইজ">${p.sz.map(t => `<button type="button" data-sz="${t}" class="${v.size === t ? 'on' : ''}" aria-pressed="${v.size === t}">${t}</button>`).join('')}</div></div>` : ''}
<dl class="qk-ft">${K.facts(p).map(([x, y]) => `<div><dt>${y}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
${w.length ? `<div class="qk-wt"><h3>সাথে এগুলোও লাগে</h3><div>${w.map(x => `<article class="${v.pick.has(x.id) ? 'on' : ''}"><button type="button" class="o" data-see="${esc(x.id)}" aria-label="${esc(x.nm)}, খুলে দেখুন">${pic(x)}<b>${esc(x.t)}</b><em>${tk(x.price)}</em></button><button type="button" class="t" data-pick="${esc(x.id)}" aria-pressed="${v.pick.has(x.id)}" aria-label="${esc(x.t)}, একসাথে নিন">${v.pick.has(x.id) ? OK : PLUS}</button></article>`).join('')}</div></div>` : ''}
<div class="qk-dl">${VAN}<div><h3>কোথায় পাঠাব?</h3><div class="z" role="group" aria-label="ডেলিভারির জায়গা">${[['in', 'চট্টগ্রাম শহরে'], ['out', 'অন্য জেলায়']].map(([k, t]) => `<button type="button" data-z="${k}">${t} <b>${tk(FEE[k])}</b></button>`).join('')}</div></div><p></p></div>${LINKS}`;
  inn.scrollTop = same ? top : 0; const vr = $('.qk-vr>div', inn), vo = vr && $('.on', vr); if (vo) vr.scrollLeft = vo.offsetLeft - vr.offsetLeft - (vr.clientWidth - vo.offsetWidth) / 2; if (!same) $('.qk-sc', el).scrollTop = 0;
  $('.qk-st', el).dataset.off = ''; let of = $('.qk-of', el); of?.remove(); if (off > 0) $('.qk-st', el).insertAdjacentHTML('beforeend', `<span class="qk-of"><b>${bn(off)}%</b>ছাড়</span>`);
  $('.qk-ct', el).textContent = v.l.length > 1 ? `${bn(v.k + 1)} / ${bn(v.l.length)}` : ''; $('.qk-mn', el).innerHTML = `${pic(p)}<b>${esc(p.nm)}</b><em>${tk(p.price)}</em>`;
  $$('[data-go]', el).forEach(b => { const x = v.l[v.k + +b.dataset.go]; b.disabled = !x; if (b.matches('.qk-pk')) { b.hidden = !x; if (x) { const y = make(x); b.innerHTML = `${pic(y)}<em>${tk(y.price)}</em>${b.dataset.go > 0 ? R : L}`; b.setAttribute('aria-label', y.nm) } } });
  $('.qk-ok', el).hidden = true; $$('.qk-pg', el).forEach(a => a.href = K.url(p.id)); fav(); bill(); if (d) $('.qk-sr', el).textContent = `${p.nm}, ${tk(p.price)}`;
  if (!calm() && !same) $$('.qk-in>*', el).forEach((x, i) => x.animate([{ opacity: 0, transform: d ? `translateX(${d * 40}px)` : 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: (d ? 30 : 110) + i * 38, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' })) };
const fav = () => { const on = B.liked(cur().id), b = $('.qk-fv', v.el); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) };
const bill = pop => { const el = v.el, n = 1 + v.pick.size, h = have(cur()); $('.qk-q b', el).textContent = bn(v.q); $('.qk-q [data-n="-1"]', el).disabled = v.q < 2; $('.qk-ad span', el).textContent = v.pick.size ? `${bn(n)}টি কার্টে নিন` : h ? 'আরও নিন' : 'কার্টে নিন'; $('.qk-ad em', el).textContent = tk(sum()); $('.qk-ad', el).setAttribute('aria-label', `${$('.qk-ad span', el).textContent}, ${tk(sum())}`);
  $$('[data-z]', el).forEach(b => { b.classList.toggle('on', b.dataset.z === v.zone); b.setAttribute('aria-pressed', b.dataset.z === v.zone) });
  $('.qk-dl p', el).innerHTML = v.zone ? `ডেলিভারিসহ মোট <b>${tk(sum() + FEE[v.zone])}</b> <span>পৌঁছাবে ২–৩ দিনে, পণ্যের দাম দেবেন হাতে পেয়ে</span>` : 'এলাকা বাছলে ডেলিভারিসহ মোট খরচ দেখাবে';
  if (pop && !calm()) $('.qk-ad em', el).animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'none' }], 280) };

/* ---- into the cart ---- */
/* a product with sizes needs one chosen first */
const ask1 = () => { if (cur().sz.length < 2 || v.size) return false; const b = $('.qk-sz', v.el); b.classList.add('no'); $('h3', b).textContent = 'আগে সাইজ বেছে নিন'; b.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); if (!calm()) b.animate([{ transform: 'none' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(9px)' }, { transform: 'none' }], { duration: 260, iterations: 2 }); $('button', b).focus({ preventScroll: true }); return true };
const put = quiet => { const p = cur(), l = [[p, v.q], ...[...v.pick].map(i => [make(i), 1])]; l.forEach(([x, q]) => add({ name: K.line(x, x.id === p.id ? v.size : ''), img: x.img, price: x.price }, q, true)); return l };
const added = () => { if (ask1()) return; const el = v.el, l = put(), ok = $('.qk-ok', el), c = cart(), n = c.reduce((a, x) => a + x.qty, 0), all = c.reduce((a, x) => a + x.price * x.qty, 0);
  const show = () => { if (!v || v.el !== el) return; ok.innerHTML = `<i>${OK}</i><p><b>কার্টে যোগ হয়েছে</b><span>কার্টে ${bn(n)}টি পণ্য, মোট ${tk(all)}</span></p><button type="button" data-x>আরও দেখি</button><button type="button" class="c" data-cart>কার্ট দেখুন ${GO}</button>`; ok.hidden = false; if (!calm()) ok.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,1.2,.4,1)' }); clearTimeout(v.okT); v.okT = setTimeout(() => { ok.hidden = true }, 6500) };
  v.q = 1; v.pick.clear(); $$('.qk-wt article', el).forEach(a => { a.classList.remove('on'); const b = $('.t', a); b.innerHTML = PLUS; b.setAttribute('aria-pressed', false) }); bill();
  if (calm()) return show(); const a = v.cards[v.k].getBoundingClientRect(), b = $('.qk-ad svg', el).getBoundingClientRect();
  l.slice(0, 4).forEach(([x], i) => { const g = new Image(); g.src = x.img; g.className = 'qk-fly'; const s = 120; g.style.cssText = `left:${a.left + a.width / 2 - s / 2}px;top:${Math.max(10, a.top) + a.height / 2 - s / 2}px;width:${s}px;height:${s}px`; document.body.append(g); const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - Math.max(10, a.top) - a.height / 2;
    g.animate([{ transform: 'scale(1.500)', opacity: .2, borderRadius: '26px' }, { transform: `translate(${dx * .4}px,${dy * .2 - 70}px) scale(.9) rotate(-10deg)`, opacity: 1, offset: .45, borderRadius: '40px' }, { transform: `translate(${dx}px,${dy}px) scale(.16) rotate(14deg)`, opacity: .9, borderRadius: '60px' }], { duration: 620, delay: i * 90, easing: 'cubic-bezier(.5,.05,.5,1)', fill: 'both' }).onfinish = () => { g.remove(); if (!i) show() } }) };

/* ---- clicks and keys ---- */
document.addEventListener('click', e => { if (!v || !v.el.contains(e.target)) return; const b = e.target.closest('button,a,[data-x]'); e.stopPropagation(); if (!b) { const c = e.target.closest('.qk-pc'); if (c && !c.classList.contains('on')) go(Math.sign(c.dataset.i - v.k)); return }
  const d = b.dataset; if ('x' in d) return shut(); if (b.matches('a')) { e.preventDefault(); return leave(b.getAttribute('href')) } if (d.go) return go(+d.go); if (d.v) { if (d.v !== v.l[v.k]) { swap(d.v); $(`[data-v="${CSS.escape(d.v)}"]`, v.el)?.focus({ preventScroll: true }) } return }
  if (d.n) { v.q = Math.min(99, Math.max(1, v.q + +d.n)); return bill(1) } if (d.z) { v.zone = d.z; try { sessionStorage.setItem('bc-ck', JSON.stringify({ ...ck(), zone: d.z })) } catch {} return bill() }
  if (d.sz) { v.size = d.sz; const w = $('.qk-sz', v.el); w.classList.remove('no'); $('h3', w).textContent = 'কোন সাইজ?'; $$('button', w).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b) }); return }
  if (d.pick) { const on = !v.pick.has(d.pick); on ? v.pick.add(d.pick) : v.pick.delete(d.pick); b.closest('article').classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.innerHTML = on ? OK : PLUS; return bill(1) }
  if (d.see) { v.l.splice(v.k + 1, 0, d.see); for (const i of Object.keys(v.cards).map(Number).sort((a, b) => b - a)) if (i > v.k) { v.cards[i].remove(); delete v.cards[i] } return go(1) }
  if (b.matches('.qk-fv')) { const p = cur(); like(PAGE[p.id] || { id: p.id }); fav(); if (!calm()) b.animate([{ transform: 'scale(.75)' }, { transform: 'scale(1.250)' }, { transform: 'none' }], 340); return }
  if (b.matches('.qk-ad')) return added(); if (b.matches('.qk-by')) { if (ask1()) return; put(); return leave('checkout.html') } if ('cart' in d) return leave('cart.html');
  if ('wa' in d) { const p = cur(); return ask(`আসসালামু আলাইকুম, এই পণ্যটা নিয়ে জানতে চাই:\n${p.en}\nদাম ${tk(p.price)}`) } }, true);
const keys = e => { if (!v) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return shut() } if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.altKey && !e.metaKey) { e.preventDefault(); return go(e.key === 'ArrowRight' ? 1 : -1) }
  if (e.key === 'Tab') { const f = $$('button,a', v.el).filter(x => !x.disabled && x.tabIndex >= 0 && x.offsetWidth), c = document.activeElement, box = $('.qk-box', v.el); if (e.shiftKey && (c === f[0] || c === box)) { e.preventDefault(); f.at(-1).focus() } else if (!e.shiftKey && c === f.at(-1)) { e.preventDefault(); f[0].focus() } } };

/* ---- looking closely, swiping, pulling down ---- */
const gestures = () => { addEventListener('keydown', keys, true); const el = v.el, st = $('.qk-ps', el), ln = $('.qk-ln', el), box = $('.qk-box', el), sc = $('.qk-sc', el);
  if (matchMedia('(hover:hover)').matches) { st.addEventListener('mousemove', e => { const c = v?.cards[v.k]; if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, on = x > 0 && x < 1 && y > 0 && y < 1 && !phone.matches; ln.classList.toggle('on', on); if (!on) return; const z = r.width * 2.1, s = $('.qk-st', el).getBoundingClientRect(), w = ln.offsetWidth; ln.style.cssText = `transform:translate(${e.clientX - s.left - w / 2}px,${e.clientY - s.top - w / 2}px);background-image:url("${cur().img}");background-size:${z}px ${z}px;background-position:${-(x * z - w / 2)}px ${-(y * z - w / 2)}px` }); st.addEventListener('mouseleave', () => ln.classList.remove('on')) }
  let t = null; const zoom = (c, x, y) => { const r = c.getBoundingClientRect(), i = $('img', c); i.style.transformOrigin = `${Math.max(0, Math.min(100, (x - r.left) / r.width * 100))}% ${Math.max(0, Math.min(100, (y - r.top) / r.height * 100))}%` };
  const onStage = e => e.target.closest('.qk-ps,.qk-gr,.qk-ha,.qk-st');
  box.addEventListener('touchstart', e => { if (e.touches.length > 1 || e.target.closest('button,a')) return t = null; const a = e.touches[0]; t = { x: a.clientX, y: a.clientY, s: !!onStage(e), h: !!e.target.closest('.qk-gr'), pc: e.target.closest('.qk-pc'), ax: '', at: Date.now(), top: sc.scrollTop <= 0, row: !!e.target.closest('.qk-vr>div,.qk-wt>div') } }, { passive: true });
  box.addEventListener('touchmove', e => { if (!t || !v || !phone.matches) return; const a = e.touches[0], dx = a.clientX - t.x, dy = a.clientY - t.y; t.dx = dx; t.dy = dy; const c = v.cards[v.k]; if (t.pc?.classList.contains('zo')) { e.preventDefault(); t.ax = 'z'; return zoom(c, a.clientX, a.clientY) }
    if (!t.ax) { if (Math.hypot(dx, dy) < 7) return; t.ax = Math.abs(dx) > Math.abs(dy) ? (t.s ? 'x' : 'n') : dy > 0 && t.top && !e.target.closest('.qk-ac') ? 'y' : 'n' }
    if (t.ax === 'x') { e.preventDefault(); const w = c.offsetWidth, edge = dx > 0 && !v.k || dx < 0 && v.k === v.l.length - 1; place(dx / w * (edge ? .28 : 1), false) } else if (t.ax === 'y') { e.preventDefault(); const y = Math.max(0, dy); box.style.transform = `translateY(${y}px)`; $('.qk-bg', el).style.opacity = 1 - y / innerHeight } }, { passive: false });
  const up = () => { if (!t || !v) return; const g = t, ms = Date.now() - g.at; t = null; const c = v.cards[v.k];
    if (g.ax === 'x') { const far = Math.abs(g.dx) > c.offsetWidth * .28 || Math.abs(g.dx) > 30 && ms < 260; return far ? go(g.dx < 0 ? 1 : -1) : place(0) }
    if (g.ax === 'y') { if (g.dy > 130 || g.dy > 45 && ms < 240) return shut(); $('.qk-bg', el).style.opacity = ''; const y = Math.max(0, g.dy); box.style.transform = ''; if (!calm()) box.animate([{ transform: `translateY(${y}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,1.2,.4,1)' }); return }
    if (!g.ax && g.pc && ms < 400 && phone.matches) { if (+g.pc.dataset.i !== v.k) return; if (!g.pc.classList.contains('zo')) zoom(c, g.x, g.y); g.pc.classList.toggle('zo') } };
  box.addEventListener('touchend', up); box.addEventListener('touchcancel', up);
  sc.addEventListener('scroll', () => { if (v) el.classList.toggle('dn', phone.matches && sc.scrollTop > $('.qk-st', el).offsetHeight - 118) }, { passive: true }) };

document.addEventListener('bc-wish', () => v && fav()); document.addEventListener('bc-cart', () => v && bill());
B.quick = (id, from) => { boot().then(() => open(id, [id], from)) };
wire(); (window.requestIdleCallback || (f => setTimeout(f, 1200)))(() => boot(), { timeout: 3000 });
}
