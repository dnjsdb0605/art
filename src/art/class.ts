// 교실에서 함께하는 미술 다섯 가지: 함께 칠하는 큰 그림, 같은 그림 다른 색, 구멍으로 찍는 그림, 주사위 그림 놀이, 미술 탐험 빙고
import {animal} from './animals.ts';
import {k, line, range, small} from './move.ts';
import {BRIGHT, C, GUIDE, INK, arrow, at, boxPath, crayon, dot, ellPath, f, glue, label, legend, pattern, polar, poly, rng, scissors, shape, shuffle, stroke, type Activity, type Pattern, type Pt} from './lib.ts';

const pair = (fn: (s: 1 | -1) => string) => fn(-1) + fn(1);
const star = (x: number, y: number, r: number, c: string, sw: number) => shape(poly(range(10).map(i => polar(x, y, i % 2 ? r * 0.45 : r, (i * Math.PI) / 5))), c, sw);

/* ───────── 함께 칠하는 큰 그림 ───────── */
/** 큰 그림은 가로 108, 세로 96 칸에 그려요. 주인공은 가운데 90 안에 있어 네모 비율이 달라져도 잘리지 않아요 */
export const GRID: Record<string, [number, number]> = {'6': [3, 2], '12': [4, 3], '24': [6, 4], '30': [6, 5]};
export const TILE = {w: 180, h: 240, tab: 9};
/** 빛처럼 퍼지는 바탕: 둥근 띠와 줄기로 나뉜 칸 */
const rays = (cx: number, cy: number, n: number, r0: number, step: number, rings: number, c: boolean, cols: string[], sw: number) => range(rings).reverse().map(j => range(n).map(i => { const R = r0 + (j + 1) * step, a = ((i + (j % 2) / 2) * 2 * Math.PI) / n, b = a + (2 * Math.PI) / n, p = polar(cx, cy, R, a), q = polar(cx, cy, R, b); return shape(`M${f(cx)} ${f(cy)}L${f(p[0])} ${f(p[1])}A${f(R)} ${f(R)} 0 0 1 ${f(q[0])} ${f(q[1])}Z`, k(c, cols[(i + j) % cols.length]), sw); }).join('') + shape(ellPath(cx, cy, r0 + j * step), '#fff', sw)).join('');
const waves = (y: number, r: number, off: number, c: boolean, col: string, col2: string, sw: number) => range(Math.ceil(120 / (r * 2)) + 1).map(i => { const x = -6 + off + i * r * 2; return shape(`M${f(x - r)} ${f(y + r + 12)}V${f(y)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}V${f(y + r + 12)}Z`, k(c, col), sw) + shape(ellPath(x, y, r * 0.62), k(c, col2), sw) + shape(ellPath(x, y, r * 0.28), k(c, '#fff'), sw); }).join('');
const fish = (x: number, y: number, s: number, c: boolean, a: string, b: string, sw: number, dir = 1) => at(x, y, `<g transform="scale(${dir} 1)">${shape('M5 0L11 -4.5Q9 0 11 4.5Z', k(c, b), sw / s) + shape('M-7 0C-4 -6.5 3 -5.5 7 0C3 5.5 -4 6.5 -7 0Z', k(c, a), sw / s) + stroke('M-2.5 -4.6Q0 0 -2.5 4.6M1 -4.3Q3.5 0 1 4.3', sw / s) + dot(-4.6, -0.9, 0.7)}</g>`, s);
const PIC: Record<string, {name: string; hue: string[]; draw: (c: boolean, sw: number) => string}> = {
  whale: {name: '고래가 춤추는 바다', hue: ['하늘', '고래', '바다'], draw: (c, sw) => rays(84, 17, 16, 7, 11, 11, c, ['#FFE7A8', '#FBC9A0', '#BFE3F7', '#D9EEFA'], sw) + shape(ellPath(84, 17, 7), k(c, C.yellow), sw) + pair(s => dot(84 + s * 2.4, 16, 0.55)) + stroke('M81.5 18.6Q84 21 86.5 18.6', sw)
    + waves(62, 7, 3, c, '#7FC3E8', '#BFE3F7', sw)
    + shape('M14 54C14 34 34 24 54 26C70 28 78 40 82 50C85 45 85 40 82 34C78 32 75 28 76 24C82 24 86 27 88 31C90 26 95 24 100 25C100 30 96 34 91 36C94 50 88 66 70 72C48 79 16 76 14 54Z', k(c, '#4A7FC0'), sw * 1.3)
    + shape('M14.6 58C26 66 52 68 76 69.5C54 79.5 18 76 14.6 58Z', '#fff', sw) + stroke(range(7).map(i => `M${22 + i * 7} ${f(63.6 + i * 0.7)}q1.5 5 ${f(3 + i * 0.4)} ${f(9.4 - i * 0.6)}`).join(''), sw)
    + range(4).map(i => stroke(`M${34 + i * 9} ${f(27.5 + i * i * 0.35)}q-5 14 1 ${f(33 - i * 1.5)}`, sw)).join('') + [[38.5, 34, 2.6], [47.5, 38, 3.4], [57, 36, 2.6], [40, 46, 3.2], [50, 51, 2.8], [59, 48, 3.6], [68, 45, 2.6], [67, 57, 3], [33.5, 55, 2.2]].map(([x, y, r]) => shape(ellPath(x, y, r), k(c, C.yellow), sw) + shape(ellPath(x, y, r * 0.5), k(c, C.red), sw)).join('')
    + shape(ellPath(24, 49, 2.8), '#fff', sw) + dot(23.6, 49.2, 1.4) + stroke('M15.5 60Q21 64.5 27 62', sw * 1.3) + shape('M44 62C48 72 58 80 66 78C64 70 58 62 52 60Z', k(c, '#37639C'), sw)
    + stroke('M42 26Q41 17 33 16M42 26Q43 14 42 11M42 26Q43 17 51 16', sw * 1.2) + [[32, 14], [42, 8.5], [52, 14]].map(([x, y]) => shape(`M${x} ${y - 2.6}q3 4 0 5q-3 -1 0 -5Z`, k(c, C.blue), sw)).join('')
    + waves(80, 6, 0, c, '#3F9CC9', '#8FD0EC', sw) + waves(90, 5, 5, c, '#2C6FA6', '#6FB4DC', sw) + fish(14, 84, 1, c, C.orange, C.red, sw) + fish(92, 78, 1.1, c, C.pink, C.purple, sw, -1) + fish(58, 89, 0.9, c, C.yellow, C.orange, sw)},
  tree: {name: '우리 반 마음 나무', hue: ['하늘', '나뭇잎', '들판'], draw: (c, sw) => rays(54, 44, 20, 12, 12, 7, c, ['#FFF1C9', '#D9EEFA', '#FBD7C4', '#E3F1D4'], sw)
    + shape('M-2 98V78Q18 68 40 76T80 74T110 78V98Z', k(c, '#A6D155'), sw) + shape('M-2 98V88Q26 80 54 87T110 86V98Z', k(c, C.green), sw) + stroke(range(9).map(i => `M${4 + i * 12.5} 98q1 -5 -1 -8m1 8q1 -4 4 -6`).join(''), sw)
    + shape('M47 86C50 70 48 60 40 50L26 42L28 39L42 45L38 28L41 27L49 46L53 20H56L58 46L68 28L71 30L64 47L80 38L82 41L67 52C60 60 60 72 63 86Q55 90 47 86Z', k(c, C.brown), sw * 1.3) + stroke('M53 82Q55 66 52 56M58 80Q57 68 59 58', sw) + shape(ellPath(55, 68, 2.4, 3.2), k(c, '#7E4B2A'), sw)
    + range(46).map(i => { const a = i * 2.39996, d = 4.4 * Math.sqrt(i + 0.6), x = 54 + d * 1.36 * Math.cos(a), y = 32 + d * 0.86 * Math.sin(a), h = i % 5 === 3; return h ? shape(`M${f(x)} ${f(y + 3.6)}C${f(x - 7)} ${f(y - 1)} ${f(x - 3)} ${f(y - 5)} ${f(x)} ${f(y - 1.6)}C${f(x + 3)} ${f(y - 5)} ${f(x + 7)} ${f(y - 1)} ${f(x)} ${f(y + 3.6)}Z`, k(c, C.red), sw) : at(x, y, shape('M0 5C-5 2 -5 -4 0 -6C5 -4 5 2 0 5Z', k(c, [C.green, '#A6D155', C.teal, C.yellow, C.orange][i % 5]), sw) + stroke('M0 5V-3M0 1L-2.2 -1M0 1L2.2 -1', sw), 1, (a * 180) / Math.PI + 90); }).join('')
    + at(20, 80, animal('rabbit', {color: c, body: true, sw: sw / 0.13}), 0.13) + at(88, 80, animal('fox', {color: c, body: true, sw: sw / 0.13}), 0.13) + [[34, 90], [76, 91], [8, 92], [101, 90]].map(([x, y], i) => range(5).map(j => { const [p, q] = polar(x, y, 2.1, (j * 2 * Math.PI) / 5); return shape(ellPath(p, q, 1.5), k(c, BRIGHT[i * 2]), sw); }).join('') + shape(ellPath(x, y, 1.1), k(c, C.yellow), sw)).join('')},
  sky: {name: '열기구 여행', hue: ['하늘', '열기구', '마을'], draw: (c, sw) => { const b = (x: number, y: number, s: number, a: string, d: string, e: string) => at(x, y, shape('M-6 21L-3.5 29H3.5L6 21', '#fff', sw / s) + shape('M0 -22C17 -22 21 -6 15 6C11 14 7 18 6 22H-6C-7 18 -11 14 -15 6C-21 -6 -17 -22 0 -22Z', k(c, a), (sw * 1.2) / s) + shape('M0 -22C9 -20 10 4 3 22H-3C-10 4 -9 -20 0 -22Z', k(c, d), sw / s) + stroke('M-18 -5Q0 1 18 -5M-15.5 5Q0 11 15.5 5', sw / s) + range(5).map(i => shape(ellPath(-13 + i * 6.5, 1.5 - Math.abs(i - 2) * 0.9 + 1, 1.7), k(c, e), sw / s)).join('') + shape('M-4 29H4L3.2 35H-3.2Z', k(c, C.brown), sw / s), s);
    return rays(16, 14, 18, 7, 12, 11, c, ['#CFE8F8', '#E6F4FC', '#FFF1C9', '#FAD9CB'], sw) + shape(ellPath(16, 14, 7), k(c, C.yellow), sw) + [[88, 12], [36, 44], [92, 54], [12, 52]].map(([x, y]) => shape(`M${x - 9} ${y + 4}q-4 -6 3 -7q2 -7 8 -3q7 -2 7 4q5 2 1 6Z`, '#fff', sw)).join('') + b(56, 34, 1.12, C.red, C.yellow, C.blue) + b(84, 32, 0.62, C.teal, '#fff', C.orange) + b(28, 26, 0.55, C.purple, C.pink, C.yellow)
      + shape('M-2 98V74L12 62L26 74L44 60L62 76L80 63L96 74L110 66V98Z', k(c, '#8CC7A1'), sw) + shape('M12 62L7 66.3L11 68L14 66L18 67.2ZM44 60L38 64.6L43 67L47 65L50.5 65.8ZM80 63L74.5 67L79 69L83 67L86 67.2Z', '#fff', sw)
      + shape('M-2 98V82Q28 74 54 82T110 80V98Z', k(c, '#A6D155'), sw) + [[10, 84, C.red], [30, 82, C.blue], [50, 85, C.orange], [72, 85, C.purple], [92, 83, C.teal]].map(([x, y, q]) => shape(boxPath(+x - 5, +y, 10, 9), k(c, C.cream), sw) + shape(`M${+x - 7} ${y}L${x} ${+y - 6}L${+x + 7} ${y}Z`, k(c, String(q)), sw) + shape(boxPath(+x - 1.3, +y + 4, 2.6, 5), k(c, C.brown), sw) + pair(s => shape(boxPath(+x + s * 3 - 0.9, +y + 2, 1.8, 1.8), k(c, C.yellow), sw))).join('') + [20, 40, 61, 82, 102].map(x => shape(ellPath(x, 86, 3, 4.2), k(c, C.green), sw) + stroke(`M${x} 94V86`, sw)).join(''); }},
};
const crop = (cols: number, rows: number) => { const w = cols * TILE.w, h = rows * TILE.h, s = Math.max(w / 108, h / 96); return {s, x: 54 - w / s / 2, y: 48 - h / s / 2, w: w / s, h: h / s}; };
const code = (c: number, r: number) => `${'가나다라마바'[c]}${r + 1}`;
/** 큰 그림의 한 부분만 보여 주는 창 */
const peek = (pic: string, c: boolean, sw: number, v: {x: number; y: number; w: number; h: number}, W: number, H: number) => `<svg x="0" y="0" width="${f(W)}" height="${f(H)}" viewBox="${v.x.toFixed(4)} ${v.y.toFixed(4)} ${v.w.toFixed(4)} ${v.h.toFixed(4)}" preserveAspectRatio="none" overflow="hidden">${shape(boxPath(-2, -2, 112, 100), '#fff', 0, 'none') + PIC[pic].draw(c, sw)}</svg>`;
/** 너비와 높이 안에 들어가는 큰 그림의 너비 */
const fit = (n: string, w: number, h: number) => { const [c, r] = GRID[n]; return Math.min(w, (h * c * TILE.w) / (r * TILE.h)); };
const whole = (pic: string, n: string, W: number, c: boolean, sw: number, gap = 0) => { const [cols, rows] = GRID[n], v = crop(cols, rows), w = W / cols, h = (w * TILE.h) / TILE.w; return {h: h * rows, art: gap ? range(rows).map(r => range(cols).map(q => at(q * (w + gap), r * (h + gap), peek(pic, c, sw, {x: v.x + (q * v.w) / cols, y: v.y + (r * v.h) / rows, w: v.w / cols, h: v.h / rows}, w, h) + stroke(boxPath(0, 0, w, h), 0.4))).join('')).join('') : peek(pic, c, sw, v, W, h * rows) + stroke(range(cols - 1).map(q => `M${f((q + 1) * w)} 0V${f(h * rows)}`).join('') + range(rows - 1).map(r => `M0 ${f((r + 1) * h)}H${f(W)}`).join(''), 0.5, C.red) + stroke(boxPath(0, 0, W, h * rows), 0.6)}; };

