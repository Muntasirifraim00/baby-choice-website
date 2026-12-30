/* Category pages: filters and each page's own interactive part. Runs after site.js. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]), tk = n => '৳' + bn(Number(n).toLocaleString('en-IN'));
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const root = $('.cp'), grid = $('.cp-grid'), all = $$('.cp-k'), list = $('#cp-all');
const pic = i => $('.spc-photo img', all[i]).getAttribute('src');
$$('[data-p]').forEach(m => m.src = pic(+m.dataset.p));

/* filters */
let type = '', extra = null; const pr = $('.cp-pr'), so = $('.cp-so');
const apply = () => {
  const [lo, hi] = (pr.value || '0-9999999').split('-').map(Number); let n = 0;
  const on = all.filter(c => { const p = +c.dataset.price, ok = (!type || type.split(',').includes(c.dataset.type)) && p >= lo && p <= hi && (!extra || extra(c)); c.hidden = !ok; ok && n++; return ok });
  const s = so.value; (s ? [...all].sort((a, b) => (s === 'up' ? 1 : -1) * (a.dataset.price - b.dataset.price)) : all).forEach(c => grid.append(c));
  $('.cp-n').textContent = n === all.length ? `এই পেজে ${bn(n)}টি পণ্য` : `${bn(n)}টি পণ্য মিলেছে`; $('.cp-no').hidden = !!n;
  $$('.cp-ch button').forEach(b => { const o = !extra && b.dataset.t === type; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o) });
  $$('.cp [data-t]:not(.cp-ch button)').forEach(b => b.classList.toggle('on', !extra && !!type && b.dataset.t === type));
};
const show = () => list.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
const only = f => { type = ''; pr.value = ''; extra = f; apply(); show() };
root.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { extra = null; type = b.dataset.t; if (!b.closest('.cp-ch')) pr.value = ''; apply(); if (!b.closest('.cp-ch')) show() } });
pr.onchange = so.onchange = apply; $('.cp-no button').onclick = () => { type = ''; extra = null; pr.value = ''; apply() }; apply();
const fillR = r => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
const range = (id, f) => { const r = $(id); if (!r) return; const go = () => { fillR(r); f(+r.value) }; r.oninput = go; go() };

/* shoes: foot length to shoe length */
if ($('[data-foot]')) { const w = $('[data-foot]'); $('.sh-sc', w).innerHTML = Array.from({ length: 19 }, (_, i) => `<i>${i % 2 ? '' : bn(i)}</i>`).join('');
  range('#ft', v => { $('label b', w).textContent = bn(v) + ' সেমি'; $('.sh-o', w).innerHTML = `জুতার ভেতরটা <b>${bn(v + 1)} থেকে ${bn(v + 1.5)} সেমি</b> হলে আঙুল নড়ার জায়গা থাকবে।`; w.style.setProperty('--f', v / 18); w.style.setProperty('--s', (v + 1.5) / 18) }) }

