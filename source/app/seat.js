import * as THREE from 'three';

const DATA = window.HALLDATA;            // {W,H,rows,seats:[{id,row,num,ri,pb,side,px,pw,pos}]}
const PANOS = window.PANOS;              // {id: dataURL}
const $ = (s) => document.querySelector('#scr-seats ' + s) || document.querySelector(s);
const fmt = (n) => n.toFixed(2);
let PRICE = 6.5; export function setPrice(p){ PRICE = p; }

/* ---------------- seat state ---------------- */
let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const seats = DATA.seats.map(s => ({ ...s, taken: !PANOS[s.id] && rnd() < 0.38 }));
const byId = Object.fromEntries(seats.map(s => [s.id, s]));
const selected = new Set(); let focus = null;

/* ---------------- map (rendered overview + hotspots) ---------------- */
const map = $('#map'), stage = $('#stage');
$('#mapimg').src = window.OVERVIEW;
stage.style.width = DATA.W + 'px'; stage.style.height = DATA.H + 'px';
let cam = { s: 1, x: 0, y: 0 }, base = 1;
function apply() { stage.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${base * cam.s})`; }
function layout() { const r = map.getBoundingClientRect(); base = r.width / DATA.W; if (!focus) home(); apply(); }
function home() { const r = map.getBoundingClientRect(); const ys = seats.map(s => s.px[1]); const mid = (Math.min(...ys) + Math.max(...ys)) / 2; cam = clampCam({ s: 1.25, x: (r.width - DATA.W * base * 1.25) / 2, y: r.height * 0.5 - mid * base * 1.25 }); }
function clampCam(c) { const r = map.getBoundingClientRect(), k = base * c.s; c.x = Math.min(0, Math.max(r.width - DATA.W * k, c.x)); c.y = Math.min(r.height * 0.15, Math.max(r.height * 0.75 - DATA.H * k, c.y)); return c; }
function zoomTo(s, sc) { if (!sc) sc = Math.max(2, Math.min(4, 46 / (s.pw * base))); const r = map.getBoundingClientRect(), k = base * sc; cam = clampCam({ s: sc, x: r.width / 2 - s.px[0] * k, y: r.height * 0.42 - s.px[1] * k }); apply(); }
for (const s of seats) {
  const d = document.createElement('div'); d.className = 'seat'; s.el = d;
  const w = s.pw * 0.92, h = s.pw * 0.8;
  Object.assign(d.style, { left: (s.px[0] - w / 2) + 'px', top: (s.px[1] - h * 0.55) + 'px', width: w + 'px', height: h + 'px' });
  d.addEventListener('click', () => { if (!dragged) tap(s); });
  stage.appendChild(d);
}
// row letters at the left end of each row
for (const row of DATA.rows) {
  const r = seats.filter(s => s.row === row).sort((a, b) => a.px[0] - b.px[0]);
  const s = r[0]; const l = document.createElement('div'); l.className = 'rowlbl'; l.textContent = row;
  l.style.left = (s.px[0] - s.pw * 1.1) + 'px'; l.style.top = s.px[1] + 'px'; l.style.transform = `scale(${Math.max(0.7, s.pw / 60)})`; stage.appendChild(l);
}
function paint() { for (const s of seats) { s.el.classList.toggle('tk', s.taken); s.el.classList.toggle('sel', selected.has(s.id)); s.el.classList.toggle('focus', focus === s); } $('#count').textContent = selected.size; }
let drag = null, dragged = false;
map.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; dragged = false; });
window.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 6) { dragged = true; stage.classList.add('drag'); }
  if (dragged) { cam = clampCam({ s: cam.s, x: drag.cx + dx, y: drag.cy + dy }); apply(); } });
window.addEventListener('pointerup', () => { drag = null; stage.classList.remove('drag'); setTimeout(() => dragged = false, 0); });

function tap(s) {
  if (s.pw * base * cam.s < 30 && !selected.has(s.id)) { zoomTo(s, Math.min(4, 40 / (s.pw * base))); toast('هسا اكبس على الكرسي اللي بدك إياه'); return; }
  if (s.taken) { toast('هذا المقعد محجوز'); s.el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(0)' }], { duration: 240 }); return; }
  if (selected.has(s.id) && focus === s) { selected.delete(s.id); focus = null; paint(); home(); apply(); sheet(); return; }
  if (selected.size >= 6) { toast('أقصى إشي 6 مقاعد'); return; }
  selected.add(s.id); focus = s; paint(); zoomTo(s); sheet(); navigator.vibrate && navigator.vibrate(10);
}
const label = s => `الصف <b class="ltr">${s.row}</b> – مقعد <b class="ltr">${s.num}</b>`;
function quality(s) {
  const n = DATA.rows.length;
  if (s.ri >= 3 && s.ri <= 7 && s.pb >= 2) return ['منظر ممتاز · وسط القاعة', 'good'];
  if (s.ri <= 1) return ['قريب كثير من الشاشة', 'warn'];
  if (s.pb === 0) return ['زاوية جانبية جنب الحيط', 'warn'];
  if (s.ri >= n - 2) return ['منظر كامل للشاشة من ورا', 'good'];
  return ['منظر جيد جداً', 'good'];
}
function sheet() {
  const el = $('#sheet');
  if (!focus) { el.innerHTML = `<div class="hint"><div class="pulse"></div><div><b>اكبس على أي كرسي</b><span>واسحب لتتحرك بالقاعة</span></div></div>
    <div class="legend"><span><i class="lg av"></i>متاح</span><span><i class="lg tk"></i>محجوز</span><span><i class="lg sl"></i>اختيارك</span></div>`; return; }
  const [q, c] = quality(focus);
  el.innerHTML = `<div class="seatrow"><div><div class="sl">${label(focus)}</div><div class="q ${c}"><i></i>${q}</div></div><div class="price"><b class="ltr">${fmt(PRICE)}</b><span>دينار</span></div></div>
   <div class="chips">${[...selected].map(id => `<span class="c ${id === focus.id ? 'on' : ''}">${id}</span>`).join('')}</div>
   <div class="btns"><button class="b red" id="see">اقعد عالكرسي وشوف 360°</button><button class="b ghost" id="book">احجز · <span class="ltr">${fmt(selected.size * PRICE)}</span></button></div>`;
  $('#see').onclick = () => sit(focus); $('#book').onclick = openCheckout;
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1600); }

/* ---------------- 360 viewer ---------------- */
const view = $('#view'), canvas = $('#pano');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); const pcam = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
const geo = new THREE.SphereGeometry(10, 96, 64); geo.scale(-1, 1, 1);
const matA = new THREE.MeshBasicMaterial({ transparent: true, opacity: 1 }); const sphere = new THREE.Mesh(geo, matA); scene.add(sphere);
const matB = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }); const sphere2 = new THREE.Mesh(geo, matB); sphere2.scale.setScalar(0.98); scene.add(sphere2);
const loader = new THREE.TextureLoader(); const texCache = {};
function tex(id) { if (!texCache[id]) { const t = loader.load(PANOS[id]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); t.minFilter = THREE.LinearMipmapLinearFilter; texCache[id] = t; } return texCache[id]; }
function nearestPano(s) { // demo: seats without their own render borrow the closest rendered one
  if (PANOS[s.id]) return s.id; let best = null, bd = 1e9;
  for (const id in PANOS) { const o = byId[id]; const d = (o.pos[0] - s.pos[0]) ** 2 + (o.pos[1] - s.pos[1]) ** 2 * 1.5; if (d < bd) { bd = d; best = id; } } return best; }
let yaw = 0, pitch = -0.05, fov = 75, tgt = { yaw: 0, pitch: -0.05, fov: 75 }, cur = null, running = false;
function resize() { const r = view.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); pcam.aspect = r.width / r.height; pcam.updateProjectionMatrix(); }
window.addEventListener('resize', () => { resize(); layout(); });
function loop() {
  if (!running) return;
  yaw += (tgt.yaw - yaw) * 0.12; pitch += (tgt.pitch - pitch) * 0.12; fov += (tgt.fov - fov) * 0.08;
  // equirect: image centre (+Z after flip) faces the screen
  const d = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  pcam.fov = fov; pcam.updateProjectionMatrix(); pcam.lookAt(d);
  if (matB.opacity > 0 && fade) { matB.opacity = Math.min(1, matB.opacity + 0.06); if (matB.opacity >= 1) { matA.map = matB.map; matA.needsUpdate = true; matB.opacity = 0; fade = false; } }
  renderer.render(scene, pcam); requestAnimationFrame(loop);
}
let fade = false;
sphere.rotation.y = -Math.PI / 2; sphere2.rotation.y = -Math.PI / 2;
function sit(s) {
  zoomTo(s, 3.6);
  setTimeout(() => {
    cur = s; const id = nearestPano(s); matA.map = tex(id); matA.needsUpdate = true;
    yaw = 0; pitch = -0.9; fov = 105; tgt = { yaw: 0, pitch: -0.06, fov: 72 };   // "sitting down": look down at the seat then rise to the screen
    view.classList.add('on'); resize(); if (!running) { running = true; loop(); }
    fillView(s);
  }, 480);
}
function fillView(s) {
  $('#vSeat').innerHTML = label(s); const [q, c] = quality(s);
  $('#sheet2').innerHTML = `<div class="seatrow"><div><div class="sl">${label(s)}</div><div class="q ${c}"><i></i>${q}</div></div><div class="price"><b class="ltr">${fmt(PRICE)}</b><span>دينار</span></div></div>
    <div class="btns"><button class="b red" id="vBook">احجز هذا المقعد</button><button class="b ghost" id="vBack2">رجوع للقاعة</button></div>`;
  $('#vBook').onclick = () => { selected.add(s.id); openCheckout(); }; $('#vBack2').onclick = stand;
  const dot = $('#miniDot'); dot.style.left = (s.px[0] / DATA.W * 100) + '%'; dot.style.top = (s.px[1] / DATA.H * 100) + '%';
}
function stand() { tgt.pitch = -0.8; tgt.fov = 100; setTimeout(() => { view.classList.remove('on'); running = false; if (focus) zoomTo(focus); paint(); sheet(); }, 350); }
function neighbour(dir) {
  const row = seats.filter(x => x.row === cur.row && !x.taken).sort((a, b) => a.pos[0] - b.pos[0]); // right (−x) → left
  const n = row[row.indexOf(cur) - dir]; if (!n) { toast('ما في مقعد متاح بهالاتجاه'); return; }
  selected.delete(cur.id); selected.add(n.id); focus = n; cur = n;
  matB.map = tex(nearestPano(n)); matB.needsUpdate = true; matB.opacity = 0.01; fade = true;
  tgt.yaw += dir * 0.04; fillView(n);
}
$('#nR').onclick = () => neighbour(1); $('#nL').onclick = () => neighbour(-1); $('#vBack').onclick = stand;
// drag look-around with inertia + pinch zoom
let pd = null, pts = new Map();
canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); canvas.setPointerCapture(e.pointerId); pd = { x: e.clientX, y: e.clientY, yaw: tgt.yaw, pitch: tgt.pitch, f: tgt.fov, dist: null }; });
canvas.addEventListener('pointermove', e => {
  if (!pd) return; pts.set(e.pointerId, e);
  if (pts.size === 2) { const [a, b] = [...pts.values()]; const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (!pd.dist) pd.dist = dist; tgt.fov = Math.min(95, Math.max(35, pd.f * pd.dist / dist)); return; }
  const k = tgt.fov / 75 * 0.005;
  tgt.yaw = pd.yaw - (e.clientX - pd.x) * k; tgt.pitch = Math.max(-1.3, Math.min(1.3, pd.pitch + (e.clientY - pd.y) * k));
});
canvas.addEventListener('pointerup', e => { pts.delete(e.pointerId); if (!pts.size) pd = null; });
canvas.addEventListener('wheel', e => { tgt.fov = Math.min(95, Math.max(35, tgt.fov + e.deltaY * 0.05)); });
// gyroscope (iPhone asks once)
$('#gyro').onclick = async () => {
  try { if (DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission(); } catch (e) {}
  let y0 = null; window.addEventListener('deviceorientation', ev => { if (ev.alpha == null) return; if (y0 === null) y0 = ev.alpha;
    tgt.yaw = -THREE.MathUtils.degToRad(ev.alpha - y0); tgt.pitch = THREE.MathUtils.degToRad((ev.beta || 90) - 90) * 0.9; });
  $('#gyro').classList.add('on'); toast('حرّك الموبايل حواليك');
};

function openCheckout() { window.APP.seatsChosen([...selected].map(id => byId[id])); }
export function resetSeats() { selected.clear(); focus = null; view.classList.remove('on'); running = false; paint(); home(); apply(); sheet(); }
export function relayout() { layout(); }
$('#mapimg').onload = layout; layout(); paint(); sheet();
window.__t = { tap: id => tap(byId[id]), sit: id => sit(byId[id]), nb: d => neighbour(d), look: (y, p) => { tgt.yaw = y; tgt.pitch = p; } };
export function bestSeat() {
  const xs = seats.map(s => s.px[0]), ys = seats.map(s => s.px[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = Math.min(...ys) + (Math.max(...ys) - Math.min(...ys)) * 0.62;
  const free = seats.filter(s => !s.taken).sort((a, b) => Math.hypot(a.px[0] - cx, (a.px[1] - cy) * 1.4) - Math.hypot(b.px[0] - cx, (b.px[1] - cy) * 1.4));
  const f = free[0]; if (!f) return;
  tap(f); if (!selected.has(f.id)) setTimeout(() => tap(f), 420);
  return f;
}
