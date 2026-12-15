import { resetSeats, setPrice, relayout } from './seat.js';
const IMG = window.IMG;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const fmt = (n) => n.toFixed(2);

/* ---------------- data ---------------- */
const MOVIES = [
  { id: 'sand', t: 'SAND KINGDOM', g: 'مغامرة · ملحمي', d: '2س 28د', age: 'PG-13', r: 8.6, img: IMG.art_desert, pos: '62% 50%',
    syn: 'وريث مملكة صحراوية منسية بيلاقي خريطة قديمة بتقوده لمدينة مدفونة تحت الرمال، وبيبلّش سباق ضد الوقت والعواصف قبل ما توصلها عصابة بتلاحقه.' },
  { id: 'orbit', t: 'RED ORBIT', g: 'خيال علمي · تشويق', d: '2س 12د', age: 'PG-13', r: 8.1, img: IMG.art_planet, pos: '50% 40%',
    syn: 'طاقم محطة فضائية بيستقبل إشارة من كوكب أحمر ما حدا وصله. القرار: يرجعوا عالأرض، ولا يغامروا ويكتشفوا مين بعتها.' },
  { id: 'neon', t: 'NEON TIDE', g: 'أكشن · جريمة', d: '1س 58د', age: '15+', r: 7.9, img: IMG.art_city, pos: '50% 50%',
    syn: 'سائق توصيل بالليل بيلاقي حاله بنص مطاردة بشوارع مدينة ما بتنام، ومعه طرد ما لازم يوصل لإيد حدا.' },
];
const SOON = [
  { t: 'THE LAST<br>SIGNAL', m: 'شهر 1', img: IMG.art_planet, f: 'hue-rotate(190deg) saturate(1.2)' },
  { t: 'IRON<br>HORIZON', m: 'شهر 2', img: IMG.art_desert, f: 'grayscale(.6) contrast(1.2) brightness(.8)' },
  { t: 'MIDNIGHT<br>RUN', m: 'شهر 3', img: IMG.art_city, f: 'hue-rotate(300deg)' },
  { t: 'GOLDEN<br>DUNES', m: 'شهر 3', img: IMG.art_desert, f: 'hue-rotate(-20deg) saturate(1.5)' },
];
const XPS = [
  { k: 'STANDARD', a: 'ستاندرد', p: 6.5, t: ['4:30', '7:15', '10:00'], c: '#ddd' },
  { k: 'PLUS', a: 'بلس · شاشة ليزر', p: 8.0, t: ['5:00', '8:30', '11:15'], c: '#ff6b6b' },
  { k: 'DIAMOND', a: 'دايموند · كراسي جلد', p: 15.0, t: ['6:45', '9:30'], c: '#F2D38B' },
];
const SNACKS = [
  { id: 'combo', n: 'كومبو برايم', d: 'بوشار كبير + مشروبين', p: 8.9, img: IMG.combo },
  { id: 'burger', n: 'برغر سموكي', d: 'أنجوس · شيدر · صوص', p: 5.75, img: IMG.burger },
  { id: 'popcorn', n: 'بوشار كبير', d: 'مالح أو كراميل', p: 3.5, img: IMG.popcorn },
  { id: 'drink', n: 'مشروب كبير', d: 'بارد مع ثلج', p: 2.25, img: IMG.drink },
];
const VISIT = [
  { img: IMG.lobby, t: 'اللوبي والكاونتر', s: 'الطابق الأرضي · سناكس وبوشار' },
  { img: IMG.floor2, t: 'الطابق الثاني', s: 'صالة الانتظار قبل القاعات' },
  { img: IMG.corridor, t: 'ممر القاعات', s: 'القاعات 4، 5 و6' },
  { img: IMG.hall, t: 'جوّا القاعة', s: 'كراسي مخمل وإضاءة سينما' },
  { img: IMG.diamond, t: 'دايموند', s: 'كراسي جلد بتتمدد بالكامل' },
];
const S = { branch: 'العبدلي مول', movie: MOVIES[0], day: 0, xp: 0, time: '7:15', seats: [], snacks: {}, mode: 'pick', pay: 'wallet', bal: 24.5, pts: 2450, ticket: null };

