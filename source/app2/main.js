import { resetSeats, setPrice, relayout, bestSeat } from '../app/seat.js';
const IMG = window.IMG;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const fmt = (n) => n.toFixed(2);

/* ---------------- data ---------------- */
const MOVIES = [
  { id: 'sand', now: 1, t: 'Sand Kingdom', ar: 'مملكة الرمال', g: 'مغامرة', d: 148, age: 'PG-13', r: 8.6, img: 'g/m_sand.jpg', pos: '50% 40%',
    syn: 'وريث مملكة صحراوية منسية بيلاقي خريطة قديمة بتقوده لمدينة مدفونة تحت الرمال، وبيبلّش سباق ضد الوقت والعواصف قبل ما توصلها عصابة بتلاحقه.',
    cast: [['Adam Rayes', 'كريم'], ['Lina Haddad', 'ليلى'], ['Omar Nasser', 'الزعيم'], ['Dana Saleh', 'سلمى']], dir: 'Yusuf Khalil', lang: 'إنجليزي · مترجم عربي', home: 3.25, homeAvail: false },
  { id: 'orbit', now: 1, t: 'Red Orbit', ar: 'المدار الأحمر', g: 'خيال علمي', d: 132, age: 'PG-13', r: 8.1, img: 'g/m_orbit.jpg', pos: '30% 50%',
    syn: 'رائدة فضاء بتنزل لحالها على كوكب أحمر ما حدا وصله، بعد ما وصلت منه إشارة. القرار: ترجع، ولا تكمّل وتكتشف مين بعتها.',
    cast: [['Maya Frost', 'القائدة'], ['Sam Okafor', 'المهندس'], ['Ivan Petrov', 'الطيار']], dir: 'Clara Weiss', lang: 'إنجليزي · مترجم عربي', home: 3.0, homeAvail: true },
  { id: 'neon', now: 1, t: 'Night Run', ar: 'ركض الليل', g: 'أكشن', d: 118, age: '15+', r: 7.9, img: 'g/m_run.jpg', pos: '55% 60%',
    syn: 'محقق بيلاقي حاله ملاحَق فوق أسطح مدينة ما بتنام، ومعه دليل لازم يوصل قبل الفجر.',
    cast: [['Jay Moreno', 'رافي'], ['Nour Aziz', 'ميرا'], ['Ken Ito', 'الوسيط']], dir: 'Marco Bell', lang: 'إنجليزي · مترجم عربي', home: 2.75, homeAvail: true },
  { id: 'fox', now: 1, t: 'Ember', ar: 'جمرة', g: 'عائلي', d: 96, age: 'G', r: 8.4, img: 'g/m_fox.jpg', pos: '40% 60%',
    syn: 'ثعلب صغير بفانوس بيضيع بغابة الخريف، وبيبلّش رحلة ليلية ليرجع لعيلته قبل ما ينطفي الضو.',
    cast: [['Leo Hart', 'جمرة'], ['Rana Kassab', 'الأم'], ['Tom Reid', 'البومة']], dir: 'Hana Mori', lang: 'مدبلج عربي', home: 2.5, homeAvail: false },
  { id: 'wave', now: 0, t: 'The Wave', ar: 'الموجة', g: 'دراما', d: 124, age: 'PG-13', r: 8.0, img: 'g/m_wave.jpg', pos: '50% 50%',
    syn: 'بحّار عجوز بيطلع بقاربه الصغير بليلة عاصفة ليرجع ابنه، وقدامه أعلى موجة شافها بحياته.',
    cast: [['Elias Moor', 'البحّار'], ['Sara Lind', 'الزوجة']], dir: 'Pia Nord', lang: 'إنجليزي · مترجم عربي', home: 2.5, homeAvail: true },
  { id: 'house', now: 0, t: 'The Hollow House', ar: 'البيت الفاضي', g: 'رعب', d: 104, age: '18+', r: 7.6, img: 'g/m_house.jpg', pos: '50% 50%',
    syn: 'عيلة بتسكن ببيت قديم على تلة، وكل ليلة بيضوي شباك بغرفة مقفولة من سنين.',
    cast: [['Noah Vance', 'الأب'], ['Ella Price', 'الأم']], dir: 'Ian Cole', lang: 'إنجليزي · مترجم عربي', home: 2.5, homeAvail: true },
];
const NOW = MOVIES.filter(m => m.now);
const SOON = [
  { t: 'The Hollow House', ar: 'البيت الفاضي', m: 'شهر 1', img: 'g/m_house.jpg' },
  { t: 'The Wave', ar: 'الموجة', m: 'شهر 2', img: 'g/m_wave.jpg' },
];
const FMTS = [
  { k: 'STANDARD', a: 'ستاندرد', n: 'ستاندرد', s: 'شاشة كبيرة وصوت محيطي', p: 6.5, t: [['4:30', 'مساءً', 0], ['7:15', 'مساءً', 0], ['10:00', 'مساءً', 1]] },
  { k: 'PLUS', a: 'بلس · ليزر', n: 'بلس', s: 'ليزر RGB و Dolby Atmos', p: 8.0, t: [['5:00', 'مساءً', 0], ['8:30', 'مساءً', 1], ['11:15', 'مساءً', 0]] },
  { k: 'DIAMOND', a: 'دايموند', n: 'دايموند', s: 'كراسي جلد بتتمدد بالكامل', p: 15.0, t: [['6:45', 'مساءً', 1], ['9:30', 'مساءً', 0]] },
  { k: 'STAR', a: 'ستار · خدمة كاملة على المقعد', n: 'ستار', s: 'خدمة كاملة على مقعدك', p: 20.0, t: [['7:30', 'مساءً', 1], ['10:30', 'مساءً', 0]] },
  { k: 'CINE BISTRO', a: 'سيني بيسترو · عشاء مع الفيلم', n: 'سيني بيسترو', s: 'عشاء على الطاولة مع الفيلم', p: 12.0, t: [['8:00', 'مساءً', 0]] },
];
const SNACKS = [
  { id: 'combo', c: 1, n: 'كومبو برايم', d: 'بوشار كبير ومشروبين', p: 8.9, img: IMG.combo },
  { id: 'burger', c: 2, n: 'برغر سموكي', d: 'لحم أنجوس، شيدر، صوص البيت', p: 5.75, img: IMG.burger },
  { id: 'popcorn', c: 2, n: 'بوشار كبير', d: 'مالح، كراميل، أو مكس', p: 3.5, img: IMG.popcorn },
  { id: 'drink', c: 3, n: 'مشروب غازي كبير', d: 'بيبسي، سفن أب، أو ميرندا', p: 2.25, img: IMG.drink },
];
const VISIT = [
  { img: 'g/hall.jpg', t: 'القاعة', s: 'كراسي مخمل، ليزر RGB و Dolby Atmos' },
  { img: 'g/corridor.jpg', t: 'ممر القاعات', s: 'الطابق الثاني · القاعات 1 لـ 9' },
  { img: 'g/snacks.jpg', t: 'السناكس', s: 'اطلب من التطبيق واستلم بدون دور' },
];
const DAYS = ['اليوم', 'بكرا', 'الخميس', 'الجمعة', 'السبت', 'الأحد', 'الإثنين'];
const S = { branch: 'العبدلي مول', movie: MOVIES[0], day: 0, f: 0, ti: 1, seats: [], snacks: {}, mode: 'pick', pay: 'apple', bal: 24.5, pts: 2450, usePts: false, ticket: null, lib: [], cat: 0 };
const mins = (m) => `${Math.floor(m / 60)}س ${m % 60}د`;
const poster = (m, cls = '', extra = '') => `<div class="poster ${cls}" style="background-image:url(${m.img});background-position:${m.pos || 'center'};${extra}"><div class="pt">${m.t}</div></div>`;

/* ---------------- navigation ---------------- */
const ROOTS = ['home', 'search', 'athome', 'tickets', 'profile'];
const stack = ['home'];
function show(id) {
  $$('.scr').forEach(s => {
    const sid = s.id.slice(4);
    if (sid === id) { s.classList.remove('back', 'fwd'); }
    else if (stack.includes(sid)) { s.classList.add('back'); s.classList.remove('fwd'); }
    else { s.classList.add('fwd'); s.classList.remove('back'); }
  });
  $('#tabbar').classList.toggle('hide', !ROOTS.includes(id));
  if (ROOTS.includes(id)) $$('#tabbar .t').forEach(t => t.classList.toggle('on', t.dataset.tab === id));
}
function push(id) { stack.push(id); show(id); $('#scr-' + id).querySelector('.scroll')?.scrollTo(0, 0); if (id === 'seats') setTimeout(relayout, 80); }
function pop() { stack.pop(); show(stack[stack.length - 1]); }
function tab(id) { stack.length = 0; stack.push(id); show(id); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-back]'); if (b) { pop(); return; }
  const t = e.target.closest('[data-tab]'); if (t) { tab(t.dataset.tab); }
});
function toast(m) { const t = $('#toast3'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); }
function sheet(id, on = true) { $('#sbg').classList.toggle('on', on); $$('.sheetx').forEach(s => s.classList.toggle('on', on && s.id === id)); }
$('#sbg').onclick = () => sheet(null, false);

/* ---------------- home ---------------- */
$('#heroes').innerHTML = NOW.map((m, i) => `<div class="hero" data-m="${i}" style="flex:none;width:calc(100% - 22px);margin:0;background-image:url(${m.img});background-position:${m.pos}">
  <div class="in"><div class="k">${i === 0 ? 'الأكثر حجزاً هالأسبوع' : 'يُعرض الآن'}</div><h2>${m.t}</h2><div class="m"><span class="age">${m.age}</span><span>${m.g}</span><span>·</span><span>${mins(m.d)}</span><span>·</span><span class="en">★ ${m.r}</span></div>
  <div class="bt"><button class="btn pri sm" data-open="${i}">احجز</button><button class="btn sm" style="background:rgba(255,255,255,.18)" data-trailer="${i}">الإعلان</button></div></div></div>`).join('');
