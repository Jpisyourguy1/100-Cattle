// The prairie: hand-drawn longhorn cattle, the opening stampede, and the live herd behind the game.
// (Brought over from the first version of 100 Cattle.)
{
/* =========================================================
   PRAIRIE: shared cattle drawing + scenery
   ========================================================= */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const HAZE = hex('#e9b98a');
const mix = (h, k) => { const c = hex(h); return `rgb(${c.map((v, i) => Math.round(v + (HAZE[i] - v) * k)).join(',')})`; };
function palette(z) {
  const k = (1 - z) * 0.62;
  return { hide: mix('#6e4424', k), mane: mix('#3a2312', k), head: mix('#2a180b', k), leg: mix('#24150a', k),
           horn: mix('#efe0bd', k), muz: mix('#4f3420', k) };
}
// Texas Longhorn coats: [hide, patches or null, legs/hooves]
const COATS = [['#7a4a2a', null, '#3a2414'], ['#9c5a32', null, '#4a2a16'], ['#2e2018', null, '#1a110a'],
               ['#eadfc6', '#5a3a22', '#4a3220'], ['#b06a3a', '#f1e6cf', '#4a2a16'], ['#eadfc6', '#9c5a32', '#4a3220']];
function drawCattle(cx, b) {
  const ph = b.ph, bob = -Math.abs(Math.sin(ph)) * 3.5, k = (1 - b.z) * 0.62;
  if (b.coat === undefined) b.coat = Math.floor(Math.random() * COATS.length);
  const [hideH, patchH, darkH] = COATS[b.coat], hide = mix(hideH, k), dark = mix(darkH, k);
  cx.save(); cx.translate(b.x, b.y); cx.scale(b.s, b.s);
  cx.lineCap = 'round'; cx.lineWidth = 5.5; cx.strokeStyle = dark;
  for (const [hx, o] of [[-30, Math.PI + .5], [-20, Math.PI], [16, .5], [26, 0]]) {   // legs
    const a = Math.sin(ph + o) * 0.6, hy = -22 + bob, L = 22;
    const kx = hx + Math.sin(a) * L * .55, ky = hy + Math.cos(a) * L * .55;
    const fx = kx + Math.sin(a * .4 - .2) * L * .5, fy = Math.min(0, ky + L * .5);
    cx.beginPath(); cx.moveTo(hx, hy); cx.lineTo(kx, ky); cx.lineTo(fx, fy); cx.stroke();
  }
  cx.translate(0, bob);
  cx.lineWidth = 2.5; cx.strokeStyle = dark;                                   // tail
  const tw = Math.sin(ph * 2) * 5;
  cx.beginPath(); cx.moveTo(-38, -40); cx.quadraticCurveTo(-48, -36 + tw, -47 + tw * .4, -20); cx.stroke();
  cx.fillStyle = dark; cx.beginPath(); cx.ellipse(-47 + tw * .4, -18, 3, 5, 0, 0, 6.29); cx.fill();
  cx.fillStyle = hide;                                                          // body + neck
  cx.beginPath(); cx.ellipse(-6, -36, 36, 15, 0, 0, 6.29); cx.fill();
  cx.beginPath(); cx.moveTo(18, -48); cx.quadraticCurveTo(34, -46, 42, -34); cx.lineTo(34, -24); cx.quadraticCurveTo(24, -24, 16, -26); cx.fill();
  if (patchH) {                                                                 // spots
    cx.save(); cx.beginPath(); cx.ellipse(-6, -36, 36, 15, 0, 0, 6.29); cx.clip();
    cx.fillStyle = mix(patchH, k);
    const sd = b.coat * 7;
    cx.beginPath(); cx.ellipse(-22 + sd % 9, -42, 11, 8, .4, 0, 6.29); cx.fill();
    cx.beginPath(); cx.ellipse(6 - sd % 5, -30, 9, 7, -.3, 0, 6.29); cx.fill();
    cx.beginPath(); cx.ellipse(-34, -30, 7, 6, 0, 0, 6.29); cx.fill();
    cx.restore();
  }
  cx.fillStyle = hide;                                                          // head, sloping down
  cx.beginPath(); cx.ellipse(44, -30, 12, 8, 0.65, 0, 6.29); cx.fill();
  cx.fillStyle = patchH ? mix(patchH, k) : dark;                                // muzzle
  cx.beginPath(); cx.ellipse(51, -22, 5.5, 5, 0.6, 0, 6.29); cx.fill();
  cx.fillStyle = dark; cx.beginPath(); cx.ellipse(35, -37, 6, 3, -0.5, 0, 6.29); cx.fill();   // ear
  if (b.you) { // red bandana
    cx.fillStyle = '#b3261e';
    cx.beginPath(); cx.moveTo(26, -44); cx.quadraticCurveTo(33, -36, 36, -26); cx.lineTo(31, -24); cx.quadraticCurveTo(28, -34, 21, -42); cx.fill();
    cx.beginPath(); cx.moveTo(32, -30); cx.lineTo(30, -14); cx.lineTo(37, -26); cx.closePath(); cx.fill();
  }
  cx.strokeStyle = mix('#efe0bd', k); cx.lineWidth = 3.2;                       // long horns
  cx.beginPath(); cx.moveTo(40, -38); cx.quadraticCurveTo(56, -40, 64, -52); cx.stroke();
  cx.beginPath(); cx.moveTo(38, -38); cx.quadraticCurveTo(24, -42, 16, -52); cx.stroke();
  if (b.z > 0.25) {                                                             // eye
    cx.fillStyle = '#fff6e0'; cx.beginPath(); cx.arc(45, -32, 3.2, 0, 6.29); cx.fill();
    cx.fillStyle = '#140b04'; cx.beginPath(); cx.arc(46.2, -32, 1.7, 0, 6.29); cx.fill();
  }
  cx.restore();
}
function scenery(cx, W, H, hz, scroll) {
  const sky = cx.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, '#e98f4f'); sky.addColorStop(.55, '#f4b46c'); sky.addColorStop(1, '#fbe0a8');
  cx.fillStyle = sky; cx.fillRect(0, 0, W, hz + 2);
  const sx = W * .74, sy = hz - H * .07, r = Math.min(W, H) * .11;
  const g = cx.createRadialGradient(sx, sy, r * .6, sx, sy, r * 2.6);
  g.addColorStop(0, 'rgba(255,240,200,.9)'); g.addColorStop(1, 'rgba(255,240,200,0)');
  cx.fillStyle = g; cx.fillRect(0, 0, W, hz);
  cx.fillStyle = '#fff1cf'; cx.beginPath(); cx.arc(sx, sy, r, 0, 6.29); cx.fill();
  const ridge = (col, base, amp, seed, flat, par) => {
    cx.fillStyle = col; cx.beginPath(); cx.moveTo(0, hz + 2);
    for (let x = 0; x <= W + 20; x += 20) {
      const u = (x + scroll * par) / Math.max(W, 700) * 1000;
      let y = Math.sin(u * .004 + seed) * amp + Math.sin(u * .011 + seed * 2) * amp * .4;
      if (flat) y = Math.max(y, -amp * .45) > amp * .3 ? -amp * 1.4 : y * .3;
      cx.lineTo(x, hz - base + y);
    }
    cx.lineTo(W, hz + 2); cx.fill();
  };
  ridge('#d9946a', H * .1, H * .045, 1.3, true, .03);
  ridge('#c47a52', H * .045, H * .02, 4.1, false, .08);
  const gr = cx.createLinearGradient(0, hz, 0, H);
  gr.addColorStop(0, '#d8b06a'); gr.addColorStop(.5, '#c4954e'); gr.addColorStop(1, '#a87a3c');
  cx.fillStyle = gr; cx.fillRect(0, hz, W, H - hz);
  cx.strokeStyle = 'rgba(120,84,36,.35)'; cx.lineWidth = 1.2;
  for (let i = 0; i < 70; i++) {
    const d = ((i * 59) % 100) / 100, y = hz + 6 + d * (H - hz);
    const x = (((i * 137.5 - scroll * (.3 + d)) % W) + W) % W;
    cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + 2, y - 6 - (y - hz) * .02); cx.stroke();
  }
}
function dustPuffs(cx, list) {
  for (const d of list) { cx.fillStyle = `rgba(222,186,128,${d.a})`; cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 6.29); cx.fill(); }
}
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.Prairie = { drawCattle, scenery, palette };

