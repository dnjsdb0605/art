// 움직이고 튀어나오는 종이 다섯 가지: 말하는 입 카드, 당기면 바뀌는 그림, 종이 보석, 종이 카네이션, 강강술래 달맞이
import {animal} from './animals.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, glue, label, legend, polar, poly, scissors, shape, stroke, type Activity, type Pt} from './lib.ts';

export const k = (c: boolean, v: string) => (c ? v : '#fff');
export const range = (n: number) => Array.from({length: n}, (_, i) => i);
export const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
export const line = (x: number, y: number, w: number) => stroke(`M${f(x)} ${f(y)}h${f(w)}`, 0.35, '#AEB6C2');
const pair = (fn: (s: 1 | -1) => string) => fn(-1) + fn(1);

/* ───────── 말하는 입 카드 ───────── */
/** 카드 한 장은 190×112, 가운데 (0,0)이 입이에요. L은 칼집 길이의 절반, a와 b는 위아래 입술 높이 */
export const MOUTH: Record<string, {name: string; L: number; a: number; b: number; say: string}> = {
  frog: {name: '개구리', L: 46, a: 24, b: 24, say: '개굴! 좋은 아침'}, chick: {name: '병아리', L: 26, a: 18, b: 18, say: '삐약! 생일 축하해'},
  shark: {name: '상어', L: 48, a: 24, b: 28, say: '냠냠, 배고프다!'}, monster: {name: '꼬마 괴물', L: 42, a: 26, b: 22, say: '크앙! 놀랐지?'},
};
const LOOK: Record<string, (c: boolean) => string> = {
  frog: c => pair(s => shape(ellPath(s * 32, -36, 15), k(c, '#7CC86A'), 1)) + shape(ellPath(0, 4, 74, 46), k(c, '#7CC86A'), 1) + pair(s => shape(ellPath(s * 32, -37, 9), '#fff', 0.8) + dot(s * 32, -36, 4.6) + shape(ellPath(s * 58, 8, 6, 4.6), k(c, '#FBA9A0'), 0.6)) + dot(-4, -27, 0.9) + dot(4, -27, 0.9),
  chick: c => stroke('M0 -50Q-3 -56 -9 -55M0 -50Q0 -56 5 -56', 1.2) + pair(s => shape(`M${s * 44} 4C${s * 66} -4 ${s * 72} 14 ${s * 66} 28C${s * 58} 30 ${s * 48} 28 ${s * 44} 22Z`, k(c, '#FFC25C'), 1)) + shape(ellPath(0, 2, 50, 51), k(c, C.yellow), 1) + pair(s => dot(s * 25, -20, 4.4) + dot(s * 24, -21.6, 1.3, '#fff') + shape(ellPath(s * 36, -4, 5.6, 4.2), k(c, '#FBA9A0'), 0.6)) + stroke('M-10 36q5 5 10 0q5 5 10 0', 0.9),
  shark: c => shape('M-16 -40Q-6 -56 14 -56Q8 -48 16 -40Z', k(c, '#7FA3C4'), 1) + pair(s => shape(`M${s * 60} 8Q${s * 88} 12 ${s * 90} 36Q${s * 70} 34 ${s * 54} 28Z`, k(c, '#7FA3C4'), 1)) + shape('M0 -48C44 -48 70 -24 68 6C66 38 34 52 0 52C-34 52 -66 38 -68 6C-70 -24 -44 -48 0 -48Z', k(c, '#7FA3C4'), 1) + shape('M-64 14C-40 -34 40 -34 64 14C58 40 32 52 0 52C-32 52 -58 40 -64 14Z', '#fff', 0.8) + pair(s => shape(ellPath(s * 42, -24, 5), '#fff', 0.8) + dot(s * 41, -24, 2.8) + stroke(`M${s * 58} -2q${s * -3} 6 0 12M${s * 63} -2q${s * -3} 6 0 12`, 0.8)),
  monster: c => pair(s => shape(`M${s * 26} -40Q${s * 34} -58 ${s * 48} -54Q${s * 46} -40 ${s * 40} -32Z`, k(c, C.yellow), 1) + shape(`M${s * 56} 10Q${s * 82} -2 ${s * 84} -22Q${s * 90} -4 ${s * 60} 30Z`, k(c, C.purple), 1)) + shape(poly(range(44).map(i => { const [x, y] = polar(0, 4, i % 2 ? 50 : 44, (i * Math.PI) / 22); return [x * 1.34, y] as Pt; })), k(c, C.purple), 1) + [[-24, -28, 7], [0, -34, 9], [24, -28, 7]].map(([x, y, r]) => shape(ellPath(x, y, r), '#fff', 0.8) + dot(x, y + 1, r * 0.45)).join('') + pair(s => shape(ellPath(s * 54, 14, 4), k(c, C.pink), 0.6) + shape(ellPath(s * 46, 30, 3), k(c, C.pink), 0.6)),
};
const lips = (id: string) => { const {L, a, b} = MOUTH[id]; return `M${-L} 0L0 ${-a}L${L} 0L0 ${b}Z`; };
const teeth = (id: string, c: boolean) => { const {L, a, b} = MOUTH[id]; if (id !== 'shark' && id !== 'monster') return ''; const n = id === 'shark' ? 9 : 4, w = (2 * L * 0.8) / n; return range(n).map(i => { const x = -L * 0.8 + i * w, m = Math.abs(x + w / 2) / L; return shape(`M${f(x)} -0.6h${f(w)}L${f(x + w / 2)} ${f(-Math.min(8, a * (1 - m) * 0.6))}Z`, c ? '#fff' : '#fff', 0.6) + shape(`M${f(x)} 0.6h${f(w)}L${f(x + w / 2)} ${f(Math.min(8, b * (1 - m) * 0.6))}Z`, '#fff', 0.6); }).join(''); };
const LIP: Record<string, string> = {frog: '#A9DD8F', chick: C.orange, shark: '#F6B7B0', monster: '#C9A9F0'};
/** 펼친 카드: 가운데 세로로 접고, 가로 칼집을 내고, 마름모를 앞으로 꺼내 접어요 */
const mouthCard = (id: string, c: boolean, lines = true) => LOOK[id](c) + shape(lips(id), k(c, LIP[id]), lines ? 0 : 0.4, lines ? 'none' : INK) + teeth(id, c) + (lines ? fold('M0 -56V56', 0.6) + fold(lips(id), 0.6) + cut(`M${-MOUTH[id].L} 0H${MOUTH[id].L}`, 1.2) : '');
/** 다 만든 모습: 위아래 부리가 튀어나와 벌어져 있어요 */
const talking = (id: string, open = 1) => { const {L, a, b} = MOUTH[id], u = a * 0.55 * open, d = b * 0.8 * open; return LOOK[id](true) + shape(lips(id), '#8E2F39', 0.6) + shape(`M${-L} 0L0 ${-a}L${L} 0L0 ${f(-a + u)}Z`, LIP[id], 1) + shape(`M${-L} 0L0 ${f(d)}L${L} 0L0 ${b}Z`, LIP[id], 1) + stroke(`M0 ${-a}V${f(-a + u)}M0 ${f(d)}V${b}`, 0.7); };
const back = (c: boolean, body: string) => shape(boxPath(-95, -56, 190, 112), k(c, C.cream), 0.9) + body;