$('#heroDots').innerHTML = NOW.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
$('#heroes').addEventListener('scroll', () => { const el = $('#heroes'); const i = Math.round(Math.abs(el.scrollLeft) / (el.clientWidth - 22)); $$('#heroDots i').forEach((d, k) => d.classList.toggle('on', k === i)); });
const card = (m) => `<div class="mcard" data-m="${MOVIES.indexOf(m)}">${poster(m)}<b>${m.t}</b><span>${m.g} · ${mins(m.d)}</span></div>`;
$('#nowRow').innerHTML = NOW.map(card).join('');
$('#gridAll').innerHTML = NOW.map(card).join('') + SOON.map(s => `<div class="mcard">${poster({ t: s.t, img: s.img })}<b>${s.t}</b><span>بالسينما ${s.m}</span></div>`).join('');
$('#soonRow').innerHTML = SOON.map(s => `<div class="mcard soon" data-soon="${s.t}">${poster({ t: s.t, img: s.img })}<b>${s.ar}</b><span>بالسينما ${s.m}</span><i class="wl">{{i:bell}} ذكّرني</i></div>`).join('');
$('#visitRow').innerHTML = VISIT.map((v, i) => `<div class="ph" data-v="${i}" style="flex:none;width:200px;height:240px;background-image:url(${v.img})"><div class="lb">${v.t}<span>${v.s}</span></div></div>`).join('');
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { e.stopPropagation(); openMovie(MOVIES[+o.dataset.open]); return; }
  const tr = e.target.closest('[data-trailer]'); if (tr) { e.stopPropagation(); play(MOVIES[+tr.dataset.trailer], true); return; }
  const m = e.target.closest('.mcard[data-m],.hero[data-m]'); if (m) { openMovie(MOVIES[+m.dataset.m]); return; }
  const v = e.target.closest('[data-v]'); if (v) photo(VISIT[+v.dataset.v]);
}, true);
$('#branchBtn').onclick = () => sheet('sheetBranch');
$$('#brList .cell').forEach(c => c.onclick = () => { $$('#brList .cell').forEach(x => x.classList.toggle('on', x === c)); S.branch = c.dataset.b; $$('#brName,#sBranch,.sBr,#pBranch').forEach(e => e.textContent = S.branch); sheet(null, false); toast('صرت تشوف أوقات ' + S.branch); });
$('#bellBtn').onclick = () => toast('ما في إشعارات جديدة');
$$('#fChips div').forEach(c => c.onclick = () => $$('#fChips div').forEach(x => x.classList.toggle('on', x === c)));
function photo(v) { $('#pv2Img').style.backgroundImage = `url(${v.img})`; $('#pv2T').textContent = v.t; $('#pv2S').textContent = v.s; $('#pv2').classList.add('on'); }
$('#pv2X').onclick = () => $('#pv2').classList.remove('on');

/* ---------------- movie ---------------- */
function openMovie(m) {
  S.movie = m; S.f = 0; S.ti = 1; S.day = 0;
  $('#mBack').style.backgroundImage = `url(${m.img})`; $('#mBack').style.backgroundPosition = m.pos;
  $('#mTitle').textContent = m.ar; $('#mEn').textContent = m.t;
  $('#mMeta').innerHTML = `<span class="age">${m.age}</span><span>${m.g}</span><i class="dot"></i><span>${mins(m.d)}</span><i class="dot"></i><bdi style="color:var(--t1)">★ ${m.r}</bdi>`;
  $('#mSyn').textContent = m.syn;
  $('#mKv').innerHTML = `<span>الإخراج</span><b class="en" style="font-weight:500">${m.dir}</b><span>اللغة</span><b style="font-weight:500">${m.lang}</b><span>المدة</span><b style="font-weight:500">${mins(m.d)}</b><span>التصنيف</span><b style="font-weight:500">${m.age}</b>`;
  $('#mCast').innerHTML = m.cast.map(c => `<div><i>${c[0].split(' ').map(w => w[0]).join('')}</i><b>${c[0]}</b><span>${c[1]}</span></div>`).join('');
  $('#mScore').textContent = m.r;
  $('#mHomeOffer').querySelector('b').textContent = m.homeAvail ? `متوفر كمان ببرايم بالبيت بـ ${fmt(m.home)} د.أ` : 'بلّغني لما ينزل على برايم بالبيت';
  $('#mHomeOffer').querySelector('span').textContent = m.homeAvail ? 'شاهده 48 ساعة على أي شاشة' : 'بنص سعر التذكرة، بعد العرض بالصالات';
  $('#notifyTog').style.display = m.homeAvail ? 'none' : ''; $('#mHomeOffer').style.display = m.homeAvail ? '' : 'none';
  setPanel('times'); renderDates(); renderFmts(); push('movie');
}
$('#notifyTog').onclick = (e) => { e.stopPropagation(); e.target.classList.toggle('on'); if (e.target.classList.contains('on')) toast('رح نبلّغك أول ما ينزل'); };
$('#mHomeOffer').addEventListener('click', e => { if (S.movie.homeAvail) { e.stopPropagation(); openRent(S.movie); } }, true);
function setPanel(p) { $$('#mTabs div').forEach(d => d.classList.toggle('on', d.dataset.p === p)); $('#pTimes').style.display = p === 'times' ? '' : 'none'; $('#pInfo').style.display = p === 'info' ? '' : 'none'; $('#pRev').style.display = p === 'rev' ? '' : 'none'; }
$$('#mTabs div').forEach(d => d.onclick = () => setPanel(d.dataset.p));
function renderDates() {
  $('#dates').innerHTML = DAYS.map((d, i) => `<div class="${i === S.day ? 'on' : ''}" data-d="${i}"><small>${d}</small><b>${15 + i}</b></div>`).join('');
  $$('#dates div').forEach(el => el.onclick = () => { S.day = +el.dataset.d; renderDates(); });
}
function renderFmts() {
  $('#fmts').innerHTML = FMTS.map((f, i) => `<div class="fmt ${S.f === i ? 'cur' : ''}"><div class="h"><div><b>${f.n}</b><span>${f.s}</span></div><em><bdi>${fmt(f.p)}</bdi> د.أ</em></div>
    <div class="times">${f.t.map((t, j) => `<div class="${S.f === i && S.ti === j ? 'on' : ''} ${t[2] ? 'low' : ''}" data-f="${i}" data-t="${j}"><b>${t[0]}</b>${t[2] ? '<small>آخر المقاعد</small>' : ''}</div>`).join('')}</div></div>`).join('');
  $$('#fmts .times div').forEach(el => el.onclick = () => { S.f = +el.dataset.f; S.ti = +el.dataset.t; renderFmts(); });
  const f = FMTS[S.f]; $('#selInfo').textContent = `${DAYS[S.day]} · ${f.t[S.ti][0]} · ${f.n}`; $('#selPrice').textContent = fmt(f.p);
}
const curTime = () => FMTS[S.f].t[S.ti][0];
$('#trailerBtn').onclick = () => play(S.movie, true);
$('#watchBtn').onclick = (e) => { toast('انضاف لقائمتك'); };
$('#shareBtn').onclick = () => toast('انسخ الرابط وابعته لأصحابك');
$('#toSeats').onclick = () => { $('#sMovie').textContent = S.movie.ar; $('#sTime').textContent = curTime(); setPrice(FMTS[S.f].p); resetSeats(); push('seats'); };

/* ---------------- seats → snacks ---------------- */
window.APP = { seatsChosen(list) { S.seats = list.map(s => s.id); openSnacks(); } };
function openSnacks(fromTicket) {
  S.snacks = {}; S.snackOnly = !!fromTicket;
  $('#seatTag').textContent = S.seats[0] || ''; $('#modeSeat').style.display = S.seats.length ? '' : 'none';
  renderMenu(); push('snacks');
}
$$('#modeGrp .cell').forEach(c => c.onclick = () => { S.mode = c.dataset.m; $$('#modeGrp .cell').forEach(x => x.classList.toggle('on', x === c)); });
$$('#snCat div').forEach((c, i) => c.onclick = () => { S.cat = i; $$('#snCat div').forEach(x => x.classList.toggle('on', x === c)); renderMenu(); });
const snackTotal = () => SNACKS.reduce((a, s) => a + (S.snacks[s.id] || 0) * s.p, 0);
const tickets = () => S.snackOnly ? 0 : S.seats.length * FMTS[S.f].p;
function renderMenu() {
  $('#menuL').innerHTML = SNACKS.filter(s => !S.cat || s.c === S.cat).map(s => `<div class="item"><div class="im" style="background-image:url(${s.img})"></div><div class="tx"><b>${s.n}</b><span>${s.d}</span><em class="en">${fmt(s.p)} د.أ</em></div>
    ${S.snacks[s.id] ? `<div class="step"><i data-s="${s.id}" data-d="1">+</i><span>${S.snacks[s.id]}</span><i data-s="${s.id}" data-d="-1">−</i></div>` : `<div class="add" data-s="${s.id}" data-d="1">أضف</div>`}</div>`).join('');
  $$('#menuL [data-s]').forEach(i => i.onclick = () => { const k = i.dataset.s; S.snacks[k] = Math.max(0, (S.snacks[k] || 0) + +i.dataset.d); renderMenu(); });
  const n = Object.values(S.snacks).reduce((a, b) => a + b, 0);
  $('#snSummary').textContent = S.snackOnly ? `${n} صنف` : `${S.seats.length} تذكرة${n ? ` + ${n} سناك` : ''}`;
  $('#snTotal').textContent = fmt(tickets() + snackTotal());
}
$('#skipSn').onclick = () => { S.snacks = {}; if (S.snackOnly) pop(); else openCheckout(); };
$('#toPay').onclick = () => { if (S.snackOnly && !snackTotal()) { toast('اختار إشي من المنيو'); return; } openCheckout(); };
$('#addSnack').onclick = () => openSnacks(true);