/* =========================================================
   STAGE: the live herd you run with during the game
   ========================================================= */
const st = document.getElementById('stage'), scv = document.getElementById('herd-cv'), sx = scv.getContext('2d');
let SW = 0, SH = 0, shz = 0, herd = [], sdust = [], scroll = 0, sraf = 0, slast = 0, shown = false;
let target = 100, display = 100;

function rnd(seed) { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; }
function buildHerd() {
  const r = rnd(4242);
  herd = Array.from({length: 100}, (_, i) => {
    // random spot inside an ellipse: u = across, z = depth
    const u = r() * 2 - 1, z = r();
    return {u, z, ph: r() * 6.28, f: 10 + r() * 4, w: r() * 6.28, c: palette(z), leaving: false, gone: false, vx: 0, x: 0, you: false};
  });
  const me = herd[0]; me.u = 0.12; me.z = 0.97; me.c = palette(me.z); me.you = true;
  herd.sort((a, b) => a.z - b.z);
}
function sizeStage() {
  herd.forEach(b => { b.x = b.y = b.s = 0; });
  const d = Math.min(devicePixelRatio || 1, 2);
  SW = st.clientWidth; SH = st.clientHeight; shz = SH * 0.42;
  scv.width = SW * d; scv.height = SH * d; sx.setTransform(d, 0, 0, d, 0, 0);
}
let spread = 1;
function place(b, t) {
  // a shrinking herd drifts to the front so it never hides behind the cards
  const zz = 1 - (1 - b.z) * spread;
  const ts = (0.3 + 0.6 * zz) * Math.min(SH, SW * 0.9) / 400, ty = shz + 12 + zz * (SH - shz - 18);
  b.s = b.s ? b.s + (ts - b.s) * 0.04 : ts;
  b.y = b.y ? b.y + (ty - b.y) * 0.04 : ty;
  const tx = SW * 0.5 + b.u * SW * 0.47 * spread + Math.sin(t * 0.9 + b.w) * 10;
  b.x = b.x ? b.x + (tx - b.x) * 0.06 : tx;
}
function sframe(now) {
  const dt = Math.min(.05, (now - slast) / 1000 || 0); slast = now;
  const t = now / 1000;
  if (!still) scroll += dt * 240;
  display += (target - display) * Math.min(1, dt * 4);
  document.getElementById('herd-n').textContent = Math.round(display);
  scenery(sx, SW, SH, shz, scroll);
  for (const d of sdust) { d.x -= 240 * dt * (.6 + d.z); d.y -= 6 * dt; d.r += 14 * dt * d.k; d.a -= dt * .7; }
  sdust = sdust.filter(d => d.a > 0);
  let di = 0; sdust.sort((a, b) => a.z - b.z);
  spread = 0.25 + 0.75 * Math.sqrt(herd.filter(h => !h.leaving).length / 100);
  for (const b of herd) {
    if (b.gone) continue;
    while (di < sdust.length && sdust[di].z <= b.z) dustPuffs(sx, [sdust[di++]]);
    if (b.leaving) {
      // falls behind: slows, then drifts off the left edge
      b.vx = Math.max(b.vx - dt * (260 + 200 * b.z), -420);
      b.x += b.vx * dt; b.ph += b.f * dt * 0.7;
      if (b.x < -60 * b.s) { b.gone = true; continue; }
    } else {
      place(b, t); if (!still) b.ph += b.f * dt;
      if (!still && Math.random() < dt * 1.5 && sdust.length < 220)
        sdust.push({x: b.x - 30 * b.s, y: b.y - 3 * b.s, r: 5 * b.s, k: b.s, a: .4, z: b.z - .001});
    }
    drawCattle(sx, b);
  }
  dustPuffs(sx, sdust.slice(di));
  if (shown && !still) sraf = requestAnimationFrame(sframe);
}
const redraw = () => { if (still) { slast = performance.now(); sframe(slast + 16); } };
new ResizeObserver(() => { if (shown) { sizeStage(); redraw(); } }).observe(st);

