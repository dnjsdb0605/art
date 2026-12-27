// 펴고, 들여다보고, 돌려 보는 그림 다섯 가지: 깜짝 그림, 종이 극장, 비밀 그림, 거꾸로 얼굴, 그림자 인형극
import {ANIMALS, animal, animalOutline, eyeX, eyeY} from './animals.ts';
import {flat} from './magic.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, glue, label, legend, polar, poly, scissors, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const range = (n: number) => Array.from({length: n}, (_, i) => i);
const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
const eye = (x: number, y: number, r: number) => shape(ellPath(x, y, r), '#fff', 1) + dot(x + r * 0.15, y + r * 0.12, r * 0.5);
const star = (x: number, y: number, R: number, fill: string, sw = 0.8) => shape(poly(range(10).map(i => polar(x, y, i % 2 ? R * 0.45 : R, (i * Math.PI) / 5))), fill, sw);

/* ───────── 쭉 펴면 깜짝 그림 ───────── */
/** 위쪽 80, 숨는 곳 110, 아래쪽 54. 접으면 80 자리에서 위아래가 만나요 */
export const POP = {top: 80, mid: 110, low: 54};
type Part = (c: boolean) => string;
const DARK = '#8E2F3A';
const BIG: Record<string, {name: string; top: Part; mid: Part; low: Part}> = {
  hippo: {name: '하마',
    top: c => [38, 152].map(x => shape(ellPath(x, 17, 11), k(c, '#B9A7E0'), 1.2) + shape(ellPath(x, 17, 5), k(c, C.pink), 0.8)).join('') + shape('M20 80V46C20 14 60 9 95 9S170 14 170 46V80', k(c, '#B9A7E0'), 1.2) + eye(64, 37, 9) + eye(126, 37, 9) + shape(ellPath(78, 63, 5, 3.6), k(c, '#7D68B5'), 1) + shape(ellPath(112, 63, 5, 3.6), k(c, '#7D68B5'), 1),
    mid: c => shape('M20 0H170V110H20Z', k(c, '#B9A7E0'), 0, 'none') + stroke('M20 0V110M170 0V110', 1.2) + shape('M34 0H156V110H34Z', k(c, DARK), 1.2) + shape('M50 110C50 78 140 78 140 110Z', k(c, C.pink), 1) + [44, 128].map(x => shape(`M${x} 0h18v18q-9 9 -18 0Z`, '#fff', 1) + shape(`M${x} 110h18v-16q-9 -9 -18 0Z`, '#fff', 1)).join('') + at(95, 64, animal('frog', {color: c, sw: 1.6}), 0.72) + [[60, 38], [130, 42]].map(([x, y]) => shape(ellPath(x, y + 7, 3.4, 2.6), k(c, C.yellow), 0.8) + stroke(`M${x + 3.4} ${y + 7}V${y - 6}l6 3`, 1, c ? C.yellow : INK)).join(''),
    low: c => shape('M20 0V10C20 42 58 50 95 50S170 42 170 10V0Z', k(c, '#B9A7E0'), 1.2) + stroke('M62 26Q95 38 128 26', 1)},
  egg: {name: '알',
    top: c => shape('M25 80C25 34 58 5 95 5S165 34 165 80L149 64L133 78L114 62L95 78L76 62L57 78L41 64Z', k(c, C.cream), 1.2) + [[72, 34, 8], [112, 26, 6], [128, 48, 8], [92, 48, 5]].map(([x, y, r]) => shape(ellPath(x, y, r, r * 0.8), k(c, C.teal), 0.9)).join(''),
    mid: c => shape('M62 110V46C62 14 76 2 95 2S128 14 128 46V110', k(c, C.green), 1.2) + shape('M78 110V84C78 70 112 70 112 84V110', k(c, '#DDF3C8'), 1) + [28, 48, 68, 88].map(y => shape(`M128 ${y - 7}L139 ${y}L128 ${y + 7}Z`, k(c, C.yellow), 1)).join('') + eye(81, 30, 8) + eye(109, 30, 8) + shape('M78 48H112Q108 64 95 64T78 48Z', k(c, DARK), 1) + shape('M86 48h6v5h-6ZM98 48h6v5h-6Z', '#fff', 0.7) + stroke('M62 74Q44 70 38 52M34 46L38 52L45 48M128 78Q148 74 154 56M147 52L154 56L159 50', 1.6),
    low: c => shape('M25 0C25 34 56 50 95 50S165 34 165 0L149 9L133 0L114 10L95 0L76 10L57 0L41 9Z', k(c, C.cream), 1.2) + [[60, 24, 7], [98, 30, 8], [134, 22, 6]].map(([x, y, r]) => shape(ellPath(x, y, r, r * 0.8), k(c, C.teal), 0.9)).join('')},
  monster: {name: '괴물 (먹은 것 그리기)',
    top: c => [1, -1].map(d => at(95, 0, `<g transform="scale(${d} 1)">${shape('M-68 28Q-74 14 -69 1Q-56 8 -44 24Z', k(c, C.yellow), 1.1)}</g>`)).join('') + shape('M24 80V44C24 20 60 15 95 15S166 20 166 44V80', k(c, C.teal), 1.2) + eye(58, 48, 11) + eye(95, 39, 13) + eye(132, 48, 11) + stroke('M44 30L50 34M146 30L140 34M86 20L95 23L104 20', 1.2),
    mid: c => shape('M24 0H166V110H24Z', k(c, C.teal), 0, 'none') + stroke('M24 0V110M166 0V110', 1.2) + shape('M36 0H154V110H36Z', c ? '#FFF7E6' : '#fff', 1.2) + shape(poly([[36, 0], ...range(8).map(i => [36 + 14.75 * (i + 0.5), i % 2 ? 11 : 15] as Pt).flatMap((p, i) => [p, [36 + 14.75 * (i + 1), 0] as Pt])]), '#fff', 1) + shape(poly([[36, 110], ...range(8).map(i => [36 + 14.75 * (i + 0.5), i % 2 ? 99 : 95] as Pt).flatMap((p, i) => [p, [36 + 14.75 * (i + 1), 110] as Pt])]), '#fff', 1) + (c ? star(66, 52, 13, C.yellow) + shape('M88 66C78 56 82 42 95 50C108 42 112 56 102 66L95 73Z', C.red, 1) + shape(boxPath(116, 46, 22, 16), C.blue, 1) + dot(122, 65, 4) + dot(132, 65, 4) : ''),
    low: c => shape('M24 0V22C24 38 46 42 95 42S166 38 166 22V0Z', k(c, C.teal), 1.2) + [66, 124].map(x => shape(`M${x - 15} 52Q${x - 15} 39 ${x} 39T${x + 15} 52Z`, k(c, C.yellow), 1.1)).join('') + stroke('M70 18H120M80 26H110', 1)},
};
const opened = (id: string, c: boolean) => { const b = BIG[id]; return at(0, POP.top, b.mid(c)) + b.top(c) + at(0, POP.top + POP.mid, b.low(c)); };
const closed = (id: string, c: boolean) => BIG[id].top(c) + at(0, POP.top, BIG[id].low(c));
const popFolds = () => { const a = POP.top, b = a + POP.mid / 2; return fold(`M0 ${a}H190M0 ${b}H190`, 0.6) + [[a, '① 뒤로'], [b, '② 앞으로']].map(([y, t]) => small(190, +y - 1.6, String(t), 3.6, 'end')).join(''); };