/* ───────── 당기면 바뀌는 그림 ───────── */
/** 앞판 100×100, 창 44×44, 띠 190×56(그림 셋, 52씩 떨어짐) */
export const PULL = {card: 100, win: 44, x: 28, y: 28, strip: 56, len: 190, first: 10, gap: 52};
type Frame = (c: boolean) => string;
const room = (fill: string, c: boolean) => shape(boxPath(0, 0, 44, 44), k(c, fill), 0.5);
const faceOf = (c: boolean, eyes: string, mouth: string, extra = '') => room('#FFE0C2', c) + eyes + mouth + pair(s => shape(ellPath(22 + s * 15, 28, 3.6, 2.6), k(c, '#FBA9A0'), 0.4)) + extra;
export const SHOWS: Record<string, {name: string; front: (c: boolean) => string; frames: Frame[]; tell: string}> = {
  hat: {name: '마술 모자', tell: '모자에서 무엇이 나올까요?', front: c => shape(boxPath(0, 0, 100, 100), k(c, '#5A3E8E'), 0.9) + [[12, 14], [88, 12], [14, 46], [87, 50], [50, 12]].map(([x, y]) => shape(poly(range(8).map(i => polar(x, y, i % 2 ? 1.8 : 5, (i * Math.PI) / 4))), k(c, C.yellow), 0.6)).join('') + shape('M26 76H74L70 97H30Z', k(c, '#2E3340'), 0.9) + shape(ellPath(50, 76, 34, 4), k(c, '#454C5C'), 0.9) + shape('M28.6 90H71.4L70.4 95H29.6Z', k(c, C.red), 0.6),
    frames: [c => room('#8F74C9', c) + at(22, 30, animal('rabbit', {color: c, sw: 1.6}), 0.34), c => room('#8F74C9', c) + stroke('M22 44V24M22 44Q14 34 10 26M22 44Q30 34 35 25', 1.2, c ? C.green : INK) + [[22, 17, C.red], [10, 20, C.yellow], [35, 19, C.pink]].map(([x, y, q]) => range(6).map(i => { const [a, b] = polar(+x, +y, 5, (i * Math.PI) / 3); return shape(ellPath(a, b, 3), k(c, String(q)), 0.6); }).join('') + shape(ellPath(+x, +y, 2.6), k(c, C.orange), 0.6)).join(''), c => room('#8F74C9', c) + shape('M22 8C34 8 36 24 26 30L22 34L18 30C8 24 10 8 22 8Z', k(c, C.sky), 0.8) + stroke('M18 30Q22 26 26 30M22 34C20 38 25 40 22 44', 0.8) + pair(s => dot(22 + s * 5, 18, 1.4)) + stroke('M18 22q4 3 8 0', 0.8)]},
  house: {name: '창밖 풍경', tell: '하루가 지나가요', front: c => shape(boxPath(0, 0, 100, 100), k(c, '#F3D9B8'), 0.9) + range(9).map(i => stroke(`M${5 + i * 11} 0V100`, 0.3, '#C9B08C')).join('') + shape(boxPath(22, 22, 56, 56), k(c, C.brown), 0.9) + shape('M18 14Q30 34 20 72H12V14ZM82 14Q70 34 80 72H88V14Z', k(c, C.red), 0.9) + stroke('M8 14H92', 2.4, c ? C.brown : INK) + shape(boxPath(18, 78, 64, 5), k(c, '#A8723F'), 0.9) + shape('M58 86H72L70 97H60Z', k(c, C.orange), 0.8) + shape(ellPath(65, 85, 9, 4), k(c, C.green), 0.8),
    frames: [c => room(C.sky, c) + shape(ellPath(32, 11, 6), k(c, C.yellow), 0.6) + shape('M0 32Q12 20 24 30T44 26V44H0Z', k(c, C.green), 0.7) + shape('M4 14q3 -6 8 -3q6 -2 6 4h-14Z', '#fff', 0.6), c => room('#F9A27A', c) + shape(ellPath(22, 27, 8), k(c, C.red), 0.6) + shape('M0 32Q12 20 24 30T44 26V44H0Z', k(c, '#5B8A63'), 0.7) + stroke('M6 12q3 -4 5 0q3 -4 5 0M26 8q2 -3 4 0q2 -3 4 0', 0.8), c => room('#2E3A6E', c) + shape('M30 5A8 8 0 1 0 38 15A7 7 0 0 1 30 5Z', k(c, C.yellow), 0.6) + [[8, 8], [18, 14], [10, 22], [40, 24]].map(([x, y]) => dot(x, y, 0.9, c ? '#fff' : INK)).join('') + shape('M0 32Q12 20 24 30T44 26V44H0Z', k(c, '#2F5548'), 0.7)]},
  face: {name: '내 기분', tell: '지금 내 마음은?', front: c => shape(boxPath(0, 0, 100, 100), k(c, '#BFE3D0'), 0.9) + shape('M18 100Q20 80 50 80T82 100Z', k(c, C.blue), 0.9) + shape('M20 72C10 20 24 8 50 8S90 20 80 72Q76 78 72 76V28H28V76Q24 78 20 72Z', k(c, '#5B4034'), 0.9) + shape(boxPath(28, 72, 44, 9), k(c, '#FFE0C2'), 0.6) + shape('M62 10Q72 2 78 10Q72 18 62 10ZM62 10Q52 2 46 10Q52 18 62 10Z', k(c, C.red), 0.8),
    frames: [c => faceOf(c, pair(s => stroke(`M${22 + s * 9 - 4} 18q4 -5 8 0`, 1.2)), shape('M13 28H31Q28 38 22 38T13 28Z', k(c, C.red), 0.8)), c => faceOf(c, pair(s => shape(ellPath(22 + s * 9, 17, 4.6), '#fff', 0.7) + dot(22 + s * 9, 17, 2)), shape(ellPath(22, 33, 4, 5.4), k(c, '#8E2F39'), 0.8), pair(s => stroke(`M${22 + s * 5} 9L${22 + s * 13} 6`, 1))), c => faceOf(c, pair(s => dot(22 + s * 9, 18, 2)), stroke('M15 35Q22 28 29 35', 1.2), pair(s => stroke(`M${22 + s * 5} 11L${22 + s * 13} 14`, 1)) + shape('M8 23Q11.5 28 8 30Q4.5 28 8 23Z', k(c, C.blue), 0.6))]},
  mine: {name: '내가 그리기', tell: '무엇이 바뀔까요?', front: () => shape(boxPath(0, 0, 100, 100), '#fff', 0.9), frames: [() => '', () => '', () => '']},
};
const strip = (id: string, c: boolean, sw = 0.9) => shape(boxPath(0, 0, PULL.len, PULL.strip), k(c, '#FFF7E6'), sw) + range(3).map(i => at(PULL.first + i * PULL.gap, 6, SHOWS[id].frames[2 - i](c) + stroke(boxPath(0, 0, 44, 44), 0.5) + (id === 'mine' ? small(3, 7, '③②①'[i], 5) : ''))).join('') + label(175, 30, '당겨요', 5.4) + stroke('M168 36H182M178 33L182 36L178 39', 0.8);
/** 그림 i번이 창에 보이게 끼운 모습. 오른쪽으로 당기니까 첫 그림이 띠의 오른쪽에 있어요 */
const pulled = (id: string, i: number) => { const q = SHOWS[id === 'mine' ? 'hat' : id], x = PULL.x - PULL.first - (2 - i) * PULL.gap, e = x + PULL.len; return (e > 100 ? shape(boxPath(98, 22, e - 98, 56), '#FFF7E6', 0.9) + label(e - 15, 52, '당겨요', 5.4) : '') + (x < 0 ? shape(boxPath(x, 22, -x + 2, 56), '#FFF7E6', 0.9) + range(3).filter(j => x + PULL.first + j * PULL.gap + 44 <= 0).map(j => at(x + PULL.first + j * PULL.gap, 28, q.frames[2 - j](true))).join('') : '') + q.front(true) + at(28, 28, q.frames[i](true)) + stroke(boxPath(28, 28, 44, 44), 1.1); };

