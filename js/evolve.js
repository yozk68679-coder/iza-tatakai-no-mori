// しんか ぶき（ちがう しゅるいの ぶきを がったい させると できる）
// ・EVOLVE に 1つ たすと、あたらしい しんか ぶきが ふえる
//   parts : もとの ぶき。さいしょの ものが「かまえかた」に なる（えらぶ じゅんばんは かんけいない）
//   name  : なまえ（ない ときは いままでの「ちょうがったい 〜」の なまえ）
//   cx, z : アイコンの まんなかの いちと おおきさ
//   fx    : こうげきの みため。c=いろ[あかるい, ふつう, こい]、slash/arrow/orb/beam/quake=EFX の かたちの なまえ
//   draw  : え。にぎる ところが (0,0)、+x が さき
'use strict';

// ---- えの ぶひん
const DIA = 'M0,-10 L10,0 L0,10 L-10,0Z';
const goldV = (c, y0, y1) => lg(c, 0, y0, 0, y1, '#fff6bc', '#ffc832', '#c47a12');
const SILVER = ['#ffffff', '#c3cfea', '#7784b4'];
// うえと したに おなじ かたち（うえがわ = マイナスの y で かく）
function both(c, fn) { for (const s of [-1, 1]) { c.save(); c.scale(1, -s); fn(s); c.restore(); } }
function at(c, x, y, rot, s, fn) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); fn(); c.restore(); }
function evGem(c, x, y, r, k, bezel = 1.55, long = 1) { // きんの わくに はいった ほうせき
  c.save(); c.translate(x, y); c.scale(r / 10 * long, r / 10); const q = 30 / r;
  if (bezel) { c.save(); c.scale(bezel, bezel); sh(c, DIA, goldV(c, -10, 10), OUT, q / bezel); c.restore(); }
  sh(c, DIA, lg(c, -7, -7, 7, 7, ...k), OUT, q * .7); sh(c, 'M0,-10 L3,-2 L0,10 L-10,0Z', 'rgba(255,255,255,.38)', null); sh(c, 'M0,-10 L3,-2 L-4,-2Z', 'rgba(255,255,255,.8)', null); c.restore();
}
function evGrip(c, x0, x1, w, k, gem) { // にぎり：ぬの・きんの わ・うしろの ほうせき
  rr(c, x0, -w, x1 - x0, w * 2, 2, lg(c, 0, -w, 0, w, ...k), OUT, 3.5);
  c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.5; c.beginPath(); for (let x = x0 + 3; x < x1 - 5; x += 7) { c.moveTo(x, -w + 1); c.lineTo(x + 5, w - 1); c.moveTo(x + 5, -w + 1); c.lineTo(x, w - 1); } c.stroke();
  rr(c, x1 - 4, -w - 3, 7, w * 2 + 6, 2, goldV(c, -w, w), OUT, 2.5); rr(c, x0 - 3, -w - 2, 6, w * 2 + 4, 2, goldV(c, -w, w), OUT, 2.5); evGem(c, x0 - 9, 0, 6, gem, 1.5, 1.15);
}
function arcE(c, x, y, rx, ry, rot, a0, a1, col, lw, out) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, a0, a1); if (out) { c.strokeStyle = OUT; c.lineWidth = lw + 4; c.stroke(); } c.strokeStyle = col; c.lineWidth = lw; c.stroke(); }
function shard(c, x, y, l, w, rot, k) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(l / 10, w / 10); sh(c, DIA, lg(c, -8, -6, 8, 6, ...k), OUT, 20 / l); sh(c, 'M0,-10 L10,0 L-10,0Z', 'rgba(255,255,255,.35)', null); c.restore(); }
function circle(c, x, y, r, col, t, a = .8) { // まほうじん
  c.save(); c.translate(x, y); c.rotate(t * .8); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.moveTo(r * .82, 0); c.arc(0, 0, r * .82, 0, TAU); c.stroke(); c.lineWidth = 1.4; c.beginPath(); for (let i = 0; i <= 5; i++) c.lineTo(Math.cos(i * TAU * .4) * r * .82, Math.sin(i * TAU * .4) * r * .82); c.stroke();
  for (let i = 0; i < 4; i++) star(c, Math.cos(i * TAU / 4) * r, Math.sin(i * TAU / 4) * r, r * .22, i * TAU / 4, col); c.restore();
}
function zap(c, pts, col, lw, t) { // いなずまの せん
  c.beginPath(); pts.forEach(([x, y], i) => c.lineTo(x + Math.sin(t * 31 + i * 2.3) * 3, y + Math.cos(t * 27 + i * 1.7) * 3)); c.strokeStyle = col; c.lineWidth = lw; c.stroke();
}
function lightBlade(c, x0, x1, w, col, core = '#fff') { // ひかりの やいば
  c.save(); c.translate(x0, 0); c.scale((x1 - x0) / 100, w / 10); glow(c, 50, 0, 58, col, .55); c.globalAlpha *= .95; sh(c, 'M0,-9 L76,-8 L100,0 L76,8 L0,9Z', col, null); sh(c, 'M0,-5 L74,-4 L94,0 L74,4 L0,5Z', core, null); c.restore();
}
function planet(c, x, y, r, k, t) { // じゅうりょくの たま
  glow(c, x, y, r * 1.8, k[1], .6); el(c, x, y, r, r, rg(c, x, y, r, '#ffffff', k[0], k[1], k[2]), OUT, 4); for (let i = 0; i < 3; i++) arcE(c, x, y, r * (.35 + i * .2), r * (.25 + i * .17), t * 2 + i, .3, 2.6, 'rgba(255,220,255,.6)', 2); el(c, x - r * .4, y - r * .5, r * .22, r * .13, 'rgba(255,255,255,.85)', null, 0, -.6);
}
function meteor(c, x, y, r, t) { // もえる いんせき
  glow(c, x, y, r * 2, '#ff6a1e', .75); c.save(); c.translate(x, y); c.scale(r / 20, r / 20); c.save(); c.rotate(Math.sin(t * 9) * .08);
  sh(c, 'M-24,4 C-30,-14 -18,-22 -14,-30 C-8,-24 -2,-26 4,-34 C8,-26 16,-26 24,-26 C22,-16 30,-8 26,4 C28,14 18,24 8,26 C-6,30 -20,20 -24,4Z', lg(c, 0, -32, 0, 28, '#fff08a', '#ff9a2e', '#f0481e'), null); c.restore();
  el(c, 0, 0, 20, 20, rg(c, -4, -4, 24, '#fff6a0', '#ffae2e', '#e8401a'), OUT, 3); sh(c, 'M-20,-3 L-16,-13 L-6,-20 L-1,-15 L-5,-8 L-11,-7 L-13,0Z M3,-20 L13,-16 L19,-7 L12,-4 L8,-9 L1,-11Z M-3,-5 L5,-6 L10,1 L4,7 L-6,5 L-8,0Z M-20,3 L-12,4 L-9,10 L-2,12 L-1,20 L-12,16Z M12,4 L20,0 L18,10 L9,18 L4,14 L6,9Z', '#6e3434', '#3e1a24', 1.8); c.restore();
}
function rays(c, x, y, r, n, col, rot = 0) { star(c, x, y, r + 2.5, rot, OUT, n, .56); star(c, x, y, r, rot, col, n, .56); }
const FEATHER = 'M0,0 C10,-9 30,-11 46,-3 C32,5 12,7 0,0Z';
function feathers(c, x, y, list, k) { for (const [rot, s] of list) at(c, x, y, rot, s, () => { sh(c, FEATHER, lg(c, 0, 0, 46, 0, ...k), OUT, 3 / s); ln(c, 'M4,-1 C16,-4 28,-4 38,-3', 'rgba(255,255,255,.7)', 1.4); }); }

const NAVY = ['#5870c0', '#2b3a86', '#161d4e'], VIO = ['#b07af0', '#6a35b8', '#341468'], REDG = ['#f0606a', '#b81e34', '#6a0f24'];
const G_CY = ['#e8ffff', '#4ad8ff', '#1a78e0'], G_BL = ['#d8f0ff', '#4a90ff', '#1c3fc0'], G_RD = ['#ffe9a0', '#ff7a2e', '#d02a1a'], G_VI = ['#ffe6ff', '#c874ff', '#6a28d0'], G_GR = ['#e8ffc0', '#5ae05a', '#168a3a'], G_PK = ['#fff0ff', '#ff8af0', '#c030c0'];

