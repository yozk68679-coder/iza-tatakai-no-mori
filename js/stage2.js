// ステージ2「りゅうせいの もり」・なかまの メガガオー・アンギャラオー
'use strict';
function field2Level() {
  const foes = [], g = (x, y, ...els) => els.forEach((e, i) => foes.push([e, x + i * 66, y]));
  g(820, 600, 'iron', 'fire', 'ice'); g(1360, 600, 'wind', 'thunder', 'iron'); g(1880, 520, 'ice', 'iron', 'fire', 'wind'); g(2620, 600, 'thunder', 'iron', 'fire', 'thunder'); g(3480, 600, 'iron', 'wind', 'ice', 'iron'); g(3980, 600, 'fire', 'thunder', 'iron'); g(4480, 510, 'ice', 'wind', 'iron'); g(5020, 600, 'iron', 'fire', 'thunder', 'wind'); g(5520, 600, 'ice', 'iron', 'fire', 'thunder');
  return {
    name: 'field2', next: 'boss2', w: 6420, gate: 6120, night: true, foeHp: 20, foeAtk: 5, foes,
    solids: [{ x: -200, y: 600, w: 1900, h: 300 }, { x: 1700, y: 520, w: 620, h: 300 }, { x: 2320, y: 600, w: 780, h: 300 }, { x: 3240, y: 600, w: 1080, h: 300 }, { x: 4320, y: 510, w: 520, h: 300 }, { x: 4840, y: 600, w: 1800, h: 300 }],
    plats: [{ x: 560, y: 450, w: 220 }, { x: 1080, y: 445, w: 230 }, { x: 2420, y: 450, w: 210 }, { x: 2740, y: 330, w: 220 }, { x: 3640, y: 450, w: 240 }, { x: 5250, y: 450, w: 230 }],
    gems: [[630, 390], [700, 390], [1160, 385], [1230, 385], [2020, 460], [2490, 390], [2560, 390], [2810, 270], [2880, 270], [3120, 450], [3170, 425], [3220, 450], [3720, 390], [3790, 390], [4900, 540], [4960, 540], [5330, 390], [5400, 390], [5860, 540], [5920, 540], [5980, 540]],
    deco: [{ k: 'tree', x: 90, s: .95 }, { k: 'cry', x: 330 }, { k: 'sign', x: 480 }, { k: 'mush', x: 720 }, { k: 'arch', x: 1240, w: 250, h: 300 }, { k: 'cry', x: 1590 }, { k: 'bush', x: 1800, y: 520, s: 56 }, { k: 'mush', x: 2240, y: 520 }, { k: 'tree', x: 2480, s: .85 }, { k: 'cry', x: 3010 }, { k: 'cry', x: 3330 }, { k: 'fl', x: 3560 }, { k: 'tree', x: 4100, s: .9 }, { k: 'mush', x: 4420, y: 510 }, { k: 'cry', x: 4760, y: 510 }, { k: 'arch', x: 5000, w: 240, h: 290 }, { k: 'bush', x: 5480, s: 60 }, { k: 'cry', x: 5760 }, { k: 'sign', x: 5880 }, { k: 'arch', x: 6120, w: 330, h: 390, cr: true }, { k: 'cry', x: 6350 }]
  };
}
function arena2Level() { return { name: 'boss2', arena: true, night: true, moon: true, foeHp: 20, foeAtk: 5, w: 1700, solids: [{ x: -200, y: 600, w: 2100, h: 300 }], plats: [], foes: [], gems: [], deco: [{ k: 'arch', x: 150, w: 230, h: 290, cr: true }, { k: 'cry', x: 420 }, { k: 'cry', x: 860 }, { k: 'cry', x: 1290 }, { k: 'arch', x: 1550, w: 230, h: 290, cr: true }] }; }

