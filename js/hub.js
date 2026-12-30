/* All categories, offers, new arrivals and best picks. Runs after site.js (and cats.js where a product list is shown). */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { add, esc, tk, num, bn } = window.BC;
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, page = $('.cp').dataset.cp;

/* ---- all categories: search across categories and sub-categories ---- */
if (page === 'hub') {
  const f = $('.hb-s input'), r = $('.hb-r'), tiles = $$('.hb-t'), links = $$('.hb-g').flatMap(g => $$('a', g).slice(1).map(a => [a, $('h3', g).textContent])), wall = $('.hb-b'), dir = $('.hb-d');
  const go = () => { const q = f.value.trim().toLowerCase(), on = !!q; r.hidden = !on; wall.hidden = dir.hidden = on; $$('.hb-q button').forEach(b => b.classList.toggle('on', b.textContent === f.value.trim())); if (!on) return;
    const a = tiles.filter(t => $('b', t).textContent.toLowerCase().includes(q)), b = links.filter(([l]) => l.textContent.toLowerCase().includes(q)), n = a.length + b.length;
    $('h2', r).textContent = n ? `"${f.value.trim()}" মিলেছে ${bn(n)}টি জায়গায়` : `"${f.value.trim()}" নামে কিছু পেলাম না, অন্যভাবে লিখে দেখুন`;
    $('div', r).innerHTML = a.map(t => `<a href="${t.getAttribute('href')}"><b>${esc($('b', t).textContent)}</b><small>পুরো বিভাগ</small></a>`).join('') + b.map(([l, c]) => `<a href="${l.href}" target="_blank" rel="noopener"><b>${esc(l.textContent)}</b><small>${esc(c)}</small></a>`).join('') };
  f.oninput = go; $$('.hb-q button').forEach(b => b.onclick = () => { f.value = f.value === b.textContent ? '' : b.textContent; go() });
}

/* ---- offers: what the cart has saved so far ---- */
if (page === 'offer') {
  const was = Object.fromEntries($$('.cp-k').map(c => [$('.spc-add', c).getAttribute('aria-label').replace(/^Add (.*) to cart$/, '$1'), c.dataset.was - c.dataset.price])), jar = $('.of-j'), say = $('p', jar); let last = 0;
  const sum = () => { let c = []; try { c = JSON.parse(localStorage.getItem('bc-html-cart') || '[]') } catch {} return c.reduce((a, l) => a + (was[l.name.split(' | ')[0]] || 0) * l.qty, 0) };
  const draw = () => { const s = sum(); say.innerHTML = s ? `কার্টের অফারে বাঁচছে <b>${tk(s)}</b>` : 'অফারের কিছু কার্টে নিলে এখানে কয়েন জমবে'; if (s > last) { jar.classList.remove('up'); void jar.offsetWidth; jar.classList.add('up') } last = s; $('.of-pig').style.setProperty('--g', 1 + Math.min(.16, s / 9000)) };
  document.addEventListener('click', e => { const b = e.target.closest('.spc-add'); if (!b) return; setTimeout(draw, 0); if (calm()) return;
    const a = b.getBoundingClientRect(), t = $('svg', jar).getBoundingClientRect(); for (let i = 0; i < 4; i++) { const c = document.createElement('i'); c.className = 'of-fly'; c.textContent = '৳'; c.style.cssText = `left:${a.left + a.width / 2 - 17}px;top:${a.top}px`; document.body.append(c);
      c.animate([{ transform: 'none' }, { transform: `translate(${(t.left - a.left - a.width / 2) * .5 + i * 26 - 40}px,${(t.top - a.top) * .5 - 90}px) rotate(200deg)`, offset: .5 }, { transform: `translate(${t.left + 6 - a.left - a.width / 2 + 17}px,${t.top + 6 - a.top}px) rotate(420deg) scale(.7)` }], { duration: 650, delay: i * 80, easing: 'cubic-bezier(.4,.1,.5,1)', fill: 'both' }).onfinish = () => c.remove() } }); draw();
}