/* ───────── 들여다보는 종이 극장 ───────── */
export const PEEP = {W: 160, H: 112, seg: 13, n: 7};
const BOX = 'M14 10H146V104H14Z';
const weed = (x: number, h: number, c: string) => shape(`M${x - 6} 105C${x - 18} ${105 - h * 0.35} ${x + 6} ${105 - h * 0.6} ${x} ${105 - h}C${x + 17} ${105 - h * 0.55} ${x - 3} ${105 - h * 0.35} ${x + 8} 105Z`, c, 1);
const fish = (x: number, y: number, s: number, c: string, c2: string) => at(x, y, shape('M12 0L25 -10V10Z', c2, 1 / s) + shape(ellPath(0, 0, 16, 10.5), c, 1 / s) + stroke('M-5 -9Q1 0 -5 9', 0.8 / s) + dot(-9, -2, 1.7), s);
const string = (x: number, y: number) => shape(boxPath(x - 1.5, 9, 3, y - 9), '#fff', 0.8);
const tuft = (x: number, w: number, h: number, c: string) => shape(poly([[x, 105], ...range(5).flatMap(i => [[x + (w * (i + 0.5)) / 5, 105 - h * (i % 2 ? 1 : 0.7)], [x + (w * (i + 1)) / 5, i < 4 ? 101 : 105]] as Pt[])]), c, 1);
const shroom = (x: number, y: number, s: number, c: boolean) => at(x, y, shape('M-5 0V-13H5V0Z', k(c, C.cream), 1) + shape('M-14 -12C-14 -30 14 -30 14 -12Z', k(c, C.red), 1) + shape(ellPath(-5, -18, 2.4), '#fff', 0.8) + shape(ellPath(5, -20, 2), '#fff', 0.8), s);
interface Layer { hole: string; bg: string; art: Part }
const STAGES: Record<string, {name: string; layers: Layer[]}> = {
  sea: {name: '바닷속', layers: [
    {hole: ellPath(80, 56, 60, 43), bg: '#3B79B8', art: c => [[12, 14, 5], [148, 98, 6], [150, 14, 4], [22, 100, 3.5], [10, 88, 3]].map(([x, y, r]) => shape(ellPath(x, y, r), k(c, '#CFEAFB'), 0.9)).join('') + star(146, 80, 7, k(c, C.orange)) + star(13, 42, 6, k(c, C.yellow))},
    {hole: BOX, bg: '#4A90C9', art: c => weed(28, 66, k(c, C.green)) + weed(44, 42, k(c, C.teal)) + weed(134, 74, k(c, C.green)) + shape('M92 105V88Q84 88 84 78Q90 74 93 80V68Q98 62 102 68V80Q106 74 112 78Q112 88 103 90V105Z', k(c, C.pink), 1) + shape('M58 105Q72 88 88 105Z', k(c, C.yellow), 1)},
    {hole: BOX, bg: '#5FA8DA', art: c => string(50, 34) + fish(50, 44, 1.05, k(c, C.orange), k(c, C.yellow)) + string(112, 28) + shape('M96 46C96 22 128 22 128 46Z', k(c, C.purple), 1) + stroke('M101 46Q97 56 102 66M108 46Q112 56 107 68M116 46Q112 56 117 68M123 46Q127 56 122 66', 1.6, c ? C.purple : INK) + shape('M14 105C24 84 52 82 62 105Z', k(c, '#A9B1BD'), 1)},
    {hole: '', bg: '#8CCBEF', art: c => stroke('M30 0L18 60M66 0L60 48M104 0L112 44M136 0L150 58', 0.8, c ? '#CFEAFB' : '#AEB6C2') + shape('M34 66C34 40 72 34 98 44C112 50 120 58 128 48C122 42 122 34 126 32C134 32 138 38 140 42C144 38 150 38 154 42C152 54 142 56 136 56C132 82 104 90 76 88C50 88 34 82 34 66Z', k(c, C.navy), 1.1) + shape('M36 72C48 78 70 78 84 74C84 84 78 88 72 88C52 88 40 82 36 72Z', k(c, '#E8F1FB'), 0.9) + eye(54, 62, 3.4) + stroke('M72 40Q70 26 62 24M72 40Q74 26 82 24', 1.1) + shape('M0 112V104Q20 96 40 104T80 104T120 104T160 104V112Z', k(c, C.yellow), 0.9)}]},
  forest: {name: '숲속', layers: [
    {hole: 'M28 104V62C28 8 132 8 132 62V104Z', bg: '#4C9A5E', art: c => [[14, 15], [35, 12], [57, 11], [103, 11], [125, 12], [146, 15], [13, 38], [147, 38]].map(([x, y], i) => shape(ellPath(x, y, 10, 7, i * 40), k(c, i % 2 ? '#7CC86A' : C.green), 0.9)).join('') + stroke('M8 52V104M18 56V104M142 56V104M152 52V104', 0.9) + shroom(18, 108, 0.75, c) + shroom(143, 108, 0.6, c)},
    {hole: BOX, bg: '#6BB36B', art: c => at(56, 73, animal('rabbit', {color: c, body: true, sw: 1.9}), 0.4, 0) + tuft(18, 26, 24, k(c, '#A6D155')) + tuft(76, 34, 18, k(c, '#A6D155')) + shroom(126, 106, 1.25, c)},
    {hole: BOX, bg: '#93C97C', art: c => [[36, 9], [118, 11]].map(([x, w]) => shape(`M${x - w} 105Q${x - w * 0.5} 80 ${x - w * 0.6} 9H${x + w * 0.6}Q${x + w * 0.5} 80 ${x + w} 105Z`, k(c, C.brown), 1) + stroke(`M${x - 1} 30Q${x + 3} 36 ${x - 1} 42M${x + 1} 60Q${x - 3} 68 ${x + 1} 76`, 0.9)).join('') + shape('M40 44Q58 30 66 42Q56 50 40 50Z', k(c, C.green), 1) + at(92, 82, animal('fox', {color: c, sw: 2}), 0.48) + tuft(76, 32, 14, k(c, '#A6D155'))},
    {hole: '', bg: '#BFE3F7', art: c => shape(ellPath(118, 28, 13), k(c, C.yellow), 1) + shape('M0 88L38 34L68 74L92 46L160 98V112H0Z', k(c, '#8FBF9A'), 1) + shape('M38 34L28 48L38 45L47 47Z', '#fff', 0.9) + shape('M0 112V94C50 80 110 102 160 88V112Z', k(c, '#A6D155'), 1) + shape(boxPath(68, 78, 22, 17), k(c, C.cream), 1) + shape('M64 79L79 65L94 79Z', k(c, C.red), 1) + shape(boxPath(76, 85, 7, 10), k(c, C.brown), 0.9) + shape('M20 24Q18 16 27 16Q32 9 39 16Q48 15 46 24Z', '#fff', 0.9)}]},
  space: {name: '우주', layers: [
    {hole: 'M42 12H118Q142 12 142 34V80Q142 100 118 100H42Q18 100 18 80V34Q18 12 42 12Z', bg: '#C9D0DA', art: c => [[8, 9], [152, 9], [8, 103], [152, 103], [8, 56], [152, 56]].map(([x, y]) => shape(ellPath(x, y, 3), k(c, '#8D97A8'), 0.9)).join('') + [58, 80, 102].map((x, i) => shape(ellPath(x, 106, 3), k(c, [C.red, C.yellow, C.green][i]), 0.9)).join('')},
    {hole: BOX, bg: C.navy, art: c => shape('M14 105V92Q46 76 80 88T146 84V105Z', k(c, '#C9CED6'), 1) + [[40, 95, 7], [112, 95, 8], [84, 98, 4]].map(([x, y, r]) => shape(ellPath(x, y, r, r * 0.4), k(c, '#A9B1BD'), 0.9)).join('') + at(58, 62, shape('M-10 8H10V26H-10ZM-9 26H-2V34H-9ZM2 26H9V34H2ZM-10 10L-18 20L-13 23L-8 18M10 10L20 2L16 -2L8 8', '#fff', 1) + shape(ellPath(0, -3, 12), '#fff', 1) + shape(ellPath(0, -3, 8.5, 7), k(c, C.sky), 1) + stroke('M-3 -4V-3M3 -4V-3M-3 0Q0 2.4 3 0', 1.2)) + stroke('M116 90V48', 1.6) + shape('M116 48H138L132 56L138 64H116Z', k(c, C.red), 1)},
    {hole: BOX, bg: '#4A5C9B', art: c => string(48, 26) + shape(ellPath(48, 40, 15), k(c, C.orange), 1) + stroke('M34 36Q48 42 62 36M35 46Q48 51 61 46', 0.9) + shape('M28 46C16 54 24 56 48 48C74 38 78 28 66 31L62 34C68 34 62 40 47 44C34 48 28 48 33 45Z', k(c, C.yellow), 1) + string(114, 40) + star(114, 52, 14, k(c, C.yellow), 1) + string(86, 18) + shape(ellPath(86, 24, 7), k(c, C.teal), 1) + shape(ellPath(126, 90, 22, 15), k(c, C.purple), 1)},
    {hole: '', bg: '#2C3A6B', art: c => [[16, 16], [28, 92], [134, 20], [146, 66], [24, 52], [100, 100], [66, 12], [120, 92]].map(([x, y], i) => star(x, y, i % 3 ? 3.5 : 5.5, k(c, i % 2 ? C.yellow : '#fff'), 0.7)).join('') + stroke('M112 50C112 42 100 42 100 51C100 63 122 64 124 48C126 30 94 28 90 50C87 72 126 78 134 54', 1.8, c ? C.pink : INK) + at(56, 58, shape('M0 -30C12 -18 13 0 10 14H-10C-13 0 -12 -18 0 -30Z', '#fff', 1) + shape('M0 -30C5 -25 8 -19 10 -13H-10C-8 -19 -5 -25 0 -30Z', k(c, C.red), 1) + shape(ellPath(0, -3, 4.5), k(c, C.sky), 1) + shape('M-11 4L-20 18L-10 14ZM11 4L20 18L10 14Z', k(c, C.red), 1) + shape('M-6 14L0 30L6 14Z', k(c, C.orange), 1), 1, 32)}]},
  blank: {name: '내 무대', layers: [{hole: ellPath(80, 56, 60, 43), bg: '#fff', art: () => ''}, {hole: 'M14 10H146V72Q128 56 112 74T78 78T44 70T14 80Z', bg: '#fff', art: () => ''}, {hole: 'M14 10H146V88Q120 78 96 88T50 84T14 90Z', bg: '#fff', art: () => ''}, {hole: '', bg: '#fff', art: () => ''}]},
};
const FACE = boxPath(0, 0, PEEP.W, PEEP.H);
const layer = (id: string, i: number, mode: 'color' | 'line' | 'sheet') => { const l = STAGES[id].layers[i], c = mode === 'color';
  return (mode === 'sheet' && l.hole ? shape(l.hole, '#C9CED6', 0.9) : '') + shape(FACE + l.hole, c && id !== 'blank' ? l.bg : '#fff', 1, INK, 'fill-rule="evenodd"') + l.art(c); };
