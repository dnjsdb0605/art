// 가지고 노는 종이 다섯 가지: 네모 종이 친구, 동서남북, 균형 잡는 새, 물고기 낚시, 공룡 뼈 맞추기
import {type Gem, type Net, k, line, net, range, small} from './move.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, label, legend, polar, poly, scissors, shape, stroke, type Activity, type Pt} from './lib.ts';

const pair = (fn: (s: 1 | -1) => string) => fn(-1) + fn(1);

/* ───────── 네모 종이 친구 ───────── */
/** 앞·옆·뒤·옆을 한 줄로 잇고, 앞면 위아래에 뚜껑과 바닥을 붙인 상자 전개도. (0,0)은 앞면 왼쪽 위예요 */
export function boxNet(w: number, h: number, d: number): Net {
  const q = (x: number, y: number, a: number, b: number): Pt[] => [[x, y], [x + a, y], [x + a, y + b], [x, y + b]], X = [0, w, w + d, 2 * w + d, 2 * w + 2 * d];
  return {faces: [q(0, 0, w, h), q(X[1], 0, d, h), q(X[2], 0, w, h), q(X[3], 0, d, h), q(0, -d, w, d), q(0, h, w, d)], folds: 5,
    tabs: [[[X[4], 0], [X[4], h]], [[0, -d], [w, -d]], [[0, -d], [0, 0]], [[w, -d], [w, 0]], [[0, h + d], [w, h + d]], [[0, h], [0, h + d]], [[w, h], [w, h + d]]]};
}
export const TOY = {head: [46, 40, 34], body: [36, 36, 26]} as const;
const box = (w: number, h: number, d: number): [number, number, number][][] => [[[0, 0, 0], [w, 0, 0], [w, h, 0], [0, h, 0]], [[0, 0, d], [w, 0, d], [w, h, d], [0, h, d]], [[0, 0, 0], [0, 0, d], [0, h, d], [0, h, 0]], [[w, 0, 0], [w, 0, d], [w, h, d], [w, h, 0]], [[0, 0, 0], [w, 0, 0], [w, 0, d], [0, 0, d]], [[0, h, 0], [w, h, 0], [w, h, d], [0, h, d]]];
export const TOYS: Record<string, Gem> = {head: {name: '머리', net: boxNet(...TOY.head), solid: box(...TOY.head), edges: 12}, body: {name: '몸', net: boxNet(...TOY.body), solid: box(...TOY.body), edges: 12}};
type Face = (c: boolean) => string;
/** 머리 앞(46×40), 머리 옆(34×40), 머리 뒤, 머리 위(46×34), 몸 앞(36×36), 몸 옆(26×36), 붙이는 것 두 가지 */
interface Pal { name: string; hue: string; top: string; face: Face; side: Face; hat: Face; chest: Face; arm: Face; extra: Face; part: [string, string] }
const eyes = (y: number, r = 3.4, dx = 11) => pair(s => dot(23 + s * dx, y, r) + dot(23 + s * dx - 1, y - 1.2, r * 0.3, '#fff'));
const PALS: Record<string, Pal> = {
  cat: {name: '고양이', hue: '#F9B45C', top: '#F9B45C', part: ['팔', '귀'], face: c => eyes(17) + pair(s => shape(ellPath(23 + s * 16, 25, 3.4, 2.4), k(c, '#FBA9A0'), 0.4) + stroke(`M${23 + s * 13} 28L${23 + s * 20} 27M${23 + s * 13} 31L${23 + s * 20} 32`, 0.7)) + shape('M20 22H26L23 25.5Z', k(c, C.red), 0.7) + stroke('M23 25.5V28Q20 32 16.5 29M23 28Q26 32 29.5 29', 0.9), side: () => stroke('M6 6L14 10M5 14L14 17M6 22L13 24', 1.4), hat: () => stroke('M17 30V20M23 32V18M29 30V20', 1.6), chest: c => shape(ellPath(18, 20, 10, 12), k(c, C.cream), 0.7) + shape('M8 1H28V5H8Z', k(c, C.red), 0.6) + shape(ellPath(18, 7, 3), k(c, C.yellow), 0.7), arm: c => shape('M0 0H12V22A6 6 0 0 1 0 22Z', k(c, '#F9B45C'), 0.9) + stroke('M4 26V23M8 26V23', 0.7), extra: c => shape('M0 18L9 0L18 18Z', k(c, '#F9B45C'), 0.9) + shape('M5 16L9 7L13 16Z', k(c, C.pink), 0.6)},
  robot: {name: '로봇', hue: '#9CC9EA', top: '#C5CDD8', part: ['팔', '안테나'], face: c => shape('M6 8H40V22H6Z', k(c, '#2F3B55'), 0.8) + pair(s => shape(ellPath(23 + s * 9, 15, 4), k(c, C.yellow), 0.8)) + shape(boxPath(13, 27, 20, 7), '#fff', 0.8) + stroke('M18 27v7M23 27v7M28 27v7', 0.7), side: c => shape(ellPath(17, 20, 9), k(c, C.orange), 0.8) + shape(ellPath(17, 20, 4), '#fff', 0.8) + [[4, 4], [30, 4], [4, 36], [30, 36]].map(([x, y]) => dot(x, y, 0.9)).join(''), hat: c => shape(ellPath(23, 17, 10), k(c, C.orange), 0.8), chest: c => shape(boxPath(6, 5, 24, 14), '#fff', 0.8) + stroke('M9 14L13 9L17 16L21 8L24 13H27', 1, c ? C.red : INK) + [10, 18, 26].map((x, i) => shape(ellPath(x, 27, 3), k(c, [C.red, C.yellow, C.green][i]), 0.8)).join(''), arm: c => shape('M1 0H11V17H1Z', k(c, '#C5CDD8'), 0.9) + stroke('M1 6H11M1 12H11', 0.6) + shape('M-2 17H14V28H9V22H3V28H-2Z', k(c, C.orange), 0.9), extra: c => shape(boxPath(7.5, 6, 3, 16), k(c, '#C5CDD8'), 0.8) + shape(ellPath(9, 4.5, 4.5), k(c, C.red), 0.9)},
  dino: {name: '아기 공룡', hue: '#8CCB72', top: '#8CCB72', part: ['팔', '뿔'], face: c => pair(s => shape(ellPath(23 + s * 10, 14, 6), '#fff', 0.8) + dot(23 + s * 9.5, 15, 3)) + dot(20, 23, 0.9) + dot(26, 23, 0.9) + shape('M8 28H38Q36 37 23 37T8 28Z', k(c, '#D9534F'), 0.8) + [11, 17, 23, 29].map(x => shape(`M${x} 28h5l-2.5 4Z`, '#fff', 0.6)).join(''), side: c => [[9, 9, 4], [24, 14, 3], [12, 25, 3.4], [26, 30, 4]].map(([x, y, r]) => shape(ellPath(x, y, r), k(c, '#5FA84A'), 0.6)).join(''), hat: c => shape(ellPath(12, 10, 4), k(c, '#5FA84A'), 0.6) + shape(ellPath(34, 22, 4), k(c, '#5FA84A'), 0.6), chest: c => shape('M6 36V14Q6 4 18 4T30 14V36Z', k(c, '#E7F3C4'), 0.8) + stroke('M7 14H29M6 21H30M6 28H30', 0.7), arm: c => shape('M0 0H12V16A6 6 0 0 1 0 16Z', k(c, '#8CCB72'), 0.9) + [2, 6, 10].map(x => shape(`M${x - 1.6} 21a1.6 2.4 0 0 1 3.2 0Z`, '#fff', 0.5)).join(''), extra: c => shape('M0 18Q4 4 9 0Q14 4 18 18Z', k(c, C.orange), 0.9)},
  blank: {name: '내가 그리기', hue: '#fff', top: '#fff', part: ['팔', '귀나 모자'], face: () => '', side: () => '', hat: () => '', chest: () => '', arm: () => shape('M0 0H12V22A6 6 0 0 1 0 22Z', '#fff', 0.9), extra: () => shape('M0 18Q0 0 9 0T18 18Z', '#fff', 0.9)},
};
const paintNet = (id: string, part: 'head' | 'body', c: boolean) => { const p = PALS[id], [w, h, d] = TOY[part]; return net(TOYS[part], 'flat', c && id !== 'blank' ? p.hue : '') + (part === 'head' ? p.face(c) + at(w, 0, p.side(c)) + at(2 * w + d, 0, p.side(c)) + at(0, -d, p.hat(c)) : p.chest(c)) + (c ? '' : (id === 'blank' ? ['앞', '옆', '뒤', '옆'] : ['', '', '뒤', '']).map((t, i) => small([w / 2, w + d / 2, 1.5 * w + d, 2 * w + 1.5 * d][i], h / 2 + 1.5, t, 4, 'middle')).join('') + small(w / 2, h + d / 2 + 1.5, '바닥', 4, 'middle')); };
/** 비스듬히 본 상자: 앞면은 그대로, 옆면과 윗면은 기울여요 */
const solid = (id: string, part: 'head' | 'body') => { const p = PALS[id === 'blank' ? 'cat' : id], [w, h, d] = TOY[part], face = (t: string, a: number, b: number, art: string, col: string, dark: string) => `<g transform="${t}">${shape(boxPath(0, 0, a, b), col, 0.9) + art}<path d="${boxPath(0, 0, a, b)}" fill="${dark}"/></g>`;
  return face(`matrix(1 0 -0.5 0.32 ${0.5 * d} ${-0.32 * d})`, w, d, part === 'head' ? p.hat(true) : '', p.top, '#fff4') + face(`matrix(0.5 -0.32 0 1 ${w} 0)`, d, h, part === 'head' ? p.side(true) : '', p.hue, '#0002') + face('translate(0 0)', w, h, part === 'head' ? p.face(true) : p.chest(true), p.hue, '#0000'); };