const EVOLVE = [
  // ======== 2しゅるいの がったい（ずかん 01〜10）
  {
    no: 1, parts: ['sword', 'laser'], name: 'ビームソード', cx: 50, z: .51, desc: 'ひかりの やいばで ズバッと きる！', fx: { c: ['#eaffff', '#3ae8ff', '#1a90ff'], slash: 'light', beam: 'blade' },
    draw(c, t) {
      lightBlade(c, 28, 138, 13 + Math.sin(t * 20) * .6, '#2ee6ff'); arcE(c, 82, 0, 13, 30, .35, t * 3, t * 3 + 4, 'rgba(120,245,255,.8)', 2); arcE(c, 66, 0, 10, 25, -.4, -t * 3, 3.6 - t * 3, 'rgba(120,245,255,.7)', 1.8);
      evGrip(c, -18, 12, 5.5, NAVY, G_BL);
      both(c, () => { sh(c, 'M20,-8 C16,-26 26,-42 46,-48 C38,-36 38,-24 46,-14 L32,-6Z', lg(c, 20, -46, 40, -6, ...SILVER), OUT, 3.5); sh(c, 'M14,-6 C0,-10 -8,-24 -4,-38 C4,-26 14,-22 26,-20 L22,-8Z', goldV(c, -38, -6), OUT, 3.5); ln(c, 'M27,-14 C27,-26 32,-34 38,-40', 'rgba(255,255,255,.9)', 2); });
      evGem(c, 22, 0, 13, ['#2a4aa8', '#2a4aa8', '#1a2a70'], 1.3); el(c, 22, 0, 7.5, 7.5, rg(c, 22, 0, 8, '#fff', '#7af4ff', '#18a8ff'), '#bff8ff', 2); glow(c, 22, 0, 20, '#4ae8ff', .6);
    }
  },
  {
    no: 2, parts: ['bow', 'wand'], name: 'マジックアーク', cx: 18, z: .58, desc: 'まほうじんから ほしの やを うつ！', fx: { c: ['#fbe8ff', '#b86aff', '#6a28d0'], arrow: 'magic', orb: 'star' },
    draw(c, t) {
      glow(c, 26, 0, 56, '#c88aff', .5); circle(c, 34, 0, 34, '#c07aff', t); arcE(c, 34, 0, 44, 13, .25, t * 2, t * 2 + 4.6, 'rgba(200,140,255,.8)', 2); ln(c, 'M-14,-66 V66', '#a05aff', 3); ln(c, 'M-14,-66 V66', '#f4dcff', 1.2);
      both(c, () => {
        sh(c, 'M10,-8 C14,-26 8,-44 -16,-68 C14,-66 40,-44 38,-20 L30,-6Z', goldV(c, -68, -6), OUT, 4); sh(c, 'M17,-12 C20,-28 14,-42 0,-57 C18,-52 33,-38 32,-20 L26,-11Z', lg(c, 0, -56, 30, -10, '#a86af0', '#6a30b8', '#38146e'), '#8a4a10', 1.5); sh(c, 'M12,-45 L20,-40 L22,-30 L14,-36Z', '#f0a0ff', '#8a4a10', 1.2);
        sh(c, 'M34,-34 L52,-44 L40,-22Z M20,-54 L34,-64 L30,-48Z', goldV(c, -60, -22), OUT, 2.5); c.beginPath(); c.arc(-15, -62, 6, 0, TAU * .8); c.strokeStyle = OUT; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#ffc832'; c.lineWidth = 3; c.stroke();
      });
      rays(c, 21, 0, 21, 8, goldV(c, -20, 20), .39); evGem(c, 21, 0, 11, G_BL, 0); star(c, 62, -26, 7, t * 2, '#e0b0ff'); star(c, 66, 22, 5, -t * 2, '#fff');
    }
  },
  {
    no: 3, parts: ['hammer', 'sword'], name: 'メガアックス', cx: 52, z: .46, desc: 'ほのおの おおおので たたききる！', fx: { c: ['#fff0a0', '#ff7a2e', '#d8241a'], slash: 'flame', quake: 'flame' },
    draw(c, t) {
      glow(c, 90, 0, 74, '#ff7a2e', .55); for (let i = 0; i < 3; i++) arcE(c, 90, 0, 66, 60, 0, t * 2.5 + i * 2.1, t * 2.5 + i * 2.1 + .8, i % 2 ? '#ffd23a' : '#ff8a2e', 4);
      evGrip(c, -20, 58, 5.5, REDG, G_RD); rr(c, 24, -8, 6, 16, 2, goldV(c, -8, 8), OUT, 2.5);
      both(c, () => {
        sh(c, 'M72,-8 C70,-22 60,-30 46,-32 C50,-54 76,-68 104,-62 C126,-56 140,-38 142,-18 C126,-28 110,-24 102,-8Z', lg(c, 60, -10, 118, -62, '#b8142c', '#e8583a', '#ffe48a', '#ffffff'), OUT, 4.5);
        sh(c, 'M76,-8 C76,-24 68,-32 58,-35 C64,-46 78,-52 96,-49 C112,-46 122,-38 126,-29 C112,-30 104,-22 99,-8Z', lg(c, 60, -10, 110, -50, '#8a0f26', '#d4203a', '#f0503a'), '#ffb83a', 2.5);
        sh(c, 'M82,-20 C78,-32 84,-36 82,-44 C92,-40 92,-34 98,-40 C104,-44 112,-40 116,-34 C106,-36 104,-28 96,-26 C90,-24 88,-22 82,-20Z', '#ffc832', null); sh(c, 'M66,-10 L56,-22 L74,-18Z M100,-12 L122,-20 L108,-6Z', goldV(c, -22, -6), OUT, 2.5);
      });
      sh(c, 'M62,0 L74,-18 L98,-20 L112,-8 L130,0 L112,8 L98,20 L74,18Z', goldV(c, -20, 20), OUT, 4); evGem(c, 88, 0, 14, G_RD, 0); glow(c, 88, 0, 24, '#ffb03a', .5);
    }
  },
  {
    no: 4, parts: ['hammer', 'laser'], name: 'プラズマハンマー', cx: 48, z: .46, desc: 'プラズマを ためて ドカンと たたく！', fx: { c: ['#f6e6ff', '#a86aff', '#4a5aff'], beam: 'plasma', quake: 'plasma' },
    draw(c, t) {
      glow(c, 90, 0, 80, '#9a5aff', .6); evGrip(c, -20, 60, 5.5, NAVY, G_VI); for (const x of [10, 36]) { rr(c, x, -7, 5, 14, 2, goldV(c, -7, 7), OUT, 2); rr(c, x + 9, -2, 10, 4, 2, '#4ae0ff'); }
      rr(c, 66, -34, 50, 68, 5, lg(c, 66, 0, 116, 0, '#c88aff', '#7a35e8', '#2a1a90'), OUT, 4); zap(c, [[72, -30], [90, -14], [80, 0], [98, 12], [86, 30]], '#ff9aff', 5, t); zap(c, [[72, -30], [90, -14], [80, 0], [98, 12], [86, 30]], '#fff', 2, t); zap(c, [[108, -28], [98, -10], [108, 4], [102, 26]], '#8af0ff', 2.5, t); rr(c, 70, -30, 7, 60, 3, 'rgba(255,255,255,.35)');
      both(c, () => { rr(c, 60, -50, 62, 22, 5, lg(c, 60, 0, 122, 0, ...NAVY), OUT, 4); rr(c, 57, -60, 68, 14, 5, lg(c, 57, 0, 125, 0, '#fff0b0', '#e8a83a', '#a8651e'), OUT, 4); rr(c, 61, -33, 60, 7, 3, lg(c, 60, 0, 122, 0, '#fff0b0', '#e8a83a', '#a8651e'), OUT, 2.5); rr(c, 70, -42, 16, 5, 2, '#5af0ff'); rr(c, 97, -42, 16, 5, 2, '#5af0ff'); sh(c, 'M84,-48 H98 L95,-32 H87Z', goldV(c, -48, -32), OUT, 2); });
      el(c, 91, 60, 31, 9, NAVY[1], OUT, 4); el(c, 91, 60, 25, 6.5, null, '#a86aff', 3); el(c, 91, 60, 13, 3.6, '#7af6ff', '#fff', 1.5);
      sh(c, 'M52,-11 L66,-15 V15 L52,11Z', goldV(c, -15, 15), OUT, 3.5); zap(c, [[128, -44], [140, -30], [130, -20], [144, -6]], '#c88aff', 2.5, t); zap(c, [[54, 38], [42, 50], [50, 58], [38, 68]], '#c88aff', 2.5, t);
    }
  },
  {
    no: 5, parts: ['laser', 'wand'], name: 'スターキャノン', cx: 40, z: .52, desc: 'ほしの ちからを ドーンと はっしゃ！', fx: { c: ['#fff0ff', '#f07aff', '#b02ad0'], orb: 'star', beam: 'star' },
    draw(c, t) {
      glow(c, 104, -4, 62, '#d88aff', .6); arcE(c, 108, -4, 18, 46, .25, t * 2, t * 2 + 4.4, 'rgba(220,170,255,.85)', 2.5);
      feathers(c, 0, -14, [[-2.75, .8], [-2.4, .8], [-2.05, .66]], ['#fff', '#d8b0ff', '#a878f0']);
      sh(c, 'M-38,26 L-30,-4 L4,-20 L40,-18 L36,14 L10,16 L2,34 L-8,22 L-20,20Z', goldV(c, -20, 34), OUT, 4); sh(c, 'M-27,14 L-22,0 L6,-13 L32,-12 L30,8 L4,10 L-2,20Z', lg(c, 0, -14, 0, 20, '#e040a8', '#a01a80', '#5a0f58'), '#8a4a10', 1.5);
      sh(c, 'M30,-20 L88,-26 V20 L30,15Z', lg(c, 0, -26, 0, 20, '#ff9ae0', '#d02a9a', '#6a1070'), OUT, 4); sh(c, 'M34,-15 L86,-20 V-13 L34,-9Z', 'rgba(255,255,255,.5)', null); sh(c, 'M52,-26 H60 V21 H52Z', goldV(c, -26, 21), OUT, 2.5); sh(c, 'M12,-18 C14,-38 34,-42 46,-34 C34,-34 30,-26 36,-18Z', goldV(c, -40, -18), OUT, 3);
      sh(c, 'M76,-32 H98 V26 H76Z', goldV(c, -32, 26), OUT, 4); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .5; at(c, 100 + Math.cos(a) * 15, -3 + Math.sin(a) * 32, a, 1, () => sh(c, 'M0,-7 L15,0 L0,7Z', '#ffd24a', OUT, 3)); }
      el(c, 100, -3, 18, 33, goldV(c, -34, 30), OUT, 4); el(c, 101, -3, 13, 26, rg(c, 101, -3, 26, '#e8a0ff', '#8a2ad0', '#3a0f70'), OUT, 2); c.save(); c.translate(101, -3); c.scale(.55, 1); star(c, 0, 0, 25, -Math.PI / 2, '#d890ff', 5, .45); star(c, 0, 0, 19, -Math.PI / 2, '#fff', 5, .42); c.restore();
      el(c, 14, -2, 16, 16, goldV(c, -16, 14), OUT, 3.5); el(c, 14, -2, 11.5, 11.5, '#8a1a90', '#8a4a10', 1.5); star(c, 14, -2, 13, t, '#ffc832', 8, .5); evGem(c, 14, -2, 6, G_VI, 0); star(c, 130, -30, 9, t * 2, '#fff2a0'); star(c, 126, 32, 7, -t * 2, '#fff');
    }
  },
  {
    no: 6, parts: ['sword', 'bow'], name: 'ウィングブレード', cx: 50, z: .52, desc: 'つばさの けんから かぜの やが とぶ！', fx: { c: ['#ffffff', '#5adcff', '#1f8ae8'], slash: 'wing', arrow: 'wing' },
    draw(c, t) {
      glow(c, 84, 4, 66, '#6ae0ff', .55); for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; c.save(); c.globalAlpha *= Math.sin(u * Math.PI); c.translate(20 + u * 90, [-34, 44, -46][i]); ln(c, 'M-24,0 H10 M4,-5 L12,0 L4,5', '#5ae4ff', 2.6); c.restore(); }
      evGrip(c, -18, 12, 5.5, NAVY, G_CY); feathers(c, 16, 6, [[2.2, .6], [1.75, .7], [1.3, .7]], ['#fff', '#fff', '#c8e4f8']); feathers(c, 16, -6, [[-2.3, .6], [-1.9, .66]], ['#fff', '#fff', '#c8e4f8']);
      sh(c, 'M28,-9 C56,-6 88,-32 142,-26 C139,-13 134,-6 126,0 L135,5 C126,14 117,16 108,16 L114,23 C104,29 95,29 87,27 L91,34 C79,38 70,34 62,29 L64,36 C48,34 36,24 26,11Z', lg(c, 60, -26, 78, 38, '#1fa0ec', '#6ae0ff', '#eaffff', '#ffe87a'), OUT, 4.5);
      ln(c, 'M40,2 C74,2 104,-12 126,0 M38,6 C66,10 88,6 108,16 M36,10 C56,18 70,18 87,27 M34,12 C46,20 52,24 62,29', 'rgba(20,110,200,.55)', 2); sh(c, 'M26,-10 C56,-8 86,-36 144,-29 C104,-24 74,-4 30,3Z', goldV(c, -30, 4), OUT, 3); sh(c, 'M88,-22 L84,-38 L104,-29Z', goldV(c, -38, -22), OUT, 2.5); ln(c, 'M36,-4 C62,-6 86,-22 112,-25', 'rgba(255,255,255,.85)', 2);
      both(c, () => sh(c, 'M14,-6 C2,-14 0,-28 8,-40 C10,-28 20,-22 32,-20 L26,-6Z', goldV(c, -40, -4), OUT, 3.5)); evGem(c, 21, 0, 10, G_BL, 1.5);
    }
  },
  {
    no: 7, parts: ['sword', 'wand'], name: 'ルーンソード', cx: 50, z: .52, desc: 'うかぶ やいばと まほうの かけら！', fx: { c: ['#f4e4ff', '#9a5af0', '#4a1fb0'], slash: 'rune', orb: 'shard' },
    draw(c, t) {
      const f = Math.sin(t * 3) * 2.5, P = ['#d8b0ff', '#8a4ae0', '#4a1a98'], S = ['#e0ffff', '#4ad8f0', '#1a88b8']; glow(c, 80, 0, 64, '#a05aff', .55); arcE(c, 56, 0, 18, 42, .15, t * 1.5, t * 1.5 + 2.3, '#5ae8ff', 2.5); arcE(c, 56, 0, 18, 42, .15, t * 1.5 + 3.1, t * 1.5 + 5.2, '#5ae8ff', 2.5);
      shard(c, 48, -30 - f, 19, 6, -.12, P); shard(c, 78, -31 + f, 12, 5, .1, S); shard(c, 104, -29 - f, 14, 5, -.1, P); shard(c, 46, 31 + f, 13, 5, .1, S); shard(c, 74, 32 - f, 20, 6.5, .1, P); shard(c, 104, 29 + f, 11, 4.5, -.1, S); shard(c, 22, 34 - f, 11, 4.5, .1, S);
      evGrip(c, -18, 14, 5.5, VIO, G_CY); glow(c, 48, 0, 20, '#ffffff', .8); c.save(); c.translate(f, 0);
      sh(c, 'M52,0 L62,-18 L114,-17 L142,0 L114,17 L62,18Z', lg(c, 60, -18, 120, 18, '#e8c0ff', '#a060f0', '#6a2ad0'), OUT, 4.5); sh(c, 'M62,0 L68,-11 L111,-10 L128,0 L111,10 L68,11Z', lg(c, 60, 0, 130, 0, '#5a28b0', '#36128a'), null); el(c, 76, 0, 7, 7, null, '#f4d8ff', 2); ln(c, 'M76,-10 V10 M66,0 H86 M92,-5 L98,5 V-5 L92,5 M104,-5 V5 M104,0 L110,-5 M116,-4 L120,0 L116,4', '#f4d8ff', 2); c.restore();
      both(c, () => { sh(c, 'M12,-7 C6,-20 12,-30 22,-34 C20,-24 26,-20 40,-22 L48,-12 L36,-13 C28,-14 24,-10 22,-6Z', goldV(c, -34, -6), OUT, 3.5); }); evGem(c, 29, 0, 12, G_VI, 0); glow(c, 29, 0, 22, '#e08aff', .55);
    }
  },
  {
    no: 8, parts: ['bow', 'hammer'], name: 'メテオランチャー', cx: 42, z: .52, desc: 'もえる いんせきを ぶっとばす！', fx: { c: ['#fff0a0', '#ff8a2e', '#d8301a'], arrow: 'meteor', quake: 'flame' },
    draw(c, t) {
      const f = Math.sin(t * 8) * 1.5; glow(c, 88, 0, 66, '#ff7a2e', .6); both(c, () => { ln(c, 'M80,-52 L96,-16', OUT, 9); ln(c, 'M80,-52 L96,-16', '#ff8a2e', 6); ln(c, 'M80,-52 L96,-16', '#fff0a0', 2.5); });
      meteor(c, 92 + f, 0, 25, t); evGrip(c, -20, 14, 6, REDG, G_RD);
      both(c, () => {
        sh(c, 'M46,-52 L20,-70 L32,-38Z M34,-32 L6,-42 L26,-16Z', goldV(c, -70, -16), OUT, 3.5); sh(c, 'M16,-8 L26,-24 C24,-44 42,-62 72,-62 L76,-50 C60,-50 50,-40 50,-26 L42,-8Z', lg(c, 20, -60, 50, -8, '#e04a50', '#a81e30', '#3a2430'), OUT, 4.5); sh(c, 'M33,-28 C34,-42 46,-52 64,-54 C52,-48 44,-40 43,-28Z', '#f0787a', null);
        sh(c, 'M66,-66 L88,-58 L86,-44 L70,-46Z', goldV(c, -66, -44), OUT, 3.5); sh(c, 'M22,-20 L50,-28 L52,-18 L28,-9Z', goldV(c, -28, -9), OUT, 3);
      });
      sh(c, 'M14,-9 L36,-15 L54,0 L36,15 L14,9Z', '#3a2a38', OUT, 4); evGem(c, 34, 0, 10, ['#ffc0b0', '#f03a3a', '#a01028'], 1.45);
    }
  },
  {
    no: 9, parts: ['bow', 'laser'], name: 'フォトンアロー', cx: 28, z: .53, desc: 'ひかりの やが いっしゅんで とどく！', fx: { c: ['#fffff0', '#ffe83a', '#18b890'], arrow: 'photon', beam: 'photon' },
    draw(c, t) {
      glow(c, 40, 0, 66, '#fff06a', .45); for (const [w, k] of [[5, 'rgba(255,235,60,.55)'], [2, '#fffbd0']]) ln(c, 'M-10,-68 L-28,0 L-10,68', k, w);
      both(c, () => {
        sh(c, 'M32,-28 L70,-46 L48,-14 L34,-10Z', goldV(c, -46, -10), OUT, 3.5); sh(c, 'M30,-46 L58,-66 L46,-34Z', goldV(c, -66, -34), OUT, 3.5); sh(c, 'M14,-10 L22,-28 L14,-46 L-14,-72 L18,-68 L46,-44 L42,-24 L32,-8Z', lg(c, 0, -70, 40, -10, '#5af0c8', '#14a888', '#0a5a58'), OUT, 4);
        sh(c, 'M16,-64 L30,-55 L27,-36 L33,-24 L26,-10 L20,-11 L27,-27 L20,-44Z', lg(c, 16, -64, 30, -10, '#fff', '#c8d4e8'), '#3a4a6a', 1.5); sh(c, 'M-16,-74 L8,-70 L0,-56Z', goldV(c, -74, -56), OUT, 2.5);
      });
      el(c, 26, 0, 16, 16, goldV(c, -16, 16), OUT, 3.5); el(c, 26, 0, 11, 11, '#0f8a78', OUT, 1.5); lightBlade(c, -34, 92, 4.5, '#ffe83a', '#fffff0'); el(c, 26, 0, 7, 7, '#fff'); glow(c, 26, 0, 22, '#fff27a', .9);
      sh(c, 'M82,-11 L118,0 L82,11 L89,0Z', '#fff27a', '#f0b81e', 2); sh(c, 'M88,-5 L110,0 L88,5Z', '#fff', null); arcE(c, 82, 0, 6, 19, 0, 0, TAU, '#ffe83a', 3); sh(c, 'M-40,-7 L-24,-6 L-16,0 L-24,6 L-40,7 L-32,0Z', '#8affc8', '#18b890', 1.5);
    }
  },
  {
    no: 10, parts: ['hammer', 'wand'], name: 'グラビティメイス', cx: 50, z: .46, desc: 'じゅうりょくで ズシンと おしつぶす！', fx: { c: ['#f8dcff', '#a040e8', '#48c84a'], orb: 'gravity', quake: 'gravity' },
    draw(c, t) {
      glow(c, 96, 0, 78, '#a04aff', .5); for (let i = 0; i < 3; i++) arcE(c, 96, 0, 50, 46, 0, t * 2 + i * 2.1, t * 2 + i * 2.1 + .9, 'rgba(100,235,80,.8)', 3);
      for (let i = 0; i < 5; i++) { const a = -t * .9 + i * TAU / 5; at(c, 96 + Math.cos(a) * 52, Math.sin(a) * 50, a, .8 + i % 2 * .4, () => sh(c, 'M-6,-3 L0,-7 L6,-3 L5,5 L-3,6Z', '#7a7488', OUT, 2.5)); }
      evGrip(c, -20, 48, 5, VIO, G_GR); rr(c, 14, -7, 6, 14, 2, goldV(c, -7, 7), OUT, 2.5); arcE(c, 96, 0, 40, 13, .5, Math.PI, TAU, '#c8862a', 5, 1); arcE(c, 96, 0, 40, 13, -.95, Math.PI, TAU, '#c8862a', 5, 1);
      planet(c, 96, 0, 29, ['#e87aff', '#7a28d0', '#260a58'], t); arcE(c, 96, 0, 40, 13, .5, 0, Math.PI, '#ffc832', 5, 1); arcE(c, 96, 0, 40, 13, -.95, 0, Math.PI, '#ffd860', 5, 1);
      sh(c, 'M40,-8 L58,-16 L74,-22 L66,-8 L72,0 L66,8 L74,22 L58,16 L40,8Z', goldV(c, -20, 20), OUT, 3.5); evGem(c, 53, 0, 7, G_GR, 0, 1.3); for (const [x, y] of [[132, 18], [74, 34], [118, -34]]) { rays(c, x, y, 9, 4, '#ffd24a', 0); evGem(c, x, y, 3.6, G_GR, 0); }
    }
  },

  // ======== 3しゅるいの がったい（ちょうがったい）
  { // ひかりの ゆみが つばに なった おおきな ビームの けん
    parts: ['sword', 'laser', 'bow'], cx: 50, z: .45, fx: { c: ['#f0fff8', '#3af0c8', '#1a90ff'], slash: 'light', beam: 'photon', arrow: 'photon' },
    draw(c, t) {
      lightBlade(c, 30, 148, 17, '#2af0d0'); both(c, () => { c.save(); c.translate(38, -20); c.rotate(-.14); lightBlade(c, 0, 66, 6, '#ffe83a', '#fffff0'); c.restore(); }); for (const x of [70, 98]) arcE(c, x, 0, 6, 24, 0, 0, TAU, 'rgba(255,240,110,.9)', 2.5);
      ln(c, 'M2,-60 L-10,0 L2,60', '#ffe83a', 4); ln(c, 'M2,-60 L-10,0 L2,60', '#fff', 1.6); evGrip(c, -18, 12, 5.5, ['#3ad0b8', '#148078', '#0a4048'], G_CY);
      both(c, () => { sh(c, 'M12,-8 C20,-24 18,-42 -2,-64 C26,-62 48,-46 54,-20 L42,-28 L36,-8Z', lg(c, 0, -62, 40, -8, '#fff', '#c8d8f4', '#5a78b8'), OUT, 4); sh(c, 'M22,-12 C30,-26 28,-42 16,-54 C32,-48 42,-38 45,-28 L36,-32 L31,-11Z', lg(c, 20, -50, 34, -10, '#5af0c8', '#0f8a88'), null); sh(c, 'M-6,-68 L16,-62 L6,-50Z', goldV(c, -68, -50), OUT, 3); });
      rays(c, 24, 0, 21, 6, goldV(c, -20, 20)); el(c, 24, 0, 10, 10, rg(c, 24, 0, 10, '#fff', '#7affe8', '#18a8c8'), OUT, 2.5); glow(c, 24, 0, 24, '#6affe0', .6);
    }
  },
  { // ひかりの はを もつ おの。まんなかに プラズマ
    parts: ['hammer', 'laser', 'sword'], cx: 52, z: .45, fx: { c: ['#fff4e0', '#ff5a9a', '#7a3aff'], slash: 'flame', beam: 'plasma', quake: 'plasma' },
    draw(c, t) {
      glow(c, 92, 0, 84, '#ff5ac0', .5); evGrip(c, -20, 60, 5.5, NAVY, G_RD); for (const x of [14, 34]) rr(c, x, -2, 12, 4, 2, '#ff8ac8');
      both(c, () => {
        sh(c, 'M64,-22 C48,-30 40,-44 44,-58 C62,-76 116,-78 136,-46 C142,-34 144,-24 142,-14 C132,-26 124,-24 116,-20Z', lg(c, 80, -20, 96, -74, '#ff3a8a', '#ff9a5a', '#fff6c0'), 'rgba(255,110,190,.8)', 5); sh(c, 'M58,-46 C76,-64 108,-66 126,-44', null, '#fff', 4);
        sh(c, 'M62,-10 L56,-34 L74,-28 L92,-46 L108,-28 L128,-32 L118,-10Z', lg(c, 60, -44, 118, -8, ...NAVY), OUT, 4); sh(c, 'M66,-12 L63,-26 L76,-21 L92,-36 L106,-21 L120,-24 L113,-12Z', goldV(c, -36, -10), null); rr(c, 80, -22, 24, 5, 2, '#ff9ad8', OUT, 1.5);
      });
      el(c, 92, 0, 23, 23, goldV(c, -22, 22), OUT, 4); el(c, 92, 0, 17, 17, rg(c, 92, 0, 17, '#fff', '#e06aff', '#4a1ab0'), OUT, 2.5); zap(c, [[80, -8], [92, 2], [88, 8], [104, 10]], '#fff', 2.2, t); zap(c, [[104, -10], [94, -4], [100, 2]], '#8af0ff', 2.2, t); sh(c, 'M114,-9 L138,0 L114,9Z', '#ffd24a', OUT, 3.5);
    }
  },
  { // ほしの ほうせきから 3ぼんの ひかりの はが のびる けん
    parts: ['sword', 'laser', 'wand'], cx: 50, z: .45, fx: { c: ['#fff4ff', '#ff7af0', '#7a4aff'], slash: 'rune', beam: 'star', orb: 'star' },
    draw(c, t) {
      circle(c, 40, 0, 44, '#e88aff', t, .6); lightBlade(c, 40, 148, 12, '#ff6af0'); both(c, () => { c.save(); c.translate(36, -14); c.rotate(-.42); lightBlade(c, 0, 84, 8, '#8a7aff'); c.restore(); });
      evGrip(c, -18, 14, 5.5, VIO, G_PK); both(c, () => { sh(c, 'M16,-6 C2,-16 -2,-34 8,-50 C12,-36 22,-30 40,-32 L62,-42 L52,-20 L32,-6Z', goldV(c, -50, -6), OUT, 4); sh(c, 'M20,-12 C12,-20 10,-28 12,-36 C18,-28 28,-24 40,-25 L48,-29 L43,-19 L30,-11Z', lg(c, 0, -36, 0, -10, '#ff9af0', '#8a2ad0'), null); });
      star(c, 32, 0, 25, -.31 + Math.PI / 5, OUT, 5, .5); star(c, 32, 0, 21.5, -.31 + Math.PI / 5, goldV(c, -20, 20), 5, .52); star(c, 32, 0, 14, -.31 + Math.PI / 5, '#fff', 5, .5); glow(c, 32, 0, 28, '#ff9aff', .6); for (let i = 0; i < 4; i++) { const a = t * 1.8 + i * TAU / 4; star(c, 84 + Math.cos(a) * 34, Math.sin(a) * 42, 8, a, i % 2 ? '#fff' : '#ffe88a'); }
    }
  },
  { // つばさの はを もつ おおきな せんぷ
    parts: ['hammer', 'sword', 'bow'], cx: 52, z: .45, fx: { c: ['#ffffe0', '#ffb02e', '#e8401a'], slash: 'wing', arrow: 'meteor', quake: 'flame' },
    draw(c, t) {
      glow(c, 90, 0, 84, '#ffb84a', .55); evGrip(c, -20, 60, 5.5, REDG, G_BL); rr(c, 26, -8, 6, 16, 2, goldV(c, -8, 8), OUT, 2.5);
      both(c, () => {
        for (const [r, s, k] of [[-2.45, 1.05, 0], [-2.12, 1.3, 1], [-1.78, 1.5, 0], [-1.42, 1.55, 1], [-1.06, 1.45, 0], [-.72, 1.25, 1]]) at(c, 88, -8, r, s, () => { sh(c, FEATHER, lg(c, 4, 0, 46, 0, k ? '#ff5a2e' : '#e02a3a', '#ffb03a', '#fffbd0'), OUT, 3); ln(c, 'M12,-2 L38,-3', 'rgba(255,255,255,.75)', 1.4); });
        sh(c, 'M62,-8 C62,-30 78,-42 98,-40 C116,-38 126,-26 128,-10 C116,-20 108,-18 104,-8Z', goldV(c, -42, -6), OUT, 4); sh(c, 'M72,-10 C74,-24 84,-32 98,-31 C106,-30 112,-26 116,-20 C106,-20 100,-16 97,-10Z', lg(c, 0, -32, 0, -8, '#ff6a4a', '#a8142c'), null);
      });
      sh(c, 'M58,0 L72,-14 H104 L142,0 L104,14 H72Z', goldV(c, -14, 14), OUT, 4); evGem(c, 88, 0, 11, G_BL, 0, 1.2); glow(c, 88, 0, 24, '#8ad0ff', .5);
    }
  },
  { // しろい つばさと ひかりの わを もつ せいなる けん
    parts: ['sword', 'bow', 'wand'], cx: 50, z: .45, fx: { c: ['#ffffff', '#ffe27a', '#8a6af0'], slash: 'wing', arrow: 'magic', orb: 'shard' },
    draw(c, t) {
      glow(c, 74, 0, 82, '#fff0a0', .55); arcE(c, 44, 0, 15, 52, 0, 0, TAU, 'rgba(255,225,110,.9)', 3.5); arcE(c, 44, 0, 11, 44, 0, t * 2, t * 2 + 4, 'rgba(200,150,255,.9)', 2);
      both(c, () => feathers(c, 18, -8, [[-2.55, .95], [-2.2, 1.15], [-1.85, 1.3], [-1.5, 1.3], [-1.15, 1.1], [-.8, .85]], ['#ffffff', '#f4f0ff', '#b8a0f4'])); evGrip(c, -18, 12, 5.5, VIO, G_BL);
      sh(c, 'M30,-11 L58,-9 L70,-17 L118,-11 L150,0 L118,11 L70,17 L58,9 L30,11Z', goldV(c, -17, 17), OUT, 4.5); sh(c, 'M36,-6 L60,-4 L72,-11 L116,-7 L138,0 L116,7 L72,11 L60,4 L36,6Z', lg(c, 36, 0, 138, 0, '#8a5af0', '#c8a0ff', '#ffffff'), null); ln(c, 'M44,0 H126', '#fff', 2); evGem(c, 78, 0, 6, G_BL, 1.4); ln(c, 'M92,-4 L98,4 V-4 L92,4 M106,-4 V4 M106,0 L111,-3', '#6a30c8', 1.8);
      rays(c, 20, 0, 19, 8, goldV(c, -18, 18), .39); evGem(c, 20, 0, 10, G_VI, 0);
    }
  },
  { // じゅうりょくの たまを だいた ふとい たいけん
    parts: ['hammer', 'sword', 'wand'], cx: 54, z: .45, fx: { c: ['#ffe8ff', '#d03ae0', '#ff8a2e'], slash: 'rune', orb: 'gravity', quake: 'gravity' },
    draw(c, t) {
      glow(c, 88, 0, 84, '#c04af0', .5); evGrip(c, -20, 26, 6, VIO, G_RD); both(c, () => sh(c, 'M22,-8 C12,-20 14,-36 26,-46 C28,-32 38,-26 52,-28 L46,-8Z', goldV(c, -46, -6), OUT, 4));
      sh(c, 'M34,-14 L52,-30 C62,-46 94,-50 114,-38 L130,-24 L152,0 L130,24 L114,38 C94,50 62,46 52,30 L34,14Z', lg(c, 40, -46, 120, 46, '#fff', '#ffc832', '#c47a12'), OUT, 5); sh(c, 'M42,-10 L57,-24 C68,-38 94,-41 110,-31 L124,-19 L142,0 L124,19 L110,31 C94,41 68,38 57,24 L42,10Z', lg(c, 50, -36, 120, 36, '#a060f0', '#5a1fa8', '#2a0c60'), '#8a4a10', 1.5);
      both(c, () => { sh(c, 'M62,-30 L74,-44 L84,-34Z M112,-26 L128,-34 L126,-18Z', '#ff8a3a', OUT, 2.5); }); planet(c, 86, 0, 24, ['#ff9ae8', '#b028d0', '#30085a'], t); arcE(c, 86, 0, 34, 10, .6, 0, TAU, '#ffd24a', 4, 1); arcE(c, 86, 0, 34, 10, -.6, 0, Math.PI, '#ffd24a', 4, 1); evGem(c, 128, 0, 6, G_RD, 1.35); evGem(c, 32, 0, 9, G_RD, 1.45);
    }
  },
  { // プラズマの たまを うちだす きかいの つの
    parts: ['laser', 'bow', 'hammer'], cx: 46, z: .45, fx: { c: ['#f0faff', '#5a9aff', '#ff7a2e'], arrow: 'meteor', beam: 'plasma', quake: 'plasma' },
    draw(c, t) {
      glow(c, 96, 0, 76, '#6a9aff', .6); both(c, () => {
        sh(c, 'M60,-48 L30,-74 L42,-34Z M36,-26 L4,-42 L28,-8Z', goldV(c, -74, -8), OUT, 3.5); sh(c, 'M22,-10 L34,-38 L62,-58 L118,-50 L142,-30 L116,-34 L74,-34 L56,-10Z', lg(c, 30, -56, 90, -20, ...NAVY), OUT, 4.5); sh(c, 'M40,-37 L64,-52 L114,-45 L122,-39 L72,-40 L52,-22Z', lg(c, 0, -52, 0, -22, '#ffb05a', '#e84a2a'), null);
        sh(c, 'M112,-56 L148,-24 L116,-28Z', goldV(c, -56, -24), OUT, 3.5); rr(c, 78, -46, 9, 9, 2, '#6af0ff', OUT, 1.5); rr(c, 94, -44, 9, 9, 2, '#6af0ff', OUT, 1.5);
        zap(c, [[136, -28], [122, -20], [126, -14], [108, -8]], '#bfe6ff', 3, t); zap(c, [[76, -34], [84, -26], [80, -20], [90, -14]], '#bfe6ff', 3, t);
      });
      el(c, 100, 0, 23, 23, rg(c, 96, -4, 26, '#fff', '#8ad8ff', '#3a5aff'), '#d8f4ff', 3); arcE(c, 100, 0, 30, 9, t * 3, 0, TAU, '#ff9a4a', 3); arcE(c, 100, 0, 30, 9, -t * 2.4, 0, TAU, '#8af0ff', 2.5);
      evGrip(c, -20, 14, 6, NAVY, G_RD); sh(c, 'M12,-12 L40,-19 L70,-9 V9 L40,19 L12,12Z', goldV(c, -18, 18), OUT, 4); sh(c, 'M54,-8 L72,-5 V5 L54,8Z', '#6af0ff', OUT, 2.5); evGem(c, 34, 0, 11, G_BL, 0);
    }
  },
  { // ほしを はなつ つばさの ゆみ
    parts: ['bow', 'laser', 'wand'], cx: 28, z: .46, fx: { c: ['#fffbe8', '#ff9af0', '#ffc83a'], arrow: 'photon', beam: 'star', orb: 'star' },
    draw(c, t) {
      glow(c, 44, 0, 78, '#ffa8f0', .5); circle(c, 58, 0, 34, '#ffb0f4', -t, .9); ln(c, 'M-16,-66 L-28,0 L-16,66', '#ff9af0', 4); ln(c, 'M-16,-66 L-28,0 L-16,66', '#fff', 1.6);
      both(c, () => {
        feathers(c, 24, -22, [[-.35, .75], [-.72, .95], [-1.08, 1.05], [-1.45, 1]], ['#fff', '#ffe0fb', '#f08ae8']); sh(c, 'M12,-8 C22,-26 14,-46 -20,-70 C16,-70 44,-46 42,-20 L34,-6Z', goldV(c, -70, -6), OUT, 4); sh(c, 'M19,-11 C27,-28 20,-44 4,-58 C24,-50 37,-36 35,-20 L30,-10Z', lg(c, 4, -58, 34, -10, '#ff9ae8', '#c02aa8', '#6a1080'), null); star(c, -17, -66, 12, t, OUT, 5, .5); star(c, -17, -66, 9, t, '#fff2a0', 5, .5);
      });
      lightBlade(c, -30, 84, 5, '#ff9af0'); star(c, 94, 0, 23, t * 1.5, OUT, 5, .5); star(c, 94, 0, 20, t * 1.5, '#ffe45a', 5, .52); star(c, 94, 0, 12, t * 1.5, '#fff', 5, .5); rays(c, 24, 0, 20, 8, goldV(c, -20, 20), .39); evGem(c, 24, 0, 10, G_PK, 0);
    }
  },
  { // ブラックホールを つがえた つきの ゆみ
    parts: ['bow', 'hammer', 'wand'], cx: 38, z: .46, fx: { c: ['#e8ffd8', '#9a4af0', '#ff7a2e'], arrow: 'meteor', orb: 'gravity', quake: 'gravity' },
    draw(c, t) {
      glow(c, 74, 0, 74, '#8a3af0', .6); both(c, () => { ln(c, 'M66,-62 L74,-20', '#6aff7a', 5); ln(c, 'M66,-62 L74,-20', '#fff', 2); });
      both(c, () => {
        sh(c, 'M34,-44 L2,-60 L18,-24Z M58,-60 L30,-86 L42,-48Z', goldV(c, -86, -24), OUT, 3.5); sh(c, 'M12,-8 C12,-40 34,-68 76,-72 C56,-60 46,-44 46,-26 L40,-8Z', goldV(c, -72, -6), OUT, 4.5); sh(c, 'M20,-10 C20,-36 34,-54 58,-62 C44,-50 38,-38 38,-24 L33,-10Z', lg(c, 20, -60, 40, -10, '#8a50d8', '#401878', '#1e0a40'), null); evGem(c, 34, -42, 5, G_GR, 1.4);
      });
      arcE(c, 78, 0, 42, 13, .45, Math.PI, TAU, '#c8862a', 5, 1); planet(c, 78, 0, 25, ['#c04aff', '#4a10a0', '#0c0426'], t); el(c, 78, 0, 9, 9, '#12041e'); arcE(c, 78, 0, 42, 13, .45, 0, Math.PI, '#ffd24a', 5, 1); arcE(c, 78, 0, 33, 33, 0, t * 4, t * 4 + 1.6, '#ff9a3a', 3.5); arcE(c, 78, 0, 33, 33, 0, t * 4 + 3.1, t * 4 + 4.7, '#6aff7a', 3.5);
      for (let i = 0; i < 4; i++) { const a = t + i * TAU / 4; at(c, 80 + Math.cos(a) * 48, Math.sin(a) * 42, a, 1, () => sh(c, 'M-6,-3 L0,-7 L6,-3 L5,5 L-3,6Z', '#7a7488', OUT, 2.5)); } evGrip(c, -20, 12, 6, VIO, G_GR); evGem(c, 26, 0, 11, G_GR, 1.5);
    }
  },
  { // ほしの コアを もつ うちゅうの ハンマー
    parts: ['hammer', 'laser', 'wand'], cx: 50, z: .4, fx: { c: ['#fff6e0', '#ff6ad8', '#5a5aff'], beam: 'star', orb: 'gravity', quake: 'plasma' },
    draw(c, t) {
      glow(c, 92, 0, 88, '#f07aff', .55); arcE(c, 92, 0, 62, 18, .5, Math.PI, TAU, 'rgba(255,190,255,.9)', 4); evGrip(c, -20, 60, 5.5, VIO, G_PK); rr(c, 18, -8, 6, 16, 2, goldV(c, -8, 8), OUT, 2.5); evGem(c, 36, 0, 4, G_PK, 1.4);
      both(c, () => {
        sh(c, 'M64,-16 L56,-42 L66,-62 H118 L128,-42 L120,-16Z', lg(c, 56, 0, 128, 0, '#ff8ae0', '#a02ac0', '#3a1a90'), OUT, 4.5); sh(c, 'M50,-46 L62,-74 L78,-62 L92,-80 L106,-62 L122,-74 L134,-46 L118,-52 H66Z', goldV(c, -80, -46), OUT, 4); rr(c, 66, -40, 52, 7, 3, '#8af0ff', OUT, 2); rr(c, 60, -28, 64, 8, 3, goldV(c, -28, -20), OUT, 3);
      });
      el(c, 92, 0, 29, 29, goldV(c, -28, 28), OUT, 4.5); el(c, 92, 0, 23, 23, rg(c, 92, 0, 23, '#ffb0ff', '#7a2ae0', '#1e0c60'), OUT, 2.5); star(c, 92, 0, 25, t * .8, '#ffe45a', 5, .48); star(c, 92, 0, 15, t * .8, '#fff', 5, .48); arcE(c, 92, 0, 62, 18, .5, 0, Math.PI, '#ffd0ff', 4); sh(c, 'M50,-10 L64,-16 V16 L50,10Z', goldV(c, -15, 15), OUT, 3.5);
    }
  },

  // ======== 4しゅるいの がったい（ずかん 11〜15）
  { // みどりの ほうせき・つばさ・みかづきの は
    no: 11, parts: ['hammer', 'sword', 'bow', 'wand'], name: 'アストラルモナーク', cx: 52, z: .43, desc: 'ほしの つばさで せかいを まもる つえ！', fx: { c: ['#f0fff4', '#3ae0a0', '#12906a'], slash: 'wing', arrow: 'magic', orb: 'shard', quake: 'gravity' },
    draw(c, t) {
      glow(c, 92, 0, 86, '#4affb0', .5); arcE(c, 34, 0, 13, 46, .5, t * 2, t * 2 + 4.8, '#6affc0', 3); star(c, 30, -44, 10, t, '#ffd24a'); star(c, 44, 42, 8, -t, '#fff2a0');
      feathers(c, 78, -12, [[-2.75, 1], [-2.5, 1.35], [-2.25, 1.55], [-2, 1.5], [-1.75, 1.25]], ['#ffffff', '#a8f4d0', '#18a878']); feathers(c, 80, -10, [[-2.6, .8], [-2.3, .95], [-2, .9]], ['#ffffff', '#ffffff', '#ffe9a0']); feathers(c, 78, 12, [[2.65, .75], [2.35, 1], [2.05, 1.1], [1.75, .95]], ['#ffffff', '#c8fae0', '#18a878']);
      evGrip(c, -20, 60, 5.5, ['#3a8a80', '#1a4a50', '#0c2430'], G_GR); for (const x of [14, 36]) rr(c, x, -8, 6, 16, 2, goldV(c, -8, 8), OUT, 2.5); sh(c, 'M22,6 C26,18 18,26 24,40 L32,30 C30,20 34,14 30,6Z', '#f4fff8', OUT, 2.5); sh(c, 'M30,6 C38,16 34,24 42,34 L46,22 C42,16 42,10 36,6Z', '#1a9a78', OUT, 2.5);
      sh(c, 'M82,-74 C128,-70 156,-36 156,0 C156,36 128,70 82,74 C112,54 124,28 124,0 C124,-28 112,-54 82,-74Z', lg(c, 90, -70, 156, 60, '#eafff4', '#3ae8a0', '#0f9a6a', '#8affd0'), OUT, 4.5); sh(c, 'M100,-62 C132,-50 147,-26 147,0 C147,26 132,50 100,62 C122,42 133,22 133,0 C133,-22 122,-42 100,-62Z', 'rgba(255,255,255,.4)', null);
      both(c, () => sh(c, 'M100,-10 L112,-16 L108,-40 L122,-26 L130,-34 L130,-8 L118,0Z', goldV(c, -40, 0), OUT, 3)); rays(c, 88, 0, 33, 12, goldV(c, -30, 30), t * .3); el(c, 88, 0, 20, 20, goldV(c, -20, 20), OUT, 3); evGem(c, 88, 0, 16, ['#eaffd8', '#3ae88a', '#0f8a50'], 0); sh(c, 'M52,-10 L64,-17 V17 L52,10Z', goldV(c, -16, 16), OUT, 3);
    }
  },
  { // あおい かいろが ひかる きょだいな けん
    no: 12, parts: ['sword', 'laser', 'hammer', 'bow'], name: 'フォトンベヒーモス', cx: 56, z: .44, desc: 'ひかりの かいぶつが やどる おおきな けん！', fx: { c: ['#f0faff', '#4aa8ff', '#ff9a2e'], slash: 'light', beam: 'blade', arrow: 'photon', quake: 'plasma' },
    draw(c, t) {
      glow(c, 104, 0, 84, '#3aa8ff', .6); for (let i = 0; i < 3; i++) { const u = (t * 1.8 + i / 3) % 1; c.save(); c.globalAlpha *= Math.sin(u * Math.PI); c.translate(130 - u * 110, [-46, 48, -56][i]); ln(c, 'M30,0 H-10 M-4,-5 L-12,0 L-4,5', '#ffd23a', 3); c.restore(); }
      sh(c, 'M44,-24 L104,-31 L126,-24 L164,0 L126,24 L104,31 L44,24Z', lg(c, 44, 0, 164, 0, '#3a7aff', '#7ad8ff', '#eaffff'), OUT, 5); sh(c, 'M46,-15 L104,-20 L122,-15 L146,0 L122,15 L104,20 L46,15Z', lg(c, 46, 0, 146, 0, '#1c2a90', '#2a50d8', '#2a90f0'), '#0f1a60', 2);
      const li = 'M54,-6 H74 L86,-13 H106 L122,0 M54,7 H82 L94,0 H112 L120,8'; ln(c, li, '#2ae0ff', 6); ln(c, li, '#fff', 2.2);
      both(c, () => { sh(c, 'M48,-14 L58,-32 L84,-36 L74,-24Z M86,-24 L100,-39 L118,-31 L104,-24Z', goldV(c, -38, -14), OUT, 3); sh(c, 'M16,-10 L24,-34 L58,-46 L46,-26 L42,-8Z', lg(c, 0, -46, 0, -8, '#fff', '#c8d8f4', '#7a90c8'), OUT, 4); sh(c, 'M20,-32 L2,-48 L34,-54 L48,-44 L34,-34Z', lg(c, 0, -54, 0, -30, ...NAVY), OUT, 3.5); sh(c, 'M4,-45 L-12,-50 L4,-39Z', '#ffd23a', '#ff6a1e', 3); rr(c, 24, -48, 13, 5, 2, '#ff9a3a', OUT, 1.5); sh(c, 'M14,-8 L8,-24 L26,-18 L34,-8Z', goldV(c, -24, -6), OUT, 3); });
      sh(c, 'M42,-9 L78,0 L42,9Z', goldV(c, -9, 9), OUT, 3); evGrip(c, -20, 12, 6, NAVY, G_BL); el(c, 32, 0, 18, 18, goldV(c, -18, 18), OUT, 4); el(c, 32, 0, 12, 12, rg(c, 32, 0, 12, '#fffbe0', '#ffb02e', '#e84a1a'), OUT, 2.5); star(c, 32, 0, 11, t, '#fff', 8, .5); glow(c, 32, 0, 28, '#ffa83a', .6);
    }
  },
  { // むらさきの すいしょうと ほしの ゆみ
    no: 13, parts: ['bow', 'laser', 'sword', 'wand'], name: 'ギャラクシーアーク', cx: 30, z: .47, desc: 'ぎんがの ほしを あつめて うつ ゆみ！', fx: { c: ['#fff4ff', '#a86aff', '#4a3af0'], slash: 'rune', arrow: 'photon', beam: 'star', orb: 'star' },
    draw(c, t) {
      glow(c, 40, 0, 84, '#a87aff', .5); arcE(c, 40, 0, 40, 66, 0, t, t + 2.4, 'rgba(200,160,255,.85)', 2.5); arcE(c, 40, 0, 40, 66, 0, t + 3.1, t + 5.4, 'rgba(200,160,255,.85)', 2.5); for (let i = 0; i < 6; i++) { const a = t + i * TAU / 6; star(c, 40 + Math.cos(a) * 42, Math.sin(a) * 68, i % 2 ? 6 : 9, a, '#ffd24a', 5, .5); }
      ln(c, 'M-18,-72 L-34,0 L-18,72', '#3ae0ff', 4); ln(c, 'M-18,-72 L-34,0 L-18,72', '#fff', 1.5);
      both(c, () => {
        feathers(c, 28, -14, [[-.25, .7], [-.6, .75]], ['#fff', '#e8d0ff', '#b88af0']); sh(c, 'M22,-24 C34,-34 30,-50 8,-62 L-22,-78 C22,-80 60,-54 58,-18 L44,-28 L36,-12Z', lg(c, -10, -78, 56, -16, '#f4d8ff', '#9a4af0', '#4a1ab0', '#d88aff'), OUT, 4.5); sh(c, 'M4,-70 C32,-66 50,-46 52,-28 L42,-36 C36,-52 22,-62 4,-70Z', 'rgba(255,255,255,.45)', null);
        sh(c, 'M12,-8 L18,-30 L8,-40 L28,-42 L38,-24 L32,-8Z', goldV(c, -42, -8), OUT, 3.5); arcE(c, 12, -30, 10, 10, 0, .6, 5, '#ffc832', 3.5, 1); star(c, -19, -74, 11, 0, OUT, 5, .5); star(c, -19, -74, 8, 0, '#ffd84a', 5, .5);
      });
      ln(c, 'M-36,0 H88', OUT, 8); ln(c, 'M-36,0 H88', '#ffd24a', 4.5); sh(c, 'M80,-11 L118,0 L80,11 L88,0Z', lg(c, 80, 0, 118, 0, '#ff9af0', '#b06aff', '#fff'), OUT, 3.5); sh(c, 'M64,-10 L80,0 L64,10 L70,0Z', goldV(c, -10, 10), OUT, 2.5); arcE(c, -26, 0, 5, 14, 0, 0, TAU, '#ffd24a', 3);
      rays(c, 28, 0, 27, 8, goldV(c, -26, 26), 0); rays(c, 28, 0, 17, 8, '#fff0a0', .39); evGem(c, 28, 0, 13, G_BL, 0); glow(c, 28, 0, 24, '#8ab0ff', .5);
    }
  },
  { // たいようの コアを もつ 4まいばの おの
    no: 14, parts: ['hammer', 'sword', 'laser', 'wand'], name: 'ノヴァブレイカー', cx: 52, z: .42, desc: 'ほしの ばくはつを ぶつける おの！', fx: { c: ['#fff6c0', '#ffa02e', '#c03ae0'], slash: 'flame', beam: 'star', orb: 'star', quake: 'flame' },
    draw(c, t) {
      glow(c, 98, 0, 92, '#ffb03a', .55); arcE(c, 98, 0, 68, 66, 0, t * 2, t * 2 + 1.5, '#ffd84a', 5); arcE(c, 98, 0, 68, 66, 0, t * 2 + 3.1, t * 2 + 4.6, '#ffd84a', 5);
      evGrip(c, -20, 62, 5.5, REDG, G_PK); rr(c, 8, -5, 14, 10, 2, '#e8eaf8', OUT, 2); arcE(c, 26, 0, 6, 17, .1, 0, TAU, '#ffd84a', 3); for (const x of [32, 50]) rr(c, x, -8, 6, 16, 2, goldV(c, -8, 8), OUT, 2.5); evGem(c, 62, 0, 7, G_PK, 1.5);
      both(c, () => {
        sh(c, 'M84,-18 C72,-28 58,-26 44,-14 C44,-44 66,-70 104,-70 C96,-62 98,-52 108,-46 L104,-22Z', lg(c, 50, -20, 100, -70, '#8a1030', '#d84a90', '#c88aff', '#fff'), OUT, 4.5); sh(c, 'M86,-22 C78,-32 68,-34 56,-30 C62,-46 76,-56 90,-58 C88,-50 92,-44 100,-40 L99,-24Z', lg(c, 60, -30, 96, -56, '#7a0f26', '#c8203e'), '#ffb83a', 2);
        sh(c, 'M108,-26 C122,-34 124,-46 118,-62 C146,-50 162,-26 160,-2 C150,-10 138,-10 126,-6Z', lg(c, 116, -20, 158, -40, '#8a1030', '#d84a90', '#c88aff', '#fff'), OUT, 4.5); sh(c, 'M114,-24 C128,-32 132,-40 131,-48 C144,-38 150,-26 151,-14 C142,-16 134,-14 126,-10Z', lg(c, 114, -20, 150, -36, '#7a0f26', '#c8203e'), '#ffb83a', 2);
      });
      for (let i = 0; i < 8; i++) at(c, 98, 0, i * TAU / 8, 1, () => sh(c, i % 2 ? 'M22,-7 L52,0 L22,7Z' : 'M22,-6 L42,0 L22,6Z', '#ffd24a', OUT, 3)); el(c, 98, 0, 31, 31, goldV(c, -30, 30), OUT, 4.5); el(c, 98, 0, 25, 25, '#a01a2c', OUT, 2); el(c, 98, 0, 20, 20, rg(c, 98, 0, 20, '#fff', '#ffe45a', '#ff8a1e'), '#ffd24a', 3); star(c, 98, 0, 24, t * .7, '#fffbd0', 8, .4); glow(c, 98, 0, 42, '#ffe88a', .7);
    }
  },
  { // いんせきを とじこめた つばさの たいほう
    no: 15, parts: ['laser', 'bow', 'hammer', 'wand'], name: 'メテオエンペラー', cx: 58, z: .43, desc: 'いんせきの ちからを まとめて はっしゃ！', fx: { c: ['#fff0b0', '#ff9a2e', '#8a3ae0'], arrow: 'meteor', beam: 'plasma', orb: 'gravity', quake: 'flame' },
    draw(c, t) {
      glow(c, 70, 0, 94, '#c07aff', .5); ln(c, 'M52,-64 L14,-10 M52,64 L14,10', OUT, 5); ln(c, 'M52,-64 L14,-10 M52,64 L14,10', '#ffc87a', 2.5);
      both(c, () => { feathers(c, 58, -30, [[-3.05, 1.05], [-2.8, 1.25], [-2.52, 1.35], [-2.22, 1.2], [-1.9, 1]], ['#6a2ad0', '#b87aff', '#fbe8ff']); sh(c, 'M70,-10 C82,-24 80,-46 48,-72 C78,-70 106,-48 104,-14Z', goldV(c, -72, -8), OUT, 4.5); sh(c, 'M80,-14 C89,-28 86,-46 70,-60 C88,-52 98,-36 96,-16Z', lg(c, 70, -60, 96, -14, '#7a5ac0', '#2e1c5c'), null); evGem(c, 84, -40, 6, G_PK, 1.45); });
      sh(c, 'M-34,-12 L-10,-18 L30,-16 V16 L-6,16 L-14,34 L-32,30 L-26,12Z', lg(c, 0, -18, 0, 34, '#5a4a8a', '#33245e', '#1c1238'), OUT, 4.5); sh(c, 'M-38,-14 L-20,-17 L-22,13 L-36,30Z', goldV(c, -16, 30), OUT, 3); sh(c, 'M4,-17 L22,-27 L34,-17Z', goldV(c, -27, -16), OUT, 3);
      sh(c, 'M44,-20 H122 L130,-14 V14 L122,20 H44Z', lg(c, 0, -20, 0, 20, '#6a5aa0', '#33245e', '#1c1238'), OUT, 4.5); rr(c, 56, -9, 74, 18, 6, lg(c, 0, -9, 0, 9, '#ff8a1e', '#fff6b0', '#ff8a1e'), OUT, 3); sh(c, 'M66,20 L84,13 L104,20 L84,29Z', '#e8e4f8', OUT, 2.5); for (const x of [100, 122]) rr(c, x, -25, 10, 50, 3, goldV(c, -25, 25), OUT, 3.5); rr(c, 111, -20, 10, 40, 2, '#e08aff', OUT, 2); sh(c, 'M132,-20 L170,0 L132,20 L140,0Z', goldV(c, -20, 20), OUT, 4); star(c, 116, -31, 12, 0, OUT); star(c, 116, -31, 9, 0, '#ffd84a');
      el(c, 38, 0, 29, 29, goldV(c, -28, 28), OUT, 4.5); el(c, 38, 0, 23, 23, rg(c, 38, 0, 23, '#ffd8a0', '#c04ad0', '#3a1470'), OUT, 2.5); meteor(c, 38, 0, 12, t); arcE(c, 38, 0, 19, 7, .5 + t, 0, TAU, '#ffd24a', 2.5); el(c, 29, -12, 8, 5, 'rgba(255,255,255,.8)', null, 0, -.6);
    }
  }
];
const partsKey = p => [...p].sort().join();
const EVO_MAP = new Map(EVOLVE.map(e => [partsKey(e.parts), e]));
const findEvo = parts => EVO_MAP.get(partsKey(parts)) || null;