/* ───────── 같은 그림 다른 색 ───────── */
/** 가운데가 (0,0), 80×100 안쪽. 색 넷을 받아 칠해요 */
const POPS: Record<string, [string, (q: string[]) => string]> = {
  shoe: ['운동화', q => shape('M-36 -16L-14 -20Q-6 -6 8 0Q30 4 36 14V24H-36Z', q[1], 1.4) + shape('M-36 -16L-22 -18.5L-20 8H-36Z', q[2], 1.2) + shape('M12 1.5Q34 5 36 18H10Z', q[2], 1.2) + shape('M-38 22H38Q40 32 34 33H-34Q-40 32 -38 22Z', q[3], 1.4) + stroke('M-12 -13L-4 -17M-7 -8L1 -12M-1 -3L7 -7M-38 27.5H38', 1.4) + star(-6, 12, 6, q[3], 1)],
  apple: ['사과', q => shape('M0 -18C14 -30 38 -20 34 8C32 26 16 38 6 34Q0 32 -6 34C-16 38 -32 26 -34 8C-38 -20 -14 -30 0 -18Z', q[1], 1.4) + shape('M-24 -8Q-20 -16 -12 -16Q-16 -10 -18 0Q-24 0 -24 -8Z', q[3], 1) + stroke('M0 -18Q-1 -30 5 -38', 2.4) + shape('M4 -28Q14 -44 30 -36Q22 -22 4 -28Z', q[2], 1.2) + stroke('M6 -29L22 -34', 0.9)],
  cat: ['고양이', q => shape('M-32 -8L-31 -42L-12 -30H12L31 -42L32 -8C36 20 18 36 0 36S-36 20 -32 -8Z', q[1], 1.4) + pair(s => shape(`M${s * 27} -18L${s * 27} -33L${s * 17} -27Z`, q[2], 1) + shape(ellPath(s * 14, -4, 6.5, 8), q[3], 1.2) + shape(ellPath(s * 14, -4, 2, 6.5), INK, 0)) + shape('M-5 9H5L0 15Z', q[2], 1.2) + stroke('M0 15V20Q-6 27 -12 21M0 20Q6 27 12 21M22 12L42 8M22 17L41 19M-22 12L-42 8M-22 17L-41 19M-6 -30V-20M6 -30V-20M0 -30V-17', 1.3)],
  cone: ['아이스크림', q => shape('M-17 4L0 44L17 4Z', q[3], 1.4) + stroke('M-13 13L6 30M-8 25L3 35M13 13L-6 30M8 25L-3 35M-5 4L11 17M5 4L-11 17', 0.9) + shape('M-22 4C-26 -12 26 -12 22 4C20 10 14 5 11 8S3 5 0 9S-8 4 -12 8S-21 10 -22 4Z', q[1], 1.4) + shape('M-17 -7C-20 -26 20 -26 17 -7Q0 -1 -17 -7Z', q[2], 1.4) + shape(ellPath(0, -26, 6.5), q[3], 1.3) + stroke('M2 -32Q4 -41 12 -42M-9 -15l3 2M3 -17l3 -1M8 -11l2 2M-3 -9l3 1', 1.4)],
};
const MIX = [['#FFD24A', '#E8483F', '#57B36A', '#FFFFFF'], ['#F78DA7', '#3B5BA9', '#FFD24A', '#BFE3F7'], ['#3DB2A8', '#F89B3C', '#9B72D6', '#FFF1DC'], ['#9B72D6', '#A6D155', '#F0564A', '#FFD24A'], ['#F0564A', '#BFE3F7', '#3B5BA9', '#FFFFFF'], ['#A6D155', '#F78DA7', '#E8483F', '#3B5BA9'], ['#3B5BA9', '#FFD24A', '#F78DA7', '#F89B3C'], ['#FFF1DC', '#3DB2A8', '#F0564A', '#FFD24A'], ['#F89B3C', '#9B72D6', '#BFE3F7', '#A6D155']];
const WHITE4 = ['#fff', '#fff', '#fff', '#fff'];
const popArt = (pic: string, m: number, W: number, H: number, sw: number, color = true, upto = 99) => range(m * m).map(i => { const w = W / m, h = H / m, q = color && i < upto ? MIX[i] : WHITE4; return at((i % m) * w, Math.floor(i / m) * h, shape(boxPath(0, 0, w, h), q[0], sw) + (pic === 'mine' ? '' : at(w / 2, h / 2, POPS[pic][1](q), Math.min(w / 100, h / 100)))); }).join('');

