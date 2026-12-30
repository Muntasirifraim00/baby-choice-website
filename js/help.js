/* Help page: tap a question, the shop answers. Answers live here. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { ask, esc } = window.BC, calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
/* topic, question, answer, words people may type, optional button [text, link] */
const QA = [
  ['del', 'ডেলিভারি চার্জ কত?', 'চট্টগ্রামের ভেতরে ৳৭০, বাইরে ৳১৩০।', 'চার্জ খরচ ডেলিভারি charge fee delivery cost'],
  ['del', 'কত দিনে পাব?', 'সাধারণত ২ থেকে ৩ দিনে। বের হওয়ার আগে আমরা ফোন করি।', 'কবে সময় দিন din time kobe'],
  ['del', 'সারা দেশে পাঠান?', 'হ্যাঁ, বাংলাদেশের যেকোনো জায়গায় পাঠাই।', 'ঢাকা জেলা বাইরে গ্রাম সিলেট dhaka'],
  ['pay', 'হাতে পেয়ে টাকা দেওয়া যাবে?', 'যাবে। শুধু ডেলিভারি চার্জটা আগে bKash করতে হয়, পণ্যের দাম হাতে পেয়ে দেবেন।', 'ক্যাশ cash cod হাতে hate'],
  ['pay', 'bKash বা Nagad-এ দেওয়া যায়?', 'হ্যাঁ, দুটোতেই পুরো টাকা দেওয়া যায়। কোন নম্বরে পাঠাবেন, অর্ডারের পর ফোনে জানিয়ে দিই।', 'বিকাশ নগদ bikash bkash nogod nagad payment পেমেন্ট'],
  ['ord', 'কীভাবে অর্ডার করব?', 'পছন্দের পণ্য কার্টে নিন, তারপর চেকআউটে নাম আর ঠিকানা দিন। শেষে অর্ডারটা WhatsApp-এ আমাদের কাছে পাঠিয়ে দিন।', 'অর্ডার order kivabe কিনব', ['পণ্য দেখুন', 'categories.html']],
  ['ord', 'আমার অর্ডার কোথায়?', 'ট্র্যাকিং পেজে অর্ডার নম্বর আর মোবাইল নম্বর দিন, পার্সেল কোন জায়গায় আছে দেখতে পাবেন।', 'ট্র্যাক track kothay খবর', ['অর্ডার ট্র্যাক করুন', 'track.html']],
  ['ord', 'অর্ডার বদলাতে চাই', 'পণ্য বের হওয়ার আগে জানালে বদলানো যায়। অর্ডার নম্বরসহ যত তাড়াতাড়ি পারেন WhatsApp করুন বা কল দিন।', 'বাতিল cancel change ঠিকানা'],
  ['ret', 'পণ্য ফেরত বা বদল করা যায়?', 'পণ্য অনুযায়ী নিয়ম আলাদা। অর্ডার নম্বর আর পণ্যের ছবি WhatsApp-এ পাঠান, আমরা দেখে জানাব।', 'ফেরত বদল return exchange refund ferot'],
  ['ret', 'ভুল বা ভাঙা পণ্য এসেছে', 'দুঃখিত। প্যাকেট আর পণ্যের ছবি তুলে অর্ডার নম্বরসহ এখনই WhatsApp-এ পাঠান, আমরা দেখছি।', 'নষ্ট ভাঙা ভুল wrong damage broken'],
  ['pro', 'কোনো পণ্যের দাম কত?', 'প্রতিটা পণ্যের নিচেই দাম লেখা আছে। উপরের সার্চে পণ্য বা ব্র্যান্ডের নাম লিখলে সাথে সাথে দেখতে পাবেন।', 'দাম dam price rate কত', ['পণ্য খুঁজুন', 'search.html']],
  ['pro', 'কোন সাইজের ডায়াপার লাগবে?', 'বাবুর ওজন দেখে সাইজ ঠিক হয়। ৫ কেজি পর্যন্ত নবজাতক, ৪ থেকে ৮ কেজি S, ৬ থেকে ১১ কেজি M। ব্র্যান্ডভেদে একটু আলাদা হয়, প্যাকেটের ওজন মিলিয়ে নিন।', 'সাইজ size ডায়াপার diaper ওজন', ['ডায়াপার দেখুন', 'categories_diapering-and-potty.html']],
  ['pro', 'কোন পণ্যটা নেব বুঝতে পারছি না', 'বাবুর বয়স আর কী দরকার লিখে WhatsApp-এ পাঠান। সরাসরি দোকানে এসে হাতে নিয়েও দেখতে পারেন।', 'পরামর্শ কোনটা ভালো suggest best'],
  ['pro', 'সাইটের ছবি কি আসল পণ্যের?', 'এখন অনেক ছবি নমুনা। কেনার আগে আসল পণ্যের ছবি চাইলে WhatsApp-এ পাঠিয়ে দিই।', 'ছবি photo picture chobi আসল'],
  ['shop', 'দোকান কোথায়?', 'চট্টগ্রামের রিয়াজউদ্দিন বাজারে ৪টি শোরুম: রহমান ম্যানশন, করিম ম্যানশন আর প্যারামাউন্ট সিটির দুই তলায়।', 'ঠিকানা address শোরুম showroom kothay dokan', ['ম্যাপ দেখুন', 'stores.html']],
  ['shop', 'কখন খোলা থাকে?', 'শনি থেকে বৃহস্পতিবার, সকাল ৯টা থেকে রাত ১০টা। শুক্রবার বন্ধ।', 'সময় খোলা বন্ধ open time শুক্রবার'],
  ['shop', 'আমার তথ্য কোথায় থাকে?', 'নাম, নম্বর আর ঠিকানা এখন শুধু আপনার নিজের ফোন বা কম্পিউটারে জমা থাকে। WhatsApp-এ অর্ডার পাঠালে তবেই আমরা পাই।', 'তথ্য privacy account অ্যাকাউন্ট গোপন'] ];
