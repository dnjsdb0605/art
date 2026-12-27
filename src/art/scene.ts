// 우리 전통과 상상에서 온 다섯 가지: 칠교 놀이, 나만의 책가도, 내가 만든 별자리, 가위로 그리는 그림, 글자에서 태어난 그림
import {FIGURES, TANS, placed, silhouette, solved} from './tangram.ts';
import {BRIGHT, C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, g, label, legend, polar, poly, rng, scissors, shape, shuffle, stroke, type Activity, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const range = (n: number) => Array.from({length: n}, (_, i) => i);
const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
const line = (x: number, y: number, w: number) => stroke(`M${f(x)} ${f(y)}h${f(w)}`, 0.35, '#AEB6C2');

/* ───────── 칠교 놀이 ───────── */
const FIG = Object.keys(FIGURES);
const board7 = (u: number, c: boolean, sw = 0.9) => TANS.map(t => shape(poly(t.p.map(([x, y]) => [x * u, y * u] as Pt)), k(c, t.c), sw)).join('');

/* ───────── 나만의 책가도 ───────── */
type Thing = (c: boolean) => string;
/** 바닥 가운데가 (0,0), 크기는 40×40 안쪽이에요 */
const THINGS: Record<string, Thing> = {
  books: c => [[-17, 34, C.blue], [-15, 30, C.yellow], [-16, 32, C.red], [-13, 26, C.green]].map(([x, w, q], i) => shape(boxPath(+x, -7 * (i + 1), +w, 7), k(c, String(q)), 0.8) + stroke(`M${+x + 5} ${-7 * (i + 1)}v7M${+x + 8} ${-7 * (i + 1)}v7`, 0.6)).join(''),
  jar: c => shape('M-6 -34H6V-30C18 -26 19 -10 8 0H-8C-19 -10 -18 -26 -6 -30Z', k(c, '#EEF3F7'), 0.9) + stroke('M-13 -21Q0 -17 13 -21M-14 -10Q0 -6 14 -10', 0.6) + shape(ellPath(0, -14, 3.6), k(c, C.blue), 0.7) + range(5).map(i => { const [x, y] = polar(0, -14, 5, (i * 2 * Math.PI) / 5); return shape(ellPath(x, y, 2), k(c, C.sky), 0.6); }).join(''),
  brush: c => stroke('M-4 -14L-9 -34M1 -14V-37M5 -14L10 -33', 1.6, c ? C.brown : INK) + [[-9, -34, -14], [1, -37, 0], [10, -33, 16]].map(([x, y, a]) => at(x, y, shape('M-2.2 1C-3 -4 -1 -6 0 -9C1 -6 3 -4 2.2 1Z', INK, 0.4), 0.8, a)).join('') + shape('M-10 -17H10V0H-10Z', k(c, C.teal), 0.9) + stroke('M-10 -13H10M-10 -4H10M-5 -13L0 -4L5 -13', 0.6),
  peach: c => shape('M-18 -8H18L13 0H-13Z', k(c, '#EEF3F7'), 0.9) + [[-8, -14], [8, -14], [0, -24]].map(([x, y]) => at(x, y, shape('M0 -8C9 -10 11 6 0 8C-11 6 -9 -10 0 -8Z', k(c, C.pink), 0.8) + stroke('M0 -8Q-3 0 0 6', 0.6) + shape('M0 -8Q5 -14 9 -10Q5 -6 0 -8Z', k(c, C.green), 0.6))).join(''),
  fan: c => shape('M0 0L-19 -20A27 27 0 0 1 19 -20Z', k(c, C.cream), 0.9) + stroke(range(5).map(i => { const [x, y] = polar(0, 0, 27.5, (i - 2) * 0.3); return `M0 0L${f(x)} ${f(y)}`; }).join('') + 'M-9 -9.5A13 13 0 0 1 9 -9.5', 0.6) + shape(ellPath(-7, -19, 2.6), k(c, C.red), 0.6) + shape(ellPath(6, -20, 3), k(c, C.red), 0.6),
  flower: c => stroke('M0 -14Q-2 -24 -9 -29M0 -14Q1 -26 8 -32M0 -14V-26', 1, c ? C.green : INK) + [[-10, -30, C.red], [9, -33, C.pink], [0, -27, C.yellow]].map(([x, y, q]) => range(5).map(i => { const [a, b] = polar(+x, +y, 3, (i * 2 * Math.PI) / 5); return shape(ellPath(a, b, 2.3), k(c, String(q)), 0.5); }).join('') + dot(+x, +y, 1.2)).join('') + shape('M-4 -15H4V-11C10 -9 10 -2 6 0H-6C-10 -2 -10 -9 -4 -11Z', k(c, C.navy), 0.9),
  scroll: c => [[-9, -5], [9, -5], [0, -14]].map(([x, y], i) => shape(ellPath(x, y, 8.5, 4.8), k(c, [C.cream, C.sky, '#F9CFA5'][i]), 0.8) + stroke(`M${x} ${y}m-4 0a4 2.4 0 1 1 4 2.4a2 1.4 0 1 1 1.6 -2.2`, 0.6)).join('') + stroke('M-14 -20Q0 -24 14 -20', 0),
  clock: c => shape('M-13 0V-24Q0 -40 13 -24V0Z', k(c, C.brown), 0.9) + shape(ellPath(0, -20, 8), '#fff', 0.8) + stroke('M0 -20V-25M0 -20L4 -18', 0.9) + shape(boxPath(-5, -8, 10, 6), k(c, C.yellow), 0.6),
};
const NAMES = Object.keys(THINGS);
export interface Cell { x: number; y: number; w: number; h: number; it: string }
/** W×H 책장을 세 줄기로 나누고, 줄기마다 칸의 높이를 달리해요 */
export function shelf(seed: number, W: number, H: number, fill: string): Cell[] {
  const r = rng(seed + 400), ws = shuffle(r, [0.8, 1, 1.2]).map(v => (v * W) / 3), out: Cell[] = [];
  let x = 0; let last = -1;
  ws.forEach(w => { let m = 3 + Math.floor(r() * 2); if (m === last) m = m === 3 ? 4 : 3; last = m; const hs = range(m).map(() => 0.8 + r() * 0.5), sum = hs.reduce((a, b) => a + b, 0); let y = 0; hs.forEach(h => { const q = (h * H) / sum; out.push({x, y, w, h: q, it: ''}); y += q; }); x += w; });
  const n = fill === 'none' ? 0 : fill === 'all' ? out.length : Math.round(out.length / 2), bag = [...shuffle(r, NAMES), ...shuffle(r, NAMES)];
  shuffle(r, range(out.length)).slice(0, n).forEach((i, j) => { out[i].it = bag[j]; });
  return out;
}
const chaek = (cells: Cell[], W: number, H: number, c: boolean, T: number, sw: number, guide = false) => shape(boxPath(-T, -T, W + 2 * T, H + 2 * T), k(c, C.brown), sw * 1.3) + cells.map(({x, y, w, h, it}, i) => {
  const d = Math.min(w, h) * 0.13, a = x + T / 2, b = y + T / 2, p = w - T, q = h - T, s = Math.min((p - d) / 44, (q - d) / 42);
  return shape(boxPath(a, b, p, q), k(c, ['#7E4B2A', '#6D3F23'][i % 2]), sw) + shape(boxPath(a + d, b, p - d, q - d), k(c, ['#E8D3A8', '#D8E6D0', '#F1C9B4'][i % 3]), sw * 0.8) + stroke(`M${f(a)} ${f(b + q)}L${f(a + d)} ${f(b + q - d)}`, sw * 0.8) + (it ? at(a + d + (p - d) / 2 - d * 0.3, b + q - d * 0.45, THINGS[it](c), s) : guide ? small(a + d + (p - d) / 2, b + (q - d) / 2 + 1, '내 보물', 4, 'middle') : ''); }).join('');

/* ───────── 내가 만든 별자리 ───────── */
export function sky(seed: number, n: number, Rr: number): [number, number, number][] {
  const r = rng(seed + 700), out: [number, number, number][] = [];
  for (let t = 0; t < 4000 && out.length < n; t++) { const a = r() * 2 * Math.PI, d = Math.sqrt(r()) * (Rr - 7), x = d * Math.cos(a), y = d * Math.sin(a); if (out.every(q => Math.hypot(q[0] - x, q[1] - y) > (Rr * 1.15) / Math.sqrt(n))) out.push([x, y, r() < 0.25 ? 1.7 : r() < 0.5 ? 1.2 : 0.8]); }
  return out;
}
const twinkle = (x: number, y: number, s: number, fill: string, sw = 0.5) => shape(poly(range(8).map(i => polar(x, y, i % 2 ? s * 0.42 : s, (i * Math.PI) / 4))), fill, sw);
/** 보기로 만든 고래자리 */
const WHALE: Pt[] = [[-32, 4], [-24, -10], [-6, -16], [12, -10], [22, 2], [30, -10], [38, -14], [33, -4], [36, 6], [20, 10], [-4, 16], [-24, 14]];
const whale = (stage: number, c = true) => (stage > 1 ? shape('M-33 4C-32 -14 -12 -20 4 -15C16 -11 20 -2 24 -2C24 -8 28 -16 40 -17C38 -10 36 -6 34 -3C38 0 40 4 38 9C30 8 26 8 20 11C6 20 -30 22 -33 4Z', c ? '#5E7BC4' : '#fff', 0.8, c ? '#A9BDF0' : INK) + dot(-24, 2, 1.6, c ? '#fff' : INK) + stroke('M-6 -18Q-8 -27 -14 -27M-6 -18Q-4 -27 3 -27', 1, c ? '#A9BDF0' : INK) : '') + (stage ? stroke(poly(WHALE), 0.9, c ? C.yellow : C.red) : '') + WHALE.map(([x, y], i) => twinkle(x, y, i % 3 ? 2.6 : 3.8, c ? C.yellow : '#fff')).join('');
const night = (stage: number, c = true) => shape(ellPath(50, 50, 46), k(c, '#25305E'), 1) + sky(3, 34, 46).filter(([x, y]) => Math.abs(y - 0) > 21 || Math.abs(x) > 42).map(([x, y, s]) => dot(50 + x, 50 + y, s * 0.8, c ? '#fff' : INK)).join('') + at(48, 50, whale(stage, c));

/* ───────── 가위로 그리는 그림 ───────── */
const soft = (p: Pt[]) => { const mid = (a: Pt, b: Pt) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`, n = p.length; return `M${mid(p[n - 1], p[0])}` + p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${mid(q, p[(i + 1) % n])}`).join('') + 'Z'; };
/** 바닷말처럼 손가락이 갈라진 잎. 높이 90, 너비 62 안쪽 */
function frond(r: () => number): string {
  const m = 3 + Math.floor(r() * 2), H = 84, st = H / (m + 0.6), side = (s: number) => range(m).flatMap(i => { const y = 38 - i * st, L = (30 - i * (m > 3 ? 3.5 : 5)) * (0.85 + r() * 0.2), w = st * 0.27, u = st * 0.34;
    return [[s * 3.4, y + w * 0.9], [s * L * 0.7, y + w - u], [s * L * 1.08, y + w * 0.9 - u * 1.6], [s * L * 1.08, y - w - u * 1.6], [s * L * 0.7, y - w - u], [s * 3.2, y - w * 1.15]] as Pt[]; });
  return soft([[3.4, 46], ...side(1), [4.5, -34], [4, -47], [-4, -47], [-4.5, -34], ...side(-1).reverse(), [-3.4, 46]]);
}
const FORMS: ((r: () => number) => string)[] = [frond, frond,
  r => { const n = 5 + Math.floor(r() * 3); return soft(range(n * 4).map(i => polar(0, 0, i % 4 < 2 ? 38 + r() * 5 : 14, ((i + (i % 4 < 2 ? 0 : 0)) * 2 * Math.PI) / (n * 4)))); },
  r => { const w = 9 + r() * 3, b = (d: number) => range(7).map(i => [(i % 2 ? 1 : -1) * 13 + d, -44 + i * 14.6] as Pt); return soft([...b(w), ...b(-w).reverse()]); },
  () => soft([[-30, 6], [-14, -6], [-24, -34], [-8, -42], [6, -12], [28, -22], [36, -14], [18, 4], [10, 20], [30, 36], [22, 44], [-2, 30], [-22, 26]]),
  r => { const q = 0.85 + r() * 0.2; return soft([[-4, -44], [18, -40 * q], [10, -22], [32, -8], [24, 14 * q], [30, 38], [6, 34], [-6, 46], [-22, 34 * q], [-16, 12], [-34, 2], [-26, -22 * q], [-12, -24]]); }];
