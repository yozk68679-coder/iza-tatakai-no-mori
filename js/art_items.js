// そざいと ぶきの え
'use strict';
function drawMat(c, e, x, y, s = 1, t = 0) {
  const k = EL[e].c; c.save(); c.translate(x, y); c.scale(s, s);
  if (e === 'iron') {
    sh(c, 'M-20,8 L-17,-10 L-4,-19 L12,-16 L21,-3 L17,13 L2,19 L-13,17Z', lg(c, -15, -18, 15, 18, '#b98a66', '#8a5a40', '#5d3a30'));
    sh(c, 'M-10,-6 L-1,-12 L6,-5 L-1,3 L-9,1Z', lg(c, -8, -10, 4, 4, ...k), OUT, 2); sh(c, 'M4,3 L12,-3 L15,5 L8,11Z', lg(c, 4, -3, 14, 10, ...k), OUT, 2); sh(c, 'M-11,8 L-5,6 L-3,12 L-9,13Z', k[1], OUT, 1.5);
  } else if (e === 'fire') {
    sh(c, 'M0,20 C-20,19 -21,2 -12,-7 C-12,-1 -7,0 -6,-4 C-8,-13 0,-18 2,-25 C6,-15 19,-9 18,5 C18,14 11,20 0,20Z', lg(c, 0, -22, 0, 20, k[1], k[2]));
    sh(c, 'M1,17 C-9,16 -10,7 -4,2 C-3,6 1,4 2,-5 C6,1 11,4 10,9 C9,14 6,17 1,17Z', lg(c, 0, -5, 0, 17, '#fff7c0', k[0], '#ffb03a'), null);
  } else if (e === 'ice') {
    sh(c, 'M0,-24 L14,-9 L14,10 L0,22 L-14,10 L-14,-9Z', lg(c, -12, -20, 12, 20, ...k)); sh(c, 'M0,-24 L5,-6 L4,11 L0,22 L-5,9 L-5,-7Z', 'rgba(255,255,255,.55)', null); ln(c, 'M-14,-9 L-5,-7 M14,-9 L5,-6 M-14,10 L-5,9 M14,10 L4,11', 'rgba(255,255,255,.8)', 1.6);
    ln(c, 'M-8,-1 H8 M-4,-7 L4,5 M4,-7 L-4,5', '#2a86e0', 2);
  } else if (e === 'thunder') {
    sh(c, 'M5,-25 L-16,3 L-3,4 L-8,23 L17,-6 L4,-7 L12,-22Z', lg(c, 0, -24, 0, 22, ...k)); ln(c, 'M2,-18 L-9,-1', '#fff', 2.5);
  } else {
    sh(c, 'M-2,20 C-22,18 -22,-8 -4,-16 C4,-20 14,-20 20,-24 C22,-4 18,20 -2,20Z', lg(c, -14, -18, 12, 20, ...k)); ln(c, 'M-10,8 C-10,-4 6,-8 8,1 C9,8 -1,8 0,2 M-6,13 C4,16 13,8 14,-6', '#fff', 2.6);
  }
  c.restore();
}
function drawGem(c, x, y, s = 1, t = 0, g = true) {
  c.save(); c.translate(x, y); if (g) glow(c, 0, 0, 38 * s, '#ff8cff', .55); c.scale(s, s);
  sh(c, 'M0,-26 L14,-12 L14,11 L0,26 L-14,11 L-14,-12Z', lg(c, -14, -24, 14, 24, '#ffd9ff', '#e06cff', '#9a35e0'), '#7a1fb0', 3);
  sh(c, 'M0,-26 L6,-10 L6,10 L0,26 L-6,10 L-6,-10Z', 'rgba(255,215,255,.75)', null); ln(c, 'M-14,-12 L-6,-10 H6 L14,-12 M-14,11 L-6,10 H6 L14,11', 'rgba(255,255,255,.75)', 1.6);
  if (Math.sin(t * 3 + x) > .6) star(c, -7, -13, 9, 0, '#fff'); c.restore();
}
function drawHeart(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); sh(c, 'M0,20 C-34,-4 -20,-28 0,-13 C20,-28 34,-4 0,20Z', lg(c, 0, -20, 0, 20, '#ff7080', '#e3172f'), OUT, 5); el(c, -10, -10, 5, 3.4, 'rgba(255,255,255,.85)', null, 0, -.6); c.restore(); }

