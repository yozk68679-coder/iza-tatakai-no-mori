// そざい・ぶき・ごうせいの ルール
'use strict';
const ELS = ['iron', 'fire', 'ice', 'thunder', 'wind'];
const EL = {
  iron: { name: 'てっこうせき', body: '#a9693a', dark: '#6d3c22', lite: '#d99a60', c: ['#eef4fb', '#a9b8ca', '#66768c'], glow: '#cfe0f5', ab: 'かたくて つよい！' },
  fire: { name: 'ほのおの いし', body: '#f04a3a', dark: '#a81f2a', lite: '#ff9270', c: ['#ffe36b', '#ff7a2e', '#d9281f'], glow: '#ff7a2e', ab: 'もえて ダメージが つづく！' },
  ice: { name: 'こおりの いし', body: '#3f9df0', dark: '#1f56b0', lite: '#93d4ff', c: ['#effcff', '#74dcff', '#2a86e0'], glow: '#6fdcff', ab: 'ボスの うごきを おそくする！' },
  thunder: { name: 'かみなりの いし', body: '#ffd02e', dark: '#c58200', lite: '#fff08a', c: ['#fffcd8', '#ffdc3a', '#f29a00'], glow: '#ffe24a', ab: 'かみなりが おちる！' },
  wind: { name: 'かぜの いし', body: '#58c04a', dark: '#2a7a34', lite: '#a8e87a', c: ['#eaffe6', '#7be694', '#1fa661'], glow: '#7be694', ab: 'はやくて とおくまで とどく！' },
  basic: { name: '', c: ['#e4fbff', '#5fc8ff', '#2e6fe8'], glow: '#5fd8ff', ab: '' }
};
const TYPES = ['hammer', 'sword', 'wand', 'laser', 'bow']; // ELS と おなじ じゅんばん
const TY = {
  sword: { name: 'けん', fuse: 'ソード', dmg: 12, cd: .34, range: 135, desc: 'ちかくを すばやく きる！', st: [2, 4, 2] },
  bow: { name: 'ゆみ', fuse: 'ボウ', dmg: 11, cd: .42, range: 900, desc: 'とおくまで やが とぶ！', st: [2, 4, 5] },
  hammer: { name: 'ハンマー', fuse: 'ハンマー', dmg: 30, cd: .8, range: 145, desc: 'おもい いちげき！ じめんも ゆれる！', st: [5, 1, 3] },
  wand: { name: 'まほうの つえ', fuse: 'マジック', dmg: 16, cd: .55, range: 700, desc: 'まほうの たまが おいかける！', st: [3, 3, 4] },
  laser: { name: 'レーザーじゅう', fuse: 'レーザー', dmg: 14, cd: .48, range: 900, desc: 'まっすぐ つらぬく ビーム！', st: [3, 3, 5] }
};
const RECIPES = [
  { type: 'sword', mats: ['iron', 'iron', 'fire'] },
  { type: 'bow', mats: ['iron', 'wind', 'wind'] },
  { type: 'hammer', mats: ['iron', 'iron', 'iron'] },
  { type: 'wand', mats: ['iron', 'ice', 'ice'] },
  { type: 'laser', mats: ['iron', 'thunder', 'thunder'] }
];
const PRE = {
  iron: 'メタル', basic: 'きほんの', fire: 'ほのおの', ice: 'こおりの', thunder: 'いなずま', wind: 'はやての',
  'fire,ice': 'ゆげゆげ', 'fire,thunder': 'ドッカン', 'fire,wind': 'もえる たつまき', 'ice,thunder': 'オーロラ', 'ice,wind': 'ふぶきの', 'thunder,wind': 'あらしの'
};
const sortEl = a => ELS.filter(e => a.includes(e));
function cleanEls(a) { const u = sortEl(a), n = u.filter(e => e !== 'iron'); return n.length ? n : ['iron']; }
function preName(els) { return PRE[els.join()] || (els.length === 3 ? 'にじいろ' : 'でんせつの'); }

