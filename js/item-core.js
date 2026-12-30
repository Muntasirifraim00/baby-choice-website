/* Everything known about one product, shared by the quick view and the product page: names, facts, price per piece, sizes, what goes with it.
   Needs js/find-data.js, js/find-core.js, js/quick-sets.js and js/item-names.js first. */
if (!window.ITEM) {
const { PAGE, tk, bn, num } = window.BC, F = window.BCF, N = window.INAMES, BY = {}, NAME = {}, ALL = {}, key = s => String(s).replace(/\s+/g, ' ').trim().toLowerCase();
/* light, middle and deep colour of each department, in the order of FIND.groups */
const TONE = [['#fff3cf', '#ffd76a', '#8f4700'], ['#d9f6ec', '#8fe0c3', '#08614c'], ['#dcf3fb', '#8dd6ee', '#09607a'], ['#def7e4', '#8adfa5', '#0a6636'], ['#ebe5ff', '#bcabff', '#4c2bb8'], ['#e0edff', '#9fcaff', '#1a48ab'], ['#ffecd9', '#ffc08a', '#9c3b06'], ['#e3ebff', '#adc3ff', '#2541a6'], ['#f1e8ff', '#d3bbfa', '#66309c'], ['#dcf5f2', '#98dfd8', '#07625c'], ['#fff2cd', '#ffd672', '#824d00']];

SHELVES.forEach(s => s.products.forEach(p => { ALL[p.id] = p }));
F.I.forEach(p => { BY[p.id] = p; NAME[key(p.n)] ||= p.id; NAME[key(N[p.id][0])] ||= p.id }); SHELVES.forEach(s => s.products.forEach(p => { NAME[key(p.bn)] ||= p.id }));
/* a cart line can carry a size after the name: "Name | সাইজ ৩–৬ মাস" */
const base = n => String(n).split(' | ')[0], idOf = n => NAME[key(n)] || NAME[key(base(n))], url = id => 'product.html#' + id, line = (p, z) => p.en + (z ? ` | সাইজ ${z}` : '');
/* three listings of the same socks share one page */
const ALIAS = { 'bebe-favour-3-pair-anti-skid-terry-cotton-socks': 'bebe-favour-3-pair-anti-skid-terry-cotton-socks-3', 'bebe-favour-3-pair-anti-skid-terry-cotton-socks-2': 'bebe-favour-3-pair-anti-skid-terry-cotton-socks-3' };
const make = id => { id = ALIAS[id] || id; const f = BY[id]; if (!f) return; const x = N[id]; return { id, i: f.i, en: f.n, nm: x[0], sku: x[1], br: f.br || x[2], sz: x[3] || [], land: x[4] || '', img: f.img, price: f.price, was: f.was > f.price ? f.was : 0, t: /wipes/i.test(f.n) ? 'ওয়াইপস' : f.t, g: f.g } };

/* ---- facts that are written in the product's own name ---- */
const facts = p => { const n = p.en.replace(/\([^)]*,[^)]*\)/g, ''), o = [], put = (v, l) => { if (o.length < 4 && !o.some(x => x[1] === l)) o.push([v, l]) }, m = r => n.match(r); let a;
  if (a = m(/(\d+)\s*[-–]\s*(\d+)\s*kg/i)) put(`${a[1]}–${a[2]}`, 'কেজির বাবুর'); else if (a = m(/<\s*(\d+)\s*kg/i)) put(`${a[1]}-এর কম`, 'কেজির বাবুর'); else if (a = m(/(\d+)\s*kg/i)) put(a[1] + ' কেজি', 'ধারণ ক্ষমতা');
  const yr = u => /^m/i.test(u) ? 'মাস' : 'বছর';
  if (a = m(/(\d+)\s*(?:Yr|Y)?\s*(?:to|-|–)\s*(\d+)\s*(months?|years?|yr|y)\b/i)) put(`${a[1]}–${a[2]} ${yr(a[3])}`, 'বয়সের জন্য'); else if (a = m(/(\d+)\s*(?:(months?|years?)\s*\+|\+\s*(months?|years?))/i)) put(+a[1] ? `${a[1]} ${yr(a[2] || a[3])}+` : 'জন্ম থেকে', 'বয়সের জন্য');
  if (a = m(/(\d+)\s*-?\s*Pairs?\b/i)) put(a[1] + ' জোড়া', 'প্যাকে আছে'); else if (a = m(/(\d+)\s*-?\s*(?:Pieces?|Pcs|Pack|Vehicles)\b/i) || m(/Pack of (\d+)/i) || m(/\b(\d+)s\b/)) put(a[1] + ' পিস', 'প্যাকে আছে');
  if (a = m(/(\d+(?:\.\d+)?)\s*ml\b/i)) put(a[1] + ' মিলি', 'পরিমাণ'); else if (a = m(/(\d+(?:\.\d+)?)\s*g\b/)) put(a[1] + ' গ্রাম', 'ওজন');
  if (a = m(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*(cm|inch)/i)) put(`${a[1]}×${a[2]}`, /cm/i.test(a[3]) ? 'সেমি মাপ' : 'ইঞ্চি মাপ'); else if (a = m(/H(\d+(?:\.\d+)?) inch/i)) put(a[1] + ' ইঞ্চি', 'উচ্চতা'); else if (a = m(/(\d+)\s*cm\b/i)) put(a[1] + ' সেমি', 'মাপ');
  if (a = m(/SPF\s?(\d+)/i)) put('SPF ' + a[1], 'রোদ থেকে সুরক্ষা'); if (a = m(/(\d+)\s*(?:-in-|in|\s*in\s*)\s*1\b/i)) put(a[1] + ' ইন ১', 'এক সেটে সব');
  [[/fragrance free/i, 'গন্ধ নেই', 'সুগন্ধি ছাড়া'], [/fluoride free/i, 'ফ্লোরাইড ছাড়া', 'টুথপেস্ট'], [/99\.9% water/i, '৯৯.৯%', 'পানি'], [/biodegradable/i, 'পচনশীল', 'উপাদান'], [/bpa free/i, 'BPA নেই', 'প্লাস্টিকে'], [/stainless steel/i, 'স্টেইনলেস', 'স্টিলের তৈরি'], [/silicone/i, 'সিলিকন', 'নরম উপাদান'], [/waterproof/i, 'পানিরোধী', 'কাপড়'], [/rubber sole/i, 'রাবার', 'জুতার তলা'], [/velcro/i, 'ভেলক্রো', 'সহজে পরানো যায়'], [/lace/i, 'ফিতা', 'বাঁধার জন্য'], [/elastic/i, 'ইলাস্টিক', 'টেনে পরানো যায়'], [/terry cotton/i, 'টেরি কটন', 'কাপড়'], [/^(?!.*(?:cotton (?:ball|swab|wool)|pure cotton)).*cotton/i, 'কটন', 'কাপড়'], [/oxford/i, 'অক্সফোর্ড', 'কাপড়'], [/anti-?skid|anti-?slip/i, 'গ্রিপ আছে', 'পিছলায় না'], [/mosquito/i, 'মশারি', 'সাথে আছে'], [/swing/i, 'দোলনা', 'দোলানো যায়'], [/(?:&|with) wheels/i, 'চাকা', 'লাগানো আছে'], [/foldable|folding/i, 'ভাঁজ হয়', 'সহজে রাখা যায়'], [/reclin/i, 'হেলানো যায়', 'আরামের জন্য'], [/height adjustable/i, 'উচ্চতা', 'বদলানো যায়'], [/portable|lightweight/i, 'হালকা', 'সহজে নেওয়া যায়'], [/infrared/i, 'ইনফ্রারেড', 'থার্মোমিটার'], [/battery/i, 'ব্যাটারি', 'দিয়ে চলে'], [/washable/i, 'ধোয়া যায়', 'বারবার ব্যবহার'], [/die ?cast|metal/i, 'মেটাল', 'বডি'], [/air filled/i, 'হাওয়া ভরা', 'নরম ম্যাট'], [/bell sound|rattle|musical/i, 'শব্দ হয়', 'খেলার সময়'], [/plant/i, 'উদ্ভিজ্জ', 'উপাদান'], [/hard shell/i, 'শক্ত খোল', 'ব্যাগের বডি'], [/zipper/i, 'চেইন', 'উপরে ঢাকনা']].forEach(([r, v, l]) => r.test(n) && put(v, l));
  if (p.br && o.length < 4) o.unshift([p.br, 'ব্র্যান্ড']); [['২–৩ দিন', 'হাতে পেতে'], ['ক্যাশ', 'অন ডেলিভারি'], ['৪টি', 'শোরুম আছে']].forEach(x => o.length < 3 && put(...x)); return o.map(([v, l]) => [l === 'ব্র্যান্ড' ? v : bn(v), l]) };