/* ---------------- navigation ---------------- */
const stack = ['home'];
const ROOTS = ['home', 'tickets', 'card', 'profile'];
function show(id, dir) {
  const next = $('#scr-' + id);
  $$('.scr').forEach(s => { if (s !== next) { s.classList.remove('off'); s.classList.add('back'); } });
  next.classList.remove('back', 'off');
  $('#tabs').classList.toggle('hide', !ROOTS.includes(id));
  next.querySelector('.scroll')?.scrollTo?.({ top: 0 });
}
function push(id) { stack.push(id); show(id); if (id === 'seats') setTimeout(relayout, 60); }
function pop() { stack.pop(); show(stack[stack.length - 1]); }
function tab(id) { stack.length = 0; stack.push(id); show(id); $$('#tabs .t').forEach(t => t.classList.toggle('on', t.dataset.tab === id)); }
$$('[data-back]').forEach(b => b.onclick = pop);
$$('#tabs .t').forEach(t => t.onclick = () => tab(t.dataset.tab));
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (!g) return;
  const v = g.dataset.go; if (v === 'card') tab('card'); else if (v === 'wallet') push('wallet'); else if (v === 'snackOnly') { S.seats = []; openSnacks(); } });
function toast(m) { const t = $('#toast2'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1700); }

/* ---------------- home ---------------- */
$('#now').innerHTML = MOVIES.map((m, i) => `<div class="mvc" data-m="${i}"><div class="po photo" style="background-image:url(${m.img});background-position:${m.pos}">
  <div class="rt chip2 glass"><span style="color:#F2D38B">★</span><b class="ltr">${m.r}</b></div><div class="ag">${m.age}</div>
  <div class="tt">${m.t.replace(' ', '<br>')}<small>${m.g.split(' · ')[0]}</small></div></div><div class="meta">${m.d} · ${m.g}</div></div>`).join('');
$$('#now .mvc').forEach(el => el.onclick = () => openMovie(MOVIES[+el.dataset.m]));
$('#soon').innerHTML = SOON.map(s => `<div class="s"><div class="po photo"><div style="position:absolute;inset:0;background:url(${s.img}) center/cover;filter:${s.f}"></div><div class="tt">${s.t}</div></div><p>${s.m}</p></div>`).join('');
$('#visit').innerHTML = VISIT.map((v, i) => `<div class="v photo" data-v="${i}" style="background-image:url(${v.img})"><div>${v.t}<span>${v.s}</span></div></div>`).join('');
$$('#visit .v').forEach(el => el.onclick = () => photo(VISIT[+el.dataset.v]));
$$('#branch div').forEach(d => d.onclick = () => { $$('#branch div').forEach(x => x.classList.remove('on')); d.classList.add('on'); S.branch = d.dataset.b; $$('#mBranch,#sBranch,.sBr,#pBranch').forEach(e => e.textContent = S.branch); toast('صرت تشوف أفلام ' + S.branch); });
function photo(v) { $('#pvImg').style.backgroundImage = `url(${v.img})`; $('#pvT').textContent = v.t; $('#pvS').textContent = v.s; $('#pv').classList.add('on'); }
$('#pvX').onclick = () => $('#pv').classList.remove('on');