/* ---------------- checkout ---------------- */
const ptsValue = () => Math.min(S.pts / 1000, (tickets() + snackTotal()) * 0.5); // 1000 pts = 1 JD
const total = () => Math.max(0, tickets() + snackTotal() - (S.usePts ? ptsValue() : 0));
function openCheckout() {
  const m = S.movie, f = FMTS[S.f];
  $('#coHead').innerHTML = S.snackOnly ? `<div class="ph" style="width:64px;height:64px;flex:none;border-radius:10px;background-image:url(${IMG.lobby})"></div><div><b style="font-size:16px">طلب سناكس</b><div class="sub">${S.branch} · استلام من الكاونتر</div></div>`
    : `<div style="width:64px;flex:none">${poster(m)}</div><div style="flex:1"><b class="en" style="font-size:17px;font-weight:600">${m.t}</b><div class="sub" style="margin-top:4px;line-height:1.6">${S.branch} · قاعة ${4 + S.f}<br>${DAYS[S.day]} ${15 + S.day} · <span class="en">${curTime()}</span> · ${f.a}<br>المقاعد <b class="en" style="color:var(--t1);font-weight:600">${S.seats.join(', ')}</b></div></div>`;
  renderLines(); renderPays(); push('checkout');
}
function renderLines() {
  const f = FMTS[S.f]; let h = '';
  if (!S.snackOnly) h += `<div class="row"><span>${S.seats.length} × تذكرة ${f.a}</span><b class="en">${fmt(tickets())}</b></div>`;
  SNACKS.forEach(s => { if (S.snacks[s.id]) h += `<div class="row"><span>${S.snacks[s.id]} × ${s.n}</span><b class="en">${fmt(S.snacks[s.id] * s.p)}</b></div>`; });
  if (snackTotal()) h += `<div class="row"><span class="sub">${S.mode === 'seat' && S.seats.length ? 'توصيل لمقعدك ' + S.seats[0] : 'استلام من الكاونتر'}</span><b class="en sub">مجاناً</b></div>`;
  if (S.usePts) h += `<div class="row"><span style="color:var(--gold)">نقاط برايم</span><b class="en" style="color:var(--gold)">−${fmt(ptsValue())}</b></div>`;
  h += `<div class="row tot"><span>المجموع</span><b class="en">${fmt(total())} د.أ</b></div>`;
  $('#coLines').innerHTML = h;
  $('#ptsTxt').innerHTML = `عندك <span class="en">${S.pts.toLocaleString('en-US')}</span> نقطة = <span class="en">${fmt(ptsValue())}</span> د.أ خصم`;
  $('#coTotal').textContent = fmt(total());
}
$('#ptsTog').onclick = () => { S.usePts = !S.usePts; $('#ptsTog').classList.toggle('on', S.usePts); renderLines(); renderPays(); };
$('#promoBtn').onclick = () => toast('الكود مش فعّال');
function renderPays() {
  const P = [
    { k: 'apple', bg: '#fff;color:#000', lo: 'Pay', n: 'Apple Pay', s: 'بوجهك أو ببصمتك' },
    { k: 'wallet', bg: 'var(--red)', lo: 'PRIME', n: 'محفظة برايم', s: `الرصيد <span class="en">${fmt(S.bal)}</span> د.أ` + (S.bal < total() ? ' · مش كافي' : '') },
    { k: 'visa', bg: '#1A1F71;color:#fff;font-style:italic', lo: 'VISA', n: 'Visa', s: 'البطاقة المحفوظة' },
    { k: 'cliq', bg: '#0A7D5A;color:#fff', lo: 'CliQ', n: 'CliQ', s: 'تحويل فوري من بنكك' },
  ];
  $('#payGrp').innerHTML = P.map(p => `<div class="cell ${S.pay === p.k ? 'on' : ''}" data-p="${p.k}"><div class="brandmark" style="background:${p.bg}">${p.lo}</div><div class="tx"><b>${p.n}</b><span>${p.s}</span></div><div class="radio"></div></div>`).join('');
  $$('#payGrp .cell').forEach(c => c.onclick = () => { if (c.dataset.p === 'wallet' && S.bal < total()) { toast('الرصيد مش كافي، اشحن من حسابي'); return; } S.pay = c.dataset.p; renderPays(); });
  $('#payBtn').innerHTML = S.pay === 'apple' ? `{{i:apple}} ادفع بـ Apple Pay` : `ادفع ${fmt(total())} د.أ`;
  $('#payBtn').className = 'btn ' + (S.pay === 'apple' ? 'wht' : 'pri');
}
$('#splitBtn').onclick = () => {
  $('#splitList').innerHTML = S.seats.map((s, i) => `<div class="cell" style="cursor:default"><div class="av" style="width:32px;height:32px;font-size:12px">${i ? '?' : 'م'}</div><div class="tx"><b>${i ? 'صاحبك ' + i : 'انت'}</b><span>مقعد <span class="en">${s}</span></span></div><span class="pill ${i ? '' : 'ok'}">${i ? 'بانتظار الدفع' : 'مدفوع'}</span></div>`).join('') || '<div class="cell">اختار أكثر من مقعد عشان تقسّم الدفع</div>';
  sheet('sheetSplit');
};
$('#splitSend').onclick = () => { sheet(null, false); toast('انبعث الرابط'); };
$('#payBtn').onclick = () => pay(() => makeTicket(), S.snackOnly ? 'طلبك جاهز باسمك على الكاونتر' : 'تذاكرك صارت بمحفظتك');
function pay(done, sub) {
  const t = total(); if (S.pay === 'wallet') S.bal -= t; if (S.usePts) { S.pts -= Math.round(ptsValue() * 1000); S.usePts = false; $('#ptsTog').classList.remove('on'); }
  S.pts += Math.round(t * 10);
  payScene(S.pay, t, !S.snackOnly, () => { done(); money(); });
}

/* ---------------- ticket ---------------- */
function qr(cv, seed = 7) { const c = cv.getContext('2d'); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; c.fillStyle = '#000';
  for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const f = (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20);
    if (f) { const fx = x > 20 ? x - 21 : x, fy = y > 20 ? y - 21 : y; if (fx == 0 || fx == 6 || fy == 0 || fy == 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5)) c.fillRect(x, y, 1, 1); } else if (r() < .48) c.fillRect(x, y, 1, 1); } }
function makeTicket() {
  if (S.snackOnly) { toast('طلبك جاهز باسمك على الكاونتر'); stack.length = 0; stack.push('ticket'); show('ticket'); return; }
  const m = S.movie, f = FMTS[S.f];
  S.ticket = { m, f, seats: [...S.seats], time: curTime(), day: S.day, branch: S.branch, ref: 'PR' + (884217 + Math.floor(Math.random() * 900)) };
  $('#pass').innerHTML = `<div class="top" style="background-image:url(${m.img});background-position:${m.pos}"><div class="t1"><b>${m.t}</b><span class="sub">${f.a} · ${mins(m.d)}</span></div></div>
    <div class="grid"><div><span>التاريخ</span><b>${DAYS[S.day]} ${15 + S.day}</b></div><div><span>الوقت</span><b class="en">${curTime()}</b></div><div><span>القاعة</span><b>${4 + S.f}</b></div>
    <div><span>الفرع</span><b>${S.branch}</b></div><div><span>المقاعد</span><b class="en">${S.seats.join(', ')}</b></div><div><span>المدفوع</span><b class="en">${fmt(total())}</b></div></div>
    <div class="perf"></div><div class="code"><div class="q"><canvas width="29" height="29" id="qr2"></canvas></div><small>${S.ticket.ref}</small><span class="cap" style="margin-top:4px">اعرضه على البوابة${snackTotal() ? ' وعلى كاونتر السناكس' : ''}</span></div>`;
  qr($('#qr2'), S.ticket.ref.length * 991);
  const steps = [
    { img: IMG.lobby, t: 'اللوبي · الطابق الأرضي', s: snackTotal() ? (S.mode === 'seat' ? 'طلبك بيوصلك عالمقعد، ما في داعي توقف.' : 'استلم طلبك من كاونتر POPCORN باسمك، بدون دور.') : 'الكاونتر قدامك إذا حبيت تاخد سناك.' },
    { img: IMG.floor2, t: 'اطلع عالطابق الثاني', s: 'بالدرج الكهربائي أو المصعد. صالة الانتظار على يمينك.' },
    { img: IMG.corridor, t: 'ممر القاعات', s: `اتبع إشارة Cinemas 4, 5 & 6. القاعة ${4 + S.f} قدامك.` },
    { img: IMG.hall, t: `القاعة ${4 + S.f} · المقعد ${S.seats[0]}`, s: 'انزل مع الدرج المضوّي. الموظف بيساعدك إذا احتجت.' },
  ];
  $('#route').innerHTML = steps.map((st, i) => `<div class="r" data-i="${i}"><div class="ln"><i>${i + 1}</i><u></u></div><div class="bx"><div class="im" style="background-image:url(${st.img})"></div><b>${st.t}</b><span>${st.s}</span></div></div>`).join('');
  $$('#route .r').forEach(r => r.onclick = () => photo(steps[+r.dataset.i]));
  renderTickets(); stack.length = 0; stack.push('ticket'); show('ticket'); $('#scr-ticket .scroll').scrollTo(0, 0);
}
$('#tkClose').onclick = () => tab('tickets');
function renderTickets() {
  const t = S.ticket;
  $('#tkUp').innerHTML = t ? `<div class="grp"><div class="rentrow" id="openTk"><div style="width:58px;flex:none">${poster(t.m)}</div><div class="tx"><b>${t.m.t}</b><span>${t.branch} · قاعة ${4 + FMTS.indexOf(t.f)}</span><span>${DAYS[t.day]} · <span class="en">${t.time}</span> · <span class="en">${t.seats.join(', ')}</span></span></div><span class="pill ok">جاهزة</span></div></div>`
    : `<div class="grp" style="margin:24px 16px 0;padding:22px 18px;text-align:center"><div style="font-size:17px;font-weight:600;margin-bottom:6px">لسا ما حجزت إشي</div><div class="sub" style="line-height:1.7;margin-bottom:16px">الليلة بالعبدلي: <span class="en">Sand Kingdom</span> الساعة <span class="en">7:15</span></div><button class="btn pri" id="tkEmptyGo">احجز الليلة</button><button class="btn" id="tkGang" style="margin-top:10px;background:rgba(255,255,255,.08)">جيب الشلة</button></div>`;
  $('#tkBadge').style.display = t ? 'grid' : 'none';
  const g = $('#tkEmptyGo'); if (g) g.onclick = () => quickBook(); const gg = $('#tkGang'); if (gg) gg.onclick = () => openGang();
  const o = $('#openTk'); if (o) o.onclick = () => { stack.length = 0; stack.push('ticket'); show('ticket'); };
}
$$('#tkSeg div').forEach((d, i) => d.onclick = () => { $$('#tkSeg div').forEach(x => x.classList.toggle('on', x === d)); $('#tkUp').style.display = i ? 'none' : ''; $('#tkPast').style.display = i ? '' : 'none'; });