/* ───────── 구멍으로 찍는 그림 ───────── */
/** 구멍 모양(가운데 0,0). 구멍 사이에는 종이 다리가 4mm 넘게 남아요 */
const mirror = (p: Pt[]) => p.map(([x, y]) => [-x, y] as Pt);
/** 부드러운 닫힌 곡선을 짧은 선으로 나눈 점들 */
const smooth = (p: Pt[]): Pt[] => p.flatMap((b, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length], s = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], e = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]; return range(8).map(j => { const t = j / 8, u = 1 - t; return [u * u * s[0] + 2 * u * t * b[0] + t * t * e[0], u * u * s[1] + 2 * u * t * b[1] + t * t * e[1]] as Pt; }); });
const oval = (x: number, y: number, a: number, b = a, rot = 0): Pt[] => range(28).map(i => { const t = (i * Math.PI) / 14, u = a * Math.cos(t), v = b * Math.sin(t), r = (rot * Math.PI) / 180; return [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)]; });
const wing: Pt[][] = [smooth([[8, -10], [8, -44], [38, -78], [70, -72], [74, -40], [44, -12]]), smooth([[8, 0], [40, -4], [62, 8], [60, 44], [34, 58], [12, 30]])];
export const HOLES: Record<string, {name: string; p: Pt[][]; col: string[]}> = {
  butterfly: {name: '나비', p: [oval(0, -46, 5.5), oval(0, -8, 4, 27), ...wing, ...wing.map(mirror), ...pairs([smooth([[4, -60], [9, -76], [20, -86], [23, -82], [14, -73], [9, -58]])])], col: [INK, INK, C.purple, C.pink, C.purple, C.pink, INK, INK]},
  flower: {name: '꽃', p: [oval(0, -34, 11), ...range(8).map(i => { const a = (i * Math.PI) / 4; return oval(30 * Math.sin(a), -34 - 30 * Math.cos(a), 14, 8.4, (a * 180) / Math.PI - 90); }), smooth([[-3, 18], [4, 18], [5, 50], [3, 84], [-4, 84], [-2, 50]]), ...pairs([smooth([[9, 62], [20, 34], [48, 26], [50, 40], [34, 62]])])], col: [C.orange, ...range(8).map(() => C.yellow), C.green, C.green, C.green]},
  fish: {name: '물고기', p: [smooth([[-74, 0], [-62, -22], [-42, -34], [-46, 0], [-42, 34], [-62, 22]]), smooth([[-33, -44], [-12, -48], [-14, 0], [-12, 48], [-33, 44], [-35, 0]]), smooth([[-3, -44], [18, -36], [18, 0], [18, 36], [-3, 44], [-5, 0]]), smooth([[27, -30], [42, -14], [46, 0], [42, 14], [27, 30], [27, 0]]), smooth([[54, 0], [66, -14], [84, -38], [86, -20], [76, 0], [86, 20], [84, 38], [66, 14]]), oval(-70, -48, 5), oval(-60, -64, 7), oval(-76, -76, 4)].map(q => q.map(([x, y]) => [x * 0.94, y] as Pt)), col: [C.orange, C.blue, C.orange, C.blue, C.red, C.sky, C.sky, C.sky]},
  leaf: {name: '나뭇잎', p: [smooth([[-2.5, 40], [2.5, 40], [3.5, 84], [-3.5, 84]]), ...range(5).flatMap(i => { const y = 31 - i * 23, L = [44, 52, 46, 34, 20][i], q = smooth([[5, y], [L * 0.6, y - 8], [L, y - 25], [L * 0.66, y - 27], [5, y - 11]]); return [q, mirror(q)]; }), oval(0, -90, 4.5, 6)], col: [C.brown, ...range(10).map(i => [C.green, '#A6D155', C.yellow, C.orange, C.red][Math.floor(i / 2)]), C.red]},
};
function pairs(p: Pt[][]) { return [...p, ...p.map(mirror)]; }
const sten = (id: string, mode: 'plate' | 'print') => HOLES[id].p.map((p, i) => shape(poly(p), mode === 'plate' ? '#C9CED6' : HOLES[id].col[i], mode === 'plate' ? 0.9 : 0, mode === 'plate' ? INK : 'none')).join('');
const sponge = (x: number, y: number, c: string, s = 1) => at(x, y, shape('M-9 -6Q-9 -10 -5 -10H5Q9 -10 9 -6V5H-9Z', '#FFE08A', 0.8) + shape('M-9 3Q0 7 9 3V6Q0 10 -9 6Z', c, 0.8) + dot(-4, -5, 0.8) + dot(2, -3, 0.9) + dot(5, -7, 0.7), s);