/** 뒤에서 앞으로 비스듬히 겹친 모습. upto장까지 붙여요 */
const theater = (id: string, c: boolean, gap = 15, from = 0) => range(4 - from).map(j => { const i = 3 - j, x = i * gap, y = -i * gap * 0.62;
  return at(x, y, layer(id, i, c ? 'color' : 'line')) + (i > from ? [0, PEEP.W].map(e => shape(`M${f(x + e)} ${f(y)}L${f(x + e - gap * 0.2)} ${f(y + gap * 0.5)}L${f(x + e - gap)} ${f(y + gap * 0.62)}V${f(y + gap * 0.62 + PEEP.H)}L${f(x + e - gap * 0.2)} ${f(y + gap * 0.5 + PEEP.H)}L${f(x + e)} ${f(y + PEEP.H)}Z`, c ? '#E9DFC8' : '#F2F4F8', 0.8)).join('') : ''); }).join('');
const accordion = () => { const {H, seg, n} = PEEP; return range(n).filter(i => i % 2 === 0).map(i => glue(boxPath(i * seg, 0, seg, H)) + label(i * seg + seg / 2, H / 2 + 2, '①②③④'[i / 2], 7)).join('') + cut(boxPath(0, 0, n * seg, H)) + range(n - 1).map(i => fold(`M${(i + 1) * seg} 0V${H}`)).join(''); };