// ---- ゆうぐれの はいけい（ステージ1の えを いろかえして つかう）
Object.assign(Bg, {
  build2() {
    if (this.sky2) return; let c; const R = rng(21), tint = (src, ...cols) => { const [cv, k] = mk(src.w, src.h); k.drawImage(src, 0, 0, src.w, src.h); k.globalCompositeOperation = 'source-atop'; k.fillStyle = lg(k, 0, 0, 0, src.h, ...cols); k.fillRect(0, 0, src.w, src.h); return cv; };
    [this.sky2, c] = mk(W, H); c.fillStyle = lg(c, 0, 0, 0, 640, '#1b1450', '#4a2a96', '#a848a8', '#ff8f7a', '#ffd08a'); c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { const y = R() * 330, r = .8 + R() * 1.8; c.globalAlpha = .4 + R() * .6; el(c, R() * W, y, r, r, '#fff'); } c.globalAlpha = 1; for (let i = 0; i < 9; i++) star(c, R() * W, R() * 260, 5 + R() * 5, 0, '#fff6c0');
    this.clouds2 = tint(this.clouds, 'rgba(200,90,200,.72)', 'rgba(255,130,170,.7)'); this.far2 = tint(this.far, 'rgba(70,40,150,.62)', 'rgba(150,70,170,.55)'); this.mid2 = tint(this.mid, 'rgba(38,24,110,.56)', 'rgba(60,40,130,.5)'); this.front2 = tint(this.front, 'rgba(30,14,80,.4)', 'rgba(30,14,80,.4)');
    this.level(G.fields.field2); this.level(G.fields.boss2);
  },
  nightField(c, cam, t) {
    c.drawImage(this.sky2, 0, 0, W, H); if (G.L.moon) { glow(c, 640 - cam * .1, 190, 270, '#ffd8a0', .8); el(c, 640 - cam * .1, 190, 116, 116, rg(c, 610 - cam * .1, 160, 160, '#fffbe0', '#ffe0a0', '#ffb87a')); }
    for (let i = 0; i < 7; i++) { const cy = 3.4 + i * .7, k = ((t + i * 1.9) % cy) / 1.5; if (k > 1) continue; const s = .5 + (i % 3) * .35, x = 240 + (i * 227) % 1150 - k * 420, y = -40 + k * 370 + (i % 2) * 40; c.save(); c.globalAlpha = Math.min(1, (1 - k) * 3); c.translate(x, y); c.rotate(-.72); c.fillStyle = lg(c, 0, 0, 170 * s, 0, '#fff3b0', 'rgba(255,140,60,.75)', 'rgba(255,90,90,0)'); c.beginPath(); c.moveTo(-9 * s, 0); c.quadraticCurveTo(0, -13 * s, 170 * s, 0); c.quadraticCurveTo(0, 13 * s, -9 * s, 0); c.fill(); el(c, 0, 0, 9 * s, 9 * s, '#fff8d8'); c.restore(); }
    this.tile(c, this.clouds2, cam * .04 + t * 7, 0, 1600); this.tile(c, this.far2, cam * .14, 130, 1600); this.tile(c, this.mid2, cam * .36, 10, 2000);
    const o = -(((cam * .36) % 2000 + 2000) % 2000); c.save(); c.globalAlpha = .6; for (const [x, y, w, h] of this.falls) for (const k of [0, 2000]) if (o + x + k > -120 && o + x + k < W) this.streaks(c, o + x + k, y + 10, w, h, t); c.restore();
    for (let i = 0; i < 16; i++) { const px = ((i * 137 + Math.sin(t * .7 + i) * 40 - cam * .5) % 1340 + 1340) % 1340 - 30, py = 250 + (i * 71) % 300 + Math.sin(t * 1.3 + i * 2) * 20, a = .4 + .5 * Math.sin(t * 3 + i); if (a > 0) glow(c, px, py, 13, i % 2 ? '#ffe98a' : '#8affe8', a); }
  },
  nightTint(c, L, x0, cw) {
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = lg(c, 0, 0, 0, H, 'rgba(44,18,120,.42)', 'rgba(70,24,130,.36)', 'rgba(36,14,90,.5)'); c.fillRect(x0, 0, cw + 2, H); c.globalCompositeOperation = 'source-over';
    for (const d of L.deco) if (d.k === 'cry' && d.x > x0 - 140 && d.x < x0 + cw + 140) { const y = (d.y || 600) + 4; glow(c, d.x, y - 34, 100, '#7ae8ff', .55); for (const [dx, h, w, a, m] of [[-26, 52, 13, -.42, 1], [26, 60, 14, .38, 2], [0, 92, 18, -.04, 0], [44, 34, 10, .7, 1], [-44, 32, 9, -.75, 2]]) { const k = [['#f0ffff', '#6fdcff', '#2a86e0'], ['#ffe8ff', '#f08aff', '#9a35e0'], ['#e8fff8', '#6affd8', '#1fa69a']][m]; c.save(); c.translate(d.x + dx, y); c.rotate(a); sh(c, `M${-w},0 L${-w},${-h * .72} L0,${-h} L${w},${-h * .72} L${w},0Z`, lg(c, -w, -h, w, 0, ...k), '#3a2a7a', 3); sh(c, `M${-w * .3},0 L${-w * .3},${-h * .74} L0,${-h} L${w * .35},${-h * .74} L${w * .35},0Z`, 'rgba(255,255,255,.45)', null); c.restore(); } }
  }
});
Object.assign(Snd.songs, {
  field2: { bpm: 126, root: 57, lead: '0 . 3 . 7 . 10 . 12 . 10 7 8 . 7 . 5 . 8 . 12 . 10 . 7 . . . 3 . 5 . 7 . 10 . 12 . 15 . 14 . 12 10 12 . . . 8 . 7 . 5 . 3 . 5 . 2 . 0 . . .', bass: '0 7 0 7 -4 3 -4 3 -7 0 -7 0 -2 5 -2 5 3 10 3 10 -2 5 -2 5 -4 3 -4 3 -5 2 0 7', type: 'triangle', v: .13 },
  boss2: { bpm: 176, root: 55, lead: '0 0 . 0 . 0 3 . 0 0 . 0 . 6 5 . 0 0 . 0 . 0 7 . 8 . 7 . 5 . 3 . 12 . 11 . 12 . 8 . 7 . 5 7 8 . . . 10 . 8 . 7 . 5 . 3 5 6 . 7 . 11 .', bass: '0 0 12 0 0 12 0 0 -1 -1 11 -1 -4 -4 8 -4 0 0 12 0 0 12 0 0 -4 -4 8 -4 -5 -5 7 -5', type: 'sawtooth', v: .07 }
});