/* ---------------- at home ---------------- */
const HOMES = MOVIES.filter(m => m.homeAvail);
function renderHome() {
  const h = HOMES[0];
  $('#ahHero').style.backgroundImage = `url(${h.img})`; $('#ahHero').style.backgroundPosition = h.pos;
  $('#ahTitle').textContent = h.ar; $('#ahEn').textContent = h.t;
  $('#ahMeta').innerHTML = `${h.g} · ${mins(h.d)} · <bdi>★ ${h.r}</bdi> · 48 ساعة`;
  const owned = S.lib.find(l => l.m === h);
  $('#ahRent').innerHTML = owned ? `{{i:play}} كمّل المشاهدة` : `استأجر · <bdi>${fmt(h.home)}</bdi> د.أ`;
  $('#ahRent').onclick = () => owned ? play(h) : openRent(h);
  $('#ahTrailer').onclick = () => play(h, true);
  const it = (m, extra = '') => `<div class="it" data-hm="${m.id}">${poster(m)}<b>${m.ar}</b>${extra}</div>`;
  const top = [...HOMES].sort((a, b) => b.r - a.r);
  const rows = [];
  if (S.lib.length) rows.push(`<div class="ahrow"><h3>كمّل المشاهدة</h3><div class="hs">${S.lib.map(l => it(l.m, `<span>باقي ${l.left} ساعة</span><div class="pr"><i style="width:${l.prog}%"></i></div>`)).join('')}</div></div>`);
  rows.push(`<div class="ahrow ahtop"><h3>الأكثر مشاهدة بالأردن هالأسبوع</h3><div class="hs">${top.map((m, i) => `<div class="it" data-hm="${m.id}"><span class="n">${i + 1}</span>${poster(m)}</div>`).join('')}</div></div>`);
  rows.push(`<div class="ahrow"><h3>جديد على برايم بالبيت</h3><div class="hs">${HOMES.map(m => it(m, `<span><bdi>${fmt(m.home)}</bdi> د.أ · 48 ساعة</span>`)).join('')}</div></div>`);
  rows.push(`<div class="ahrow"><h3>قريباً على برايم بالبيت</h3><div class="hs">${MOVIES.filter(m => !m.homeAvail).map(m => it(m, `<span class="soonp">بعد ما ينزل من الصالات</span>`)).join('')}</div></div>`);
  $('#ahRows').innerHTML = rows.join('');
  $$('#ahRows [data-hm]').forEach(r => r.onclick = () => { const m = MOVIES.find(x => x.id === r.dataset.hm); const o = S.lib.find(l => l.m === m); o ? play(m) : m.homeAvail ? openRent(m) : openMovie(m); });
}
let rentMovie = null, dev = 'phone';
function openRent(m) {
  rentMovie = m;
  $('#rentHead').innerHTML = `<div style="width:60px;flex:none">${poster(m)}</div><div><b class="en" style="font-size:16px;font-weight:600">${m.t}</b><div class="sub" style="margin-top:4px;line-height:1.6">${m.g} · ${mins(m.d)} · ${m.age}<br>سعر التذكرة <s class="en">${fmt(m.home * 2)}</s> · بالبيت <b class="en" style="color:var(--t1)">${fmt(m.home)}</b> د.أ</div></div>`;
  $('#rentPrice').textContent = fmt(m.home) + ' د.أ'; sheet('sheetRent');
}
$$('#devs div').forEach(d => d.onclick = () => { dev = d.dataset.d; $$('#devs div').forEach(x => x.classList.toggle('on', x === d));
  $('#devNote').textContent = { phone: 'بتقدر تنزّله وتحضره بدون نت خلال مدة الإيجار.', tv: 'افتح الفيلم بالتطبيق واكبس زر AirPlay أو Chromecast، وبيطلع على تلفزيونك.', pc: 'افتح prime.jo/tv عالكمبيوتر واكتب الكود اللي بيطلعلك بالتطبيق.' }[dev]; });
$('#rentPay').onclick = () => { sheet(null, false); const m = rentMovie;
  $('#paidS').textContent = 'الفيلم صار بمكتبتك لمدة 48 ساعة'; $('#paid2').classList.add('on'); S.pts += Math.round(m.home * 10);
  setTimeout(() => { $('#paid2').classList.remove('on'); S.lib.unshift({ m, left: 48, dev: { phone: 'هالموبايل', tv: 'التلفزيون', pc: 'الكمبيوتر' }[dev], prog: 0 }); renderHome(); money(); if (stack[stack.length - 1] !== 'athome') tab('athome'); play(m); }, 1500); };

/* ---------------- player ---------------- */
let pl = { t: 0, d: 0, on: true, h: null, ui: null };
function play(m, trailer) {
  $('#film').style.backgroundImage = `url(${m.img})`; $('#plTitle').textContent = (trailer ? 'Trailer · ' : '') + m.t;
  pl = { t: trailer ? 0 : 0, d: trailer ? 150 : m.d * 60, on: true, h: null, m, trailer };
  $('#player').classList.add('on'); $('#player').classList.remove('paused', 'hideui'); tick(); clearInterval(pl.h); pl.h = setInterval(() => { if (pl.on) { pl.t = Math.min(pl.d, pl.t + 1); tick(); } }, 1000);
  clearTimeout(pl.ui); pl.ui = setTimeout(() => $('#player').classList.add('hideui'), 2600);
}
const hms = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
function tick() { const p = pl.t / pl.d * 100; $('#plBar').style.width = p + '%'; $('#plKnob').style.left = p + '%'; $('#plCur').textContent = hms(pl.t); $('#plLeft').textContent = '-' + hms(pl.d - pl.t); }
$('#pp').onclick = (e) => { e.stopPropagation(); pl.on = !pl.on; $('#player').classList.toggle('paused', !pl.on); $('#ppIcon').innerHTML = pl.on ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>' : '<path d="M7 4l13 8-13 8z"/>'; };
$('#rew').onclick = (e) => { e.stopPropagation(); pl.t = Math.max(0, pl.t - 10); tick(); };
$('#fwd').onclick = (e) => { e.stopPropagation(); pl.t = Math.min(pl.d, pl.t + 10); tick(); };
$('#player').onclick = () => { const p = $('#player'); p.classList.toggle('hideui'); clearTimeout(pl.ui); if (!p.classList.contains('hideui')) pl.ui = setTimeout(() => p.classList.add('hideui'), 3000); };
$('#plClose').onclick = (e) => { e.stopPropagation(); clearInterval(pl.h); $('#player').classList.remove('on');
  const l = S.lib.find(x => x.m === pl.m); if (l && !pl.trailer) { l.prog = Math.max(l.prog, Math.round(pl.t / pl.d * 100) || 6); renderHome(); } };

/* ---------------- money / profile ---------------- */
function money() { const p = S.pts.toLocaleString('en-US'); $('#kPts').textContent = p; $('#kBal').textContent = fmt(S.bal); $('#pBal2').textContent = fmt(S.bal); }
$('#topupBtn').onclick = () => { S.bal += 10; money(); toast('انشحن 10 د.أ بمحفظتك بـ Apple Pay'); };


/* ================= cinematic layer ================= */
function fit(stage, box) { const r = box.getBoundingClientRect(); const k = Math.max(r.width / 1080, r.height / 1920);
  stage.style.transform = `translate(${(r.width - 1080 * k) / 2}px,${(r.height - 1920 * k) / 2}px) scale(${k})`; return { k, ox: (r.width - 1080 * k) / 2, oy: (r.height - 1920 * k) / 2, W: r.width, H: r.height }; }
function camTo(cam, f, px, py, s, fy = 0.42) { const sx = f.ox + px * f.k, sy = f.oy + py * f.k;
  cam.style.transformOrigin = `${sx}px ${sy}px`; cam.style.transform = `translate(${f.W / 2 - sx}px,${f.H * fy - sy}px) scale(${s})`; }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
/* ---- intro: walking into the lobby, neon lights up one by one ---- */
let introSkip = false;

async function intro() {
  const box = $('#intro'), cam = $('#iCam');
  await Promise.all([...$$('#iStage img')].map(i => i.decode ? i.decode().catch(() => {}) : 0));
  document.body.classList.add('ready');
  const f = fit($('#iStage'), box);
  cam.style.transition = 'none'; camTo(cam, f, 540, 900, 1.0, 0.47);
  await wait(60); $('#iFade').style.opacity = 0;
  cam.style.transition = 'transform 6.5s cubic-bezier(.25,.1,.25,1)'; camTo(cam, f, 540, 930, 1.16, 0.47);
  const order = ['snacks', 'popcorn', 'grill', 'bev'];
  for (let i = 0; i < order.length; i++) { await wait(i ? 380 : 900); if (introSkip) return; $$(`#iStage .sg[data-g="${order[i]}"]`).forEach(e => e.classList.add('on')); navigator.vibrate && navigator.vibrate(6); }
  for (const t of ['tv2', 'tv4', 'tv1', 'tv3']) { await wait(260); if (introSkip) return; $$(`#iStage .sg[data-g="${t}"]`).forEach(e => e.classList.add('tvon')); }
  await wait(700); $('#iOn').classList.add('show'); $('#iStreak').classList.add('go');
  await wait(500); box.classList.add('focus'); $('#iLogo').classList.add('show');
  await wait(900); $('#iTag').classList.add('show');
  await wait(1700); endIntro();
}
function endIntro() { introSkip = true; $('#intro').classList.add('done'); }
$('#iSkip').onclick = endIntro; $('#intro').addEventListener('click', e => { if (e.target.id !== 'iSkip' && $('#iLogo').classList.contains('show')) endIntro(); });

/* ---- perspective mapping for the menu screens above the counter ---- */
function adj(m){return[m[4]*m[8]-m[5]*m[7],m[2]*m[7]-m[1]*m[8],m[1]*m[5]-m[2]*m[4],m[5]*m[6]-m[3]*m[8],m[0]*m[8]-m[2]*m[6],m[2]*m[3]-m[0]*m[5],m[3]*m[7]-m[4]*m[6],m[1]*m[6]-m[0]*m[7],m[0]*m[4]-m[1]*m[3]]}
function mm(a,b){const c=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let s=0;for(let k=0;k<3;k++)s+=a[3*i+k]*b[3*k+j];c[3*i+j]=s}return c}
function mv(m,v){return[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]]}
function basis(p){const m=[p[0],p[2],p[4],p[1],p[3],p[5],1,1,1];const v=mv(adj(m),[p[6],p[7],1]);return mm(m,[v[0],0,0,0,v[1],0,0,0,v[2]])}
function quad(el,w,h,d){ // affine fit from TL,TR,BL (screens are almost flat-on)
  const a=(d[2]-d[0])/w,b=(d[3]-d[1])/w,c=(d[4]-d[0])/h,dd=(d[5]-d[1])/h;
  el.style.width=w+'px';el.style.height=h+'px';el.style.transform=`matrix(${a},${b},${c},${dd},${d[0]},${d[1]})`;}
quad($('#scr1'),252,158,[137,350,389,333,137,504,389,490]);
quad($('#scr2'),269,182,[391,311,660,300,391,489,660,479]);
quad($('#scr3'),301,200,[666,293,967,264,666,479,967,454]);