const elCols = (els, i) => els.map(e => EL[e].c[i]);
const GOLD = ['#fff0a0', '#ffc832', '#d98a10'];
// ぶき：にぎる ところが (0,0)、+x が さき
function drawPart(c, type, els, t) {
  const lite = elCols(els, 0), mid = elCols(els, 1), dark = elCols(els, 2), gl = EL[els[0]].glow;
  const mix = x => els.length > 1 ? lg(c, x[0], 0, x[1], 0, ...mid) : lg(c, 0, x[2] || -14, 0, -(x[2] || -14), lite[0], mid[0], dark[0]);
  if (type === 'sword') {
    glow(c, 62, 0, 52, gl, .5);
    sh(c, 'M16,-12 L84,-13 L108,0 L84,13 L16,12Z', mix([16, 105, -14])); sh(c, 'M18,-9 L82,-10 L102,0 L70,-3 L18,-2Z', 'rgba(255,255,255,.6)', null); ln(c, 'M20,3 H84', 'rgba(255,255,255,.7)', 2);
    sh(c, 'M-15,-5 H10 V5 H-15Z', '#6b3a26'); sh(c, 'M-24,0 L-16,-8 L-9,0 L-16,8Z', '#e8344a');
    sh(c, 'M4,-7 C8,-18 4,-26 -2,-31 C14,-30 23,-18 21,-8 L30,0 L21,8 C23,18 14,30 -2,31 C4,26 8,18 4,7Z', lg(c, 0, -30, 0, 30, ...GOLD)); sh(c, 'M13,-9 L22,0 L13,9 L5,0Z', dark[0], OUT, 2); el(c, 11, -3, 2.4, 2, '#fff');
  } else if (type === 'bow') {
    ln(c, 'M-2,-54 L-9,0 L-2,54', '#fff', 2.4); glow(c, 18, 0, 44, gl, .4);
    const p = 'M-3,-58 C26,-50 14,-22 24,0 C14,22 26,50 -3,58'; ln(c, p, OUT, 15); ln(c, p, mix([-5, 25, -55]), 9.5); ln(c, 'M2,-54 C22,-46 14,-22 22,-4', 'rgba(255,255,255,.6)', 2.5);
    sh(c, 'M14,-13 H27 V13 H14Z', lg(c, 0, -13, 0, 13, ...GOLD)); sh(c, 'M-10,-62 L4,-58 L-4,-48Z M-10,62 L4,58 L-4,48Z', GOLD[1], OUT, 2);
    ln(c, 'M-10,0 H54', OUT, 7); ln(c, 'M-10,0 H54', '#c98a4a', 3); sh(c, 'M50,-9 L72,0 L50,9 L55,0Z', mid[0]); sh(c, 'M-14,0 L-22,-8 H-10 L-3,0 L-10,8 H-22Z', lite[0], OUT, 2);
  } else if (type === 'hammer') {
    sh(c, 'M-20,-5 H62 V5 H-20Z', lg(c, 0, -5, 0, 5, '#b0713f', '#6b3a26')); sh(c, 'M-26,-7 H-16 V7 H-26Z', GOLD[1]); glow(c, 82, 0, 62, gl, .45);
    sh(c, 'M58,-42 L66,-48 H98 L106,-42 V42 L98,48 H66 L58,42Z', els.length > 1 ? lg(c, 0, -46, 0, 46, ...mid) : lg(c, 58, -46, 106, 46, lite[0], mid[0], dark[0])); sh(c, 'M63,-40 L69,-44 H78 V44 H69 L63,40Z', 'rgba(255,255,255,.4)', null);
    sh(c, 'M54,-30 H110 V-20 H54Z M54,20 H110 V30 H54Z', lg(c, 54, 0, 110, 0, ...GOLD)); star(c, 82, 0, 15, -Math.PI / 2, OUT, 5, .5); star(c, 82, 0, 11, -Math.PI / 2, lite[0], 5, .5);
  } else if (type === 'wand') {
    sh(c, 'M-24,-4 L60,-5 V5 L-24,4Z', lg(c, 0, -5, 0, 5, '#b678e8', '#5c2f9c')); sh(c, 'M-28,0 L-20,-7 L-13,0 L-20,7Z', GOLD[1], OUT, 2); sh(c, 'M52,-9 H60 V9 H52Z', GOLD[1], OUT, 2);
    glow(c, 82, 0, 56 + Math.sin(t * 5) * 6, gl, .8); sh(c, 'M58,0 C56,-24 74,-34 96,-28 C80,-24 74,-12 76,0 C74,12 80,24 96,28 C74,34 56,24 58,0Z', lg(c, 58, -30, 96, 30, ...GOLD));
    el(c, 86, 0, 16, 16, els.length > 1 ? lg(c, 72, -12, 100, 12, ...mid) : rg(c, 81, -5, 22, '#fff', mid[0], dark[0]), OUT, 5); el(c, 81, -6, 4, 3, '#fff'); star(c, 104, -20, 7, t * 2, '#fff'); star(c, 106, 18, 5, -t * 2, '#fff8b0');
  } else {
    sh(c, 'M-8,2 L8,2 L4,26 L-12,24Z', '#59343c'); sh(c, 'M-20,-16 L-8,-22 H34 L42,-16 V4 L34,9 H-12 L-20,3Z', lg(c, 0, -22, 0, 9, '#ffffff', '#b9c7dc', '#6f7f9c'));
    sh(c, 'M36,-15 H76 V2 H36Z', els.length > 1 ? lg(c, 36, 0, 76, 0, ...mid) : lg(c, 0, -15, 0, 2, lite[0], mid[0], dark[0]));
    sh(c, 'M44,-20 H50 V7 H44Z M57,-20 H63 V7 H57Z', GOLD[1], OUT, 2.5); sh(c, 'M74,-20 L88,-24 V11 L74,7Z', lg(c, 0, -22, 0, 10, ...GOLD)); glow(c, 92, -6, 28, gl, .7 + Math.sin(t * 9) * .2);
    el(c, 8, -7, 10, 9, rg(c, 5, -10, 14, '#fff', mid[0], dark[0]), OUT, 3.5); sh(c, 'M-12,-22 L-4,-34 L6,-22Z', '#e8344a');
  }
}
function drawUp(c, type, t) { // すごい ぶきの かざり
  glow(c, 58, 0, 92 + Math.sin(t * 7) * 6, type === 'sword' ? '#ff7a2e' : type === 'laser' ? '#6fdcff' : '#ffe24a', .7);
  if (type === 'sword') { const f = Math.sin(t * 14) * 3; for (const s of [-1, 1]) sh(c, s < 0 ? 'M22,-10 C30,-34 44,-24 48,-44 C58,-34 58,-24 72,-38 C76,-26 84,-22 98,-24 L90,-8Z' : 'M22,10 C30,34 44,24 48,44 C58,34 58,24 72,38 C76,26 84,22 98,24 L90,8Z', lg(c, 0, s * (44 + f), 0, 0, '#ff3a1e', '#ff9a2e', '#fff0a0'), OUT, 4); }
  if (type === 'laser') { sh(c, 'M-4,-46 H70 L78,-40 V-24 H-4Z', lg(c, 0, -46, 0, -24, '#ffffff', '#8fb8ee', '#3f64b0'), OUT, 4); sh(c, 'M70,-50 L92,-54 V-16 L70,-20Z', lg(c, 0, -54, 0, -16, ...GOLD), OUT, 4); el(c, 92, -35, 6, 14, '#e8ffff', '#2a86e0', 3); sh(c, 'M10,-46 H18 V-24 H10Z M34,-46 H42 V-24 H34Z', '#ffdc3a', OUT, 2.5); }
  if (type === 'hammer') for (const s of [-1, 1]) { c.save(); c.scale(1, s); sh(c, 'M66,44 L58,66 L72,62 L68,88 L94,58 L82,60 L96,42Z', lg(c, 0, 44, 0, 86, '#fffcd0', '#ffc81e'), OUT, 4); c.restore(); }
}
function drawWeapon(c, w, t = 0) {
  if (w.evo) return drawEvo(c, w, t); // しんか ぶき
  const n = w.parts.length; if (w.up.includes(w.parts[0])) { c.scale(1.1, 1.1); drawUp(c, w.parts[0], t); }
  if (w.fusion) {
    glow(c, 55, 0, 85 + Math.sin(t * 6) * 6, EL[w.els[(t * 2 | 0) % w.els.length]].glow, .55);
    const o = [[.62, -.5, 8, -10], [.62, .5, 8, 10]];
    if (n === 1) { c.save(); c.translate(-10, 0); c.rotate(-.5); c.scale(.85, .85); drawPart(c, w.parts[0], [...w.els].reverse(), t); c.restore(); }
    for (let i = 1; i < n; i++) { const [s, r, x, y] = o[i - 1]; c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); drawPart(c, w.parts[i], w.els.length > 1 ? [w.els[i % w.els.length]] : w.els, t); c.restore(); }
  }
  drawPart(c, w.parts[0], w.els, t);
  if (w.fusion) for (let i = 0; i < 4; i++) { const a = t * 2.4 + i * TAU / 4; star(c, 52 + Math.cos(a) * 62, Math.sin(a) * 36, 7, a, i % 2 ? '#fff' : '#ffe96a'); }
}
// ボタンなどに つかう ちいさな え
function iconCanvas(px, fn) { const [cv, c] = mk(100, 100, px / 50); cv.style.width = cv.style.height = px + 'px'; fn(c); return cv; }
function weaponIcon(w, px) { return iconCanvas(px, c => { c.translate(22, 78); c.rotate(-Math.PI / 4); if (w.evo) { c.translate(39.6 - w.evo.cx * w.evo.z, 0); c.scale(w.evo.z, w.evo.z); } else { const z = w.up.length ? .54 : .74; c.scale(z, z); if (w.up.length) c.translate(14, 0); } drawWeapon(c, w, 1); }); }
function matIcon(e, px) { return iconCanvas(px, c => drawMat(c, e, 50, 50, 1.75)); }