const pal = (id: string, lift = 0) => { const p = PALS[id === 'blank' ? 'cat' : id]; return at(11, 60 + lift, p.arm(true), 1, 14) + at(18, 58 + lift, solid(id, 'body')) + at(56, 61 + lift, p.arm(true), 1, -12) + (id === 'robot' ? at(32, -18, p.extra(true)) : pair(s => at(31 + s * 14 - 9 + 7, -14, p.extra(true)))) + at(13, 12, solid(id, 'head')); };

/* ───────── 동서남북 ───────── */
/** 종이 한 변은 4U. 네 모서리 네모에 손가락이 들어가고, 안쪽 네모의 여덟 칸이 펼쳤을 때 보여요 */
const U = 45;
const ASK: Record<string, {name: string; say: string[]}> = {
  art: {name: '그리기 미션', say: ['눈 감고|고양이|그리기', '한 줄로|집 그리기', '왼손으로|꽃 그리기', '동그라미만|써서 얼굴', '10초 만에|자동차', '세모만|써서 나무', '친구 얼굴|크게 웃게', '새로운 색|이름 짓기']},
  talk: {name: '마음 열기 질문', say: ['요즘 가장|신나는 일', '좋아하는|색과 까닭', '갖고 싶은|초능력', '고마운|사람', '나를 닮은|동물', '듣고 싶은|칭찬', '가 보고|싶은 곳', '웃음이|나는 소리']},
  mine: {name: '내가 쓰기', say: ['', '', '', '', '', '', '', '']},
};
const four = (set: string, c: boolean, sw = 0.5, words = true) => { const cols = ['#F9C5C0', '#C6DEF7', '#FFE9A8', '#C9E8CF'], P = (p: number[][]) => poly(p.map(([x, y]) => [x * U, y * U] as Pt));
  return shape(P([[0, 0], [4, 0], [4, 4], [0, 4]]), '#fff', 0) + [[0, 0], [3, 0], [3, 3], [0, 3]].map(([x, y], i) => shape(boxPath(x * U, y * U, U, U), k(c, cols[i]), sw, '#AEB6C2')).join('')
    + range(4).map(q => `<g transform="rotate(${q * 90} ${2 * U} ${2 * U})">${[[[1, 1], [1, 0], [2, 0]], [[3, 1], [3, 0], [2, 0]]].map(t => shape(P(t), k(c, cols[q]), sw, '#AEB6C2')).join('') + shape(P([[1, 1], [3, 1], [2, 0]]), '#fff', sw, '#AEB6C2') + shape(P([[1, 1], [2, 1], [2, 2]]), '#fff', sw, '#AEB6C2') + shape(P([[3, 1], [2, 1], [2, 2]]), '#fff', sw, '#AEB6C2')
      + (words ? label(1.3 * U, 0.42 * U, String(q * 2 + 1), 9) + label(2.7 * U, 0.42 * U, String(q * 2 + 2), 9) + [0, 1].map(j => ASK[set].say[q * 2 + j].split('|').map((t, l, a) => label((j ? 2.34 : 1.66) * U, 1.17 * U + l * 5 + (a.length < 3 ? 2 : 0), t, 4)).join('')).join('') : '')}</g>`).join('')
    + (words ? [[0.5, 0.5, 135, '동'], [3.5, 0.5, 225, '서'], [3.5, 3.5, 315, '남'], [0.5, 3.5, 45, '북']].map(([x, y, r, t]) => at(+x * U, +y * U, label(0, 6, String(t), 17), 1, +r)).join('') : ''); };
