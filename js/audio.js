// おと（ぜんぶ プログラムで ならす）
'use strict';
const Snd = {
  ac: null, muted: false, song: null, step: 0, next: 0,
  // スマホの スピーカーは ちいさいので おおきめに する
  vol: matchMedia('(pointer:coarse)').matches ? .95 : .55,
  // iPhone: マナーモードでも ゲームの おとが でるように する
  phone() {
    try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch { }
    if (!/iP(hone|ad|od)/.test(navigator.userAgent) && !(/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return;
    if (!this.hush) { // ふるい iPhone: むおんの おとを ならしつづけると マナーモードでも でる
      const n = 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => { for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
      const a = this.hush = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); a.loop = true; a.setAttribute('playsinline', '');
    }
    if (this.hush.paused) this.hush.play().catch(() => { });
  },
  sleep(h) { if (!this.ac) return; if (h) { this.ac.suspend(); this.hush?.pause(); } else this.ac.resume().catch(() => { }); },
  init() { // かならず ゆびを はなした とき・クリック・キーで よぶ（スマホの きまり）
    this.phone();
    if (this.ac) { if (this.ac.state !== 'running') this.ac.resume().catch(() => { }); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const ac = this.ac = new A(); this.out = ac.createGain(); this.out.gain.value = this.muted ? 0 : this.vol;
    const k = ac.createBufferSource(); k.buffer = ac.createBuffer(1, 1, 22050); k.connect(ac.destination); k.start(0); if (ac.state !== 'running') ac.resume().catch(() => { });
    const cp = ac.createDynamicsCompressor(); this.out.connect(cp); cp.connect(ac.destination);
    const n = ac.sampleRate, b = this.nb = ac.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    setInterval(() => this.tick(), 60);
  },
  mute() { this.muted = !this.muted; if (this.out) this.out.gain.value = this.muted ? 0 : this.vol; },
  tone(f, f2, dur, type = 'triangle', v = .25, at = 0) {
    if (!this.ac) return; const t = this.ac.currentTime + at, o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + dur + .02);
  },
  noise(dur, f, f2, v = .3, q = 1, at = 0, type = 'bandpass') {
    if (!this.ac) return; const t = this.ac.currentTime + at, s = this.ac.createBufferSource(); s.buffer = this.nb; s.loop = true;
    const b = this.ac.createBiquadFilter(); b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = this.ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(this.out); s.start(t); s.stop(t + dur + .02);
  },
  play(n) {
    if (!this.ac) return; const T = (...a) => this.tone(...a), N = (...a) => this.noise(...a);
    ({
      jump: () => T(300, 720, .18, 'triangle', .25),
      sword: () => N(.16, 1200, 4200, .35, 1.5),
      bow: () => { T(700, 180, .12, 'triangle', .25); N(.12, 2500, 900, .2); },
      hammer: () => { T(150, 40, .35, 'sine', .7); N(.3, 500, 90, .5, .7); },
      wand: () => [880, 1175, 1568].forEach((f, i) => T(f, f * 1.05, .16, 'sine', .18, i * .05)),
      laser: () => { T(1700, 260, .22, 'sawtooth', .16); T(2400, 500, .18, 'square', .07); },
      pop: () => { T(520, 1100, .1, 'square', .1); N(.22, 900, 300, .35, .8); },
      get: () => [988, 1319].forEach((f, i) => T(f, f, .16, 'square', .09, i * .07)),
      gem: () => [1319, 1760].forEach((f, i) => T(f, f, .2, 'sine', .16, i * .06)),
      heal: () => [523, 659, 784, 1047].forEach((f, i) => T(f, f, .2, 'sine', .16, i * .06)),
      hurt: () => { T(420, 120, .25, 'square', .14); N(.12, 700, 300, .3); },
      bossHit: () => { T(230, 90, .14, 'square', .13); N(.1, 1500, 500, .25); },
      click: () => T(660, 880, .08, 'triangle', .2),
      no: () => { T(220, 200, .12, 'square', .1); T(180, 160, .16, 'square', .1, .12); },
      put: () => T(400, 640, .1, 'sine', .3),
      fire: () => { N(.7, 300, 1400, .55, .6); T(90, 180, .5, 'sawtooth', .1); },
      magic: () => [659, 880, 988, 1319, 1568, 1976].forEach((f, i) => T(f, f * 1.02, .3, 'sine', .13, i * .055)),
      clang: () => { [1240, 1870, 2790, 3950].forEach((f, i) => T(f, f * .99, .5 - i * .08, 'sine', .22 / (i + 1))); N(.07, 3500, 2000, .4); T(180, 80, .12, 'sine', .5); },
      fanfare: () => { [[523, 0], [523, .13], [523, .26], [784, .4], [659, .62], [784, .78], [1047, .94]].forEach(([f, t]) => { T(f, f, t > .9 ? .9 : .2, 'square', .1, t); T(f / 2, f / 2, t > .9 ? .9 : .2, 'triangle', .18, t); }); },
      roar: () => { T(105, 48, 2, 'sawtooth', .5); T(72, 38, 2.1, 'square', .26); T(140, 60, 1.7, 'sawtooth', .22, .08); N(1.9, 260, 110, .8, .8); },
      charge: () => { T(80, 640, 1.5, 'sawtooth', .13); T(160, 1280, 1.5, 'sine', .13); },
      beam: () => { T(190, 70, 1.4, 'sawtooth', .32); T(1000, 240, 1.4, 'square', .06); N(1.4, 1700, 420, .55, .5); },
      stomp: () => { T(110, 28, .5, 'sine', .9); N(.4, 350, 70, .7, .6); },
      tail: () => { N(.25, 600, 3000, .45, 1.2); T(200, 60, .2, 'square', .15, .1); },
      over: () => [392, 370, 349, 330].forEach((f, i) => T(f, f * .97, .4, 'triangle', .22, i * .24)),
    }[n] || (() => { }))();
  },
  // BGM：おとの ばんごう（0=ド）
  songs: {
    field: { bpm: 138, root: 60, lead: '4 . 7 . 9 7 4 . 2 . 4 . 7 . . . 5 . 9 . 12 9 5 . 4 5 4 2 0 . . . 4 . 7 . 9 7 12 . 11 . 7 . 4 . . . 5 4 2 5 4 2 0 4 2 . 7 . 0 . . .', bass: '0 7 0 7 -5 2 -5 2 5 0 5 0 0 7 0 7 0 7 0 7 4 11 4 11 5 0 5 0 -5 2 0 7', type: 'triangle', v: .13 },
    boss: { bpm: 168, root: 57, lead: '0 . 0 3 . 0 7 . 6 . 3 . 0 . . . 0 . 0 3 . 7 10 . 8 . 7 . 3 . . . 12 . 10 . 8 . 7 . 8 7 5 3 5 . . . 3 . 5 . 6 . 7 . 6 5 3 2 0 . . .', bass: '0 0 12 0 0 0 12 0 0 0 12 0 -2 -2 10 -2 -4 -4 8 -4 -2 -2 10 -2 -4 -4 8 -4 -5 -5 7 -5', type: 'sawtooth', v: .07 },
    shop: { bpm: 104, root: 65, lead: '0 . 4 . 7 . 4 . 9 . 7 . 4 . . . 5 . 9 . 12 . 9 . 7 . 4 . 2 . . .', bass: '0 7 0 7 5 0 5 0 5 0 5 0 -5 2 -5 2', type: 'sine', v: .14 },
    clear: { bpm: 126, root: 60, lead: '7 . 7 7 12 . . . 11 . 12 . 14 . . . 16 . 14 12 9 . 12 . 7 . . . 7 . . . 9 . 9 9 14 . 12 . 11 . 7 . 9 . 11 . 12 . . . 16 . . . 12 . . . . . . .', bass: '0 7 0 7 -5 2 -5 2 -3 4 -3 4 0 7 0 7 5 0 5 0 -5 2 -5 2 0 7 0 7 0 7 0 0', type: 'triangle', v: .15 }
  },
  music(n) { if (this.song === n) return; this.song = n; this.step = 0; if (this.ac) this.next = this.ac.currentTime + .08; },
  tick() {
    const s = this.songs[this.song]; if (!s || document.hidden) return; const now = this.ac.currentTime; if (this.next < now) this.next = now + .03;
    s.L = s.L || s.lead.split(' '); s.B = s.B || s.bass.split(' '); const q = 30 / s.bpm, hz = n => 440 * 2 ** ((s.root + n - 69) / 12);
    while (this.next < now + .2) {
      const at = this.next - now, l = s.L[this.step % s.L.length];
      if (l !== '.') { const f = hz(+l); this.tone(f, f, q * 1.7, s.type, s.v, at); }
      if (this.step % 2 === 0) { const f = hz(+s.B[(this.step / 2) % s.B.length] - 24); this.tone(f, f, q * 1.6, 'triangle', .2, at); }
      if (this.song !== 'shop') { if (this.step % 4 === 0) this.tone(120, 45, .12, 'sine', .28, at); if (this.step % 4 === 2) this.noise(.06, 5000, 3000, .06, 1, at); }
      this.next += q; this.step++;
    }
  }
};