/* ───────── 비스듬히 보면 보이는 비밀 그림 ───────── */
/** 눈은 종이 아래쪽에서 300 떨어진, 154 높이에 있어요. 그 눈에 90×66 네모로 보이게 바닥에 늘여요 */
export const EYE = {D: 300, H: 154, w: 90, h: 66};
export const stretch = ([x, z]: Pt, s = 1): Pt => { const m = EYE.H / (EYE.H - z); return [x * m * s, -EYE.D * (m - 1) * s]; };
type Bit = [Pt[], string, number?];
const oval = (x: number, y: number, rx: number, ry = rx) => range(48).map(i => { const a = (i * Math.PI) / 24; return [x + rx * Math.cos(a), y + ry * Math.sin(a)] as Pt; });
const dense = (p: Pt[], closed = true): Pt[] => p.flatMap((a, i) => { const b = p[(i + 1) % p.length]; if (!closed && i === p.length - 1) return [a]; const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)); return range(n).map(j => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n] as Pt); });
/** x는 -45~45, y는 바닥 0에서 위로 66 */
const SECRETS: Record<string, {name: string; bits: Bit[]}> = {
  cat: {name: '고양이', bits: [[[[-32, 34], [-31, 65], [-8, 53]], C.orange], [[[32, 34], [31, 65], [8, 53]], C.orange], [oval(0, 29, 37, 28), C.orange], [oval(-14, 33, 5.5, 7), INK], [oval(14, 33, 5.5, 7), INK], [oval(-12.4, 36, 1.8), '#fff'], [oval(15.6, 36, 1.8), '#fff'], [[[-4, 24], [4, 24], [0, 19]], C.red], [flat('M-12 15C-10 8 -1 8 0 16C1 8 10 8 12 15'), '', 1], [[[22, 22], [42, 26]], '', 1], [[[22, 17], [42, 15]], '', 1], [[[-22, 22], [-42, 26]], '', 1], [[[-22, 17], [-42, 15]], '', 1]]},
  fish: {name: '물고기', bits: [[[[24, 33], [44, 54], [40, 33], [44, 12]], C.yellow], [flat('M-18 52C-8 66 8 64 14 48'), C.yellow], [oval(-8, 32, 36, 23), C.blue], [flat('M-20 52C-10 40 -10 24 -20 12'), '', 1], [oval(-28, 38, 5), '#fff'], [oval(-29, 38, 2.2), INK], [flat('M-42 24C-36 22 -32 24 -30 27'), '', 1], [oval(4, 38, 5), C.sky], [oval(12, 26, 5), C.sky], [oval(-2, 22, 5), C.sky]]},
  smile: {name: '웃는 얼굴', bits: [[oval(0, 33, 32), C.yellow], [oval(-12, 42, 4, 7), INK], [oval(12, 42, 4, 7), INK], [flat('M-20 28C-16 6 16 6 20 28C8 24 -8 24 -20 28'), DARK], [oval(-25, 31, 4), C.pink], [oval(25, 31, 4), C.pink]]},
  car: {name: '자동차', bits: [[flat('M-44 12V26C-44 32 -36 34 -30 35L-20 52C-18 55 14 55 17 52L29 35C38 34 44 32 44 24V12Z'), C.red], [[[-23, 36], [-15, 49], [-3, 49], [-3, 36]], C.sky], [[[2, 36], [2, 49], [14, 49], [22, 36]], C.sky], [oval(-24, 12, 10), INK], [oval(24, 12, 10), INK], [oval(-24, 12, 4.5), '#fff'], [oval(24, 12, 4.5), '#fff'], [oval(39, 26, 3), C.yellow], [[[-2, 28], [6, 28]], '', 1]]},
};
/** long이면 바닥에 늘인 그림, 아니면 눈에 보이는 그림. 둘 다 아래쪽 가운데가 (0,0)이에요 */
const secret = (id: string, c: boolean, long: boolean, sw = 1) => SECRETS[id].bits.map(([p, col, open]) => { const q = dense(p, !open).map(z => (long ? stretch(z) : [z[0], -z[1]] as Pt)), d = poly(q, !open); return open ? stroke(d, sw) : shape(d, col === INK ? INK : c ? col : '#fff', sw); }).join('');
const mesh = (long: boolean, s = 1, sw = 0.5, names = true) => { const p = (x: number, z: number) => (long ? stretch([x, z], s) : [x * s, -z * s] as Pt), {w, h} = EYE;
  return stroke(range(9).map(i => { const x = -w / 2 + (w * i) / 8; return poly([p(x, 0), p(x, h)], false); }).join('') + range(7).map(i => { const z = (h * i) / 6; return poly([p(-w / 2, z), p(w / 2, z)], false); }).join(''), sw, GUIDE) + (!names ? '' : 'ABCDEFGH'.split('').map((t, i) => { const [x, y] = p(-w / 2 + (w * (i + 0.5)) / 8, 0); return small(x, y + 5, t, 4, 'middle'); }).join('') + range(6).map(i => { const a = p(-w / 2, (h * i) / 6), b = p(-w / 2, (h * (i + 1)) / 6); return small((a[0] + b[0]) / 2 - 3, (a[1] + b[1]) / 2 + 1.5, String(6 - i), 4, 'end'); }).join('')); };
const frame = (long: boolean) => { const {w, h} = EYE, q: Pt[] = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]]; return poly(q.map(z => (long ? stretch(z) : [z[0], -z[1]] as Pt))); };
const looker = (x: number, y: number, s = 1) => at(x, y, shape('M-9 0Q0 -9 9 0Q0 9 -9 0Z', '#fff', 0.9) + dot(0, 0, 3.6) + stroke('M-7 -6L-9 -9M0 -8V-11.5M7 -6L9 -9', 0.8), s);

/* ───────── 거꾸로 보면 다른 얼굴 ───────── */
/** 가운데가 (0,0). 위쪽 것은 거꾸로 보면 다른 얼굴의 아래쪽이 돼요 */
const HEADS: Record<string, {name: string; who: [string, string]; art: Part}> = {
  king: {name: '왕과 요리사', who: ['왕', '요리사'], art: c =>
    shape('M-50 -44L-60 -100L-32 -74L-18 -106L0 -76L18 -106L32 -74L60 -100L50 -44Z', k(c, C.yellow), 1.4) + [-60, -18, 18, 60].map((x, i) => shape(ellPath(x, i % 3 ? -106 : -100, 4.5), k(c, C.red), 1.1)).join('')
    + shape('M-50 44C-74 44 -78 74 -58 80C-56 102 -28 108 -18 96C-8 110 14 110 22 96C34 106 58 100 58 80C78 74 74 44 50 44Z', k(c, '#F2F4F8'), 1.4)
    + shape(ellPath(-56, 0, 8, 13), k(c, C.cream), 1.3) + shape(ellPath(56, 0, 8, 13), k(c, C.cream), 1.3) + shape('M-54 -46C-58 -20 -58 20 -54 46C-20 58 20 58 54 46C58 20 58 -20 54 -46C20 -58 -20 -58 -54 -46Z', k(c, C.cream), 1.4)
    + eye(-22, 0, 9) + eye(22, 0, 9) + stroke('M-34 -14Q-22 -21 -11 -14M34 -14Q22 -21 11 -14M-34 14Q-22 21 -11 14M34 14Q22 21 11 14', 2) + stroke('M-8 13Q0 24 8 13M-8 -13Q0 -24 8 -13', 1.6) + shape('M-20 32Q0 40 20 32Q12 47 0 47T-20 32Z', k(c, C.red), 1.3) + shape('M-20 -32Q0 -40 20 -32Q12 -47 0 -47T-20 -32Z', k(c, C.red), 1.3)},
  mood: {name: '웃음과 화남', who: ['웃는 얼굴', '화난 얼굴'], art: c =>
    shape('M-56 -30C-74 -52 -62 -84 -42 -80C-38 -104 -10 -108 0 -92C10 -108 38 -104 42 -80C62 -84 74 -52 56 -30Z', k(c, C.brown), 1.4) + shape('M-52 34L-62 62L-44 60L-40 90L-22 74L0 104L22 74L40 90L44 60L62 62L52 34Z', k(c, C.red), 1.4)
    + shape(ellPath(-58, 0, 8, 12), k(c, '#F9CFA5'), 1.3) + shape(ellPath(58, 0, 8, 12), k(c, '#F9CFA5'), 1.3) + shape(ellPath(0, 0, 57, 62), k(c, '#F9CFA5'), 1.4)
    + eye(-22, 0, 9) + eye(22, 0, 9) + stroke('M-33 -17Q-22 -26 -11 -18M33 -17Q22 -26 11 -18', 2.2) + stroke('M-35 21L-10 13M35 21L10 13', 3) + stroke('M-6 -14Q0 -21 6 -14', 1.5) + stroke('M-6 14Q0 22 6 14', 1.5) + shape('M-26 33Q0 40 26 33Q16 54 0 54T-26 33Z', k(c, DARK), 1.3) + stroke('M-22 -44Q0 -32 22 -44', 2.4)},
};
const own = () => shape(ellPath(0, 0, 57, 62), '#fff', 0.9) + eye(-22, 0, 9) + eye(22, 0, 9);
const headArt = (o: Opts, c: boolean) => HEADS[o.who].art(c);

