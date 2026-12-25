// 종이 공작: 입체 자동차, 종이 마을, 서 있는 동물, 손잡은 종이 친구들, 빙글빙글 그림, 작은 책
import {animal, animalOutline, animalTop, type Animal} from './animals.ts';
import {CARS, CAR_IDS, car, car3d, floor3d, fullName, profile, side3d, size3d, strip3d} from './cars.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, glue, label, legend, polar, poly, scissors, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const flip = (inner: string) => g('scale(-1 1)', inner);
export const star = (r: number, n = 5, inner = 0.45) => poly(Array.from({length: n * 2}, (_, i) => polar(0, 0, i % 2 ? r * inner : r, (Math.PI * i) / n)));

/* ───────── 입체 자동차 ───────── */
function carSides(o: Opts) {
  const c = CARS[o.car], {s} = size3d(o.car), L = c.L * s, H = c.H * s, color = o.look === 'color', gap = Math.max(H + 24, 86);
  return [0, 1].map(i => at(95, 34 + H + i * gap, g(i ? 'scale(-1 1)' : '', at(-L / 2, 0, side3d(o.car, s, color))) + label(0, 10, i ? '왼쪽 옆면' : '오른쪽 옆면', 4.4))).join('')
    + label(95, 18, fullName(o.car), 6) + legend(5, 8, ['cut']);
}
function carStrips(o: Opts) {
  const {W, up} = size3d(o.car), color = o.look === 'color', gap = (190 - 2 * (W + 14)) / 3, x1 = gap + 7, x2 = x1 + W + 14 + gap;
  return at(x1, 14, strip3d(o.car, color)) + at(x2, 21, floor3d(o.car)) + label(x1 + W / 2, 9, '앞', 4.4) + label(x1 + W / 2, 14 + up + 6, '뒤', 4.4) + label(x2 + W / 2, 60, '바닥', 5, {fill: GUIDE}) + legend(x2 - 30 > 90 ? 92 : 90, 245, ['cut', 'fold', 'glue']);
}

