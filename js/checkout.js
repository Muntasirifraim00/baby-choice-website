/* Checkout: name, address, payment, review, then the finished order. Runs after site.js. Everything stays in this browser. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { cart, empty, esc, tk, bn, ask, toast } = window.BC;
/* delivery charges and time: change them here */
const FEE = { in: 70, out: 130 }, DAYS = '২ থেকে ৩ দিনে';
const read = (k, d, st = localStorage) => { try { return JSON.parse(st.getItem(k)) ?? d } catch { return d } }, write = (k, v, st = localStorage) => { try { st.setItem(k, JSON.stringify(v)) } catch {} };
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, BN = {}; FIND.items.forEach(p => BN[p[1]] = INAMES[p[0]][0]); const nm = l => { const [n, z] = l.name.split(' | '); return (BN[n] || n) + (z ? `, ${z}` : '') };
const root = $('.cp-ck'), F = $$('.ck-s'), STEP = ['name', 'address', 'payment', 'review'], TITLE = ['আপনার নাম', 'ঠিকানা', 'পেমেন্ট', 'দেখে নিন'], NEXT = ['পরের ধাপ', 'পরের ধাপ', 'অর্ডার দেখুন', 'কনফার্ম করুন'], PAY = { cod: 'ক্যাশ অন ডেলিভারি', bkash: 'bKash', nagad: 'Nagad' };
const me = read('bc-html-me', {}), d = { name: '', phone: '', phone2: '', zone: '', dist: '', area: '', line: '', type: 'বাসা', tip: [], pay: 'cod', ...me, line: me.line ?? me.addr ?? '', ...read('bc-ck', {}, sessionStorage) };
const plain = s => (s || '').replace(/[০-৯]/g, x => '০১২৩৪৫৬৭৮৯'.indexOf(x)).replace(/\D/g, '').replace(/^88(?=01)/, ''), okPhone = s => /^01[3-9]\d{8}$/.test(plain(s)), show11 = s => { const p = plain(s); return p.length === 11 ? p.slice(0, 5) + '-' + p.slice(5) : s };
const sum = () => cart().reduce((a, l) => a + l.price * l.qty, 0), count = l => l.reduce((a, x) => a + x.qty, 0), fee = () => FEE[d.zone] || 0, total = () => sum() + fee(), addr = () => [d.line, d.area, d.zone === 'in' ? 'চট্টগ্রাম' : d.dist].map(s => (s || '').trim()).filter(Boolean).join(', ');
const split = () => d.pay === 'cod' ? [fee(), sum()] : [total(), 0];

/* what is wrong in each step: [field, message] */
const wrong = [
  () => [d.name.trim().length < 2 && ['ckn', 'নামটা লিখুন।'], !okPhone(d.phone) && ['ckp', d.phone ? 'নম্বরটা ১১ সংখ্যার হবে, শুরু ০১ দিয়ে।' : 'মোবাইল নম্বরটা লিখুন।'], d.phone2.trim() && !okPhone(d.phone2) && ['ck2', 'এই নম্বরটাও ১১ সংখ্যার হবে, না হলে খালি রাখুন।']],
  () => [!d.zone && ['zone', 'চট্টগ্রামের ভেতরে না বাইরে, একটা বাছুন।'], d.zone === 'out' && !d.dist && ['ckd', 'জেলা বাছুন।'], d.area.trim().length < 2 && ['cka', 'থানা বা এলাকার নাম লিখুন।'], d.line.trim().length < 4 && ['ckl', 'বাসা আর রোড লিখুন, যাতে সহজে খুঁজে পাই।']],
  () => [!PAY[d.pay] && ['pay', '']], () => [] ].map(f => () => f().filter(Boolean));
const err = (i, on) => { $$('.ck-er', F[i]).forEach(e => e.textContent = ''); $$('[aria-invalid]', F[i]).forEach(e => e.removeAttribute('aria-invalid')); if (!on) return []; const w = wrong[i](); w.forEach(([id, t]) => { const e = document.getElementById(id + '-e'), x = document.getElementById(id); if (e) e.textContent = t; if (x) { x.setAttribute('aria-invalid', true); x.setAttribute('aria-describedby', id + '-e') } }); return w };

/* fill the form with what we already know */
F.forEach(f => $$('[name]', f).forEach(e => { if (e.type === 'radio') e.checked = d[e.name] === e.value; else if (e.type === 'checkbox') e.checked = d.tip.includes(e.value); else e.value = d[e.name] || '' }));
let at = 0, tried = [];