const qs = $('.hq-qs'), log = $('.hq-m'), inp = $('.hq-f input'); let topic = innerWidth < 900 ? 'del' : '', busy = 0;
const list = () => { qs.innerHTML = QA.map((x, i) => !topic || x[0] === topic ? `<button type="button" data-i="${i}">${esc(x[1])}</button>` : '').join(''); $$('.hq-tp button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === topic)) };
const put = (h, me) => { const d = document.createElement('div'); d.className = 'hq-b' + (me ? ' me' : ''); d.innerHTML = h; log.append(d); log.scrollTo({ top: log.scrollHeight, behavior: calm() ? 'auto' : 'smooth' }); return d };
const say = (q, a, btn, wa) => { put(esc(q), 1); const d = put('<i></i><i></i><i></i>'); d.classList.add('ty'); const n = ++busy; setTimeout(() => { d.classList.remove('ty'); d.innerHTML = `<p>${esc(a)}</p>` + (btn ? `<a href="${btn[1]}">${esc(btn[0])}</a>` : '') + (wa ? '<button type="button">WhatsApp-এ পাঠান</button>' : ''); if (wa) $('button', d).onclick = () => ask('আসসালামু আলাইকুম, ' + q); if (n === busy) log.scrollTo({ top: log.scrollHeight, behavior: calm() ? 'auto' : 'smooth' }) }, calm() ? 0 : 650) };
$('.hq-tp').onclick = e => { const b = e.target.closest('button'); if (b) { topic = b.dataset.t; list() } };
qs.onclick = e => { const b = e.target.closest('button'); if (b) { const x = QA[b.dataset.i]; say(x[1], x[2], x[4], x[0] === 'ret'); b.classList.add('did'); if (innerWidth < 900) $('.hq-c').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }) } };
const norm = s => s.normalize('NFC').toLowerCase().split(/[^a-z0-9\u0980-\u09ff]+/).filter(w => w.length > 1), SKIP = new Set(norm('কি কী আমার আমি আপনার আপনাদের হবে যাবে করব চাই একটা এই the is my koto কোন কোথায় যায়'));
$('.hq-f').onsubmit = e => { e.preventDefault(); e.stopPropagation(); const v = inp.value.trim(); if (!v) return inp.focus(); inp.value = ''; const w = norm(v), best = QA.map(x => { const k = norm(x[1]), z = norm(x[3]); return [x, w.reduce((s, t) => s + (SKIP.has(t) ? (k.includes(t) ? .4 : 0) : z.some(y => y === t || t.length > 3 && (y.startsWith(t) || t.startsWith(y) && y.length > 3)) ? 3 : k.some(y => y === t || t.length > 3 && y.startsWith(t)) ? 2 : 0), 0)] }).sort((a, b) => b[1] - a[1])[0]; best[1] >= 2 ? say(v, best[0][2], best[0][4], best[0][0] === 'ret') : say(v, 'এটার উত্তর এখানে নেই। প্রশ্নটা WhatsApp-এ পাঠিয়ে দিন, দোকান থেকে উত্তর দেব।', 0, 1) };
list(); put('<p>আসসালামু আলাইকুম! কী জানতে চান?</p>'); { const x = QA[0]; put(esc(x[1]), 1); put(`<p>${esc(x[2])}</p>`) }
}
