// しゅじんこうと ザコモンスターの え
'use strict';
const RED = ['#ff6a55', '#e2293a', '#a5142f'], BLU = ['#4f86ee', '#2456c4', '#173a92'], YEL = '#ffc93a';
// p: {t,run,ground,vy,atk(0-1 / -1),style,weapon,cheer,hurt}
function drawHero(c, p) {
  const t = p.t, R = p.run, moving = p.speed > 20 && p.ground, air = !p.ground, br = Math.sin(t * 2.6) * 1.2;
  let fa, fb, by = moving ? -Math.abs(Math.sin(R)) * 6 : br;
  if (air) { const u = p.vy < 0; fa = [24, u ? -16 : -4]; fb = [-24, u ? -4 : -14]; }
  else if (moving) { fa = [Math.sin(R) * 34, -Math.max(0, Math.cos(R)) * 24]; fb = [-Math.sin(R) * 34, -Math.max(0, -Math.cos(R)) * 24]; }
  else { fa = [15, 0]; fb = [-19, 0]; }
  const tilt = moving ? .1 : air ? .05 : 0, wind = moving ? 1 : air ? .8 : .25;
  const leg = (f, dark) => {
    const hx = dark ? 9 : -7, hy = -66 + by, kx = (hx + f[0]) / 2 + 9 * (moving || air ? 1 : .2), ky = (hy + f[1] - 20) / 2;
    caps(c, [[hx, hy, 15, kx, ky, 13], [kx, ky, 13, f[0], f[1] - 24, 11]], dark ? BLU[2] : BLU[1], 7);
    c.save(); c.translate(kx, ky); sh(c, 'M-8,-7 L2,-13 L10,-1 L3,9Z', dark ? RED[2] : RED[1], YEL, 3); c.restore();
    c.save(); c.translate(f[0], f[1]); c.rotate(moving ? clamp((f[1] < -2 ? .35 : -.05), -.5, .5) : air ? .3 : 0);
    sh(c, 'M-12,-30 H11 L12,-15 C26,-14 31,-7 30,1 H-13 C-15,-10 -13,-20 -12,-30Z', lg(c, 0, -30, 0, 0, dark ? '#33303c' : '#4a4656', '#211e29')); ln(c, 'M-12,1 H29', '#6a6675', 3.5); ln(c, 'M1,-26 V-12', RED[1], 5);
    sh(c, 'M-15,-36 H14 V-27 H-15Z', YEL, OUT, 2.5); ln(c, 'M-11,-13 C-2,-9 6,-11 12,-16', YEL, 4); c.restore();
  };
  c.save();
  // マント
  const s = (k, a) => Math.sin(t * (4 + wind * 8) - k) * a * (.5 + wind);
  c.beginPath(); const y0 = -112 + by, L = 44 + wind * 52, D = 84 - wind * 40;
  c.moveTo(12, y0 - 2); c.bezierCurveTo(-18, y0 - 8, -L * .7, y0 + 12 + s(0, 4), -L - 10, y0 + D * .55 + s(1, 8)); c.quadraticCurveTo(-L - 14, y0 + D * .8 + s(1.4, 8), -L - 24, y0 + D + s(2, 10));
  c.quadraticCurveTo(-L * .75, y0 + D * .88 + s(2.4, 7), -L * .62, y0 + D + 10 + s(2.6, 8)); c.quadraticCurveTo(-L * .4, y0 + D * .8, -8, y0 + D * .86 + s(3, 5)); c.lineTo(12, y0 + 34); c.closePath();
  c.strokeStyle = OUT; c.lineWidth = 7; c.stroke(); c.fillStyle = lg(c, -L, y0, 0, y0 + D, RED[0], RED[1], RED[2]); c.fill();
  c.strokeStyle = 'rgba(110,10,40,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-10, y0 + 14); c.quadraticCurveTo(-L * .5, y0 + D * .4, -L * .62, y0 + D * .8 + s(2, 6)); c.stroke();
  leg(fb, true);
  c.translate(0, by); c.rotate(tilt);
  // おくの うで
  const st = p.atk >= 0, cheer = p.cheer;
  const hb = cheer ? [34, -160] : air ? [44, -104] : moving ? [26 - Math.sin(R) * 26, -78] : [30, -70];
  caps(c, [[16, -103, 9, (16 + hb[0]) / 2 + 5, (-103 + hb[1]) / 2 + 4, 8], [(16 + hb[0]) / 2 + 5, (-103 + hb[1]) / 2 + 4, 8, hb[0], hb[1], 7]], '#eeb083', 6); el(c, hb[0], hb[1], 9.5, 9.5, '#35313e', OUT, 5);
  leg([fa[0], fa[1] - by], false);
  // どう
  sh(c, 'M-22,-114 C-10,-120 14,-120 23,-113 L25,-72 L33,-48 L17,-43 L3,-49 L-12,-42 L-30,-48 L-25,-74Z', lg(c, -20, -110, 25, -50, BLU[0], BLU[1], BLU[2]), OUT, 6);
  ln(c, 'M-30,-49 L-12,-43 L3,-50 L17,-44 L32,-49', YEL, 5); sh(c, 'M-2,-112 L20,-112 L20,-46 L11,-40 L0,-46Z', lg(c, 0, -112, 0, -44, RED[0], RED[1]), YEL, 5); ln(c, 'M1,-98 L10,-90 L19,-98', YEL, 4);
  sh(c, 'M-27,-79 H27 V-68 H-27Z', '#7a4428', OUT, 4); sh(c, 'M3,-82 H18 V-65 H3Z', YEL, OUT, 3); sh(c, 'M8,-77 H13 V-70 H8Z', '#7a4428', null); sh(c, 'M-34,-76 H-14 V-54 C-14,-50 -34,-50 -34,-54Z', '#8a5230', OUT, 4); ln(c, 'M-33,-66 H-15', OUT, 2.5); el(c, -24, -65, 3, 3, YEL);
  // えり
  sh(c, 'M-28,-108 C-26,-124 26,-126 30,-108 C22,-96 -16,-94 -28,-108Z', lg(c, 0, -122, 0, -98, RED[0], RED[1], RED[2]), OUT, 5); el(c, 12, -103, 6.5, 6.5, RED[1], YEL, 6);
  // あたま
  c.save(); c.translate(5, -146); c.rotate(-tilt * .6 + (cheer ? -.08 : 0));
  sh(c, 'M-8,-34 L-36,-56 L-32,-38 L-60,-42 L-46,-24 L-70,-14 L-50,-5 L-64,15 L-42,14 L-46,34 L-22,26 L-8,34Z', lg(c, -60, -40, 0, 30, RED[0], RED[1], RED[2]), OUT, 6);
  sh(c, 'M-34,-32 L-38,-62 L-18,-54 L-14,-74 L6,-60 L22,-62 L30,-40Z', lg(c, 0, -74, 0, -36, RED[0], RED[1]), OUT, 6);
  sh(c, 'M-26,-8 C-30,20 -12,36 9,36 C28,35 39,18 37,-6 C34,-26 -22,-26 -26,-8Z', lg(c, -10, -20, 10, 36, '#ffe0bd', '#ffd0a4', '#f3ae80'), OUT, 6); el(c, -21, 9, 8, 10, '#ffd0a4', OUT, 5); el(c, -20, 10, 3.5, 5, '#e89a72');
  if (p.hurt) { ln(c, 'M3,0 L14,6 L3,12 M34,0 L24,6 L34,12', OUT, 4); el(c, 19, 23, 6, 5, '#8a1f2c', OUT, 4); }
  else {
    const bl = (t % 3.6) < .1;
    if (bl) ln(c, 'M2,6 H16 M24,6 H34', OUT, 4); else for (const [x, w] of [[7, 7.4], [28.5, 6]]) { el(c, x, 6, w, 11, '#fff', '#8a4a40', 1.5); ln(c, x < 9 ? 'M-2,0 Q7,-10 15,-1' : 'M22,-1 Q29,-9 35,0', OUT, 4); el(c, x + 1.4, 6.5, w * .72, 8.6, lg(c, 0, -3, 0, 15, '#5a1a20', '#c8402f', '#ff9a5a')); el(c, x + 2, 5.5, w * .36, 5, '#200a12'); el(c, x - .4, 1, w * .34, 3.2, '#fff'); }
    ln(c, cheer ? 'M0,-9 Q9,-14 17,-9 M23,-9 Q29,-13 35,-8' : 'M0,-11 L16,-6 M22,-6 L36,-11', '#8f1626', 4.5);
    sh(c, 'M10,21 Q20,25 30,20 Q28,33 19,33 Q12,32 10,21Z', '#8a1f2c', OUT, 3.5); el(c, 19, 30, 5, 2.6, '#ff8a8a'); el(c, -2, 17, 5, 3, 'rgba(255,120,110,.5)');
  }
  sh(c, 'M-27,-8 C-18,-28 0,-28 6,-24 C4,-10 -6,-2 -20,4 L-26,12Z', lg(c, -20, -20, 0, 5, '#ffe88a', '#ffc21e'), OUT, 3.5); sh(c, 'M0,-26 L5,-3 L13,-15 L19,-1 L26,-14 L35,-2 L40,-18 Q22,-36 0,-26Z', lg(c, 0, -28, 0, 0, RED[0], RED[1]), OUT, 3.5);
  sh(c, 'M-40,8 C-50,-32 -24,-54 6,-53 C34,-52 50,-32 45,-6 L38,-15 C30,-23 24,-24 17,-11 C8,-25 -12,-27 -23,-15 C-29,-8 -29,4 -28,18Z', lg(c, -30, -50, 30, 0, '#ffffff', '#cfd9e8', '#8595b0'), OUT, 6);
  sh(c, 'M-31,-14 C-28,-36 -12,-45 4,-46 L10,-27 C-6,-32 -20,-28 -31,-14Z', lg(c, -20, -45, 0, -20, BLU[0], BLU[1]), YEL, 3); sh(c, 'M20,-45 C32,-42 40,-32 40,-20 L27,-28Z', BLU[1], YEL, 3); sh(c, 'M16,-54 L28,-38 L18,-14 L7,-36Z', '#eef3fa', OUT, 3.5); sh(c, 'M17,-46 L23,-36 L18,-23 L12,-35Z', lg(c, 12, -44, 22, -24, '#ff8a8a', '#e2293a', '#a5142f'), YEL, 3);
  sh(c, 'M-22,-2 C-36,0 -52,-12 -62,-34 C-46,-32 -30,-26 -18,-14Z', lg(c, -55, -30, -20, 0, ...GOLD), OUT, 4); ln(c, 'M-53,-25 L-28,-10 M-44,-14 L-28,-5', '#d98a10', 2.5); el(c, -22, -5, 9.5, 11, YEL, OUT, 4); el(c, -22, -5, 5, 6.5, RED[1], '#d98a10', 2);
  c.restore();
  // てまえの うでと ぶき
  const main = p.weapon.parts[0], shot = main === 'bow' || main === 'laser';
  let a, wa; // うでの むき / ぶきの むき
  if (cheer) { a = -1.9; wa = -1.5; }
  else if (st) { const k = p.atk; if (shot) { a = -.05 - (k < .3 ? k : (1 - k) * .4) * .5; wa = 0; } else if (main === 'wand') { a = lerp(-1.8, .1, ease(k * 3)); wa = a - .15; } else { const q = main === 'hammer' ? ease((k - .15) * 2.6) : ease(k * 2.6); a = lerp(-2.5, .75, q); wa = lerp(-2.9, .65, q); } }
  else if (shot) { a = .65; wa = moving ? -.25 : -.12; }
  else { a = moving ? 1.15 - Math.sin(R) * .5 : air ? .1 : .8; wa = moving ? -.75 - Math.sin(R) * .15 : air ? -.8 : -.95; }
  const sx = -9, sy = -101, l1 = 20, hx = sx + Math.cos(a) * 42, hy = sy + Math.sin(a) * 42, ex = sx + Math.cos(a + .35) * l1, ey = sy + Math.sin(a + .35) * l1;
  caps(c, [[sx, sy, 10, ex, ey, 9], [ex, ey, 9, hx, hy, 8]], '#ffd0a4', 6);
  caps(c, [[sx, sy, 13, sx + Math.cos(a + .35) * 13, sy + Math.sin(a + .35) * 13, 13]], BLU[1], 5); c.save(); c.translate(ex, ey); c.rotate(a + .1); sh(c, 'M-7,-10 H-1 V10 H-7Z', YEL, OUT, 2); sh(c, 'M9,-10 H25 V10 H9Z', '#35313e', OUT, 3); sh(c, 'M5,-11 H11 V11 H5Z', YEL, OUT, 2); c.restore();
  c.save(); c.translate(hx, hy); c.rotate(wa); c.scale(.86, .86); drawWeapon(c, p.weapon, t); c.restore();
  el(c, hx, hy, 10.5, 10, '#ffd0a4', OUT, 5); c.save(); c.translate(hx, hy); c.rotate(wa); ln(c, 'M-4,-3 H6 M-4,3 H6', '#c97a55', 2); c.restore();
  c.restore();
}