const draw = () => {
  const l = cart(), [now, later] = split(), z = d.zone;
  $('[data-l=name]').textContent = d.name.trim() || 'আপনার নাম'; $('[data-l=name]').classList.toggle('no', !d.name.trim()); $('[data-l=phone]').textContent = d.phone ? show11(d.phone) : 'মোবাইল নম্বর'; $('[data-l=phone]').classList.toggle('no', !d.phone); const a = addr(); $('[data-l=addr]').textContent = d.line || d.area ? a : 'ঠিকানা'; $('[data-l=addr]').classList.toggle('no', !(d.line || d.area));
  $('.ck-im').innerHTML = l.slice(0, 4).map(x => `<span><img src="${esc(x.img)}" alt="${esc(nm(x))}">${x.qty > 1 ? `<i>${bn(x.qty)}</i>` : ''}</span>`).join('') + (l.length > 4 ? `<span class="m">+${bn(l.length - 4)}</span>` : '');
  $('.ck-lb dl').innerHTML = `<div><dt>${bn(count(l))}টি পণ্য</dt><dd>${tk(sum())}</dd></div><div><dt>ডেলিভারি</dt><dd>${z ? tk(fee()) : 'ঠিকানা দিলে জানবেন'}</dd></div><div class="t"><dt>মোট</dt><dd>${tk(total())}</dd></div>`;
  $('.ck-sm').textContent = PAY[d.pay]; root.classList.toggle('stamp', at > 1);
  F[1].classList.toggle('out', z === 'out');
  const F0 = z ? tk(fee()) : 'ডেলিভারি চার্জ'; $('[data-p=cod]').textContent = `পণ্যের দাম হাতে পেয়ে দেবেন। ডেলিভারি চার্জ ${z ? F0 : ''} আগে bKash করতে হয়।`; $('[data-p=bkash]').textContent = 'পুরো টাকা একবারে bKash করবেন।'; $('[data-p=nagad]').textContent = 'পুরো টাকা একবারে Nagad করবেন।';
  $('.ck-sp').innerHTML = later ? `<div><small>এখন দেবেন</small><b>${tk(now)}</b><span>ডেলিভারি চার্জ, bKash</span></div><i>+</i><div><small>হাতে পেয়ে দেবেন</small><b>${tk(later)}</b><span>পণ্যের দাম, ক্যাশ</span></div>` : `<div><small>এখন দেবেন</small><b>${tk(now)}</b><span>সব মিলিয়ে, ${PAY[d.pay]}</span></div>`;
  $('.ck-b small').textContent = z ? 'ডেলিভারিসহ মোট' : `${bn(count(l))}টি পণ্যের দাম`; $('.ck-b b').textContent = tk(total()); $('.ck-b button').textContent = NEXT[at];
  if (at === 3) { const note = read('bc-html-note', ''); $('.ck-rb').innerHTML = `<section><header><h3>${bn(count(l))}টি পণ্য</h3><a href="cart.html">বদলান</a></header><ul>${l.map(x => `<li><img src="${esc(x.img)}" alt=""><span><b>${esc(nm(x))}</b><small>${bn(x.qty)} × ${tk(x.price)}</small></span><em>${tk(x.price * x.qty)}</em></li>`).join('')}</ul></section><div class="ck-r2"><section><header><h3>কে নেবেন</h3><button type="button" data-go="0">বদলান</button></header><p><b>${esc(d.name)}</b><br>${esc(show11(d.phone))}${d.phone2 ? `<br>${esc(show11(d.phone2))}` : ''}</p></section><section><header><h3>কোথায় যাবে</h3><button type="button" data-go="1">বদলান</button></header><p><b>${esc(d.type)}</b><br>${esc(a)}${d.tip.length ? `<br><small>${esc(d.tip.join('। '))}</small>` : ''}</p></section><section><header><h3>টাকা</h3><button type="button" data-go="2">বদলান</button></header><p><b>${PAY[d.pay]}</b><br>${later ? `এখন ${tk(now)}, হাতে পেয়ে ${tk(later)}` : `এখন পুরো ${tk(now)}`}</p></section><section><header><h3>কবে পাবেন</h3></header><p><b>${DAYS}</b><br>বের হওয়ার আগে ফোন করব</p></section></div>${note.trim() ? `<p class="ck-nt"><b>আপনার নোট:</b> ${esc(note)}</p>` : ''}<dl><div><dt>পণ্যের দাম</dt><dd>${tk(sum())}</dd></div><div><dt>ডেলিভারি চার্জ</dt><dd>${tk(fee())}</dd></div><div class="t"><dt>সব মিলিয়ে</dt><dd>${tk(total())}</dd></div></dl>` }
};
const keep = () => write('bc-ck', d, sessionStorage);