/* ───────── 종이 보석 ───────── */
type P3 = [number, number, number];
export interface Net { faces: Pt[][]; tabs: [Pt, Pt][]; folds: number }
export interface Gem { name: string; net: Net; solid: P3[][]; edges: number }
const H3 = Math.sqrt(3) / 2;
/** 위아래 띠와 뿔로 된 보석: n쌍의 정삼각형 띠. cap이 true면 윗면·아랫면이 한 장(팔면체), 아니면 뿔(이십면체) */
function bandNet(n: number, s: number, cap: boolean): Net {
  const h = s * H3, y = h, T = (j: number): Pt => [j * s, y], B = (j: number): Pt => [(j + 0.5) * s, y + h], up = (j: number): Pt => [(j + 0.5) * s, y - h], dn = (j: number): Pt => [(j + 1) * s, y + 2 * h];
  const faces: Pt[][] = range(n).flatMap(j => [[T(j), T(j + 1), B(j)], [T(j + 1), B(j + 1), B(j)]] as Pt[][]), tabs: [Pt, Pt][] = [[T(n), B(n)]];
  (cap ? [1] : range(n)).forEach(j => { faces.push([T(j), up(j), T(j + 1)], [B(j), B(j + 1), dn(j)]); tabs.push([up(j), T(j + 1)], [B(j + 1), dn(j)]); if (cap) tabs.push([T(j), up(j)], [dn(j), B(j)]); });
  return {faces, tabs, folds: faces.length - 1};
}
function crystalNet(w: number, H: number, t: number): Net {
  const faces: Pt[][] = [], tabs: [Pt, Pt][] = [];
  range(6).forEach(i => { const x = i * w; faces.push([[x, t], [x + w, t], [x + w, t + H], [x, t + H]], [[x, t], [x + w / 2, 0], [x + w, t]]); tabs.push([[x + w / 2, 0], [x + w, t]]); });
  tabs.push([[6 * w, t], [6 * w, t + H]]);
  const y = t + H, x = 2 * w, hex: Pt[] = [[x, y], [x + w, y], [x + 1.5 * w, y + H3 * w], [x + w, y + 2 * H3 * w], [x, y + 2 * H3 * w], [x - w / 2, y + H3 * w]];
  faces.push(hex); range(5).forEach(i => tabs.push([hex[i + 1], hex[(i + 2) % 6]]));
  return {faces, tabs, folds: 12};
}
const octa = (r: number): P3[][] => { const v: P3[] = [[r, 0, 0], [0, 0, r], [-r, 0, 0], [0, 0, -r]]; return range(4).flatMap(i => [[v[i], v[(i + 1) % 4], [0, r, 0]], [v[(i + 1) % 4], v[i], [0, -r, 0]]] as P3[][]); };
const icosa = (r: number): P3[][] => { const z = r / Math.sqrt(5), q = 2 * z, U = range(5).map(i => [q * Math.cos((i * 2 * Math.PI) / 5), z, q * Math.sin((i * 2 * Math.PI) / 5)] as P3), D = range(5).map(i => [q * Math.cos(((i + 0.5) * 2 * Math.PI) / 5), -z, q * Math.sin(((i + 0.5) * 2 * Math.PI) / 5)] as P3);
  return range(5).flatMap(i => { const j = (i + 1) % 5; return [[U[i], U[j], [0, r, 0]], [D[j], D[i], [0, -r, 0]], [U[j], U[i], D[i]], [D[i], D[j], U[j]]] as P3[][]; }); };
