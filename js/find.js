/* Search page. Products live in js/find-data.js. Runs after site.js. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { esc, tk, bn, PAGE, CARDS, liked, ask } = window.BC;
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, wait = calm() ? 0 : 300;
const { I, NEED, search, byTypes } = window.BCF;
const FACE = { diap: 'ডায়াপার', feed: 'ফিডিং', play: 'খেলনা', out: 'স্ট্রলার', bath: 'গোসল', sleep: 'খাট' };

/* a mix from every group for the first look */
const mix = (() => { const g = FIND.groups.map((_, i) => I.filter(p => p.g === i)), o = []; for (let k = 0; o.length < I.length; k++) g.forEach(l => l[k] && o.push(l[k])); return o })();
const START = ['ফিডিং', 'খেলনা', 'স্ট্রলার', 'স্নিকার', 'ডায়াপার'].map(t => I.findLast(p => p.t === t));

const box = $('.fi-s input'), x = $('.fi-x'), grid = $('.cp-grid'), chips = $('.cp-ch'), pr = $('.cp-pr'), so = $('.cp-so'), more = $('.fi-m'), none = $('.fi-0'), day = $('.fi-d'), old = $('.fi-old'), bar = $('.cp-bar');
let base = mix, need = '', grp = -1, shown = 12, q = '';
const HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9.500a5.500 5.500 0 0 1 9.600-3.700.560.560 0 0 0 .8 0A5.500 5.500 0 0 1 22 9.500c0 2.300-1.500 4-3 5.500l-5.500 5.300a2 2 0 0 1-3 0L5 15c-1.500-1.500-3-3.200-3-5.500"/></svg>', CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20.500" r="1.400"/><circle cx="18" cy="20.500" r="1.400"/><path d="M2 3h3l2.600 12.500h11L21 7H6"/></svg>';
const card = p => `<article class="spc-card cp-k" data-id="${esc(p.id)}"><div class="spc-art"><a aria-hidden="true" class="spc-photo" href="product.html#${esc(p.id)}" tabindex="-1"><img alt="" loading="lazy" src="${p.img}"></a><button type="button" aria-label="Save ${esc(p.n)} to wishlist" aria-pressed="${liked(p.id)}" class="bc-btn spc-heart">${HEART}</button><span class="cp-ty">${esc(p.t)}</span></div><div class="spc-info"><h3><a href="product.html#${esc(p.id)}">${esc(p.n)}</a></h3><div class="spc-foot"><div class="spc-price"><strong>${tk(p.price)}</strong>${p.was ? `<del>${tk(p.was)}</del>` : ''}</div><button type="button" aria-label="Add ${esc(p.n)} to cart" class="bc-btn spc-add">${CART}<span>কার্টে নিন</span></button></div></div></article>`;

/* the bushes: products duck, then the new ones pop up */
const bush = $$('.fi-b'); let duck;
const peek = l => { clearTimeout(duck); bush.forEach(b => b.classList.remove('up')); duck = setTimeout(() => bush.forEach((b, i) => { const p = l[i]; b.classList.toggle('no', !p); b.tabIndex = p ? 0 : -1; $('b', b).textContent = p ? p.n : ''; $('em', b).textContent = p ? tk(p.price) : ''; if (!p) return; b.href = 'product.html#' + p.id; const m = $('img', b); m.src = p.img; b.style.setProperty('--w', i * 70 + 'ms'); requestAnimationFrame(() => b.classList.add('up')) }), wait) };