/* ---- pay at the counter ---- */
async function payScene(label, amount, hasTicket, done) {
  const sc = $('#payScene'), cam = $('#pCam'); sc.classList.add('on'); const f = fit($('#pStage'), sc);
  const items = SNACKS.filter(s => S.snacks[s.id]).map(s => `<div class="ln2"><span>${S.snacks[s.id]}× ${s.n}</span><b>${fmt(S.snacks[s.id] * s.p)}</b></div>`).join('');
  $('#scr1 .in').innerHTML = `<div class="mb"><h5>طلبك</h5>${hasTicket ? `<div class="ln2"><span>${S.seats.length}× تذكرة</span><b>${fmt(tickets())}</b></div>` : ''}${items || '<div class="ln2"><span>بدون سناكس</span></div>'}</div>`;
  $('#scr2 .in').innerHTML = hasTicket ? `<div style="display:flex;height:100%"><div style="width:42%;background:url(${S.movie.img}) ${S.movie.pos}/cover"></div><div class="mb" style="flex:1"><h5 style="font-family:Inter;letter-spacing:.1em;direction:ltr;text-align:right">${S.movie.t.toUpperCase()}</h5><div class="ln2"><span>قاعة ${4 + S.f}</span><b>${curTime()}</b></div><div class="ln2"><span>المقاعد</span><b>${S.seats.join(' ')}</b></div></div></div>`
    : `<div class="mb" style="align-items:center;text-align:center"><h5>PRIME SNACKS</h5><div class="ln2" style="justify-content:center">استلام بدون دور</div></div>`;
  $('#scr3 .in').innerHTML = `<div class="mb"><h5>المجموع</h5><div class="big">${fmt(amount)}</div><div class="ln2" style="margin-top:8px"><span id="scr3s">بانتظار الدفع…</span></div></div>`;
  ['#scr1', '#scr2', '#scr3'].forEach(s => $(s).classList.remove('pwr', 'fl'));
  $('#tkt').className = 'tkt'; $('#tkHint').classList.remove('on'); $('#pCap').classList.remove('on');
  cam.style.transition = 'none'; cam.style.filter = 'blur(8px) brightness(.6)'; camTo(cam, f, 556, 550, 2.1, 0.42);
  await wait(80); cam.style.transition = ''; cam.style.filter = 'none'; camTo(cam, f, 545, 560, 1.18, 0.40);
  await wait(900); for (const s of ['#scr1', '#scr2', '#scr3']) { $(s).classList.add('fl', 'pwr'); navigator.vibrate && navigator.vibrate(5); await wait(200); }
  $('#pCap').classList.add('on');
  await wait(600); $('#aAmt').textContent = fmt(amount) + ' JOD'; $('#aRing').className = 'ring'; $('#aTxt').textContent = label === 'apple' ? 'انقر مرتين على الزر الجانبي للدفع' : 'جاري الدفع…';
  $('#aPay').querySelector('.side').style.display = label === 'apple' ? '' : 'none'; $('#aPay').classList.add('on');
  await wait(1500); $('#aTxt').textContent = 'Face ID'; await wait(900); $('#aRing').className = 'ring ok'; $('#aTxt').textContent = 'تم'; navigator.vibrate && navigator.vibrate([8, 40, 8]);
  await wait(800); $('#aPay').classList.remove('on'); $('#pCap').innerHTML = 'تم الدفع<span>' + (hasTicket ? 'تذكرتك بتطبع هسا' : 'طلبك جاهز باسمك على الكاونتر') + '</span>';
  $('#scr3s').innerHTML = '<span class="ok">✓ تم الدفع</span>'; $('#scr3').classList.add('flash');
  $('#pNeon').classList.remove('pulse'); $('#pGlow').classList.remove('pulse'); void $('#pNeon').offsetWidth; $('#pNeon').classList.add('pulse'); $('#pGlow').classList.add('pulse');
  camTo(cam, f, 545, 620, 1.3, 0.36);
  if (!hasTicket) { await wait(1800); sc.classList.remove('on'); $('#pCap').innerHTML = 'على كاونتر POPCORN<span>طلبك ظاهر على الشاشات</span>'; done(); return; }
  await wait(700);
  $('#tkMovie').innerHTML = `${S.movie.ar}<small>${S.movie.t}</small>`; $('#tkRef').textContent = 'PR' + (884217 + Math.floor(Math.random() * 900));
  $('#tkGrid').innerHTML = `<div><span>القاعة</span><b>${4 + S.f}</b></div><div><span>الوقت</span><b>${curTime()}</b></div><div><span>المقاعد</span><b>${S.seats.join(' ')}</b></div>`;
  cam.style.filter = 'blur(3px) brightness(.55)'; $('#tkt').classList.add('up');
  await wait(2000); $('#tkHint').classList.add('on');
  let finished = false; const finish = async () => { if (finished) return; finished = true; $('#tkHint').classList.remove('on'); $('#tkt').classList.add('torn'); navigator.vibrate && navigator.vibrate(15);
    await wait(450); $('#tkt').classList.add('fly'); await wait(700); sc.classList.remove('on'); cam.style.filter = 'none'; $('#pCap').innerHTML = 'على كاونتر POPCORN<span>طلبك ظاهر على الشاشات</span>'; done(); };
  let y0 = null; const t = $('#tkt');
  t.onpointerdown = e => { y0 = e.clientY; }; t.onpointermove = e => { if (y0 !== null && y0 - e.clientY > 40) finish(); }; t.onpointerup = () => { y0 = null; finish(); };
  setTimeout(finish, 5200);
}
$('#aCancel').onclick = () => {};

/* ---- route film ---- */
const ROUTE = () => [
  { img: IMG.lobby, kb: 'kb1', n: '01', t: 'ادخل اللوبي', s: snackTotal() ? 'طلبك جاهز على كاونتر POPCORN باسمك.' : 'الكاونتر قدامك إذا بدك سناك.' },
  { img: IMG.floor2, kb: 'kb2', n: '02', t: 'اطلع عالطابق الثاني', s: 'بالدرج الكهربائي. صالة الانتظار على يمينك.' },
  { img: IMG.corridor, kb: 'kb3', n: '03', t: 'اتبع إشارة Cinemas 4, 5 & 6', s: `القاعة ${4 + S.f} بآخر الممر.` },
  { img: IMG.hall, kb: 'kb4', n: '04', t: `مقعدك ${S.seats[0] || ''}`, s: 'انزل مع الدرج المضوّي واستمتع بالفيلم.' },
];
let fTimer = null, fIdx = 0, fSteps = [];
function film() { fSteps = ROUTE(); fIdx = -1; $('#f2bars').innerHTML = fSteps.map(() => '<i><u></u></i>').join(''); $('#film2').classList.add('on'); nextShot(); }
function nextShot() {
  clearTimeout(fTimer); fIdx++; if (fIdx >= fSteps.length) { closeFilm(); return; }
  const st = fSteps[fIdx], a = fIdx % 2 ? $('#f2b') : $('#f2a'), b = fIdx % 2 ? $('#f2a') : $('#f2b');
  a.style.backgroundImage = `url(${st.img})`; a.style.setProperty('--kb', st.kb); a.classList.remove('kb'); void a.offsetWidth; a.classList.add('on', 'kb'); b.classList.remove('on');
  $('#f2cap').classList.add('hide'); setTimeout(() => { $('#f2cap').innerHTML = `<small dir="ltr">${st.n} / 0${fSteps.length}</small><b>${st.t}</b><span>${st.s}</span>`; $('#f2cap').classList.remove('hide'); }, 450);
  $$('#f2bars i u').forEach((u, i) => { u.style.transition = 'none'; u.style.width = i < fIdx ? '100%' : '0'; });
  const u = $$('#f2bars i u')[fIdx]; void u.offsetWidth; u.style.transition = 'width 4s linear'; u.style.width = '100%';
  fTimer = setTimeout(nextShot, 4000);
}
function closeFilm() { clearTimeout(fTimer); $('#film2').classList.remove('on'); }
$('#film2').addEventListener('click', e => { if (e.target.closest('#f2x')) closeFilm(); else nextShot(); });
$('#playRoute').onclick = film;

/* ---------------- boot ---------------- */
renderHome(); renderTickets(); money();

