/* Phones: show long lists a part at a time. Used on every page except home. Runs last. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { bn } = window.BC, ph = matchMedia('(max-width:899px)');
/* list = items, box = where the button goes after; first = how many to show, step = how many more each time */
const part = (box, items, first, step, what) => { let n = first; const b = document.createElement('button'); b.type = 'button'; b.className = 'ph-more'; box.after(b);
  const draw = () => { const l = items().filter(e => !e.hidden && !e.classList.contains('ph-no')); l.forEach((e, i) => e.classList.toggle('ph-x', ph.matches && i >= n)); const left = l.length - n; b.hidden = !ph.matches || left <= 0; b.textContent = `আরও ${bn(left)}টি ${what} দেখুন` };
  b.onclick = () => { const l = items().filter(e => !e.hidden && !e.classList.contains('ph-no')), at = n; n += step; draw(); (l[at]?.matches('a') ? l[at] : $('h3 a', l[at]))?.focus({ preventScroll: true }) };
  ph.addEventListener('change', draw); draw(); return { draw, reset: () => { n = first; draw() } } };
/* product lists: start again from the top when a filter changes */
if (!$('.cp-find') && !$('.mi-r')) $$('.cp-all .cp-grid').forEach(g => { const p = part(g, () => $$('.cp-k', g), 8, 8, 'পণ্য'); $('.cp').addEventListener('click', e => e.target.closest('[data-t],.cp-no button,.di-f,.gi-f,.ge-f') && setTimeout(p.reset)); $('.cp').addEventListener('change', e => e.target.closest('select') && setTimeout(p.reset)) });
/* all categories: sub-categories open on tap */
$$('.hb-g').forEach(g => { const h = $('h3', g), b = document.createElement('button'); b.type = 'button'; b.className = 'ph-t'; b.setAttribute('aria-label', h.textContent + ', ভেতরের বিভাগ'); b.setAttribute('aria-expanded', false); h.append(b); b.onclick = () => b.setAttribute('aria-expanded', g.classList.toggle('op')) });
/* guides: search and parts */
if ($('.cnt-tiles')) { const t = $('.cnt-tiles'), g = $('.cnt-related .cnt-grid'), all = [...$$('.cnt-tile', t), ...$$('.cnt-card', g)], a = part(t, () => $$('.cnt-tile', t), 6, 11, 'বিষয়'), c = part(g, () => $$('.cnt-card', g), 10, 20, 'গাইড'), i = document.createElement('input');
  i.type = 'search'; i.className = 'ph-gs'; i.placeholder = 'গাইড খুঁজুন, যেমন: জ্বর'; i.setAttribute('aria-label', 'গাইড খুঁজুন'); $('.cnt-hub-hero').after(i);
  i.oninput = () => { const q = i.value.normalize('NFC').trim().toLowerCase(); all.forEach(e => e.classList.toggle('ph-no', !!q && !e.textContent.normalize('NFC').toLowerCase().includes(q))); [t, g].forEach(x => x.parentElement.hidden = !$$('a', x).some(e => !e.classList.contains('ph-no'))); a.reset(); c.reset() } }
/* brands: search and groups */
if ($('.brd-content')) { const T = $$('.brd-group .brd-tile'), i = $('.brd-search input'), ch = $$('.spc-chip-row .spc-chip'), key = { 'On sale': 'off', 'Bath & skin': 'skincare', Feeding: 'feeding', Diapers: 'diapering', Toys: 'toys', Clothing: 'gifts' }; let k = ''; const last = $$('.brd-group').pop(), p = part(last, () => T, 24, 30, 'ব্র্যান্ড');
  const go = () => { const q = i.value.trim().toLowerCase(); T.forEach(e => { const x = e.textContent.toLowerCase(), n = $('div', e).firstElementChild.textContent.toLowerCase(); e.classList.toggle('ph-no', !!q && !n.includes(q) || !!k && !x.includes(k)) }); $$('.brd-group').forEach(g => g.classList.toggle('ph-no', !$$('.brd-tile', g).some(e => !e.classList.contains('ph-no')))); p.reset() };
  i.oninput = go; ch.forEach(b => b.onclick = () => { ch.forEach(x => { x.classList.toggle('spc-on', x === b); x.setAttribute('aria-pressed', x === b) }); const t = b.textContent.trim(); k = t === 'All' ? '' : key[t] || t.toLowerCase(); go() }) }
/* support: questions open on tap */
$$('.sup-question').forEach(q => { const b = $('button', q), a = $('.sup-answer', q); b.setAttribute('aria-expanded', false); b.addEventListener('click', () => { const on = q.classList.toggle('op'); b.setAttribute('aria-expanded', on); a.inert = !on }) });
$$('.rv').forEach(r => $('.rv-stars', r)?.addEventListener('click', () => r.classList.add('go')));
}