/* ───────── 주사위 그림 놀이 ───────── */
type Bit = [string, (c: string) => string];
const furry = (n: number, a: number, b: number, d: number) => poly(range(n * 2).map(i => { const q = (i * Math.PI) / n, m = i % 2 ? 1 : 1 - d; return [a * m * Math.sin(q), -b * m * Math.cos(q)] as Pt; }));
const eye = (x: number, y: number, r: number) => shape(ellPath(x, y, r), '#fff', 0.9) + dot(x, y + r * 0.15, r * 0.48);
/** 조각은 모두 몸 가운데(0,0)를 기준으로 그려서 어떤 조합이든 어울려요 */
const DICE: Record<string, {name: string; what: string; cols: [string, Bit[]][]; order: number[]}> = {
  monster: {name: '괴물', what: '괴물', order: [3, 4, 0, 1, 2], cols: [
    ['몸', [['동글동글', c => shape(ellPath(0, 0, 26), c, 1.2)], ['네모', c => shape('M-24 -26H24Q28 -26 28 -22V22Q28 26 24 26H-24Q-28 26 -28 22V-22Q-28 -26 -24 -26Z', c, 1.2)], ['세모', c => shape('M0 -34Q4 -34 6 -30L32 22Q33 27 28 27H-28Q-33 27 -32 22L-6 -30Q-4 -34 0 -34Z', c, 1.2)], ['털북숭이', c => shape(furry(18, 30, 30, 0.16), c, 1.2)], ['물방울', c => shape('M0 -36C8 -20 28 -10 28 6C28 20 16 28 0 28S-28 20 -28 6C-28 -10 -8 -20 0 -36Z', c, 1.2)], ['유령', c => shape('M-26 26V-4C-26 -38 26 -38 26 -4V26L17 19L9 26L0 19L-9 26L-17 19Z', c, 1.2)]]],
    ['눈', [['하나', () => eye(0, -8, 9)], ['둘', () => eye(-9, -8, 6) + eye(9, -8, 6)], ['셋', () => eye(-13, -6, 5) + eye(0, -12, 5) + eye(13, -6, 5)], ['졸린 눈', () => pair(s => eye(s * 9, -7, 6) + shape(`M${s * 9 - 6} -7A6 6 0 0 1 ${s * 9 + 6} -7Z`, '#C9CED6', 0.9))], ['짝짝이', () => eye(-9, -8, 8) + eye(11, -7, 4)], ['웃는 눈', () => stroke('M-15 -6Q-9.5 -14 -4 -6M4 -6Q9.5 -14 15 -6', 1.8)]]],
    ['입', [['함박웃음', () => shape('M-13 7H13Q10 19 0 19T-13 7Z', '#D9534F', 1)], ['뾰족 이', () => shape('M-14 8H14L11 16L7 9L3.5 16L0 9L-3.5 16L-7 9L-11 16Z', '#fff', 1)], ['메롱', () => stroke('M-12 9Q0 15 12 9', 1.5) + shape('M1 12.5V19Q5 24 9 19V11Z', C.pink, 1)], ['깜짝', () => shape(ellPath(0, 13, 5, 6.5), '#D9534F', 1)], ['지그재그', () => stroke('M-14 12L-9 8L-4 14L1 8L6 14L11 8L14 11', 1.6)], ['앞니 둘', () => stroke('M-13 9H13', 1.5) + shape('M-5 9H0V16H-5ZM0 9H5V16H0Z', '#fff', 1)]]],
    ['팔다리', [['문어 다리', c => range(4).map(i => { const x = -18 + i * 12; return shape(`M${x - 4} 20Q${x - 6} 34 ${x - 10 + i * 4} 42Q${x - 2 + i * 4} 46 ${x + 4} 20Z`, c, 1.2); }).join('')], ['긴 팔', c => pair(s => stroke(`M${s * 20} 0Q${s * 44} -4 ${s * 40} 24`, 6.5) + stroke(`M${s * 20} 0Q${s * 44} -4 ${s * 40} 24`, 4.4, c) + shape(ellPath(s * 10, 32, 8, 5), c, 1.2))], ['닭 다리', () => stroke('M-9 20V40M9 20V40M-9 40L-16 44M-9 40V45M-9 40L-3 44M9 40L16 44M9 40V45M9 40L3 44', 1.8)], ['날개', c => pair(s => shape(`M${s * 18} 2C${s * 30} -26 ${s * 48} -24 ${s * 48} -12Q${s * 42} -10 ${s * 42} -3Q${s * 34} -3 ${s * 32} 5Q${s * 26} 4 ${s * 18} 12Z`, c, 1.2) + shape(ellPath(s * 10, 30, 7, 5), c, 1.2))], ['바퀴', () => pair(s => shape(ellPath(s * 14, 32, 10), '#8B93A0', 1.2) + shape(ellPath(s * 14, 32, 4), '#fff', 1))], ['만세', c => pair(s => stroke(`M${s * 20} 6L${s * 42} -22`, 7) + stroke(`M${s * 20} 6L${s * 42} -22`, 4.8, c) + shape(ellPath(s * 43, -24, 5), c, 1.2) + shape(ellPath(s * 11, 31, 8, 6), c, 1.2))]]],
    ['머리 위', [['뿔 두 개', () => pair(s => shape(`M${s * 8} -20Q${s * 14} -40 ${s * 26} -42Q${s * 24} -26 ${s * 20} -12Z`, C.cream, 1.2))], ['더듬이', () => pair(s => stroke(`M${s * 6} -20Q${s * 6} -38 ${s * 16} -42`, 1.5) + shape(ellPath(s * 17, -43, 3.6), C.red, 1.1))], ['새싹', () => stroke('M0 -20V-42', 1.6) + shape('M0 -42Q-14 -50 -17 -38Q-6 -34 0 -42Z', C.green, 1.1) + shape('M0 -42Q14 -50 17 -38Q6 -34 0 -42Z', C.green, 1.1)], ['왕관', () => shape('M-15 -20L-18 -44L-8 -35L0 -47L8 -35L18 -44L15 -20Z', C.yellow, 1.2)], ['머리카락', () => stroke(range(7).map(i => `M${-12 + i * 4} -20Q${-16 + i * 5} -36 ${-24 + i * 8} -44`).join(''), 1.7)], ['토끼 귀', c => pair(s => shape(ellPath(s * 11, -36, 6, 15, s * 10), c, 1.2) + shape(ellPath(s * 11, -36, 2.6, 9, s * 10), C.pink, 0.8))]]]]},
  house: {name: '마법의 집', what: '집', order: [4, 0, 1, 2, 3], cols: [
    ['벽', [['네모 집', c => shape('M-24 -8H24V36H-24Z', c, 1.2)], ['항아리 집', c => shape('M-18 -8H18C34 6 32 30 20 36H-20C-32 30 -34 6 -18 -8Z', c, 1.2)], ['버섯 기둥', c => shape('M-15 -8H15Q14 16 21 36H-21Q-14 16 -15 -8Z', c, 1.2)], ['계단 집', c => shape('M-18 -8H18V8H26V22H34V36H-34V22H-26V8H-18Z', c, 1.2)], ['찻잔 집', c => shape(ellPath(27, 10, 9), '#fff', 1.2) + shape('M-26 -8H26Q26 36 10 36H-10Q-26 36 -26 -8Z', c, 1.2)], ['나무 집', c => shape('M-20 -8H20Q15 14 21 28L34 36H-34L-21 28Q-15 14 -20 -8Z', c, 1.2) + stroke('M-13 2Q-10 18 -15 30M13 2Q10 18 15 30', 0.9)]]],
    ['지붕', [['세모', () => shape('M-31 -8L0 -36L31 -8Z', C.red, 1.2)], ['둥근', () => shape('M-28 -8A28 26 0 0 1 28 -8Z', C.blue, 1.2)], ['버섯', () => shape('M-36 -8C-36 -46 36 -46 36 -8Q0 -1 -36 -8Z', C.red, 1.2) + [[-18, -20, 5], [2, -28, 6], [20, -18, 4.5]].map(([x, y, r]) => shape(ellPath(x, y, r), '#fff', 0.9)).join('')], ['마법사 모자', () => shape('M-30 -8Q-12 -14 -6 -36Q0 -50 16 -46Q8 -40 10 -30Q14 -12 30 -8Z', C.purple, 1.2)], ['기와', () => shape('M-36 -10Q-22 -14 -18 -28H18Q22 -14 36 -10L32 -5H-32Z', '#6B7686', 1.2) + stroke('M-10 -28Q-12 -14 -18 -6M0 -28V-6M10 -28Q12 -14 18 -6', 1)], ['성', () => shape('M-28 -8V-32H-19V-25H-9V-32H0V-25H9V-32H19V-25H28V-8Z', C.gray, 1.2)]]],
    ['문', [['네모 문', () => shape('M-7 14H7V36H-7Z', C.brown, 1.1) + dot(4, 26, 1.1)], ['둥근 문', () => shape('M-8 36V22A8 9 0 0 1 8 22V36Z', C.brown, 1.1) + dot(4.5, 27, 1.1)], ['동그란 문', () => shape(ellPath(0, 25, 10), C.green, 1.1) + dot(5, 25, 1.1)], ['두 짝 문', () => shape('M-11 16H0V36H-11ZM0 16H11V36H0Z', C.brown, 1.1) + dot(-2.5, 27, 1) + dot(2.5, 27, 1)], ['입 모양', () => shape('M-13 24Q0 10 13 24Q8 36 0 36T-13 24Z', C.red, 1.1) + shape('M-7 20L-4 25L-1 19ZM1 19L4 25L7 20Z', '#fff', 0.8)], ['열쇠 구멍', () => shape('M-5 24A8 8 0 1 1 5 24L8 36H-8Z', '#3A3F47', 1.1)]]],
    ['창문', [['동그라미 둘', () => pair(s => shape(ellPath(s * 9, 3, 5), C.sky, 1))], ['네모 하나', () => shape('M-6 -4H6V8H-6Z', C.sky, 1) + stroke('M0 -4V8M-6 2H6', 0.9)], ['별', () => star(0, 3, 8, C.yellow, 1)], ['하트', () => shape('M0 10C-14 2 -7 -8 0 -1C7 -8 14 2 0 10Z', C.pink, 1)], ['눈처럼', () => eye(-8, 3, 5.5) + eye(8, 3, 5.5)], ['초승달', () => shape('M3 -5A8 8 0 1 0 9 8A7 7 0 0 1 3 -5Z', C.yellow, 1)]]],
    ['둘레', [['굴뚝', () => shape('M16 -22V-44H25V-22Z', C.brown, 1.2) + stroke('M20 -48q-4 -4 0 -7t0 -6', 1.2)], ['꽃밭', () => [-40, -32, 32, 40].map((x, i) => stroke(`M${x} 38V28`, 1.3, C.green) + range(5).map(j => { const [a, b] = polar(x, 25, 3, (j * 2 * Math.PI) / 5); return shape(ellPath(a, b, 2.3), [C.red, C.yellow, C.pink, C.orange][i], 0.7); }).join('')).join('')], ['구름 위', () => shape('M-42 44Q-48 34 -36 32Q-30 24 -20 30Q0 22 20 30Q30 24 36 32Q48 34 42 44Z', '#fff', 1.2)], ['깃발', () => stroke('M0 -34V-56', 1.6) + shape('M0 -56L16 -51L0 -45Z', C.orange, 1.1)], ['나무', () => stroke('M-38 38V22', 3) + shape(ellPath(-38, 14, 8, 11), C.green, 1.2)], ['새 다리', () => stroke('M-10 34V48M10 34V48M-10 48L-17 51M-10 48L-4 51M10 48L17 51M10 48L4 51', 1.9)]]]]},
};
const roll = (seed: number, i = 0) => { const r = rng(seed * 31 + i * 7 + 11); return range(5).map(() => Math.floor(r() * 6)); };
const built = (set: string, dice: number[], c: string, upto = 5) => DICE[set].order.filter(i => i < upto).map(i => DICE[set].cols[i][1][dice[i]][1](c)).join('');
const pip = (x: number, y: number, n: number, s = 9) => at(x, y, shape(boxPath(-s / 2, -s / 2, s, s), '#fff', 0.7) + [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]]][n].map(([a, b]) => dot(a * s * 0.26, b * s * 0.26, s * 0.1)).join(''));
/** 표의 칸 가운데에 놓으려고 적어 둔 조각의 가운데 자리와 크기 */
const SPOT: Record<string, [number, number, number][][]> = {
  monster: [[[0, 0, 0.42]], [[0, -8, 0.7]], [[0, 12, 0.8]], [[0, 32, 0.55], [0, 14, 0.36], [0, 33, 0.6], [0, 6, 0.36], [0, 32, 0.6], [0, 4, 0.36]], [[0, -29, 0.58], [0, -33, 0.65], [0, -33, 0.65], [0, -33, 0.7], [0, -32, 0.6], [0, -36, 0.62]]],
  house: [[[0, 14, 0.42]], [[0, -22, 0.45], [0, -21, 0.48], [0, -20, 0.42], [0, -28, 0.48], [0, -17, 0.44], [0, -20, 0.5]], [[0, 25, 0.85]], [[0, 2, 0.95]], [[20, -40, 0.6], [0, 30, 0.33], [0, 35, 0.36], [8, -45, 0.9], [-38, 21, 0.75], [0, 42, 0.8]]],
};
const PALE = ['#C9B4EC', '#A9D8B8', '#FFD98A', '#A9CDF2', '#F9BDC9', '#F8C59B'];