/* ===== walk-through: the app is the cinema ===== */
const J = n => `j/${n}.jpg`;
const W = {
  facade: { img: 'p01', loc: 'العبدلي مول', sub: 'PRIME CINEMAS · الطابق الأرضي', hint: 'اكبس عالباب وادخل',
    spots: [{ x: 50, y: 80, t: 'ادخل السينما', go: 'doors', main: 1 }] },
  doors: { img: 'p02', loc: 'المدخل', sub: 'أهلاً فيك ببرايم', auto: ['lobby', 1700] },
  lobby: { img: 'p03', loc: 'اللوبي', sub: 'وين بدك تروح؟',
    spots: [{ x: 50, y: 43, t: 'الكاونتر · سناكس', go: 'counterWalk', main: 1 }, { x: 22, y: 58, t: 'شباك التذاكر', go: 'box' },
      { x: 78, y: 58, t: 'الاستراحة', go: 'lounge' }, { x: 50, y: 76, t: 'القاعات ↑', go: 'toEsc' }] },
  box: { img: 'p04', loc: 'شباك التذاكر', sub: 'BOX OFFICE', panel: 'box' },
  counterWalk: { img: '03', loc: 'الكاونتر', sub: 'SNACKS · POPCORN', auto: ['counter', 1500] },
  counter: { img: '04', loc: 'الكاونتر', sub: 'GRILL · BEVERAGES', panel: 'counter', spots: [{ x: 74, y: 40, t: 'شوف البوشار', go: 'popcorn' }] },
  popcorn: { img: 'p05', loc: 'آلة البوشار', sub: 'طازة هلأ', panel: 'counter' },
  lounge: { img: 'p06', loc: 'الاستراحة', sub: 'قعدة قبل الفيلم', spots: [{ x: 26, y: 46, t: 'جدار البوسترات', go: 'posters', main: 1 }] },
  posters: { img: 'p07', loc: 'جدار البوسترات', sub: 'قريباً ببرايم', panel: 'soon' },
  toEsc: { img: '01', loc: 'الدرج الكهربائي', sub: 'للطابق الثاني', spots: [{ x: 57, y: 47, t: 'اطلع للقاعات', go: 'esc', main: 1 }] },
  esc: { img: '06', loc: 'طالع…', sub: 'الطابق الثاني', auto: ['corridor', 2300], ride: 1 },
  corridor: { img: 'p10', loc: 'ممر القاعات', sub: 'الطابق الثاني', spots: [{ x: 31, y: 36, t: 'قاعة 3', go: 'hall3', main: 1 }, { x: 58, y: 58, t: 'كمّل للقاعة 4', go: 'hall4' }] },
  hall3: { img: 'p09', loc: 'قاعة 3', sub: 'Cinema 3', spots: [{ x: 76, y: 52, t: 'ادخل القاعة', go: 'hall', main: 1 }] },
  hall4: { img: 'p08', loc: 'قاعة 4', sub: 'Cinema 4', spots: [{ x: 86, y: 30, t: 'ادخل القاعة', go: 'hall', main: 1 }] },
  hall: { img: '07', loc: 'جوا القاعة', sub: 'اختار وين بدك تقعد', spots: [{ x: 50, y: 66, t: 'اختار مقعدك', go: '@seats', main: 1 }, { x: 50, y: 40, t: 'شوف الشاشة من الكرسي', go: 'seatView' }, { x: 22, y: 64, t: 'الصفوف ورا', go: 'hallBack' }] },
  hallBack: { img: '08', loc: 'الصفوف الخلفية', sub: 'منظر عام للقاعة', spots: [{ x: 50, y: 70, t: 'اختار مقعدك', go: '@seats', main: 1 }] },
  seatView: { img: '09', loc: 'من مقعدك', sub: 'هيك رح تشوف الشاشة', panel: 'seat' },
};
const wStack = []; let wCur = null, wBusy = false;
const wPre = new Set(); function pre(id) { const sc = W[id]; if (!sc || wPre.has(sc.img)) return; wPre.add(sc.img); const i = new Image(); i.src = J(sc.img); }
function wLayer(id) { const d = document.createElement('div'); d.className = 'wl'; d.innerHTML = `<img src="${J(W[id].img)}" alt="">`; return d; }
let wFrom = null;
async function walkTo(id, back) {
  if (wBusy || !W[id]) return; wBusy = true; const sc = W[id];
  $('#wSpots').classList.remove('on'); $('#wPanel').classList.remove('on'); $('#wHint').classList.remove('on');
  const st = $('#wStage'), old = st.lastElementChild, nl = wLayer(id);
  const ride = sc.ride || (wCur && W[wCur].ride);
  const o = wFrom || { x: 50, y: 55 }; wFrom = null;
  nl.style.opacity = 0; nl.style.transformOrigin = '50% 55%';
  nl.style.transform = back ? 'scale(1.25)' : `scale(${ride ? 1.35 : 1.22})`; nl.style.filter = 'blur(10px) brightness(1.2)';
  st.appendChild(nl); await new Promise(r => { const im = nl.querySelector('img'); im.complete ? r() : (im.onload = im.onerror = r); });
  nl.offsetWidth;
  const dur = ride ? 1900 : 1400;
  if (old) { old.classList.remove('idle'); old.style.transformOrigin = `${o.x}% ${o.y}%`;
    old.style.transition = `transform ${dur}ms cubic-bezier(.45,0,.7,.35), filter ${dur * .8}ms ease ${dur * .2}ms, opacity ${dur * .55}ms ease ${dur * .45}ms`;
    old.style.transform = back ? 'scale(.82)' : `scale(${ride ? 2.6 : 2.2})`; old.style.filter = 'blur(12px) brightness(1.15)'; old.style.opacity = 0; }
  nl.style.transition = `opacity ${dur * .55}ms ease ${old ? dur * .4 : 0}ms, transform ${dur * 1.1}ms cubic-bezier(.15,.65,.25,1) ${old ? dur * .35 : 0}ms, filter ${dur * .6}ms ease ${old ? dur * .4 : 0}ms`;
  nl.style.opacity = 1; nl.style.transform = 'scale(1)'; nl.style.filter = 'none';
  // footsteps: small vertical bob of the whole camera while walking
  if (old && !back) { const bob = [0, -6, 0, -6, 0]; bob.forEach((v, i) => setTimeout(() => $('#walk').style.setProperty('--bob', v + 'px'), i * dur / 5)); }
  navigator.vibrate && navigator.vibrate(ride ? [6, 120, 6] : [6, 180, 6]);
  if (!back && wCur && !W[wCur].auto) wStack.push(wCur);
  wCur = id; $('#wLoc').textContent = sc.loc; $('#wSub').textContent = sc.sub || '';
  $('#wBack').classList.toggle('on', wStack.length > 0);
  await wait(old ? dur * 1.35 : dur);
  if (old) old.remove(); nl.classList.add('idle'); wBusy = false;
  (sc.spots || []).forEach(s => s.go[0] !== '@' && pre(s.go)); if (sc.auto) pre(sc.auto[0]);
  $('#wSpots').innerHTML = (sc.spots || []).map((s, i) => `<div class="spot ${s.main ? 'main' : ''}" style="left:${(-9 + s.x * 1.18).toFixed(1)}%;top:${(-9 + s.y * 1.18).toFixed(1)}%" data-i="${i}"><div class="lb">${s.t}</div><div class="dot"></div></div>`).join('');
  $('#wSpots').classList.add('on');
  if (sc.hint) { $('#wHint').textContent = sc.hint; $('#wHint').classList.add('on'); }
  if (!sc.auto && !sc.panel && !lookShown) { lookShown = true; $('#wLook').classList.add('on'); setTimeout(() => $('#wLook').classList.remove('on'), 3500); }
  if (sc.panel) wPanel(sc.panel);
  if (sc.auto) { await wait(Math.max(300, sc.auto[1] - 900)); if (wCur === id) walkTo(sc.auto[0]); }
}
let lookShown = false;
/* look around: drag + gyroscope pan the camera; spots move with it */
const look = { x: 0, y: 0, tx: 0, ty: 0, drag: null };
function setLook(x, y) { const W_ = innerWidth * .085, H_ = innerHeight * .06; look.x = Math.max(-W_, Math.min(W_, x)); look.y = Math.max(-H_, Math.min(H_, y));
  const w = $('#walk'); w.style.setProperty('--px', look.x + 'px'); w.style.setProperty('--py', look.y + 'px');
  $('#wSpots').style.transform = `translate3d(${look.x}px,${look.y}px,0)`; }
$('#walk').addEventListener('pointerdown', e => { if (e.target.closest('.spot,.wpanel,.wbtn')) return; look.drag = { x: e.clientX, y: e.clientY, lx: look.x, ly: look.y }; });
addEventListener('pointermove', e => { if (!look.drag) return; setLook(look.drag.lx + (e.clientX - look.drag.x) * .6, look.drag.ly + (e.clientY - look.drag.y) * .4); });
addEventListener('pointerup', () => { look.drag = null; });
let gyroOn = false;
function startGyro() { if (gyroOn) return; const go = () => { gyroOn = true; let b0 = null, g0 = null;
    addEventListener('deviceorientation', e => { if (look.drag || !$('#walk').classList.contains('on') || e.gamma == null) return; if (b0 === null) { b0 = e.beta; g0 = e.gamma; }
      setLook(-(e.gamma - g0) * 4, -(e.beta - b0) * 3); }); };
  if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then(r => r === 'granted' && go()).catch(() => {}); else go(); }
function wPanel(k) {
  const P = $('#wPanel'); let h = '';
  if (k === 'box') h = `<h4>شو بدك تحضر؟</h4><p>اختار الفيلم، وبعدها الوقت والمقعد</p><div class="row">${MOVIES.map((m, i) => `<div class="pc" data-m="${i}">${poster(m)}${m.ar}</div>`).join('')}</div>`;
  if (k === 'counter') h = `<h4>الكاونتر</h4><p>اطلب هلأ واستلم باسمك بدون دور، أو خليه يوصل لمقعدك</p><button class="go" data-a="snacks">اطلب من المنيو</button>`;
  if (k === 'soon') h = `<h4>قريباً ببرايم</h4><p>اكبس على فيلم عشان نذكّرك أول ما ينزل</p><div class="row">${SOON.map(m => `<div class="pc" data-s="1">${poster({ ...m }, '', `filter:${m.f}`)}${m.m}</div>`).join('')}</div>`;
  if (k === 'seat') h = `<h4>${S.movie ? S.movie.ar : 'هاد منظرك من الصف F'}</h4><p>حابب تقعد هون؟</p><button class="go" data-a="seats">احجز مقعدك</button><button class="go ghost" data-a="back">ارجع</button>`;
  P.innerHTML = h; setTimeout(() => P.classList.add('on'), 250);
}
function walkGoSeats() { if (!S.movie) { wPanel('box'); toast('اختار الفيلم أول'); return; } closeWalk(); $('#toSeats').click(); }
function openWalk(start = 'facade') {
  setLook(0, 0); $('#wStage').innerHTML = ''; wStack.length = 0; wCur = null; $('#walk').classList.add('on'); walkTo(start);
}
function closeWalk() { $('#walk').classList.remove('on'); $('#wPanel').classList.remove('on'); }
$('#wSpots').addEventListener('click', e => { const sp = e.target.closest('.spot'); if (!sp) return; const s = W[wCur].spots[+sp.dataset.i]; startGyro(); wFrom = { x: s.x, y: s.y };
  if (s.go === '@seats') walkGoSeats(); else walkTo(s.go); });
$('#wPanel').addEventListener('click', e => {
  const pc = e.target.closest('[data-m]'); if (pc) { const m = MOVIES[+pc.dataset.m]; closeWalk(); openMovie(m); return; }
  if (e.target.closest('[data-s]')) { toast('رح نذكّرك أول ما ينزل'); return; }
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
  if (a === 'snacks') { closeWalk(); openSnacks(true); } if (a === 'seats') walkGoSeats(); if (a === 'back') walkBack();
});
function walkBack() { if (wStack.length) walkTo(wStack.pop(), true); }
$('#wBack').onclick = walkBack;
$('#wSkip').onclick = closeWalk;
pre('facade'); pre('doors'); pre('lobby');

/* ===== home: cinematic scroll journey through Prime Abdali ===== */
const JR = [
  { img: 'p01', k: 'PRIME CINEMAS · ABDALI', h: 'السينما<br>بتستناك', p: 'أكبر سلسلة سينما بالأردن، من جوّا.', hint: 1 },
  { img: 'p02', k: 'WELCOME', h: 'تفضّل،<br>ادخل', p: 'كل إشي بتعمله بالسينما، صار بموبايلك.' },
  { img: 'p03', k: 'THE LOBBY', h: 'وين بدك<br>تروح اليوم؟', p: 'احجز، اطلب، وفوت على قاعتك بدون دور.' },
  { img: 'p07', k: 'NOW SHOWING', h: 'يُعرض الآن', p: 'اختار فيلمك من جدار البوسترات.', posters: 1 },
  { img: '04', k: 'THE COUNTER', h: 'اطلب قبل<br>ما توصل', p: 'بوشار طازة، وجبات، ومشروبات. استلم باسمك أو خليه يوصل لمقعدك.', cta: ['اطلب من المنيو', 'snacks'] },
  { img: '06', k: 'LEVEL 2', h: 'القاعات<br>فوق', p: 'الدرج الكهربائي بيطلعك لممر القاعات.' },
  { img: 'p10', k: 'THE HALLS', h: 'قاعتك<br>جاهزة', p: 'التطبيق بيدلّك عليها خطوة بخطوة يوم الفيلم.' },
  { img: '07', k: 'YOUR SEAT', h: 'شوف الشاشة<br>من كرسيك', p: 'قبل ما تحجز، اقعد وشوف المنظر من مكانك بالضبط.', cta: ['احجز الآن', 'book', 1] },
];
function buildJourney() {
  const j = $('#jour'), m = NOW[0];
  j.innerHTML = `<div class="hh" style="background-image:url(${m.img});background-position:${m.pos}"></div><div class="hhf"></div>
    <div class="hhc"><div class="hk">الليلة بالعبدلي · قاعة 4</div><h1>${m.ar}</h1><div class="hen">${m.t}</div>
      <div class="hm"><span class="age">${m.age}</span><span>${m.g}</span><span>${mins(m.d)}</span><bdi>★ ${m.r}</bdi></div>
      <div class="hb"><button class="btn pri" id="jBook">احجز · <bdi>7:15</bdi></button><button class="btn ghost" id="jTrailer">{{i:play}} الإعلان</button></div>
      <button class="hgang" id="jGang">{{i:users}} احجز مع الشلة، وكل واحد بيدفع حصته</button></div>`;
  $('#jBook').onclick = quickBook; $('#jGang').onclick = () => openGang(); $('#jTrailer').onclick = () => play(m, true);
}
buildJourney();
/* ===== quick book: tonight's best show, one tap ===== */
function quickBook() { const m = MOVIES[0]; openMovie(m); S.f = 0; S.ti = 1; setTimeout(() => $('#toSeats').click(), 450); }
/* ===== cinema mode: inside the hall ===== */
function cinemaMode(on) { const c = $('#cmode'); if (on) { const t = S.ticket || {}; $('#cmSeat').textContent = (t.seats || S.seats || []).join('، ') || 'F7'; $('#cmHall').textContent = 'قاعة 4 · ' + ((t.m || S.movie).t);
  c.classList.add('on'); navigator.vibrate && navigator.vibrate(8); } else c.classList.remove('on'); }