/* ---------------- movie ---------------- */
const DAYS = ['اليوم', 'بكرا', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function openMovie(m) {
  S.movie = m; S.xp = 0; S.time = XPS[0].t[1];
  $('#mHero').style.backgroundImage = `url(${m.img})`; $('#mHero').style.backgroundPosition = m.pos;
  $('#mTitle').textContent = m.t; $('#mGenre').textContent = m.g + ' · مترجم';
  $('#mChips').innerHTML = `<span class="chip2 glass"><span style="color:#F2D38B">★</span><b class="ltr">${m.r}</b></span><span class="chip2 glass">${m.d}</span><span class="chip2" style="background:rgba(198,40,40,.3);border-color:#ff4b4b"><b class="ltr">${m.age}</b></span>`;
  $('#mSyn').textContent = m.syn;
  $('#days').innerHTML = DAYS.map((d, i) => `<div class="${i === S.day ? 'on' : ''}" data-d="${i}"><small>${d}</small><b>${15 + i}</b></div>`).join('');
  $$('#days div').forEach(el => el.onclick = () => { S.day = +el.dataset.d; $$('#days div').forEach(x => x.classList.toggle('on', x === el)); });
  renderTimes(); push('movie');
}
function renderTimes() {
  $('#xps').innerHTML = XPS.map((x, i) => `<div class="xp" ${x.k === 'DIAMOND' ? 'style="border-color:rgba(212,166,74,.3);background:rgba(212,166,74,.06)"' : ''}><div class="hd"><b style="color:${x.c}">${x.k}</b><span>${x.a} · <span class="ltr">${fmt(x.p)}</span> د.أ</span></div>
   <div class="times">${x.t.map(t => `<div class="${S.xp === i && S.time === t ? 'on' : ''}" data-x="${i}" data-t="${t}">${t}</div>`).join('')}</div></div>`).join('');
  $$('#xps .times div').forEach(el => el.onclick = () => { S.xp = +el.dataset.x; S.time = el.dataset.t; renderTimes(); });
  $('#toSeats').innerHTML = `اختار مقعدك · <span class="ltr">${S.time}</span> · ${XPS[S.xp].a.split(' · ')[0]}`;
}
$('#playBtn').onclick = () => toast('الإعلان بيشتغل هون بالنسخة الكاملة');
$('#toSeats').onclick = () => {
  $('#sMovie').textContent = S.movie.t; $('#sTime').textContent = S.time; setPrice(XPS[S.xp].p);
  resetSeats(); push('seats');
};

/* ---------------- seats → snacks ---------------- */
window.APP = { seatsChosen(list) { S.seats = list.map(s => s.id); openSnacks(); } };
function openSnacks() {
  S.snacks = {}; $('#seatTag').textContent = S.seats[0] || '';
  $('#mode').children[1].style.display = S.seats.length ? '' : 'none';
  renderMenu(); push('snacks');
}
$$('#mode div').forEach(d => d.onclick = () => { S.mode = d.dataset.m; $$('#mode div').forEach(x => x.classList.toggle('on', x === d)); });
function snackTotal() { return SNACKS.reduce((a, s) => a + (S.snacks[s.id] || 0) * s.p, 0); }
function renderMenu() {
  $('#menu').innerHTML = SNACKS.map(s => `<div class="it"><div class="im" style="background-image:radial-gradient(circle at 50% 62%,rgba(198,40,40,.35),transparent 70%),url(${s.img});background-size:cover,auto 92%;background-position:center,center 70%;background-repeat:no-repeat"></div>
   <b>${s.n}</b><small>${s.d}</small><div class="row"><div class="num">${fmt(s.p)} <small>د.أ</small></div>
   <div class="qty">${S.snacks[s.id] ? `<i class="m" data-s="${s.id}" data-d="-1">−</i><span>${S.snacks[s.id]}</span>` : ''}<i data-s="${s.id}" data-d="1">+</i></div></div></div>`).join('');
  $$('#menu .qty i').forEach(i => i.onclick = () => { const k = i.dataset.s; S.snacks[k] = Math.max(0, (S.snacks[k] || 0) + +i.dataset.d); renderMenu(); });
  $('#snTotal').textContent = fmt(snackTotal() + S.seats.length * XPS[S.xp].p);
}
$('#skip').onclick = () => { S.snacks = {}; openCheckout(); };
$('#toPay').onclick = () => { if (!S.seats.length && !snackTotal()) { toast('اختار إشي من المنيو'); return; } openCheckout(); };

/* ---------------- checkout ---------------- */
function total() { return S.seats.length * XPS[S.xp].p + snackTotal(); }
function openCheckout() {
  const m = S.movie, x = XPS[S.xp];
  $('#coPo').style.backgroundImage = `url(${S.seats.length ? m.img : IMG.lobby})`;
  $('#coTitle').textContent = S.seats.length ? m.t : 'PRIME SNACKS';
  $('#coInfo').innerHTML = S.seats.length ? `${S.branch} · قاعة 4 · ${DAYS[S.day]} <span class="ltr">${S.time}</span><br>المقاعد: <b class="ltr num">${S.seats.join(' · ')}</b>` : `${S.branch} · استلام من الكاونتر`;
  let lines = S.seats.length ? `<div class="ln"><span>${S.seats.length} × تذكرة ${x.a.split(' · ')[0]}</span><b class="ltr">${fmt(S.seats.length * x.p)}</b></div>` : '';
  SNACKS.forEach(s => { if (S.snacks[s.id]) lines += `<div class="ln"><span>${S.snacks[s.id]} × ${s.n}</span><b class="ltr">${fmt(S.snacks[s.id] * s.p)}</b></div>`; });
  if (snackTotal()) lines += `<div class="ln"><span class="mut">${S.mode === 'seat' && S.seats.length ? 'توصيل لمقعدك ' + S.seats[0] : 'استلام من كاونتر POPCORN بدون دور'}</span><b class="ltr">0.00</b></div>`;
  lines += `<div class="ln" style="font-weight:700"><span>المجموع</span><b class="ltr" style="font-size:20px">${fmt(total())}</b></div>`;
  $('#coLines').innerHTML = lines;
  $('#coPts').innerHTML = `◆ رح تكسب <b class="ltr">${Math.round(total() * 10)}</b> نقطة على بطاقة برايم`;
  $('#coTotal').textContent = fmt(total());
  renderPays(); push('checkout');
}
function renderPays() {
  const P = [
    { k: 'wallet', lo: '<b style="font-family:Mich;font-size:8px;letter-spacing:1px">PRIME</b>', bg: 'linear-gradient(135deg,#c62828,#5c0b0b)', n: 'محفظة برايم', s: `رصيدك ${fmt(S.bal)} د.أ` + (S.bal < total() ? ' · مش كافي' : '') },
    { k: 'apple', lo: ' Pay', bg: '#fff;color:#000', n: 'Apple Pay', s: 'بوجهك أو ببصمتك' },
    { k: 'visa', lo: 'VISA', bg: '#1a1f71;color:#fff;font-style:italic', n: 'Visa ••••', s: 'البطاقة المحفوظة' },
    { k: 'cliq', lo: 'CliQ', bg: '#0a7d5a;color:#fff', n: 'CliQ', s: 'تحويل فوري من بنكك' },
  ];
  if (S.pay === 'wallet' && S.bal < total()) S.pay = 'apple';
  $('#pays').innerHTML = P.map(p => `<div class="pay ${S.pay === p.k ? 'on' : ''}" data-p="${p.k}"><div class="lo" style="background:${p.bg}">${p.lo}</div><div class="tx"><b>${p.n}</b><span>${p.s}</span></div><div class="rd"></div></div>`).join('');
  $$('#pays .pay').forEach(el => el.onclick = () => { if (el.dataset.p === 'wallet' && S.bal < total()) { toast('رصيد المحفظة مش كافي، اشحن من حسابي'); return; } S.pay = el.dataset.p; renderPays(); });
  $('#payBtn').innerHTML = (S.pay === 'apple' ? ' ادفع بـ Apple Pay · ' : 'ادفع ') + `<span class="ltr">${fmt(total())}</span> د.أ`;
}
$('#payBtn').onclick = () => {
  if (S.pay === 'wallet') S.bal -= total(); S.pts += Math.round(total() * 10);
  $('#paid').classList.add('on'); navigator.vibrate && navigator.vibrate([10, 40, 10]);
  setTimeout(() => { $('#paid').classList.remove('on'); makeTicket(); }, 1600);
};

/* ---------------- ticket + journey ---------------- */
function qr(cv) { const c = cv.getContext('2d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; c.fillStyle = '#000';
  for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const f = (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20);
    if (f) { const fx = x > 20 ? x - 21 : x, fy = y > 20 ? y - 21 : y; if (fx == 0 || fx == 6 || fy == 0 || fy == 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5)) c.fillRect(x, y, 1, 1); } else if (r() < .48) c.fillRect(x, y, 1, 1); } }