const forms = (seed: number) => { const r = rng(seed + 60); return shuffle(r, FORMS).map(q => q(r)); };
const collage = (seed: number, stage = 3) => { const s = forms(seed), P = [[4, 4, 44, 40], [48, 4, 48, 28], [4, 44, 30, 52], [34, 44, 32, 52], [66, 32, 30, 34], [66, 66, 30, 30], [48, 32, 18, 12]], bg = [C.yellow, C.teal, C.pink, C.navy, C.orange, '#FFF1DC', C.red], fg = [C.navy, '#fff', C.green, C.yellow, C.blue, C.red];
  return P.map(([x, y, w, h], i) => shape(boxPath(x, y, w, h), stage > 1 ? bg[(i + seed) % 7] : '#fff', 0.5)).join('') + (stage > 2 ? [[26, 25, 0.42, -8], [73, 18, 0.27, 84], [19, 70, 0.5, 6], [50, 69, 0.47, -5], [82, 49, 0.33, 20], [81, 81, 0.3, -12]].map(([x, y, z, a], i) => at(x, y, shape(s[i], fg[i] === bg[([0, 1, 2, 3, 4, 5][i] + seed) % 7] ? '#fff' : fg[i], 1), z, a)).join('') : ''); };

/* ───────── 글자에서 태어난 그림 ───────── */
export const JAMO: Record<string, string> = {
  ㄱ: 'M-26 -26H26V32', ㄴ: 'M-26 -32V26H28', ㄷ: 'M28 -26H-26V26H28', ㄹ: 'M-26 -30H26V0H-26V30H28', ㅁ: 'M-26 -26H26V26H-26Z', ㅂ: 'M-26 -32V28H26V-32M-26 0H26', ㅅ: 'M0 -30C0 -4 -12 18 -30 30M0 -14C4 6 14 20 30 30',
  ㅇ: 'M-28 0A28 28 0 1 1 28 0A28 28 0 1 1 -28 0Z', ㅈ: 'M-28 -26H28M0 -26C0 -2 -12 18 -30 30M0 -8C4 8 14 20 30 30', ㅊ: 'M-10 -40H10M-28 -22H28M0 -22C0 0 -12 20 -30 32M0 -6C4 10 14 22 30 32', ㅋ: 'M-26 -26H26V32M-24 2H26', ㅌ: 'M28 -28H-26V28H28M-26 0H24', ㅍ: 'M-30 -26H30M-30 26H30M-13 -26V26M13 -26V26', ㅎ: 'M-10 -40H10M-28 -24H28M-17 12A17 17 0 1 1 17 12A17 17 0 1 1 -17 12Z',
};
const jamo = (j: string, fill = '#fff', w = 15, sw = 1) => stroke(JAMO[j], w) + stroke(JAMO[j], w - sw * 2, fill);
const SETS: Record<string, string> = {a: 'ㄱㄴㄷㄹ', b: 'ㅁㅂㅅㅇ', c: 'ㅈㅊㅋㅌ', d: 'ㅍㅎㅇㅅ'};
/** 보기: 수도꼭지, 의자, 눈 덮인 산, 웃는 해 */
const BORN: [string, string, string, (c: boolean) => [string, string]][] = [
  ['ㄱ', C.gray, '수도꼭지', c => [stroke('M-6 -34V-46M-18 -47H6', 5, c ? C.red : INK), [44, 58].map((y, i) => shape(`M26 ${y - 5}C32 ${y + 2} 30 ${y + 7} 26 ${y + 7}S20 ${y + 2} 26 ${y - 5}Z`, k(c, C.blue), 1, INK, `transform="translate(${i * 2} 0)"`)).join('')]],
  ['ㄴ', C.orange, '의자', c => [stroke('M-24 30V56M24 30V56', 5, c ? C.brown : INK), shape('M-14 16H26V2Q6 -4 -14 2Z', k(c, C.pink), 1)]],
  ['ㅅ', C.green, '눈 덮인 산', c => [shape(ellPath(30, -30, 9), k(c, C.yellow), 1), shape('M-8 -26Q0 -48 8 -26L4 -18L0 -24L-4 -18Z', '#fff', 1) + shape('M-40 38Q0 30 42 38V46H-40Z', k(c, '#A6D155'), 1)]],
  ['ㅇ', C.yellow, '웃는 해', c => [stroke(range(12).map(i => { const a = polar(0, 0, 40, (i * Math.PI) / 6), b = polar(0, 0, 50, (i * Math.PI) / 6); return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`; }).join(''), 3, c ? C.orange : INK), dot(-8, -4, 2.6) + dot(8, -4, 2.6) + stroke('M-9 6Q0 14 9 6', 1.8)]],
];
const born = (i: number, stage: number) => { const [j, col, , fn] = BORN[i], [back, front] = fn(stage > 1); return (stage ? back : '') + jamo(j, stage > 1 ? col : '#fff') + (stage ? front : ''); };

export const SCENE: Activity[] = [
  {
    id: 'chilgyo', name: '칠교 놀이', kind: 'cut', grades: [1, 3, 5], minutes: 40,
    intro: '일곱 조각을 모두 써서 집도, 고양이도, 로켓도 만들어요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '모양판 학습지', '색연필', '가위'], standards: ['4미02-05', '4미02-03', '6미03-01', '6미02-05'],
    options: [{id: 'fig', label: '맞출 모양', choices: Object.entries(FIGURES).map(([i, x]) => [i, x.name])}, {id: 'help', label: '모양판', choices: [['no', '겉모양만'], ['yes', '조각 선 보이기']]}],
    example: o => at(4, 6, board7(9, true)) + arrow(44, 24, 52, 28) + at(68, 62, solved(o.fig, 7.4)),
    sheets: o => [
      {title: '칠교 조각', note: '일곱 조각을 서로 다른 색이나 무늬로 칠한 다음 굵은 선을 오려요. 두 벌이니 친구와 나눠 써요.', body: at(4, 0, board7(20, false)) + at(106, 0, board7(20, false)) + label(95, 100, '이런 모양을 만들 수 있어요', 6) + FIG.map((q, i) => at(32 + (i % 3) * 63, 129 + Math.floor(i / 3) * 62, silhouette(q, 5.4)) + small(32 + (i % 3) * 63, 160 + Math.floor(i / 3) * 62, FIGURES[q].name, 4.4, 'middle')).join('') + legend(78, 243, ['cut'])},
      {title: `칠교 모양판: ${FIGURES[o.fig].name}`, note: '오린 조각 일곱 개를 모두 써서 빈틈없이 덮어요. 돌려도 되고 뒤집어도 돼요.', body: at(95, 108, o.help === 'yes' ? solved(o.fig, 20, false) : silhouette(o.fig, 20, '#E6E9EE')) + small(95, 224, '다 맞췄으면 조각을 섞고, 모양판 없이 다시 만들어 보세요.', 4.4, 'middle')},
      {title: '칠교 답과 내 모양', note: '답은 접어서 뒤로 넘겨 두었다가 나중에 봐요.', body: FIG.map((q, i) => at(32 + (i % 3) * 63, 28 + Math.floor(i / 3) * 60, solved(q, 5.4, false, 0.6)) + small(32 + (i % 3) * 63, 62 + Math.floor(i / 3) * 60, FIGURES[q].name, 4.4, 'middle')).join('') + shape(boxPath(4, 132, 182, 88), '#fff', 0.7) + small(9, 141, '내가 만든 모양을 따라 그려요') + small(4, 234, '이름') + line(16, 235, 60) + small(84, 234, '어떤 모양인가요?') + line(119, 235, 67)}],
    steps: [
      {text: '조각마다 다른 색으로 칠해요.', art: () => at(16, 4, board7(11.5, true)) + crayon(64, 40, C.purple, -40, 0.8)},
      {text: '굵은 선을 따라 일곱 조각으로 오려요.', art: () => placed('square', 10).map((p, i) => { const x = p.reduce((s, q) => s + q[0], 0) / p.length, y = p.reduce((s, q) => s + q[1], 0) / p.length; return at(36 + x * 0.35, 28 + y * 0.28, shape(poly(p), TANS[i].c, 0.8)); }).join('') + scissors(68, 28, 200, 0.8)},
      {text: '모양판 위에 큰 세모부터 놓아 봐요.', art: o => at(40, 28, silhouette(o.fig, 5.4) + placed(o.fig, 5.4).slice(0, 2).map((p, i) => shape(poly(p), TANS[i].c, 0.7)).join(''))},
      {text: '남은 조각으로 빈틈없이 채워요.', art: o => at(40, 28, solved(o.fig, 5.4))},
      {text: '일곱 조각을 모두 써서 새 모양을 만들어요.', art: () => at(40, 28, silhouette('square', 7)) + label(40, 32, '?', 14)},
    ],
    mine: '칠교 조각으로 이야기의 한 장면을 만들어 보세요. 두 벌을 합치면 열네 조각으로 더 큰 모양도 만들 수 있어요.',
    guide: {goal: '우리나라에서도 오래 즐겨 온 칠교를 만들고, 도형을 돌리고 뒤집으며 모양을 찾아요.',
      flow: [['5분', '일곱 조각의 이름과 크기를 견주어 봐요.'], ['12분', '색칠하고 오려요.'], ['13분', '모양판을 채워요.'], ['10분', '새 모양을 만들어 이름을 붙이고 소개해요.']],
      ask: ['작은 세모 둘로 만들 수 있는 조각은 무엇인가요?', '어떤 조각부터 놓으면 쉬울까요?', '같은 조각으로 이렇게 다른 모양이 나오는 까닭은 무엇일까요?'],
      easier: '‘조각 선 보이기’를 골라 같은 조각을 찾아 올려요.', harder: '모양판을 치우고 작은 그림만 보며 맞춰요.', look: '맞지 않을 때 돌리거나 뒤집으며 다른 방법을 찾는지 살펴봐요.', home: '화면에서 맞춰 보기로 먼저 놀고, 종이로 만든 다음 가족과 누가 먼저 맞추는지 겨뤄 보세요.'},
  },
  {
    id: 'shelf', name: '나만의 책가도', kind: 'draw', grades: [3, 5], minutes: 80, seeded: true,
    intro: '옛사람이 책장을 그렸듯이, 내가 아끼는 것으로 책장을 채워요.',
    materials: ['학습지 1장', '연필', '색연필이나 사인펜'], standards: ['6미03-01', '6미01-02', '4미02-01', '6미02-03'],
    options: [{id: 'fill', label: '미리 그려진 물건', choices: [['half', '절반'], ['none', '없음'], ['all', '모두 (색칠용)']]}],
    example: o => at(6, 6, chaek(shelf(+o.seed, 88, 88, 'all'), 88, 88, true, 2.4, 0.5)),
    sheets: o => [{title: '나만의 책가도', note: '빈칸에 내가 아끼는 물건을 그려요. 물건마다 나를 알려 주는 까닭이 있어요.', body: at(6, 5, chaek(shelf(+o.seed, 178, 206, o.fill), 178, 206, false, 4, 0.7, true)) + small(2, 230, '가장 아끼는 물건과 그 까닭') + line(2, 243, 186)}],
    steps: [
      {text: '내가 아끼는 물건을 다섯 가지 떠올려요.', art: () => [['books', 14, 30], ['clock', 40, 30], ['flower', 66, 30]].map(([q, x, y]) => at(+x, +y, THINGS[q](true), 0.62)).join('') + [14, 40, 66].map(x => stroke(`M${x - 9} 42h18`, 0.8, '#AEB6C2')).join('')},
      {text: '칸의 크기에 맞는 물건을 골라 연필로 그려요.', art: o => at(18, 4, chaek(shelf(+o.seed, 46, 46, 'half'), 46, 46, false, 1.6, 0.5))},
      {text: '물건은 진하게, 책장 안쪽은 연하게 색칠해요.', art: o => at(18, 4, chaek(shelf(+o.seed, 46, 46, 'half'), 46, 46, true, 1.6, 0.5))},
      {text: '빈칸까지 채우고, 친구의 책장과 견주어 봐요.', art: o => at(18, 4, chaek(shelf(+o.seed, 46, 46, 'all'), 46, 46, true, 1.6, 0.5))},
    ],
    mine: '책 한 권을 살짝 삐져나오게 그리거나, 칸 하나에 비밀 물건을 숨겨 보세요. 미래의 내 책장을 그려도 좋아요.',
    guide: {goal: '조선 시대의 책가도를 알아보고, 물건으로 나를 소개하는 그림을 그려요.',
      flow: [['10분', '책가도 작품 사진을 보며 어떤 물건이 있는지 찾아요.'], ['10분', '나를 알려 주는 물건을 떠올려 적어요.'], ['30분', '빈칸에 물건을 그려요.'], ['20분', '색칠해요.'], ['10분', '누구의 책장인지 맞히며 감상해요.']],
      ask: ['옛사람은 왜 책과 붓을 그려 방에 두었을까요?', '이 물건은 나의 어떤 점을 알려 주나요?', '친구의 책장에서 새로 알게 된 것이 있나요?'],
      easier: '‘모두’를 골라 색칠하고, 두세 가지만 내 물건으로 바꿔 그려요.', harder: '‘없음’을 골라 모든 칸을 하나의 주제로 채워요.', look: '물건을 고른 까닭이 있고, 칸의 크기와 색의 어울림을 생각하는지 살펴봐요.', home: '가족이 한 줄씩 맡아 채우면 우리 집 책가도가 돼요.'},
  },
  {
    id: 'constel', name: '내가 만든 별자리', kind: 'draw', grades: [1, 3, 5], minutes: 40, seeded: true,
    intro: '흩어진 별을 이어 아무도 모르는 별자리와 전설을 만들어요.',
    materials: ['학습지 2장', '연필', '노란색과 남색 색연필'], standards: ['4미02-01', '4미02-05', '6미02-01', '6미01-03'],
    options: [{id: 'n', label: '별의 수', choices: [['45', '보통'], ['28', '적게'], ['70', '많이']]}],
    example: () => night(2),
    sheets: o => { const s = sky(+o.seed, +o.n, 93); return [
      {title: '내가 만든 별자리', note: '종이를 돌리며 별을 바라봐요. 마음에 드는 별을 곧은 선으로 잇고, 겉에 모습을 그려요.', body: shape(ellPath(95, 98, 93), '#fff', 1) + s.map(([x, y, q]) => (q > 1.6 ? twinkle(95 + x, 98 + y, 4, '#fff', 0.7) : dot(95 + x, 98 + y, q))).join('') + small(4, 212, '별자리 이름') + line(28, 213, 66) + small(102, 212, '찾기 쉬운 때') + line(128, 213, 60) + small(4, 230, '가장 밝은 별의 이름') + line(42, 231, 146)},
      {title: '별자리 전설', note: '이 친구는 어떻게 하늘에 올라가게 되었을까요? 한 줄이라도 좋아요.', body: shape(boxPath(4, 0, 182, 92), '#fff', 0.7) + small(9, 9, '전설의 한 장면') + ['누가 살았나요?', '어떤 일이 있었나요?', '어떻게 별이 되었나요?'].map((t, i) => label(4, 106 + i * 44, t, 5, {anchor: 'start'}) + [0, 1, 2].map(j => line(4, 118 + i * 44 + j * 11, 182)).join('')).join('')}]; },
    steps: [
      {text: '별만 보며 무엇이 보이는지 떠올려요.', art: () => at(14, 2, night(0, false), 0.52)},
      {text: '별과 별을 곧은 선으로 이어요.', art: () => at(14, 2, night(1, false), 0.52)},
      {text: '선 둘레에 모습을 그려 넣어요.', art: () => at(14, 2, night(2, false), 0.52)},
      {text: '밤하늘을 칠하고 이름과 전설을 지어요.', art: () => at(14, 2, night(2), 0.52)},
    ],
    mine: '검은 종이에 별 자리를 뚫고 손전등을 비추면 천장에 내 별자리가 떠요.',
    guide: {goal: '흩어진 점에서 모습을 찾아 이어 보고, 그림과 이야기를 함께 지어요.',
      flow: [['5분', '알고 있는 별자리 이름을 말해요.'], ['12분', '별을 이어 모습을 찾아요.'], ['10분', '밤하늘을 색칠해요.'], ['8분', '전설을 짧게 써요.'], ['5분', '별자리 이야기꾼이 되어 들려줘요.']],
      ask: ['종이를 돌리면 다른 모습이 보이나요?', '이 별은 왜 가장 밝게 빛날까요?', '같은 별로 친구는 무엇을 만들었나요?'],
      easier: '‘적게’를 골라 별 다섯 개만 이어요.', harder: '별자리 셋을 만들고 하나의 이야기로 이어요.', look: '처음 떠올린 생각에서 멈추지 않고 모습과 이야기를 키워 가는지 살펴봐요.', home: '맑은 날 밤하늘을 올려다보며 진짜 별로도 우리 가족 별자리를 정해 보세요.'},
  },
  {
    id: 'collage', name: '가위로 그리는 그림', kind: 'cut', grades: [0, 1, 3, 5], minutes: 60, seeded: true,
    intro: '밑그림 대신 가위로, 살랑거리는 모양을 오려 화면을 채워요.',
    materials: ['학습지 3장', '색연필이나 물감', '가위', '풀'], standards: ['4미02-03', '6미02-03', '4미02-02', '6미02-04'],
    options: [{id: 'paper', label: '모양', choices: [['fill', '색칠해서 쓰기'], ['trace', '색종이 뒷면에 대고 오리기']]}],
    example: o => collage(+o.seed),
    sheets: o => [...[0, 1].map(j => ({title: `오릴 모양 ${j + 1}`, note: o.paper === 'fill' ? '한 모양에 한 가지 색만 칠해요. 천천히 종이를 돌리며 오려요.' : '점선을 오려 색종이 뒷면에 붙이고, 굵은 선을 따라 함께 오려요.', nameOnly: true, body: forms(+o.seed + j * 500).map((d, i) => { const x = 47.5 + (i % 2) * 95, y = 39 + Math.floor(i / 2) * 80; return stroke(boxPath(x - 46, y - 38.5, 92, 77), 0.4, '#AEB6C2', 'stroke-dasharray="2 2"') + at(x, y, cut(d, 1.2), 0.76); }).join('')})),
      {title: '바탕 종이', note: '칸마다 다른 색을 칠해요. 오린 모양을 이리저리 놓아 본 다음, 마음에 들 때 붙여요.', nameOnly: true, body: g('scale(1.9 2.28)', [[2, 2, 46, 40], [48, 2, 50, 28], [2, 42, 32, 56], [34, 42, 32, 56], [66, 30, 32, 36], [66, 66, 32, 32], [48, 30, 18, 12]].map(([x, y, w, h]) => shape(boxPath(x, y, w, h), '#fff', 0.35)).join('')) + small(4, 240, '작품 제목') + line(24, 241, 90)}],
    steps: [
      {text: '모양마다 한 가지 색으로 가득 칠해요.', art: o => forms(+o.seed).slice(0, 3).map((d, i) => at(15 + i * 25, 28, shape(d, BRIGHT[(i * 3 + 1) % 8], 2), 0.36)).join('')},
      {text: '가위는 가만히, 종이를 돌리며 오려요.', art: o => at(28, 28, shape(forms(+o.seed)[0], C.blue, 1.4), 0.5) + scissors(60, 28, 190) + arrow(8, 14, 8, 42, 0.4)},
      {text: '바탕 칸을 서로 다른 색으로 칠해요.', art: o => at(13, 1, collage(+o.seed, 2), 0.54)},
      {text: '모양을 놓아 보고 자리를 바꾼 다음 붙여요.', art: o => at(13, 1, collage(+o.seed), 0.54)},
    ],
    mine: '모양을 오리고 남은 바깥쪽 종이도 버리지 마세요. 구멍 난 종이를 나란히 붙이면 짝이 되는 그림이 돼요.',
    guide: {goal: '오린 모양과 바탕의 색이 만나는 느낌을 살피며, 자리를 바꾸어 어울리는 구성을 찾아요.',
      flow: [['5분', '모양을 보며 무엇이 떠오르는지 말해요.'], ['20분', '색칠하고 오려요.'], ['10분', '바탕을 칠해요.'], ['20분', '여러 번 놓아 보고 붙여요.'], ['5분', '제목을 붙이고 벽에 이어 붙여 감상해요.']],
      ask: ['같은 모양이 어떤 바탕색 위에서 더 튀어 보이나요?', '모양 하나를 옮기면 느낌이 어떻게 달라지나요?', '이 모양들은 어디에 사는 것 같나요?'],
      easier: '어른이 네모로 크게 잘라 주면, 아이가 모양 둘만 오려요.', harder: '밑그림 없이 색종이를 바로 오려 나만의 모양을 더해요.', look: '붙이기 전에 여러 자리를 시도하며 어울림을 찾는지 살펴봐요.', home: '여러 장을 창문에 나란히 붙이면 우리 집 정원이 돼요.'},
  },
  {
    id: 'jamo', name: '글자에서 태어난 그림', kind: 'draw', grades: [0, 1, 3], minutes: 30,
    intro: 'ㄱ은 수도꼭지, ㅅ은 산! 한글 자음이 그림으로 변해요.',
    materials: ['학습지 2장', '색연필이나 사인펜'], standards: ['4미02-05', '4미01-04', '4미02-01', '6미02-05'],
    options: [{id: 'set', label: '자음', choices: Object.entries(SETS).map(([i, s]) => [i, [...s].join(' ')])}],
    example: () => range(4).map(i => at(26 + (i % 2) * 49, 23 + Math.floor(i / 2) * 51, born(i, 2), 0.36)).join(''),
    sheets: o => [
      {title: '글자에서 태어난 그림', note: '종이를 돌려 봐도 좋아요. 글자에 눈, 다리, 바퀴를 더해 새로운 것으로 바꿔 주세요.', nameOnly: true, body: [...SETS[o.set]].map((j, i) => { const x = (i % 2) * 96, y = Math.floor(i / 2) * 121; return shape(boxPath(x + 1, y, 92, 100), '#fff', 0.5, '#AEB6C2') + at(x + 47, y + 50, jamo(j), 0.92) + small(x + 3, y + 111, '무엇이 되었나요?') + line(x + 36, y + 112, 56); }).join('')},
      {title: '내 이름이 그림이 되는 날', note: '내 이름의 글자를 크게 쓰고, 획마다 어울리는 그림으로 바꿔요.', nameOnly: true, body: shape(boxPath(1, 0, 188, 150), '#fff', 0.7) + small(6, 9, '내 이름을 크게 쓰고 그림으로 바꿔요') + label(4, 168, '글자 그림 사전', 6, {anchor: 'start'}) + range(4).map(i => shape(boxPath(4 + i * 46, 174, 43, 43), '#fff', 0.6) + at(25.5 + i * 46, 194, born(i, 1), 0.33) + small(25.5 + i * 46, 225, BORN[i][2], 4.4, 'middle')).join('')}],
    steps: [
      {text: '글자를 여러 방향으로 돌려 봐요.', art: () => [0, 90, 180].map((a, i) => at(16 + i * 24, 28, jamo('ㄴ'), 0.27, a)).join('')},
      {text: '닮은 것을 떠올려 선을 더해요.', art: () => at(24, 26, born(2, 0), 0.4) + arrow(44, 28, 50, 28) + at(64, 26, born(2, 1), 0.36)},
      {text: '글자가 잘 보이게 다른 색으로 칠해요.', art: () => at(40, 26, born(2, 2), 0.5)},
      {text: '무엇이 되었는지 적고, 친구와 맞히기 놀이를 해요.', art: () => at(22, 27, born(0, 2), 0.4) + at(58, 27, born(3, 2), 0.42)},
    ],
    mine: '좋아하는 낱말의 뜻이 보이게 글자를 꾸며 보세요. ‘불’은 활활, ‘물’은 출렁출렁하게요.',
    guide: {goal: '한글 자음의 모양을 자세히 보고, 닮은 것을 떠올려 글자와 그림이 함께 있는 작품을 만들어요.',
      flow: [['5분', '보기 그림 속에 숨은 글자를 찾아요.'], ['15분', '네 글자를 그림으로 바꿔요.'], ['7분', '내 이름을 그림 글자로 꾸며요.'], ['3분', '무엇인지 서로 맞혀요.']],
      ask: ['이 글자를 눕히면 무엇처럼 보이나요?', '그림으로 바뀌어도 글자를 읽을 수 있나요?', '거리의 간판에서 그림 같은 글자를 본 적이 있나요?'],
      easier: 'ㅇ과 ㅁ처럼 막힌 글자부터 눈과 입을 그려 넣어요.', harder: '두세 글자를 이어 한 장면이 되게 해요.', look: '글자 모양을 살리면서 자기만의 생각을 더했는지 살펴봐요.', home: '한글날에 온 가족 이름을 그림 글자로 꾸며 현관에 붙여 보세요.'},
  },
];
