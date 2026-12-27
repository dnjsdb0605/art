// 칠교 조각 일곱과 모양 여섯. 큰 네모의 한 변을 4로 봐요. 학습지와 화면 놀이가 함께 써요.
import {C, poly, shape, stroke, INK, type Pt} from './lib.ts';

const R = Math.SQRT2;
export const TANS: {name: string; p: Pt[]; c: string}[] = [
  {name: '큰 세모', p: [[0, 0], [4, 0], [2, 2]], c: C.red}, {name: '큰 세모', p: [[0, 0], [2, 2], [0, 4]], c: C.blue}, {name: '가운데 세모', p: [[4, 4], [2, 4], [4, 2]], c: C.green},
  {name: '작은 세모', p: [[4, 0], [4, 2], [3, 1]], c: C.orange}, {name: '작은 세모', p: [[2, 2], [3, 3], [1, 3]], c: C.pink}, {name: '네모', p: [[3, 1], [4, 2], [3, 3], [2, 2]], c: C.yellow}, {name: '기운 네모', p: [[0, 4], [1, 3], [3, 3], [2, 4]], c: C.purple},
];
const up = (p: number[][]): Pt[] => p.map(([x, y]) => [x * R, y * R]);
/** 조각 차례는 TANS와 같아요 */
export const FIGURES: Record<string, {name: string; p: Pt[][]}> = {
  house: {name: '집', p: [[[2, 0], [2, 2], [0, 2]], [[2, 0], [4, 2], [2, 2]], [[1.5, 2], [3.5, 2], [2.5, 3]], [[0.5, 2], [1.5, 3], [0.5, 3]], [[3.5, 2], [3.5, 3], [2.5, 3]], [[3, 0], [4, 0], [4, 1], [3, 1]], [[0.5, 2], [1.5, 2], [2.5, 3], [1.5, 3]]].map(up)},
  cat: {name: '고양이', p: [[[2, 3], [4, 5], [2, 7]], [[4, 5], [6, 7], [2, 7]], [[2, 3], [2, 5], [0, 5]], [[1, 0], [2, 1], [1, 2]], [[3, 0], [3, 2], [2, 1]], [[2, 1], [3, 2], [2, 3], [1, 2]], [[6, 7], [7, 6], [9, 6], [8, 7]]]},
  rocket: {name: '로켓', p: [[[0, 1], [2, 1], [0, 3]], [[2, 1], [2, 3], [0, 3]], [[1, 0], [2, 1], [0, 1]], [[2, 2], [3, 3], [2, 3]], [[2, 3], [3, 3], [3, 4]], [[0.5, 3], [1.5, 3], [1.5, 4], [0.5, 4]], [[0, 2], [0, 3], [-1, 4], [-1, 3]]].map(up)},
  boat: {name: '돛단배', p: [...[[[2.5, 0], [4.5, 2], [2.5, 2]], [[2.5, 2 - 2 * R], [2.5, 2], [2.5 - R, 2 - R]], [[2, 2], [4, 2], [3, 3]], [[0, 2], [1, 2], [1, 3]], [[2, 2], [3, 3], [2, 3]], [[1, 2], [2, 2], [2, 3], [1, 3]], [[4, 2], [5, 2], [4, 3], [3, 3]]].map(up)]},
  fish: {name: '물고기', p: [[[0, 0], [2, -2], [4, 0]], [[0, 0], [4, 0], [2, 2]], [[4, 0], [4 + R, -R], [4 + R, R]], [[2, 2], [3, 1], [4, 2]], [[3, 1], [4, 0], [4, 2]], [[0, 0], [-1, -1], [-2, 0], [-1, 1]], [[2, -2], [4, -2], [5, -1], [3, -1]]]},
  dancer: {name: '춤추는 사람', p: [[[3, 2], [5, 4], [3, 6]], [[3, 2], [3, 6], [1, 4]], [[3, 6], [5, 8], [3, 8]], [[1, 4], [0, 3], [-1, 4]], [[5, 4], [6, 3], [7, 4]], [[3, 0], [4, 1], [3, 2], [2, 1]], [[3, 6], [2, 7], [2, 9], [3, 8]]]},
};
export const area = (p: Pt[]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
export const inside = ([x, y]: Pt, p: Pt[]) => { let r = false; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) r = !r; }); return r; };
export const bounds = (ps: Pt[][]) => { const x = ps.flat().map(q => q[0]), y = ps.flat().map(q => q[1]); return {x: Math.min(...x), y: Math.min(...y), w: Math.max(...x) - Math.min(...x), h: Math.max(...y) - Math.min(...y)}; };
/** 가운데를 (0,0)에 놓고 u배로 키운 조각들 */
export const placed = (id: string, u: number) => { const ps = id === 'square' ? TANS.map(t => t.p) : FIGURES[id].p, b = bounds(ps); return ps.map(p => p.map(([x, y]) => [(x - b.x - b.w / 2) * u, (y - b.y - b.h / 2) * u] as Pt)); };
export const solved = (id: string, u: number, color = true, sw = 0.8) => placed(id, u).map((p, i) => shape(poly(p), color ? TANS[i].c : '#fff', sw)).join('');
/** 속선 없이 모양만 */
export const silhouette = (id: string, u: number, fill = '#D3D8E0', edge = INK) => { const d = placed(id, u).map(p => poly(p)).join(''); return (edge ? stroke(d, 1.8, edge) : '') + `<g fill="${fill}" stroke="${fill}" stroke-width="0.35">${placed(id, u).map(p => `<path d="${poly(p)}"/>`).join('')}</g>`; };