/* bath: hot or cold weather */
$$('.ba-ms button').forEach(b => b.onclick = () => { $('.ba-m').dataset.season = b.dataset.s; $$('.ba-ms button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b) }) });

/* bedding: lights */
if ($('.be-l')) $('.be-l').onclick = e => { const on = $('[data-night]').classList.toggle('off'); e.target.textContent = on ? 'বাতি জ্বালান' : 'বাতি নেভান'; e.target.setAttribute('aria-pressed', on) };

/* diapers: weight on the scale */
if ($('[data-weigh]')) { const w = $('[data-weigh]'), fit = v => all.filter(c => c.dataset.hi && v >= +c.dataset.lo && v <= +c.dataset.hi); let now = 5;
  $('.di-tk', w).innerHTML = Array.from({ length: 11 }, (_, i) => `<path d="M120 38v${i % 5 ? 9 : 16}" stroke="#063f38" stroke-width="${i % 5 ? 3 : 5}" transform="rotate(${-90 + i * 18} 120 126)"/>`).join('');
  range('#wg', v => { now = v; const n = fit(v).length; $('label b', w).textContent = $('.di-bd b', w).textContent = bn(v) + ' কেজি'; $('.di-nd', w).style.transform = `rotate(${-90 + v * 9}deg)`; $('.di-o', w).innerHTML = n ? `<b>${bn(n)}টি প্যাক</b> এই ওজনে মানাবে` : 'এই ওজনের প্যাক এখানে নেই, দোকানে জিজ্ঞেস করুন'; $('.di-f', w).disabled = !n });
  $('.di-f', w).onclick = () => only(c => fit(now).includes(c)) }

/* gifts: budget finder */
if ($('[data-gift]')) { const w = $('[data-gift]'), by = [...all].sort((a, b) => b.dataset.price - a.dataset.price), p = $('.gi-p', w); let last, max = 0;
  range('#gb', v => { max = v; const ok = by.filter(c => +c.dataset.price <= v), c = ok[0]; $('label b', w).textContent = tk(v); $('.gi-o', w).innerHTML = `<b>${bn(ok.length)}টি উপহার</b> এই বাজেটে পাবেন`; p.hidden = !c; $('.gi-f', w).disabled = !c;
    if (c && c !== last) { last = c; p.href = $('h3 a', c).href; $('img', p).src = $('.spc-photo img', c).getAttribute('src'); $('b', p).textContent = $('h3', c).textContent.trim(); $('em', p).textContent = tk(c.dataset.price); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go') } });
  $('.gi-f', w).onclick = () => only(c => +c.dataset.price <= max) }

/* mom: week of pregnancy */
if ($('[data-week]')) { const w = $('[data-week]'), a = $('a', w); range('#wk', v => { $('.mo-c b', w).textContent = bn(v); $('.mo-c em', w).textContent = v < 14 ? 'প্রথম ত্রৈমাসিক' : v < 28 ? 'দ্বিতীয় ত্রৈমাসিক' : 'তৃতীয় ত্রৈমাসিক'; $('.mo-pr', w).style.strokeDasharray = `${v / 40 * 100} 100`; a.href = `https://baby-choice.lovable.app/blog/${v}-weeks-pregnant`; a.textContent = `${bn(v)} সপ্তাহের গাইড পড়ুন` }) }

/* gear: the stroller drives to the budget */
if ($('[data-road]')) { const w = $('[data-road]'), v0 = $('.ge-v', w); let max = 0;
  range('#gr', v => { const n = all.filter(c => +c.dataset.price <= v).length; max = v; $('label b', w).textContent = tk(v); $('.ge-o', w).innerHTML = `<b>${bn(n)}টি জিনিস</b> এই বাজেটের মধ্যে`; v0.style.left = 0 + (v - 3000) / 17000 * 82 + '%'; $('.ge-f', w).disabled = !n });
  $('.ge-f', w).onclick = () => only(c => +c.dataset.price <= max) }

/* toys: capsule machine */
if ($('[data-gacha]')) { const w = $('[data-gacha]'), o = $('.to-o', w), k = $('.to-k', w); let bag = [];
  k.onclick = () => { if (w.classList.contains('spin')) return; if (!bag.length) bag = [...all].sort(() => Math.random() - .5); const c = bag.pop(); w.classList.add('spin'); o.innerHTML = '<i class="to-cap"></i>';
    setTimeout(() => { w.classList.remove('spin'); o.innerHTML = ''; const a = document.createElement('a'); a.href = $('h3 a', c).href; const m = new Image(); m.src = $('.spc-photo img', c).getAttribute('src'); m.alt = ''; const s = document.createElement('span'), b = document.createElement('b'), e = document.createElement('em'); b.textContent = $('h3', c).textContent.trim(); e.textContent = tk(c.dataset.price); s.append(b, e); a.append(m, s); o.append(a) }, calm() ? 0 : 900) } }
}