function makeTicket() {
  const m = S.movie, x = XPS[S.xp], hasSeats = S.seats.length > 0, snacks = snackTotal() > 0;
  S.ticket = { m, x, seats: [...S.seats], time: S.time, day: S.day, branch: S.branch };
  $('#tix').innerHTML = `<div class="hd photo" style="background-image:url(${hasSeats ? m.img : IMG.lobby});background-position:${m.pos}"><div class="wm">PRIME</div><div class="nm">${hasSeats ? m.t : 'PRIME SNACKS'}</div></div>
    <div class="gr"><div><span>الفرع</span><b>${S.branch}</b></div><div><span>القاعة</span><b>${hasSeats ? '4 · ' + x.k : '—'}</b></div><div><span>الوقت</span><b>${DAYS[S.day]} <span class="ltr">${S.time}</span></b></div>
      <div style="grid-column:span 2"><span>المقاعد</span><b class="ltr num">${hasSeats ? S.seats.join(' · ') : '—'}</b></div><div><span>المدفوع</span><b><span class="ltr">${fmt(total())}</span> د.أ</b></div></div>
    <div class="cut"></div><div class="qr"><div class="code"><canvas width="29" height="29" id="qrc2"></canvas></div><p>رقم الحجز<b>PR-${884217 + Math.floor(Math.random() * 900)}</b>اعرض الرمز على البوابة${snacks ? '<br>وعلى كاونتر السناكس' : ''}</p></div>`;
  qr($('#qrc2'));
  $('#cd').innerHTML = hasSeats ? `<div><b>02</b><span>ساعة</span></div><div><b>14</b><span>دقيقة</span></div><div><b>${S.seats.length}</b><span>تذكرة</span></div>` : '';
  const steps = [];
  steps.push({ img: IMG.lobby, t: 'اللوبي · الطابق الأرضي', s: snacks ? (S.mode === 'seat' && hasSeats ? 'طلبك بيوصل لمقعدك، ما في داعي توقف عالدور.' : 'روح عكاونتر POPCORN، طلبك جاهز باسمك بدون دور.') : 'إذا بدك سناك، الكاونتر قدامك أول ما تفوت.' });
  if (hasSeats) {
    steps.push({ img: IMG.floor2, t: 'اطلع عالطابق الثاني', s: 'خذ الدرج الكهربائي أو المصعد. صالة الانتظار بالكنبايات الملونة على يمينك.' });
    steps.push({ img: IMG.corridor, t: 'ممر القاعات', s: 'امشي مع إشارة Cinemas 4, 5 & 6. القاعة 4 قدامك.' });
    steps.push({ img: IMG.hall, t: `القاعة 4 · مقعدك ${S.seats[0]}`, s: 'ادخل وانزل مع الدرج المضوّي، والموظف بيوصلك إذا احتجت.' });
  }
  $('#path').innerHTML = steps.map((st, i) => `<div class="st"><div class="dot">${i + 1}</div><div class="bx" data-i="${i}"><div class="ph photo" style="background-image:url(${st.img})"></div><div class="tx"><b>${st.t}</b><span>${st.s}</span></div></div></div>`).join('');
  $$('#path .bx').forEach(b => b.onclick = () => photo({ img: steps[+b.dataset.i].img, t: steps[+b.dataset.i].t, s: steps[+b.dataset.i].s }));
  renderTickets(); updateMoney();
  stack.length = 0; stack.push('ticket'); show('ticket');
}
$('#tkDone').onclick = () => tab('home'); $('#tkClose').onclick = () => tab('home');
function renderTickets() {
  const t = S.ticket;
  $('#tkList').innerHTML = t && t.seats.length ? `<div class="lt" id="openTk"><div class="po photo" style="background-image:url(${t.m.img});background-position:${t.m.pos}"></div><div class="tx"><b>${t.m.t}</b><span>${t.branch} · قاعة 4 · ${DAYS[t.day]} <span class="ltr">${t.time}</span></span><span>المقاعد: <b class="ltr num">${t.seats.join(' · ')}</b></span><span class="badge">جاهزة · اكبس لتفتح الـ QR</span></div></div>`
    : `<div class="empty">ما عندك تذاكر جاية.<br>اختار فيلم من الرئيسية واحجز مقعدك.</div>`;
  $('#tkBadge').style.display = t && t.seats.length ? 'grid' : 'none';
  const o = $('#openTk'); if (o) o.onclick = () => { stack.length = 0; stack.push('ticket'); show('ticket'); };
}

