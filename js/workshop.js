// ぶき こうぼう（はつめい）
'use strict';
const Shop = {
  open: false, tab: 'recipe', step: 'pick', slots: [], fuse: [], n: 0, hit: 0, t: 0, glowv: 0, res: null, page: 0,
  NEED: { fire: 3, magic: 3, hammer: 4 },
  show() { this.open = true; this.tab = 'recipe'; this.step = 'pick'; this.slots = []; this.fuse = []; this.t = 0; this.from = Snd.song; Snd.music('shop'); Snd.play('click'); this.render(); },
  close() { if (this.step !== 'pick') return; this.open = false; $('#shop').hidden = true; Snd.music(this.from); Snd.play('click'); clearKeys(); },
  left(e) { return G.mats[e] - this.slots.filter(s => s === e).length; },
  btn(cls, html, fn, dis) { const b = document.createElement('button'); b.className = cls; b.innerHTML = html; b.disabled = !!dis; b.onclick = fn; return b; },
  render() {
    const o = $('#shop'); o.hidden = false; o.innerHTML = ''; const div = (cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
    const names = ['えらぶ', 'やく', 'まほう', 'たたく', 'かんせい'], at = { pick: 0, fire: 1, magic: 2, hammer: 3, result: 4 }[this.step];
    const st = div('steps'); names.forEach((n, i) => st.append(div('step' + (i === at ? ' on' : i < at ? ' ok' : ''), `<b>${i + 1}</b>${n}`))); o.append(st);
    if (this.step === 'pick') return this.pickView(o, div);
    if (this.step === 'result') return this.resultView(o, div);
    const M = { fire: ['やく！', 'ボタンを おして ほのおを つよくしよう！', 'b-fire'], magic: ['まほう！', 'まほうを かけて ちからを こめよう！', 'b-magic'], hammer: ['たたく！', 'カン！ カン！ たたいて しあげよう！', 'b-ham'] }[this.step];
    o.append(div('say', M[1])); const b = this.btn('big main ' + M[2], M[0], () => this.push()); o.append(b); const g = div('dots'); for (let i = 0; i < this.NEED[this.step]; i++) g.append(div('dot' + (i < this.n ? ' on' : ''))); o.append(g);
  },
  pickView(o, div) {
    o.append(this.btn('x', 'もどる', () => this.close())); const tabs = div('tabs'); for (const [k, n] of [['recipe', 'レシピ'], ...(G.unlock ? [['up', 'すごい']] : []), ['free', 'じゆう'], ['fuse', 'がったい'], ['bag', 'もちもの']]) tabs.append(this.btn('tab' + (this.tab === k ? ' on' : ''), n, () => { this.tab = k; this.slots = []; this.fuse = []; this.page = 0; Snd.play('click'); this.render(); })); o.append(tabs);
    const p = div('panel ' + this.tab); o.append(p); const say = s => p.append(div('lead', s));
    const matRow = () => { const r = div('mats'); for (const e of ELS) { const b = this.btn('mat', '', () => { if (this.tab === 'free' && this.slots.length < 3) { this.slots.push(e); Snd.play('put'); this.render(); } }, this.tab !== 'free' || this.left(e) < 1 || this.slots.length > 2); b.append(matIcon(e, 74), div('cnt', '×' + this.left(e)), div('nm', EL[e].name)); r.append(b); } return r; };
    if (this.tab === 'recipe') {
      say('つくりたい ぶきを えらんでね！'); const g = div('recipes'); let first = true;
      for (const r of RECIPES) { const w = mixResult(r.mats), ok = ELS.every(e => r.mats.filter(m => m === e).length <= G.mats[e]); const b = this.btn('card' + (ok ? ' can' : '') + (ok && first ? ' main' : ''), '', () => { this.slots = [...r.mats]; this.begin(); }, !ok); if (ok) first = false; b.append(weaponIcon(w, 116), div('nm2', w.name)); const q = div('need'), used = {}; r.mats.forEach(m => { used[m] = (used[m] || 0) + 1; const i = matIcon(m, 44); if (used[m] > G.mats[m]) i.className = 'no'; q.append(i); }); b.append(q, div('go', ok ? 'つくる！' : 'たりない')); g.append(b); } p.append(g, matRow());
    } else if (this.tab === 'up') {
      say('そざいを たくさん つかって すごい ぶきを つくろう！'); const g = div('recipes'); let first = true;
      for (const ty in UP) { const u = UP[ty], ok = ELS.every(e => (u.need[e] || 0) <= G.mats[e]), b = this.btn('card up' + (ok ? ' can' : '') + (ok && first ? ' main' : ''), '', () => { this.slots = upMats(u); this.upT = ty; this.begin(); }, !ok); if (ok) first = false; b.append(weaponIcon(makeUp(ty), 116), div('nm2', u.name), div('ds', u.desc)); const q = div('need'); for (const e in u.need) { const d = div('nd' + (u.need[e] > G.mats[e] ? ' ng' : '')); d.append(matIcon(e, 40), '×' + u.need[e]); q.append(d); } b.append(q, div('go', ok ? 'つくる！' : 'たりない')); g.append(b); } p.append(g, matRow());
    } else if (this.tab === 'free') {
      say('すきな そざいを 2つか 3つ いれてね。なにが できるかな？'); const pot = div('pot'); for (let i = 0; i < 3; i++) { const e = this.slots[i], b = this.btn('slot', e ? '' : '？', () => { this.slots.splice(i, 1); Snd.play('click'); this.render(); }, !e); if (e) b.append(matIcon(e, 120)); pot.append(b); } pot.append(this.btn('big go2' + (this.slots.length > 1 ? ' main' : ''), 'はつめい！', () => this.begin(), this.slots.length < 2)); p.append(pot, matRow());
    } else {
      const fz = this.tab === 'fuse'; say(fz ? (G.weapons.length < 2 ? 'ぶきが 2つ あると がったい できるよ！' : 'ぶきを 2つ えらんで がったい！（もとの ぶきは なくならないよ）') : 'つかいたい ぶきを えらんでね！'); const per = 10, pages = Math.ceil(G.weapons.length / per); this.page = clamp(this.page, 0, pages - 1);
      const g = div('bag'); G.weapons.slice(this.page * per, this.page * per + per).forEach((w, j) => { const i = this.page * per + j, on = fz ? this.fuse.includes(w) : G.wi === i; const b = this.btn('wcard' + (on ? ' on' : ''), '', () => { if (fz) { if (on) this.fuse = this.fuse.filter(k => k !== w); else if (this.fuse.length < 2) this.fuse.push(w); } else G.wi = i; Snd.play('put'); this.render(); }); b.append(weaponIcon(w, 92), div('nm3', w.name), div('st3', '★'.repeat(w.star))); g.append(b); }); p.append(g);
      const f = div('foot'); if (pages > 1) f.append(this.btn('pg', 'まえ', () => { this.page--; this.render(); }, !this.page), this.btn('pg', 'つぎ', () => { this.page++; this.render(); }, this.page >= pages - 1));
      if (fz) { const r = this.fuse.length === 2 && fuseResult(...this.fuse), dup = r && G.weapons.some(w => w.sig === r.sig); f.append(this.btn('big go2' + (r && !dup ? ' main' : ''), dup ? 'もう もっているよ' : 'がったい！', () => this.begin(), !r || dup)); } p.append(f);
    }
  },
  begin() {
    if (this.tab === 'fuse') { this.res = fuseResult(...this.fuse); this.ing = this.fuse.map(w => ({ w })); }
    else { this.res = this.tab === 'up' ? makeUp(this.upT) : mixResult(this.slots); this.ing = (this.tab === 'up' ? [...new Set(this.slots)] : this.slots).map(e => ({ e })); this.slots.forEach(e => G.mats[e]--); this.slots = []; }
    this.isNew = true; this.ups = this.tab === 'up'; const old = G.weapons.find(w => w.sig === this.res.sig); this.great = !this.res.fusion && Math.random() < .2;
    if (old) { old.star = Math.min(5, old.star + (this.great ? 2 : 1)); this.res = old; this.isNew = false; } else { if (this.great) this.res.star = 2; G.weapons.push(this.res); } G.made++; G.wi = G.weapons.indexOf(this.res);
    this.go('fire'); Snd.play('put');
  },
  go(s) { this.step = s; this.n = 0; this.t = 0; this.lock = 0; this.render(); },
  push() {
    if (this.lock > 0 || !this.NEED[this.step] || this.n >= this.NEED[this.step]) return; this.n++; this.lock = .24; this.hit = 1; const X = 640, Y = 380;
    if (this.step === 'fire') { Snd.play('fire'); for (let i = 0; i < 22; i++) Fx.add({ x: X + rand(-110, 110), y: Y + 60, vx: rand(-90, 90), vy: rand(-420, -140), g: 200, kind: 'spark', col: pick(['#ffe36b', '#ff7a2e', '#fff']), life: rand(.5, 1), size: 11 }); }
    if (this.step === 'magic') { Snd.play('magic'); for (let i = 0; i < 26; i++) { const a = rand(0, TAU); Fx.add({ x: X + Math.cos(a) * 210, y: Y + Math.sin(a) * 150, vx: -Math.cos(a) * 300, vy: -Math.sin(a) * 210, kind: 'star', col: pick(['#ff9af0', '#9ae8ff', '#fff6a0', '#b8ffb0']), size: rand(9, 18), life: rand(.5, .8) }); } }
    if (this.step === 'hammer') { Snd.play('clang'); G.shake = .16; Fx.burst(X, Y + 40, 30, ['#fff', '#ffe36b', '#ff9a3a'], { speed: 620, up: 160, g: 900 }); Fx.add({ x: X, y: Y + 40, kind: 'ring', size: 130, life: .3, col: '#fff3b0' }); }
    document.querySelectorAll('#shop .dot').forEach((d, i) => d.classList.toggle('on', i < this.n));
  },
  update(dt) {
    this.t += dt; this.lock -= dt; this.hit = Math.max(0, this.hit - dt * 3.4); const need = this.NEED[this.step];
    if (need && this.n >= need) { this.wait = (this.wait || 0) + dt; if (this.wait > .7) { this.wait = 0; const nx = { fire: 'magic', magic: 'hammer', hammer: 'result' }[this.step]; this.go(nx); if (nx === 'result') { Snd.play('fanfare'); Fx.burst(640, 300, 50, ['#fff', '#ffe36b', '#ff9af0', '#9ae8ff'], { kind: 'star', speed: 620, g: 200 }); } } }
  },
  resultView(o, div) {
    const w = this.res, d = div('result'); const tag = this.isNew ? (this.great ? 'だいせいこう！' : 'できた！') : 'パワーアップ！'; d.append(div('tag', tag), div('wname', w.name), div('wstar', '★'.repeat(w.star) + '<i>' + '★'.repeat(5 - w.star) + '</i>'));
    const s = wShow(w), g = div('stats'); ['ちから', 'はやさ', 'とどく'].forEach((n, i) => { const r = div('stat', `<span>${n}</span>`); for (let k = 0; k < 5; k++) r.append(div('pip' + (k < s[i] ? ' on' : ''))); g.append(r); }); d.append(g);
    d.append(div('desc', (w.evo && w.evo.desc ? [w.evo.desc, ...w.up.map(t => UP[t].desc)] : w.parts.map(t => (w.up.includes(t) ? UP : TY)[t].desc)).slice(0, 2).join('<br>') + '<br>' + w.els.slice(0, 2).map(e => EL[e].ab).filter(Boolean).join('<br>'))); o.append(d);
    const f = div('foot res'); f.append(this.btn('big main', 'つかう！', () => { this.step = 'pick'; this.close(); }), this.btn('big sub', 'もっと つくる', () => { this.step = 'pick'; this.fuse = []; Snd.play('click'); this.render(); })); o.append(f);
  },
  // こうぼうの え
  draw(c, t) {
    if (!this.bg) { let k, R = rng(3);[this.bg, k] = mk(W, H); k.fillStyle = lg(k, 0, 0, 0, H, '#5a3550', '#7a4638', '#4a2a34'); k.fillRect(0, 0, W, H); for (let i = 0; i < 11; i++) { const x = i * 120 - 10; rr(k, x, -20, 116, 580, 6, lg(k, x, 0, x + 116, 0, i % 2 ? '#8a5a40' : '#7d4f3a', '#6a4032'), '#3a2028', 4); ln(k, `M${x + 34},40 C${x + 42},200 ${x + 26},340 ${x + 36},520`, 'rgba(50,20,20,.25)', 3); } rocks(k, 0, 556, W, 180, R); k.fillStyle = 'rgba(40,16,30,.35)'; k.fillRect(0, 556, W, 170); for (const x of [120, 1160]) { rr(k, x - 90, 250, 180, 14, 4, '#a9693a', OUT, 4); for (let i = 0; i < 3; i++) { const e = ELS[(i + (x > 500 ? 2 : 0)) % 5]; rr(k, x - 78 + i * 56, 206, 40, 44, 9, 'rgba(210,240,255,.35)', OUT, 4); drawMat(k, e, x - 58 + i * 56, 230, .62); rr(k, x - 72 + i * 56, 198, 28, 10, 3, '#c98a4a', OUT, 3); } } }
    c.drawImage(this.bg, 0, 0, W, H); glow(c, 120, 130, 170, '#ffb84a', .5 + Math.sin(t * 7) * .06); glow(c, 1160, 130, 170, '#ffb84a', .5 + Math.sin(t * 6) * .06); const X = 640;
    if (this.step === 'pick') { c.fillStyle = 'rgba(30,12,30,.45)'; c.fillRect(0, 0, W, H); return; }
    const need = this.NEED[this.step] || 1, pw = clamp((this.n + this.hit * .4) / need, 0, 1.1);
    const thing = (g, x, y, s) => { c.save(); if (g.w) { c.translate(x, y); c.rotate(-Math.PI / 4); c.scale(s * .8, s * .8); c.translate(-46, 0); drawWeapon(c, g.w, t); } else drawMat(c, g.e, x, y, s * 1.5, t); c.restore(); };
    if (this.step === 'fire') {
      const ht = 250 + pw * 210; glow(c, X, 400, 420, '#ff7a2e', .3 + pw * .5); const ST = ['#c9b0a8', '#97808a', '#6a5468'];
      sh(c, 'M390,600 C380,400 400,180 640,170 C880,180 900,400 890,600Z', lg(c, 390, 180, 890, 600, ...ST), OUT, 9); for (let i = 0; i < 13; i++) { const a = Math.PI + (i + .5) / 13 * Math.PI; c.save(); c.translate(X + Math.cos(a) * 208, 430 + Math.sin(a) * 208); c.rotate(a); rr(c, -28, -23, 56, 46, 9, lg(c, -28, -20, 28, 20, '#e0c4b4', '#a08084'), OUT, 5); c.restore(); }
      sh(c, 'M470,600 V440 C470,210 810,210 810,440 V600Z', lg(c, 0, 280, 0, 600, '#3a1020', '#8a2418', '#ff7a2e'), OUT, 9); c.save(); c.clip(P2('M470,600 V440 C470,210 810,210 810,440 V600Z'));
      for (const [cols, k, z] of [['#d9281f', 1, 0], ['#ff7a2e', .78, 1], ['#ffd23a', .55, 2], ['#fff6c0', .32, 3]]) { c.fillStyle = cols; c.beginPath(); c.moveTo(450, 620); for (let i = 0; i <= 10; i++) { const x = lerp(X - 175 * (.5 + k * .5), X + 175 * (.5 + k * .5), i / 10), m = Math.sin(i / 10 * Math.PI), h = i % 2 ? .62 : 1; c.lineTo(x + Math.sin(t * 9 + i + z) * 9, 610 - ht * k * m * h * (1 + Math.sin(t * 11 + i * 2 + z) * .1)); } c.lineTo(830, 620); c.fill(); } c.restore();
      this.ing.forEach((g, i) => thing(g, X + (i - (this.ing.length - 1) / 2) * 92, 450 + Math.sin(t * 5 + i * 2) * 10 - this.hit * 22, 1.15)); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, X, 440, 170, '#ff5a1a', pw * .55); c.restore(); if (Math.random() < .4) Fx.add({ x: X + rand(-130, 130), y: 560, vy: rand(-260, -120), vx: rand(-30, 30), col: pick(['#ffd23a', '#ff7a2e']), size: rand(4, 9), life: 1 });
    } else if (this.step === 'magic') {
      c.fillStyle = 'rgba(40,10,80,.5)'; c.fillRect(0, 0, W, H); const cy = 520; glow(c, X, 400, 420, '#a05aff', .35 + pw * .4); c.save(); c.translate(X, cy); c.scale(1, .34); for (const [r, s, col] of [[260, 1, '#ff9af0'], [215, -1.4, '#9ae8ff'], [150, 2, '#fff6a0']]) { c.save(); c.rotate(t * s * (.5 + pw)); c.strokeStyle = col; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.beginPath(); const n = r > 200 ? 6 : 5; for (let i = 0; i <= n; i++) { const a = i * TAU * 2 / n; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); for (let i = 0; i < 6; i++) star(c, Math.cos(i * TAU / 6) * r, Math.sin(i * TAU / 6) * r, 26, 0, col); c.restore(); } c.restore();
      c.fillStyle = lg(c, 0, 150, 0, cy, 'rgba(200,150,255,0)', 'rgba(220,170,255,.42)'); c.beginPath(); c.moveTo(430, 150); c.lineTo(850, 150); c.lineTo(870, cy); c.lineTo(410, cy); c.fill(); const r = 150 * (1 - Math.min(1, pw) * .85); this.ing.forEach((g, i) => { const a = t * (2 + pw * 7) + i * TAU / this.ing.length; thing(g, X + Math.cos(a) * r, 340 + Math.sin(a) * r * .5, 1.2 - pw * .35); }); glow(c, X, 340, 60 + pw * 130, '#ffffff', pw * .95); glow(c, X, 340, 40 + pw * 170, EL[this.res.els[0]].glow, pw * .7); for (let i = 0; i < 8; i++) { const a = t * 1.7 + i * TAU / 8; star(c, X + Math.cos(a) * 230, 340 + Math.sin(a) * 120, 11 + Math.sin(t * 6 + i) * 5, a, ['#ff9af0', '#9ae8ff', '#fff6a0'][i % 3]); }
    } else if (this.step === 'hammer') {
      glow(c, X, 400, 340, '#ff9a3a', .45); sh(c, 'M560,610 L586,520 H694 L720,610Z', lg(c, 560, 0, 720, 0, '#7a859a', '#3c4254'), OUT, 8); sh(c, 'M470,440 H820 C812,480 760,488 730,520 H550 C540,492 440,492 400,452 C430,440 450,440 470,440Z', lg(c, 0, 440, 0, 520, '#dfe8f5', '#8a96ac', '#4a5166'), OUT, 9);
      c.save(); c.translate(X - 74, 424); const k = clamp(pw, 0, 1); c.scale(1.6, 1.6); c.globalAlpha = 1 - k * .9; rr(c, 6, -13, 84, 26, 9, lg(c, 0, -13, 0, 13, '#fff8d0', '#ffb03a', '#ff5a1a'), OUT, 5); c.globalAlpha = k; const [sv, q] = this.sil || (this.sil = mk(260, 220)); q.clearRect(0, 0, 260, 220); q.save(); q.translate(80, 110); drawWeapon(q, this.res, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = lg(q, 0, -60, 0, 60, '#fff8d0', '#ffb84a', '#ff6a2a'); q.fillRect(-80, -110, 260, 220); q.restore(); c.drawImage(sv, -80, -110, 260, 220); c.restore(); glow(c, X, 420, 120, '#ffd06a', .5 + this.hit * .5);
      c.save(); c.translate(X + 235, 330); c.rotate(lerp(.75, -.32, ease(this.hit > 0 ? Math.min(1, this.hit * 1.6) : 0))); rr(c, -200, -11, 230, 22, 9, lg(c, 0, -11, 0, 11, '#c98a4a', '#7a4526'), OUT, 7); rr(c, -262, -54, 84, 118, 12, lg(c, -262, 0, -178, 0, '#eef4fb', '#9aa8bb', '#66768c'), OUT, 9); rr(c, -262, -32, 84, 13, 0, GOLD[1]); c.restore();
    } else {
      c.fillStyle = 'rgba(40,16,70,.55)'; c.fillRect(0, 0, W, H); const x = 350, y = 340; c.save(); c.translate(x, y); c.rotate(t * .3); for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.fillStyle = i % 2 ? 'rgba(255,240,150,.35)' : 'rgba(255,170,240,.28)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(620, -62); c.lineTo(620, 62); c.fill(); } c.restore(); glow(c, x, y, 260, '#ffffff', .75); const k = ease(this.t * 2.4), s = 3.1 * (k + Math.sin(k * Math.PI) * .25); c.save(); c.translate(x, y + Math.sin(t * 2) * 9); c.rotate(-Math.PI / 4 + (1 - k) * -5); c.scale(s, s); c.translate(this.res.evo ? -this.res.evo.cx - 4 : -44, 0); drawWeapon(c, this.res, t); c.restore(); if (this.t < .45) { c.fillStyle = `rgba(255,255,255,${1 - this.t / .45})`; c.fillRect(0, 0, W, H); } if (Math.random() < .25) Fx.add({ x: x + rand(-220, 220), y: y + rand(-180, 180), kind: 'star', size: rand(8, 18), life: .6, col: pick(['#fff', '#fff0a0', '#ffc0f4']) });
    }
  }
};