/** 손가락을 끼워 세운 모습: 네 봉우리 */
const horn = (open = 0) => { const cols = ['#F9C5C0', '#C6DEF7', '#FFE9A8', '#C9E8CF']; return shape('M50 58L24 30L50 22L76 30Z', '#fff', 0.8) + shape('M50 58L76 30L68 20L50 40Z', '#E6E9EE', 0.8) + shape('M50 58L24 30L32 20L50 40Z', '#E6E9EE', 0.8) + shape(`M50 ${84 + open}L18 62L${14 - open} 32L50 58Z`, cols[0], 1) + shape(`M50 ${84 + open}L82 62L${86 + open} 32L50 58Z`, cols[1], 1) + label(29, 61, '동', 10) + label(71, 61, '서', 10); };
const SQ = (rot = 0, s = 18) => poly(range(4).map(i => polar(0, 0, s * Math.SQRT2, ((i + 0.5) * Math.PI) / 2 + (rot * Math.PI) / 180)));

/* ───────── 균형 잡는 새 ───────── */
/** 부리 끝이 (0,0), 앞이 위쪽(y<0). 오른쪽 절반만 적어요 */
const HALF: Pt[] = [[0, 0], [4, 6], [10, 12], [12, 20], [14, 26], [26, 20], [44, 0], [58, -26], [68, -44], [78, -48], [84, -38], [84, -18], [76, 10], [60, 34], [38, 50], [16, 60], [11, 78], [20, 104], [8, 100], [0, 106]];
export const BIRD: Pt[] = [...HALF, ...HALF.slice(1, -1).reverse().map(([x, y]) => [-x, y] as Pt)];
/** 동전을 놓는 길: 날개 위 뒤쪽에서 앞쪽으로. 종이가 두꺼울수록 앞에 놓아요 */
export const TRACK: [Pt, Pt] = [[67, 6], [74, -36]];
const birdArt = (c: boolean, deco: boolean, sw = 1) => shape(poly(BIRD), k(c, C.blue), sw) + (deco ? pair(s => shape(poly(([[24, 30], [48, 8], [60, -14], [62, 8], [46, 32], [22, 46]] as Pt[]).map(([x, y]) => [x * s, y] as Pt)), k(c, C.sky), 0.6) + stroke(range(3).map(i => `M${s * (26 + i * 3)} ${34 + i * 4}Q${s * (48 + i * 3)} ${20 + i * 5} ${s * (62 + i * 3)} ${-6 + i * 8}`).join(''), 0.5) + shape(ellPath(s * 5, 15, 1.8), INK, 0) + stroke(`M${s * 3} 74L${s * 8} 98`, 0.6)) + shape('M0 0L4 6L0 10L-4 6Z', k(c, C.orange), 0.6) + shape(ellPath(0, 44, 7, 15), k(c, '#fff'), 0.6) : shape('M0 0L4 6L0 10L-4 6Z', k(c, C.orange), 0.6)) + stroke('M0 88V104', 0.5);
const coins = (t = 0.6) => pair(s => at(s * (TRACK[0][0] + (TRACK[1][0] - TRACK[0][0]) * t), TRACK[0][1] + (TRACK[1][1] - TRACK[0][1]) * t, shape(ellPath(0, 0, 9), '#D8A25E', 0.9) + shape(ellPath(0, 0, 6.6), 'none', 0.5) + label(0, 2.4, '10', 6.5)));
/** 손가락 끝에 부리를 올린 새를 옆에서 비스듬히 본 모습 */
const perch = () => stroke('M50 100V63', 13) + stroke('M50 100V63', 11, '#FFE0C2') + stroke('M46 63.5Q50 60.5 54 63.5', 0.8) + at(50, 54, `<g transform="scale(1 0.55)">${birdArt(true, true) + coins()}</g>`, 0.5);

/* ───────── 물고기 낚시 ───────── */
const ring = shape(ellPath(0, 0, 5), '#fff', 0.6, GUIDE, 'stroke-dasharray="1.6 1.4"') + small(0, 1.4, '클립', 3.2, 'middle');
/** 한 마리는 86×70 안쪽, 입이 왼쪽(-36, 0) */
const SEA: Record<string, {name: string; pt: number; art: Face; clip: Pt}> = {
  stripe: {name: '줄무늬 물고기', pt: 1, clip: [-30, 2], art: c => shape('M-40 2C-34 -22 -6 -30 14 -16C20 -12 24 -8 26 -5L40 -20Q42 0 40 22L26 8C14 26 -30 28 -40 2Z', k(c, C.orange), 1.3) + shape('M-8 -23Q2 0 -8 23Q0 23 6 21Q14 0 6 -20Z', '#fff', 0.8) + shape(ellPath(-22, -7, 4), '#fff', 0.8) + dot(-23, -7, 2) + stroke('M30 -4L37 -10M31 2H38M30 6L37 13', 0.8)},
  puffer: {name: '복어', pt: 3, clip: [-24, 8], art: c => shape(poly(range(36).map(i => polar(-4, 0, i % 2 ? 31 : 26, (i * Math.PI) / 18))), k(c, C.yellow), 1.3) + shape('M24 -4L40 -14V14L24 6Z', k(c, C.orange), 1.2) + shape('M-28 8Q-4 34 20 8Q8 27 -4 27T-28 8Z', '#fff', 0.7) + pair(s => shape(ellPath(-12 + s * 9, -8, 5), '#fff', 0.8) + dot(-13 + s * 9, -8, 2.4)) + shape(ellPath(-12, 4, 3.4, 2.6), k(c, C.red), 0.8)},
  octopus: {name: '문어', pt: 5, clip: [0, -24], art: c => shape('M-22 4C-30 -36 30 -36 22 4C24 14 38 14 38 26C32 32 24 26 20 20C20 30 14 36 7 32C4 28 6 24 5 20H-5C-6 24 -4 28 -7 32C-14 36 -20 30 -20 20C-24 26 -32 32 -38 26C-38 14 -24 14 -22 4Z', k(c, '#E8708A'), 1.3) + pair(s => shape(ellPath(s * 8, -6, 4.4), '#fff', 0.8) + dot(s * 7.6, -5.4, 2.2) + shape(ellPath(s * 15, 1, 3, 2), k(c, '#FBA9A0'), 0.4)) + shape(ellPath(0, 3, 2.6, 3), k(c, '#fff'), 0.8)},
  crab: {name: '꽃게', pt: 3, clip: [0, 10], art: c => pair(s => shape(`M${s * 20} -2C${s * 30} -6 ${s * 28} -14 ${s * 26} -18C${s * 20} -30 ${s * 32} -34 ${s * 34} -24L${s * 38} -32C${s * 46} -22 ${s * 42} -10 ${s * 34} -6L${s * 24} 6Z`, k(c, C.red), 1.2) + shape(`M${s * 18} 12L${s * 38} 10L${s * 40} 16L${s * 20} 20ZM${s * 14} 18L${s * 32} 26L${s * 30} 31L${s * 9} 24Z`, k(c, C.red), 1.2)) + shape(ellPath(0, 6, 26, 19), k(c, C.red), 1.3) + pair(s => stroke(`M${s * 7} -11V-19`, 1.6) + shape(ellPath(s * 7, -21, 4), '#fff', 0.9) + dot(s * 7, -21, 2)) + stroke('M-6 -4Q0 1 6 -4', 1)},
  jelly: {name: '해파리', pt: 4, clip: [0, -20], art: c => shape('M-26 0C-28 -38 28 -38 26 0Q22 6 18 2V24Q14 34 10 24V4L4 6V28Q0 36 -4 28V6L-10 4V24Q-14 34 -18 24V2Q-22 6 -26 0Z', k(c, '#C9B4EC'), 1.3) + pair(s => dot(s * 8, -7, 2.4)) + stroke('M-4 -2Q0 2 4 -2M-22 -4Q-20 -20 -10 -24', 0.9)},
  boot: {name: '낡은 장화', pt: 0, clip: [-10, -24], art: c => shape('M-22 -32H6V4C16 6 32 8 34 20V28H-22Z', k(c, C.teal), 1.3) + shape('M-24 -34H8V-26H-24Z', k(c, '#7AD0C7'), 1) + shape('M-22 24H34V30H-22Z', k(c, '#2F7F78'), 1) + shape(ellPath(-6, 0, 5), k(c, C.yellow), 0.7) + stroke('M12 -34q4 -5 0 -9', 0)},
};
const POND = Object.keys(SEA);
const rod = (x: number, y: number, s = 1) => at(x, y, stroke('M0 0L34 -30', 3.4) + stroke('M0 0L34 -30', 2, C.brown) + stroke('M34 -30Q38 -10 36 10', 0.8) + shape(boxPath(31, 10, 10, 6), '#8B93A0', 0.8) + shape(boxPath(31, 10, 4, 6), C.red, 0.8), s);