/* ───────── 그림자 인형극 ───────── */
const CAST: Record<string, string[]> = {hill: ['tiger', 'rabbit', 'bear', 'fox'], town: ['cat', 'pig', 'panda', 'frog']};
/** 그림자만 봐도 누구인지 알 수 있게 더하는 꼬리, 그리고 빛이 새는 구멍 */
const TAIL: Record<string, string> = {tiger: 'M18 70C42 80 50 62 43 46C52 40 61 64 50 79C42 88 24 86 18 80Z', fox: 'M16 58C38 58 42 50 52 36C64 62 48 84 18 74Z', cat: 'M18 72C38 76 36 56 44 49C53 43 60 54 51 58C47 68 48 86 18 81Z', pig: 'M10 58L22 58C34 62 32 48 40 48C50 50 44 74 22 70L10 70Z'};
const LIGHT: Record<string, string> = {tiger: 'M-10 -28H10L7 -23H-7ZM-8 -20H8L5 -15H-5ZM-20 40L-8 43L-20 47ZM20 40L8 43L20 47ZM-22 54L-9 57L-22 61ZM22 54L9 57L22 61Z', bear: ellPath(0, 58, 11, 13), panda: ellPath(0, 58, 14, 8), fox: 'M-8 40H8L0 62Z', rabbit: ellPath(-15, -50, 3, 13, -8) + ellPath(15, -50, 3, 13, 8), pig: ellPath(0, 60, 5)};
/** 겹친 부분의 안쪽 선은 감추고 바깥 선만 남겨요. 도는 방향이 다른 조각이 섞여 있어 하나씩 칠해요 */
const outline = (d: string, fill: string, sw: number) => (fill === '#fff' ? stroke(d, sw * 2) : '') + d.split(/(?=M)/).map(q => shape(q, fill, fill === '#fff' ? 0 : 0.6, fill === '#fff' ? 'none' : fill)).join('');
const shade = (a: string, fill: string, hole: string, sw = 1.2) => outline(animalOutline(a, true) + (TAIL[a] ?? ''), fill, sw) + (LIGHT[a] ? shape(LIGHT[a], hole, fill === '#fff' ? 0.9 : 0) : '') + [-1, 1].map(m => shape(ellPath(m * eyeX(a), eyeY(a) + (a === 'frog' ? 0 : 1), 4.4), hole, fill === '#fff' ? 0.9 : 0)).join('') + shape(`M-10 13H10Q7 ${22} 0 22T-10 13Z`, hole, fill === '#fff' ? 0.9 : 0);
const PROPS: [string, string, string, number][] = [
  ['나무', 'M-7 44V14C-34 18 -40 -10 -22 -18C-24 -42 22 -44 22 -18C40 -10 34 18 7 14V44Z', ellPath(-10, -10, 5) + ellPath(10, -16, 5) + ellPath(12, 2, 4), 1], ['집', 'M-28 44V0H-38L0 -36L38 0H28V44Z', boxPath(-18, 8, 13, 13) + boxPath(5, 8, 13, 13), 1],
  ['달', 'M10 -36C-30 -40 -44 20 -4 38C12 44 28 34 32 24C-2 26 -10 -14 10 -36Z', ellPath(-14, -2, 4), 1], ['구름', 'M-34 20C-52 14 -40 -12 -24 -6C-20 -30 14 -30 18 -10C40 -16 48 16 30 20Z', '', 1],
  ['산', 'M-44 40L-14 -30L4 2L16 -14L44 40Z', 'M-14 -18L-20 -4L-14 -7L-8 -4Z', 1], ['별', poly(range(10).map(i => polar(0, 0, i % 2 ? 15 : 34, (i * Math.PI) / 5))), ellPath(0, 0, 6), 1],
];
const showtime = (o: Opts) => { const [a, b] = CAST[o.set]; return shape('M4 10H96V84H4Z', '#5B3A2E', 0.8) + shape('M12 18H88V72H12Z', '#FFE9A8', 0.8) + at(26, 48, shape(PROPS[0][1], '#3A3F47', 0, 'none') + shape(PROPS[0][2], '#FFE9A8', 0, 'none'), 0.5) + at(76, 30, shape(PROPS[2][1], '#3A3F47', 0, 'none') + shape(PROPS[2][2], '#FFE9A8', 0, 'none'), 0.22)
  + at(46, 43, shade(a, INK, '#FFE9A8'), 0.29) + at(70, 46, shade(b, INK, '#FFE9A8'), 0.25) + stroke('M46 68V92M70 68V92', 1.2, C.brown) + stroke('M12 72H88', 1) + shape('M4 10H96V18Q90 24 84 18Q78 24 72 18Q66 24 60 18Q54 24 48 18Q42 24 36 18Q30 24 24 18Q18 24 12 18Q8 24 4 18Z', C.red, 0.7); };