/* ---- new arrivals: open the boxes ---- */
if (page === 'new') {
  const o = $('.nw-o'), box = $$('.nw-b'), all = $$('.cp-k'); let now = 0;
  box.forEach((b, i) => { $('img', b).src = $('.spc-photo img', all[i]).getAttribute('src'); b.onclick = () => open(i) });
  const open = i => { now = i; const c = all[i]; box[i].classList.add('open'); box.forEach((b, j) => b.classList.toggle('now', j === i)); box[i].setAttribute('aria-expanded', true); o.hidden = false; $('img', o).src = $('.spc-photo img', c).getAttribute('src'); $('small', o).textContent = c.dataset.type; $('h2', o).textContent = $('h3', c).textContent.trim(); $('b', o).textContent = tk(c.dataset.price); o.classList.remove('in'); void o.offsetWidth; o.classList.add('in'); $('.nw-n', o).hidden = box.every(b => b.classList.contains('open')) };
  $('.nw-a').onclick = () => $('.spc-add', all[now]).click();
  $('.nw-n').onclick = () => { const i = box.findIndex(b => !b.classList.contains('open')); if (i >= 0) open(i) };
}

/* ---- best picks: a stage for every category ---- */
if (page === 'trend') {
  const N = ['খাওয়ানো', 'বিব ও বিছানা', 'ত্বকের যত্ন', 'খেলনা', 'স্ট্রলার', 'ডায়াপার', 'স্বাস্থ্য', 'জুতা', 'মায়ের যত্ন', 'হোম', 'গিফট'], S = SHELVES.map((s, i) => ({ n: N[i] || '', p: s.products })), ch = $('.tr-c'), st = $('.tr-p');
  const price = p => tk(num(p.price)), btn = (p, i, j) => `<button type="button" class="tr-a" data-a="${i},${j}" aria-label="${esc(p.bn)} কার্টে নিন">কার্টে নিন</button>`;
  ch.innerHTML = S.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="false"><img src="${esc(s.p[0].img)}" alt="">${s.n}</button>`).join('');
  const show = i => { const p = S[i].p; $('.tr-n').textContent = S[i].n; $$('button', ch).forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i) });
    st.innerHTML = [1, 0, 2].map(j => `<div class="tr-s s${j + 1}"><a href="product.html#${p[j].id}"><span class="tr-i"><img src="${esc(p[j].img)}" alt=""></span><b>${esc(p[j].bn)}</b><em>${price(p[j])}</em></a>${btn(p[j], i, j)}<div class="tr-b">${bn(j + 1)}</div></div>`).join('');
    $('.tr-m ol').innerHTML = p.slice(3).map((x, k) => `<li><i>${bn(k + 4)}</i><a href="product.html#${x.id}"><img src="${esc(x.img)}" alt=""><span><b>${esc(x.bn)}</b><small>${esc(x.type)}</small></span></a><em>${price(x)}</em>${btn(x, i, k + 3)}</li>`).join('') };
  $('.tr-w ol').innerHTML = S.map((s, i) => `<li><a href="product.html#${s.p[0].id}"><span><img src="${esc(s.p[0].img)}" alt="" loading="lazy"></span><small>${s.n}</small><b>${esc(s.p[0].bn)}</b><em>${price(s.p[0])}</em></a>${btn(s.p[0], i, 0)}</li>`).join('');
  ch.onclick = e => { const b = e.target.closest('button'); if (b) { show(+b.dataset.s); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm() ? 'auto' : 'smooth' }) } };
  $('.cp').addEventListener('click', e => { const b = e.target.closest('.tr-a'); if (!b) return; const [i, j] = b.dataset.a.split(','), p = S[i].p[j]; add({ name: p.en, img: p.img, price: num(p.price) }) }); show(3);
}
}