const crystal = (w: number, H: number, t: number): P3[][] => { const top = Math.sqrt(t * t - (H3 * w) ** 2), v = (i: number, y: number): P3 => [w * Math.cos((i * Math.PI) / 3), y, w * Math.sin((i * Math.PI) / 3)]; return [...range(6).flatMap(i => [[v(i, 0), v(i + 1, 0), v(i + 1, H), v(i, H)], [v(i, H), v(i + 1, H), [0, H + top, 0]]] as P3[][]), range(6).map(i => v(i, 0))]; };
export const GEMS: Record<string, Gem> = {
  octa: {name: '여덟 면 보석', net: bandNet(3, 50, true), solid: octa(50 / Math.SQRT2), edges: 12},
  crystal: {name: '수정 기둥', net: crystalNet(28, 68, 44), solid: crystal(28, 68, 44), edges: 24},
  icosa: {name: '스무 면 보석', net: bandNet(5, 33, false), solid: icosa(33 / 1.0514622), edges: 30},
};
const tint = (hex: string, m: number) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(m > 1 ? v + (255 - v) * (m - 1) : v * m))).toString(16).padStart(2, '0'); }).join('');
/** 볼록한 입체를 비스듬히 내려다본 모습. 앞을 보는 면만 그려요 */
function view(faces: P3[][], color: string, ry: number, rx: number): string {
  const all = faces.flat(), mid = [0, 1, 2].map(i => (Math.max(...all.map(p => p[i])) + Math.min(...all.map(p => p[i]))) / 2);
  const turn = (p: P3): P3 => { const x = p[0] - mid[0], y = p[1] - mid[1], z = p[2] - mid[2], a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry); return [a, y * Math.cos(rx) - b * Math.sin(rx), y * Math.sin(rx) + b * Math.cos(rx)]; };
  return faces.map(q => q.map(turn)).map(q => { const c = [0, 1, 2].map(i => q.reduce((s, p) => s + p[i], 0) / q.length), u = [0, 1, 2].map(i => q[1][i] - q[0][i]), v = [0, 1, 2].map(i => q[2][i] - q[0][i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n); n = n.map(x => x / l); if (n[0] * c[0] + n[1] * c[1] + n[2] * c[2] < 0) n = n.map(x => -x); return {q, n}; })
    .filter(x => x.n[2] > 0.01).map(({q, n}) => shape(poly(q.map(p => [p[0], -p[1]] as Pt)), tint(color, 0.95 + 0.42 * (n[1] * 0.75 - n[0] * 0.6 + n[2] * 0.2)), 0.8)).join('');
}
export const flap = ([p, q]: [Pt, Pt], out: Pt, d = 6.5): Pt[] => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / l, uy = (q[1] - p[1]) / l; let nx = -uy, ny = ux; if (nx * (p[0] - out[0]) + ny * (p[1] - out[1]) < 0) { nx = -nx; ny = -ny; } const e = d * 1.65; return [p, [p[0] + ux * e + nx * d, p[1] + uy * e + ny * d], [q[0] - ux * e + nx * d, q[1] - uy * e + ny * d], q]; };
const heart = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const same = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6;
const owner = (n: Net, [p, q]: [Pt, Pt]) => n.faces.find(fc => fc.some(a => same(a, p)) && fc.some(a => same(a, q)))!;
/** 면마다 안쪽에 작은 면을 그려 반짝임을 색으로 나타내게 해요 */
const facet = (p: Pt[]) => { const [cx, cy] = heart(p), inner = p.map(([x, y]) => [cx + (x - cx) * 0.45, cy + (y - cy) * 0.45] as Pt); return poly(inner) + p.map((a, i) => `M${f(a[0])} ${f(a[1])}L${f(inner[i][0])} ${f(inner[i][1])}`).join(''); };
export const net = (g: Pick<Gem, 'net'>, deco: string, color = '') => { const n = g.net, edges = n.faces.flatMap(p => p.map((a, i) => [a, p[(i + 1) % p.length]] as [Pt, Pt])), eq = (a: [Pt, Pt], b: [Pt, Pt]) => (same(a[0], b[0]) && same(a[1], b[1])) || (same(a[0], b[1]) && same(a[1], b[0])), tab = (e: [Pt, Pt]) => n.tabs.some(t => eq(t, e));
  const inner = edges.filter((e, i) => tab(e) || edges.some((x, j) => j !== i && eq(x, e))), outer = edges.filter(e => !inner.includes(e)), d = (l: [Pt, Pt][]) => l.map(([a, b]) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`).join('');
  return n.tabs.map(t => { const q = flap(t, heart(owner(n, t))); return glue(poly(q)) + cut(poly(q, false)); }).join('') + n.faces.map((p, i) => shape(poly(p), color ? tint(color, deco === 'flat' ? 1 : 0.8 + (i % 4) * 0.2) : '#fff', 0, 'none')).join('') + (deco === 'shine' ? stroke(n.faces.map(facet).join(''), 0.45, color ? INK : '#8B93A0') : '') + fold(d(inner.filter((e, i) => !inner.slice(0, i).some(x => eq(x, e)))), 0.55) + cut(d(outer)); };
const netSize = (g: Gem) => { const p = g.net.faces.flat(); return [Math.max(...p.map(q => q[0])), Math.max(...p.map(q => q[1]))]; };
const GEMC: Record<string, string> = {octa: C.blue, crystal: C.purple, icosa: '#E8566F'};
const jewel = (id: string, s: number, color = GEMC[id]) => at(0, 0, view(GEMS[id].solid, color, id === 'crystal' ? 0.32 : 0.42, id === 'crystal' ? 0.28 : 0.38), s);
const glint = (x: number, y: number, s: number) => shape(poly(range(8).map(i => polar(x, y, i % 2 ? s * 0.3 : s, (i * Math.PI) / 4))), C.yellow, 0.5);

/* ───────── 종이 카네이션 ───────── */
/** 가장자리가 톱니 같은 꽃잎 한 겹. 바깥에서 안쪽 r0까지 여덟 번 가위집을 내요 */
const ruff = (r: number, c: string, sw = 0.9, slit = true) => shape(poly(range(64).map(i => polar(0, 0, r * (i % 2 ? 0.93 : 1), (i * Math.PI) / 32))), c, sw) + (slit ? stroke(range(8).map(i => { const a = ((i + 0.5) * Math.PI) / 4 + Math.PI / 64, p = polar(0, 0, r * 0.95, a), q = polar(0, 0, r * 0.36, a); return `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; }).join(''), sw) : '');
const PINKS: Record<string, string[]> = {red: ['#D93A3A', '#EC5A55', '#F77F78'], pink: ['#EE6F93', '#F78DA7', '#FBB3C4'], mix: ['#EE6F93', '#FFF1DC', '#F0564A']};
const bloom = (tone: string, n = 3) => [40, 31, 22].slice(0, n).map((r, i) => range(8).map(j => at(0, 0, shape(`M0 ${-r * 0.25}L${-r * 0.3} ${-r * 0.82}L${-r * 0.2} ${-r * 0.97}L${-r * 0.1} ${-r * 0.88}L0 ${-r}L${r * 0.1} ${-r * 0.88}L${r * 0.2} ${-r * 0.97}L${r * 0.3} ${-r * 0.82}Z`, PINKS[tone][i], 0.8), 1, j * 45 + i * 22)).join('')).join('') + (n === 3 ? shape(ellPath(0, 0, 6), PINKS[tone][0], 0.7) + stroke('M-3 0q1.5 -3 3 0t3 0', 0.7) : '');
const LEAF = 'M0 0C10 -10 14 -30 0 -56C-14 -30 -10 -10 0 0Z';
const leaves = (c: boolean, sw = 0.9) => pair(s => at(0, 0, shape(LEAF, k(c, C.green), sw) + stroke('M0 -4V-46', 0.6), 1, s * 34 + 180));
const SAY: Record<string, [string, string, string[]]> = {parent: ['사랑해요', '어버이날', ['어깨 주물러 드리기', '설거지 돕기', '빨래 개기', '꼭 안아 드리기']], teacher: ['고맙습니다', '스승의 날', ['칠판 깨끗이 지우기', '먼저 인사하기', '책 정리 돕기', '노래 불러 드리기']], friend: ['축하해', '생일', ['같이 놀기', '간식 나눠 먹기', '그림 그려 주기', '숙제 같이 하기']]};
const ribbon = (say: string, c: boolean, w = 88) => shape(`M${-w / 2} -9H${w / 2}L${w / 2 - 7} 0L${w / 2} 9H${-w / 2}L${-w / 2 + 7} 0Z`, k(c, C.yellow), 0.9) + label(0, 3.2, say, 9);

/* ───────── 강강술래 달맞이 ───────── */
/** 한 사람은 너비 30, 손은 양쪽 끝(±15, 38)에서 이웃과 이어져요 */
const DRESS = [[C.yellow, C.red], [C.pink, C.navy], ['#C6E48B', C.purple], [C.sky, '#E8566F'], [C.orange, C.teal], ['#fff', C.blue]];
const dancer = (i: number, c: boolean, stage: 'edge' | 'fill') => { const [top, skirt] = DRESS[i % 6], girl = i % 2 === 0, q: [string, string][] = [
  [ellPath(-4.5, 84, 4.2, 2.6) + ellPath(4.5, 84, 4.2, 2.6), '#fff'],
  [girl ? 'M-6 42C-9 56 -13 68 -13.5 80Q0 85 13.5 80C13 68 9 56 6 42Z' : 'M-8 46C-12 60 -11 76 -8 82H-1L0 66L1 82H8C11 76 12 60 8 46Z', skirt],
  ['M-6 29L-16 34V43L-7 41ZM6 29L16 34V43L7 41Z', top], [girl ? 'M-7 28H7L8 45H-8Z' : 'M-7 28H7L9 52H-9Z', top],
  ...(girl ? [['M5 16L10 34L6.5 35L2 18Z', '#3A2A24']] as [string, string][] : []), [ellPath(0, 16, 9.2, 10), '#FFE0C2'],
  [girl ? 'M-9.3 15C-10 2 10 2 9.3 15Q5 8 0 7.5Q-5 8 -9.3 15Z' : 'M-9.3 15C-10 2 10 2 9.3 15L5 10H-5Z', '#3A2A24']];
  return stage === 'edge' ? q.map(([d]) => shape(d, INK, 2.2)).join('') : q.map(([d, v]) => shape(d, v === '#3A2A24' && !c ? '#fff' : k(c, v), 0.55)).join('') + dot(-3.4, 16.5, 0.9) + dot(3.4, 16.5, 0.9) + stroke('M-2.5 20.5Q0 22.5 2.5 20.5', 0.6) + shape('M0 29L-3 42H-0.5L0.5 32L2.5 38H4.5Z', k(c, C.red), 0.4) + (girl ? stroke('M-4 48L-8 79M0 48V81M4 48L8 79', 0.4) : ''); };