const draw = () => {
  const [lo, hi] = (pr.value || '0-9999999').split('-').map(Number), n = FIND.groups.map((_, i) => base.filter(p => p.g === i).length);
  if (grp >= 0 && !n[grp]) grp = -1;
  chips.innerHTML = `<button type="button" data-g="-1" class="${grp < 0 ? 'on' : ''}" aria-pressed="${grp < 0}">সব</button>` + n.map((c, i) => c ? `<button type="button" data-g="${i}" class="${grp === i ? 'on' : ''}" aria-pressed="${grp === i}">${FIND.groups[i]} <small>${bn(c)}</small></button>` : '').join('');
  let l = base.filter(p => (grp < 0 || p.g === grp) && p.price >= lo && p.price <= hi); if (so.value) l = [...l].sort((a, b) => (so.value === 'up' ? 1 : -1) * (a.price - b.price));
  grid.innerHTML = l.slice(0, shown).map(card).join(''); $$('.cp-k', grid).forEach(c => CARDS[c.dataset.id] = [c]);
  more.hidden = l.length <= shown; more.textContent = `আরও ${bn(l.length - shown)}টি দেখুন`;
  $('.fi-n').textContent = need ? NEED[need][0] : q ? base.length ? `"${q}" খুঁজে পেলাম` : '' : 'সব পণ্য ঘেঁটে দেখুন'; $('.cp-n').textContent = base.length ? `${bn(l.length)}টি পণ্য` : '';
  bar.hidden = !base.length; none.hidden = !!l.length; $('.cp-ps').hidden = !l.length;
  if (!l.length) { $('h2', none).textContent = base.length ? 'এই বাছাইয়ে কিছু নেই' : `"${q}" নামে কিছু পেলাম না`; $('p', none).textContent = base.length ? 'দাম বা বিভাগ বদলে দেখুন।' : 'দোকানে থাকতে পারে। আমাদের লিখে পাঠান, দেখে জানাব।'; $('.fi-w').textContent = base.length ? 'সব দেখুন' : 'হোয়াটসঅ্যাপে জিজ্ঞেস করুন' }
};
const url = () => { try { history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname) } catch {} };
const go = v => { q = v.trim(); need = ''; grp = -1; shown = 12; x.hidden = !v; const r = q ? search(q) : mix; base = r; day.hidden = !!q; $$('.fi-q button').forEach(b => b.classList.toggle('on', b.textContent === q)); peek(q ? r : START); draw(); url() };
const set = v => { box.value = v; go(v) };

/* words searched before, kept only in this browser */
const past = () => { try { return JSON.parse(localStorage.getItem('bc-html-find') || '[]') } catch { return [] } };
const keep = l => { try { localStorage.setItem('bc-html-find', JSON.stringify(l)) } catch {} hist() };
const hist = () => { const l = past(); old.hidden = !l.length; old.innerHTML = '<span>আগে খুঁজেছেন</span>' + l.map(w => `<button type="button">${esc(w)}</button>`).join('') + '<button type="button" class="fi-c">মুছুন</button>' };
const note = () => { if (q.length > 1 && base.length) keep([q, ...past().filter(w => w !== q)].slice(0, 4)) };
const show = () => $('#cp-all').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });

let typing; box.oninput = () => { x.hidden = !box.value; clearTimeout(typing); typing = setTimeout(() => go(box.value), 160) };
$('.fi-s').onsubmit = e => { e.preventDefault(); e.stopPropagation(); clearTimeout(typing); go(box.value); if (q) { note(); box.blur(); show() } else box.focus() };
box.onchange = note; x.onclick = () => { set(''); box.focus() };
$('.fi-q').onclick = e => { const b = e.target.closest('button'); if (b) set(b.classList.contains('on') ? '' : b.textContent) };
old.onclick = e => { const b = e.target.closest('button'); if (b) b.matches('.fi-c') ? keep([]) : set(b.textContent) };
chips.onclick = e => { const b = e.target.closest('button'); if (b) { grp = +b.dataset.g; shown = 12; draw(); $(`[data-g="${grp}"]`, chips)?.focus({ preventScroll: true }) } };
pr.onchange = so.onchange = () => { shown = 12; draw() };
more.onclick = () => { const at = shown; shown += 16; draw(); $$('.cp-k h3 a', grid)[at]?.focus({ preventScroll: true }) };
$('.fi-w').onclick = () => { if (base.length) { grp = -1; pr.value = ''; draw() } else ask(`আসসালামু আলাইকুম, "${q}" কি আপনাদের দোকানে আছে?`) };
const pick = k => { base = byTypes(NEED[k][1]); need = k; q = ''; grp = -1; shown = 12; pr.value = ''; $$('[data-need]').forEach(o => o.setAttribute('aria-pressed', o.dataset.need === k)); peek(base); draw() };
$$('[data-need]').forEach(b => { const k = b.dataset.need; $('img', b).src = I.findLast(p => p.t === FACE[k]).img; b.onclick = () => { pick(k); show() } });

let first = new URLSearchParams(location.search).get('q'); if (!first) try { first = sessionStorage.getItem('bc-q') } catch {} try { sessionStorage.removeItem('bc-q') } catch {}
hist(); window.BC.find = v => { set(v); note(); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }) }; const nd = new URLSearchParams(location.search).get('need'); set(first || ''); if (first) note(); else if (NEED[nd]) pick(nd); window.BC.need = k => { set(''); pick(k); show() };
}
