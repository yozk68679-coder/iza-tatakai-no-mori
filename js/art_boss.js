// ボス「メガガオー」の え（ひだりむきが きほん、あしもとが 0,0）
'use strict';
const BS = .56;
const GR = ['#a5d84a', '#6fb032', '#3d7a26', '#28561f'], IVO = ['#fffbe6', '#eed9a4', '#b98f5c'], PUR = '#4b2a6b';
function spikes(c, cx, cy, rx, ry, a0, a1, n, len, seed, sway = 0) {
  const R = rng(seed); c.beginPath();
  for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n), q = lerp(a0, a1, (i + .5) / n), L = len * (.75 + R() * .6); const px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry; if (!i) c.moveTo(px, py); else c.lineTo(px, py); if (i < n) { const tx = cx + Math.cos(q + .16) * (rx + L) + Math.sin(sway + i) * 5, ty = cy + Math.sin(q + .16) * (ry + L) + L * .25; const m = cx + Math.cos(q - .06) * (rx + L * .5), m2 = cy + Math.sin(q - .06) * (ry + L * .5); c.quadraticCurveTo(m, m2, tx, ty); } }
  c.lineTo(cx, cy); c.closePath();
}
function claw(c, x, y, len, wd, a) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-6, -wd); c.quadraticCurveTo(len * .7, -wd * 1.1, len, wd * .9); c.quadraticCurveTo(len * .45, wd * .5, -6, wd); c.closePath(); c.strokeStyle = OUT; c.lineWidth = 8; c.stroke(); c.fillStyle = lg(c, 0, -wd, 0, wd, ...IVO); c.fill(); c.restore(); }
function swirl(c, x, y, r, rot = 0, col = '#c8261f') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(r / 30, r / 30); ln(c, 'M4,2 C10,-8 -10,-14 -14,0 C-18,18 14,24 24,4 C32,-16 10,-34 -12,-28', col, 7); c.restore(); }
function cuff(c, x, y, r, a, col = PUR) {
  c.save(); c.translate(x, y); c.rotate(a);
  for (const s of [-1, 1]) for (const v of [-.55, .55]) { c.beginPath(); c.moveTo(v * 34 - 11, s * r * .92); c.lineTo(v * 34, s * (r + 27)); c.lineTo(v * 34 + 11, s * r * .92); c.closePath(); c.strokeStyle = OUT; c.lineWidth = 7; c.stroke(); c.fillStyle = IVO[0]; c.fill(); }
  rr(c, -28, -r - 4, 56, r * 2 + 8, 10, lg(c, 0, -r, 0, r, '#7a4aa0', col, '#2d1846'), OUT, 7); rr(c, -28, -r - 4, 9, r * 2 + 8, 4, GOLD[1]); rr(c, 19, -r - 4, 9, r * 2 + 8, 4, GOLD[1]);
  c.beginPath(); c.moveTo(-10, -9); c.lineTo(0, -24); c.lineTo(10, -9); c.closePath(); c.strokeStyle = OUT; c.lineWidth = 5; c.stroke(); c.fillStyle = IVO[1]; c.fill(); c.restore();
}
function bossHand(c, x, y, a, open) {
  c.save(); c.translate(x, y); c.rotate(a);
  const F = [[-34, -26, -1.15], [6, -40, -.55], [34, -18, -.05], [30, 20, .45]];
  for (const [fx, fy, q] of F) { const an = q * open, ex = fx + Math.cos(an) * 30, ey = fy + Math.sin(an) * 30; claw(c, ex, ey, 62, 14, an + .25); caps(c, [[fx * .6, fy * .6, 19, ex, ey, 15]], GR[1], 9); }
  el(c, 0, 0, 40, 37, rg(c, -10, -14, 56, GR[0], GR[1], GR[2]), OUT, 9);
  for (const [fx, fy, q] of F) { const an = q * open; caps(c, [[fx * .6, fy * .6, 15, fx + Math.cos(an) * 28, fy + Math.sin(an) * 28, 12]], GR[1], 0); }
  c.restore();
}
function bossArm(c, sx, sy, hx, hy, bend, o, near) {
  const L1 = 118, L2 = 112; let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy); const m = L1 + L2 - 2; if (d > m) { dx *= m / d; dy *= m / d; d = m; } hx = sx + dx; hy = sy + dy;
  const b = Math.atan2(dy, dx), k = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)) * bend, ex = sx + Math.cos(b + k) * L1, ey = sy + Math.sin(b + k) * L1, fa = Math.atan2(hy - ey, hx - ex);
  const A = [[sx, sy, 60, ex, ey, 42], [ex, ey, 44, hx, hy, 33]]; caps(c, A, near ? lg(c, sx, sy - 60, sx, sy + 90, GR[0], GR[1], GR[2]) : lg(c, sx, sy - 60, sx, sy + 90, GR[1], GR[2], GR[3]), 10);
  el(c, sx - 14, sy - 20, 30, 20, 'rgba(225,255,140,.35)', null, 0, -.5); c.strokeStyle = 'rgba(30,70,20,.55)'; c.lineWidth = 6; c.beginPath(); c.arc(ex, ey, 34, fa + 1.2, fa + 2.6); c.stroke();
  swirl(c, sx, sy + 6, 24, .3); const wx = lerp(ex, hx, .62), wy = lerp(ey, hy, .62); cuff(c, wx, wy, 38, fa); bossHand(c, hx + Math.cos(fa) * 26, hy + Math.sin(fa) * 26, fa, o); return [hx, hy];
}
function bossTail(c, tip, t, front) { // こしから やりまで
  const p0 = front ? [120, -230] : [90, -150], p1 = front ? [330, -420] : [330, -20], p2 = front ? [tip.x + 150 * (tip.y > -300 ? 1.4 : .6), tip.y - (tip.y > -300 ? 520 : 60)] : [400, -120], N = 34, pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, f = k => v * v * v * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u * u * u * [tip.x, tip.y][k]; pts.push([f(0), f(1), lerp(46, 13, u)]); }
  const a = Math.atan2(pts[N][1] - pts[N - 2][1], pts[N][0] - pts[N - 2][0]);
  const run = (g, off, col) => { c.strokeStyle = col; for (let i = 1; i <= N; i++) { c.lineWidth = pts[i][2] * 2 * g; c.beginPath(); c.moveTo(pts[i - 1][0], pts[i - 1][1] + off * pts[i][2]); c.lineTo(pts[i][0], pts[i][1] + off * pts[i][2]); c.stroke(); } };
  for (let i = 4; i < N - 3; i += 3) { const [x, y, r] = pts[i], q = Math.atan2(pts[i + 1][1] - y, pts[i + 1][0] - x) - Math.PI / 2; c.beginPath(); c.moveTo(x + Math.cos(q - .7) * r, y + Math.sin(q - .7) * r); c.lineTo(x + Math.cos(q + .25) * (r + 36), y + Math.sin(q + .25) * (r + 36)); c.lineTo(x + Math.cos(q + .7) * r, y + Math.sin(q + .7) * r); c.closePath(); c.strokeStyle = OUT; c.lineWidth = 8; c.stroke(); c.fillStyle = '#e02a3c'; c.fill(); }
  c.lineCap = 'round'; c.strokeStyle = OUT; for (let i = 1; i <= N; i++) { c.lineWidth = pts[i][2] * 2 + 10; c.beginPath(); c.moveTo(pts[i - 1][0], pts[i - 1][1]); c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
  run(1, 0, GR[2]); run(.72, -.18, GR[1]); run(.24, -.45, GR[0]);
  c.strokeStyle = 'rgba(35,75,25,.6)'; c.lineWidth = 4; for (let i = 3; i < N; i += 2) { const [x, y, r] = pts[i], q = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); c.beginPath(); c.arc(x, y, r * .8, q - 1, q + 1); c.stroke(); }
  c.save(); c.translate(tip.x, tip.y); c.rotate(a); if (front) glow(c, 60, 0, 110, '#ff4030', .5);
  sh(c, 'M-16,-22 C10,-20 6,-48 -14,-64 C40,-60 70,-34 150,0 C70,34 40,60 -14,64 C6,48 10,20 -16,22Z', lg(c, 0, -60, 0, 60, ...GOLD), OUT, 10); sh(c, 'M22,-32 L122,0 L22,32 L40,0Z', lg(c, 0, -30, 0, 30, '#ff7a7a', '#d3203a', '#8a1030'), '#8a5a10', 5); ln(c, 'M42,0 H112', '#ffc0b0', 5); c.restore();
}
function bossWing(c, x, y, flap, sx, near) {
  c.save(); c.translate(x, y); c.scale(sx, 1); c.rotate(flap);
  const d = 'M0,0 C-30,-60 -60,-110 -80,-190 C-190,-190 -330,-110 -410,30 C-350,-6 -300,0 -272,24 C-262,54 -262,90 -270,120 C-220,60 -170,54 -120,80 C-110,96 -106,112 -108,130 C-76,80 -40,60 0,70Z';
  sh(c, d, rg(c, -20, 10, 420, '#ff4a3c', '#e02848', '#b02490', '#7a2cc0'), OUT, 11);
  ln(c, 'M-80,-186 C-150,-90 -210,20 -270,118 M-80,-186 C-90,-60 -100,30 -108,126', '#5a3a2c', 11); ln(c, 'M-80,-186 C-150,-90 -210,20 -270,118 M-80,-186 C-90,-60 -100,30 -108,126', '#7c8a3c', 5);
  ln(c, 'M-6,6 C-36,-60 -62,-110 -82,-188 C-190,-186 -330,-110 -408,28', OUT, 28); ln(c, 'M-6,6 C-36,-60 -62,-110 -82,-188 C-190,-186 -330,-110 -408,28', '#66803a', 17); ln(c, 'M-40,-70 C-60,-120 -66,-140 -84,-192 C-190,-192 -300,-124 -370,-30', '#9cb850', 5);
  claw(c, -78, -190, 62, 15, -2.2); c.restore();
}
function bossHead(c, p, t) { // (0,0) が くび
  const j = p.jaw, happy = p.happy;
  spikes(c, 20, -60, 78, 74, -2.5, 2.5, 13, 78, 5, t * 2); c.strokeStyle = OUT; c.lineWidth = 10; c.stroke(); c.fillStyle = lg(c, 0, -190, 0, 90, '#ff7a4a', '#e52a2e', '#a01232'); c.fill();
  const horn = d => { sh(c, d, lg(c, 0, -270, 0, -90, ...IVO), OUT, 10); };
  horn('M-62,-100 C-122,-124 -124,-196 -66,-218 C-26,-232 6,-244 18,-280 C48,-240 26,-196 -14,-182 C-44,-170 -44,-140 -10,-108Z'); ln(c, 'M-96,-160 L-62,-150 M-88,-196 L-54,-176 M-44,-222 L-28,-192', IVO[2], 5); swirl(c, -78, -140, 15, .5); 
  horn('M14,-104 C70,-104 124,-118 132,-160 C140,-196 108,-222 104,-268 C154,-254 196,-200 188,-148 C180,-92 120,-56 48,-58Z'); ln(c, 'M80,-112 L92,-70 M118,-130 L144,-96 M132,-164 L180,-160 M124,-204 L164,-222', IVO[2], 5); swirl(c, 152, -138, 19, 0);
  sh(c, 'M42,-66 C70,-104 116,-104 146,-108 C126,-72 92,-40 48,-42Z', lg(c, 40, -100, 140, -50, GR[0], GR[2]), OUT, 9); sh(c, 'M58,-64 C80,-84 104,-88 122,-92 C104,-68 84,-56 58,-54Z', '#e08a7a', null);
  // くちの なか
  c.save(); const jr = -j * .55;
  c.beginPath(); c.moveTo(34, -40); c.lineTo(-104, -52); const jx = Math.cos(jr), jy = Math.sin(jr), J = (x, y) => [20 + x * jx - y * jy, -26 + x * jy + y * jx]; c.lineTo(...J(-120, 0)); c.lineTo(...J(-60, 26)); c.lineTo(...J(20, 20)); c.closePath(); c.strokeStyle = OUT; c.lineWidth = 9; c.stroke(); c.fillStyle = p.glow ? lg(c, -110, 0, 30, 0, '#fff6a0', '#ff5a20') : lg(c, -110, 0, 30, 0, '#a01830', '#4a0a1c'); c.fill();
  if (j > .3 && !p.glow) { const [tx, ty] = J(-46, 2); el(c, tx, ty, 38, 13, '#f0687a', null, 0, jr); }
  c.restore();
  // したあご
  c.save(); c.translate(20, -26); c.rotate(jr);
  spikes(c, -20, 22, 64, 22, .1, 2.7, 6, 58, 9, t * 2 + 1); c.strokeStyle = OUT; c.lineWidth = 9; c.stroke(); c.fillStyle = lg(c, 0, 20, 0, 100, '#ec3430', '#a01232'); c.fill();
  sh(c, 'M22,-16 C-20,-8 -80,-12 -118,-16 C-140,-8 -138,24 -112,34 C-70,50 -10,46 26,22Z', lg(c, 0, -10, 0, 44, GR[0], GR[1], GR[2]), OUT, 9);
  sh(c, 'M-70,-12 L-62,-32 L-52,-12Z M-46,-11 L-39,-28 L-30,-11Z', IVO[0], OUT, 5);
  sh(c, 'M-122,-10 C-134,-44 -124,-70 -108,-86 C-102,-60 -92,-36 -90,-8Z', lg(c, 0, -86, 0, -8, ...IVO), OUT, 7); sh(c, 'M-26,-8 C-30,-44 -18,-70 0,-84 C4,-58 12,-34 12,-6Z', lg(c, 0, -84, 0, -8, ...IVO), OUT, 7); c.restore();
  // うわあご と かお
  sh(c, 'M-104,-48 L-98,-24 L-88,-47Z M-82,-46 L-74,-18 L-62,-44Z M-54,-42 L-46,-22 L-36,-40Z', IVO[0], OUT, 5);
  sh(c, 'M52,-30 C74,-76 50,-122 2,-124 C-26,-128 -48,-118 -70,-104 C-102,-108 -128,-92 -124,-66 C-122,-52 -112,-46 -98,-46 C-70,-46 -40,-36 -12,-30 C10,-26 36,-22 52,-30Z', lg(c, -40, -124, -10, -24, GR[0], GR[1], GR[2]), OUT, 9);
  el(c, -108, -84, 8, 6, '#234a18', null, 0, .5); el(c, -84, -90, 8, 6, '#234a18', null, 0, .5); ln(c, 'M-72,-74 C-56,-66 -50,-58 -46,-48 M-96,-68 C-84,-62 -76,-60 -70,-54', GR[2], 5); el(c, -96, -99, 14, 5, 'rgba(235,255,160,.6)', null, 0, -.2);
  if (happy) { ln(c, 'M-60,-80 Q-46,-102 -30,-82 M-4,-78 Q12,-100 28,-76', OUT, 9); el(c, -62, -62, 12, 7, 'rgba(255,90,90,.6)'); el(c, 26, -54, 13, 7, 'rgba(255,90,90,.6)'); }
  else if (p.dizzy) { for (const x of [-46, 10]) { el(c, x, -82, 17, 17, '#fff', OUT, 6); swirl(c, x, -82, 11, t * 5, '#5a2030'); } }
  else { for (const [x, s] of [[-52, .85], [4, 1]]) { glow(c, x, -80, 46, '#ff2a1a', .75); c.save(); c.translate(x, -80); c.scale(s, s); sh(c, 'M-22,-6 L20,-16 C24,4 10,16 -4,13 C-16,11 -22,4 -22,-6Z', rg(c, 0, -2, 22, '#fff2a0', '#ff4a2a', '#d00f18'), OUT, 6); el(c, 1, 0, 3.4, 8, '#5a0010'); c.restore(); } sh(c, 'M-80,-92 L-34,-88 L-28,-102 L-66,-112Z M-20,-88 L30,-104 L28,-122 L-22,-104Z', GR[3], OUT, 5); }
  spikes(c, -4, -112, 40, 14, -2.9, -.2, 5, 46, 3, t * 2); c.strokeStyle = OUT; c.lineWidth = 8; c.stroke(); c.fillStyle = lg(c, 0, -170, 0, -110, '#ff7a4a', '#e52a2e'); c.fill();
}
// p: {t, head:[x,y,rot], jaw, glow, armF:[x,y], armB:[x,y], tail:{x,y}|null, lift, flap, crouch, happy, dizzy}
function drawBoss(c, p) {
  const t = p.t, cr = p.crouch || 0, bob = Math.sin(t * 2) * 4, by = cr * 70 + bob, lift = p.lift || 0;
  bossWing(c, -70, -390 + by, .06 + p.flap * .5, .86); bossWing(c, 120, -390 + by, .06 + p.flap * .5, -1);
  if (!p.tail) bossTail(c, { x: 520 + Math.sin(t * 1.6) * 16, y: -270 + Math.sin(t * 2.1) * 20 }, t, false);
  bossArm(c, 158, -372 + by, p.armB[0], p.armB[1] + by, 1, 1, false);
  // あし
  const leg = (hx, kx, fx, up, near) => {
    const fy = -34 - up; caps(c, [[hx, -196 + by, 78, kx, -112 - up * .8 + by * .4, 54], [kx, -112 - up * .8 + by * .4, 50, fx * .92, fy - 16, 38]], lg(c, 0, -270, 0, -20, GR[0], GR[1], GR[2]), 10);
    swirl(c, (hx + kx) / 2, -165 - up * .4 + by, 32, near ? 0 : 1.2); const s = Math.sign(fx);
    for (const q of near ? [-58, -20, 22] : [-22, 20, 58]) claw(c, fx + q * 1.05 + s * 6, fy + 10, 62, 17, near ? 2.55 - q * .006 : .6 - q * .006);
    el(c, fx, fy - 2, 78, 35, lg(c, 0, fy - 36, 0, fy + 36, GR[0], GR[1], GR[2]), OUT, 10);
    for (const q of near ? [-60, -20, 24] : [-24, 20, 60]) { el(c, fx + q, fy + 12, 21, 18, GR[1], OUT, 5); claw(c, fx + q + s * 9, fy + 16, 50, 15, near ? 2.3 - q * .008 : .85 - q * .008); }
    cuff(c, fx * .92, fy - 44, 42, Math.PI / 2 + .1 * s);
  };
  leg(92, 178, 222, 0, false); leg(-92, -176, -226, lift, true);
  c.save(); c.translate(0, by);
  // どう
  sh(c, 'M-150,-404 C-186,-334 -140,-262 -114,-214 L118,-214 C152,-262 206,-334 184,-404 C124,-452 -96,-452 -150,-404Z', lg(c, -140, -420, 150, -210, GR[0], GR[1], GR[2]), OUT, 10);
  sh(c, 'M-116,-404 C-134,-334 -94,-262 -70,-214 L62,-214 C90,-262 98,-336 70,-408 C20,-440 -70,-440 -116,-404Z', lg(c, -100, -400, 60, -220, '#fff0c4', '#e8cc92', '#b98f5c'), OUT, 6);
  ln(c, 'M-24,-420 C-30,-350 -20,-290 -8,-216 M-124,-350 C-90,-316 -50,-314 -26,-336 C0,-312 50,-312 88,-344 M-108,-296 C-80,-276 -40,-272 -18,-284 C10,-270 50,-272 82,-292 M-90,-252 C-60,-238 40,-238 72,-250', '#a87a4c', 5); swirl(c, 128, -280, 18, .4);
  // こしぬの
  sh(c, 'M-132,-226 L128,-226 L166,-104 L128,-124 L112,-76 L72,-116 L36,-50 L-4,-108 L-46,-46 L-72,-112 L-118,-78 L-126,-124 L-168,-108Z', lg(c, 0, -226, 0, -60, '#75479c', PUR, '#331a4e'), OUT, 9); ln(c, 'M-160,-116 L-126,-134 L-116,-92 L-72,-126 L-46,-62 L-4,-122 L36,-66 L72,-130 L110,-90 L126,-134 L158,-114', GOLD[1], 7);
  ln(c, 'M-132,-222 C-60,-196 60,-196 130,-222', OUT, 38); ln(c, 'M-132,-222 C-60,-196 60,-196 130,-222', '#d42540', 27); ln(c, 'M-118,-228 L-104,-204 M-88,-222 L-74,-196 M-58,-216 L-46,-190 M32,-190 L46,-214 M62,-194 L76,-220 M94,-200 L108,-226', '#7a1028', 5);
  sh(c, 'M-44,-196 L-26,-130 L-52,-124Z M24,-196 L36,-126 L10,-130Z', '#d42540', OUT, 6); el(c, -6, -203, 33, 31, rg(c, -14, -214, 46, ...GOLD), OUT, 9); swirl(c, -6, -203, 19, 0, '#a86a08');
  c.restore();
  // あたま
  const [hx, hy, hr] = p.head; caps(c, [[-30, -396 + by, 66, hx + 24, hy - 26, 56]], lg(c, 0, hy - 90, 0, -330, GR[1], GR[2]), 10);
  const near = () => bossArm(c, -134, -372 + by, p.armF[0], p.armF[1] + by, p.armF[1] < -430 ? 1 : -1, 1, true);
  if (cr > .4) near(); c.save(); c.translate(hx, hy); c.rotate(hr); c.scale(1.12, 1.12); bossHead(c, p, t); c.restore(); if (cr <= .4) near();
}
// えりょくの こい あかみどりビーム
function drawBigBeam(c, x, y, len, dir, t, k) {
  c.save(); c.translate(x, y); c.scale(dir, 1); const w = 50 * k; c.globalAlpha = .95;
  c.fillStyle = lg(c, 0, -w * 1.5, 0, w * 1.5, 'rgba(255,40,40,0)', 'rgba(255,60,50,.7)', 'rgba(255,240,190,.9)', 'rgba(70,240,60,.7)', 'rgba(60,240,60,0)'); c.fillRect(0, -w * 1.5, len, w * 3);
  for (const [col, ph, lw] of [['#e81828', 0, 30], ['#2ee83a', Math.PI, 30], ['#ff6a50', 1.1, 13], ['#a8ff6a', 4.2, 13], ['#ffffff', 2.4, 7], ['#fffbd0', 5.4, 7]]) { c.strokeStyle = col; c.lineWidth = lw * k; c.beginPath(); for (let i = 0; i <= len; i += 24) { const q = Math.min(1, i / 160); c.lineTo(i, Math.sin(i * .017 - t * 22 + ph) * w * .78 * q); } c.stroke(); }
  glow(c, 0, 0, 90 * k, '#fff6a0', 1); c.restore();
}