const row = (c: boolean, from = 0, n = 6) => range(n).map(i => at(15 + i * 30, 0, dancer(i + from, c, 'edge'))).join('') + range(n).map(i => at(15 + i * 30, 0, dancer(i + from, c, 'fill'))).join('') + stroke(range(n - 1).map(i => `M${30 + i * 30} 35V42`).join(''), 0.4, GUIDE);
/** 둘을 십자로 끼우는 달. 아래를 평평하게 잘라 세워요 */
const moonDisc = (c: boolean, slot: 'top' | 'bottom' | '', art: string) => shape('M-23.7 37A44 44 0 1 1 23.7 37Z', k(c, '#FFE58A'), 0.9) + art + (slot === 'top' ? shape(boxPath(-0.4, -44, 0.8, 41), '#C9CED6', 0.6) : slot === 'bottom' ? shape(boxPath(-0.4, -3, 0.8, 40), '#C9CED6', 0.6) : '');
const crater = (c: boolean) => [[-24, -16, 6], [22, 20, 7], [28, -14, 4], [-18, 24, 4]].map(([x, y, r]) => shape(ellPath(x, y, r), k(c, '#F7D25C'), 0.5)).join('');
/** 달 토끼가 떡을 찧는 절구 */
const PESTLE = stroke('M-12 -26L4 -4', 2.4) + shape('M-9 -4H11L7 6L10 15H-8L-5 6Z', '#fff', 0.7);
const party = (n = 5) => { const N = 8, a = (i: number) => ((i + 0.5) * 2 * Math.PI) / N, p = range(N).map(i => ({i, x: 50 + 36 * Math.sin(a(i)), y: 57 + 13 * Math.cos(a(i))})).sort((u, v) => u.y - v.y); const one = (q: {i: number; x: number; y: number}) => at(q.x, q.y - 34 * (0.42 + (q.y - 44) * 0.006), dancer(q.i, true, 'edge') + dancer(q.i, true, 'fill'), 0.42 + (q.y - 44) * 0.006);
  return shape(ellPath(50, 83, 47, 13), '#A6D155', 0.6) + p.slice(0, 4).map(one).join('') + at(50, 38, moonDisc(true, '', crater(true)), 0.62) + (n > 4 ? p.slice(4).map(one).join('') : ''); };