// ザコモンスター：からだは おなじ、いろと あたまの かざりが ちがう
function drawEnemy(c, e, t) {
  const k = EL[e.el], hop = e.walk ? Math.abs(Math.sin(t * 9 + e.id)) : 0, sq = 1 + Math.sin(t * 4 + e.id) * .025, w = e.wind || 0, pu = e.punch || 0;
  el(c, 0, 2, 36, 7, 'rgba(30,40,20,.28)');
  c.save(); c.translate(0, -hop * 9); const s1 = e.walk ? Math.sin(t * 9 + e.id) * 9 : 0;
  sh(c, 'M-33,-24 C-54,-22 -56,-44 -47,-50 C-48,-38 -40,-36 -30,-38Z', k.dark, OUT, 6);
  el(c, -14 + s1, -4 + hop * 5, 14, 9, k.dark, OUT, 6); el(c, 16 - s1, -4 + hop * 3, 14, 9, k.dark, OUT, 6);
  el(c, 24 + pu * 14, -36, 11, 10, k.dark, OUT, 6);
  c.save(); c.scale(sq, 2 - sq);
  if (e.el === 'wind') { ln(c, 'M-2,-72 C-6,-100 14,-108 24,-98', OUT, 10); ln(c, 'M-2,-72 C-6,-100 14,-108 24,-98', '#3f9a3a', 5); sh(c, 'M20,-100 C36,-122 58,-114 64,-98 C50,-86 30,-86 20,-100Z', lg(c, 20, -110, 60, -90, '#c8f07a', '#4faa3a'), OUT, 5); ln(c, 'M26,-100 L54,-100', '#2a7a34', 2.5); }
  if (e.el === 'fire') { const f = Math.sin(t * 13) * 4; sh(c, 'M-24,-66 C-32,-88 -16,-92 -17,-108 C-4,-100 -4,-92 -2,-90 C0,-104 12,-108 10,-122 C28,-106 34,-86 24,-64Z', lg(c, 0, -118, 0, -66, '#ffe36b', '#ff8a2e', '#f0402a'), OUT, 6); el(c, 4, -78 + f * .4, 9, 13, '#fff3a0'); }
  if (e.el === 'ice') { sh(c, 'M-26,-62 L-34,-92 L-15,-78 L-6,-114 L8,-82 L28,-100 L26,-62Z', lg(c, 0, -112, 0, -62, '#ffffff', '#a8ecff', '#4aa8f0'), OUT, 6); ln(c, 'M-6,-104 L-3,-74 M22,-90 L17,-72', '#fff', 3.5); }
  if (e.el === 'thunder') { sh(c, 'M-24,-62 L-40,-84 L-28,-84 L-38,-108 L-12,-82 L-20,-82 L-6,-66Z M24,-62 L40,-84 L28,-84 L38,-108 L12,-82 L20,-82 L6,-66Z', lg(c, 0, -106, 0, -62, '#fffcd0', '#ffb400'), OUT, 6); }
  if (e.el === 'iron') { sh(c, 'M-32,-60 L-34,-80 L-18,-92 L-4,-86 L10,-98 L30,-86 L34,-62Z', lg(c, 0, -96, 0, -60, '#d8e2ee', '#9aa8bb', '#6b788c'), OUT, 6); sh(c, 'M-18,-92 L-4,-86 L-8,-72 L-24,-76Z', 'rgba(255,255,255,.45)', null); }
  sh(c, 'M-38,-34 C-38,-62 -22,-74 0,-74 C24,-74 39,-60 38,-34 C37,-12 20,-4 0,-4 C-20,-4 -38,-12 -38,-34Z', rg(c, -10, -52, 66, k.lite, k.body, k.dark), OUT, 6);
  sh(c, 'M-14,-8 C-18,-26 24,-28 27,-10 C16,-4 -4,-3 -14,-8Z', 'rgba(255,255,220,.35)', null); el(c, -20, -60, 9, 5, 'rgba(255,255,255,.5)', null, 0, -.6);
  c.restore();
  for (const [x, r] of [[2, 12], [25, 10]]) { el(c, x, -46, r, 13.5, '#fff', OUT, 4); el(c, x + 3, -45, r * .5, 7.5, '#1c1018'); el(c, x + 1, -49, 2.6, 3, '#fff'); }
  ln(c, w ? 'M-12,-68 L12,-57 M18,-57 L38,-68' : 'M-10,-64 L11,-59 M19,-59 L36,-64', OUT, 5.5);
  sh(c, 'M0,-28 Q14,-22 29,-29 Q26,-11 14,-11 Q3,-12 0,-28Z', '#7a1830', OUT, 4); sh(c, 'M4,-26 L11,-24.6 L7,-18Z M25,-27 L18,-25 L22,-18Z', '#fff', null); el(c, 14, -14, 6, 2.8, '#ff8a9a');
  const fx = -22 + pu * 78 - w * 16, fy = -28 - w * 24 - pu * 6; caps(c, [[-24, -32, 7, fx, fy, 7]], k.body, 6); el(c, fx + 4, fy, 14, 13, lg(c, fx, fy - 12, fx, fy + 12, k.lite, k.body), OUT, 6); ln(c, `M${(fx + 9).toFixed(1)},${(fy - 6).toFixed(1)} v4 M${(fx + 12).toFixed(1)},${(fy + 1).toFixed(1)} v4`, k.dark, 2.5);
  c.restore();
}
