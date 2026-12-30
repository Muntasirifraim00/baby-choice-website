/* Login: a phone number is enough. Kept only in this browser until the real accounts exist. */
{
const $ = (s, r = document) => r.querySelector(s), { esc, toast } = window.BC, read = () => { try { return JSON.parse(localStorage.getItem('bc-html-me')) || {} } catch { return {} } }, write = o => { try { localStorage.setItem('bc-html-me', JSON.stringify(o)) } catch {} };
const plain = s => (s || '').replace(/[০-৯]/g, x => '০১২৩৪৫৬৭৮৯'.indexOf(x)).replace(/\D/g, '').replace(/^88(?=01)/, ''), good = s => /^01[3-9]\d{8}$/.test(plain(s)), show11 = s => { const p = plain(s); return p.slice(0, 5) + '-' + p.slice(5) };
const root = $('.lg-g'), form = $('.lg-f form'), ph = $('#lgp'), nm = $('#lgn'), box = $('.lg-n'), ok = $('.lg-ok'), say = $('.lg-sy'), eye = $('.lg-ey');
const look = (x, y) => eye.style.transform = `translate(${x}px,${y}px)`, watch = (e, max) => look(-8 + 16 * Math.min(1, e.value.length / max), 7);
const err = (id, t) => { $('#' + id + '-e').textContent = t; const e = $('#' + id); t ? e.setAttribute('aria-invalid', true) : e.removeAttribute('aria-invalid'); if (t) { root.classList.remove('no'); void root.offsetWidth; root.classList.add('no'); e.focus() } };
ph.onfocus = ph.oninput = () => { watch(ph, 11); err('lgp', ''); const n = plain(ph.value).length; say.textContent = n >= 11 && good(ph.value) ? 'ঠিক আছে, দারুণ!' : n ? 'লিখতে থাকুন, দেখছি' : 'নম্বরটা এখানে লিখুন' }; nm.onfocus = nm.oninput = () => { watch(nm, 18); err('lgn', ''); say.textContent = nm.value.trim() ? `${nm.value.trim().split(' ')[0]}! সুন্দর নাম` : 'আপনাকে কী নামে ডাকব?' }; ph.onblur = nm.onblur = () => look(0, 0);
addEventListener('pointermove', e => { if (document.activeElement === ph || document.activeElement === nm || e.pointerType === 'touch') return; const r = eye.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top, d = Math.hypot(x, y) || 1; look(x / d * 8, y / d * 7) });
const enter = (o, fresh) => { form.hidden = true; ok.hidden = false; root.classList.add('in'); $('h1', ok).textContent = `${fresh ? 'স্বাগতম' : 'আবার দেখা হলো'}, ${o.name.split(' ')[0]}!`; say.textContent = 'ভেতরে আসুন!'; look(0, 0) };
form.onsubmit = e => { e.preventDefault(); e.stopPropagation(); if (!good(ph.value)) return err('lgp', ph.value ? 'নম্বরটা ১১ সংখ্যার হবে, শুরু ০১ দিয়ে।' : 'মোবাইল নম্বরটা লিখুন।'); const me = read(), same = me.name && plain(me.phone) === plain(ph.value); ph.value = show11(ph.value);
  if (same) { write({ ...me, on: 1 }); return enter(me) } if (box.hidden) { box.hidden = false; $('.lg-f h1').textContent = 'আপনার নামটা বলুন'; $('.lg-h').textContent = 'প্রথমবার এসেছেন, শুধু নামটা লাগবে।'; $('.lg-b span').textContent = 'শুরু করুন'; return nm.focus() }
  if (nm.value.trim().length < 2) return err('lgn', 'নামটা লিখুন।'); const o = { ...(plain(me.phone) === plain(ph.value) ? me : {}), name: nm.value.trim(), phone: ph.value, on: 1 }; write(o); enter(o, 1) };
$('.lg-out').onclick = () => { try { localStorage.removeItem('bc-html-me') } catch {} toast('নাম আর নম্বর মুছে ফেলা হয়েছে'); setTimeout(() => location.reload(), 700) };
const me = read(); if (me.name && good(me.phone)) enter(me);
}