/* moving between steps; the address bar changes too, so the phone's back button works */
const reach = () => { let i = 0; while (i < 3 && !wrong[i]().length) i++; return i };
const show = (i, move) => { at = i; F.forEach((f, j) => f.hidden = j !== i); root.style.setProperty('--at', i); root.dataset.at = i; const far = reach(); $$('.ck-rd li').forEach((x, j) => { x.className = j < i ? 'ok' : j === i ? 'now' : ''; const b = $('button', x); b.disabled = j > far; j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current') }); $('.ck-st').textContent = `ধাপ ${bn(i + 1)}, মোট ${bn(4)}টি: ${TITLE[i]}`; draw(); if (move) { const h = $('h2', F[i]); h.focus({ preventScroll: true }); const y = (innerWidth < 900 ? $('.ck-way') : $('.ck-way')).getBoundingClientRect().top + scrollY - (innerWidth < 900 ? 56 : 150); scrollTo({ top: Math.max(0, y), behavior: calm() ? 'auto' : 'smooth' }) } };
const go = i => { if (location.hash === '#' + STEP[i]) show(i, true); else location.hash = STEP[i] };
const route = first => { const h = location.hash.slice(1); if (h.startsWith('order-')) return done(h.slice(6)); $('.ck-dn').hidden = true; const none = !cart().length; root.classList.toggle('none', none); $('.ck-no').hidden = !none; root.classList.remove('done'); if (none) return; let i = STEP.indexOf(h); if (i < 0) i = 0; const m = reach(); if (i > m) { i = m; history.replaceState(null, '', '#' + STEP[i]) } show(i, !first) };
addEventListener('hashchange', () => route());

F.forEach((f, i) => {
  f.addEventListener('input', e => { const n = e.target.name; if (n === 'tip') d.tip = $$('[name=tip]:checked', f).map(x => x.value); else if (n) d[n] = e.target.value; keep(); draw(); if (tried[i]) err(i, true) });
  f.addEventListener('submit', e => { e.preventDefault(); e.stopPropagation(); tried[i] = 1; const w = err(i, true); if (w.length) { const x = document.getElementById(w[0][0]) || $('[name=zone]', f); x.focus({ preventScroll: true }); x.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); return } if (i < 3) go(i + 1); else place() });
});
root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go != null) go(+b.dataset.go); else if (b.matches('.ck-bk')) go(at - 1) });
$('.ck-b button').onclick = () => F[at].requestSubmit(); $('[name=phone]').onblur = $('[name=phone2]').onblur = e => { if (okPhone(e.target.value)) e.target.value = show11(e.target.value) };