$('#cmExit').onclick = () => cinemaMode(false);
$('#cmBtn').onclick = () => cinemaMode(true);
$('#passCard').onclick = () => sheet('sheetPass');
$('#cmSnack').onclick = () => { cinemaMode(false); openSnacks(true); toast('رح يوصل لمقعدك بهدوء وقت الإعلانات'); };
/* ===== Prime Pass subscription ===== */
$$('[data-pass]').forEach(b => b.onclick = () => { $$('#passPlans .plan').forEach(x => x.classList.toggle('on', x === b)); });
$('#passGo').onclick = () => { const p = $('#passPlans .plan.on'); sheet(null, false); toast(`اشتركت بـ ${p.dataset.pass} (تجريبي)`); };


intro();
window.__a = { cinemaMode, quickBook, openWalk, walkTo, closeWalk, film, payScene, endIntro, openMovie: i => openMovie(MOVIES[i]), tab, push, S, openCheckout, openRent: i => openRent(MOVIES[i]), play: i => play(MOVIES[i]), sheet, toSeats: () => $('#toSeats').click() };

/* ---------------- جيب الشلة (group booking) ---------------- */
const GANG = { n: 4, paid: new Set(), timers: [] };
const NAMES = ['انت', 'صاحبك 1', 'صاحبك 2', 'صاحبك 3', 'صاحبك 4', 'صاحبك 5', 'صاحبك 6', 'صاحبك 7'];
function gangSeats(n) { const start = 10 - Math.floor(n / 2); return Array.from({ length: n }, (_, i) => 'H' + (start + i)); }
function renderGang() {
  const m = S.movie || MOVIES[0], price = FMTS[S.f || 0].p, seats = gangSeats(GANG.n);
  $('#gN').textContent = GANG.n;
  $('#gMovie').innerHTML = `<div class="ph" style="background-image:url(${m.img});background-position:${m.pos}"></div><div><b class="en">${m.t}</b><span>${S.branch} · الليلة <span class="en">7:15</span> · مقاعد <span class="en">${seats[0]}–${seats[seats.length - 1]}</span></span></div>`;
  $('#gList').innerHTML = seats.map((st, i) => `<div class="cell"><div class="av">${i ? i : 'م'}</div><div class="tx"><b>${NAMES[i]}</b><span>المقعد <span class="en">${st}</span></span></div><span class="gst ${i === 0 ? 'me' : GANG.paid.has(i) ? 'paid' : ''}">${i === 0 ? 'إنت' : GANG.paid.has(i) ? 'دفع ✓' : 'بانتظار الدفع'}</span></div>`).join('');
  $('#gShare').textContent = fmt(price) + ' د.أ';
}
function openGang() { GANG.paid.clear(); GANG.timers.forEach(clearTimeout); renderGang(); sheet('sheetGang'); }
$('#gMinus').onclick = () => { if (GANG.n > 2) { GANG.n--; renderGang(); } };
$('#gPlus').onclick = () => { if (GANG.n < 8) { GANG.n++; renderGang(); } };
$('#gSend').onclick = () => {
  const m = S.movie || MOVIES[0], seats = gangSeats(GANG.n);
  const txt = `يلا عالسينما 🎬\n${m.t} · برايم ${S.branch} · الليلة 7:15\nحجزتلك مقعد جنبنا (${seats.slice(1).join('، ')}). ادفع حصتك ${fmt(FMTS[S.f || 0].p)} د.أ من الرابط خلال 15 دقيقة:\nhttps://mohammadshaneek99-max.github.io/prime-app/`;
  const a = document.createElement('a'); a.href = 'https://wa.me/?text=' + encodeURIComponent(txt); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  toast('انبعثت الدعوة · بنستنى صحابك يدفعوا');
  for (let i = 1; i < GANG.n; i++) GANG.timers.push(setTimeout(() => { GANG.paid.add(i); renderGang(); navigator.vibrate && navigator.vibrate(8); if (GANG.paid.size === GANG.n - 1) toast('الشلة كاملة · التذاكر وصلت لكل واحد'); }, 1800 + i * 1500));
};
window.__a.openGang = openGang;

/* ---------------- Apple Wallet pass (demo) ---------------- */
$('#walletBtn').onclick = () => {
  const t = S.ticket; if (!t) return;
  $('#wPass').innerHTML = `<div class="wh"><span>PRIME</span><i>${t.branch.replace('مول', '').trim()}</i></div><div class="wm"><small>MOVIE</small><b>${t.m.t}</b></div>
    <div class="wg"><div><small>SEAT</small><b>${t.seats.join(', ')}</b></div><div><small>TIME</small><b>${t.time}</b></div><div><small>HALL</small><b>${4 + FMTS.indexOf(t.f)}</b></div></div><div class="wq"><canvas width="29" height="29" id="wqr"></canvas></div>`;
  qr($('#wqr'), t.ref.length * 991);
  $('#walletOv').classList.add('on'); navigator.vibrate && navigator.vibrate(10);
};
$('#wOk').onclick = () => { $('#walletOv').classList.remove('on'); toast('التذكرة صارت بالمحفظة'); };

/* =================== feature pack =================== */
const ov = (id, html) => { let o = $('#' + id); if (!o) { o = document.createElement('div'); o.id = id; o.className = 'fov'; $('#app').appendChild(o); } o.innerHTML = html; requestAnimationFrame(() => o.classList.add('on')); o.onclick = e => { if (e.target === o || e.target.closest('[data-x]')) o.classList.remove('on'); }; return o; };
const ICO = { x: '{{i:close}}' };

/* 4 — best seat */
(() => { const b = document.createElement('button'); b.className = 'bestseat'; b.id = 'bestSeat'; b.innerHTML = '{{i:star}} اختارلي أحسن مقعد';
  $('#scr-seats').appendChild(b); b.onclick = () => { const s = bestSeat(); if (s) toast('اخترنالك أحسن مقعد بنص القاعة'); }; })();

/* 5 — watchlist (remind me) */
const WL = new Set();
document.addEventListener('click', e => { const c = e.target.closest('.mcard.soon'); if (!c) return; const t = c.dataset.soon;
  WL.has(t) ? WL.delete(t) : WL.add(t); c.classList.toggle('on', WL.has(t)); c.querySelector('.wl').lastChild.textContent = WL.has(t) ? ' رح نذكّرك' : ' ذكّرني';
  toast(WL.has(t) ? 'أول ما يفتح الحجز بيوصلك إشعار' : 'لغينا التذكير'); });

/* 1 + 2 — lock screen live countdown + Apple Watch */
function liveDemo() { const t = S.ticket || { m: MOVIES[0], seats: ['H10'], time: '7:15' }; const hall = S.ticket ? 4 + FMTS.indexOf(S.ticket.f) : 4;
  ov('liveOv', `<div class="lock"><div class="lt1">الثلاثاء 15</div><div class="lt2"><bdi>6:42</bdi></div>
    <div class="la"><div class="lah"><b>PRIME</b><span>الفيلم بعد <bdi>33</bdi> دقيقة</span></div><div class="lab"><div><small>الفيلم</small><b><bdi>${t.m.t}</bdi></b></div><div><small>القاعة</small><b><bdi>${hall}</bdi></b></div><div><small>المقعد</small><b><bdi>${t.seats[0]}</bdi></b></div></div>
    <div class="lap"><i style="width:62%"></i></div><div class="lan">اطلع هلأ · الطريق 18 دقيقة بالسيارة</div></div>
    <div class="island"><span class="dot"></span><bdi>33:00</bdi></div></div>
    <div class="watch"><div class="wf"><b>PRIME</b><div class="wq"></div><span><bdi>${t.m.t}</bdi> · <bdi>${t.seats[0]}</bdi></span></div></div>
    <p class="fcap">قبل الفيلم بساعة بيظهر عدّاد على شاشة القفل وبالجزيرة فوق، والتذكرة بتوصل على ساعتك</p><button class="btn pri" data-x>تم</button>`); }

/* 8 — scan a poster with the camera */
function scanDemo() { const m = MOVIES[1];
  const o = ov('scanOv', `<div class="cam"><div class="camimg" style="background-image:url(${m.img})"></div><div class="frame"><i></i><i></i><i></i><i></i></div><div class="scanl"></div>
    <div class="scanres"><b>${m.ar}</b><span>الليلة: <bdi>5:00</bdi> · <bdi>8:30</bdi> · <bdi>11:15</bdi></span><div style="display:flex;gap:8px;margin-top:10px"><button class="btn pri sm" id="scBook">احجز</button><button class="btn sm ghost" id="scTr">الإعلان</button></div></div></div>
    <p class="fcap">وجّه الكاميرا على أي بوستر بالسينما أو بالشارع</p><button class="btn" data-x style="background:rgba(255,255,255,.1)">سكّر</button>`);
  setTimeout(() => o.classList.add('found'), 1600);
  $('#scBook').onclick = () => { o.classList.remove('on'); openMovie(m); }; $('#scTr').onclick = () => { o.classList.remove('on'); play(m, true); }; }