/* ───────── 미술 탐험 빙고 ───────── */
type Hunt = [string, string, string];
const L = (d: string, w = 1.3) => stroke(d, w), P = (id: Pattern, x = 0) => { const p = pattern(id, 7); return `<defs>${p.def}</defs>` + shape(boxPath(-11 + x, -9, 22, 18), p.url, 0.8); };
const DRAWN: Record<string, () => string> = {
  curve: () => L('M-13 0Q-9 -9 -4 0T5 0T13 0'), zig: () => L('M-13 5L-8 -6L-3 5L2 -6L7 5L12 -6'), dots: () => P('dots'), check: () => P('check'), stripe: () => P('lines'), circle: () => shape(ellPath(0, 0, 9), '#fff', 1.2), tri: () => shape('M0 -9L11 8H-11Z', '#fff', 1.2), spiral: () => L('M0 0q2 -3 4 0q1 6 -5 6q-8 0 -7 -8q2 -8 10 -7q9 2 8 11'), cross: () => L('M-9 -9L9 9M9 -9L-9 9'), sym: () => shape('M0 7Q-14 2 -11 -8Q-3 -9 0 -1ZM0 7Q14 2 11 -8Q3 -9 0 -1Z', '#fff', 1) + stroke('M0 -11V11', 0.7, GUIDE, 'stroke-dasharray="1.5 1.5"'), big: () => shape(boxPath(-13, -9, 17, 17), '#fff', 1.1) + shape(boxPath(8, 4, 4, 4), '#fff', 1), stack: () => range(3).map(i => shape(boxPath(-9 + i * 1.5, 4 - i * 6, 18 - i * 3, 5.5), '#fff', 1)).join(''),
  hand: () => range(4).map(i => L(`M-6 ${-6 + i * 4}q3 -2.5 6 0t6 0`, 1)).join(''), smooth: () => shape(ellPath(0, 0, 12, 7), '#fff', 1.1) + L('M-6 -3Q-2 -5 3 -4.5', 0.9), shine: () => shape(poly(range(8).map(i => polar(0, 0, i % 2 ? 3 : 10, (i * Math.PI) / 4))), '#fff', 1), clear: () => shape('M-6 -9H6L4.5 9H-4.5Z', '#fff', 1.1) + L('M-5.5 -2H5.5', 0.8), shadow: () => shape(ellPath(-3, -2, 6), '#fff', 1.1) + shape(ellPath(4, 6, 9, 2.4), '#8B93A0', 0), hole: () => shape(ellPath(0, 0, 10), '#fff', 1.1) + shape(ellPath(0, 0, 4), '#C9CED6', 1),
  face: () => shape(ellPath(0, 0, 9), '#fff', 1.1) + dot(-3, -2, 1.2) + dot(3, -2, 1.2) + L('M-4 3Q0 6.5 4 3', 1), three: () => [-9, 0, 9].map(x => shape(ellPath(x, 0, 3.6), '#fff', 1.1)).join(''), old: () => shape('M-8 -8H8V8H-8Z', '#fff', 1.1) + L('M-3 -8L0 -2L-3 2L1 8M0 -2L5 1', 0.9), letter: () => label(0, 5, '가', 15), leaf: () => shape('M0 9C-11 4 -9 -7 0 -11C9 -7 11 4 0 9Z', '#fff', 1.1) + L('M0 11V-7M0 2L-5 -2M0 2L5 -2', 0.9), grow: () => L('M0 9V-4', 1.4) + shape('M0 -4Q-9 -9 -11 -1Q-4 2 0 -4ZM0 -4Q9 -9 11 -1Q4 2 0 -4Z', '#fff', 1), cloud: () => shape('M-10 6q-5 -6 2 -8q3 -8 9 -3q8 -2 7 5q4 4 0 6Z', '#fff', 1.1), wall: () => L('M-12 -8H12M-12 0H12M-12 8H12M-6 -8V0M4 -8V0M-1 0V8M9 0V8', 1), wind: () => L('M-12 -3H4q6 -1 4 -6q-4 -3 -6 1M-12 3H9q5 2 1 6q-3 1 -4 -2', 1.2),
  warm: () => shape(ellPath(-4, 0, 7), C.red, 0.9) + shape(ellPath(5, 0, 7), C.orange, 0.9), cool: () => shape(ellPath(-4, 0, 7), C.blue, 0.9) + shape(ellPath(5, 0, 7), C.teal, 0.9), yellow: () => shape(ellPath(0, 0, 9), C.yellow, 1), same: () => [C.green, '#A6D155', '#2F7D4A'].map((c, i) => shape(ellPath(-8 + i * 8, 0, 5.5), c, 0.9)).join(''), rainbow: () => [C.red, C.yellow, C.blue].map((c, i) => stroke(`M${-11 + i * 3} 6A${11 - i * 3} ${11 - i * 3} 0 0 1 ${11 - i * 3} 6`, 2.4, c)).join('')};
export const HUNTS: Record<string, {name: string; list: Hunt[]}> = {
  room: {name: '교실과 집', list: ([['curve', '구불구불한', '선'], ['zig', '뾰족뾰족한', '선'], ['dots', '점으로 된', '무늬'], ['check', '네모 칸', '무늬'], ['stripe', '줄무늬', ''], ['circle', '완전히 둥근', '것'], ['tri', '세모난', '것'], ['spiral', '빙글빙글', '도는 모양'], ['cross', '선이 서로', '만나는 곳'], ['sym', '양쪽이', '똑같은 것'], ['stack', '차곡차곡', '쌓인 것'], ['hand', '오톨도톨한', '느낌'], ['smooth', '매끈매끈한', '느낌'], ['shine', '반짝이는', '것'], ['clear', '속이 비치는', '것'], ['shadow', '재미있는', '그림자'], ['hole', '구멍이', '있는 것'], ['face', '얼굴처럼', '보이는 것'], ['three', '똑같은 것', '세 개'], ['old', '오래되어', '멋진 것'], ['letter', '마음에 드는', '글자 모양'], ['warm', '따뜻한', '색 둘'], ['cool', '차가운', '색 둘'], ['yellow', '가장 밝은', '노란색'], ['same', '비슷한 색', '세 가지'], ['rainbow', '여러 색이', '모인 것']] as Hunt[])},
  out: {name: '운동장과 산책길', list: ([['curve', '구불구불한', '선'], ['zig', '뾰족한', '가장자리'], ['dots', '점이 많은', '것'], ['stripe', '줄무늬', ''], ['circle', '동그란', '것'], ['tri', '세모난', '것'], ['spiral', '돌돌 말린', '것'], ['cross', '가지가', '만나는 곳'], ['sym', '양쪽이 닮은', '잎이나 꽃'], ['big', '아주 큰 것과', '작은 것'], ['hand', '거칠거칠한', '나무껍질'], ['smooth', '매끈한', '돌'], ['shine', '햇빛에', '반짝이는 것'], ['shadow', '재미있는', '그림자'], ['hole', '벌레가 낸', '구멍'], ['face', '얼굴처럼', '보이는 것'], ['old', '금이 간', '무늬'], ['leaf', '잎맥이', '또렷한 잎'], ['grow', '틈에서', '자라는 풀'], ['cloud', '무언가를 닮은', '구름'], ['wall', '되풀이되는', '벽돌'], ['wind', '바람에', '움직이는 것'], ['warm', '따뜻한', '색 둘'], ['same', '서로 다른', '초록 셋'], ['yellow', '노란', '것'], ['rainbow', '세 가지 색이', '있는 것']] as Hunt[])},
};
export const bingo = (place: string, n: number, seed: number) => shuffle(rng(seed + 900), HUNTS[place].list).slice(0, n * n);
const bingoArt = (place: string, n: number, seed: number, W: number, H: number, found: number[] = []) => bingo(place, n, seed).map(([d, a, b], i) => { const w = W / n, h = H / n, x = (i % n) * w, y = Math.floor(i / n) * h, s = Math.min(w / 44, h / 36); return shape(boxPath(x, y, w, h), found.includes(i) ? '#FFE9A8' : '#fff', 0.7) + at(x + w / 2, y + h * 0.335, DRAWN[d](), s) + label(x + w / 2, y + h * (b ? 0.77 : 0.83), a, 4.7 * s) + (b ? label(x + w / 2, y + h * 0.92, b, 4.7 * s) : '') + (found.includes(i) ? stroke(ellPath(x + w / 2, y + h / 2, w * 0.42, h * 0.42, -8), 1.8 * s, C.red) : ''); }).join('');