/* ───────── 종이 마을 ───────── */
const HW = 50, HD = 38, HH = 42, HG = 20;
type Deco = {name: string; wall: string; roof: string; front: (c: boolean) => string; side: (c: boolean) => string};
const k = (c: boolean, v: string) => (c ? v : '#fff');
const win = (x: number, y: number, w: number, h: number, c: boolean) => shape(boxPath(x, y, w, h), k(c, '#CDE8F5')) + stroke(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`);
const door = (x: number, w: number, h: number, c: boolean, v: string) => shape(boxPath(x, -h, w, h), k(c, v)) + dot(x + w - 2.5, -h / 2, 0.8);
const sign = (y: number, t: string, c: boolean, v: string, w = 26) => shape(boxPath(-w / 2, y - 7, w, 9), k(c, v)) + label(0, y, t, 6.4, {fill: c ? '#fff' : INK});
/** 그림의 원점은 벽 아래쪽 한가운데예요 */
export const HOUSES: Record<string, Deco> = {
  home: {name: '우리 집', wall: '#FFE9B8', roof: C.red, front: c => door(-7, 14, 24, c, C.brown) + win(-22, -30, 11, 12, c) + win(11, -30, 11, 12, c) + shape(ellPath(0, -46, 5), k(c, '#CDE8F5')) + stroke('M0 -51V-41M-5 -46H5'), side: c => win(-13, -30, 10, 12, c) + win(3, -30, 10, 12, c) + stroke('M-16 0Q-14 -7 -11 0Q-9 -9 -6 0M6 0Q8 -8 11 0Q13 -6 16 0', 0.6, c ? '#3F8F52' : INK)},
  bakery: {name: '빵집', wall: '#FBD9C8', roof: '#B9693A', front: c => door(8, 13, 24, c, '#8A5A3A') + shape(boxPath(-21, -25, 25, 17), k(c, '#FFF7E6')) + [-15, -8.5, -2].map((x, i) => shape(i === 1 ? ellPath(x, -12, 3.2, 2.4) : `M${x - 3} -9.5V-13Q${x} -17 ${x + 3} -13V-9.5Z`, k(c, '#E2A45C'))).join('') + Array.from({length: 6}, (_, i) => shape(`M${-23 + i * 5} -31h5v4q-2.5 3 -5 0Z`, k(c, i % 2 ? '#fff' : C.red))).join('') + sign(-42, '빵집', c, '#B9693A'), side: c => shape(boxPath(-13, -31, 26, 15), k(c, '#FFF7E6')) + shape('M-8 -19Q-9 -28 0 -28Q9 -28 8 -19Z', k(c, '#E2A45C')) + stroke('M-4 -26L-3 -22M0 -27V-22M4 -26L3 -22')},
  fire: {name: '소방서', wall: '#F4F1EA', roof: '#C8372D', front: c => [-22, 2].map(x => shape(boxPath(x, -26, 20, 26), k(c, C.red)) + stroke(`M${x} -20h20M${x} -13.5h20M${x} -7h20`) + shape(boxPath(x + 3, -25, 14, 4), k(c, '#CDE8F5'))).join('') + label(0, -29.5, '119', 7.4, {fill: c ? C.red : INK}) + sign(-41, '소방서', c, '#C8372D'), side: c => win(-13, -33, 10, 11, c) + win(3, -33, 10, 11, c) + shape(boxPath(-4, -14, 8, 14), k(c, C.gray))},
  school: {name: '학교', wall: '#DDEBF7', roof: '#3B5BA9', front: c => shape(boxPath(-8, -20, 16, 20), k(c, C.brown)) + stroke('M0 -20V0') + dot(-2, -10, 0.7) + dot(2, -10, 0.7) + [-22, 12].map(x => win(x, -16, 10, 9, c) + win(x, -33, 10, 10, c)).join('') + sign(-28, '학교', c, '#3B5BA9', 18) + shape(ellPath(0, -47, 6), '#fff') + stroke('M0 -51V-47L3 -45', 0.8), side: c => [-14, 4].map(x => win(x, -16, 10, 9, c) + win(x, -33, 10, 10, c)).join('')},
  hospital: {name: '병원', wall: '#F3F8F7', roof: '#3DB2A8', front: c => shape(boxPath(-9, -20, 18, 20), k(c, '#CDE8F5')) + stroke('M0 -20V0') + win(-22, -33, 10, 10, c) + win(12, -33, 10, 10, c) + sign(-27, '병원', c, '#3DB2A8', 18) + shape('M0 -41C-11 -48 -7 -55 0 -51C7 -55 11 -48 0 -41Z', k(c, C.pink)), side: c => win(-14, -33, 10, 10, c) + win(4, -33, 10, 10, c) + win(-14, -16, 10, 9, c) + win(4, -16, 10, 9, c)},
  garage: {name: '자동차 정비소', wall: '#E9EDF2', roof: '#F2A51A', front: c => shape(boxPath(-20, -29, 40, 29), k(c, '#59616D')) + at(-16, -2, car('casper', 32, {color: c, sw: 0.4})) + sign(-36, '정비소', c, '#5B6472', 28), side: c => win(-13, -33, 26, 11, c) + [-9, 0, 9].map(x => shape(ellPath(x, -5, 5), k(c, '#4A5058')) + shape(ellPath(x, -5, 2.2), '#fff')).join('')},
  blank: {name: '내가 정하는 건물', wall: '#FFFFFF', roof: '#C9CED6', front: c => stroke('M-20 -26H20', 0.4, '#C3C9D2', 'stroke-dasharray="1.5 2"') + (c ? label(0, -10, '?', 14, {fill: GUIDE}) : ''), side: () => ''},
};
const HSETS: Record<string, [string, string]> = {town: ['home', 'bakery'], help: ['fire', 'hospital'], work: ['school', 'garage'], blank: ['blank', 'blank']};
const SLOPE = Math.hypot(HW / 2, HG), EAVE = 5;
const front = (w = HW, h = HH, r = HG): Pt[] => [[-w / 2, 0], [-w / 2, -h], [0, -h - r], [w / 2, -h], [w / 2, 0]];
/** 벽 네 면을 한 줄로 이은 전개도. 원점은 왼쪽 아래 */
function walls(id: string) {
  const h = HOUSES[id], X = [0, HW, HW + HD, 2 * HW + HD, 2 * (HW + HD)], T = 7;
  const tab = (p: Pt[]) => glue(poly(p)) + cut(poly(p, false));
  let s = tab([[X[4], -HH], [X[4] + T, -HH + 3], [X[4] + T, -3], [X[4], 0]]);
  for (const i of [1, 3]) s += tab([[X[i], -HH], [X[i] + 3, -HH - T], [X[i + 1] - 3, -HH - T], [X[i + 1], -HH]]);
  s += cut(`M0 0V${-HH}L${HW / 2} ${-HH - HG}L${HW} ${-HH}M${X[2]} ${-HH}L${X[2] + HW / 2} ${-HH - HG}L${X[3]} ${-HH}M0 0H${X[4]}`);
  s += fold(`M${X[1]} 0V${-HH}M${X[2]} 0V${-HH}M${X[3]} 0V${-HH}M${X[4]} 0V${-HH}M${X[1]} ${-HH}H${X[2]}M${X[3]} ${-HH}H${X[4]}`);
  return s + at(HW / 2, 0, h.front(false)) + at(X[1] + HD / 2, 0, h.side(false)) + at(X[2] + HW / 2, 0, win(-17, -32, 12, 12, false) + win(5, -32, 12, 12, false)) + at(X[3] + HD / 2, 0, h.side(false));
}
const ROOF = {w: HD + 8, h: 2 * (SLOPE + EAVE)};
function roof() {
  let s = ''; const half = ROOF.h / 2;
  for (const y0 of [0, half]) for (let j = 0; j < 4; j++) s += stroke(`M0 ${f(y0 + (j + 0.5) * (half / 4))}` + Array.from({length: 6}, () => `q${f(ROOF.w / 12)} 4 ${f(ROOF.w / 6)} 0`).join(''), 0.35, '#8A93A0');
  return s + cut(boxPath(0, 0, ROOF.w, ROOF.h)) + fold(`M0 ${f(half)}H${ROOF.w}`);
}
export const tree = (c: boolean) => shape(boxPath(-3, -12, 6, 12), k(c, C.brown)) + shape('M0 -44C14 -44 18 -32 13 -26C20 -20 12 -10 0 -12C-12 -10 -20 -20 -13 -26C-18 -32 -14 -44 0 -44Z', k(c, C.green)) + [[-6, -30], [5, -34], [4, -20], [-5, -18]].map(([x, y]) => shape(ellPath(x, y, 2.2), k(c, C.red), 0.4)).join('');
export const light = (c: boolean) => shape(boxPath(-1.5, -26, 3, 26), k(c, '#8B93A0')) + shape(boxPath(-6, -44, 12, 20), k(c, '#3A3F47')) + [C.red, C.yellow, C.green].map((v, i) => shape(ellPath(0, -40.5 + i * 6.3, 2.4), k(c, v), 0.4)).join('');
/** 아래쪽을 뒤로 접어 세우는 소품 */
const stand = (inner: string, w: number) => shape(boxPath(-w / 2, -47, w, 47), '#fff', 0.1, '#fff') + inner + glue(boxPath(-w / 2, 0, w, 9)) + cut(boxPath(-w / 2, -47, w, 56)) + fold(`M${-w / 2} 0h${w}`);
function town(o: Opts) {
  const [a, b] = HSETS[o.set];
  return at(3, 72, walls(a)) + at(3, 150, walls(b)) + at(3, 163, roof()) + at(3 + ROOF.w + 5, 163, roof()) + at(122, 212, stand(tree(false), 36)) + at(162, 212, stand(light(false), 24))
    + [[a, 2], [b, 80]].map(([id, y]) => label(181, +y + 5, HOUSES[id as string].name, 4.6, {anchor: 'end'})).join('') + legend(104, 238, ['cut', 'fold', 'glue']) + label(26, 246, '지붕', 4) + label(77, 246, '지붕', 4);
}
/** 비스듬히 본 건물. 원점은 앞벽 아래 한가운데 */
export function house3d(id: string, color = true) {
  const h = HOUSES[id], dx = HD * 0.62, dy = -HD * 0.34, x = HW / 2, mat = `matrix(${dx / HD} ${dy / HD} 0 1 ${x + dx / 2} ${dy / 2})`;
  const e = EAVE * 0.7, sl: Pt = [(HW / 2) / SLOPE, HG / SLOPE], R: Pt = [x + sl[0] * e, -HH + sl[1] * e], L: Pt = [-R[0], R[1]], top: Pt = [0, -HH - HG], off = ([a, b]: Pt): Pt => [a + dx * 1.08, b + dy * 1.08];
  return shape(poly([[x, 0], [x, -HH], [x + dx, -HH + dy], [x + dx, dy]]), color ? h.wall : '#fff') + (color ? `<path d="${poly([[x, 0], [x, -HH], [x + dx, -HH + dy], [x + dx, dy]])}" fill="#23262B" opacity=".08"/>` : '') + g(mat, h.side(color))
    + shape(poly(front()), color ? h.wall : '#fff') + h.front(color) + shape(poly([top, R, off(R), off(top)]), k(color, h.roof)) + stroke(poly([L, top, R], false), 2.6, INK) + stroke(poly([L, top, R], false), 1.4, k(color, h.roof));
}

/* ───────── 서 있는 동물 ───────── */
const ZOO: Record<string, Animal[]> = {forest: ['rabbit', 'bear', 'fox', 'tiger'], friend: ['cat', 'rabbit', 'panda', 'pig']};
const COAT: Record<string, [string, string]> = {rabbit: ['#FBE3E6', '#fff'], bear: ['#C98F5A', '#F6DFC0'], cat: ['#FFC25C', '#FFF1DC'], tiger: ['#F9A03A', INK], fox: ['#F07F3C', '#5B4034'], panda: ['#FFFFFF', '#3A3F47'], pig: ['#FBB6C2', '#FDDCE2']};
const BW = 66, BH = 34;
/** 옆에서 본 몸 반쪽: 등이 y=0, 발이 y=BH */
const halfBody = () => `M0 0V${BH}H16V${BH - 9}Q16 ${BH - 15} 22 ${BH - 15}H${BW - 22}Q${BW - 16} ${BH - 15} ${BW - 16} ${BH - 9}V${BH}H${BW}V0`;
function coat(a: Animal, c: boolean) {
  const [, v] = COAT[a], leg = (h: number, w: string) => [0, BW - 16].map(x => shape(boxPath(x, BH - h, 16, h), k(c, w), 0.5)).join('');
  if (a === 'tiger') return [12, 24, 36, 48].map(x => shape(`M${x - 2.4} 0H${x + 2.4}L${x} 13Z`, c ? v : '#fff', 0.5)).join('');
  if (a === 'panda') return leg(18, v) + shape(boxPath(0, 0, 16, 16.2), k(c, v), 0.5);
  if (a === 'fox') return leg(8, v);
  if (a === 'cat') return [16, 30, 44].map(x => shape(boxPath(x - 1.2, 0, 2.4, 9), k(c, '#D98A22'), c ? 0 : 0.5)).join('');
  if (a === 'bear') return leg(5, v);
  return leg(4, v) + (a === 'pig' ? '' : shape(ellPath(BW / 2, 9, 5, 4), k(c, v), 0.4));
}
const TAIL: Record<string, string> = {rabbit: ellPath(8, -8, 7), bear: ellPath(7, -7, 6), panda: ellPath(7, -7, 6), pig: 'M0 -4H5C20 -4 18 -20 9 -18C2 -16 6 -8 12 -11L10 -14C9 -13 8 -14 10 -15C14 -16 15 -8 6 -8H0Z', cat: 'M0 0C16 2 20 -12 14 -26C12 -31 6 -28 8 -23C12 -12 8 -7 0 -8Z', tiger: 'M0 0C16 2 20 -12 14 -26C12 -31 6 -28 8 -23C12 -12 8 -7 0 -8Z', fox: 'M0 0C16 4 26 -8 20 -30C10 -26 4 -18 5 -9Q2 -6 0 -7Z'};
const HS = 0.42, headScale = (a: Animal) => (a === 'rabbit' ? 0.38 : HS);
const head = (a: Animal, c: boolean, sw = 1.5) => animal(a, {color: c, sw});
export const ringed = (d: string, s: number, inner: string) => g(`scale(${s})`, stroke(d, 5.4 / s, INK) + stroke(d, 3.6 / s, '#fff') + inner);
const zooCell = (a: Animal) => at(9, 36, cut(halfBody()) + coat(a, false) + at(0, 0, g('scale(1 -1)', cut(halfBody()) + coat(a, false))) + fold(`M0 0H${BW}`));
function zoo(o: Opts) {
  return ZOO[o.set].map((a, i) => at((i % 2) * 96, Math.floor(i / 2) * 123, zooCell(a)
    + at(25, 76 - animalTop(a) * headScale(a), ringed(animalOutline(a, false), headScale(a), head(a, false)))
    + at(58, 106, shape(TAIL[a], '#fff', 5, INK) + shape(TAIL[a], '#fff', 3.2, '#fff') + shape(TAIL[a], '#fff', 0.6) + glue(boxPath(-8, -8, 9, 8)) + label(-3.5, -2.6, '풀', 3.6, {fill: GUIDE, weight: 500}) + cut('M1 -8H-8V0H1')))).join('') + legend(48, 247, ['cut', 'fold', 'glue']);
}
/** 다 만든 동물. 원점은 앞발 아래 */
function pet(a: Animal, c = true) {
  const [m] = COAT[a], w = 0.85;
  return at(BW - 2, -BH + 12, shape(TAIL[a], k(c, a === 'panda' ? '#3A3F47' : m)), w) + g(`translate(5 -${BH + 3})`, shape(halfBody() + 'Z', c ? '#00000000' : '#fff', 0.6) + shape(halfBody() + 'Z', k(c, m), 0.6) + `<path d="${halfBody()}Z" fill="#23262B" opacity=".14"/>`) + g(`translate(0 -${BH})`, shape(halfBody() + 'Z', k(c, m), 0.7) + coat(a, c) + stroke(halfBody() + 'Z', 0.7)) + at(2, -BH - 1, animal(a, {color: c, sw: 1.5}), HS);
}

/* ───────── 손잡은 종이 친구들 ───────── */
interface Pal { name: string; up: string; low: string; y: [number, number]; c: string; face: (c: boolean) => string }
const PW = 22.5, PH = 64;
export const smile = (y: number, w = 4) => dot(-w, y, 0.9) + dot(w, y, 0.9) + stroke(`M${-w * 0.7} ${y + 3.4}Q0 ${y + 6.4} ${w * 0.7} ${y + 3.4}`, 0.6);
/** 오른쪽 반쪽만 적어요. up은 머리 꼭대기에서 손 위쪽까지, low는 손 아래쪽에서 가랑이까지. x=22.5가 옆 친구와 이어지는 접는 선이에요 */
export const PALS: Record<string, Pal> = {
  child: {name: '아이', c: '#FFD9B0', up: 'M0 3C8 3 11.5 8 11.5 14C11.5 20 8.5 23.5 5 25L10 27L22.5 24', low: 'V33L11.5 36.5L15 50H9.5V61H1.5V51H0', y: [24, 33], face: c => shape('M-11 12C-12 2 -5 1.5 0 1.5C5 1.5 12 2 11 12Q6 7 0 9Q-6 7 -11 12Z', k(c, '#5B4034')) + smile(14) + shape('M-9 27.5L-5 25H5L9 27.5L11 36.5L14.5 49.5H-14.5L-11 36.5Z', k(c, C.blue)) + dot(0, 31, 0.8) + dot(0, 37, 0.8)},
  bear: {name: '곰', c: '#C98F5A', up: 'M0 6Q3 6 5 7C4 0 13 0 13 7C13 9 12 10.5 11.5 11.5C14 18 11 23 7 26L22.5 25', low: 'V35L13 37C15 46 14 50 13 53V61H3V56H0', y: [25, 35], face: c => smile(15) + shape(ellPath(0, 19, 3.4, 2.4), k(c, '#F6DFC0'), 0.4) + dot(0, 18.4, 0.9) + shape(ellPath(0, 42, 8, 10), k(c, '#F6DFC0'))},
  heart: {name: '하트', c: C.pink, up: 'M0 16C3 6 14 4 19 11Q21 15 20 21H22.5', low: 'V33H16C12 42 6 48 0 54', y: [21, 33], face: c => smile(24, 5) + (c ? shape(ellPath(-10, 27, 2.4, 1.6), '#F0564A', 0, 'none') + shape(ellPath(10, 27, 2.4, 1.6), '#F0564A', 0, 'none') : '')},
  snow: {name: '눈사람', c: '#F7FAFD', up: 'M0 2H7V9H10V11.5H8.5C12 16 11 22 8 25L22.5 26', low: 'V33.5L13 34C19 42 15 58 6 61H0', y: [26, 33.5], face: c => shape('M-7 2H7V9H10V11.5H-10V9H-7Z', k(c, '#3A3F47')) + smile(17, 3.4) + shape('M0 18L5 19.5L0 20.5Z', k(c, C.orange), 0.4) + shape('M-8 24.5H8V28.5H5V34H1V28.5H-8Z', k(c, C.red)) + dot(0, 41, 1) + dot(0, 48, 1)},
};
const palFill = (p: Pal) => `${p.up}${p.low}`;
/** 이은 자리(x=22.5)에는 선이 없어야 해요 */
const palCut = (p: Pal) => p.up + p.low.replace(/^V([\d.]+)/, 'M22.5 $1');
const pal = (id: string, c: boolean, lines = true) => { const p = PALS[id], d = palFill(p) + 'Z', half = shape(d, k(c, p.c), 0, 'none'); return half + flip(half) + p.face(c) + (lines ? cut(palCut(p)) + flip(cut(palCut(p))) : stroke(palCut(p), 0.6) + flip(stroke(palCut(p), 0.6))); };
function chain(o: Opts) {
  const list = o.pal === 'mix' ? ['child', 'bear', 'snow'] : [o.pal, o.pal, o.pal];
  return list.map((id, i) => at(5, 6 + i * 78, cut(boxPath(0, 0, PW * 8, PH)) + fold(`M${PW * 2} 0V${PH}M${PW * 4} 0V${PH}M${PW * 6} 0V${PH}`) + at(PW, 0, pal(id, false)) + [3, 5, 7].map((x, j) => label(PW * x, PH / 2 + 2, ['뒤로 접기', '앞으로 접기', '뒤로 접기'][j], 4, {fill: '#A3ABB7', weight: 500})).join(''))).join('') + legend(62, 243, ['cut', 'fold']);
}

/* ───────── 빙글빙글 그림 ───────── */
const SR = 36, SD = SR - 1.3, SH = Math.sqrt(SR * SR - SD * SD);
const town2 = (c: boolean) => shape('M-31 9Q-16 -8 0 4Q16 -11 31 9V16H-31Z', k(c, '#A9D98F')) + shape('M-32 9H32L29 20H-29Z', k(c, '#8B93A0')) + stroke('M-26 14.5H-18M-11 14.5H-3M4 14.5H12M19 14.5H26', 0.7, c ? '#fff' : INK) + shape(ellPath(18, -18, 6), k(c, C.yellow)) + shape('M-24 -14Q-24 -20 -18 -19Q-14 -25 -9 -19Q-3 -19 -4 -14Z', '#fff');
export const SPINS: Record<string, {name: string; a: (c: boolean) => string; b: (c: boolean) => string}> = {
  bird: {name: '새와 새장', a: c => shape('M-14 2C-14 -10 2 -14 9 -6Q14 -8 18 -4L12 -1C12 10 0 14 -8 10L-20 14Z', k(c, C.yellow)) + shape('M-8 2Q0 -4 6 3Q0 9 -8 2Z', k(c, C.orange)) + dot(8, -4, 1.2), b: c => stroke('M-22 20V-4C-22 -28 22 -28 22 -4V20M-13 20V-17.5M-4.5 20V-21.3M4.5 20V-21.3M13 20V-17.5', 0.7) + shape(boxPath(-25, 20, 50, 5), k(c, C.brown)) + stroke(ellPath(0, -25, 3), 0.7)},
  fish: {name: '물고기와 어항', a: c => shape('M-14 2Q-2 -10 10 1L18 -6V11L10 4Q-2 14 -14 2Z', k(c, C.orange)) + dot(-7, 1, 1.2) + stroke('M0 -4Q4 1 0 8', 0.7), b: c => shape('M-14 -22H14C14 -18 28 -8 26 6C25 18 16 24 10 25H-10C-16 24 -25 18 -26 6C-28 -8 -14 -18 -14 -22Z', c ? '#DDF1FA' : '#fff') + stroke('M-24 -6Q-16 -10 -8 -6T8 -6T24 -6', 0.8) + stroke('M-14 22Q-18 14 -14 8Q-11 14 -14 22', 0.8, c ? C.green : INK)},
  car: {name: '자동차와 길', a: c => at(-22, 16, car('modely', 44, {color: c, sw: 0.5})), b: town2},
  flower: {name: '꽃과 화분', a: c => stroke('M0 10V-8', 1.6, c ? C.green : INK) + Array.from({length: 6}, (_, i) => { const p = polar(0, -14, 7, (i * Math.PI) / 3); return shape(ellPath(p[0], p[1], 4.6), k(c, C.pink)); }).join('') + shape(ellPath(0, -14, 4), k(c, C.yellow)) + shape('M0 4Q9 -4 12 0Q9 7 0 7Z', k(c, C.green)), b: c => shape('M-12 11H12L9 27H-9Z', k(c, '#C07F50')) + shape(boxPath(-14, 7, 28, 5), k(c, '#C07F50'))},
  face: {name: '얼굴과 표정', a: c => shape(ellPath(0, 0, 24), k(c, '#FFD9B0')) + shape('M-24 -4C-26 -30 26 -30 24 -4Q12 -14 0 -12Q-12 -14 -24 -4Z', k(c, '#5B4034')), b: c => dot(-9, 0, 2) + dot(9, 0, 2) + stroke('M-10 9Q0 19 10 9', 1.2) + shape(ellPath(-15, 7, 3, 2), k(c, '#FBA9A0'), 0.3) + shape(ellPath(15, 7, 3, 2), k(c, '#FBA9A0'), 0.3)},
  hello: {name: '안녕', a: c => label(-13, 8, '안', 24, {fill: c ? C.red : INK}), b: c => label(13, 8, '녕', 24, {fill: c ? C.blue : INK})},
  blank: {name: '내가 그리기', a: () => '', b: () => ''},
};
const SSETS: Record<string, string[]> = {a: ['bird', 'fish', 'car'], b: ['flower', 'face', 'hello'], blank: ['blank', 'blank', 'blank']};
const spinPair = (id: string) => cut(`M0 ${f(-SH)}A${SR} ${SR} 0 1 0 0 ${f(SH)}M0 ${f(-SH)}A${SR} ${SR} 0 1 1 0 ${f(SH)}`) + fold(`M0 ${f(-SH)}V${f(SH)}`) + at(-SD, 0, SPINS[id].a(false)) + at(SD, 0, SPINS[id].b(false));
const straw = (h: number) => shape(boxPath(-1.8, 0, 3.6, h), '#F6B5C1', 0.6) + stroke(Array.from({length: Math.floor(h / 8)}, (_, i) => `M-1.8 ${i * 8 + 5}L1.8 ${i * 8 + 2}`).join(''), 0.6, C.red);
const disc = (inner: string) => shape(ellPath(0, 0, SR), '#fff', 0.9) + inner;

/* ───────── 작은 책 ───────── */
const BKW = 62.5, BKH = 92;
type Page = (c: boolean) => string;
const lines = (y: number, n: number) => Array.from({length: n}, (_, i) => stroke(`M8 ${y + i * 9}H${BKW - 8}`, 0.35, '#A3ABB7')).join('');
const ask = (t: string, y = 14) => label(BKW / 2, y, t, 5);
const frame = (y: number, h: number) => stroke(boxPath(7, y, BKW - 14, h), 0.4, '#A3ABB7', 'rx="3"');
const cover = (t: string[], pic: string): Page => () => stroke(boxPath(5, 5, BKW - 10, BKH - 10), 0.7) + t.map((x, i) => label(BKW / 2, 20 + i * 9, x, 7)).join('') + pic + label(12, 81, '지은이', 4.2, {anchor: 'start', weight: 500}) + stroke(`M26 82H${BKW - 11}`, 0.4);
const carPage = (id: string, q: string): Page => c => ask(CARS[id].name) + at((BKW - 48) / 2, 52, car(id, Math.min(48, (30 * CARS[id].L) / CARS[id].H), {color: c, sw: 0.45})) + label(BKW / 2, 64, q, 4.2, {weight: 500}) + lines(74, 2);
const petPage = (a: Animal, name: string): Page => c => ask(name) + at(BKW / 2, a === 'rabbit' ? 42 : 36, animal(a, {color: c, body: true, sw: 1.4}), a === 'rabbit' ? 0.31 : 0.38) + label(BKW / 2, 78, '어떤 소리를 낼까요?', 3.8, {weight: 500}) + lines(86, 1);
const drawPage = (q: string): Page => () => ask(q) + frame(20, 46) + lines(75, 2);
const endPage: Page = c => at(BKW / 2, 34, shape(star(11), k(c, C.yellow))) + label(BKW / 2, 60, '끝', 8) + label(BKW / 2, 82, '읽어 줘서 고마워요', 4, {weight: 500});
/** 1쪽이 표지, 8쪽이 뒤표지예요 */
export const BOOKS: Record<string, {name: string; pages: Page[]}> = {
  car: {name: '자동차 책', pages: [cover(['내가 좋아하는', '자동차'], at((BKW - 46) / 2, 66, car('modelx', 46, {color: false, sw: 0.45}))), carPage('modely', '누구와 타고 싶나요?'), carPage('santafe', '무엇을 싣고 갈까요?'), carPage('porter', '무슨 일을 하는 차인가요?'), carPage('bus', '어디로 가는 버스인가요?'), carPage('cyber', '무엇을 닮았나요?'), drawPage('내가 만들 자동차'), endPage]},
  me: {name: '나를 소개하는 책', pages: [cover(['나를', '소개해요'], at(BKW / 2, 56, shape(ellPath(0, 0, 13), '#fff') + smile(-2, 5))), drawPage('내 얼굴'), drawPage('좋아하는 음식'), drawPage('좋아하는 놀이'), drawPage('함께 사는 사람들'), drawPage('내가 잘하는 것'), drawPage('되고 싶은 나'), endPage]},
  animal: {name: '동물 책', pages: [cover(['동물 친구들'], at(BKW / 2, 54, animal('cat', {sw: 1.6}), 0.42)), petPage('rabbit', '토끼'), petPage('bear', '곰'), petPage('fox', '여우'), petPage('panda', '판다'), petPage('pig', '돼지'), drawPage('내가 좋아하는 동물'), endPage]},
  story: {name: '빈 이야기 책', pages: [cover(['', ''], ''), ...['옛날 어느 곳에', '그러던 어느 날', '그런데 갑자기', '어떻게 하지?', '바로 그때', '마침내'].map(drawPage), endPage]},
};
/** 눕힌 종이에서 [열, 줄, 뒤집힘]. 윗줄은 거꾸로 놓여요 */
export const PLACE: Record<number, [number, number, boolean]> = {1: [3, 1, false], 8: [2, 1, false], 7: [1, 1, false], 6: [0, 1, false], 5: [0, 0, true], 4: [1, 0, true], 3: [2, 0, true], 2: [3, 0, true]};
function book(id: string, color = false) {
  let s = '';
  BOOKS[id].pages.forEach((p, i) => { const [c, r, up] = PLACE[i + 1]; s += g(`translate(${f((c + (up ? 1 : 0)) * BKW)} ${f((r + (up ? 1 : 0)) * BKH)})${up ? ' rotate(180)' : ''}`, p(color) + (i && i < 7 ? label(BKW / 2, BKH - 2.2, String(i + 1), 3.4, {fill: GUIDE, weight: 500}) : '')); });
  return s + fold(`M${BKW} 0V${2 * BKH}M${2 * BKW} 0V${2 * BKH}M${3 * BKW} 0V${2 * BKH}M0 ${BKH}H${BKW}M${3 * BKW} ${BKH}H${4 * BKW}`) + cut(boxPath(0, 0, 4 * BKW, 2 * BKH)) + cut(`M${BKW} ${BKH}H${3 * BKW}`, 1.3);
}
export const mini = (d: string, fill = '#fff') => shape(d, fill, 0.7);

const LOOK = {id: 'look', label: '그림', choices: [['color', '색이 있어요'], ['line', '내가 색칠해요']] as [string, string][]};
export const CRAFT: Activity[] = [
  {
    id: 'car3d', name: '입체 종이 자동차', kind: 'make', grades: [3, 5], minutes: 50,
    intro: '옆면 두 장과 긴 띠를 붙여, 책상 위에 세우는 자동차를 만들어요.',
    materials: ['조금 두꺼운 종이에 인쇄한 학습지 2장', '가위', '풀 (딱풀이나 목공풀)', '자', '색연필'], standards: ['4미02-05', '6미02-05'], safety: '접는 선을 그을 때는 칼 대신 다 쓴 볼펜을 써요. 가위는 쓰고 나서 바로 제자리에 둬요.',
    options: [{id: 'car', label: '자동차', choices: CAR_IDS.map(id => [id, fullName(id)] as [string, string])}, LOOK],
    example: o => { const c = CARS[o.car], w = Math.min(82, (62 * c.L) / c.H); return at(50 - w * 0.585, 74, car3d(o.car, w)); },
    sheets: o => [{title: '옆면 두 장', note: '색칠을 먼저 하고, 바퀴까지 한 덩어리로 오려요.', body: carSides(o)}, {title: '앞·지붕·뒤를 잇는 띠와 바닥', note: '회색 풀칠 칸까지 함께 오린 다음, 점선을 모두 접었다 펴요. 번호판에는 내 번호를 써요.', body: carStrips(o)}],
    steps: [
      {text: '색칠을 하고, 옆면은 바퀴까지 한 덩어리로 오려요.', art: o => { const w = Math.min(58, (34 * CARS[o.car].L) / CARS[o.car].H); return at(40 - w / 2, 46, side3d(o.car, w / CARS[o.car].L, true)) + scissors(9, 50, -20, 0.6); }},
      {text: '긴 띠의 점선을 모두 접어요. 풀칠 칸은 안쪽으로 접어요.', art: () => shape('M6 46L18 46L22 38L10 38ZM18 46L24 30L28 22L22 38ZM24 30L42 16L46 8L28 22ZM42 16L62 16L66 8L46 8ZM62 16L74 28L78 20L66 8Z', '#fff', 0.7) + [[18, 46], [24, 30], [42, 16], [62, 16]].map(([x, y]) => dot(x, y, 1.5, C.red)).join('') + arrow(54, 38, 46, 22, 0.3)},
      {text: '띠를 옆면의 둘레에 맞춰, 뒤에서부터 한 칸씩 붙여요.', art: o => { const w = Math.min(50, (28 * CARS[o.car].L) / CARS[o.car].H); return at(8, 46, car3d(o.car, w, {near: false, upto: Math.ceil(profile(o.car).length / 2) - 1})) + arrow(16, 12, 40, 8, 0.2); }},
      {text: '다른 옆면도 같은 자리에 맞춰 붙여요. 한 칸마다 열을 세며 눌러요.', art: o => { const w = Math.min(50, (28 * CARS[o.car].L) / CARS[o.car].H); return at(3, 34, car3d(o.car, w * 0.8, {near: false})) + at(30, 53, side3d(o.car, (w * 0.8) / CARS[o.car].L, true)) + arrow(24, 50, 18, 38, 0.3); }},
      {text: '바닥을 밀어 넣어 붙이면 완성이에요.', art: o => { const w = Math.min(50, (28 * CARS[o.car].L) / CARS[o.car].H); return at(9, 46, car3d(o.car, w)) + arrow(30, 55, 30, 48, 0); }},
    ],
    mine: '‘내가 색칠해요’로 뽑아 구급차, 택시, 경찰차처럼 하는 일이 있는 자동차로 바꿔 보세요.',
    guide: {
      goal: '옆모습의 둘레와 띠의 길이가 같다는 것을 알고, 평평한 종이로 입체를 만들어요.',
      flow: [['5분', '장난감 자동차를 돌려 보며 앞, 옆, 위 모습을 비교해요.'], ['10분', '어떤 일을 하는 차인지 정해 색칠해요.'], ['15분', '오리고 접는 선을 모두 접어요.'], ['15분', '띠를 한 칸씩 맞춰 붙여요.'], ['5분', '완성한 차를 전시하고 이야기해요.']],
      ask: ['띠의 칸은 옆면의 어느 변과 만날까요?', '곡선인 지붕을 왜 여러 번 꺾어 접었을까요?', '이 차가 하는 일을 색으로 어떻게 보여 줄까요?'],
      easier: '칸이 적은 사이버트럭이나 버스부터 만들어요. 접는 선은 어른이 미리 그어 주세요.', harder: '짐칸, 지붕 짐대, 사이렌처럼 더 붙일 것을 직접 그려 만들어요.',
      look: '접는 선을 반듯하게 접는지, 자리를 맞추고 기다리며 붙이는지 살펴봐요.', home: '한 번에 다 하지 않아도 돼요. 첫날은 색칠과 오리기, 다음 날은 붙이기로 나눠요. 그림은 실제 차의 비율을 참고해 직접 그렸고, 자동차 회사에서 만든 자료는 아니에요.',
    },
  },
  {
    id: 'town', name: '종이 마을 만들기', kind: 'make', grades: [1, 3], minutes: 40,
    intro: '집, 빵집, 소방서, 학교를 접어 세우고 우리 마을을 꾸며요.',
    materials: ['조금 두꺼운 종이에 인쇄한 학습지', '색연필', '가위', '풀', '마을을 놓을 큰 종이'], standards: ['4미02-01', '4미02-04'], safety: '가위로 지붕 끝처럼 뾰족한 곳을 자를 때는 종이를 돌려 가며 잘라요.',
    options: [{id: 'set', label: '건물', choices: [['town', '집과 빵집'], ['help', '소방서와 병원'], ['work', '학교와 정비소'], ['blank', '빈 건물 두 채']]}],
    example: o => at(24, 64, house3d(HSETS[o.set][0]), 0.72) + at(61, 94, house3d(HSETS[o.set][1]), 0.7) + at(16, 95, tree(true), 0.62) + at(82, 42, light(true), 0.62),
    sheets: o => [{title: '종이 마을', note: '오리기 전에 벽과 지붕을 색칠해요. 나무와 신호등은 아래 회색 칸을 뒤로 접어 세워요.', body: town(o)}],
    steps: [
      {text: '벽과 지붕을 색칠하고 굵은 선을 따라 오려요.', art: o => at(6, 46, g('scale(.36)', `<g>${walls(HSETS[o.set][0])}</g>`)) + crayon(56, 14, C.red, -30, 0.8)},
      {text: '벽 사이 점선을 접어 네모나게 세우고, 옆 풀칠 칸을 붙여요.', art: () => mini(poly([[20, 18], [44, 26], [44, 50], [20, 42]]), '#FFE9B8') + mini(poly([[44, 26], [62, 18], [62, 42], [44, 50]]), '#F3DCA5') + mini(poly([[20, 18], [44, 26], [32, 10]]), '#FFE9B8') + mini(poly([[62, 18], [66, 14], [66, 36], [62, 42]]), '#E3E6EB') + arrow(74, 40, 66, 28, 0.3)},
      {text: '지붕을 반으로 접고, 벽 위의 풀칠 칸에 붙여요.', art: o => at(34, 54, house3d(HSETS[o.set][0]), 0.62) + arrow(12, 8, 22, 18, 0.2)},
      {text: '큰 종이에 길을 그리고 건물과 나무를 놓아요.', art: o => mini('M4 52L18 26H74L78 52Z', '#CFE8BF') + mini('M30 52L36 26H44L46 52Z', '#8B93A0') + at(20, 42, house3d(HSETS[o.set][0]), 0.32) + at(58, 42, house3d(HSETS[o.set][1]), 0.32) + at(50, 50, tree(true), 0.28)},
    ],
    mine: '우리 마을에 꼭 있었으면 하는 곳을 빈 건물에 그려 넣어 보세요.',
    guide: {
      goal: '마을에 있는 곳의 모습과 하는 일을 떠올리고, 상자 모양 건물로 나타내요.',
      flow: [['5분', '우리 동네에서 자주 가는 곳을 이야기해요.'], ['12분', '건물의 특징을 살려 색칠해요.'], ['13분', '오리고 접어 붙여요.'], ['10분', '모둠끼리 건물을 모아 마을을 만들어요.']],
      ask: ['이곳에서는 누가 어떤 일을 하나요?', '간판이 없어도 무엇을 하는 곳인지 알 수 있을까요?', '학교 옆에는 무엇이 있으면 좋을까요?'],
      easier: '한 사람이 한 채만 만들어요. 지붕은 두 사람이 함께 붙이면 쉬워요.', harder: '빈 건물로 도서관, 시장, 기차역을 만들고 길 안내 지도를 그려요.',
      look: '건물의 특징을 색과 그림으로 나타냈는지, 친구 건물과 어울리게 놓았는지 살펴봐요.', home: '일주일에 한 채씩 만들어 상자 뚜껑 위에 모으면 마을이 돼요. 자동차 가위질에서 오린 차를 함께 놓아 보세요.',
    },
  },
  {
    id: 'zoo', name: '서 있는 동물 친구', kind: 'make', grades: [0, 1], minutes: 25,
    intro: '종이를 반으로 접어 네 발로 서는 동물을 만들어요.',
    materials: ['학습지 1장', '색연필', '안전 가위', '풀'], standards: ['4미02-02', '4미02-04'], safety: '가위는 어른과 함께, 앉아서 써요.',
    options: [{id: 'set', label: '동물', choices: [['forest', '토끼·곰·여우·호랑이'], ['friend', '고양이·토끼·판다·돼지']]}],
    example: o => at(14, 58, pet(ZOO[o.set][0]), 0.72) + at(36, 94, pet(ZOO[o.set][3]), 0.78),
    sheets: o => [{title: '서 있는 동물 친구', note: '몸통, 얼굴, 꼬리를 오려요. 몸통은 가운데 점선을 접으면 네 발로 서요.', body: zoo(o), nameOnly: true}],
    steps: [
      {text: '동물을 색칠하고, 몸통과 얼굴과 꼬리를 오려요.', art: o => { const a = ZOO[o.set][0]; return at(4, 28, g('scale(.6)', cut(halfBody()) + g('scale(1 -1)', cut(halfBody())) + fold(`M0 0H${BW}`))) + at(62, 32, animal(a, {color: true, sw: 1.8}), 0.3) + crayon(48, 52, C.orange, -25, 0.6); }},
      {text: '몸통을 가운데 점선에서 반으로 접어 세워요.', art: () => mini('M14 20L58 20L64 48H54L52 38H24L22 48H8Z', '#F6DFC0') + mini('M14 20L58 20L66 10H24Z', '#FFF1DC') + arrow(72, 14, 70, 40, 0.3)},
      {text: '얼굴 뒤에 풀을 발라 몸 앞쪽에 붙여요.', art: o => at(24, 52, g(`translate(0 -${BH})`, shape(halfBody() + 'Z', COAT[ZOO[o.set][0]][0], 0.8)), 0.8) + at(12, 24, animal(ZOO[o.set][0], {color: true, sw: 1.8}), 0.3) + arrow(20, 8, 32, 14, 0.2)},
      {text: '꼬리를 뒤쪽에 붙이고, 발을 살짝 벌려 세워요.', art: o => at(12, 52, pet(ZOO[o.set][0]), 0.72)},
    ],
    mine: '얼굴만 바꿔 세상에 없는 동물을 만들고 이름을 지어 주세요.',
    guide: {
      goal: '반으로 접으면 종이가 스스로 선다는 것을 알고, 동물의 특징을 살려 꾸며요.',
      flow: [['3분', '종이를 그냥 세울 때와 접어 세울 때를 비교해요.'], ['8분', '동물을 색칠해요.'], ['9분', '오리고 접어 붙여요.'], ['5분', '동물 소리를 내며 역할 놀이를 해요.']],
      ask: ['종이가 어떻게 하면 혼자 설까요?', '이 동물은 어떻게 걸을까요?', '어떤 동물이 가장 빠를까요?'],
      easier: '얼굴은 바깥쪽 굵은 선만 따라 넉넉하게 오려요. 다리 사이는 어른이 잘라 줘도 좋아요.', harder: '몸통에 무늬나 날개를 더하고, 마을 만들기의 건물과 함께 동물원을 꾸며요.',
      look: '접는 선을 맞춰 접는지, 동물마다 다른 점을 찾는지 살펴봐요.', home: '한 번에 한 마리씩만 만들어도 충분해요. 조금 두꺼운 종이에 인쇄하면 더 잘 서요.',
    },
  },
  {
    id: 'chain', name: '손잡은 종이 친구들', kind: 'cut', grades: [1, 3], minutes: 30,
    intro: '종이 띠를 접어 한 번만 오리면 손잡은 친구 넷이 나와요.',
    materials: ['학습지 1장 (얇은 종이)', '가위', '색연필', '풀이나 테이프'], standards: ['4미02-02', '4미02-03'], safety: '네 겹은 조금 두꺼워요. 가위 안쪽 깊은 곳으로 천천히 잘라요.',
    options: [{id: 'pal', label: '모양', choices: [['mix', '섞어서'], ...Object.entries(PALS).map(([id, p]) => [id, p.name] as [string, string])]}],
    example: o => (o.pal === 'mix' ? ['child', 'bear', 'snow'] : [o.pal, o.pal, o.pal]).map((id, i) => at(5, 3 + i * 32, g('scale(.5)', [0, 1, 2, 3].map(x => at(PW * (2 * x + 1), 0, pal(id, true, false))).join('')))).join(''),
    sheets: o => [{title: '손잡은 종이 친구들', note: '띠 세 개를 먼저 오려요. 그림이 맨 위에 오게 앞뒤로 번갈아 접은 다음, 네 겹을 한꺼번에 오려요.', body: chain(o)}],
    steps: [
      {text: '띠를 오리고, 점선을 따라 앞뒤로 번갈아 접어요.', art: () => mini(poly([[8, 14], [24, 20], [24, 48], [8, 42]])) + mini(poly([[24, 20], [40, 14], [40, 42], [24, 48]]), '#EEF1F5') + mini(poly([[40, 14], [56, 20], [56, 48], [40, 42]])) + mini(poly([[56, 20], [72, 14], [72, 42], [56, 48]]), '#EEF1F5')},
      {text: '그림이 맨 위에 오게 꼭 누르고, 굵은 선을 따라 오려요.', art: o => at(40, 2, mini(boxPath(-17 + 2, 1, 36, 50), '#EEF1F5') + mini(boxPath(-18, 0, 36, 51)) + g('scale(.8)', pal(o.pal === 'mix' ? 'child' : o.pal, false))) + scissors(12, 40, -20, 0.8)},
      {text: '손이 이어진 접힌 곳은 자르지 않아요.', art: o => at(40, 2, mini(boxPath(-18, 0, 36, 51)) + g('scale(.8)', pal(o.pal === 'mix' ? 'child' : o.pal, false)) + [-18, 18].map(x => stroke(ellPath(x, 23, 5), 1.2, C.red)).join(''))},
      {text: '살살 펼친 다음, 친구마다 다르게 꾸며요.', art: o => at(4, 14, g('scale(.4)', [0, 1, 2, 3].map(x => at(PW * (2 * x + 1), 0, pal(o.pal === 'mix' ? 'child' : o.pal, true, false))).join('')))},
    ],
    mine: '띠의 빈 뒷면에 내가 만든 반쪽 모양을 그려 새로운 친구들을 만들어 보세요.',
    guide: {
      goal: '접어서 오리면 같은 모양이 이어진다는 것을 알고, 이어진 모양을 꾸며요.',
      flow: [['5분', '띠를 앞뒤로 번갈아 접어요.'], ['10분', '접힌 곳을 남기고 오려요.'], ['10분', '펼쳐서 친구마다 표정과 옷을 꾸며요.'], ['5분', '이어 붙여 교실 창문이나 게시판을 꾸며요.']],
      ask: ['몇 명이 나올까요? 펼치기 전에 맞혀 보세요.', '접힌 곳까지 다 자르면 어떻게 될까요?', '네 친구는 무엇을 하러 가는 길일까요?'],
      easier: '하트부터 해요. 두 번만 접어 두 겹으로 오리면 더 쉬워요.', harder: '종이를 더 길게 이어 붙여 여덟 명을 만들거나, 안쪽에 작은 무늬를 오려요.',
      look: '번갈아 접는 순서를 아는지, 접힌 곳을 남겨 두고 오리는지 살펴봐요.', home: '생일이나 명절에 식구 수만큼 이어 붙여 벽에 걸면 멋진 장식이 돼요.',
    },
  },
  {
    id: 'spin', name: '빙글빙글 요술 그림', kind: 'make', grades: [1, 3, 5], minutes: 30,
    intro: '앞뒤 그림을 빨대로 돌리면 두 그림이 하나로 보여요.',
    materials: ['학습지 1장', '색연필', '가위', '풀', '빨대나 나무젓가락', '테이프'], standards: ['4미01-03', '6미02-05'], safety: '나무젓가락을 쓸 때는 끝이 뾰족하지 않은 것을 골라요.',
    options: [{id: 'set', label: '그림', choices: [['a', '새장·어항·자동차'], ['b', '꽃·얼굴·안녕'], ['blank', '내가 그리기']]}],
    example: o => { const s = SPINS[SSETS[o.set][0]]; return at(50, 38, straw(58) + disc(s.b(true) + s.a(true)) + (o.set === 'blank' ? label(0, 8, '?', 24, {fill: GUIDE}) : '')) + arrow(26, 88, 74, 88, 0.16) + stroke('M10 26Q4 38 10 50M90 26Q96 38 90 50', 1, GUIDE); },
    sheets: o => [{title: '빙글빙글 요술 그림', note: '동그라미 두 개를 떼지 말고 한 덩어리로 오려요. 가운데 점선을 접으면 앞뒤 그림이 돼요.', body: SSETS[o.set].map((id, i) => at(95, 39 + i * 79, spinPair(id))).join('') + legend(62, 246, ['cut', 'fold'])}],
    steps: [
      {text: '두 그림을 색칠하고, 이어진 채로 오려요.', art: o => at(40, 28, g('scale(.5)', spinPair(SSETS[o.set][0]))) + scissors(8, 46, -30, 0.6)},
      {text: '점선을 접어 앞뒤로 겹쳐 봐요.', art: o => at(28, 28, disc(SPINS[SSETS[o.set][0]].a(true)), 0.5) + g('translate(56 28) scale(.22 .5)', disc(SPINS[SSETS[o.set][0]].b(true))) + arrow(66, 12, 50, 8, 0.2)},
      {text: '사이에 빨대를 넣고 풀과 테이프로 단단히 붙여요.', art: () => at(40, 22, straw(34) + g('scale(.5)', shape(ellPath(0, 0, SR), '#fff', 1.2)) + g('scale(.5)', straw(30))) + arrow(62, 44, 48, 36, 0.2)},
      {text: '빨대를 두 손바닥 사이에 끼우고 빠르게 비벼요.', art: o => { const s = SPINS[SSETS[o.set][0]]; return at(40, 22, straw(34) + g('scale(.5)', disc(s.b(true) + s.a(true)))) + arrow(18, 48, 34, 52, 0.2) + arrow(62, 50, 46, 46, 0.2); }},
    ],
    mine: '‘내가 그리기’에 나눠서 그리면 재미있는 짝을 생각해 보세요. 예를 들면 유령과 집, 공과 골대예요.',
    guide: {
      goal: '빠르게 바뀌는 두 그림이 하나로 보이는 것을 관찰하고, 어울리는 짝을 그려요.',
      flow: [['5분', '한 장만 돌려 보며 무엇이 보일지 예상해요.'], ['10분', '두 그림을 색칠하고 오려요.'], ['5분', '빨대를 넣어 붙여요.'], ['10분', '돌려 보고, 나만의 짝 그림을 만들어요.']],
      ask: ['천천히 돌릴 때와 빠르게 돌릴 때 무엇이 다른가요?', '두 그림은 어느 자리에 그려야 잘 겹칠까요?', '움직이는 만화는 어떻게 만들까요?'],
      easier: '선이 굵고 단순한 어항이나 얼굴부터 만들어요.', harder: '앞뒤 그림을 조금씩 다르게 그려 움직이는 것처럼 보이게 해요.',
      look: '돌리면서 달라지는 모습을 말로 설명하는지, 두 그림의 자리를 맞추는지 살펴봐요.', home: '두꺼운 종이를 사이에 넣으면 더 힘 있게 돌아요. 눈이 피로하면 잠깐 쉬었다 해요.',
    },
  },
  {
    id: 'book', name: '한 장으로 만드는 작은 책', kind: 'make', grades: [1, 3, 5], minutes: 40,
    intro: '종이 한 장을 접고 한 줄만 자르면 여덟 쪽 책이 돼요.',
    materials: ['학습지 1장 (얇은 종이)', '가위', '색연필', '연필'], standards: ['4미02-05', '6미02-01'],
    options: [{id: 'book', label: '책', choices: Object.entries(BOOKS).map(([id, b]) => [id, b.name] as [string, string])}],
    example: o => shape('M20 16L50 24V92L20 82Z', '#E9EDF2') + shape('M50 24L56 20V88L50 92Z', '#fff') + g('translate(24 10)', shape(boxPath(0, 0, 54, 80), '#fff', 0.8) + g(`scale(${54 / BKW} ${80 / BKH})`, BOOKS[o.book].pages[0](true))) + stroke('M80 13L84 10V86L78 90M82 11.5L86 8.5V84L84 86', 0.6),
    sheets: o => [{title: '한 장으로 만드는 작은 책', note: '테두리를 오리고 그림과 글을 채워요. 가운데 굵은 선은 접은 다음에 잘라요. 윗줄은 거꾸로 있는 것이 맞아요.', body: g(`translate(${95 + BKH} 0) rotate(90)`, book(o.book))}],
    steps: [
      {text: '테두리를 오리고, 점선을 모두 접었다 펴요.', art: () => mini(boxPath(10, 8, 60, 40)) + fold('M25 8V48M40 8V48M55 8V48M10 28H70')},
      {text: '반으로 접고, 접힌 쪽에서 가운데 굵은 선을 한 칸만 잘라요.', art: () => mini(boxPath(20, 10, 30, 40), '#EEF1F5') + mini(boxPath(18, 12, 30, 40)) + fold('M33 12V52M18 32H48') + cut('M18 32H33', 1.6) + scissors(12, 32, 0, 0.7)},
      {text: '펼쳐서 길게 반으로 접으면 가운데가 벌어져요.', art: () => mini(poly([[4, 24], [24, 24], [40, 12], [56, 24], [76, 24], [76, 44], [56, 44], [40, 34], [24, 44], [4, 44]])) + mini(poly([[24, 24], [40, 34], [56, 24], [56, 44], [40, 54], [24, 44]]), '#EEF1F5') + fold('M24 24V44M56 24V44')},
      {text: '양쪽 끝을 가운데로 밀어 더하기 모양을 만들어요.', art: () => [[9, -11], [-26, 0], [26, 0], [-9, 11]].map(([x, y]) => mini(poly([[40, 20], [40 + x, 20 + y], [40 + x, 40 + y], [40, 40]]), y > 0 ? '#EEF1F5' : '#fff')).join('') + arrow(4, 12, 14, 18, 0) + arrow(76, 12, 66, 18, 0)},
      {text: '표지가 앞에 오게 한쪽으로 모아 접고 꾹 눌러요.', art: o => g('translate(26 6)', mini('M2 2L32 -2V42L2 46Z', '#EEF1F5') + shape(boxPath(0, 2, 30, 44), '#fff', 0.8) + g(`translate(0 2) scale(${30 / BKW} ${44 / BKH})`, BOOKS[o.book].pages[0](true)))},
    ],
    mine: '‘빈 이야기 책’의 첫 문장을 이어 나만의 이야기를 써 보세요. 끝을 두 가지로 만들어도 좋아요.',
    guide: {
      goal: '한 장의 종이가 책이 되는 접기를 익히고, 쪽마다 이어지는 이야기를 꾸며요.',
      flow: [['5분', '어떤 책을 만들지 이야기해요.'], ['20분', '쪽 순서를 확인하며 그림과 글을 채워요.'], ['10분', '접고 한 줄을 잘라 책으로 만들어요.'], ['5분', '친구와 바꿔 읽어요.']],
      ask: ['왜 윗줄의 그림은 거꾸로 있을까요?', '다음 쪽을 넘기고 싶게 하려면 어떻게 할까요?', '이 책을 누구에게 읽어 주고 싶나요?'],
      easier: '먼저 접어 책으로 만든 다음 그림과 글을 채우면 쪽 순서가 헷갈리지 않아요.', harder: '접은 책을 다시 펼치면 뒷면이 비어 있어요. 뒷면에 지도나 포스터를 그려요.',
      look: '쪽마다 이야기가 이어지는지, 접는 순서를 스스로 떠올리는지 살펴봐요.', home: '여행이나 나들이를 다녀온 날 한 권씩 만들면 아이의 기록이 돼요.',
    },
  },
];