// すごい ぶき（メガガオーに かつと つくれる）
const UP = {
  sword: { name: 'バーストブレード', els: ['fire', 'wind'], need: { iron: 3, fire: 4, wind: 3 }, k: 1.45, desc: 'きると ほのおの やいばが とんでいく！' },
  laser: { name: 'メガレーザーキャノン', els: ['ice', 'thunder'], need: { iron: 3, ice: 3, thunder: 4 }, k: 1.6, desc: 'ふとい ビームで まとめて つらぬく！' },
  hammer: { name: 'サンダーメガハンマー', els: ['thunder'], need: { iron: 5, thunder: 5 }, k: 1.4, desc: 'まわり ぜんぶに しょうげきは！' }
};
const upMats = u => ELS.flatMap(e => Array(u.need[e] || 0).fill(e));
const makeUp = t => makeWeapon([t], UP[t].els, 1, false, [t]);
function makeWeapon(parts, els, star = 1, fusion = false, up = []) {
  const evo = fusion ? findEvo(parts) : null; if (evo) parts = [...evo.parts]; // しんか ぶき（evolve.js）。えらぶ じゅんばんが ちがっても おなじに なる
  const w = { parts, els, star, fusion, up, evo, sig: (up.length ? 'U' + [...up].sort().join('+') + ':' : '') + (fusion ? 'F:' : '') + [...parts].sort().join('+') + ':' + els.join() };
  const p = preName(els);
  if (evo && evo.name) w.name = `${p} ${evo.name}`;
  else if (fusion) w.name = `${p} ${parts.length > 2 ? 'ちょうがったい ' : parts.length < 2 ? 'ツイン' : ''}${parts.map(t => TY[t].fuse).join('')}`;
  else w.name = `${p} ${TY[parts[0]].name}`;
  if (up.length) w.name = fusion ? 'スーパー ' + w.name : UP[parts[0]].name;
  return w;
}
const starter = () => makeWeapon(['sword'], ['basic']);
// ダメージ・はやさ・きょり
function wStats(w) {
  const T = TY[w.parts[0]], iron = w.els.includes('iron'), wind = w.els.includes('wind');
  const mul = (w.els[0] === 'basic' ? .65 : 1) * (iron ? 1.3 : 1) * (1 + .15 * (w.star - 1)) * (1 + .08 * (w.els.length - 1)) * (w.fusion ? .85 : 1);
  return { mul, cd: Math.max(...w.parts.map(t => TY[t].cd)) * (wind ? .8 : 1) * (w.fusion ? .9 : 1), reach: wind ? 1.25 : 1, first: T };
}
function wShow(w) { // かんせい がめんの ほし
  const m = i => Math.max(...w.parts.map(t => TY[t].st[i])), s = wStats(w);
  if (w.els[0] === 'basic') return [1, 4, 2];
  return [clamp(m(0) + (w.up.length ? 2 : 0) + (s.mul > 1.25 ? 1 : 0) + (w.fusion ? 1 : 0), 1, 5), clamp(TY[w.parts[0]].st[1] + (w.els.includes('wind') ? 1 : 0), 1, 5), clamp(m(2) + (w.up.length ? 1 : 0) + (s.reach > 1 ? 1 : 0), 1, 5)];
}
// じゆう ごうせい：いちばん おおい そざいで しゅるいが きまる
function mixResult(mats) {
  const key = a => [...a].sort().join(), r = RECIPES.find(r => key(r.mats) === key(mats)), els = cleanEls(mats);
  if (r) return makeWeapon([r.type], els);
  const n = ELS.map(e => mats.filter(m => m === e).length), mx = Math.max(...n);
  const i = mx > 1 ? n.indexOf(mx) : sortEl(mats).reduce((s, e, k) => s + ELS.indexOf(e) * (k + 1), 0) % 5;
  return makeWeapon([TYPES[i]], els);
}
function fuseResult(a, b) {
  const parts = [...new Set([...a.parts, ...b.parts])].slice(0, 3);
  let els = [...new Set([...a.els, ...b.els])].filter(e => e !== 'basic'); els = els.length ? cleanEls(els) : ['iron'];
  return makeWeapon(parts, els, 1, true, parts.filter(t => a.up.includes(t) || b.up.includes(t)));
}