/* 9 — gift a movie night */
function giftDemo() { let v = 15;
  const o = ov('giftOv', `<div class="giftc"><div class="gcard"><b>PRIME</b><span>ليلة سينما</span><div class="gv"><bdi id="gV">15</bdi> د.أ</div><small>تذكرتين وبوشار كبير</small></div>
    <div class="gopts">${[10, 15, 25, 40].map(x => `<div data-v="${x}" class="${x === 15 ? 'on' : ''}"><bdi>${x}</bdi> د.أ</div>`).join('')}</div>
    <input id="gMsg" placeholder="اكتب رسالة قصيرة" value="كل عام وانت بخير، السهرة عليّ"></div>
    <button class="btn pri" id="gGo">{{i:share}} ابعتها على واتساب</button><button class="btn" data-x style="background:none;color:var(--t2)">إلغاء</button>`);
  $$('#giftOv .gopts div').forEach(d => d.onclick = () => { $$('#giftOv .gopts div').forEach(x => x.classList.toggle('on', x === d)); v = +d.dataset.v; $('#gV').textContent = v; });
  $('#gGo').onclick = () => { const a = document.createElement('a'); a.href = 'https://wa.me/?text=' + encodeURIComponent(`${$('#gMsg').value}\nهدية: ليلة سينما ببرايم بقيمة ${v} د.أ\nhttps://mohammadshaneek99-max.github.io/prime-app/`); a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove(); o.classList.remove('on'); toast('انبعتت الهدية'); }; }

/* 10 — your year at the cinema */
function wrapDemo() { const sl = [
    ['سنتك ببرايم', '<bdi>2026</bdi>', 'شو صار معك هالسنة بالسينما'],
    ['حضرت', '<bdi>23</bdi> فيلم', 'يعني تقريباً <bdi>52</bdi> ساعة قدام الشاشة'],
    ['نوعك المفضل', 'خيال علمي', 'وأكثر فيلم حضرته مرتين: المدار الأحمر'],
    ['أكلت', '<bdi>31</bdi> بوشار', 'وأكثر قاعة قعدت فيها: قاعة 4، المقعد H10'],
    ['انت من أول', '<bdi>5%</bdi>', 'من جمهور برايم بالأردن'] ];
  let i = 0; const o = ov('wrapOv', `<div class="wrap"><div class="wbar">${sl.map(() => '<i></i>').join('')}</div><div class="wsl" id="wSl"></div><div class="wbt"><button class="btn pri" id="wShare">{{i:share}} شارك على الستوري</button><button class="btn" data-x style="background:rgba(255,255,255,.12)">سكّر</button></div></div>`);
  const draw = () => { const [a, b, c] = sl[i]; $('#wSl').innerHTML = `<small>${a}</small><b>${b}</b><span>${c}</span>`; $$('#wrapOv .wbar i').forEach((x, k) => x.classList.toggle('on', k <= i)); $('#wSl').animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
  draw(); $('#wSl').onclick = () => { i = (i + 1) % sl.length; draw(); };
  $('#wShare').onclick = () => toast('جاهزة للمشاركة على إنستغرام'); }

/* 7 — Siri */
function siriDemo() { ov('siriOv', `<div class="siri"><div class="orb"></div><p>«يا سيري، احجزلي على برايم الليلة»</p><div class="sres"><b>${MOVIES[0].ar}</b><span>العبدلي · <bdi>7:15</bdi> · مقعد <bdi>H10</bdi> · <bdi>6.50</bdi> د.أ</span><button class="btn pri sm" id="siriOk">أكّد بـ Face ID</button></div></div>
  <p class="fcap">اختصار سيري بيحجز آخر قاعة ومقعد بتحبهم، بجملة وحدة</p><button class="btn" data-x style="background:rgba(255,255,255,.1)">سكّر</button>`);
  $('#siriOk').onclick = () => { $('#siriOv').classList.remove('on'); quickBook(); }; }

/* 12 — one app, three countries */
const COUNTRIES = { jo: { n: 'الأردن', brand: 'Prime Cinemas', cur: 'د.أ', br: ['العبدلي مول', 'البركة مول', 'إربد سيتي سنتر'] }, ae: { n: 'الإمارات', brand: 'Cinemacity', cur: 'د.إ', br: ['سيتي سنتر الزاهية', 'بي سكوير دبي', 'مركز المدينة'] }, lb: { n: 'لبنان', brand: 'Cinemacity', cur: '$', br: ['أسواق بيروت', 'سيتي مول الدورة'] } };
let CC = 'jo';
function countryDemo() { ov('ctyOv', `<div class="cty"><h4>وين انت؟</h4>${Object.entries(COUNTRIES).map(([k, c]) => `<div class="cel ${k === CC ? 'on' : ''}" data-c="${k}"><div><b>${c.n}</b><span><bdi>${c.brand}</bdi> · ${c.br.length} فروع</span></div><i></i></div>`).join('')}<p class="fcap" style="margin-top:12px">تطبيق واحد للمجموعة كلها: الفروع والعملة والأفلام بتتغير حسب البلد</p></div>`);
  $$('#ctyOv [data-c]').forEach(d => d.onclick = () => { setCountry(d.dataset.c); $('#ctyOv').classList.remove('on'); }); }
function setCountry(k) { const old = COUNTRIES[CC].cur, c = COUNTRIES[k]; CC = k; S.branch = c.br[0];
  const w = document.createTreeWalker($('#app'), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.nodeValue.includes(old)) n.nodeValue = n.nodeValue.split(old).join(c.cur); if (n.nodeValue.includes('العبدلي مول') && k !== 'jo') n.nodeValue = n.nodeValue.split('العبدلي مول').join(c.br[0]); }
  const bn = $('#brName'); if (bn) bn.textContent = c.br[0]; toast(`صرت على ${c.brand} ${c.n}`); }

/* 6 — membership tier & badges, entry list */
(() => { const host = $('#scr-profile .scroll'); const sec = document.createElement('div'); sec.innerHTML = `
  <div class="tier"><div class="trow"><div><small>عضويتك</small><b>ذهبي</b></div><div class="tnext"><bdi>4</bdi> أفلام وبتصير ألماسي</div></div><div class="tbar"><i style="width:72%"></i></div>
    <div class="badges">${[['10 أفلام رعب', '{{i:film}}'], ['أول عرض', '{{i:star}}'], ['ليالي الشلة', '{{i:users}}'], ['مدمن بوشار', '{{i:bag}}']].map(([t, i]) => `<div><span>${i}</span><small>${t}</small></div>`).join('')}</div>
    <div class="bday">{{i:gift}} هدية عيد ميلادك: بوشار وتذكرة مجانية بشهر 3</div></div>
  <div class="sec"><h3>جرّب</h3></div>
  <div class="grp">${[['wrap', 'سنتك ببرايم', 'ملخص سنتك بالسينما، جاهز للستوري', '{{i:star}}'], ['gift', 'اهدي ليلة سينما', 'بطاقة هدية بتنبعت على واتساب', '{{i:gift}}'], ['live', 'التذكرة على شاشة القفل والساعة', 'عدّاد قبل الفيلم، وتذكرة على Apple Watch', '{{i:bell}}'], ['scan', 'صوّر بوستر', 'وجّه الكاميرا على البوستر وبيطلعلك الإعلان والأوقات', '{{i:film}}'], ['siri', 'احجز بصوتك', 'اختصار سيري للحجز بجملة وحدة', '{{i:speaker}}'], ['cty', 'البلد', 'الأردن · الإمارات · لبنان', '{{i:globe}}'], ['tour', 'جولة العرض', 'جولة سريعة على أقوى الميزات', '{{i:playc}}']].map(([k, t, d, ic]) => `<div class="cell" data-f="${k}"><div class="ic">${ic}</div><div class="tx"><b>${t}</b><span>${d}</span></div>{{i:chev}}</div>`).join('')}</div>`;
  host.insertBefore(sec, host.children[2] || null);
  sec.addEventListener('click', e => { const f = e.target.closest('[data-f]')?.dataset.f; ({ wrap: wrapDemo, gift: giftDemo, live: liveDemo, scan: scanDemo, siri: siriDemo, cty: countryDemo, tour: startTour })[f]?.(); }); })();

/* demo tour for management */
const TOUR = [
  ['أول ما يفتح التطبيق: فيلم الليلة، وزر حجز واحد', () => { $('#tour') && 0; tab('home'); $('#homeScroll').scrollTo({ top: 0, behavior: 'smooth' }); }],
  ['الحجز بكبسة: بيفتح الفيلم وبيوصلك على الكراسي', () => quickBook()],
  ['ما بدك تختار؟ التطبيق بيختارلك أحسن مقعد', () => setTimeout(() => $('#bestSeat')?.click(), 300)],
  ['السناكس مع الحجز: استلام بدون دور، أو توصيل للمقعد', () => { $('#book')?.click(); }],
  ['الدفع بآبل باي أو محفظة برايم أو CliQ', () => { $('#toPay')?.click(); }],
  ['جيب الشلة: مقاعد جنب بعض، وكل واحد بيدفع حصته من واتساب', () => { tab('home'); openGang(); }],
  ['برايم بالبيت: استأجر الفيلم بعد الصالات، زي نتفليكس', () => { sheet(null, false); tab('athome'); }],
  ['قبل الفيلم: عدّاد على شاشة القفل، والتذكرة على الساعة', () => liveDemo()],
  ['آخر السنة: ملخص سنتك ببرايم، دعاية مجانية على السوشال', () => { $('#liveOv')?.classList.remove('on'); wrapDemo(); }],
  ['تطبيق واحد للأردن والإمارات ولبنان', () => { $('#wrapOv')?.classList.remove('on'); countryDemo(); }],
];
function startTour() { let i = 0; let bar = $('#tourBar'); if (!bar) { bar = document.createElement('div'); bar.id = 'tourBar'; document.body.appendChild(bar); }
  const go = () => { if (i >= TOUR.length) { bar.classList.remove('on'); $('#ctyOv')?.classList.remove('on'); tab('home'); toast('خلصت الجولة'); return; }
    const [t, f] = TOUR[i]; bar.innerHTML = `<span><bdi>${i + 1}/${TOUR.length}</bdi></span><b>${t}</b><button id="tNext">${i === TOUR.length - 1 ? 'خلص' : 'التالي'}</button><button id="tEnd">{{i:close}}</button>`;
    bar.classList.add('on'); f(); $('#tNext').onclick = () => { i++; go(); }; $('#tEnd').onclick = () => { i = TOUR.length; go(); }; };
  $$('.fov').forEach(o => o.classList.remove('on')); go(); }
Object.assign(window.__a, { liveDemo, scanDemo, giftDemo, wrapDemo, siriDemo, countryDemo, startTour, setCountry });
if (new URLSearchParams(location.search).has('tour')) setTimeout(startTour, 9000);

/* solid header on scroll for detail screens */
$$('.scr').forEach(sc => { const s = sc.querySelector('.scroll'), w = sc.querySelector('.wrap-top'); if (!s || !w) return;
  s.addEventListener('scroll', () => w.classList.toggle('solid', s.scrollTop > 280), { passive: true }); });