// ---- アンギャラオーの え（みぎむきが きほん、あしもとが 0,0）
const AS = .43, YE = ['#fff06a', '#fdcf1c', '#cf9208', '#8f5f08'], RE = ['#ff6a58', '#e4242c', '#a01024'], GN = ['#8aee52', '#3cba34', '#1c7a2c'];
function thorn(c, x, y, len, wd, a, k = YE, lw = 9) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-8, -wd); c.quadraticCurveTo(len * .45, -wd * .7, len, wd * .15); c.quadraticCurveTo(len * .4, wd * .55, -8, wd); c.closePath(); c.strokeStyle = OUT; c.lineWidth = lw; c.stroke(); c.fillStyle = lg(c, 0, -wd, 0, wd, k[0], k[1], k[2]); c.fill(); c.restore(); }
function angyaHead(c, p, t) {
  const j = clamp(p.jaw, 0, 1) * .5; for (const [x, y, l, w, a] of [[-34, 24, 120, 26, 2.75], [-40, -30, 200, 36, 3.22], [-22, -84, 210, 36, 3.6], [34, -120, 120, 24, 4.05]]) thorn(c, x, y, l + Math.sin(t * 2 + x) * 4, w, a, GN);
  sh(c, 'M20,-50 L190,-62 L170,20 L40,30Z', lg(c, 20, 0, 190, 0, '#5a0a1c', '#a01830'), OUT, 8);
  c.save(); c.translate(40, -30); c.rotate(j); sh(c, 'M4,2 C50,-8 110,-2 146,-4 L132,8 C96,14 40,14 4,10Z', '#f0687a', OUT, 4); for (const [x, h] of [[66, 24], [94, 20], [118, 30], [138, 24]]) sh(c, `M${x - 9},6 L${x},${-h} L${x + 9},6Z`, IVO[0], OUT, 4);
  sh(c, 'M-46,-8 C0,10 90,12 150,2 C160,34 136,72 108,92 L92,66 C40,74 -30,80 -76,44Z', lg(c, 0, 0, 0, 90, ...GN), OUT, 9); ln(c, 'M-10,40 C30,52 70,46 100,34', GN[2], 5); c.restore();
  for (const [x, h] of [[96, 24], [122, 26], [150, 28], [184, 40], [204, 26]]) sh(c, `M${x - 10},-60 L${x + 1},${-60 + h} L${x + 11},-62Z`, IVO[0], OUT, 4);
  sh(c, 'M-80,30 C-96,-50 -60,-128 30,-146 C80,-154 118,-130 158,-136 C204,-140 230,-112 218,-78 C214,-60 200,-54 184,-58 C140,-74 96,-62 66,-44 C52,-34 44,-10 34,6 C0,36 -50,48 -80,30Z', lg(c, -20, -146, 30, 30, ...GN), OUT, 9);
  thorn(c, -34, 6, 92, 22, 2.5, GN); thorn(c, 6, -138, 96, 18, 4.3, GN); sh(c, 'M-10,-60 C10,-40 20,-10 6,20', null, GN[2], 5); el(c, 196, -112, 8, 6, '#0f4a1c', null, 0, .5); el(c, 166, -120, 8, 6, '#0f4a1c', null, 0, .5); el(c, 120, -122, 30, 7, 'rgba(230,255,170,.6)', null, 0, .1);
  if (p.dizzy) { el(c, 74, -92, 22, 22, '#fff', OUT, 6); swirl(c, 74, -92, 14, t * 5, '#5a2030'); } else { if (p.rage) glow(c, 76, -92, 60, '#ff5a1a', .8); sh(c, 'M44,-108 L106,-90 C104,-70 72,-68 56,-80 C48,-88 44,-98 44,-108Z', '#fff', OUT, 6); el(c, 80, -87, 11, 11, rg(c, 80, -87, 12, '#ffe36b', '#ff9a1a', '#c84a0a')); el(c, 82, -87, 3.4, 8, '#200a12'); sh(c, 'M30,-124 L112,-100 L118,-84 L40,-104Z', GN[2], OUT, 5); }
}
// p: {t, rear, crouch, head:[x,y,rot], jaw, step(4), dizzy, rage}
function drawAngya(c, p) {
  const t = p.t, by = (p.crouch || 0) * 96 + Math.sin(t * 2.2) * 4, rear = p.rear || 0, S = p.step || [0, 0, 0, 0];
  const grp = f => { c.save(); c.translate(-250, -90); c.rotate(-rear * .24); c.translate(250, 90); f(); c.restore(); };
  const wp = (x, y) => { const w = clamp((-y - 380) / 270, 0, 1) * clamp((x - 120) / 190, 0, 1); return [x + p.head[0] * w, y + p.head[1] * w]; }, bend = d => d.replace(/(-?\d+),(-?\d+)/g, (_, x, y) => wp(+x, +y).map(Math.round).join());
  const leg = (hx, hy, r, kx, fx, up, near) => {
    const ky = -196 + by * .55 - up * .7, fy = -30 - up, Y = near ? YE : [YE[1], YE[2], YE[3]], K = near ? RE : [RE[1], RE[2], '#6a0a1c']; hy += by;
    caps(c, [[hx, hy, r, kx, ky, 76]], lg(c, 0, hy - r, 0, ky + 60, Y[0], Y[1], Y[2]), 10); caps(c, [[kx, ky + 6, 78, fx - 6, fy - 34, 66]], lg(c, kx - 78, 0, kx + 88, 0, K[0], K[1], K[2]), 10);
    for (const q of [-56, -2, 52]) thorn(c, kx + q, ky - 24, 66, 30, -1.57 + q * .006, K, 8); caps(c, [[kx, ky + 22, 73, fx - 6, fy - 34, 63]], lg(c, kx - 78, 0, kx + 88, 0, K[0], K[1], K[2]), 0); ln(c, `M${(kx - 44) | 0},${(ky + 46) | 0} L${kx | 0},${(ky + 76) | 0} L${(kx + 46) | 0},${(ky + 40) | 0}`, K[2], 6);
    el(c, fx, fy - 2, 98, 42, lg(c, 0, fy - 36, 0, fy + 36, ...K), OUT, 10); for (const q of [-52, 14, 76]) { el(c, fx + q, fy + 4, 34, 29, lg(c, 0, fy - 18, 0, fy + 30, ...K), OUT, 6); claw(c, fx + q + 14, fy + 8, 60, 20, .5); }
  };
  // しっぽ
  const N = 30, P = [[-230, -320 + by], [-640, -130], [-980, -330 + Math.sin(t * 1.4) * 24], [-640 + Math.sin(t * 1.7) * 26, -590 + Math.sin(t * 1.4) * 20]], pts = []; for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, f = k => v * v * v * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u * u * u * P[3][k]; pts.push([f(0), f(1), lerp(112, 5, Math.pow(u, .8))]); }
  for (let i = 3; i < N - 3; i += 3) { const [x, y, r] = pts[i], a = Math.atan2(pts[i + 1][1] - y, pts[i + 1][0] - x) + Math.PI / 2; thorn(c, x + Math.cos(a) * r * .75, y + Math.sin(a) * r * .75, r * .5 + 44, 22, a + .3); }
  const run = (g, off, col, ex = 0) => { c.strokeStyle = col; for (let i = 1; i <= N; i++) { const r = pts[i][2]; c.lineWidth = r * 2 * g + ex; c.beginPath(); c.moveTo(pts[i - 1][0], pts[i - 1][1] + off * r); c.lineTo(pts[i][0], pts[i][1] + off * r); c.stroke(); } }; run(1, 0, OUT, 11); run(1, 0, YE[2]); run(.78, -.18, YE[1]); run(.3, -.48, YE[0]);
  c.strokeStyle = 'rgba(130,80,5,.55)'; c.lineWidth = 5; for (let i = 3; i < N; i += 2) { const [x, y, r] = pts[i], q = Math.atan2(y - pts[i - 1][1], x - pts[i - 1][0]); c.beginPath(); c.arc(x, y, r * .84, q - 1.1, q + 1.1); c.stroke(); }
  leg(-130, -290, 84, -110, -100, S[1], false); grp(() => leg(400, -330, 84, 450, 480, S[2], false));
  grp(() => {
    c.save(); c.translate(0, by); for (const [x, y, l, w, a] of [[-300, -400, 90, 34, 3.9], [-210, -446, 120, 42, 4.1], [-100, -490, 165, 52, 4.25], [30, -520, 200, 60, 4.35], [150, -530, 150, 46, 4.3], [244, -560, 110, 36, 4.0], [300, -620, 90, 30, 3.8]]) thorn(c, ...wp(x, y), l, w, a);
    sh(c, bend('M-352,-390 C-270,-480 -80,-536 90,-540 C200,-544 250,-610 300,-690 L470,-640 C462,-560 520,-440 470,-330 C420,-214 220,-150 40,-160 C-130,-168 -290,-190 -350,-270 C-376,-310 -376,-356 -352,-390Z'), lg(c, 0, -600, 60, -160, YE[0], YE[1], YE[2]), OUT, 11);
    sh(c, bend('M470,-640 C462,-560 520,-440 470,-330 C420,-214 220,-150 90,-162 C220,-220 310,-320 326,-430 C336,-510 350,-590 380,-664Z'), lg(c, 320, -500, 490, -300, '#ffe2a0', '#ffc765', '#d99530'), OUT, 7); ln(c, bend('M352,-566 C390,-546 430,-548 470,-566 M334,-478 C380,-450 440,-452 488,-474 M318,-390 C370,-350 440,-350 484,-376 M280,-316 C330,-270 400,-262 448,-286 M214,-240 C260,-204 320,-196 370,-218'), '#b87420', 6);
    for (const [x, y] of [[-250, -390], [-160, -430], [-60, -450], [40, -460], [-200, -320], [-100, -350], [0, -370], [-140, -250], [-40, -270], [60, -290], [230, -520], [280, -590]]) ln(c, `M${x - 40},${y - 14} L${x},${y + 24} L${x + 42},${y - 16}`, 'rgba(150,95,8,.6)', 6); el(c, -60, -494, 120, 13, 'rgba(255,255,220,.6)', null, 0, -.16); c.restore();
    c.save(); c.translate(396 + p.head[0], -664 + by + p.head[1]); c.rotate(p.head[2]); c.scale(1.12, 1.12); angyaHead(c, p, t); c.restore();
  });
  leg(-250, -310, 112, -330, -372, S[0], true); grp(() => { leg(180, -350, 112, 150, 190, S[3], true); c.save(); c.translate(0, by); thorn(c, 130, -420, 170, 60, 3.5); thorn(c, 180, -450, 120, 46, 3.9); c.restore(); });
}
class Boss2 extends Boss {
  constructor(x) { super(x); Object.assign(this, { name: 'アンギャラオー', max: 2000, hp: 2000, hw: 190, hh: 320, head: [0, 0, 0], rear: 0, step: [0, 0, 0, 0], spawn: 11, jaw: 0 }); }
  wx(lx) { return this.x + lx * AS * this.dir; }
  get starPos() { return [this.wx(440 + this.head[0]), GY + (-840 + this.head[1] + this.crouch * 96) * AS]; }
  get alert() { return this.st === 'meteor' && this.t < 3.2 ? 'いんせきが くる！ あかい まるから にげて！' : null; }
  get count() { const r = this.hp / this.max; return r > .66 ? 3 : r > .33 ? 4 : 5; }
  volley(p) { // しゅじんこうの まわりに すきまを あけて おとす
    const ks = [-3, -2, -1, 1, 2, 3].filter(k => p.x + k * 215 > 50 && p.x + k * 215 < G.L.w - 50).sort(() => Math.random() - .5).slice(0, this.count - 1); for (const k of [0, ...ks]) G.rocks.push({ x: p.x + k * 215, t: -Math.abs(k) * .12, T: 1.45, s: rand(.9, 1.15) });
  }
  next(p) { this.dir = p.x < this.x ? -1 : 1; this.n++; const s = this.n % 3 === 2 ? 'meteor' : Math.abs(p.x - this.x) < 400 && this.last !== 'bite' ? 'bite' : 'stomp'; this.last = s; this.set(s); this.vol = 0; if (s === 'meteor') Snd.play('roar'); }
  update(dt, p) {
    this.t2 += dt; this.flash -= dt; if (this.st !== 'down') dt *= this.slow > 0 ? .65 : 1; this.slow -= dt; this.t += dt; this.burnTick(dt); const t = this.t, far = Math.abs(p.x - this.x);
    let hd = [0, Math.sin(this.t2 * 2) * 6, 0], jaw = .15, rear = 0, cr = 0, k = 9, st = [0, 0, 0, 0]; const walk = () => { st = [0, 1, 2, 3].map(i => Math.max(0, Math.sin(this.t2 * 8 + [0, 3.1, 0, 3.1][i])) * 34); };
    if (this.st === 'intro') { if (t > .5) { jaw = 1; hd = [-10, -30, -.3]; if (!this.done) { this.done = true; Snd.play('roar'); G.shake = 1.6; } if (t % .1 < dt) Fx.add({ x: this.wx(600), y: GY - 300, kind: 'ring', size: 260, life: .5, col: '#ffb06a' }); } if (t > 2.7) this.set('idle'); }
    else if (this.st === 'idle') { this.dir = p.x < this.x ? -1 : 1; if (far > 330) { this.x += this.dir * 80 * dt; walk(); } this.x = clamp(this.x, 340, G.L.w - 340); if (t > 1.5) this.next(p); }
    else if (this.st === 'bite') { const T = .95, a = this.x + this.dir * 70, b = this.x + this.dir * 400; if (t < T) { this.zone = { x: (a + b) / 2, w: 330, y: GY - 210, h: 210, k: t / T }; hd = [-70, 10, -.25]; jaw = 1; } else { this.zone = null; k = 26; hd = t < T + .25 ? [190, 330, .25] : [60, 120, .1]; jaw = t < T + .12 ? 1 : 0; if (!this.done) { this.done = true; Snd.play('tail'); G.shake = .25; G.slashes.push({ x: this.x + this.dir * 250, y: GY - 110, dir: this.dir, t: 0 }); } if (t < T + .2) G.hitHero(Math.min(a, b), Math.max(a, b), GY - 200, GY, 10, this.dir); } if (t > T + .8) this.set('idle'); }
    else if (this.st === 'stomp') { const T = 1; if (t < T) { rear = ease(t / .6); jaw = .7; this.zone = { x: this.x, w: 1000, y: GY - 46, h: 46, k: t / T }; } else { k = 34; this.zone = null; if (!this.done) { this.done = true; Snd.play('stomp'); G.shake = .55; for (const d of [-1, 1]) G.waves.push({ x: this.x + d * 120, d, t: 0 }); for (let i = 0; i < 14; i++) Fx.add({ x: this.wx(300) + rand(-90, 90), y: GY, vx: rand(-200, 200), vy: rand(-160, -20), kind: 'smoke', size: 26, col: '#e0c8d8', life: .7, drag: 2 }); } } if (t > T + .9) this.set('idle'); }
    else if (this.st === 'meteor') { jaw = 1; hd = [-20, -40, -.42 + Math.sin(t * 30) * .015]; if (this.vol < 2 && t > .5 + this.vol * 1.9) { this.vol++; this.volley(p); Snd.play('charge'); G.shake = .5; } if (t > 4.5) { this.set('tired'); Fx.text(this.x, GY - 390, 'チャンス！', '#ffe24a', 56); } }
    else if (this.st === 'tired') { this.dizzy = true; cr = .7; jaw = .6; hd = [60, 170 + Math.sin(t * 4) * 12, .25]; if (t > 3) { this.dizzy = false; this.set('idle'); } }
    else if (this.st === 'down') { this.dizzy = true; cr = 1; jaw = .5; hd = [90, 330, .3]; }
    else if (this.st === 'friend') { this.dizzy = false; jaw = .75; hd = [0, -20 + Math.sin(t * 6) * 26, -.08]; rear = .12 + Math.sin(t * 6) * .12; }
    const q = 1 - Math.exp(-k * dt); this.head = this.head.map((v, i) => lerp(v, hd[i], q)); this.jaw = lerp(this.jaw, jaw, q); this.rear = lerp(this.rear, rear, q); this.crouch = lerp(this.crouch, cr, q); this.step = this.step.map((v, i) => lerp(v, st[i], 1 - Math.exp(-14 * dt)));
    if (!['intro', 'down', 'friend'].includes(this.st)) { if (far < 140 && p.y > GY - 280) G.hurtHero(4, p.x < this.x ? -1 : 1); this.minions(dt, p, 14, 2); }
  }
  draw(c) {
    el(c, this.x, GY + 4, 250, 17, 'rgba(20,8,50,.45)'); const pose = { t: this.t2, rear: this.rear, crouch: this.crouch, head: this.head, jaw: this.jaw, step: this.step, dizzy: this.dizzy, rage: this.hp < this.max * .5 };
    c.save(); c.translate(this.x, GY + 6); c.scale(this.dir, 1); this.cel = this.cel || new Cel(900, 520, 460, 490, 1.15); this.cel.put(c, ['idle', 'tired', 'down', 'meteor', 'friend'].includes(this.st) ? 3 : 2, k => { k.save(); k.scale(AS, AS); drawAngya(k, pose); k.restore(); if (this.flash > 0) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(255,255,255,.34)'; k.fillRect(-460, -490, 900, 520); } }); c.restore();
  }
}
// ---- なかまの メガガオー
const ALS = .33;
class Ally {
  constructor(x, y) { Object.assign(this, { x, y, dir: 1, cd: 2.5, st: 'follow', t: 0, t2: 0, hx: -40, hy: -440, cr: 0, CD: 6 }); }
  aim() { // てきが いちばん おおい むきと たかさを えらぶ
    let best = null, n = 0; const fs = G.foes.filter(f => !f.dead && f.pop > .3 && f.x > G.cam + 10 && f.x < G.cam + W - 10); for (const f of fs) { const d = f.x < this.x ? -1 : 1, k = fs.filter(o => (o.x < this.x ? -1 : 1) === d && Math.abs(o.y - f.y) < 60).length; if (k > n) { n = k; best = { dir: d, y: f.y }; } } const b = G.boss; if (!best && b && b.hp > 0 && b.st !== 'intro') best = { dir: b.x < this.x ? -1 : 1, y: GY }; return best;
  }
  update(dt, h) {
    this.t += dt; this.t2 += dt; const busy = this.st !== 'follow', cele = G.down > 2.6; this.cd = Math.max(0, this.cd - dt); // うちはじめから 6びょう
    if (!busy) { const tx = cele ? h.x + 150 : h.x - h.dir * 150; this.x = lerp(this.x, clamp(tx, 60, G.L.w - 60), 1 - Math.exp(-3.2 * dt)); this.y = lerp(this.y, Math.min(h.y, G.floorAt(this.x)) - 20 + Math.sin(this.t2 * 3) * 7, 1 - Math.exp(-5 * dt)); this.dir = h.dir; if (this.cd <= 0 && !G.down && !(G.intro > 0)) { const a = this.aim(); if (a) { this.st = 'charge'; this.t = 0; this.dir = a.dir; this.ty = a.y; this.seen = new Set(); Snd.play('charge'); } } }
    else { this.y = lerp(this.y, this.ty, 1 - Math.exp(-9 * dt)); if (this.st === 'charge' && this.t > .6) { this.st = 'fire'; this.t = 0; this.cd = this.CD - .6; Snd.play('beam'); G.shake = Math.max(G.shake, .35); } if (this.st === 'fire') { if (this.t < .85) this.hit(); if (this.t > 1.05 || G.down) { this.st = 'follow'; } } }
    const q = 1 - Math.exp(-12 * dt); this.hx = lerp(this.hx, busy ? -185 : -40, q); this.hy = lerp(this.hy, busy ? -150 : -440, q); this.cr = lerp(this.cr, busy ? 1 : 0, q);
  }
  get my() { return this.ty - 62; }
  hit() { const y = this.my; for (const f of G.foes) if (!f.dead && !this.seen.has(f) && (f.x - this.x) * this.dir > -20 && Math.abs(f.y - 40 - y) < 80 && f.x > G.cam - 40 && f.x < G.cam + W + 40) { this.seen.add(f); G.damageFoe(f, 60, ['fire', 'wind'], this.dir, true); } const b = G.boss; if (b && b.hp > 0 && !this.seen.has(b) && (b.x - this.x) * this.dir > -60) { this.seen.add(b); b.hurt(18, ['basic'], b.x - this.dir * 100, y); } }
  draw(c, t) {
    const busy = this.st !== 'follow', b = Math.sin(this.t2 * 2), up = busy ? 0 : 1; el(c, this.x, Math.min(G.floorAt(this.x), 640) + 4, 70, 9, 'rgba(20,8,40,.3)'); c.save(); c.translate(this.x, this.y + 4); c.scale(-this.dir, 1); this.cel = this.cel || new Cel(470, 310, 210, 295);
    this.cel.put(c, busy ? 2 : 3, k => { k.scale(ALS, ALS); drawBoss(k, { t: this.t2, head: [this.hx, this.hy, 0], jaw: busy ? 1 : .35, glow: busy, armF: G.down > 2.6 ? [-300, -520 + b * 40] : [-300, -260 + b * 14], armB: [330, -280 - b * 14], lift: up * (24 + b * 14), flap: Math.sin(this.t2 * (busy ? 3 : 8)) * .32, crouch: this.cr, happy: !busy, tail: null }); }); c.restore();
    const mx = this.x + this.dir * 103; if (this.st === 'charge') { const r = 12 + this.t * 50; glow(c, mx, this.my, r * 1.8, '#ff3a2a', .8); glow(c, mx, this.my, r * 1.2, '#5aff4a', .8); el(c, mx, this.my, r * .35, r * .35, '#fffbe0'); }
  }
  drawBeam(c, t) { if (this.st !== 'fire') return; const k = Math.min(1, this.t / .08, (1.05 - this.t) / .2); if (k > 0) drawBigBeam(c, this.x + this.dir * 98, this.my, 1350, this.dir, t, k * .95); }
}
function drawRock(c, r, t) { // いんせき
  const k = clamp(r.t / r.T, 0, 1); if (r.t < 0) return; const a = .25 + .35 * k + .15 * Math.sin(t * 24); c.save(); c.translate(r.x, GY + 7); el(c, 0, 0, 66, 15, `rgba(255,30,30,${a})`, '#ff4a3a', 5); el(c, 0, 0, 66 * k, 15 * k, `rgba(255,210,70,${a})`); c.restore(); if (k < .8) txt(c, '！', r.x, GY - 46 + Math.sin(t * 14) * 5, 50, '#ff3a2a', '#fff');
  const q = (r.t - r.T + .55) / .55; if (q > 0 && q <= 1) { c.save(); c.translate(r.x + (1 - q) * 300, GY - 38 - (1 - q) * 760); c.scale(r.s, r.s); c.save(); c.rotate(-1.19); c.fillStyle = lg(c, 0, 0, 230, 0, '#fff3a0', '#ff8a2a', 'rgba(255,60,30,0)'); c.beginPath(); c.moveTo(-54, 0); c.bezierCurveTo(-50, -74, 60, -60, 240, Math.sin(t * 30) * 10); c.bezierCurveTo(60, 60, -50, 74, -54, 0); c.fill(); c.restore(); glow(c, 0, 0, 92, '#ff9a3a', .8); c.rotate(t * 5); sh(c, 'M-40,-8 L-28,-34 L4,-42 L34,-26 L42,6 L24,36 L-8,42 L-34,24Z', rg(c, -8, -10, 56, '#e08a5a', '#8a3a2a', '#4a1a24'), OUT, 6); el(c, -10, -12, 11, 9, '#5a2028'); el(c, 14, 10, 9, 8, '#5a2028'); el(c, 14, -18, 6, 5, '#ffb04a'); el(c, -16, 16, 6, 5, '#ffb04a'); c.restore(); }
}