export const WONDER: Activity[] = [
  {
    id: 'surprise', name: '쭉 펴면 깜짝 그림', kind: 'make', grades: [0, 1, 3], minutes: 30,
    intro: '접었을 때는 얌전한데, 쭉 펴면 깜짝 놀랄 장면이 나타나요.',
    materials: ['학습지 2장', '색연필이나 사인펜'], standards: ['4미02-01', '4미02-04', '4미01-02'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(BIG).map(([i, b]) => [i, b.name])}],
    example: o => at(0, 34, closed(o.pic, true), 0.22) + arrow(40, 50, 47, 50) + at(42, 8, opened(o.pic, true), 0.315) + small(21, 74, '접으면', 4.6, 'middle') + small(72, 95, '펴면', 4.6, 'middle'),
    sheets: o => [
      {title: '쭉 펴면 깜짝 그림', note: '먼저 색칠하고, 위 점선은 뒤로, 아래 점선은 앞으로 접어요. 위아래를 잡고 당기면 깜짝!', nameOnly: true, body: opened(o.pic, false) + popFolds() + (o.pic === 'monster' ? small(95, 172, '괴물은 무엇을 먹었을까요? 가득 그려 주세요.', 4.4, 'middle') : '')},
      {title: '내가 만든 깜짝 그림', note: '먼저 두 점선을 접어요. 접은 채로 얼굴을 그린 다음, 쭉 펴서 숨은 그림을 그려요.', nameOnly: true, body: shape(boxPath(4, 0, 182, POP.top + POP.mid + POP.low), '#fff', 0.7) + popFolds() + [POP.top, POP.top + POP.mid].map(y => [40, 150].map(x => stroke(`M${x} ${y - 4}V${y + 4}`, 1.4)).join('')).join('') + small(95, POP.top - 26, '접은 채로 얼굴 위쪽을 그려요', 4.6, 'middle') + small(95, POP.top + 34, '펴면 나타나는 비밀을 그려요', 4.6, 'middle') + small(95, POP.top + POP.mid + 26, '접은 채로 얼굴 아래쪽을 그려요', 4.6, 'middle')}],
    steps: [
      {text: '그림을 먼저 색칠해요. 입속도 잊지 마세요.', art: o => at(18, 2, opened(o.pic, false), 0.21) + crayon(56, 34, C.red, -30)},
      {text: '위 점선을 뒤로 접어요.', art: () => shape('M26 8H54V24H26Z', '#fff', 0.8) + shape('M26 24H54L58 14H30Z', C.gray, 0.8) + stroke('M26 24H54', 1.4, C.red) + arrow(64, 34, 62, 14, 0.4)},
      {text: '아래 점선을 앞으로 접어 내려요. 옆에서 보면 Z 모양이에요.', art: () => stroke('M18 6V26L46 12L46 46', 1.6) + label(12, 28, '①', 6) + label(52, 13, '②', 6) + small(64, 32, '옆모습', 4.4, 'middle')},
      {text: '위아래를 잡고 천천히 당겨 펴요.', art: o => at(6, 12, closed(o.pic, true), 0.13) + arrow(33, 22, 41, 22) + at(44, 2, opened(o.pic, true), 0.21)},
    ],
    mine: '작은 선물 상자를 펴면 무엇이 나올까요? 짧은 기차가 길어지거나 작은 집이 높은 탑이 되는 그림도 만들어 보세요.',
    guide: {goal: '접으면 이어지고 펴면 달라지는 그림의 원리를 알고, 보는 사람을 놀라게 할 장면을 떠올려요.',
      flow: [['5분', '접은 그림을 먼저 보여 주고, 펴면 무엇이 나올지 맞혀 봐요.'], ['10분', '첫 장을 색칠하고 접어요.'], ['12분', '둘째 장에 나만의 깜짝 그림을 그려요.'], ['3분', '친구 앞에서 펴 보이며 놀라게 해요.']],
      ask: ['접었을 때와 폈을 때 무엇이 달라졌나요?', '위와 아래 그림이 이어지려면 선이 어디에서 만나야 할까요?', '어떤 장면이 나오면 가장 놀랄까요?'],
      easier: '접는 일은 어른이 도와주고, 아이는 색칠과 펴기를 맡아요.', harder: '접은 모습과 편 모습이 서로 반대되는 뜻을 갖게 해요. (배고픔과 배부름, 씨앗과 나무)', look: '펴기 전과 후의 변화를 생각하며 숨은 장면을 꾸몄는지 살펴봐요.', home: '생일 카드로 만들어 보세요. 펴면 “축하해!”가 나오게 하면 받는 사람이 두 번 웃어요.'},
  },
  {
    id: 'peep', name: '들여다보는 종이 극장', kind: 'make', grades: [3, 5], minutes: 80,
    intro: '그림 네 장을 앞뒤로 세우면, 납작한 종이 속에 깊은 세상이 생겨요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 3장', '색연필', '가위나 안전 칼', '풀'], standards: ['6미02-03', '6미02-04', '4미02-05', '6미02-05'],
    options: [{id: 'set', label: '무대', choices: Object.entries(STAGES).map(([i, s]) => [i, s.name])}],
    example: o => at(3, 34, theater(o.set, true), 0.46),
    safety: '안쪽을 오릴 때는 가운데를 살짝 접어 가위집을 낸 다음, 구멍으로 가위를 넣어 잘라요. 안전 칼은 어른과 함께 써요.',
    sheets: o => [[0, 1], [2, 3]].map((p, j) => ({title: `종이 극장 장면 ${j ? '③④' : '①②'}`, note: '색칠한 다음 바깥 선을 오리고, 회색 곳을 잘라 내요. 회색 위로 나온 그림은 남겨요.', body: p.map((i, q) => at(15, q * 120, layer(o.set, i, 'sheet')) + label(7, q * 120 + 8, '①②③④'[i], 8) + (o.set === 'blank' && i === 3 ? small(95, q * 120 + 58, '맨 뒤 배경을 그려요', 5, 'middle') : '')).join('') + legend(50, 243, ['cut', 'waste'])}))
      .concat([{title: '종이 극장 옆면', note: '두 장을 오려 병풍처럼 번갈아 접어요. 회색 칸에 풀칠해 같은 번호의 장면을 붙여요.', body: [0, 1].map(i => at(52, i * 120, accordion()) + small(46, i * 120 + 58, i ? '오른쪽' : '왼쪽', 4.4, 'end')).join('') + legend(48, 243, ['cut', 'fold', 'glue'])}]),
    steps: [
      {text: '장면 네 장을 색칠해요. 뒤쪽일수록 연하게 칠하면 더 깊어 보여요.', art: o => at(5, 10, layer(o.set, 1, 'color'), 0.4) + crayon(60, 38, C.blue, -40)},
      {text: '바깥을 오리고 회색 곳을 잘라 내요.', art: o => at(6, 8, layer(o.set, 0, 'sheet'), 0.4) + scissors(60, 30, 200)},
      {text: '옆면 두 장을 병풍처럼 접어요.', art: () => range(6).map(i => shape(poly([[12 + i * 9, i % 2 ? 16 : 10], [21 + i * 9, i % 2 ? 10 : 16], [21 + i * 9, i % 2 ? 42 : 48], [12 + i * 9, i % 2 ? 48 : 42]]), i % 2 ? '#fff' : '#E3E6EB', 0.8)).join('')},
      {text: '옆면의 ④ 칸에 맨 뒤 장면을 붙여요. 다음은 ③, ②, ①이에요.', art: o => at(10, 20, theater(o.set, true, 18, 2), 0.28)},
      {text: '앞에서 들여다봐요. 옆면을 늘였다 줄였다 해 봐요.', art: o => at(6, 20, theater(o.set, true), 0.28)},
    ],
    mine: '장면 사이에 작은 인물을 더 붙여 보세요. 뒤쪽 벽에 구멍을 내고 손전등을 비추면 밤이 와요.',
    guide: {goal: '앞, 가운데, 뒤로 장면을 나누어 겹치고, 크기와 색의 진하기로 깊이를 나타내요.',
      flow: [['10분', '창밖을 보며 가까운 것과 먼 것을 나누어 말해요.'], ['30분', '네 장면을 색칠해요.'], ['20분', '오리고 안쪽을 잘라 내요.'], ['15분', '옆면을 접어 차례대로 붙여요.'], ['5분', '서로의 극장을 들여다보고 이야기를 나눠요.']],
      ask: ['맨 앞에는 무엇이 있어야 들여다보는 느낌이 날까요?', '먼 것은 어떤 색으로 칠하면 좋을까요?', '장면 사이를 넓히면 느낌이 어떻게 달라지나요?'],
      easier: '두 장면(①과 ④)만으로 만들거나, 회색 곳을 어른이 미리 잘라 줘요.', harder: '‘내 무대’를 골라 책에서 읽은 한 장면을 네 겹으로 나누어 그려요.', look: '앞뒤 장면이 가려지고 드러나는 것을 생각하며 자리를 정했는지 살펴봐요.', home: '다 만든 극장을 책꽂이에 두고, 빈 과자 상자를 겉에 씌우면 오래 보관할 수 있어요.'},
  },
  {
    id: 'anamo', name: '비스듬히 보면 보이는 비밀 그림', kind: 'draw', grades: [3, 5], minutes: 45,
    intro: '이상하게 늘어난 그림이 낮은 곳에서 보면 똑바로 서요.',
    materials: ['학습지 2장', '색연필', '연필', '지우개'], standards: ['6미02-05', '6미01-01', '4미01-03'],
    options: [{id: 'pic', label: '숨은 그림', choices: Object.entries(SECRETS).map(([i, s]) => [i, s.name])}],
    example: o => at(27, 88, shape(frame(true), '#fff', 2) + secret(o.pic, true, true, 2.2), 0.33) + looker(27, 95, 0.75) + arrow(54, 50, 61, 50) + at(81, 63, shape(frame(false), '#fff', 1.2) + secret(o.pic, true, false, 1.3), 0.4) + small(27, 7, '위에서 보면', 4.4, 'middle') + small(81, 73, '낮게 보면', 4.4, 'middle'),
    sheets: o => [
      {title: '비스듬히 보면 보이는 비밀 그림', note: '색칠한 다음 종이를 책상에 펴요. 눈 그림 쪽에서 두 뼘 떨어져, 한 뼘 높이로 몸을 낮춰 봐요.', body: at(95, 228, shape(frame(true), '#fff', 0.7) + secret(o.pic, false, true, 0.9)) + looker(95, 240) + small(108, 241, '이쪽에서 한쪽 눈을 감고 봐요')},
      {title: '내 비밀 그림 만들기', note: '위의 반듯한 칸에 그림을 그리고, 아래의 늘어난 칸에 같은 자리를 찾아 옮겨 그려요.', body: at(95, 57, mesh(false, 0.84)) + at(95, 230, mesh(true, 0.73)) + looker(95, 246, 0.7) + small(6, 8, '① 먼저 여기에') + small(6, 80, '② 옮겨 그리기')}],
    steps: [
      {text: '늘어난 그림을 색칠해요.', art: o => at(34, 54, shape(frame(true), '#fff', 2.4) + secret(o.pic, true, true, 2.6), 0.225) + crayon(60, 40, C.orange, -40)},
      {text: '책상에 펴고 몸을 낮춰 한쪽 눈으로 봐요. 딱 맞는 자리를 찾아요.', art: () => stroke('M4 46H76', 1.2) + shape('M36 45H72V46H36Z', INK, 0.6) + looker(12, 22, 0.8) + stroke('M18 24L36 45M18 23L72 45', 0.6, C.red, 'stroke-dasharray="2 1.6"')},
      {text: '둘째 장의 반듯한 칸에 쉬운 그림을 그려요.', art: () => at(40, 46, mesh(false, 0.62, 0.7, false)) + at(40, 46, stroke(poly(oval(0, -21, 17, 17)), 1.4, C.red))},
      {text: '한 칸씩 견주며 늘어난 칸에 옮겨요.', art: () => at(40, 51, mesh(true, 0.2, 0.6, false)) + at(40, 51, stroke(poly(oval(0, 33, 27, 27).map(p => stretch(p, 0.2))), 1.4, C.red))},
    ],
    mine: '친구에게 보내는 비밀 글자를 늘여 써 보세요. 휴대폰 카메라를 낮게 대면 읽을 수 있어요.',
    guide: {goal: '보는 자리에 따라 모양이 달라 보이는 것을 겪고, 칸을 이용해 일부러 늘인 그림을 그려요.',
      flow: [['5분', '길바닥에 길게 쓰인 글자를 떠올리며 왜 그렇게 썼는지 이야기해요.'], ['12분', '첫 장을 색칠하고 딱 맞는 자리를 찾아요.'], ['20분', '반듯한 칸에 그리고 늘어난 칸에 옮겨요.'], ['8분', '바꿔 보며 무엇이 숨었는지 맞혀요.']],
      ask: ['위에서 볼 때와 낮게 볼 때 무엇이 달라지나요?', '왜 먼 쪽을 더 크고 길게 그려야 할까요?', '길바닥 글자 말고 또 어디에 쓸 수 있을까요?'],
      easier: '하트나 동그라미처럼 선이 적은 그림을 골라 옮겨요.', harder: '두 칸을 더 잘게 나누어 얼굴이나 글자처럼 복잡한 그림에 도전해요.', look: '칸의 자리를 견주며 비율을 바꾸어 옮기는지 살펴봐요.', home: '휴대폰을 종이 아래쪽 가까이 낮게 대고 사진을 찍어 보세요. 사진 속에서는 그림이 벌떡 서 있어요.'},
  },
  {
    id: 'upside', name: '거꾸로 보면 다른 얼굴', kind: 'draw', grades: [1, 3, 5], minutes: 35,
    intro: '한 얼굴을 빙 돌리면 전혀 다른 사람이 나타나요.',
    materials: ['학습지 2장', '색연필이나 사인펜'], standards: ['6미02-01', '4미02-03', '6미03-02'],
    options: [{id: 'who', label: '얼굴', choices: Object.entries(HEADS).map(([i, h]) => [i, h.name])}],
    example: o => at(26, 47, headArt(o, true), 0.32) + at(75, 47, headArt(o, true), 0.32, 180) + label(27, 95, HEADS[o.who].who[0], 5) + label(74, 95, HEADS[o.who].who[1], 5) + arrow(44, 6, 57, 6, -0.3),
    sheets: o => [
      {title: '거꾸로 보면 다른 얼굴', note: '색칠하면서 종이를 자주 돌려 봐요. 한쪽의 모자는 다른 쪽의 수염이 돼요.', body: label(95, 6, HEADS[o.who].who[0], 6) + at(95, 122, headArt(o, false), 0.98) + g180(95, 238, HEADS[o.who].who[1])},
      {title: '내가 만든 두 얼굴', note: '눈은 두 얼굴이 함께 써요. 위에는 모자, 아래에는 수염을 그린 다음 돌려서 확인해요.', body: label(95, 6, '첫째 얼굴', 5, {weight: 500, fill: GUIDE}) + at(95, 122, own()) + g180(95, 238, '둘째 얼굴', 5) + [[14, 34, '모자나 머리카락'], [14, 214, '수염이나 턱']].map(([x, y, t]) => small(+x, +y, String(t))).join('')}],
    steps: [
      {text: '가운데 눈부터 봐요. 두 얼굴이 같은 눈을 써요.', art: () => at(40, 28, own(), 0.4)},
      {text: '위쪽에 모자나 머리카락을 그려요.', art: o => at(40, 29, headArt(o, false), 0.24) + arrow(66, 14, 54, 10)},
      {text: '종이를 거꾸로 돌려 그쪽에도 모자를 그려요. 처음 얼굴의 수염이 돼요.', art: o => at(40, 28, headArt(o, false), 0.24, 180) + arrow(64, 40, 64, 16, 0.4)},
      {text: '두 얼굴이 다 살아나게 색칠하고 이름을 지어요.', art: o => at(21, 28, headArt(o, true), 0.23) + at(59, 28, headArt(o, true), 0.23, 180)},
    ],
    mine: '낮의 나와 밤의 나, 놀 때의 나와 공부할 때의 나처럼 반대되는 두 모습을 한 얼굴에 담아 보세요.',
    guide: {goal: '같은 선이 보는 방향에 따라 다른 뜻이 되는 것을 이용해, 두 가지로 읽히는 얼굴을 그려요.',
      flow: [['5분', '완성 그림을 돌려 보며 무엇이 무엇으로 바뀌는지 찾아요.'], ['10분', '첫 장을 색칠해요.'], ['15분', '돌려 가며 나만의 두 얼굴을 그려요.'], ['5분', '친구에게 한쪽만 보여 준 다음 돌려서 놀라게 해요.']],
      ask: ['왕의 수염은 거꾸로 보면 무엇이 되나요?', '두 얼굴이 함께 쓰는 것은 무엇인가요?', '웃는 입을 뒤집으면 어떤 느낌인가요?'],
      easier: '첫 장만 색칠하고 돌려 보며 이야기를 나눠요.', harder: '사람과 동물처럼 전혀 다른 둘을 한 얼굴에 담아요.', look: '종이를 돌려 가며 두 방향을 모두 생각하는지 살펴봐요.', home: '완성한 얼굴을 문에 붙이고, 그날 기분에 맞게 돌려 걸어 보세요.'},
  },
  {
    id: 'shadow', name: '그림자 인형극', kind: 'cut', grades: [1, 3, 5], minutes: 60,
    intro: '종이를 오려 빛 앞에 세우면 벽이 무대가 돼요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 2장', '가위', '빨대나 나무젓가락', '셀로판테이프', '손전등'], standards: ['4미02-02', '4미02-05', '6미01-01', '6미03-03'],
    options: [{id: 'set', label: '배우', choices: [['hill', '호랑이, 토끼, 곰, 여우'], ['town', '고양이, 돼지, 판다, 개구리']]}],
    example: showtime,
    safety: '손전등 빛을 눈에 바로 비추지 않아요. 작은 구멍은 어른이 송곳이나 안전 칼로 뚫어 줘요.',
    sheets: o => [
      {title: '그림자 배우', note: '바깥 선을 오리고 회색 눈과 입을 뚫어요. 빛이 새어 나와 표정이 돼요.', body: CAST[o.set].map((a, i) => { const x = 47 + (i % 2) * 96, y = 60 + Math.floor(i / 2) * 110; return at(x, y, shade(a, '#fff', '#C9CED6'), 0.72) + label(x, y + 70, ANIMALS.find(q => q[0] === a)![1], 4.6, {weight: 500, fill: GUIDE}); }).join('') + legend(50, 248, ['cut', 'hole'])},
      {title: '그림자 무대', note: '배경도 오려요. 빈칸에는 이야기에 필요한 것을 테두리만 그려 오려요.', body: PROPS.map(([n, d, h], i) => { const x = 34 + (i % 3) * 61, y = 42 + Math.floor(i / 3) * 86; return at(x, y, shape(d, '#fff', 1.6) + (h ? shape(h, '#C9CED6', 1.1) : ''), 0.72) + small(x, y + 40, n, 4.4, 'middle'); }).join('') + [0, 1].map(i => shape(boxPath(4 + i * 94, 176, 88, 54), '#fff', 0.6, '#AEB6C2') + small(8 + i * 94, 183, i ? '내 소품' : '내 배우')).join('') + legend(50, 244, ['cut', 'hole'])}],
    steps: [
      {text: '배우를 고르고 바깥 선을 오려요.', art: o => at(32, 25, shade(CAST[o.set][0], '#fff', '#C9CED6'), 0.32) + scissors(60, 30, 190)},
      {text: '눈과 입을 뚫어 빛이 지나갈 길을 만들어요.', art: o => at(40, 25, shade(CAST[o.set][0], '#5A616C', '#FFE066'), 0.34)},
      {text: '뒷면에 빨대를 붙여 손잡이를 만들어요.', art: o => at(34, 20, shade(CAST[o.set][1], '#fff', '#fff'), 0.24) + stroke('M34 24V52', 2.4, C.orange) + shape(boxPath(28, 26, 12, 6), '#E9DFC8', 0.6)},
      {text: '불을 끄고 손전등을 켜요. 빛에 가까울수록 그림자가 커져요.', art: o => shape('M4 24H16L22 18V38L16 32H4Z', C.blue, 0.8) + shape('M22 18L74 2V54L22 38Z', '#FFF1B8', 0) + at(40, 26, shade(CAST[o.set][0], INK, '#FFF1B8'), 0.11) + at(66, 26, shade(CAST[o.set][0], '#8D97A8', '#FFF1B8'), 0.24)},
      {text: '이야기를 만들어 목소리와 함께 공연해요.', art: o => at(14, -1, showtime(o), 0.55)},
    ],
    mine: '구멍에 색 셀로판지를 붙이면 색 그림자가 생겨요. 손으로 만든 새나 늑대 그림자와 함께 출연해도 좋아요.',
    guide: {goal: '빛과 모양의 관계를 알아보고, 테두리와 구멍만으로 인물의 특징과 이야기를 나타내요.',
      flow: [['5분', '손 그림자를 만들며 크기가 언제 커지는지 찾아요.'], ['20분', '배우와 배경을 오려요.'], ['10분', '손잡이를 붙이고 빛에 비춰 봐요.'], ['10분', '모둠끼리 짧은 이야기를 정해요.'], ['15분', '돌아가며 공연하고 느낌을 나눠요.']],
      ask: ['색이 없어도 누구인지 알 수 있는 까닭은 무엇일까요?', '그림자를 크게 만들려면 어떻게 해야 하나요?', '무서운 장면은 빛을 어떻게 비추면 좋을까요?'],
      easier: '눈과 입은 뚫지 않고 바깥 선만 오려요.', harder: '팔을 따로 오려 할핀으로 이으면 움직이는 배우가 돼요.', look: '그림자로 볼 때 잘 드러나는 테두리를 생각하며 오리는지 살펴봐요.', home: '잠자리에 들기 전, 방 벽에 휴대폰 불빛을 비추어 세 장면짜리 이야기를 들려주세요.'},
  },
];
/** 거꾸로 선 글자 */
function g180(x: number, y: number, t: string, size = 6) { return `<g transform="translate(${x} ${y}) rotate(180)">${label(0, 0, t, size, size < 6 ? {weight: 500, fill: GUIDE} : {})}</g>`; }