window.Stage = {
  show(on) {
    if (on === shown) return;
    shown = on; st.hidden = !on;
    cancelAnimationFrame(sraf);
    if (on) { sizeStage(); slast = performance.now(); if (still) redraw(); else sraf = requestAnimationFrame(sframe); }
  },
  reset(n = 100) {
    buildHerd(); sdust = [];
    const keep = new Set(herd.filter(b => b.you).concat(herd.filter(b => !b.you).slice(0, n - 1)));
    herd.forEach(b => { if (!keep.has(b)) { b.leaving = true; b.gone = true; } });
    target = display = n; redraw();
  },
  // shrink to n cattle; the ones that leave fall behind one by one
  set(n) {
    const active = herd.filter(b => !b.leaving && !b.you);
    const lose = Math.max(0, active.length + 1 - n);
    const order = active.sort(() => Math.random() - .5).slice(0, lose);
    order.forEach((b, i) => setTimeout(() => { b.leaving = true; b.vx = 40; }, still ? 0 : 900 * i / Math.max(1, lose)));
    target = n;
    return lose;
  }
};

/* =========================================================
   INTRO: the stampede that opens the site
   ========================================================= */
const intro = document.getElementById('intro'), cv = document.getElementById('plain'), cx = cv.getContext('2d');
let W, H, hz, raf, stream = [], dust = [], t0 = performance.now(), last = t0, done = false;
function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; hz = H * 0.5;
  cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
}
function spawn(b, first) {
  b.z = Math.random();
  b.s = (0.16 + 0.8 * b.z ** 1.4) * Math.min(H, W * 1.6) / 420;
  b.y = hz + 6 + b.z ** 1.15 * (H - hz - 14);
  b.v = (120 + 330 * b.z) * (0.9 + Math.random() * 0.25);
  b.x = first ? -Math.random() * W * 1.3 - 60 * b.s : -60 * b.s - Math.random() * W * 0.35;
  b.ph = Math.random() * 6.28; b.f = 11 + Math.random() * 4; b.c = palette(b.z);
  return b;
}
function makeHerd() {
  const n = Math.round(Math.min(170, Math.max(70, W * H / 7000)));
  stream = Array.from({length: n}, () => spawn({}, true)).sort((a, b) => a.z - b.z);
}
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const t = (now - t0) / 1000, shake = still ? 0 : Math.min(1, t / 1.5) * 1.6;
  cx.save(); cx.translate(Math.sin(t * 47) * shake, Math.cos(t * 39) * shake * .6);
  scenery(cx, W, H, hz, 0);
  for (const d of dust) { d.x += d.vx * dt; d.y -= 8 * dt; d.r += 26 * dt * d.k; d.a -= dt * .55; }
  dust = dust.filter(d => d.a > 0); dust.sort((a, b) => a.z - b.z);
  let di = 0;
  for (const b of stream) {
    while (di < dust.length && dust[di].z <= b.z) dustPuffs(cx, [dust[di++]]);
    if (!still) {
      b.x += b.v * dt; b.ph += b.f * dt;
      if (b.x - 60 * b.s > W) spawn(b, false);
      if (b.x > -40 && b.x < W + 40 && Math.random() < dt * (3 + 9 * b.z) && dust.length < 420)
        dust.push({x: b.x - 30 * b.s, y: b.y - 4 * b.s, r: 6 * b.s, k: b.s, vx: -b.v * .25, a: .45, z: b.z - .001});
    }
    drawCattle(cx, b);
  }
  dustPuffs(cx, dust.slice(di));
  cx.restore();
  if (!done && !still) raf = requestAnimationFrame(frame);
}
function close() {
  if (done) return; done = true;
  intro.classList.add('gone');
  setTimeout(() => { cancelAnimationFrame(raf); intro.remove(); }, 950);
  removeEventListener('resize', onResize); removeEventListener('keydown', onKey);
}
const onResize = () => { size(); makeHerd(); if (still) frame(performance.now()); };
const onKey = e => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); close(); } };
size(); makeHerd();
intro.addEventListener('click', close);
addEventListener('resize', onResize); addEventListener('keydown', onKey);
if (still) {
  stream.forEach(b => { b.x = Math.random() * W; });
  frame(performance.now()); intro.classList.add('title');
} else {
  raf = requestAnimationFrame(frame);
  setTimeout(() => intro.classList.add('title'), 1600);
  setTimeout(close, 9000);
}
}
