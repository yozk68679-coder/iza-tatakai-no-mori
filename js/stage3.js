// ステージ3「かいぞくの いりえ」・ホネラオー・なかまの アンギャラオー
'use strict';
const SEA = { hp: 40, atk: 10 }; // ザコの たいりょくと こうげきりょく
const sandy = a => a.map(s => ({ ...s, sand: true }));
function field3Level() {
  const foes = [], g = (x, y, ...els) => els.forEach((e, i) => foes.push([e, x + i * 66, y]));
  g(860, 600, 'ice', 'iron', 'wind'); g(1420, 600, 'fire', 'thunder', 'ice'); g(2060, 600, 'iron', 'wind', 'fire', 'ice'); g(2740, 520, 'thunder', 'iron', 'ice'); g(3480, 600, 'wind', 'fire', 'iron', 'thunder'); g(4180, 600, 'ice', 'thunder', 'wind'); g(4760, 510, 'iron', 'fire', 'ice'); g(5420, 600, 'thunder', 'wind', 'iron', 'fire'); g(5880, 600, 'ice', 'iron', 'thunder');
  return {
    name: 'field3', next: 'boss3', w: 6700, gate: 6400, night: true, sea: true, stone: true, foeHp: SEA.hp, foeAtk: SEA.atk, foes,
    solids: sandy([{ x: -200, y: 600, w: 1960, h: 300 }, { x: 1890, y: 600, w: 740, h: 300 }, { x: 2630, y: 520, w: 560, h: 300 }, { x: 3320, y: 600, w: 1240, h: 300 }, { x: 4560, y: 510, w: 560, h: 300 }, { x: 5250, y: 600, w: 1700, h: 300 }]),
    plats: [{ x: 600, y: 450, w: 220 }, { x: 1180, y: 445, w: 230 }, { x: 2200, y: 450, w: 220 }, { x: 3560, y: 450, w: 230 }, { x: 3900, y: 330, w: 220 }, { x: 5560, y: 450, w: 230 }],
    gems: [[670, 390], [740, 390], [1260, 385], [1330, 385], [1790, 450], [1825, 425], [1860, 450], [2270, 390], [2340, 390], [2900, 460], [3225, 440], [3255, 420], [3285, 440], [3640, 390], [3710, 390], [3970, 270], [4040, 270], [4820, 450], [5155, 440], [5185, 420], [5215, 440], [5640, 390], [5710, 390], [6180, 540], [6240, 540], [6300, 540]],
    deco: [{ k: 'palm', x: 110 }, { k: 'barrel', x: 330 }, { k: 'sign', x: 500 }, { k: 'chest', x: 1060 }, { k: 'palm', x: 1580 }, { k: 'anchor', x: 1960 }, { k: 'wreck', x: 2480 }, { k: 'barrel', x: 3110, y: 520 }, { k: 'palm', x: 3410 }, { k: 'jolly', x: 3820 }, { k: 'chest', x: 4420 }, { k: 'anchor', x: 4640, y: 510 }, { k: 'palm', x: 5060, y: 510 }, { k: 'barrel', x: 5330 }, { k: 'wreck', x: 5800 }, { k: 'sign', x: 6120 }, { k: 'jolly', x: 6240 }, { k: 'arch', x: 6400, w: 330, h: 390, cr: true }, { k: 'chest', x: 6600 }]
  };
}
function arena3Level() { return { name: 'boss3', arena: true, night: true, sea: true, stone: true, foeHp: SEA.hp, foeAtk: SEA.atk, w: 1700, solids: sandy([{ x: -200, y: 600, w: 2100, h: 300 }]), plats: [], foes: [], gems: [], deco: [{ k: 'jolly', x: 90 }, { k: 'chest', x: 330 }, { k: 'wreck', x: 850 }, { k: 'barrel', x: 1330 }, { k: 'palm', x: 1590 }] }; }