/* the finished order */
const place = () => {
  const t = new Date(), p2 = n => String(n).padStart(2, '0'), no = `BC-${p2(t.getDate())}${p2(t.getMonth() + 1)}-${1000 + Math.floor(Math.random() * 9000)}`, [now, later] = split();
  const o = { no, at: +t, date: t.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' }), lines: cart().map(l => ({ ...l })), sum: sum(), fee: fee(), total: total(), now, later, pay: d.pay, name: d.name.trim(), phone: plain(d.phone), phone2: plain(d.phone2), addr: addr(), type: d.type, tip: d.tip, note: read('bc-html-note', '').trim() }; o.msg = text(o);
  write('bc-html-orders', [o, ...read('bc-html-orders', [])].slice(0, 20)); write('bc-html-me', { name: o.name, phone: show11(o.phone), phone2: d.phone2, addr: o.addr, zone: d.zone, dist: d.dist, area: d.area, line: d.line, type: d.type }); write('bc-html-note', ''); try { sessionStorage.removeItem('bc-ck') } catch {}
  root.classList.add('fresh'); empty(); location.replace('#order-' + no);
};
const text = o => `আসসালামু আলাইকুম, নতুন অর্ডার ${o.no}\n\n` + o.lines.map((x, i) => `${bn(i + 1)}. ${x.name}\n   ${bn(x.qty)}টি × ${tk(x.price)} = ${tk(x.price * x.qty)}`).join('\n') + `\n\nপণ্যের দাম: ${tk(o.sum)}\nডেলিভারি চার্জ: ${tk(o.fee)}\nমোট: ${tk(o.total)}\nপেমেন্ট: ${PAY[o.pay]}${o.later ? ` (এখন ${tk(o.now)}, হাতে পেয়ে ${tk(o.later)})` : ''}\n\nনাম: ${o.name}\nমোবাইল: ${o.phone}${o.phone2 ? ', ' + o.phone2 : ''}\nঠিকানা (${o.type}): ${o.addr}${o.tip.length ? '\n' + o.tip.join('। ') : ''}${o.note ? '\nনোট: ' + o.note : ''}`;
const WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.700-5A8.500 8.500 0 1 1 8 19.300z"/></svg>';
const done = no => { const o = read('bc-html-orders', []).find(x => x.no === no), v = $('.ck-dn'); if (!o) { history.replaceState(null, '', location.pathname); return route(true) }
  root.classList.remove('none'); root.classList.add('done'); $('.ck-no').hidden = true; v.hidden = false; const fresh = root.classList.contains('fresh');
  v.innerHTML = `${fresh && !calm() ? `<div class="ck-cf" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="left:${i * 3.9 + 1}%;--c:${['#ffb524', '#1557d6', '#1c9a5c', '#e8622c', '#fff'][i % 5]};--d:${(i * 7 % 13) / 10}s;--r:${i * 47 % 360}deg"></i>`).join('')}</div>` : ''}<div class="cp-w"><div class="ck-dl"><h1 tabindex="-1">${fresh ? `ধন্যবাদ, ${esc(o.name.split(' ')[0])}!` : 'আপনার অর্ডার'}</h1><p>অর্ডারটা তৈরি। এবার WhatsApp-এ দোকানে পাঠিয়ে দিন। ফোন করে নিশ্চিত করব, ${tk(o.now)} কোন ${o.pay === 'nagad' ? 'Nagad' : 'bKash'} নম্বরে পাঠাবেন সেটাও জানাব।</p><button type="button" class="ck-wa">${WA}দোকানে অর্ডার পাঠান</button><ol><li class="on"><b>অর্ডার তৈরি</b></li><li><b>দোকান থেকে ফোন</b></li><li><b>প্যাক হবে</b></li><li><b>${DAYS} হাতে</b></li></ol><p class="ck-mr"><a href="track.html#${esc(o.no)}">অর্ডার ট্র্যাক করুন</a><a href="index.html">আরও কেনাকাটা করুন</a></p></div>
  <div class="ck-dt"><div class="ck-tk"><p class="ck-nu"><small>অর্ডার নম্বর</small><b>${esc(o.no)}</b><button type="button" class="ck-cp">কপি</button></p><ul>${o.lines.map(x => `<li><img src="${esc(x.img)}" alt=""><span><b>${esc(nm(x))}</b><small>${bn(x.qty)} × ${tk(x.price)}</small></span><em>${tk(x.price * x.qty)}</em></li>`).join('')}</ul><dl><div><dt>ডেলিভারি চার্জ</dt><dd>${tk(o.fee)}</dd></div><div class="t"><dt>মোট</dt><dd>${tk(o.total)}</dd></div><div><dt>এখন ${o.pay === 'nagad' ? 'Nagad' : 'bKash'}</dt><dd>${tk(o.now)}</dd></div>${o.later ? `<div><dt>হাতে পেয়ে</dt><dd>${tk(o.later)}</dd></div>` : ''}</dl><p class="ck-ad"><b>${esc(o.name)}, ${esc(show11(o.phone))}</b>${esc(o.addr)}</p></div></div></div>`;
  $('.ck-wa', v).onclick = () => { ask(text(o)); const l = read('bc-html-orders', []), x = l.find(y => y.no === o.no); if (x) { x.sent = Date.now(); write('bc-html-orders', l) } }; $('.ck-cp', v).onclick = () => navigator.clipboard?.writeText(o.no).then(() => toast('অর্ডার নম্বর কপি হয়েছে ✓'), () => toast(o.no)); scrollTo(0, 0); if (fresh) $('h1', v).focus({ preventScroll: true }) };
route(true);
}