/* ---------------- money / wallet ---------------- */
let tu = 10;
$$('#amts div').forEach(d => d.onclick = () => { tu = +d.textContent; $$('#amts div').forEach(x => x.classList.toggle('on', x === d)); $('#tuAmt').textContent = tu; });
$('#topup').onclick = () => { S.bal += tu; $('#wTx').insertAdjacentHTML('afterbegin', `<div class="ln"><span>شحن رصيد · Apple Pay</span><b class="ltr" style="color:#3ddc84">+${fmt(tu)}</b></div>`); updateMoney(); toast(`انضاف ${tu} د.أ لمحفظتك ✓`); };
function updateMoney() { $$('#qBal').forEach(e => e.textContent = fmt(S.bal) + ' د.أ'); $('#pBal').textContent = fmt(S.bal); $('#wBal').textContent = fmt(S.bal);
  const p = S.pts.toLocaleString('en-US'); $('#qPts').textContent = p + ' نقطة'; $('#cPts').textContent = p; }

/* ---------------- boot ---------------- */
renderTickets(); updateMoney();
setTimeout(() => $('#splash').classList.add('done'), 1500);
window.__a = { openMovie: i => openMovie(MOVIES[i]), toSeats: () => $('#toSeats').click(), tab, push, S, openSnacks, openCheckout, photo, pick: id => window.__t.tap(id) };