/* what one piece, or 100 g or ml, comes to */
const each = p => { const a = p.en.match(/(\d+)\s*-?\s*(?:Pieces?|Pcs)\b/i) || p.en.match(/\b(\d+)s\b/), j = p.en.match(/(\d+)\s*-?\s*Pairs?\b/i), w = p.en.match(/(\d+)\s*(ml|g)\b/); const one = (n, u) => n > 1 ? `${u} প্রায় <b>${tk(p.price / n < 10 ? Math.round(p.price / n * 10) / 10 : Math.round(p.price / n))}</b>` : '';
  if (/ডায়াপার$|ওয়াইপস|কটন|চেঞ্জিং প্যাড|ম্যাটারনিটি প্যাড|হ্যাঙ্গার|ওয়াশক্লথ/.test(p.t) && a) return one(+a[1], 'প্রতি পিস'); if (j && +j[1] > 1) return one(+j[1], 'প্রতি জোড়া'); if (w && +w[1] > 100) return one(w[1] / 100, `১০০ ${w[2] === 'ml' ? 'মিলি' : 'গ্রাম'}`); return '' };
/* goes well with it: the lowest priced product of each kind that is needed together (baby formula is never pushed) */
const BEST = { 'ডায়াপার': [/Newborn Tape.*22/], 'ওয়াইপস': [/Johnson.s Baby Wipes/], 'ফিডিং': [/Bottle Set/, 'বোতল সেট'], 'গোসল': [/Baby Oil/, 'বেবি অয়েল'], 'খেলনা': [/Rattle/, 'ঝুনঝুনি'], 'র‍্যাশ ক্রিম ও ক্লিনজার': [/Rash Cream/, 'র‍্যাশ ক্রিম'], 'দাগের ক্রিম ও তেল': [/Bio-Oil/, 'দাগের তেল'] };
const pairs = p => (F.WITH[p.t] || []).filter(t => t !== 'ফর্মুলা' && t !== p.t).map(t => { const [r, n] = BEST[t] || [], l = F.I.filter(x => x.id !== p.id && (x.t === t || r?.test(x.n))), x = r && l.find(x => r.test(x.n)) || l.sort((a, b) => a.price - b.price)[0]; return x && { ...make(x.id), t: n || t } }).filter(Boolean).slice(0, 4);
const lab = (t, m) => { const [a, b] = t.split(/, (?=[০-৯])/); return `<b>${a}</b><small>${b ? b + ', ' : ''}${m}</small>` };
const set = p => (window.QSETS || []).find(s => s[1].some(x => x[0] === p.id));

/* the same kind of product, nearest in price first */
const like = (p, n = 8) => F.I.filter(x => x.id !== p.id && make(x.id).t === p.t).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, n).map(x => make(x.id));
const near = (p, n = 8) => F.I.filter(x => x.g === p.g && x.t !== p.t).sort((a, b) => (a.i - p.i + 999) % 256 - (b.i - p.i + 999) % 256).slice(0, n).map(x => make(x.id));
window.ITEM = { TONE, make, facts, each, pairs, lab, set, like, near, idOf, base, url, line, key, NAME, name: n => { const i = idOf(n), z = String(n).split(' | ')[1]; return i ? N[i][0] + (z ? `, ${z}` : '') : n } };
}