/* ───────── 공룡 뼈 맞추기 ───────── */
/** 뼈 조각. 맞춘 그림(180×120)에서의 자리로 그려요. 오릴 때는 spread가 겹치지 않게 줄지어 놓아요 */
interface Bone { name: string; d: string; in?: string; hole?: string }
const ribs = (x: number, y: number, n: number, gap: number, len: number, tilt = 0) => range(n).map(i => `M${x + i * gap} ${f(y + i * tilt)}q-4 ${f(len * 0.55)} 3 ${f(len * (1 - Math.abs(i - n / 2) * 0.06))}`).join('');
export const DINOS: Record<string, {name: string; long: string; bones: Bone[]}> = {
  rex: {name: '티라노사우루스', long: '두 발로 걷는 육식 공룡', bones: [
    {name: '꼬리', d: 'M112 47C126 46 138 40 150 32C160 26 170 22 176 24C174 30 164 34 156 40C144 50 130 58 113 60Z', in: 'M122 47L124 57M131 44L134 54M140 39L143 49M149 33L153 42M158 28L161 36'},
    {name: '뒷다리', d: 'M100 56C110 54 116 62 112 72L104 82L112 96L110 106H120V112H94L92 107L103 104L104 98L92 84C88 74 90 60 100 56Z', in: 'M95 82L105 81M103 97L112 97'},
    {name: '다른 뒷다리', d: 'M88 58C98 56 102 64 98 74L88 82L84 96L78 106H86V112H62L60 107L73 104L76 96L76 80C74 72 78 60 88 58Z', in: 'M77 80L88 81M76 96L84 96'},
    {name: '갈비뼈와 등뼈', d: 'M58 38C74 32 96 36 114 44L116 60C108 62 104 58 98 62C94 74 84 80 74 78C64 76 58 66 56 52Z', in: 'M58 46Q84 40 114 52' + ribs(66, 45, 5, 7.5, 26, 1)},
    {name: '앞발', d: 'M60 60L68 62L70 72L62 78L64 84L60 82L59 87L56 82L53 84L55 76L62 71Z', in: 'M61 71L69 71'},
    {name: '목', d: 'M42 34C44 26 52 26 58 34L66 42L60 56C52 54 44 46 42 34Z', in: 'M48 30L45 42M55 32L51 49M62 39L57 53'},
    {name: '머리뼈', d: 'M4 30C4 14 22 6 38 10C48 12 52 20 48 28L44 34L34 34L36 42L12 46L8 40L24 36L10 35Z', hole: ellPath(35, 19, 4.2) + ellPath(22, 21, 4, 5) + ellPath(11, 24, 2, 2.6), in: 'M12 35l2 4l2 -4l2 4l2 -4l2 4l2 -4M14 45l2 -4l2 3.5l2 -4l2 3l2 -4'}]},
  long: {name: '브라키오사우루스', long: '목이 긴 초식 공룡', bones: [
    {name: '꼬리', d: 'M124 60C140 62 152 74 164 86C168 90 174 94 178 94C176 100 166 98 158 94C146 86 136 78 122 76Z', in: 'M132 62L130 78M142 67L138 82M152 75L147 89M161 84L156 94'},
    {name: '뒷다리', d: 'M112 66C124 64 128 74 124 84L120 96L122 110H126V116H106V110L108 96L106 84C104 76 104 68 112 66Z', in: 'M108 95H120M106 84H124'},
    {name: '앞다리', d: 'M66 62C76 60 80 70 77 82L74 96L76 110H80V116H60V110L63 96L60 82C58 72 58 64 66 62Z', in: 'M63 95H74M60 82H77'},
    {name: '갈비뼈와 등뼈', d: 'M58 52C74 42 106 46 126 58L126 78C118 80 114 78 108 82C96 90 78 88 68 80C60 74 56 64 58 52Z', in: 'M60 58Q92 50 125 68' + ribs(68, 56, 6, 8, 25, 1.4)},
    {name: '목', d: 'M32 16C38 14 42 18 44 24C48 38 56 46 68 52L62 68C46 62 36 46 33 30Z', in: 'M33 24L43 21M35 34L46 29M40 45L51 38M47 55L58 46M56 63L63 51'},
    {name: '머리뼈', d: 'M4 20C6 14 14 14 18 10C22 2 34 4 36 12C38 18 34 24 28 24L24 22L22 28L8 28Z', hole: ellPath(27, 12, 3.4) + ellPath(15, 17, 2.4, 1.8), in: 'M6 23H20M9 23v3M13 23v3M17 23v3'}]},
};
const boxOf = (d: string) => { let x = 0, y = 0; const X: number[] = [], Y: number[] = []; for (const [, c, a] of d.matchAll(/([MLHVCQZ])([^A-Z]*)/g)) { const v = (a.match(/-?\d+(\.\d+)?/g) ?? []).map(Number); if (c === 'H') { x = v[0]; X.push(x); } else if (c === 'V') { y = v[0]; Y.push(y); } else for (let i = 0; i < v.length; i += 2) { X.push(x = v[i]); Y.push(y = v[i + 1]); } } return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
/** 큰 뼈부터 줄지어 놓은 자리 [뼈, 옮길 가로, 옮길 세로]. 너비 190, 높이 205 안에 들어가요 */
export function spread(id: string): [Bone, number, number, number[]][] {
  const list = DINOS[id].bones.map(b => ({b, q: boxOf(b.d)})).sort((a, b) => (b.q[3] - b.q[1]) - (a.q[3] - a.q[1])), rows: (typeof list)[] = [[]]; let w = 0;
  for (const e of list) { const u = e.q[2] - e.q[0] + 14; if (w + u > 190) { rows.push([]); w = 0; } rows.at(-1)!.push(e); w += u; }
  const H = rows.map(r => Math.max(...r.map(e => e.q[3] - e.q[1]))), gy = Math.min(26, (200 - H.reduce((a, b) => a + b, 0)) / rows.length); let y = 4;
  return rows.flatMap((r, i) => { const free = (190 - r.reduce((a, e) => a + e.q[2] - e.q[0], 0)) / (r.length + 1); let x = free; const top = y; y += H[i] + gy; return r.map(e => { const o: [Bone, number, number, number[]] = [e.b, x - e.q[0], top - e.q[1], e.q]; x += e.q[2] - e.q[0] + free; return o; }); });
}
const bone = (b: Bone, c: boolean, sw: number) => shape(b.d, k(c, '#FBF3DC'), sw) + (b.in ? stroke(b.in, sw * 0.55, c ? '#A08B62' : '#8B93A0') : '') + (b.hole ? shape(b.hole, c ? '#5B4632' : '#C9CED6', sw * 0.5) : '');
const dino = (id: string, sw = 0.9, upto = 99) => DINOS[id].bones.slice(0, upto).map(b => bone(b, true, sw)).join('');
const dirt = (W: number, H: number, c: boolean) => shape(boxPath(0, 0, W, H), k(c, '#8A6A48'), 0.8) + range(26).map(i => { const x = (i * 47.3) % W, y = (i * 31.7 + 9) % H; return shape(ellPath(x, y, 1.4 + (i % 3) * 0.7, 1 + (i % 2) * 0.5, i * 30), k(c, i % 2 ? '#6E5236' : '#A98A62'), c ? 0 : 0.35, c ? 'none' : '#AEB6C2'); }).join('');

export const TOYSET: Activity[] = [
  {
    id: 'toy', name: '네모 종이 친구', kind: 'make', grades: [3, 5], minutes: 60,
    intro: '상자 두 개를 접어 쌓으면 책상 위에 서 있는 친구가 돼요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '색연필이나 사인펜', '가위', '풀', '자'], standards: ['4미02-05', '4미02-04', '6미02-05', '6미02-04'],
    options: [{id: 'who', label: '친구', choices: Object.entries(PALS).map(([i, p]) => [i, p.name])}],
    example: o => at(12, 22, pal(o.who), 0.78),
    sheets: o => [{title: `네모 종이 친구: ${PALS[o.who].name}`, note: '먼저 색칠하고 오려요. 점선을 뒤로 접고 회색 칸에 풀칠해 상자 두 개를 만들어요.', body: at(8, 41.5, paintNet(o.who, 'head', false)) + at(8, 162, paintNet(o.who, 'body', false)) + at(148, 162, PALS[o.who].arm(false)) + at(170, 162, PALS[o.who].arm(false)) + at(145, 199, PALS[o.who].extra(false)) + (o.who === 'robot' ? '' : at(168, 199, PALS[o.who].extra(false))) + small(165, 158, PALS[o.who].part[0], 4, 'middle') + small(166, 226, PALS[o.who].part[1], 4, 'middle') + small(64, 29, '머리', 5) + small(56, 148, '몸', 5) + legend(48, 247, ['cut', 'fold', 'glue'])}],
    steps: [
      {text: '평평할 때 앞, 옆, 위를 모두 색칠해요.', art: o => at(8, 16, paintNet(o.who === 'blank' ? 'cat' : o.who, 'head', true), 0.37)},
      {text: '회색 칸까지 붙여서 굵은 선을 오려요.', art: o => at(8, 14, paintNet(o.who === 'blank' ? 'cat' : o.who, 'body', true), 0.42) + scissors(70, 30, 190, 0.8)},
      {text: '자를 대고 점선을 모두 뒤로 접어요.', art: () => shape('M14 14H38V42H14Z', '#fff', 0.8) + shape('M38 14L56 6V34L38 42Z', '#E6E9EE', 0.8) + stroke('M38 14V42', 1.8, C.red) + arrow(66, 14, 58, 8, -0.4)},
      {text: '옆을 먼저 붙이고 바닥, 위를 차례로 닫아요.', art: o => at(10, 17, solid(o.who, 'head'), 0.62) + at(54, 21, solid(o.who, 'body'), 0.5)},
      {text: '몸 위에 머리를, 옆에 팔을 붙여 완성해요.', art: o => at(23, 12, pal(o.who), 0.44)},
    ],
    mine: '등에 가방이나 날개를 붙여 보세요. 몸 상자의 한쪽을 풀칠하지 않으면 비밀 쪽지 통이 돼요.',
    guide: {goal: '전개도를 접어 입체 인물을 만들고, 앞과 옆이 이어지는 모습을 생각하며 꾸며요.',
      flow: [['5분', '상자를 펼쳐 보며 어떤 모양이 이어져 있는지 살펴봐요.'], ['20분', '친구의 성격을 정하고 색칠해요.'], ['15분', '오리고 접는 선을 접어요.'], ['15분', '풀칠해 두 상자를 쌓아요.'], ['5분', '친구들을 모아 이야기를 나눠요.']],
      ask: ['앞면의 무늬가 옆면으로 어떻게 이어지나요?', '이 친구는 어떤 말투로 말할까요?', '머리가 몸보다 크면 어떤 느낌이 드나요?'],
      easier: '접는 선은 어른이 자로 미리 눌러 주고, 머리 상자 하나만 만들어도 좋아요.', harder: '‘내가 그리기’로 여섯 면을 모두 디자인하고, 다리나 모자 상자를 더 만들어요.', look: '입체가 되었을 때의 모습을 떠올리며 면마다 알맞게 꾸미는지 살펴봐요.', home: '완성한 친구를 책상에 두고 하루에 한 번 말을 걸어 보세요.'},
  },
  {
    id: 'fortune', name: '동서남북', kind: 'make', grades: [1, 3, 5], minutes: 30,
    intro: '접고 또 접어 손가락을 끼우면, 숨은 미션이 나타나요.',
    materials: ['학습지 1장', '가위', '색연필'], standards: ['4미02-05', '4미01-02', '4미02-02'],
    options: [{id: 'set', label: '안에 쓸 말', choices: Object.entries(ASK).map(([i, x]) => [i, x.name])}],
    example: () => at(2, 4, horn(), 0.95),
    sheets: o => [{title: `동서남북: ${ASK[o.set].name}`, note: '네모를 오린 다음, 그림이 바닥을 보게 뒤집어 놓고 접기 시작해요.', body: at(5, 4, four(o.set, false) + cut(boxPath(0, 0, 4 * U, 4 * U))) + label(4, 200, '노는 방법', 5.4, {anchor: 'start'}) + ['1. 친구가 방향을 하나 고르면 글자 수나 정한 수만큼 벌렸다 오므려요.', '2. 보이는 숫자 가운데 하나를 고르고, 그 숫자만큼 또 움직여요.', '3. 숫자를 한 번 더 고르고, 그 칸을 열어 나온 말을 함께 해 봐요.'].map((t, i) => small(4, 210 + i * 9, t, 4.4)).join('') + legend(78, 244, ['cut'])}],
    steps: [
      {text: '색칠하고 오린 다음, 그림이 바닥을 보게 뒤집어요.', art: o => at(4, 13, four(o.set, true, 1, false) + stroke(boxPath(0, 0, 4 * U, 4 * U), 2), 0.17) + arrow(38, 28, 46, 28) + at(62, 28, shape(SQ(0, 15), '#fff', 0.9))},
      {text: '네 모서리를 가운데 점까지 접어요.', art: () => at(40, 28, shape(SQ(0, 20), '#F4F6F9', 0.5, '#AEB6C2') + shape(SQ(45, 14.142), '#fff', 0.9) + stroke('M0 -20V20M-20 0H20', 0.8) + dot(0, 0, 1.2, C.red)) + arrow(22, 10, 34, 22) + arrow(58, 46, 46, 34)},
      {text: '뒤집어서 네 모서리를 한 번 더 가운데로 접어요.', art: () => at(40, 28, shape(SQ(45, 15), '#F4F6F9', 0.5, '#AEB6C2') + shape(SQ(0, 10.6), '#fff', 0.9) + stroke('M-10.6 -10.6L10.6 10.6M10.6 -10.6L-10.6 10.6M0 -10.6V10.6M-10.6 0H10.6', 0.6)) + arrow(40, 4, 40, 20) + arrow(40, 52, 40, 36)},
      {text: '반으로 접었다 펴고, 뒤쪽 네 주머니에 손가락을 넣어요.', art: () => at(17, 4, horn(), 0.46) + arrow(12, 48, 26, 38) + arrow(68, 48, 54, 38)},
      {text: '앞뒤로, 양옆으로 벌리며 놀아요.', art: () => at(2, 8, horn(), 0.38) + at(41, 8, horn(5), 0.38)},
    ],
    mine: '안쪽 하얀 세모에 답과 어울리는 작은 그림을 숨겨 보세요. 네 모서리에는 나만의 색 이름을 써도 좋아요.',
    guide: {goal: '종이를 되풀이해 접으며 모양의 변화를 살피고, 놀이에 어울리는 말과 그림을 꾸며요.',
      flow: [['3분', '완성된 동서남북을 움직여 봐요.'], ['10분', '색칠하고 말을 써요.'], ['10분', '차례대로 접어요.'], ['7분', '짝과 번갈아 놀아요.']],
      ask: ['접을수록 종이의 크기와 모양이 어떻게 달라지나요?', '펼치면 숨은 칸은 어디에 있었나요?', '친구가 웃을 만한 미션은 무엇일까요?'],
      easier: '모서리를 가운데로 접을 때 어른이 가운데 점을 손가락으로 짚어 줘요.', harder: '‘내가 쓰기’로 미술 작품 퀴즈나 이야기 고르기 놀이를 만들어요.', look: '접는 차례를 지키며 모서리를 꼼꼼히 맞추는지 살펴봐요.', home: '저녁 설거지 당번이나 주말에 할 일을 정할 때 써 보세요.'},
  },
  {
    id: 'balance', name: '균형 잡는 새', kind: 'make', grades: [3, 5], minutes: 40,
    intro: '부리 끝만 손가락에 올렸는데 떨어지지 않아요. 비밀은 날개에 있어요!',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '색연필', '가위', '같은 동전 2개 (지름 18mm 10원)', '셀로판테이프'], standards: ['6미02-05', '4미02-05', '6미02-04', '4미02-02'],
    options: [{id: 'deco', label: '무늬', choices: [['yes', '무늬 있는 새'], ['no', '빈 새 (직접 그리기)']]}],
    example: () => perch(),
    safety: '동전은 입에 넣지 않아요. 어린 동생이 있는 곳에서는 놀이가 끝나면 바로 치워요.',
    sheets: o => [{title: '균형 잡는 새', note: '색칠하고 오려요. 뒤집어서 회색 점이 있는 자리의 뒷면에 동전을 하나씩 붙인 다음, 점선을 아래로 살짝 접어요.', body: at(95, 62, birdArt(false, o.deco === 'yes') + pair(s => fold(`M${s * 14} 26L${s * 16} 60`, 0.6) + stroke(`M${s * TRACK[0][0]} ${TRACK[0][1]}L${s * TRACK[1][0]} ${TRACK[1][1]}`, 0.5, GUIDE, 'stroke-dasharray="1 1.6"') + range(4).map(i => dot(s * (TRACK[0][0] + ((TRACK[1][0] - TRACK[0][0]) * i) / 3), TRACK[0][1] + ((TRACK[1][1] - TRACK[0][1]) * i) / 3, 1, GUIDE)).join('')), 1.08) + label(4, 194, '균형 실험', 5.6, {anchor: 'start'}) + ['동전이 없을 때 어느 쪽으로 기울었나요?', '동전을 앞으로 옮기면 어떻게 되나요?', '손가락 말고 또 어디에 올려 보았나요?'].map((t, i) => small(4, 205 + i * 14, t, 4.4) + line(84, 206 + i * 14, 102)).join('') + legend(62, 246, ['cut', 'fold'])}],
    steps: [
      {text: '새를 색칠하고 바깥 선을 오려요.', art: () => at(36, 20, birdArt(true, true, 1.6), 0.31) + scissors(72, 14, 170, 0.7)},
      {text: '뒤집어서 양쪽 날개의 같은 자리에 동전을 붙여요.', art: () => at(40, 20, shape(poly(BIRD), '#fff', 1.6) + coins(), 0.31)},
      {text: '날개를 아래로 살짝 내려 접어요.', art: () => stroke('M12 36L34 20H46L68 36', 2.4) + stroke('M34 20H46', 3.4, C.blue) + arrow(12, 20, 10, 31) + arrow(68, 20, 70, 31)},
      {text: '부리 끝을 손가락에 올리고 동전 자리를 옮겨요.', art: () => at(14, 0, perch(), 0.55)},
      {text: '연필 끝, 컵 가장자리에도 앉혀 봐요.', art: () => shape('M28 34H52L49 54H31Z', '#EAF4FB', 0.9) + shape(ellPath(40, 34, 12, 2.4), '#fff', 0.9) + at(31, 30, `<g transform="scale(1 0.5)">${birdArt(true, true, 1.4) + coins()}</g>`, 0.24)},
    ],
    mine: '나비, 잠자리, 비행기로도 바꿀 수 있을까요? 앞쪽이 무거워지게 날개를 앞으로 내밀어 그려 보세요.',
    guide: {goal: '무게의 가운데를 옮기며 균형을 찾고, 과학의 원리를 살려 새를 꾸며요.',
      flow: [['5분', '자나 연필을 손가락에 올려 가운데를 찾아봐요.'], ['15분', '새를 색칠하고 오려요.'], ['12분', '동전 자리를 바꾸며 실험해요.'], ['8분', '여러 곳에 앉히고 알게 된 것을 나눠요.']],
      ask: ['동전이 없을 때 새는 왜 뒤로 떨어질까요?', '동전을 앞으로 옮기니 무엇이 달라졌나요?', '날개를 내려 접으면 왜 더 잘 서 있을까요?'],
      easier: '동전을 테이프로 살짝만 붙여 쉽게 떼었다 붙이게 해 주세요. 얇은 종이일수록 동전은 뒤쪽에 놓아요.', harder: '다른 모양의 균형 장난감을 스스로 디자인하고 동전 자리를 찾아요.', look: '한 번에 되지 않아도 자리를 조금씩 바꾸며 까닭을 찾는지 살펴봐요.', home: '뒤로 기울면 동전을 앞으로, 앞으로 기울면 뒤로 옮기면 돼요.'},
  },
  {
    id: 'fishing', name: '물고기 낚시 놀이', kind: 'cut', grades: [0, 1], minutes: 40,
    intro: '알록달록 바다 친구를 오려 자석 낚싯대로 낚아요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '점수판 학습지', '색연필', '가위', '클립 6개', '실과 막대', '어른 엄지손톱보다 큰 자석'], standards: ['4미02-02', '4미02-05', '4미01-02'],
    options: [{id: 'fill', label: '무늬', choices: [['yes', '무늬 있는 친구'], ['no', '빈 친구 (직접 꾸미기)']]}],
    example: () => shape(ellPath(50, 62, 46, 32), '#BFE3F7', 1) + stroke('M14 52q5 -4 10 0t10 0M66 84q5 -4 10 0t10 0', 0.8, C.blue) + at(30, 72, SEA.stripe.art(true), 0.42) + at(70, 66, SEA.octopus.art(true), 0.42) + at(46, 47, SEA.puffer.art(true), 0.3) + rod(16, 40, 0.92),
    safety: '작은 자석은 삼키면 아주 위험해요. 큰 자석 하나만 쓰고, 어른이 실에 단단히 묶어 주세요. 놀이가 끝나면 어른이 자석과 클립을 바로 치워요.',
    sheets: o => [{title: '바다 친구들', note: '색칠하고 바깥 선을 둥글게 오려요. 점선 동그라미에 클립을 끼워요.', nameOnly: true, body: POND.map((id, i) => at(47 + (i % 2) * 96, 38 + Math.floor(i / 2) * 80, (o.fill === 'yes' ? SEA[id].art(false) : SEA[id].art(false).split('<path').slice(0, id === 'crab' ? 6 : 2).join('<path')) + at(...SEA[id].clip, ring) + small(0, 43, SEA[id].name, 4, 'middle'), 1)).join('') + legend(78, 246, ['cut'])},
      {title: '낚시 점수판', note: '친구를 낚을 때마다 ○를 하나씩 그려요. 점수는 우리끼리 바꿔도 좋아요.', nameOnly: true, body: POND.map((id, i) => shape(boxPath(0, i * 28, 190, 26), '#fff', 0.6) + at(22, 13 + i * 28, SEA[id].art(false), 0.27) + small(44, 15 + i * 28, SEA[id].name, 4.8) + label(98, 15.5 + i * 28, `${SEA[id].pt}점`, 6) + range(5).map(j => shape(ellPath(120 + j * 15, 13 + i * 28, 5.6), '#fff', 0.5, '#AEB6C2')).join('')).join('') + label(4, 184, '내가 만든 바다 친구', 5.4, {anchor: 'start'}) + shape(boxPath(0, 190, 122, 54), '#fff', 0.7) + small(128, 202, '이름') + line(140, 203, 50) + small(128, 222, '점수') + line(140, 223, 50)}],
    steps: [
      {text: '바다 친구를 마음껏 색칠해요.', art: () => at(24, 28, SEA.stripe.art(true), 0.5) + at(58, 26, SEA.octopus.art(true), 0.46) + crayon(40, 48, C.orange, -20, 0.7)},
      {text: '종이를 돌리며 바깥 선을 오려요.', art: () => at(30, 28, SEA.puffer.art(true), 0.6) + scissors(68, 28, 190, 0.8)},
      {text: '점선 동그라미에 클립을 끼워요.', art: () => at(42, 28, SEA.stripe.art(true), 0.62) + at(20, 29, stroke('M-9 -3H4A3 3 0 0 1 4 3H-7A2 2 0 0 1 -7 -1H3', 1.4, '#6B7686'))},
      {text: '막대에 실로 자석을 묶어 낚싯대를 만들어요.', art: () => rod(20, 36, 1.05)},
      {text: '바닥에 펼쳐 놓고 살살 낚아요.', art: () => shape(ellPath(40, 38, 34, 15), '#BFE3F7', 0.8) + at(24, 42, SEA.crab.art(true), 0.24) + at(56, 40, SEA.jelly.art(true), 0.26) + at(40, 32, SEA.stripe.art(true), 0.26) + rod(4, 28, 0.62)},
    ],
    mine: '바다에 또 누가 살까요? 보물 상자, 인어, 잠수함도 만들어 함께 낚아 보세요.',
    guide: {goal: '둥근 선을 따라 오리는 힘을 기르고, 만든 것으로 규칙을 지키며 즐겁게 놀아요.',
      flow: [['5분', '바다에 사는 동물의 움직임을 몸으로 흉내 내요.'], ['15분', '색칠해요.'], ['10분', '오리고 클립을 끼워요.'], ['10분', '차례를 지키며 낚시 놀이를 해요.']],
      ask: ['이 물고기는 어떤 무늬가 어울릴까요?', '낚은 친구를 어떻게 소개하고 싶나요?', '장화는 왜 바다에 있을까요?'],
      easier: '어른이 네모로 크게 잘라 주면 모서리만 둥글게 오려요.', harder: '뒷면에 낱말이나 셈을 써서 낚은 다음 문제를 풀어요.', look: '종이를 돌리며 오리는지, 차례를 지키며 함께 노는지 살펴봐요.', home: '이불이나 큰 쟁반을 바다로 정하면 정리도 쉬워요. 자석이 없으면 집게로 집는 놀이로 바꿔도 돼요.'},
  },
  {
    id: 'bone', name: '공룡 뼈 맞추기', kind: 'cut', grades: [1, 3, 5], minutes: 50,
    intro: '흩어진 뼈를 오려 맞추면 아주 먼 옛날의 공룡이 일어서요.',
    materials: ['학습지 2장', '가위', '풀', '색연필', '검은 종이 (있으면)'], standards: ['4미02-05', '6미02-05', '4미01-03', '4미02-01'],
    options: [{id: 'who', label: '공룡', choices: Object.entries(DINOS).map(([i, x]) => [i, x.name])}, {id: 'help', label: '맞추기 판', choices: [['yes', '자리 보이기'], ['no', '빈 땅 (어려움)']]}],
    example: o => at(4, 18, dirt(180, 124, true) + at(0, 2, dino(o.who, 1.4)), 0.51),
    sheets: o => { const d = DINOS[o.who]; return [
      {title: `뼈 조각: ${d.name}`, note: '뼈마다 바깥 선을 오려요. 회색으로 칠한 구멍은 자르지 않고 어둡게 칠해요.', body: spread(o.who).map(([b, x, y]) => at(x, y, bone(b, false, 1.1))).join('') + label(4, 214, '발굴한 뼈 확인하기', 5, {anchor: 'start'}) + d.bones.map((b, i) => shape(boxPath(4 + (i % 4) * 46, 220 + Math.floor(i / 4) * 9, 4.4, 4.4), '#fff', 0.5) + small(11 + (i % 4) * 46, 224 + Math.floor(i / 4) * 9, b.name, 4)).join('') + legend(78, 246, ['cut'])},
      {title: '발굴 현장', note: '뼈를 놓아 보고 자리가 맞으면 풀로 붙여요. 꼬리부터 시작해 머리뼈를 맨 나중에 붙이면 잘 맞아요.', body: at(5, 0, shape(boxPath(-5, 0, 190, 132), '#fff', 0.8) + (o.help === 'yes' ? at(0, 4, d.bones.map(b => shape(b.d, '#fff', 2.2, '#AEB6C2')).join('') + d.bones.map(b => shape(b.d, '#F4F6F9', 0)).join('') + d.bones.map(b => stroke(b.d, 0.4, '#AEB6C2', 'stroke-dasharray="1.6 1.4"')).join('')) : small(90, 68, '여기에 공룡을 세워요', 5, 'middle'))) + label(0, 146, '발굴 보고서', 6, {anchor: 'start'}) + [['공룡 이름', d.name], ['어떤 공룡인가요?', d.long]].map(([t, v], i) => small(0, 158 + i * 12, t, 4.6) + label(42, 158 + i * 12, v, 5, {anchor: 'start'})).join('') + ['내가 상상한 피부색과 무늬', '무엇을 하다가 땅에 묻혔을까요?'].map((t, i) => small(0, 184 + i * 32, t, 4.6) + line(0, 196 + i * 32, 190) + line(0, 207 + i * 32, 190)).join('')}]; },
    steps: [
      {text: '뼈 조각을 연한 갈색이나 노란색으로 칠해요.', art: o => at(14, 2, spread(o.who).map(([b, x, y]) => at(x, y, bone(b, true, 1.6))).join(''), 0.27)},
      {text: '바깥 선을 천천히 오려요.', art: o => { const b = DINOS[o.who].bones.at(-1)!; return at(18, 14, bone(b, true, 1.2), 0.9) + scissors(72, 40, 200, 0.7); }},
      {text: '땅 그림 위에 놓으며 자리를 찾아요.', art: o => at(4, 4, dirt(180, 120, true) + dino(o.who, 1.6, 4), 0.4)},
      {text: '차례대로 붙이고 보고서를 써요.', art: o => at(4, 4, dirt(180, 120, true) + dino(o.who, 1.6), 0.4)},
    ],
    mine: '뼈 둘레에 살과 피부를 상상해 그려 보세요. 두 공룡의 뼈를 섞으면 새로운 공룡도 발견할 수 있어요!',
    guide: {goal: '조각의 모양과 이어지는 자리를 살펴 전체를 맞추고, 보이지 않는 부분을 상상해 나타내요.',
      flow: [['5분', '박물관의 공룡 뼈 사진을 보며 이야기해요.'], ['20분', '뼈를 칠하고 오려요.'], ['10분', '자리를 찾아 붙여요.'], ['15분', '피부색을 상상하고 보고서를 써요.']],
      ask: ['이 뼈는 몸의 어디에 있었을까요? 무엇을 보고 알았나요?', '이빨과 다리를 보면 무엇을 먹고 어떻게 움직였을까요?', '뼈만 남았는데 피부색은 어떻게 알 수 있을까요?'],
      easier: '‘자리 보이기’를 고르고 큰 뼈 세 개는 어른이 미리 오려 줘요.', harder: '‘빈 땅’을 골라 보기를 가리고 맞춘 다음, 실제 자료와 견주어요.', look: '모양의 특징을 근거로 자리를 찾는지 살펴봐요.', home: '뼈 그림은 쉽게 간추린 것이에요. 도감이나 박물관 누리집의 실제 뼈와 다른 점을 함께 찾아보세요.'},
  },
];