export const MOVE: Activity[] = [
  {
    id: 'talk', name: '말하는 입 카드', kind: 'make', grades: [1, 3, 5], minutes: 40,
    intro: '카드를 열었다 닫으면 종이 입이 뻐끔뻐끔 말을 해요.',
    materials: ['학습지 2장', '색연필이나 사인펜', '가위', '풀'], standards: ['4미02-02', '4미01-02', '4미02-04', '6미02-05'],
    options: [{id: 'who', label: '주인공', choices: Object.entries(MOUTH).map(([i, x]) => [i, x.name])}],
    example: o => at(50, 56, shape('M-95 -56L0 -50L95 -56V56L0 62L-95 56Z', C.cream, 1) + stroke('M0 -50V62', 0.5, GUIDE) + talking(o.who), 0.5) + shape('M58 6H92Q96 6 96 10V18Q96 22 92 22H70L64 29V22H58Q54 22 54 18V10Q54 6 58 6Z', '#fff', 0.7) + label(75, 16, o.who === 'frog' ? '개굴!' : o.who === 'chick' ? '삐약!' : o.who === 'shark' ? '냠냠!' : '크앙!', 6),
    sheets: o => [
      {title: '말하는 입 카드', note: '위 카드를 색칠하고 오려요. 아래에는 같은 입으로 나만의 친구를 그려요.', body: [0, 1].map(i => at(95, 56 + i * 122, shape(boxPath(-95, -56, 190, 112), '#fff', 0.9) + (i ? fold('M0 -56V56', 0.6) + fold(lips(o.who), 0.6) + cut(`M${-MOUTH[o.who].L} 0H${MOUTH[o.who].L}`, 1.2) + small(-90, -49, '내가 그리는 친구') : mouthCard(o.who, false)))).join('') + legend(62, 246, ['cut', 'fold'])},
      {title: '카드 겉장', note: '오려서 반으로 접고, 입 카드 뒤에 붙여요. 가운데 입속에는 풀칠하지 않아요.', body: [0, 1].map(i => at(95, 56 + i * 122, back(false, glue(boxPath(-94.5, -55.5, 12, 111) + boxPath(82.5, -55.5, 12, 111)) + fold('M0 -56V56', 0.6) + shape(`M${-MOUTH[o.who].L - 6} 0L0 ${-MOUTH[o.who].a - 6}L${MOUTH[o.who].L + 6} 0L0 ${MOUTH[o.who].b + 6}Z`, '#fff', 0.5) + small(0, -2, '입속: 분홍색으로', 4, 'middle') + small(0, 5, '칠해요', 4, 'middle') + small(-76, 46, '친구가 하는 말') + line(-48, 47, 44) + line(6, 47, 72)))).join('') + legend(48, 246, ['cut', 'fold', 'glue'])}],
    steps: [
      {text: '색칠하고 카드의 바깥 선을 오려요.', art: o => at(36, 28, back(false, mouthCard(o.who, true)), 0.36) + crayon(66, 46, C.green, -40, 0.7)},
      {text: '반으로 접고, 접힌 쪽에서 굵은 선만 잘라요.', art: () => shape(boxPath(24, 6, 34, 44), '#fff', 0.9) + stroke('M24 6V50', 1.6, C.red) + cut('M24 28H42', 1.4) + scissors(18, 28, 180, 0.8)},
      {text: '잘린 위아래를 세모로 접었다가 다시 펴요.', art: () => shape('M24 6H58V50H24V38L42 28L24 18Z', '#fff', 0.9) + shape('M42 28L24 18L36.5 15.5Z', '#FFD9D2', 0.8) + shape('M42 28L24 38L36.5 40.5Z', '#FFD9D2', 0.8) + arrow(22, 24, 34, 11, -0.4) + arrow(22, 32, 34, 45, 0.4)},
      {text: '카드를 살짝 열고 세모를 앞으로 밀어 꺼내요.', art: o => at(40, 28, shape('M-95 -56L0 -50L95 -56V56L0 62L-95 56Z', '#fff', 1) + talking(o.who, 0.6), 0.38) + arrow(6, 50, 24, 34, 0.2)},
      {text: '겉장의 입속을 칠하고 양옆에 풀칠해 붙여요.', art: o => at(40, 28, back(true, shape(lips(o.who), '#E8566F', 0.6) + glue(boxPath(-94, -55, 14, 110) + boxPath(80, -55, 14, 110)) + stroke('M0 -56V56', 0.6, GUIDE)), 0.36)},
      {text: '카드를 열었다 닫으며 목소리를 내 봐요.', art: o => at(19, 28, talking(o.who, 0.3), 0.19) + arrow(37, 28, 43, 28) + at(61, 28, talking(o.who, 1.1), 0.19)},
    ],
    mine: '입속에 혀, 사탕, 작은 쪽지를 붙여 보세요. 입을 두 개 내면 둘이서 이야기하는 카드가 돼요.',
    guide: {goal: '칼집 하나와 접는 선 네 개로 종이가 움직이는 원리를 찾고, 어울리는 인물과 말을 꾸며요.',
      flow: [['5분', '다 만든 카드를 열고 닫으며 어떻게 움직이는지 살펴봐요.'], ['10분', '색칠해요.'], ['12분', '자르고 접어 입을 꺼내요.'], ['8분', '겉장을 붙이고 할 말을 써요.'], ['5분', '짝과 카드끼리 대화해요.']],
      ask: ['카드를 닫을 때 입은 어느 쪽으로 움직이나요?', '칼집을 더 길게 내면 입이 어떻게 될까요?', '이 친구는 어떤 목소리로 말할까요?'],
      easier: '어른이 칼집을 내고 세모를 한 번 접어 자국을 내 줘요.', harder: '아래 빈 카드에서 입의 모양을 바꾸어 부리, 주둥이, 큰 입을 비교해요.', look: '접는 방향을 여러 번 바꿔 보며 움직임을 살피는지 봐요.', home: '생일이나 고마운 날에 하고 싶은 말을 카드 친구가 대신 전하게 해 보세요.'},
  },
  {
    id: 'pull', name: '당기면 바뀌는 그림', kind: 'make', grades: [1, 3, 5], minutes: 45,
    intro: '종이 띠를 쓱 당기면 창 속 그림이 하나씩 바뀌어요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 2장', '색연필', '가위', '풀'], standards: ['4미02-05', '4미02-02', '6미02-01', '6미02-05'],
    options: [{id: 'set', label: '그림', choices: Object.entries(SHOWS).map(([i, x]) => [i, x.name])}],
    example: o => at(21, 26, pulled(o.set, 1), 0.5),
    safety: '창은 종이를 살짝 접어 가위집을 낸 다음 오려요. 칼은 어른이 써요.',
    sheets: o => [
      {title: '당기는 그림: 앞판과 뒤판', note: '앞판을 색칠하고 회색 창을 잘라 내요. 뒤판의 회색 칸 두 곳에만 풀칠해 앞판 뒤에 붙여요.', body: at(45, 0, SHOWS[o.set].front(false) + shape(boxPath(28, 28, 44, 44), '#C9CED6', 0.9) + stroke(boxPath(0, 0, 100, 100), 0.9)) + small(40, 10, '앞판', 5, 'end') + at(45, 116, shape(boxPath(0, 0, 100, 100), '#fff', 0.9) + glue(boxPath(0.5, 0.5, 99, 19) + boxPath(0.5, 80.5, 99, 19)) + small(50, 52, '띠가 지나가는 길 (풀칠하지 않아요)', 4.4, 'middle')) + small(40, 126, '뒤판', 5, 'end') + legend(48, 230, ['cut', 'waste', 'glue'])},
      {title: '당기는 그림: 띠', note: '띠를 오려 앞판과 뒤판 사이에 끼워요. 오른쪽 그림부터 차례로 나와요. 빈 띠에는 내 이야기를 그려요.', body: strip(o.set, false) + [1, 2].map(i => at(0, i * 72, strip('mine', false))).join('') + small(0, 222, `창에 이야기가 생겨요: ${SHOWS[o.set].tell}`, 4.8) + line(0, 236, 190)}],
    steps: [
      {text: '앞판과 띠를 색칠해요.', art: o => at(4, 5, SHOWS[o.set].front(true) + shape(boxPath(28, 28, 44, 44), '#C9CED6', 0.9), 0.4) + at(47, 18, strip(o.set, true, 1.6), 0.165) + crayon(54, 44, C.orange, -20, 0.8)},
      {text: '바깥 선을 오리고 회색 창을 잘라 내요.', art: o => at(18, 5, SHOWS[o.set].front(true) + shape(boxPath(28, 28, 44, 44), '#fff', 1.6), 0.46) + scissors(60, 32, 190, 0.8)},
      {text: '뒤판의 위아래에만 풀칠해 붙여요.', art: () => at(6, 8, shape(boxPath(0, 0, 100, 100), '#fff', 1.6) + glue(boxPath(1, 1, 98, 19) + boxPath(1, 80, 98, 19)), 0.38) + arrow(46, 27, 52, 27) + at(54, 14, shape(boxPath(0, 0, 100, 100), '#fff', 2.4) + shape(boxPath(28, 28, 44, 44), '#C9CED6', 2), 0.24)},
      {text: '가운데 길로 띠를 끼워요.', art: o => at(40, 12, pulled(o.set, 0), 0.27) + arrow(10, 46, 32, 46)},
      {text: '띠를 당겨 그림을 바꾸며 이야기해요.', art: o => at(14, 12, pulled(o.set, 2), 0.28) + arrow(46, 48, 70, 48)},
    ],
    mine: '띠를 더 길게 이어 붙이면 네 장면, 다섯 장면도 돼요. 창을 동그라미나 문 모양으로 바꿔도 좋아요.',
    guide: {goal: '창과 띠의 관계를 이해하고, 장면이 바뀌는 차례를 정해 이야기를 만들어요.',
      flow: [['5분', '띠를 당기면 무엇이 나올지 짐작해요.'], ['15분', '앞판과 띠를 색칠해요.'], ['12분', '오리고 붙여 띠를 끼워요.'], ['8분', '빈 띠에 내 장면을 그려요.'], ['5분', '당기면서 이야기를 들려줘요.']],
      ask: ['세 그림의 차례를 바꾸면 이야기가 어떻게 달라지나요?', '띠가 잘 움직이려면 어디에 풀칠하지 말아야 할까요?', '생활에서 이렇게 바뀌는 그림을 본 적이 있나요?'],
      easier: '창은 어른이 미리 잘라 주고 띠를 꾸미는 데 집중해요.', harder: '‘내가 그리기’로 앞판과 띠를 모두 스스로 꾸며요.', look: '창에 보이는 부분을 생각하며 장면을 계획하는지 살펴봐요.', home: '아침마다 ‘내 기분’ 띠를 당겨 오늘의 마음을 보여 주세요.'},
  },
  {
    id: 'gem', name: '종이 보석', kind: 'make', grades: [3, 5], minutes: 50,
    intro: '평평한 종이를 접어 반짝이는 입체 보석을 만들어요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '색연필', '가위', '풀', '자'], standards: ['6미02-05', '6미02-03', '4미02-02', '6미02-04'],
    options: [{id: 'gem', label: '보석', choices: Object.entries(GEMS).map(([i, x]) => [i, x.name])}, {id: 'deco', label: '면', choices: [['shine', '반짝이는 선'], ['plain', '빈 면']]}],
    example: o => at(50, 50, jewel(o.gem, o.gem === 'crystal' ? 0.78 : 1.1)) + glint(17, 24, 7) + glint(84, 32, 5) + glint(80, 82, 6),
    sheets: o => { const g = GEMS[o.gem], [w, h] = netSize(g); return [{title: `종이 보석: ${g.name}`, note: '색칠하고 바깥 선을 오려요. 점선은 자를 대고 모두 뒤로 접은 다음, 회색 칸에 풀칠해요.', body: at((186 - w) / 2, 10, net(g, o.deco)) + (o.gem === 'icosa' ? at((186 - w) / 2, 124, net(g, 'plain')) : '') + (o.gem === 'icosa' ? '' : small(4, h + 38, '빛이 오는 쪽을 정하고, 밝은 면·보통 면·어두운 면을 나누어 칠해 보세요.', 4.6) + range(3).map(i => shape(boxPath(4 + i * 30, h + 44, 26, 12), '#fff', 0.6) + small(17 + i * 30, h + 62, ['밝게', '보통', '어둡게'][i], 4, 'middle')).join('')) + legend(48, 245, ['cut', 'fold', 'glue'])}]; },
    steps: [
      {text: '빛을 생각하며 면마다 밝기를 다르게 칠해요.', art: o => { const [w, h] = netSize(GEMS[o.gem]), s = Math.min(66 / w, 48 / h); return at(40 - (w * s) / 2, 28 - (h * s) / 2, net(GEMS[o.gem], '', GEMC[o.gem]), s); }},
      {text: '풀칠하는 회색 칸까지 함께 오려요.', art: o => { const [w, h] = netSize(GEMS[o.gem]), s = Math.min(52 / w, 46 / h); return at(32 - (w * s) / 2, 28 - (h * s) / 2, net(GEMS[o.gem], '', GEMC[o.gem]), s) + scissors(70, 28, 180, 0.8); }},
      {text: '자를 대고 점선을 모두 뒤로 접어요.', art: () => shape('M10 40L30 12L50 40Z', '#A9C8F0', 0.8) + shape('M30 12L50 40L68 24Z', '#6E9FDE', 0.8) + stroke('M30 12L50 40', 1.8, C.red) + arrow(66, 14, 54, 6, -0.3)},
      {text: '한 칸씩 풀칠하고 열까지 세며 눌러요.', art: () => shape('M14 38L36 10L46 34Z', '#A9C8F0', 0.8) + shape('M46 34L36 10L62 22Z', '#6E9FDE', 0.8) + shape('M14 38L46 34L44 41L20 44Z', '#E3E6EB', 0.8) + arrow(66, 44, 48, 40, 0.3)},
      {text: '여러 개를 모아 보석 상자를 꾸며요.', art: () => at(20, 32, jewel('octa', 0.42)) + at(42, 26, jewel('crystal', 0.38)) + at(63, 33, jewel('icosa', 0.46)) + glint(31, 8, 4) + glint(70, 11, 3)},
    ],
    mine: '실을 끼워 창가에 걸거나, 풀칠하기 전에 안에 작은 비밀 쪽지를 넣어 보세요.',
    guide: {goal: '전개도가 입체가 되는 과정을 경험하고, 밝고 어두운 면의 색으로 반짝임을 나타내요.',
      flow: [['5분', '빛나는 물건 사진을 보며 밝은 면과 어두운 면을 찾아요.'], ['15분', '면마다 밝기를 정해 색칠해요.'], ['10분', '천천히 오려요.'], ['15분', '접고 풀칠해 완성해요.'], ['5분', '모아 놓고 빛을 비추며 감상해요.']],
      ask: ['같은 파란색인데 왜 면마다 다르게 보일까요?', '이 점선끼리는 어디에서 만날까요?', '내 보석에는 어떤 힘이 있을까요?'],
      easier: '‘여덟 면 보석’부터 만들고, 접는 선은 어른이 자로 눌러 자국을 내 줘요.', harder: '‘스무 면 보석’에 도전하거나, 전개도를 1.5배로 키워 그려 봐요.', look: '면의 밝기를 견주며 칠하고, 접은 모습을 떠올리며 순서를 정하는지 살펴봐요.', home: '한 번에 다 붙이려 하지 말고, 한 칸이 마른 다음 옆 칸으로 넘어가면 깔끔해요.'},
  },
  {
    id: 'carna', name: '종이 카네이션', kind: 'make', grades: [0, 1, 3], minutes: 40,
    intro: '톱니 꽃잎 세 겹을 세워 시들지 않는 꽃을 선물해요.',
    materials: ['학습지 2장', '색연필', '가위', '풀', '클립이나 셀로판테이프'], standards: ['4미01-04', '4미02-04', '4미02-02', '4미02-05'],
    options: [{id: 'say', label: '누구에게', choices: [['parent', '어버이날'], ['teacher', '스승의 날'], ['friend', '생일']]}, {id: 'tone', label: '보기 색', choices: [['red', '빨강'], ['pink', '분홍'], ['mix', '섞어서']]}],
    example: o => at(50, 52, leaves(true), 0.85) + at(50, 82, ribbon(SAY[o.say][0], true), 0.86) + at(50, 38, bloom(o.tone), 0.86),
    sheets: o => [
      {title: '종이 카네이션', note: '바깥 선을 오린 다음, 꽃잎 사이의 굵은 선을 안쪽까지만 잘라요. 가운데는 자르지 않아요.', nameOnly: true, body: at(48, 48, ruff(44, '#fff')) + at(143, 40, ruff(35, '#fff')) + at(143, 108, ruff(27, '#fff')) + [[48, 48, '①'], [143, 40, '②'], [143, 108, '③']].map(([x, y, t]) => small(+x, +y + 2, String(t), 6, 'middle')).join('') + [22, 74].map(x => at(x, 170, shape(LEAF, '#fff', 0.9) + stroke('M0 -4V-46', 0.5), 1.1)).join('') + at(48, 196, ribbon(SAY[o.say][0], false)) + at(48, 222, ribbon('', false)) + at(143, 178, shape(ellPath(0, 0, 26), '#fff', 0.9) + small(0, -2, '받침', 5, 'middle') + small(0, 6, '여기에 모두 붙여요', 4, 'middle')) + small(143, 214, '띠에 쓸 말을 적어도 좋아요', 4, 'middle') + legend(78, 246, ['cut'])},
      {title: '마음 쿠폰', note: '내가 정말 할 수 있는 일을 골라요. 그림을 그리고 오려서 꽃과 함께 드려요.', nameOnly: true, body: range(6).map(i => { const x = (i % 2) * 97, y = Math.floor(i / 2) * 80; return shape(boxPath(x, y, 93, 74), '#fff', 0.9) + stroke(boxPath(x + 3, y + 3, 87, 68), 0.4, GUIDE, 'stroke-dasharray="1 1.6"') + label(x + 46.5, y + 15, SAY[o.say][2][i] ?? '', 6) + (i > 3 ? line(x + 14, y + 16, 65) : '') + shape(boxPath(x + 9, y + 21, 75, 36), '#fff', 0.4, '#AEB6C2') + small(x + 9, y + 66, '쓰는 날까지') + line(x + 32, y + 67, 22) + small(x + 58, y + 66, '이름') + line(x + 67, y + 67, 17); }).join('') + legend(78, 245, ['cut'])}],
    steps: [
      {text: '꽃잎 세 장을 색칠하고 오려요.', art: o => at(18, 28, ruff(40, PINKS[o.tone][0], 1.6, false), 0.4) + at(45, 28, ruff(40, PINKS[o.tone][1], 1.8, false), 0.32) + at(67, 28, ruff(40, PINKS[o.tone][2], 2, false), 0.24)},
      {text: '굵은 선 여덟 개를 안쪽까지만 잘라요.', art: o => at(30, 28, ruff(44, PINKS[o.tone][0], 1.6), 0.54) + scissors(66, 24, 192, 0.8)},
      {text: '꽃잎을 연필에 감아 위로 세워요.', art: o => at(36, 34, range(5).map(i => at(0, 0, shape('M-6 0L-9 -26L-4 -30L0 -26L4 -30L9 -26L6 0Z', PINKS[o.tone][i % 2], 0.8), 1, (i - 2) * 28)).join('') + shape(ellPath(0, 2, 12, 5), PINKS[o.tone][0], 0.8)) + crayon(56, 14, C.yellow, 30, 0.9) + arrow(12, 38, 12, 18, -0.4)},
      {text: '큰 것부터 엇갈리게 가운데를 붙여요.', art: o => at(24, 28, bloom(o.tone, 2), 0.46) + arrow(56, 28, 46, 28) + at(66, 28, ruff(40, PINKS[o.tone][2], 2), 0.24)},
      {text: '받침에 잎, 띠, 꽃을 차례로 붙여요.', art: o => at(40, 30, leaves(true), 0.46) + at(40, 47, ribbon(SAY[o.say][0], true), 0.46) + at(40, 22, bloom(o.tone), 0.46)},
    ],
    mine: '색을 섞어 세상에 없는 카네이션을 만들어 보세요. 가운데에 가족의 얼굴을 작게 그려 넣어도 좋아요.',
    guide: {goal: '평평한 종이를 자르고 말아 꽃의 풍성함을 나타내고, 고마운 마음을 담아 전해요.',
      flow: [['5분', '고마운 사람과 고마운 일을 떠올려요.'], ['10분', '색칠해요.'], ['15분', '오리고 가위집을 내요.'], ['10분', '꽃잎을 세워 붙이고 쿠폰을 써요.']],
      ask: ['누구에게 주고 싶나요? 왜 고마운가요?', '꽃잎을 세우니 무엇이 달라졌나요?', '쿠폰에는 내가 정말 할 수 있는 일을 적었나요?'],
      easier: '톱니 가장자리는 둥글게 오려도 괜찮아요. 가위집은 네 번만 내요.', harder: '학습지를 두 장 써서 여섯 겹으로 풍성하게 만들어요.', look: '받는 사람을 떠올리며 색과 말을 고르는지 살펴봐요.', home: '옷에 달 때는 핀 대신 셀로판테이프나 클립을 쓰면 안전해요.'},
  },
  {
    id: 'gang', name: '강강술래 달맞이', kind: 'make', grades: [1, 3, 5], minutes: 60,
    intro: '둥근 달을 세우고, 손에 손을 잡은 친구 열둘이 빙 둘러서요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 2장', '색연필', '가위', '풀'], standards: ['6미03-01', '4미02-05', '4미03-03', '6미03-03'],
    options: [{id: 'moon', label: '달', choices: [['rabbit', '토끼가 사는 달'], ['wish', '소원만 쓰는 달']]}],
    example: () => party(),
    sheets: o => [
      {title: '손잡은 친구들', note: '한복을 저마다 다른 색으로 칠해요. 여섯 명이 손을 잡은 채로 바깥 선을 한 줄씩 오려요.', body: [0, 1].map(i => at(0, 8 + i * 112, glue(boxPath(180, 34, 9, 9)) + cut('M180 34H189V43H180') + row(false, i))).join('') + small(0, 103, '회색 칸을 옆줄 첫 친구의 소매 뒤에 붙여요. 두 줄을 이으면 열두 명이 둥글게 서요.', 4.2) + small(0, 226, '강강술래는 전라남도 바닷가 마을에서 한가위 밤에 달을 보며 손을 잡고 돌던 놀이예요.', 4.2) + legend(62, 243, ['cut', 'glue'])},
      {title: '둥근 달', note: '둘을 오리고 회색 틈을 잘라요. 틈끼리 끼우면 달이 십자로 서요.', body: at(46, 50, moonDisc(false, 'top', o.moon === 'rabbit' ? at(-22, 8, animal('rabbit', {sw: 1.8, body: true}), 0.28) + at(17, 20, PESTLE, 0.85) : crater(false))) + at(144, 50, moonDisc(false, 'bottom', crater(false))) + label(4, 112, '달에게 비는 소원', 6, {anchor: 'start'}) + small(4, 121, '나를 위한 소원') + range(2).map(i => line(4, 133 + i * 12, 182)).join('') + small(4, 158, '다른 사람을 위한 소원') + range(2).map(i => line(4, 170 + i * 12, 182)).join('') + small(4, 195, '한가위에 떠오르는 색과 냄새, 소리') + range(3).map(i => line(4, 207 + i * 12, 182)).join('') + legend(62, 245, ['cut', 'waste'])}],
    steps: [
      {text: '한복의 저고리와 치마 색을 골라 칠해요.', art: () => at(4, 6, row(true, 0, 3), 0.5) + crayon(54, 34, C.red, -30, 0.9)},
      {text: '손을 자르지 않게 조심하며 한 줄로 오려요.', art: () => at(3, 10, row(true, 0, 4), 0.42) + scissors(66, 40, 200, 0.8)},
      {text: '두 줄을 풀로 이어 둥글게 만들어요.', art: () => { const p = range(8).map(i => ({i, x: 40 + 28 * Math.sin(((i + 0.5) * Math.PI) / 4), y: 13 + 7 * Math.cos(((i + 0.5) * Math.PI) / 4)})).sort((a, b) => a.y - b.y); return p.map(q => at(q.x, q.y, dancer(q.i, true, 'edge') + dancer(q.i, true, 'fill'), 0.34)).join(''); }},
      {text: '달 두 장의 틈을 잘라 십자로 끼워요.', art: () => at(20, 28, moonDisc(true, 'top', crater(true)), 0.4) + label(41, 31, '+', 9) + at(62, 28, moonDisc(true, 'bottom', crater(true)), 0.4)},
      {text: '가운데에 달을 세우고 소원을 빌어요.', art: () => at(12, -1, party(), 0.56)},
    ],
    mine: '우리 반 친구들의 얼굴과 옷으로 바꿔 그려 보세요. 달 속에는 토끼 말고 누가 살고 있을까요?',
    guide: {goal: '강강술래에 담긴 어울림을 알아보고, 한복의 색 어울림을 살려 함께 노는 모습을 나타내요.',
      flow: [['10분', '강강술래 영상이나 사진을 보고 손을 잡고 한 바퀴 돌아 봐요.'], ['20분', '한복을 색칠해요.'], ['15분', '친구들과 달을 오려요.'], ['10분', '이어 붙이고 세워요.'], ['5분', '소원을 나누며 감상해요.']],
      ask: ['왜 둥글게 손을 잡고 돌았을까요?', '저고리와 치마의 색이 어떻게 어울리나요?', '우리 가족은 한가위에 무엇을 하나요?'],
      easier: '한 줄 여섯 명만 만들어 작은 원으로 세워요.', harder: '줄을 여러 개 이어 큰 원과 작은 원이 함께 돌게 꾸며요.', look: '색의 어울림을 생각하고, 전통 놀이의 뜻을 자기 말로 나타내는지 살펴봐요.', home: '손전등을 달 뒤에 두면 그림자가 벽에서 함께 돌아요.'},
  },
];