// ---- うみの かざり
const WOOD = ['#c08a58', '#8a5638', '#553028'];
const DECO3 = {
  palm(c) { sh(c, 'M-14,4 C-6,-70 6,-130 40,-196 L58,-188 C30,-120 22,-60 18,4Z', lg(c, -14, 0, 40, 0, '#c89a68', '#8a5c40', '#5a3a34'), OUT, 6); ln(c, 'M-8,-30 L20,-24 M-2,-66 L24,-58 M8,-104 L32,-94 M22,-142 L44,-130', 'rgba(60,30,30,.5)', 4); for (const [a, s] of [[-2.9, 1], [-2.4, 1.05], [-1.7, .85], [-.9, 1], [-.3, 1.05], [.25, .9]]) at(c, 50, -194, a, s, () => { sh(c, 'M0,-6 C40,-34 90,-30 128,14 C108,6 100,8 92,16 C82,6 72,6 62,14 C50,4 40,6 30,12 C18,8 8,8 0,6Z', lg(c, 0, -30, 0, 14, '#7ae08a', '#2a9a68', '#14604e'), '#0e3a3c', 5); ln(c, 'M6,-2 C40,-18 80,-14 116,8', 'rgba(220,255,200,.5)', 2.5); }); el(c, 42, -184, 10, 10, '#8a5638', OUT, 4); el(c, 60, -180, 10, 10, '#a06a44', OUT, 4); },
  barrel(c) { sh(c, 'M-28,2 C-38,-24 -38,-44 -28,-70 H28 C38,-44 38,-24 28,2Z', lg(c, -34, 0, 34, 0, ...WOOD), OUT, 5); ln(c, 'M-12,-68 C-16,-40 -16,-24 -12,0 M12,-68 C16,-40 16,-24 12,0', 'rgba(50,20,20,.4)', 3); sh(c, 'M-33,-58 H33 L35,-46 H-35Z M-35,-20 H35 L33,-8 H-33Z', lg(c, -34, 0, 34, 0, '#c8d0e0', '#7a86a0', '#4a5470'), OUT, 3); el(c, 0, -70, 28, 7, '#a87048', OUT, 4); },
  chest(c) { glow(c, 0, -44, 90, '#ffd84a', .55); sh(c, 'M-48,-40 C-54,-88 54,-88 48,-40Z', lg(c, 0, -80, 0, -40, '#7a4630', '#4a2824'), OUT, 5); for (const [x, y] of [[-32, -40], [-16, -48], [2, -52], [20, -47], [34, -40], [-6, -42], [12, -40]]) el(c, x, y, 11, 8, '#ffd23a', '#a8680e', 2.5); evGem(c, -22, -54, 7, G_RD, 0); evGem(c, 24, -56, 7, G_CY, 0); sh(c, 'M-50,-38 H50 V2 H-50Z', lg(c, 0, -38, 0, 2, ...WOOD), OUT, 5); sh(c, 'M-50,-38 H-38 V2 H-50Z M38,-38 H50 V2 H38Z M-10,-42 H10 V-16 H-10Z', goldV(c, -40, 0), OUT, 3); el(c, 0, -29, 3.5, 4.5, OUT); star(c, -36, -62, 8, 0, '#fff'); star(c, 6, -66, 6, 0, '#fff'); },
  anchor(c) { c.rotate(.22); const p = 'M0,-104 V-6 M-26,-84 H26 M-48,-34 C-40,0 40,0 48,-34'; ln(c, p, OUT, 22); ln(c, p, '#7a90a8', 12); ln(c, 'M-3,-100 V-12', '#c8dcea', 3); sh(c, 'M-60,-26 L-46,-52 L-32,-28Z M60,-26 L46,-52 L32,-28Z', '#7a90a8', OUT, 5); el(c, 0, -116, 13, 13, null, OUT, 13); el(c, 0, -116, 13, 13, null, '#9ab0c4', 6); },
  jolly(c) { rr(c, -6, -222, 12, 226, 4, lg(c, -6, 0, 6, 0, ...WOOD), OUT, 5); el(c, 0, -226, 10, 10, '#ffc832', OUT, 4); sh(c, 'M8,-212 C40,-226 70,-198 124,-212 L112,-176 L126,-136 C80,-122 50,-150 8,-134Z', lg(c, 8, -212, 124, -134, '#3a3450', '#1c1830'), OUT, 5); jollySkull(c, 62, -176, .3); },
  wreck(c) { c.rotate(-.1); sh(c, 'M-190,14 C-206,-40 -200,-92 -226,-138 L-150,-116 L120,-100 L206,-128 C190,-60 150,-10 110,18Z', lg(c, 0, -130, 0, 10, '#a8745a', '#6e4450', '#3a2844'), OUT, 7); ln(c, 'M-204,-98 L180,-84 M-200,-62 L166,-50 M-196,-26 L142,-16', 'rgba(40,20,40,.55)', 5); sh(c, 'M-120,-78 L-76,-86 L-60,-50 L-88,-34 L-126,-48Z', '#1e1430', OUT, 5); for (const x of [0, 60, 116]) { el(c, x, -66, 15, 15, '#1e1430', '#c89a4a', 5); } rr(c, -40, -270, 16, 168, 4, lg(c, -40, 0, -24, 0, ...WOOD), OUT, 6); sh(c, 'M-22,-258 C40,-246 70,-210 84,-150 L60,-160 L44,-140 L22,-158 L-2,-142 L-22,-152Z', lg(c, 0, -258, 60, -150, '#e8e0d8', '#a89ab0'), OUT, 5); jollySkull(c, 20, -196, .27); }
};
function jollySkull(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); bone(c, 0, 26, .5, 1.6, 8); bone(c, 0, 26, -.5, 1.6, 8); sh(c, 'M-44,0 C-50,-60 50,-60 44,0 L28,14 V32 H-28 V14Z', '#f4ecd8', OUT, 8); el(c, -17, -8, 12, 14, OUT); el(c, 17, -8, 12, 14, OUT); ln(c, 'M-10,20 V32 M0,20 V32 M10,20 V32', OUT, 5); c.restore(); }
const BONE = 'M-34,-7 C-40,-24 -62,-18 -56,-2 C-64,14 -42,24 -34,8 H34 C42,24 64,14 56,-2 C62,-18 40,-24 34,-7Z', BO = ['#fffdf0', '#ece0c0', '#b09a78'];
function bone(c, x, y, rot, s = 1, lw = 6) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); sh(c, BONE, lg(c, 0, -18, 0, 18, ...BO), OUT, lw); ln(c, 'M-30,-3 H28', 'rgba(255,255,255,.85)', 2.5); c.restore(); }
function sandTop(c, s, R) { // すなはま
  c.beginPath(); c.moveTo(s.x - 7, s.y + 4); c.quadraticCurveTo(s.x - 4, s.y - 5, s.x + 8, s.y - 5); c.lineTo(s.x + s.w - 8, s.y - 5); c.quadraticCurveTo(s.x + s.w + 4, s.y - 5, s.x + s.w + 7, s.y + 4); let x = s.x + s.w + 7; c.lineTo(x, s.y + 24); while (x > s.x - 7) { const d = Math.min(x - s.x + 7, 50 + R() * 50); c.quadraticCurveTo(x - d / 2, s.y + 38 + R() * 24, x - d, s.y + 26 + R() * 6); x -= d; } c.closePath(); c.strokeStyle = '#5a3a3c'; c.lineWidth = 6; c.stroke(); c.fillStyle = lg(c, 0, s.y - 5, 0, s.y + 50, '#fff2c0', '#f0cf88', '#c8965a'); c.fill();
  for (let i = 0; i < s.w / 24; i++) el(c, s.x + 12 + R() * (s.w - 24), s.y + 8 + R() * 18, 2 + R() * 3, 1.6, i % 3 ? 'rgba(150,100,60,.5)' : 'rgba(255,255,255,.8)');
  for (let i = 0; i < s.w / 260; i++) { const q = s.x + 50 + R() * (s.w - 100); if (R() > .5) { star(c, q, s.y + 1, 15, R() * 2, OUT, 5, .5); star(c, q, s.y + 1, 11, 0, '#ff8a6a', 5, .5); } else { el(c, q, s.y - 4, 11, 8, '#ffd8e8', OUT, 3); ln(c, `M${q | 0},${s.y + 2} L${(q - 6) | 0},${s.y - 8} M${q | 0},${s.y + 2} L${(q + 6) | 0},${s.y - 8} M${q | 0},${s.y + 2} V${s.y - 10}`, '#d88aa8', 2); } }
}
// ---- よるの うみの はいけい
{
  const stone = Bg.stone, night = Bg.nightField, tint = Bg.nightTint, leaves = Bg.leaves;
  Object.assign(Bg, {
    build3() {
      if (this.sky3) return; this.build2(); let c; const R = rng(33);
      [this.sky3, c] = mk(W, H); c.fillStyle = lg(c, 0, 0, 0, 400, '#0c1240', '#1c3a80', '#2a7aa8', '#7ae0d0'); c.fillRect(0, 0, W, 400); for (let i = 0; i < 110; i++) { c.globalAlpha = .4 + R() * .6; const r = .8 + R() * 1.7; el(c, R() * W, R() * 300, r, r, '#fff'); } c.globalAlpha = 1; for (let i = 0; i < 8; i++) star(c, R() * W, R() * 230, 5 + R() * 5, 0, '#d8fff0');
      glow(c, 960, 150, 240, '#c8fff0', .7); el(c, 960, 150, 84, 84, rg(c, 940, 130, 110, '#ffffff', '#eafff0', '#a8e8d8')); el(c, 935, 130, 14, 11, 'rgba(120,190,180,.4)'); el(c, 985, 170, 20, 15, 'rgba(120,190,180,.4)'); el(c, 990, 118, 9, 7, 'rgba(120,190,180,.4)');
      c.fillStyle = lg(c, 0, 380, 0, H, '#5ad0c8', '#2288a8', '#14507e', '#0a2450'); c.fillRect(0, 380, W, H - 380); c.fillStyle = 'rgba(230,255,240,.35)'; for (let i = 0; i < 15; i++) { const w = 100 - i * 2 + R() * 40; c.beginPath(); c.roundRect(960 - w / 2 + (R() - .5) * 30, 388 + i * 14, w, 4, 2); c.fill(); }
      [this.ships, c] = mk(1800, 420); const ship = (x, y, s, dir) => { c.save(); c.translate(x, y); c.scale(s * dir, s); const D = '#1c2a5a', D2 = '#2a4078'; sh(c, 'M-150,-40 L-120,20 H110 L160,-50 L120,-34 H-110Z', D, null); for (const [mx, h] of [[-80, 190], [0, 230], [76, 180]]) { c.fillStyle = D; c.fillRect(mx - 3, -h, 6, h - 30); sh(c, `M${mx - 44},${-h + 20} Q${mx + 14},${-h + 50} ${mx - 38},${-h + 92} H${mx + 40} Q${mx + 66},${-h + 56} ${mx + 40},${-h + 20}Z M${mx - 50},${-h + 100} Q${mx + 14},${-h + 126} ${mx - 46},${-52} H${mx + 46} Q${mx + 72},${-h + 130} ${mx + 48},${-h + 100}Z`, D2, null); } sh(c, 'M2,-230 L40,-220 L2,-206Z', '#b03a5a', null); for (const q of [-84, -40, 4, 48, 92]) el(c, q, -10, 6, 6, '#ffd86a'); c.restore(); };
      const isle = (x, w, h) => { c.beginPath(); c.moveTo(x - w, 420); c.quadraticCurveTo(x - w * .7, 420 - h * .5, x - w * .35, 420 - h * .8); c.quadraticCurveTo(x, 420 - h * 1.15, x + w * .4, 420 - h * .7); c.quadraticCurveTo(x + w * .8, 420 - h * .4, x + w, 420); c.fillStyle = lg(c, 0, 420 - h, 0, 420, '#2a5a88', '#1a3a6a'); c.fill(); };
      isle(220, 200, 190); isle(1500, 230, 230); el(c, 1470, 280, 22, 26, '#12284e'); el(c, 1540, 280, 22, 26, '#12284e'); sh(c, 'M1504,306 L1492,328 H1516Z', '#12284e', null); ship(640, 396, 1, 1); ship(1080, 400, .62, -1);
      const lay = (src, ...cols) => { const [cv, k] = mk(src.w, src.h); k.drawImage(src, 0, 0, src.w, src.h); k.globalCompositeOperation = 'source-atop'; k.fillStyle = lg(k, 0, 0, 0, src.h, ...cols); k.fillRect(0, 0, src.w, src.h); return cv; }; this.clouds3 = lay(this.clouds, 'rgba(70,130,190,.78)', 'rgba(90,190,200,.7)'); this.front3 = lay(this.front, 'rgba(10,50,90,.5)', 'rgba(10,40,80,.5)');
      this.level(G.fields.field3); this.level(G.fields.boss3);
    },
    seaField(c, cam, t) {
      c.drawImage(this.sky3, 0, 0, W, H); this.tile(c, this.clouds3, cam * .04 + t * 6, 0, 1600); this.tile(c, this.ships, cam * .16, 22 + Math.sin(t * .9) * 4, 1800);
      for (const [y, a, l, sp, k, top, bot] of [[420, 7, 150, 14, .22, '#58c8cc', '#2a90b0'], [474, 9, 190, -20, .34, '#3aa8bc', '#1e6c98'], [536, 12, 240, 26, .5, '#2888a8', '#144a7c']]) { const o = cam * k + t * sp; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 32) c.lineTo(x, y + Math.sin((x + o) / l * TAU) * a + Math.sin((x + o) / l * 2.7 * TAU + t) * a * .3); c.lineTo(W, H); c.closePath(); c.fillStyle = lg(c, 0, y - a, 0, y + 110, top, bot); c.fill(); c.strokeStyle = 'rgba(225,255,250,.6)'; c.lineWidth = 3; c.stroke(); }
      for (let i = 0; i < 16; i++) { const px = ((i * 137 + Math.sin(t * .7 + i) * 40 - cam * .5) % 1340 + 1340) % 1340 - 30, py = 250 + (i * 71) % 300 + Math.sin(t * 1.3 + i * 2) * 20, a = .4 + .5 * Math.sin(t * 3 + i); if (a > 0) glow(c, px, py, 12, i % 2 ? '#aaffe8' : '#8ad8ff', a); }
    },
    nightField(c, cam, t) { return G.L.sea ? this.seaField(c, cam, t) : night.call(this, c, cam, t); },
    nightTint(c, L, x0, cw) {
      if (!L.sea) return tint.call(this, c, L, x0, cw); c.globalCompositeOperation = 'source-atop'; c.fillStyle = lg(c, 0, 0, 0, H, 'rgba(20,50,130,.26)', 'rgba(20,70,130,.22)', 'rgba(10,20,80,.5)'); c.fillRect(x0, 0, cw + 2, H); c.globalCompositeOperation = 'source-over';
      for (const s of L.plats) if (s.x + s.w > x0 - 20 && s.x < x0 + cw + 20) { rr(c, s.x - 6, s.y - 6, s.w + 12, 26, 5, lg(c, 0, s.y - 6, 0, s.y + 20, ...WOOD), OUT, 5); for (let x = s.x + 34; x < s.x + s.w; x += 44) ln(c, `M${x},${s.y - 4} V${s.y + 18}`, 'rgba(50,20,30,.55)', 3); ln(c, `M${s.x},${s.y - 1} H${s.x + s.w}`, 'rgba(255,230,180,.45)', 2.5); }
      for (const d of L.deco) if (DECO3[d.k] && d.x + 330 > x0 && d.x - 330 < x0 + cw) { c.save(); c.translate(d.x, (d.y || 600) + 2); DECO3[d.k](c); c.restore(); }
    },
    stone(c, s, R) { return s.sand ? sandTop(c, s, R) : stone.call(this, c, s, R); },
    leaves(c, cam) { return G.L.sea ? this.tile(c, this.front3, cam * 1.25, H - 104, 1900) : leaves.call(this, c, cam); }
  });
}
Object.assign(Snd.songs, {
  field3: { bpm: 138, root: 57, lead: '0 . 0 3 . 5 7 . 7 . 8 7 . 5 3 . 5 . 5 7 . 5 3 . 2 . 3 2 . -2 0 . 0 . 0 3 . 5 7 . 12 . 10 8 . 7 8 . 7 . 5 3 . 2 3 . 2 . -1 2 . -1 0 .', bass: '0 7 0 7 -4 3 -4 3 -2 5 -2 5 -5 2 -5 2 0 7 0 7 -4 3 -4 3 -7 0 -7 0 -5 2 0 7', type: 'triangle', v: .13 },
  boss3: { bpm: 184, root: 53, lead: '0 . 0 3 . 0 7 . 6 . 7 6 . 3 0 . 0 . 0 3 . 0 8 . 7 . 8 7 . 3 5 . 12 . 12 10 . 8 7 . 8 . 8 7 . 5 3 . 5 . 3 2 . 3 5 . 7 . 11 7 . 11 12 .', bass: '0 0 12 0 0 12 0 0 -4 -4 8 -4 -1 -1 11 -1 0 0 12 0 0 12 0 0 -7 -7 5 -7 -5 -5 7 -5', type: 'sawtooth', v: .07 }
});

