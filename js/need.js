/* Home hero: six needs, each with its own scene, baby and three products. Scrolling the page turns them one after another. Runs after site.js */
document.querySelectorAll('[data-nh]').forEach(h => {
  const $ = s => h.querySelector(s), $$ = s => [...h.querySelectorAll(s)], { add, cart, bn } = window.BC, tb = $$('.nh-b button'), pn = $$('.nh-n'), w = $('.nh-w'), c = $('.nh-c'), k = $('.nh-k'), bar = $('.nh-b');
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.dataset.motion === 'paused', col = (p, v) => p.style.getPropertyValue(v), paint = p => ['--l', '--m'].forEach(v => h.style.setProperty(v, col(p, v)));
  let at = -1, run = 0;
  /* the dark tile slides to the chosen button */
  const slide = () => { const b = tb[at]; k.style.cssText = `width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)` };
  const go = (i, dir) => { if (i === at) return; const old = at; at = i; const p = pn[i], me = ++run; h.style.setProperty('--dir', dir ?? (i > old ? 1 : -1)); h.style.setProperty('--d', col(p, '--d'));
    tb.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1 }); pn.forEach((x, j) => { x.classList.toggle('on', i === j); x.classList.toggle('off', j === old); x.inert = i !== j }); slide(); if (h.offsetWidth) document.querySelectorAll('.nv a').forEach(a => a.classList.toggle('now', a.getAttribute('href') === tb[i].dataset.u));
    if (old < 0 || calm() || !h.offsetWidth) return paint(p);
    const a = c.getBoundingClientRect(), b = tb[i].getBoundingClientRect(), x = b.left + b.width / 2 - a.left, y = Math.min(a.height, b.top + b.height / 2 - a.top); w.style.background = `radial-gradient(circle at var(--cx) var(--cy),${col(p, '--l')},${col(p, '--m')} 72%)`; w.style.opacity = 1;
    w.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(a.width, a.height)}px at ${x}px ${y}px)` }], { duration: 640, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { if (me === run) { paint(p); w.style.opacity = 0 } } };
  tb.forEach((b, i) => { b.onclick = () => pick(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + tb.length) % tb.length; pick(n, d); tb[n].focus({ preventScroll: true }) } } });
  /* phones: drag the baby left or right */
  let g = null; const y = i => pn[i].querySelector('.nh-y');
  c.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('.nh-p')) return; g = { x: e.clientX, id: e.pointerId, d: 0 } });
  c.addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; g.d = e.clientX - g.x; if (Math.abs(g.d) > 6) { y(at).style.transition = 'none'; y(at).style.transform = `translateX(${g.d * .75}px) rotate(${g.d * .025}deg)` } });
  const end = e => { if (!g || e.pointerId !== g.id) return; const d = g.d; g = null; const el = y(at); el.style.transition = ''; el.style.transform = ''; if (e.type === 'pointerup' && Math.abs(d) > 46) { const s = d < 0 ? 1 : -1; pick((at + s + pn.length) % pn.length, s) } }; c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  /* computers: the scene leans a little towards the mouse */
  h.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || calm()) return; const r = h.getBoundingClientRect(); h.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3)); h.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3)) }); h.addEventListener('pointerleave', () => { h.style.setProperty('--px', 0); h.style.setProperty('--py', 0) });
  /* cart */
  const marks = () => { const q = Object.fromEntries(cart().map(l => [l.name, l.qty])); $$('article').forEach(a => { const n = q[a.dataset.n] || 0, b = a.querySelector('button'); b.classList.toggle('ok', n > 0); b.dataset.q = bn(n) }) };
  $('.nh-ps').addEventListener('click', e => { const b = e.target.closest('article button'); if (!b) return; e.stopPropagation(); const a = b.closest('article'); add({ name: a.dataset.n, img: a.dataset.i, price: +a.dataset.p }, 1); marks(); if (!calm()) b.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.2)' }, { transform: 'none' }], 320) }); document.addEventListener('bc-cart', marks); marks();
  /* scrolling: the section stays in place while the six needs pass by, then the page goes on */
  const X = h.parentElement, last = tb.length - 1, still = matchMedia('(prefers-reduced-motion:reduce)'); let step = 0, top = 0, lock = 0, wide = 0;
  const from = () => X.getBoundingClientRect().top + scrollY - top;
  const fit = () => { if (!h.offsetWidth) return; wide = innerWidth; const vis = s => [...document.querySelectorAll(s)].filter(e => e.offsetWidth), head = vis('.hm-header,.m-find').reduce((a, e) => Math.max(a, e.offsetHeight), 0), foot = innerWidth < 900 ? vis('.pg-tabbar').reduce((a, e) => Math.max(a, e.offsetHeight), 0) : 0, H = document.documentElement.clientHeight;
    if (still.matches) { X.style.height = ''; h.style.position = ''; step = 0; return } top = Math.min(head + (innerWidth < 900 ? -4 : 10), H - foot - h.offsetHeight); step = innerWidth < 900 ? 210 : 260; h.style.position = 'sticky'; h.style.top = top + 'px'; X.style.height = h.offsetHeight + step * (last + .8) + 'px'; turn() };
  const turn = () => { if (!step || !h.offsetWidth) return; const p = (scrollY - from()) / step; h.style.setProperty('--pg', Math.max(0, Math.min(1, p / (last + .8)))); if (Date.now() < lock) return; const i = Math.max(0, Math.min(last, Math.floor(p + .15))); if (i !== at) go(i) };
  /* a tap goes to that need's place in the scroll, so the next scroll carries on from there */
  function pick(i, d) { go(i, d); if (!step) return; const y = from() + i * step + step * .3, pinned = scrollY >= from() - 1 && scrollY <= from() + step * (last + .8); lock = Date.now() + (pinned ? 120 : 900); scrollTo({ top: y, behavior: pinned || calm() ? 'instant' : 'smooth' }) }
  addEventListener('scroll', turn, { passive: true }); addEventListener('resize', () => { if (innerWidth !== wide || innerWidth >= 900) fit() }); still.addEventListener('change', fit); addEventListener('load', fit); document.fonts?.ready.then(fit);
  new ResizeObserver(slide).observe(bar); document.fonts?.ready.then(slide); go(0); fit();
});
