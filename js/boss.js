// メガガオーの うごき
'use strict';
class Boss {
  constructor(x) { Object.assign(this, { x, y: GY, dir: -1, name: 'メガガオー', hw: 125, hh: 370, max: 800, hp: 800, st: 'intro', t: 0, n: 0, flash: 0, burn: 0, burnT: 0, slow: 0, t2: 0, last: '', head: [-40, -440, 0], jaw: .1, armF: [-300, -250], armB: [330, -270], lift: 0, flap: 0, crouch: 0, tail: null, zone: null, beam: null, spawn: 7 }); }
  get rage() { return this.hp < this.max * .5; }
  set(s) { this.st = s; this.t = 0; this.done = false; this.zone = null; }
  // ボスの ざひょう → がめん
  wx(lx) { return this.x + lx * BS * -this.dir; }
  lx(wx) { return (wx - this.x) / BS * -this.dir; }
  hurt(d, els, x, y) {
    if (this.st === 'intro' || this.hp <= 0) return; const ch = this.st === 'tired'; if (ch) d *= 1.5; if (els.includes('thunder')) d *= 1.25; d = Math.max(1, Math.round(d)); this.hp = Math.max(0, this.hp - d); this.flash = .1;
    Fx.text(x + rand(-30, 30), y - 20, '' + d, ch ? '#ffe24a' : '#fff', ch ? 46 : 36); Fx.burst(x, y, 7, elCols(els, 1).concat('#fff')); Fx.add({ x, y, kind: 'ring', size: 46, life: .22, col: '#fff' }); Snd.play('bossHit');
    if (els.includes('fire')) { this.burn = 3; this.burnT = .5; } if (els.includes('ice')) this.slow = 1.6; if (els.includes('thunder')) G.bolts.push({ x, t: 0 });
    if (this.hp <= 0) G.bossDown();
  }
  next(p) {
    this.dir = p.x < this.x ? -1 : 1; this.n++; const d = Math.abs(p.x - this.x); let s;
    if (this.n % 4 === 0) s = 'beam'; else { const o = (d < 330 ? ['claw', 'claw', 'stomp', 'tail'] : ['tail', 'stomp', 'tail', 'claw']).filter(k => k !== this.last); s = pick(o); } this.last = s; this.set(s);
    if (s === 'tail') this.target = clamp(p.x, 70, G.L.w - 70); if (s === 'beam') { Snd.play('charge'); }
  }
  get starPos() { return [this.wx(this.head[0]), GY + this.head[1] * BS - 100]; }
  get alert() { return this.st === 'beam' && this.t < 1.9 ? 'ビームが くる！ うえに にげて！' : null; }
  burnTick(dt) {
    if (this.burn > 0 && this.hp > 0) { this.burnT -= dt; if (this.burnT <= 0) { this.burn--; this.burnT = .5; if (this.hp > 4) { this.hp -= 4; Fx.text(this.x + rand(-60, 60), GY - 280, '4', '#ff9a4a', 28); } for (let i = 0; i < 5; i++) Fx.add({ x: this.x + rand(-80, 80), y: GY - rand(60, 260), vy: -120, col: pick(['#ff7a2e', '#ffd75a']), size: 13, life: .6 }); } }
  }
  minions(dt, p, sec, max) { this.spawn -= dt; if (this.spawn <= 0) { this.spawn = sec; if (G.foes.length < max) G.addFoe(pick(ELS), p.x < G.L.w / 2 ? G.L.w - 70 : 70, GY, true); } }
  update(dt, p) {
    this.t2 += dt; this.flash -= dt; const sl = this.slow > 0 ? .6 : 1; this.slow -= dt; if (this.st !== 'down' && this.st !== 'friend') dt *= sl * (this.rage ? 1.12 : 1); this.t += dt; const t = this.t;
    this.burnTick(dt);
    let H0 = [-40, -440, 0], jaw = .12 + Math.sin(this.t2 * 2) * .06, aF = [-300, -250 + Math.sin(this.t2 * 2) * 10], aB = [330, -270 + Math.sin(this.t2 * 2 + 1) * 10], lift = 0, flap = Math.sin(this.t2 * 2.2) * .12, cr = 0, tail = null, k = 9; this.beam = null;
    const far = Math.abs(p.x - this.x);
    if (this.st === 'intro') { if (t > .5) { jaw = 1; H0 = [-60, -450, .35]; flap = Math.sin(t * 9) * .35; aF = [-330, -470]; aB = [350, -470]; if (!this.done) { this.done = true; Snd.play('roar'); G.shake = 1.6; } if (t % .1 < dt) Fx.add({ x: this.wx(-150), y: GY - 290, kind: 'ring', size: 260, life: .5, col: '#ffe9a0' }); } if (t > 2.7) this.set('idle'); }
    else if (this.st === 'idle') {
      this.dir = p.x < this.x ? -1 : 1; if (far > 300) { this.x += this.dir * 95 * dt; lift = Math.max(0, Math.sin(this.t2 * 6)) * 34; } this.x = clamp(this.x, 380, G.L.w - 380); if (t > (this.rage ? 1 : 1.45)) this.next(p);
    } else if (this.st === 'claw') {
      const T = .8; this.zone = t < T ? { x: this.wx(-300), w: 390, y: GY - 230, h: 230, k: t / T } : null;
      if (t < T) { aF = [-215, -590]; H0 = [-20, -450, .15]; jaw = .5; } else { k = 26; aF = t < T + .12 ? [-400, -330] : [-330, -90]; H0 = [-80, -420, -.1]; jaw = .8; if (!this.done) { this.done = true; Snd.play('tail'); G.slashes.push({ x: this.wx(-300), y: GY - 130, dir: this.dir, t: 0 }); } if (t < T + .22) G.hitHero(Math.min(this.wx(-60), this.wx(-560)), Math.max(this.wx(-60), this.wx(-560)), GY - 230, GY, 10, this.dir); } if (t > T + .6) this.set('idle');
    } else if (this.st === 'stomp') {
      const T = .85; if (t < T) { lift = 120 * ease(t / .5); aF = [-280, -430]; aB = [300, -430]; jaw = .5; this.zone = { x: this.x, w: 900, y: GY - 46, h: 46, k: t / T }; } else { k = 40; if (!this.done) { this.done = true; Snd.play('stomp'); G.shake = .5; for (const d of [-1, 1]) G.waves.push({ x: this.x + d * 90, d, t: 0 }); for (let i = 0; i < 14; i++) Fx.add({ x: this.wx(-226) + rand(-70, 70), y: GY, vx: rand(-200, 200), vy: rand(-160, -20), kind: 'smoke', size: 26, col: '#e8d8c8', life: .7, drag: 2 }); } } if (t > T + .7) this.set('idle');
    } else if (this.st === 'tail') {
      const T = 1; tail = { x: this.lx(this.target), y: -760 }; const lx = this.lx(this.target); if (t < T) { if (t < T * .55) { this.target = lerp(this.target, clamp(p.x, 70, G.L.w - 70), dt * 5); } tail = { x: lx + 40, y: -640 + Math.sin(t * 20) * 8 }; this.zone = { x: this.target, w: 150, y: 90, h: GY - 90, k: t / T }; jaw = .4; } else { tail = { x: lx + (t > T + .45 ? 60 : 8), y: t > T + .45 ? -500 : -128 }; if (!this.done) { this.done = true; Snd.play('tail'); Snd.play('stomp'); G.shake = .35; Fx.burst(this.target, GY - 10, 16, ['#fff', '#ffcf6a', '#d8c8c0'], { speed: 420, up: 150 }); } if (t < T + .2) G.hitHero(this.target - 72, this.target + 72, 60, GY, 12, 0); } if (t > T + .85) this.set('idle');
    } else if (this.st === 'beam') {
      const T = 1.9, E = T + 1.5; if (t < T) { jaw = 1; this.glow = true; H0 = t < T - .3 ? [-60, -450, .4] : [-185, -165, 0]; cr = t < T - .3 ? .2 : 1; aF = [-340, -420]; aB = [350, -400]; const m = this.dir < 0 ? 0 : this.x; this.zone = { x: this.dir < 0 ? this.x / 2 : (this.x + G.L.w) / 2, w: this.dir < 0 ? this.x : G.L.w - this.x, y: GY - 142, h: 104, k: t / T, beam: true }; this.orb = t / T; } else if (t < E) { H0 = [-185, -165, 0]; cr = 1; jaw = 1; k = 20; aF = [-300, -130]; if (!this.done) { this.done = true; Snd.play('beam'); G.shake = 1.4; } const f = Math.min(1, (t - T) / .12, (E - t) / .15); this.orb = 0; this.beam = { x: this.wx(-290), y: GY - 92, k: Math.max(.05, f) }; const e = this.dir < 0 ? -100 : G.L.w + 100; if (f > .5) G.hitHero(Math.min(this.beam.x, e), Math.max(this.beam.x, e), GY - 132, GY - 40, 16, this.dir); } else { this.set('tired'); Fx.text(this.x, GY - 400, 'チャンス！', '#ffe24a', 56); }
    } else if (this.st === 'tired') { this.glow = false; H0 = [-110, -330 + Math.sin(t * 4) * 12, -.15]; cr = .7; jaw = .6; aF = [-260, -90]; aB = [290, -110]; this.dizzy = true; if (t > 2.6) { this.dizzy = false; this.set('idle'); } }
    else if (this.st === 'down') { this.dizzy = true; cr = 1; H0 = [-110, -300, -.2]; jaw = .7; aF = [-250, -80]; aB = [280, -90]; }
    else if (this.st === 'friend') { this.dizzy = false; H0 = [-50, -440 + Math.sin(t * 6) * 14, .08]; jaw = .75; aF = [-300, -520 + Math.sin(t * 8) * 40]; aB = [330, -520 - Math.sin(t * 8) * 40]; flap = Math.sin(t * 8) * .3; }
    if (this.st !== 'beam') { this.glow = false; this.orb = 0; }
    const q = 1 - Math.exp(-k * dt), L = (a, b) => a.map((v, i) => lerp(v, b[i], q)); this.head = L(this.head, H0); this.jaw = lerp(this.jaw, jaw, q); this.armF = L(this.armF, aF); this.armB = L(this.armB, aB); this.lift = lerp(this.lift, lift, 1 - Math.exp(-(this.st === 'stomp' ? 24 : 14) * dt)); this.flap = lerp(this.flap, flap, q); this.crouch = lerp(this.crouch, cr, q);
    if (tail) { const tq = 1 - Math.exp(-(t > 1 ? 34 : 9) * dt), o = this.tail || { x: 420, y: -330 }; this.tail = { x: lerp(o.x, tail.x, tq), y: lerp(o.y, tail.y, tq) }; } else this.tail = null;
    if (!['intro', 'down', 'friend'].includes(this.st)) {
      if (far < 95 && p.y > GY - 330) G.hurtHero(4, p.x < this.x ? -1 : 1);
      this.minions(dt, p, 9, 3);
    }
  }
  draw(c, t) {
    el(c, this.x, GY + 4, 200, 17, 'rgba(40,20,50,.35)'); const pose = { t: this.t2, head: this.head, jaw: clamp(this.jaw, 0, 1), glow: this.glow, armF: this.armF, armB: this.armB, tail: this.tail, lift: this.lift, flap: this.flap, crouch: this.crouch, happy: this.st === 'friend', dizzy: this.dizzy };
    c.save(); c.translate(this.x, GY + 6); c.scale(-this.dir, 1); this.cel = this.cel || new Cel(790, 500, 350, 480, 1.25);
    this.cel.put(c, ['idle', 'tired', 'down', 'friend'].includes(this.st) ? 3 : 2, k => { k.save(); k.scale(BS, BS); drawBoss(k, pose); k.restore(); if (this.flash > 0) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(255,255,255,.34)'; k.fillRect(-350, -480, 790, 500); } });
    if (this.tail) { c.scale(BS, BS); bossTail(c, this.tail, this.t2, true); } c.restore();
    if (this.orb > 0) { const mx = this.wx(this.head[0] - 110), my = GY + (this.head[1] - 34) * BS, r = 20 + this.orb * 60; glow(c, mx, my, r * 1.7, '#ff3a2a', .8); glow(c, mx + 8, my, r * 1.1, '#5aff4a', .8); el(c, mx, my, r * .33, r * .33, '#fffbe0'); if (Math.random() < .6) { const a = rand(0, TAU); Fx.add({ x: mx + Math.cos(a) * 130, y: my + Math.sin(a) * 130, vx: -Math.cos(a) * 330, vy: -Math.sin(a) * 330, life: .35, kind: 'spark', col: pick(['#ff5a4a', '#7aff5a']), size: 9 }); } }
  }
}