// ---- ホネラオーの え（みぎむきが きほん、あしもとが 0,0）
const COAT = ['#e0445a', '#a81e40', '#5c1030'], HAT = ['#4a4470', '#2a2448', '#16122c'];
// p: {t, aF:[うで,ひじ], aB:[うで,ひじ], jaw, cr, lift, lean, hold, dizzy, rage}
function drawHone(c, p) {
  const t = p.t, by = p.cr * 52 + Math.sin(t * 2.4) * 3, lift = p.lift, G2 = y => goldV(c, y - 12, y + 12);
  const limb = (x1, y1, x2, y2, r) => { caps(c, [[x1, y1, r, x2, y2, r]], lg(c, Math.min(x1, x2) - r, 0, Math.max(x1, x2) + r, 0, ...BO), 9); el(c, x1, y1, r * 1.5, r * 1.4, BO[1], OUT, 4); el(c, x2, y2, r * 1.5, r * 1.4, BO[0], OUT, 4); };
  const arm = (sx, sy, [a, b], back, end) => { const ex = sx + Math.cos(a) * 62, ey = sy + Math.sin(a) * 62, hx = ex + Math.cos(b) * 62, hy = ey + Math.sin(b) * 62; limb(ex, ey, hx, hy, 9); caps(c, [[sx, sy, 27, ex, ey, 31]], lg(c, 0, sy - 30, 0, ey + 30, ...(back ? [COAT[1], COAT[2]] : COAT)), 9); at(c, ex, ey, a, 1, () => { rr(c, 0, -37, 24, 74, 9, lg(c, 0, -37, 0, 37, ...(back ? [COAT[1], COAT[2]] : COAT)), OUT, 7); rr(c, 14, -38, 11, 76, 5, goldV(c, -37, 37), OUT, 5); }); end(hx, hy, b); };
  c.save(); c.rotate(p.lean);
  // うしろの コート
  const s = Math.sin(t * 3) * 6; c.save(); c.translate(0, by); sh(c, 'M-66,-246 C-112,-180 -124,-100 -138,-46 L-104,-60 L-78,-30 L-40,-54 L0,-32 L44,-54 L78,-30 L100,-66 C84,-140 84,-200 64,-246Z', lg(c, 0, -246, 0, -30, COAT[1], COAT[2], '#38081f'), OUT, 9); c.restore();
  arm(-58, -228 + by, p.aB, true, (x, y, b) => { c.save(); c.translate(x, y); c.rotate(b); sh(c, 'M-10,-18 H10 L16,-10 V10 L10,18 H-10Z', goldV(c, -18, 18), OUT, 6); const h = 'M14,0 H34 C62,0 66,36 42,42 C32,44 24,38 22,30'; ln(c, h, OUT, 18); ln(c, h, '#c8d4e8', 9); ln(c, 'M18,-2 H36', '#fff', 3); c.restore(); });
  // あし（かたほうは きの ぼう）
  limb(-30, -118 + by, -46, -68 + by * .5, 11); limb(-46, -68 + by * .5, -44, -30, 10); sh(c, 'M-66,-44 L-22,-46 L-20,-22 C4,-22 14,-12 14,4 H-66Z', lg(c, 0, -46, 0, 4, '#5a4a5c', '#2a2030'), OUT, 7); sh(c, 'M-70,-54 H-18 V-38 H-70Z', '#ffc832', OUT, 5);
  c.save(); c.translate(0, -lift); limb(30, -118 + by, 44, -74 + by * .5, 11); sh(c, 'M26,-76 H64 L56,-52 L52,4 H40 L36,-52Z', lg(c, 26, 0, 64, 0, ...WOOD), OUT, 7); sh(c, 'M24,-82 H66 V-68 H24Z', '#ffc832', OUT, 5); c.restore();
  c.translate(0, by);
  // こし・せぼね・あばら
  sh(c, 'M-44,-136 C-20,-148 20,-148 44,-136 C46,-112 24,-98 0,-108 C-24,-98 -46,-112 -44,-136Z', lg(c, 0, -146, 0, -100, ...BO), OUT, 7); caps(c, [[0, -140, 10, 0, -250, 10]], BO[2], 7);
  for (const [y, w] of [[-232, 50], [-208, 54], [-184, 50], [-162, 40]]) { const d = `M0,${y} C${w},${y - 14} ${w + 8},${y + 12} ${w * .3 | 0},${y + 16} M0,${y} C${-w},${y - 14} ${-w - 8},${y + 12} ${-w * .3 | 0},${y + 16}`; ln(c, d, OUT, 18); ln(c, d, BO[1], 10); ln(c, d, 'rgba(255,255,255,.5)', 3); }
  // まえの コート・ベルト
  for (const q of [-1, 1]) { c.save(); c.scale(q, 1); sh(c, 'M26,-256 C50,-262 72,-250 78,-232 C88,-190 86,-140 96,-84 L48,-74 C54,-130 50,-190 26,-256Z', lg(c, 30, 0, 92, 0, q > 0 ? COAT[0] : COAT[1], COAT[1], COAT[2]), OUT, 8); ln(c, 'M31,-246 C52,-190 58,-134 53,-82', '#ffc832', 7); for (const y of [-200, -166, -132]) el(c, 70, y, 6, 6, '#ffe07a', OUT, 3); sh(c, 'M44,-262 C66,-274 96,-258 98,-236 L86,-228 L78,-236 L70,-226 L60,-236 L50,-230Z', goldV(c, -266, -228), OUT, 6); c.restore(); }
  sh(c, 'M-62,-132 H62 V-112 H-62Z', '#4a2a26', OUT, 6); rr(c, -20, -138, 40, 32, 6, goldV(c, -138, -106), OUT, 6); star(c, 0, -122, 10, 0, '#fff', 4, .4);
  sh(c, 'M-34,-262 L0,-246 L34,-262 L22,-226 L6,-238 L-4,-212 L-12,-238 L-26,-228Z', '#f4f0ff', OUT, 5);
  // あたま
  c.save(); c.translate(6, -314); c.rotate(p.dizzy ? Math.sin(t * 3) * .12 : Math.sin(t * 1.8) * .02); const j = Math.round(clamp(p.jaw, 0, 1) * 26);
  sh(c, `M-46,${22 + j} H60 L54,${58 + j} C34,${76 + j} -16,${76 + j} -38,${56 + j}Z`, lg(c, 0, 20 + j, 0, 76 + j, ...BO), OUT, 8); if (j > 6) sh(c, `M-40,26 H56 V${26 + j} H-40Z`, '#4a1030', null); for (let x = -34; x < 52; x += 17) rr(c, x, 24 + j - 8, 15, 15, 4, '#fffef4', OUT, 3.5);
  sh(c, 'M-80,-26 C-88,-92 -46,-116 4,-116 C60,-116 96,-86 88,-24 C86,2 72,10 66,18 L62,32 H-46 L-50,18 C-64,10 -78,0 -80,-26Z', rg(c, -10, -60, 130, '#ffffff', BO[0], BO[1], BO[2]), OUT, 9); for (let x = -38; x < 54; x += 17) rr(c, x, 18, 15, 17, 4, '#fffef4', OUT, 3.5); sh(c, 'M8,-8 L-4,12 L8,8 L20,12Z', '#3a1a34', null); ln(c, 'M-62,4 C-54,12 -48,10 -44,6 M72,2 C66,10 62,10 58,6', 'rgba(130,100,80,.7)', 4); ln(c, 'M54,-74 L64,-58 L56,-50', 'rgba(110,80,70,.8)', 4);
  el(c, 42, -28, 24, 25, '#2a1030', OUT, 5); if (p.dizzy) swirl(c, 42, -28, 17, t * 5, '#ffe45a'); else { const g = p.rage ? '#ff4a3a' : '#5affe0'; glow(c, 44, -26, 34, g, .9); el(c, 45, -26, 9, 10, '#fff', g, 5); ln(c, 'M20,-58 L68,-44', OUT, 9); }
  ln(c, 'M-84,-44 C-50,-40 0,-58 84,-66', '#241c34', 7); sh(c, 'M-52,-50 C-30,-54 -10,-52 -4,-46 C-2,-18 -14,-2 -28,-2 C-44,-4 -54,-22 -52,-50Z', '#241c34', OUT, 5); star(c, -28, -28, 9, 0, '#ffc832', 5, .5);
  for (const [a, k] of [[-2.7, 1.5], [-2.35, 1.7], [-2.05, 1.4]]) at(c, -58, -112, a, k + Math.sin(t * 2.5) * .03, () => { sh(c, FEATHER, lg(c, 0, 0, 46, 0, '#ff5a6a', '#ffb04a'), OUT, 4); });
  sh(c, 'M-128,-50 C-104,-104 -66,-98 -46,-150 C-24,-198 44,-198 64,-150 C82,-100 118,-106 146,-58 C104,-74 60,-80 8,-78 C-46,-76 -90,-70 -128,-50Z', lg(c, 0, -190, 0, -60, ...HAT), OUT, 9); ln(c, 'M-116,-62 C-88,-94 -58,-94 -38,-142 C-18,-184 38,-184 56,-142 C74,-94 106,-96 132,-68', '#ffc832', 6); jollySkull(c, 10, -122, .62); c.restore();
  arm(60, -228, p.aF, false, (x, y, b) => { if (p.hold) bone(c, x + Math.cos(b) * 10, y + Math.sin(b) * 10, b + 1.5, 1.05, 7); for (let i = -1; i < 2; i++) caps(c, [[x, y, 8, x + Math.cos(b + i * .5) * 24, y + Math.sin(b + i * .5) * 24, 6]], BO[0], 6); el(c, x, y, 14, 13, BO[1], OUT, 5); });
  c.restore();
}
class Boss3 extends Boss {
  constructor(x) { super(x); Object.assign(this, { name: 'ホネラオー', max: 4000, hp: 4000, hw: 105, hh: 390, spawn: 12, jaw: 0, cr: 0, hop: 0, lean: 0, aF: [1.1, .7], aB: [2, 1.9], bones: [], say: '', sayT: 0, liftL: 0 }); }
  get starPos() { return [this.x, GY - this.hop - 400 + this.cr * 52]; }
  get alert() { return this.st === 'big' && this.t < 1.5 ? 'おおじしんが くる！ ジャンプで よけて！' : null; }
  get count() { const r = this.hp / this.max; return r > .66 ? 2 : r > .33 ? 3 : 4; }
  talk(s, d = 1.7) { this.say = s; this.sayT = d; }
  throwBone(p, i) { // やまなりに なげる。おちる ところに しるしが でる
    const T = 1.15, g = 1500, x0 = this.x + this.dir * 90, y0 = GY - 330, tx = clamp(p.x + [0, 190, -190, 0][i % 4] + p.vx * .25, 60, G.L.w - 60), ty = GY - 24; this.bones.push({ x: x0, y: y0, vx: (tx - x0) / T, vy: (ty - y0) / T - g * T / 2, g, tx, t: 0, T, r: rand(0, 6) }); Snd.play('sword');
  }
  slam() { // じめんを ゆらす
    Snd.play('stomp'); G.shake = .7; for (const d of [-1, 1]) G.waves.push({ x: this.x + d * 90, d, t: 0, a: 10 }); for (let i = 0; i < 16; i++) Fx.add({ x: this.x + rand(-110, 110), y: GY, vx: rand(-240, 240), vy: rand(-190, -20), kind: 'smoke', size: 26, col: '#f0dcb0', life: .7, drag: 2 }); Fx.add({ x: this.x, y: GY - 10, kind: 'ring', size: 190, life: .4, col: '#ffe9a0' });
  }
  next(p) {
    this.dir = p.x < this.x ? -1 : 1; this.n++; const s = this.n % 4 === 0 ? 'big' : this.last === 'bone' ? 'quake' : 'bone'; this.last = s; this.set(s); this.k = 0;
    if (s === 'bone') this.talk(pick(['ホネを くらえー！', 'やろうども、やるぞー！'])); if (s === 'quake') this.talk('ゆれるぞー！'); if (s === 'big') { this.talk('ヨーホー！ やろうども、やるぞー！', 2.4); Snd.play('roar'); }
  }
  update(dt, p) {
    this.t2 += dt; this.flash -= dt; this.sayT -= dt; if (this.st !== 'down') dt *= this.slow > 0 ? .65 : 1; this.slow -= dt; this.t += dt; this.burnTick(dt); const t = this.t, far = Math.abs(p.x - this.x), w = Math.sin(this.t2 * 2.4);
    let aF = [1.1 + w * .06, .6 + w * .1], aB = [2.05 - w * .06, 1.5], jaw = this.sayT > 0 ? .5 + Math.sin(this.t2 * 22) * .5 : .08, cr = 0, hop = 0, lean = 0, lift = 0, k = 10; this.hold = false;
    if (this.st === 'intro') { if (t > .5) { aF = [-1.2, -1.5 + Math.sin(t * 12) * .2]; aB = [-2.1, -1.8]; jaw = .5 + Math.sin(t * 24) * .5; if (!this.done) { this.done = true; Snd.play('roar'); G.shake = 1.4; } if (t % .1 < dt) Fx.add({ x: this.x, y: GY - 300, kind: 'ring', size: 260, life: .5, col: '#8affe8' }); } if (t > 2.7) this.set('idle'); }
    else if (this.st === 'idle') { this.dir = p.x < this.x ? -1 : 1; if (far > 380) { this.x += this.dir * 95 * dt; lift = Math.max(0, Math.sin(this.t2 * 9)) * 24; lean = Math.sin(this.t2 * 9) * .04; } this.x = clamp(this.x, 240, G.L.w - 240); if (t > 1.35) this.next(p); }
    else if (this.st === 'bone') { const T = .75, D = .42, n = this.count, q = (t - T) / D; this.hold = q < n - .7; if (q < 0) { aF = [-2.3, -2.7]; lean = -.09; } else { const u = q % 1; k = 26; aF = q > n - .3 || u < .45 ? [-.1, .15] : [-2.3, -2.7]; lean = u < .45 ? .09 : -.06; while (this.k < n && q >= this.k) this.throwBone(p, this.k++); } if (t > T + D * n + .55) this.set('idle'); }
    else if (this.st === 'quake' || this.st === 'big') {
      const big = this.st === 'big', T0 = big ? 1.5 : .55, P = big ? 1.15 : 1, n = big ? 3 : 1, u = (t - T0) / P, i = Math.floor(u); aF = [-1.1, -1.4]; aB = [-2.05, -1.75]; k = 16;
      if (u < 0) { cr = .75; this.zone = { x: this.x, w: 1000, y: GY - 46, h: 46, k: t / T0 }; } else if (i < n) { const v = u - i, A = .55; if (v < A) { hop = Math.sin(v / A * Math.PI) * 85; this.zone = { x: this.x, w: 1000, y: GY - 46, h: 46, k: .5 + v }; } else { this.zone = null; if (this.k <= i) { this.k = i + 1; this.slam(); } cr = .7; aF = [.9, .4]; aB = [2.2, 2.7]; k = 34; } }
      else { this.zone = null; if (big) { this.set('tired'); Fx.text(this.x, GY - 430, 'チャンス！', '#ffe24a', 56); this.talk('ホネが おれる〜…', 2.4); } else if (u > n + .35) this.set('idle'); }
    }
    else if (this.st === 'tired') { this.dizzy = true; cr = 1; lean = .1 + Math.sin(t * 4) * .05; aF = [1.35, 1.5]; aB = [1.85, 1.7]; if (t > 3) { this.dizzy = false; this.set('idle'); } }
    else if (this.st === 'down') { this.dizzy = true; cr = 1; lean = -.16; jaw = .7; aF = [1.4, 1.5]; aB = [1.9, 1.7]; this.bones = []; this.sayT = 0; }
    const q = 1 - Math.exp(-k * dt), L = (a, b) => a.map((v, i) => lerp(v, b[i], q)); this.aF = L(this.aF, aF); this.aB = L(this.aB, aB); this.jaw = lerp(this.jaw, jaw, 1 - Math.exp(-30 * dt)); this.cr = lerp(this.cr, cr, q); this.lean = lerp(this.lean, lean, q); this.hop = hop; this.liftL = lift;
    for (const b of this.bones) { b.t += dt; b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += dt * 13 * Math.sign(b.vx || 1); const near = p.hp > 0 && Math.abs(p.x - b.x) < 48 && b.y > p.y - 128 && b.y < p.y + 14; if (near) G.hurtHero(12, b.vx < 0 ? -1 : 1); if (near || b.y > GY - 20) { b.dead = true; Snd.play('pop'); Fx.burst(b.x, Math.min(b.y, GY - 16), 12, ['#fff', '#ece0c0', '#c8b48a'], { speed: 330, up: 130 }); Fx.add({ x: b.x, y: Math.min(b.y, GY - 16), kind: 'ring', size: 60, life: .25, col: '#fff6d8' }); } } this.bones = this.bones.filter(b => !b.dead);
    if (this.st !== 'intro' && this.st !== 'down') { if (far < 85 && p.y > GY - 330 && this.hop < 60) G.hurtHero(4, p.x < this.x ? -1 : 1); this.minions(dt, p, 14, 2); }
  }
  draw(c, t) {
    for (const b of this.bones) { const k = clamp(b.t / b.T, 0, 1); el(c, b.tx, GY + 7, 52, 12, `rgba(255,30,30,${.2 + .3 * k})`, '#ff4a3a', 4); el(c, b.tx, GY + 7, 52 * k, 12 * k, 'rgba(255,210,70,.45)'); }
    const h = this.hop; el(c, this.x, GY + 4, 130 - h * .35, 14, 'rgba(10,10,50,.45)'); const pose = { t: this.t2, aF: this.aF, aB: this.aB, jaw: this.jaw, cr: this.cr, lift: this.liftL, lean: this.lean, hold: this.hold, dizzy: this.dizzy, rage: this.hp < this.max * .5 };
    c.save(); c.translate(this.x, GY + 6 - h); c.scale(this.dir, 1); this.cel = this.cel || new Cel(560, 580, 280, 545, 1.2); this.cel.put(c, ['idle', 'tired', 'down'].includes(this.st) ? 3 : 2, k => { drawHone(k, pose); if (this.flash > 0) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(255,255,255,.34)'; k.fillRect(-280, -545, 560, 580); } }); c.restore();
    for (const b of this.bones) { glow(c, b.x, b.y, 50, '#8affe8', .5); bone(c, b.x, b.y, b.r, .72, 7); }
    if (this.sayT > 0) { c.font = `bold 27px ${FONT}`; const w = c.measureText(this.say).width + 40, x = clamp(this.x + this.dir * (150 + w / 2), G.cam + w / 2 + 14, G.cam + W - w / 2 - 14), y = 296; c.save(); c.globalAlpha = Math.min(1, this.sayT * 5); rr(c, x - w / 2, y - 26, w, 52, 24, '#fffdf4', OUT, 5); txt(c, this.say, x, y + 1, 27, '#a01838', null); c.restore(); }
  }
}
// ---- なかまの アンギャラオー：いんせきを よびだす
const AL2 = .17;
class Ally2 {
  constructor(x, y) { Object.assign(this, { x, y, dir: 1, cd: 4.5, CD: 6, st: 'follow', t: 0, t2: 0, jaw: .1, hy: 0, rocks: [], bar: 'いんせき' }); }
  targets() { const fs = G.foes.filter(f => !f.dead && f.pop > .3 && f.x > G.cam + 10 && f.x < G.cam + W - 10).sort((a, b) => Math.abs(a.x - this.x) - Math.abs(b.x - this.x)).slice(0, 3), b = G.boss; if (fs.length) return fs.map(f => ({ f })); return b && b.hp > 0 && b.st !== 'intro' ? [-60, 0, 60].map(d => ({ b, d })) : []; }
  update(dt, h) {
    this.t += dt; this.t2 += dt; const cele = G.down > 2.6, call = this.st === 'call'; this.cd = Math.max(0, this.cd - dt);
    const tx = cele ? h.x - 190 : h.x - h.dir * 265; this.x = lerp(this.x, clamp(tx, 80, G.L.w - 80), 1 - Math.exp(-2.8 * dt)); this.y = lerp(this.y, Math.min(h.y, G.floorAt(this.x)) + (Math.abs(this.x - tx) > 60 ? -8 - Math.abs(Math.sin(this.t2 * 8)) * 12 : 0), 1 - Math.exp(-7 * dt)); if (!call) this.dir = h.dir;
    if (!call && this.cd <= 0 && !G.down && !(G.intro > 0)) { const T = this.targets(); if (T.length) { this.st = 'call'; this.t = 0; this.cd = this.CD; Snd.play('charge'); T.forEach((o, i) => this.rocks.push({ ...o, t: -.45 - i * .16, T: .6, x: o.f ? o.f.x : o.b.x + o.d, y: o.f ? o.f.y - 36 : GY - 190 + Math.abs(o.d) })); this.dir = this.rocks[0].x < this.x ? -1 : 1; } }
    if (call && this.t > 1.3) this.st = 'follow'; const q = 1 - Math.exp(-12 * dt); this.jaw = lerp(this.jaw, call || cele ? 1 : .15, q); this.hy = lerp(this.hy, call ? -60 : 0, q);
    for (const r of this.rocks) { r.t += dt; if (r.f && !r.f.dead) r.x = r.f.x; if (r.b) r.x = r.b.x + r.d; if (r.t >= r.T) { r.dead = true; Snd.play('hammer'); G.shake = Math.max(G.shake, .18); Fx.add({ x: r.x, y: r.y, kind: 'ring', size: 90, life: .3, col: '#ffe36b' }); Fx.burst(r.x, r.y, 14, ['#ff7a2e', '#ffe36b', '#fff'], { speed: 420 }); if (r.f && !r.f.dead) G.damageFoe(r.f, 60, ['fire', 'iron'], this.dir, true); if (r.b && r.b.hp > 0 && !G.down) r.b.hurt(6, ['basic'], r.x, r.y); } } this.rocks = G.down ? [] : this.rocks.filter(r => !r.dead);
  }
  draw(c) {
    el(c, this.x, Math.min(G.floorAt(this.x), 640) + 4, 74, 8, 'rgba(10,10,40,.32)'); c.save(); c.translate(this.x, this.y + 4); c.scale(this.dir, 1); this.cel = this.cel || new Cel(350, 210, 175, 196); this.cel.put(c, this.st === 'call' ? 2 : 3, k => { k.scale(AL2, AL2); const s = this.t2 * 8; drawAngya(k, { t: this.t2, rear: this.st === 'call' ? .6 : G.down > 2.6 ? .3 + Math.sin(s) * .3 : 0, crouch: 0, head: [0, this.hy, 0], jaw: this.jaw, step: [0, 1, 0, 1].map((v, i) => Math.max(0, Math.sin(s + v * 3.1 + (i > 1 ? .4 : 0))) * 26), dizzy: false, rage: false }); }); c.restore();
  }
  drawBeam(c, t) { for (const r of this.rocks) { const q = r.t / r.T; if (q < 0) continue; const k = 1 - q; at(c, r.x + -this.dir * k * 260, r.y - k * 620, 0, 1.35, () => { c.save(); c.rotate(this.dir > 0 ? -1.97 : -1.17); c.fillStyle = lg(c, 0, 0, 120, 0, '#fff3a0', '#ff8a2a', 'rgba(255,60,30,0)'); c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(50, -18, 130, 0); c.quadraticCurveTo(50, 18, 0, 20); c.fill(); c.restore(); meteor(c, 0, 0, 20, t); }); } }
}
// ---- ステージごとの ことば（じゅんばんに すすむ）
const STAGES = {
  1: { boss: 'メガガオー', win: 'なかまに なった！', cry: 'ゴオオオオオ！', clear: 'メガガオーが なかまに なった！', go: 'メガガオーと つぎのぼうけんへ！' },
  2: { title: 'りゅうせいの もり', hello: 'メガガオーが ビームで たすけてくれるよ！', boss: 'アンギャラオー', win: 'なかまに なった！', cry: 'アンギャアアア！', clear: 'アンギャラオーも なかまに なった！', go: 'みんなで かいぞくの いりえへ！' },
  3: { title: 'かいぞくの いりえ', hello: 'アンギャラオーが いんせきで たすけてくれるよ！', boss: 'ホネラオー', win: 'かった！！', cry: 'ヨーホー！ やろうども、やるぞー！', clear: 'ホネラオーに かった！ もりも うみも へいわに なった！', go: 'さいしょから あそぶ' }
};
const LAST = 3;
