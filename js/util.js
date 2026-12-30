// きょうつうの どうぐ
'use strict';
const W = 1280, H = 720, RS = matchMedia('(pointer:coarse)').matches ? 1.15 : 1.5, TAU = Math.PI * 2;
const OUT = '#3a1d2c';
const FONT = '"HGMaruGothicMPRO","Hiragino Maru Gothic ProN","M PLUS Rounded 1c","UD Digi Kyokasho NK-B","BIZ UDPGothic","Meiryo",sans-serif';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mk(w, h, rs = RS) { const cv = document.createElement('canvas'); cv.width = Math.ceil(w * rs); cv.height = Math.ceil(h * rs); const c = cv.getContext('2d'); c.scale(rs, rs); c.lineJoin = c.lineCap = 'round'; cv.w = w; cv.h = h; return [cv, c]; }

// えを いちど ためておき、なんコマかに 1かいだけ かきなおす（うごきを かるくする）
class Cel {
  constructor(w, h, ox, oy, rs = RS) { this.rs = rs; this.ox = ox; this.oy = oy; const cv = this.cv = document.createElement('canvas'); cv.width = Math.ceil(w * rs); cv.height = Math.ceil(h * rs); this.w = w; this.h = h; this.c = cv.getContext('2d', { willReadFrequently: true }); this.n = 0; }
  redraw(fn) { const c = this.c; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, this.cv.width, this.cv.height); c.setTransform(this.rs, 0, 0, this.rs, this.ox * this.rs, this.oy * this.rs); c.lineJoin = c.lineCap = 'round'; fn(c); }
  put(c, every, fn) { if (this.n++ % every === 0) this.redraw(fn); c.drawImage(this.cv, -this.ox, -this.oy, this.w, this.h); }
}
const _pc = new Map();
function P2(d) { let p = _pc.get(d); if (!p) { if (_pc.size > 900) _pc.clear(); p = new Path2D(d); _pc.set(d, p); } return p; }
// SVGふうの かたちを ぬる
function sh(c, d, fill, stroke = OUT, lw = 3) { const p = P2(d); if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(p); } if (fill) { c.fillStyle = fill; c.fill(p); } }
function ln(c, d, col, lw = 3) { c.strokeStyle = col; c.lineWidth = lw; c.stroke(P2(d)); }
function el(c, x, y, rx, ry, fill, stroke, lw = 3, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } if (fill) { c.fillStyle = fill; c.fill(); } }
function rr(c, x, y, w, h, r, fill, stroke, lw = 3) { c.beginPath(); c.roundRect(x, y, w, h, r); if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } if (fill) { c.fillStyle = fill; c.fill(); } }
function lg(c, x0, y0, x1, y1, ...cols) { const g = c.createLinearGradient(x0, y0, x1, y1); cols.forEach((k, i) => g.addColorStop(cols.length < 2 ? 0 : i / (cols.length - 1), k)); return g; }
function rg(c, x, y, r, ...cols) { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(.01, r)); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
function glow(c, x, y, r, col, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = rg(c, x, y, r, col, col + '66', col + '00'); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore(); }
// さきが ほそくなる カプセル（うで・あし）
function capPath(c, x1, y1, r1, x2, y2, r2) {
  const a = Math.atan2(y2 - y1, x2 - x1), d = Math.hypot(x2 - x1, y2 - y1) || 1, b = Math.acos(clamp((r1 - r2) / d, -1, 1));
  c.moveTo(x1 + Math.cos(a + b) * r1, y1 + Math.sin(a + b) * r1);
  c.arc(x1, y1, r1, a + b, a - b + TAU); c.arc(x2, y2, r2, a - b, a + b); c.closePath();
}
function caps(c, list, fill, lw = 8, out = OUT) { c.beginPath(); for (const k of list) capPath(c, ...k); if (lw) { c.strokeStyle = out; c.lineWidth = lw; c.stroke(); } c.fillStyle = fill; c.fill(); }
function txt(c, s, x, y, size, fill = '#fff', stroke = OUT, align = 'center', lw = size * .24) { c.font = `bold ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); }
function star(c, x, y, r, rot, fill, n = 4, k = .32) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = fill; c.fill(); }

// つぶつぶ エフェクト
const Fx = {
  list: [],
  add(o) { if (this.list.length > 420) this.list.shift(); this.list.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, g: 0, t: 0, life: .6, size: 8, col: '#fff', kind: 'dot', rot: rand(0, TAU), vr: rand(-4, 4), drag: 0 }, o)); },
  burst(x, y, n, cols, o = {}) { for (let i = 0; i < n; i++) { const a = rand(0, TAU), s = rand(.3, 1) * (o.speed || 260); this.add(Object.assign({ x, y, col: pick(cols), life: rand(.35, .8), size: rand(5, 12), kind: 'spark', g: 500 }, o, { vx: Math.cos(a) * s, vy: Math.sin(a) * s - (o.up || 0) })); } },
  poof(x, y, col) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, s = rand(50, 150); this.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 30, kind: 'smoke', size: rand(16, 30), life: rand(.45, .8), col: i % 3 ? '#ffffff' : col, drag: 3 }); } this.add({ x, y, kind: 'ring', size: 70, life: .35, col: '#fffbd0' }); this.burst(x, y, 10, [col, '#fff6b0', '#ffffff'], { kind: 'star', speed: 330 }); },
  text(x, y, s, col = '#fff', size = 34) { this.add({ x, y, vy: -90, kind: 'text', s, col, size, life: .9, drag: 1.5 }); },
  update(dt) { for (const p of this.list) { p.t += dt; p.vy += p.g * dt; const d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; } this.list = this.list.filter(p => p.t < p.life); },
  draw(c) {
    for (const p of this.list) {
      const k = clamp(p.t / p.life, 0, 1), a = 1 - k; if (p.t < 0) continue; c.save();
      if (p.kind === 'smoke') { c.globalAlpha = a * .85; el(c, p.x, p.y, p.size * (.6 + k), p.size * (.6 + k), p.col); }
      else if (p.kind === 'ring') { c.globalAlpha = a; c.strokeStyle = p.col; c.lineWidth = 10 * a + 1; c.beginPath(); c.arc(p.x, p.y, p.size * ease(k) + 4, 0, TAU); c.stroke(); }
      else if (p.kind === 'text') { c.globalAlpha = Math.min(1, a * 2.5); const s = p.size * (k < .12 ? .6 + k * 4 : 1.05); txt(c, p.s, p.x, p.y, s, p.col); }
      else if (p.kind === 'leaf') { c.globalAlpha = Math.min(1, a * 3); c.translate(p.x, p.y); c.rotate(p.rot); el(c, 0, 0, p.size, p.size * .45, p.col); }
      else if (p.kind === 'heart') { c.globalAlpha = Math.min(1, a * 2); c.translate(p.x, p.y); c.scale(p.size / 20, p.size / 20); sh(c, 'M0,16 C-26,-4 -14,-20 0,-9 C14,-20 26,-4 0,16Z', p.col, OUT, 3); }
      else if (p.kind === 'conf') { c.globalAlpha = Math.min(1, a * 4); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(1, Math.cos(p.t * 8 + p.rot)); c.fillStyle = p.col; c.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .66); }
      else if (p.kind === 'star') star(c, p.x, p.y, p.size * (1.3 * a + .2), p.rot, p.col);
      else if (p.kind === 'spark') { c.strokeStyle = p.col; c.lineWidth = p.size * a * .6 + .5; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * .045, p.y - p.vy * .045); c.stroke(); }
      else { c.globalAlpha = a; el(c, p.x, p.y, p.size * a, p.size * a, p.col); }
      c.restore();
    }
  }
};