export const TOGETHER: Activity[] = [
  {
    id: 'mural', name: '함께 칠하는 큰 그림', kind: 'color', grades: [0, 1, 3, 5], minutes: 80,
    intro: '한 사람이 한 조각씩 칠해 붙이면 벽을 채우는 커다란 그림이 돼요.',
    materials: ['그림 조각 (한 사람에 1장)', '색연필, 사인펜, 크레파스', '가위', '풀'], standards: ['6미03-03', '4미02-04', '6미02-04', '4미03-03'],
    options: [{id: 'pic', label: '큰 그림', choices: Object.entries(PIC).map(([i, x]) => [i, x.name])}, {id: 'n', label: '조각 수', choices: [['6', '6장 (모둠)'], ['12', '12장'], ['24', '24장 (반 전체)'], ['30', '30장 (반 전체)']]}],
    example: o => { const w = fit(o.n, 92, 92), q = whole(o.pic, o.n, w, true, 0.32); return at(50 - w / 2, 50 - q.h / 2, q.art); },
    sheets: o => { const [cols, rows] = GRID[o.n], v = crop(cols, rows), M = fit(o.n, 150, 146), q = whole(o.pic, o.n, M, false, 0.18), W = cols * 18, H = rows * 24;
      return [{title: `${PIC[o.pic].name}: 안내 지도`, note: `조각마다 자리 이름이 있어요. 다 붙이면 가로 ${W}cm, 세로 ${H}cm가 돼요.`, body: at(95 - M / 2, 8, q.art + range(cols).map(i => label((M * (i + 0.5)) / cols, -2, '가나다라마바'[i], 5)).join('') + range(rows).map(i => label(-6, (q.h * (i + 0.5)) / rows + 2, String(i + 1), 5)).join('')) + label(4, q.h + 24, '함께 정해요', 6, {anchor: 'start'}) + ['우리의 색 약속', '맡은 사람 (자리 이름과 함께)', '붙이는 날과 붙일 곳'].map((t, i) => { const y = q.h + 36 + i * ((206 - q.h) / 3); return small(4, y, t, 4.6) + line(4, y + 12, 182); }).join('')},
        ...range(rows).flatMap(r => range(cols).map(c => ({title: `${PIC[o.pic].name} ${code(c, r)}`, note: '선이 옆 조각으로 이어져요. 바깥 선까지 꽉 채워 칠하고, 회색 칸까지 함께 오려요.', body: glue(boxPath(TILE.w, 0, TILE.tab, TILE.h) + (r < rows - 1 ? boxPath(0, TILE.h, TILE.w, TILE.tab) : '')) + peek(o.pic, false, 1.1 / v.s, {x: v.x + (c * TILE.w) / v.s, y: v.y + (r * TILE.h) / v.s, w: TILE.w / v.s, h: TILE.h / v.s}, TILE.w, TILE.h) + shape(boxPath(0, 0, TILE.w, TILE.h), 'none', 0.9) + `<g transform="translate(186.5 6) rotate(90)">${small(0, 0, `${code(c, r)} · 오른쪽 조각을 이 위에 붙여요`, 4)}</g>`})))]; },
    steps: [
      {text: '안내 지도를 보며 자리를 나누고 색을 약속해요.', art: o => { const w = fit(o.n, 58, 50), q = whole(o.pic, o.n, w, false, 0.3); return at(40 - w / 2, 28 - q.h / 2, q.art); }},
      {text: '내 조각을 칠해요. 가장자리까지 꽉 채워요.', art: o => { const [c, r] = GRID[o.n], v = crop(c, r); return at(22, 4, peek(o.pic, true, 0.5, {x: v.x + v.w / c, y: v.y, w: v.w / c, h: v.h / r}, 36, 48) + stroke(boxPath(0, 0, 36, 48), 0.9)) + crayon(62, 40, C.blue, -40, 0.8); }},
      {text: '옆자리 친구와 맞대어 이어지는 색을 살펴요.', art: o => { const [c, r] = GRID[o.n], v = crop(c, r); return [0, 1].map(i => at(8 + i * 34, 8, peek(o.pic, true, 0.5, {x: v.x + ((i + 1) * v.w) / c, y: v.y, w: v.w / c, h: v.h / r}, 30, 40) + stroke(boxPath(0, 0, 30, 40), 0.9))).join('') + arrow(35, 52, 39.5, 52) + arrow(45, 52, 40.5, 52); }},
      {text: '회색 칸에 풀칠해 한 줄씩 붙이고, 줄끼리 이어요.', art: o => { const w = fit(o.n, 58, 43), [c, r] = GRID[o.n], q = whole(o.pic, o.n, w, true, 0.3, 2); return at(41 - w / 2 - c, 29 - q.h / 2 - r, q.art); }},
      {text: '벽에 걸고 멀리서, 또 가까이에서 감상해요.', art: o => { const w = fit(o.n, 52, 45), q = whole(o.pic, o.n, w, true, 0.25); return at(40 - w / 2, 1, q.art) + [22, 34, 46, 58].map((x, i) => shape(`M${x - 4} 56Q${x} 48 ${x + 4} 56Z`, BRIGHT[i * 2], 0.6) + shape(ellPath(x, 49, 2.6), '#FFE0C2', 0.6)).join(''); }},
    ],
    mine: '같은 하늘이라도 조각마다 다른 무늬로 채워 보세요. 점, 줄, 물결, 작은 글자까지 모두 색이 될 수 있어요.',
    guide: {goal: '서로의 생각을 맞추며 한 작품을 완성하고, 함께 만든 작품을 소중히 여겨요.',
      flow: [['10분', '완성된 그림을 상상하며 색 약속을 정해요.'], ['40분', '맡은 조각을 칠해요.'], ['10분', '옆 조각과 맞대어 보고 고쳐요.'], ['15분', '오려서 이어 붙여요.'], ['5분', '가까이, 또 멀리에서 감상해요.']],
      ask: ['옆 친구의 조각과 어떻게 이어지나요?', '모두 같은 색으로 칠하면 어떤 점이 좋고, 다르게 칠하면 어떤 점이 재미있을까요?', '멀리서 보면 무엇이 새로 보이나요?'],
      easier: '한 조각을 둘이 함께 칠하거나, 큰 칸부터 크레파스로 채워요.', harder: '조각마다 다른 무늬 다섯 가지를 써서 빈 곳 없이 채워요.', look: '다른 사람의 의견을 듣고 색과 방법을 맞추어 가는지 살펴봐요.', home: '‘6장’을 골라 가족이 두세 장씩 칠하면 거실에 걸 큰 그림이 돼요.'},
  },
  {
    id: 'pop4', name: '같은 그림, 다른 색', kind: 'color', grades: [1, 3, 5], minutes: 40,
    intro: '똑같은 물건이 색만 바꿨을 뿐인데 전혀 다른 느낌이 돼요.',
    materials: ['학습지 1장', '사인펜이나 색연필'], standards: ['4미02-03', '6미02-03', '4미01-04', '6미03-02'],
    options: [{id: 'pic', label: '물건', choices: [...Object.entries(POPS).map(([i, x]) => [i, x[0]] as [string, string]), ['mine', '내가 그리기']]}, {id: 'm', label: '칸 수', choices: [['2', '네 칸'], ['3', '아홉 칸']]}],
    example: o => at(6, 6, popArt(o.pic === 'mine' ? 'shoe' : o.pic, +o.m, 88, 88, 0.7)),
    sheets: o => [{title: o.pic === 'mine' ? '내 물건, 다른 색' : `${POPS[o.pic][0]}, 다른 색`, note: '한 칸에 서너 가지 색만 써요. 칸마다 바탕과 물건의 색을 모두 바꿔요.', body: popArt(o.pic, +o.m, 190, 204, 0.9, false) + (o.pic === 'mine' ? small(4, 10, '첫 칸에 간단한 물건을 크게 그리고, 창문에 대고 다른 칸에 똑같이 옮겨요', 4.2) : '') + small(0, 216, '가장 마음에 드는 칸은 몇 번째인가요? 그 까닭은?', 4.8) + line(0, 230, 190) + line(0, 243, 190)}],
    steps: [
      {text: '색 두세 가지씩 짝을 지어 미리 칠해 봐요.', art: () => range(4).map(i => at(12 + i * 19, 28, MIX[i].slice(0, 3).map((q, j) => shape(ellPath(0, -12 + j * 11, 7.5), q, 0.8)).join(''))).join('')},
      {text: '첫 칸은 실제 색과 비슷하게 칠해요.', art: o => at(15, 3, popArt(o.pic === 'mine' ? 'shoe' : o.pic, 2, 50, 50, 0.7, true, 1))},
      {text: '다음 칸은 전혀 다른 색으로 바꿔요.', art: o => at(15, 3, popArt(o.pic === 'mine' ? 'shoe' : o.pic, 2, 50, 50, 0.7, true, 2))},
      {text: '모든 칸을 채우고 느낌을 견주어 봐요.', art: o => at(15, 3, popArt(o.pic === 'mine' ? 'shoe' : o.pic, 2, 50, 50, 0.7))},
    ],
    mine: '네 칸에 봄, 여름, 가을, 겨울이나 기쁨, 슬픔, 화남, 편안함을 색으로만 나타내 보세요.',
    guide: {goal: '모양은 그대로 두고 색을 바꾸며, 색의 어울림이 주는 느낌을 비교해요.',
      flow: [['5분', '같은 물건의 색이 여러 가지인 광고나 상품을 떠올려요.'], ['5분', '색 짝을 정해요.'], ['20분', '칸마다 다르게 칠해요.'], ['10분', '벽에 모아 붙이고 가장 눈에 띄는 칸을 이야기해요.']],
      ask: ['어떤 색끼리 만났을 때 물건이 튀어 보이나요?', '색을 바꾸니 맛이나 기분도 달라 보이나요?', '흔한 물건도 미술 작품이 될 수 있을까요?'],
      easier: '바탕색만 네 가지로 바꾸고 물건은 같은 색으로 칠해요.', harder: '‘내가 그리기’로 필통 속 물건을 골라 아홉 칸을 채워요. 팝 아트 작가의 작품과 견주어 봐요.', look: '색을 바꾼 까닭과 느낌의 차이를 말할 수 있는지 살펴봐요.', home: '냉장고 속 과일이나 좋아하는 신발을 그려 우리 집 팝 아트 벽을 만들어요.'},
  },
  {
    id: 'stencil', name: '구멍으로 찍는 그림', kind: 'cut', grades: [3, 5], minutes: 60,
    intro: '종이에 구멍을 내고 톡톡 두드리면 같은 그림이 몇 번이고 찍혀요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '가위나 안전 칼', '스펀지 조각', '물감이나 스탬프 잉크', '도화지', '종이테이프'], standards: ['4미02-02', '6미02-02', '6미02-03', '4미01-04'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(HOLES).map(([i, x]) => [i, x.name])}],
    example: o => shape(boxPath(8, 6, 84, 88), '#fff', 0.7) + at(36, 38, sten(o.pic, 'print'), 0.32) + at(66, 66, sten(o.pic, 'print'), 0.28, 12) + sponge(76, 26, HOLES[o.pic].col[2], 0.9),
    safety: '칼은 어른이 쓰거나 어른과 함께 써요. 가위로 자를 때는 구멍 가운데를 살짝 접어 가위집을 낸 다음 오려요.',
    sheets: o => [{title: `구멍 판: ${HOLES[o.pic].name}`, note: '회색 구멍만 잘라 내요. 구멍 사이의 종이 다리는 끊어지지 않게 남겨요.', body: shape(boxPath(0, 0, 190, 224), '#fff', 0.9) + at(95, o.pic === 'fish' ? 118 : 112, sten(o.pic, 'plate'), 1.08) + stroke([[10, 10], [180, 10], [10, 214], [180, 214]].map(([x, y]) => `M${x - 4} ${y}h8M${x} ${y - 4}v8`).join(''), 0.6, GUIDE) + legend(62, 236, ['cut', 'waste'])},
      {title: '찍기 계획', note: '색과 자리를 바꾸며 어떻게 되풀이할지 작게 그려 봐요.', body: ['나란히', '엇갈리게', '돌려 가며', '내 생각대로'].map((t, i) => { const x = (i % 2) * 97, y = Math.floor(i / 2) * 112; return shape(boxPath(x, y, 93, 92), '#fff', 0.7) + (i < 3 ? range(9).map(j => { const c = j % 3, r = Math.floor(j / 3); return at(x + 16 + c * 28 + (i === 1 && r % 2 ? 9 : 0) - (i === 1 ? 4 : 0), y + 17 + r * 29, HOLES[o.pic].p.map(p => shape(poly(p), '#fff', 4, '#8B93A0')).join(''), 0.12, i === 2 ? (c + r) * 90 : 0); }).join('') : '') + label(x + 46.5, y + 101, t, 5); }).join('') + small(0, 236, '고른 방법과 색') + line(28, 237, 162)}],
    steps: [
      {text: '회색 구멍을 하나씩 잘라 내요.', art: o => shape(boxPath(12, 3, 44, 50), '#fff', 0.9) + at(34, 28, sten(o.pic, 'plate'), 0.24) + scissors(68, 28, 190, 0.8)},
      {text: '도화지 위에 판을 놓고 테이프로 붙여요.', art: o => shape(boxPath(8, 4, 64, 48), '#fff', 0.9) + shape(boxPath(20, 6, 40, 44), '#F4E3C3', 0.9) + at(40, 28, sten(o.pic, 'plate').replace(/#C9CED6/g, '#fff'), 0.21) + pair(s => at(40 + s * 20, 10, shape(boxPath(-5, -2.5, 10, 5), '#BFE3F7', 0.5), 1, s * 40))},
      {text: '스펀지에 물감을 조금만 묻혀 휴지에 덜어 내요.', art: () => sponge(22, 22, C.blue, 1.3) + arrow(38, 26, 48, 32, -0.2) + shape(boxPath(46, 32, 26, 14), '#fff', 0.8) + [[53, 39], [60, 37], [65, 41]].map(([x, y]) => shape(ellPath(x, y, 3), C.sky, 0, 'none')).join('')},
      {text: '문지르지 말고 위에서 톡톡 두드려요.', art: o => shape(boxPath(14, 4, 40, 48), '#F4E3C3', 0.9) + at(34, 28, sten(o.pic, 'plate').replace(/#C9CED6/g, '#fff') + sten(o.pic, 'print'), 0.22) + sponge(62, 24, HOLES[o.pic].col[2]) + arrow(62, 6, 62, 12)},
      {text: '판을 곧게 들어 올리고, 자리를 바꿔 또 찍어요.', art: o => shape(boxPath(6, 4, 68, 48), '#fff', 0.9) + [18, 40, 62].map((x, i) => at(x, i % 2 ? 34 : 22, sten(o.pic, 'print'), 0.12, i * 8)).join('')},
    ],
    mine: '구멍마다 색을 달리하거나 두 색을 겹쳐 두드려 보세요. 잘라 낸 조각을 놓고 둘레를 두드리면 반대로 하얀 그림이 남아요.',
    guide: {goal: '구멍 판으로 찍는 방법을 익히고, 되풀이와 색의 변화로 무늬를 만들어요.',
      flow: [['5분', '상자나 표지판에 찍힌 글자를 떠올리며 원리를 짐작해요.'], ['20분', '구멍을 잘라 판을 만들어요.'], ['5분', '찍기 계획을 세워요.'], ['25분', '톡톡 두드려 찍어요.'], ['5분', '말리고 감상해요.']],
      ask: ['종이 다리를 자르면 어떤 일이 생길까요?', '물감이 많을 때와 적을 때 가장자리가 어떻게 다른가요?', '같은 판으로 어떻게 다른 느낌을 낼 수 있을까요?'],
      easier: '구멍은 어른이 미리 내 주고 두드려 찍기에 집중해요.', harder: '다리의 자리를 생각하며 나만의 구멍 판을 디자인해요.', look: '물감의 양과 두드리는 힘을 조절하며 방법을 찾아가는지 살펴봐요.', home: '물감 대신 사인펜을 구멍 가장자리부터 안쪽으로 칠해도 깔끔하게 나와요.'},
  },
  {
    id: 'dice', name: '주사위 그림 놀이', kind: 'draw', grades: [0, 1, 3], minutes: 30, seeded: true,
    intro: '주사위가 시키는 대로 그리면 세상에 하나뿐인 친구가 나타나요.',
    materials: ['학습지 2장', '주사위', '연필', '색연필'], standards: ['4미02-01', '4미02-03', '4미02-05', '4미01-02'],
    options: [{id: 'set', label: '무엇을', choices: Object.entries(DICE).map(([i, x]) => [i, x.name])}],
    example: o => at(50, 51, built(o.set, roll(+o.seed + 2), PALE[(+o.seed + 2) % 6]), 0.92) + pip(14, 86, 5, 13) + pip(88, 14, 3, 11),
    sheets: o => { const q = DICE[o.set], ex = roll(+o.seed + 5); return [
      {title: `주사위 표: ${q.name}`, note: '주사위를 다섯 번 굴려요. 나온 눈의 그림을 왼쪽부터 하나씩 더해 그려요.', nameOnly: true, body: q.cols.map(([t], i) => label(31 + i * 35, 6, `${i + 1} ${t}`, 5.6)).join('') + range(6).map(r => pip(6, 28 + r * 38, r + 1) + q.cols.map(([, b], c) => shape(boxPath(14 + c * 35, 10 + r * 38, 34, 37), '#fff', 0.5) + (([dx, dy, s]) => at(31 + c * 35 - dx * s, 26 + r * 38 - dy * s, b[r][1]('#fff'), s))(SPOT[o.set][c][r] ?? SPOT[o.set][c][0]) + small(31 + c * 35, 44 + r * 38, b[r][0], 4, 'middle')).join('')).join('')},
      {title: `내가 만난 ${q.what}`, note: '나온 눈을 칸에 적고 크게 그려요. 색과 무늬는 마음대로 정해요.', nameOnly: true, body: q.cols.map(([t], i) => shape(boxPath(4 + i * 26, 0, 16, 16), '#fff', 0.8) + small(12 + i * 26, 22, t, 4, 'middle')).join('') + at(160, 14, built(o.set, ex, '#fff'), 0.27) + small(160, 30, `보기 ${ex.map(x => x + 1).join('·')}`, 4, 'middle') + shape(boxPath(0, 34, 190, 160), '#fff', 0.8) + small(0, 208, '이름') + line(12, 209, 72) + small(94, 208, '사는 곳') + line(110, 209, 80) + small(0, 226, '좋아하는 것') + line(24, 227, 166) + small(0, 243, '비밀') + line(12, 244, 178)}]; },
    steps: [
      {text: '주사위를 굴려 첫 줄의 모양을 크게 그려요.', art: o => { const d = roll(+o.seed + 2); return pip(16, 28, d[0] + 1, 17) + arrow(28, 28, 36, 28) + at(56, 27, built(o.set, d, '#fff', 1), 0.55); }},
      {text: '두 번 더 굴려 안쪽 모양을 더해요.', art: o => { const d = roll(+o.seed + 2); return pip(16, 18, d[1] + 1, 14) + pip(16, 38, d[2] + 1, 14) + arrow(28, 28, 36, 28) + at(56, 27, built(o.set, d, '#fff', 3), 0.55); }},
      {text: '남은 두 가지도 굴려서 완성해요.', art: o => { const d = roll(+o.seed + 2); return pip(14, 18, d[3] + 1, 14) + pip(14, 38, d[4] + 1, 14) + arrow(25, 28, 32, 28) + at(56, 27, built(o.set, d, '#fff'), 0.5); }},
      {text: '색칠하고 이름과 비밀을 지어 줘요.', art: o => at(24, 27, built(o.set, roll(+o.seed + 2), PALE[(+o.seed + 2) % 6]), 0.46) + at(60, 27, built(o.set, roll(+o.seed + 9), PALE[(+o.seed + 4) % 6]), 0.4)},
    ],
    mine: '표의 빈 곳에 없는 일곱 번째 모양을 생각해 보세요. 친구들의 그림을 모으면 이상하고 신나는 마을이 돼요.',
    guide: {goal: '우연히 정해진 모양을 이어 상상을 펼치고, 인물이나 장소의 이야기를 만들어요.',
      flow: [['5분', '주사위를 한 번 함께 굴리며 방법을 익혀요.'], ['10분', '다섯 번 굴려 그려요.'], ['10분', '색칠하고 이름을 지어요.'], ['5분', '돌아가며 소개해요.']],
      ask: ['주사위가 정해 준 것 가운데 가장 뜻밖이었던 것은 무엇인가요?', '이 친구는 왜 이런 모습이 되었을까요?', '모두 같은 눈이 나와도 그림이 똑같을까요?'],
      easier: '몸, 눈, 입까지만 굴리고 나머지는 마음대로 그려요.', harder: '두 번씩 굴려 두 친구를 그리고, 둘이 만나는 장면을 그려요.', look: '정해진 모양에 자기 생각을 더해 바꾸어 그리는지 살펴봐요.', home: '다섯 가지 모양이 여섯 개씩이라 모두 7,776가지 그림이 나올 수 있어요. 주사위가 없으면 ‘주사위’ 활동으로 만들어 쓰세요.'},
  },
  {
    id: 'bingo', name: '미술 탐험 빙고', kind: 'draw', grades: [1, 3, 5], minutes: 40, seeded: true,
    intro: '둘레를 살피며 숨은 선, 모양, 색, 느낌을 찾아 빙고를 외쳐요.',
    materials: ['학습지 1장', '연필', '색연필', '받침판'], standards: ['4미01-01', '4미01-03', '6미01-03', '6미01-02'],
    options: [{id: 'place', label: '탐험할 곳', choices: Object.entries(HUNTS).map(([i, x]) => [i, x.name])}, {id: 'n', label: '칸 수', choices: [['4', '4×4'], ['3', '3×3 (쉬움)']]}],
    example: o => at(6, 6, bingoArt(o.place, 3, +o.seed, 88, 88, [0, 4, 8])),
    sheets: o => [{title: '미술 탐험 빙고', note: '찾으면 칸에 ○표 하고 어디에서 찾았는지 말해요. 한 줄을 이으면 “빙고!”', body: bingoArt(o.place, +o.n, +o.seed, 190, 156) + label(0, 168, '가장 마음에 든 발견을 자세히 그려요', 5.4, {anchor: 'start'}) + shape(boxPath(0, 173, 122, 72), '#fff', 0.7) + ['어디에 있었나요?', '만지면 어떤 느낌인가요?', '무엇을 닮았나요?'].map((t, i) => small(128, 180 + i * 24, t) + line(128, 192 + i * 24, 62)).join('')}],
    steps: [
      {text: '빙고판을 읽고 어디에 있을지 짐작해요.', art: o => at(12, 3, bingoArt(o.place, 3, +o.seed, 56, 50))},
      {text: '천천히 걸으며 가까이, 또 멀리에서 봐요.', art: () => shape(ellPath(38, 26, 17), '#fff', 1.4) + stroke('M50 38L64 50', 4) + at(38, 26, DRAWN.leaf(), 1.15)},
      {text: '찾은 것에 ○표 하고 손으로 만져 봐요.', art: o => at(12, 3, bingoArt(o.place, 3, +o.seed, 56, 50, [1, 4]))},
      {text: '가장 마음에 든 발견을 자세히 그려요.', art: () => shape(boxPath(14, 6, 44, 42), '#fff', 0.9) + at(36, 27, DRAWN.leaf(), 1.4) + crayon(56, 40, C.green, -30, 0.9)},
    ],
    mine: '우리 반만의 빙고 칸을 새로 만들어 보세요. “선생님이 좋아할 것 같은 색”처럼 재미있는 칸도 좋아요.',
    safety: '정해진 곳 안에서 친구와 함께 다녀요. 모르는 식물이나 벌레, 깨진 것은 만지지 않아요.',
    guide: {goal: '여러 감각으로 둘레를 살펴 조형 요소를 찾고, 익숙한 것에서 새로운 아름다움을 발견해요.',
      flow: [['5분', '빙고판의 낱말을 함께 읽어요.'], ['15분', '짝과 함께 탐험해요.'], ['15분', '가장 마음에 든 발견을 그려요.'], ['5분', '같은 칸에 서로 무엇을 찾았는지 견주어요.']],
      ask: ['날마다 보던 것인데 오늘 처음 알게 된 것이 있나요?', '같은 칸인데 친구는 무엇을 찾았나요?', '눈을 감고 만지면 무엇이 느껴지나요?'],
      easier: '3×3을 고르고 짝과 한 장을 함께 채워요.', harder: '한 물건으로 두 칸을 채우지 않기, 가까이에서만 찾기처럼 규칙을 더해요.', look: '빨리 채우기보다 자세히 보고 느낌을 말하는지 살펴봐요.', home: '‘운동장과 산책길’을 뽑아 동네 산책에 가져가세요. 식탁 둘레에서도 할 수 있어요.'},
  },
];