// しんか ぶきを かく：ぞくせいは まわりの ちいさな ひかり、「すごい」ざいりょうなら ひかりの わ
function drawEvo(c, w, t) {
  const e = w.evo, m = e.cx + 24;
  if (w.up.length) { glow(c, m, 0, 92 + Math.sin(t * 7) * 5, '#ffe45a', .6); for (let i = 0; i < 12; i++) { const a = t * .6 + i * TAU / 12; at(c, m + Math.cos(a) * 60, Math.sin(a) * 60, a, 1, () => sh(c, 'M0,-5 L16,0 L0,5Z', i % 2 ? '#fff6b0' : '#ffc832', null)); } }
  e.draw(c, t);
  for (let i = 0; i < 4; i++) { const a = t * 2.4 + i * TAU / 4, k = EL[w.els[i % w.els.length]], x = m + Math.cos(a) * 58, y = Math.sin(a) * 44; glow(c, x, y, 13, k.glow, .9); star(c, x, y, 7, a, k.c[0]); }
}

// ---- こうげきの みため（あたりはんていは かわらない）。e = ぞくせいの いろ
const EFX = {
  slash: {
    _arc(c, s, f, k, fn) { const r = s.r * (.75 + k * .25), a0 = -1.9 + k * .9, a1 = a0 + 2.1; c.translate(s.x, s.y); c.scale(s.dir, 1); c.globalAlpha = 1 - k; const lune = (R, w, col) => { c.beginPath(); c.arc(0, 0, R, a0, a1); c.arc(-w, 0, R - w * .4, a1, a0, true); c.closePath(); c.fillStyle = col; c.fill(); }; const g = EL[s.els[0]].c[1]; lune(r + 5, 58, g); lune(r, 50, lg(c, 0, -r, 0, r, f.c[2], f.c[1], f.c[2])); fn(r, a0, lune); },
    light(c, s, f, k) { this._arc(c, s, f, k, (r, a0, lune) => { lune(r - 5, 30, '#fff'); c.strokeStyle = f.c[1]; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r + 14, a0 + .3, a0 + 1.9); c.stroke(); }); },
    flame(c, s, f, k, t) { this._arc(c, s, f, k, (r, a0, lune) => { lune(r - 8, 22, f.c[0]); for (let i = 0; i < 7; i++) { const a = a0 + .25 + i * .28; at(c, Math.cos(a) * r * .95, Math.sin(a) * r * .95, a + .9, .8 + Math.sin(i * 2 + t * 30) * .2, () => sh(c, 'M-12,-10 C4,-16 14,-8 34,-14 C24,2 8,12 -12,10Z', i % 2 ? f.c[1] : '#ffd23a', null)); } }); },
    wing(c, s, f, k) { this._arc(c, s, f, k, (r, a0, lune) => { lune(r - 7, 22, '#fff'); for (let i = 0; i < 6; i++) { const a = a0 + .35 + i * .3; at(c, Math.cos(a) * r * .72, Math.sin(a) * r * .72, a - .5, 1.1, () => sh(c, FEATHER, i % 2 ? '#fff' : f.c[1], f.c[2], 2)); } }); },
    rune(c, s, f, k, t) { this._arc(c, s, f, k, (r, a0, lune) => { lune(r - 8, 20, f.c[0]); for (let i = 0; i < 6; i++) { const a = a0 + .3 + i * .32, q = r * (i % 2 ? 1.06 : .8); shard(c, Math.cos(a) * q, Math.sin(a) * q, 17, 6, a + 1.2 + t, i % 2 ? ['#fff', '#7af0ff', '#2a98d0'] : f.c); } }); }
  },
  arrow: { // s.vx, s.vy の むきに まわして ある
    magic(c, f, t) { glow(c, 4, 0, 48, f.c[1], .8); c.save(); c.translate(-14, 0); c.scale(.4, 1); circle(c, 0, 0, 25, f.c[1], t * 6, 1); c.restore(); ln(c, 'M-36,0 H22', f.c[2], 9); ln(c, 'M-36,0 H22', f.c[0], 4); star(c, 28, 0, 21, 0, f.c[2]); star(c, 28, 0, 16, 0, '#fff'); },
    wing(c, f) { glow(c, 6, 0, 46, f.c[1], .8); for (const s of [-1, 1]) { c.save(); c.translate(-8, 0); c.scale(-1, s); c.rotate(-.35); sh(c, FEATHER, '#fff', f.c[2], 3); c.restore(); } ln(c, 'M-34,0 H26', f.c[1], 8); ln(c, 'M-34,0 H26', '#fff', 3); sh(c, 'M18,-13 L48,0 L18,13 L25,0Z', f.c[0], f.c[2], 4); },
    meteor(c, f, t) { for (let i = 0; i < 3; i++) { const y = Math.sin(t * 24 + i * 2) * 5; at(c, 0, y, 0, 1 - i * .22, () => sh(c, 'M8,-22 C-20,-24 -40,-10 -78,0 C-40,10 -20,24 8,22Z', ['#e8401a', '#ff9a2e', '#fff0a0'][i], null)); } meteor(c, 6, 0, 20, t); glow(c, 6, 0, 32, f.c[1], .35); },
    photon(c, f) { glow(c, 6, 0, 52, f.c[1], .85); ln(c, 'M-64,0 H26', f.c[1], 9); ln(c, 'M-58,0 H26', '#fff', 4); sh(c, 'M16,-15 L56,0 L16,15 L25,0Z', '#fff', f.c[1], 5); for (const [x, r] of [[2, 19], [-22, 13]]) arcE(c, x, 0, 5, r, 0, 0, TAU, f.c[1], 3); }
  },
  orb: {
    star(c, f, t) { glow(c, 0, 0, 62, f.c[1], .9); star(c, 0, 0, 33, t * 5, f.c[2], 5, .52); star(c, 0, 0, 28, t * 5, f.c[1], 5, .52); star(c, 0, 0, 18, t * 5, '#fff', 5, .52); arcE(c, 0, 0, 36, 11, .5 + t * 2, 0, TAU, f.c[0], 2.5); },
    shard(c, f, t) { glow(c, 0, 0, 58, f.c[1], .85); for (let i = 0; i < 5; i++) { const a = t * 7 + i * TAU / 5; shard(c, Math.cos(a) * 25, Math.sin(a) * 25, 13, 5, a, i % 2 ? ['#fff', '#7af0ff', '#2a98d0'] : f.c); } evGem(c, 0, 0, 16, f.c, 0); },
    gravity(c, f, t) { planet(c, 0, 0, 21, ['#e87aff', '#7a28d0', '#260a58'], t * 4); arcE(c, 0, 0, 34, 10, .5 + t * 3, 0, TAU, '#ffd24a', 3.5, 1); arcE(c, 0, 0, 30, 30, 0, t * 9, t * 9 + 2, '#7aff6a', 3); }
  },
  beam: { // x から みぎへ ながさ w。k = のこり (1→0)
    _core(c, s, f, k, x, w, z) { for (const [q, col] of [[34, f.c[2]], [24, f.c[1]], [10, '#fff']]) { c.strokeStyle = col; c.lineWidth = q * z * k; c.beginPath(); c.moveTo(x, s.y); c.lineTo(x + w, s.y); c.stroke(); } },
    blade(c, s, f, k, x, w, z) { this._core(c, s, f, k, x, w, z); const d = Math.sign(s.x1 - s.x0); c.save(); c.translate(s.x1, s.y); c.scale(d, 1); sh(c, 'M-60,-24 L30,0 L-60,24 L-36,0Z', '#fff', f.c[1], 6 * k + 1); c.restore(); },
    plasma(c, s, f, k, x, w, z, t) { this._core(c, s, f, k, x, w, z * .7); for (let j = 0; j < 2; j++) { c.beginPath(); for (let q = 0; q <= w; q += 34) c.lineTo(x + q, s.y + Math.sin(q * 1.7 + j * 2 + t * 50) * 24 * z); c.strokeStyle = j ? '#fff' : f.c[1]; c.lineWidth = (j ? 3 : 7) * k; c.stroke(); } },
    star(c, s, f, k, x, w, z, t) { this._core(c, s, f, k, x, w, z); for (let q = 30, i = 0; q < w; q += 90, i++) star(c, x + q, s.y + Math.sin(i * 2 + t * 12) * 22 * z, 17 * z, t * 6 + i, i % 2 ? '#fff6a0' : '#fff', 5, .5); },
    photon(c, s, f, k, x, w, z) { this._core(c, s, f, k, x, w, z * .8); for (let q = 50; q < w; q += 130) arcE(c, x + q, s.y, 7, 26 * z, 0, 0, TAU, f.c[1], 4 * k + 1); }
  },
  quake: { // しょうげきは。u = おおきさ
    flame(c, f, t) { glow(c, 0, 0, 52, f.c[1], .7); sh(c, 'M-34,26 C-36,4 -20,2 -22,-16 C-8,-8 -8,2 -2,-10 C4,-22 2,-30 12,-42 C14,-20 32,-14 36,26Z', lg(c, 0, -40, 0, 26, f.c[2], f.c[1], f.c[0]), OUT, 4); sh(c, 'M-14,26 C-14,12 -2,10 6,-10 C12,6 20,10 20,26Z', '#fff6c0', null); },
    plasma(c, f, t) { glow(c, 0, 0, 56, f.c[1], .8); for (const [w, col] of [[11, f.c[2]], [6, f.c[1]], [2.5, '#fff']]) { zap(c, [[-34, 26], [-20, -10], [-12, 8], [2, -34], [10, 2], [22, -16], [34, 26]], col, w, t); } },
    gravity(c, f, t) { glow(c, 0, 4, 56, f.c[1], .8); el(c, 0, 26, 40, 9, 'rgba(60,10,110,.75)'); arcE(c, 0, 26, 40, 9, 0, 0, TAU, '#7aff6a', 3); for (let i = 0; i < 4; i++) at(c, -27 + i * 18, 8 - Math.abs(Math.sin(t * 9 + i)) * 32, t * 6 + i, 1.6, () => sh(c, 'M-6,-3 L0,-7 L6,-3 L5,5 L-3,6Z', i % 2 ? '#8a80a0' : f.c[1], OUT, 2.5)); }
  }
};
const EvoFx = { // game.js の Draw から よばれる。じぶんの えが あれば かいて true
  slash(c, s, t) { const f = s.evo && s.evo.fx, k = f && EFX.slash[f.slash]; if (!k) return false; c.save(); k.call(EFX.slash, c, s, f, s.t / .24, t); c.restore(); return true; },
  shot(c, s, t) {
    const f = s.evo && s.evo.fx; if (!f) return false; const g = EL[s.els[0]];
    if (s.k === 'cut') { c.save(); c.translate(s.x, s.y); c.scale(Math.sign(s.vx), 1); c.globalAlpha = Math.min(1, (s.life - s.t) * 5); glow(c, 0, 0, 90, f.c[1], .7); for (const [R, w, col] of [[70, 58, f.c[2]], [66, 40, f.c[1]], [60, 20, f.c[0]]]) { c.beginPath(); c.arc(-24, 0, R, -1.25, 1.25); c.arc(-24 - w, 0, R * 1.02, 1.05, -1.05, true); c.closePath(); c.fillStyle = col; c.fill(); } c.restore(); return true; }
    const k = EFX[s.k] && EFX[s.k][f[s.k]]; if (!k) return false; c.save(); c.translate(s.x, s.y); glow(c, 0, 0, 40, g.glow, .5);
    if (s.k === 'arrow') c.rotate(Math.atan2(s.vy, s.vx)); if (s.k === 'quake') { const u = 1.05 - s.t / s.life * .45; c.translate(0, 26); c.scale(Math.sign(s.vx) * u, u); c.translate(0, -26); } k(c, f, t); c.restore(); return true;
  },
  beam(c, s, t) { const f = s.evo && s.evo.fx, b = f && EFX.beam[f.beam]; if (!b) return false; const k = 1 - s.t / .24; c.save(); c.globalAlpha = Math.min(1, k * 1.6); b.call(EFX.beam, c, s, f, k, Math.min(s.x0, s.x1), Math.abs(s.x1 - s.x0), s.up ? 2.1 : 1, t); glow(c, s.x0, s.y, 70 * k, f.c[1]); glow(c, s.x0, s.y, 36 * k, EL[s.els[0]].glow); c.restore(); return true; }
};
