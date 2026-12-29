// 움직이고, 오르고, 말고, 섞고, 찍는 미술 여섯 가지: 줄무늬 마술 그림, 줄 타는 친구, 종이 띠 놀이공원, 종이 말이, 세 색 점 그림, 이름 도장
import {k, line, range, small} from './move.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, esc, f, fold, g, glue, label, legend, newId, polar, poly, scissors, shape, stroke, type Activity, type Pt} from './lib.ts';

const pair = (fn: (s: 1 | -1) => string) => fn(-1) + fn(1);

/* ───────── 줄무늬 마술 그림 ───────── */
/** 그림 네 장을 가는 줄로 잘라 한 장에 섞어요. 틈은 SLIT, 되풀이는 SLIT × 4예요 */
export const SLIT = 1.25, SHOTS = 4, PITCH = SLIT * SHOTS, MW = 160, MH = 100;
const rad = Math.PI / 180;
const limb = (x: number, y: number, a: number, b: number, l1: number, l2: number, w: number) => { const kx = x + l1 * Math.sin(a * rad), ky = y + l1 * Math.cos(a * rad); return stroke(poly([[x, y], [kx, ky], [kx + l2 * Math.sin(b * rad), ky + l2 * Math.cos(b * rad)]], false), w); };
/** 반 걸음을 넷으로 나눴어요. 까만 그림이라 왼발과 오른발이 바뀌어도 똑같이 이어져요 */
const walker = (t: number) => { const s = 27 - 54 * t, w = -27 + 54 * t + 14 * Math.sin(Math.PI * t), bend = 52 * Math.sin(Math.PI * t), y = 1.6 * Math.cos(Math.PI * 2 * t);
  return at(0, y, dot(2, -44, 10.5) + stroke('M0 -26L0 0', 13) + limb(0, 0, s, s, 19, 19, 8.5) + limb(0, 0, w, w - bend, 19, 19, 8.5) + limb(0, -26, -s, -s + 22, 14, 13, 6) + limb(0, -26, s, s + 22, 14, 13, 6)); };
export const gear = (n: number, r: number, turn: number): Pt[] => range(n).flatMap(i => { const a = turn + (i * 2 * Math.PI) / n, h = Math.PI / n; return [[-0.62, -4], [-0.3, 4], [0.3, 4], [0.62, -4]].map(([u, d]) => polar(0, 0, r + d, a + u * h)); });
const wheel = (n: number, r: number, turn: number) => shape(poly(gear(n, r, turn)) + ellPath(0, 0, r * 0.2) + range(4).map(i => { const p = polar(0, 0, r * 0.56, turn + (i * Math.PI) / 2 + Math.PI / 4); return ellPath(p[0], p[1], r * 0.18); }).join(''), INK, 0, 'none', 'fill-rule="evenodd"');
const flutter = (t: number, s: number) => { const w = [1, 0.7, 0.32, 0.7][Math.round(t * 4) % 4]; return g(`scale(${s})`, pair(q => g(`scale(${f(q * w)} 1)`, shape('M2 -4C10 -34 44 -40 46 -20C47 -6 22 2 2 2ZM2 2C20 2 36 10 32 24C28 38 8 30 2 8Z' + ellPath(30, -20, 6) + ellPath(20, 16, 4.5), INK, 0, 'none', 'fill-rule="evenodd"'))) + shape(ellPath(0, 2, 3.4, 19), INK, 0) + stroke('M-1 -16Q-4 -28 -10 -30M1 -16Q4 -28 10 -30', 2)); };
const swell = (y: number, a: number, t: number) => stroke('M' + range(43).map(i => `${i * 4 - 4} ${f(y + a * Math.sin(2 * Math.PI * ((i * 4) / 40 - t)))}`).join('L'), 5);
export const MOVES: Record<string, {name: string; tell: string; draw: (t: number) => string}> = {
  walk: {name: '씩씩하게 걷기', tell: '두 친구가 걸어가요.', draw: t => at(54, 58, walker(t)) + at(114, 68, walker((t + 0.5) % 1), 0.74) + stroke('M0 98H160', 2) + range(8).map(i => shape(boxPath(((i * 20 - t * 20 + 160) % 160) * 0.95, 97, 8, 3), INK, 0)).join('')},
  gear: {name: '맞물린 톱니바퀴', tell: '톱니바퀴 두 개가 맞물려 돌아요.', draw: t => at(52, 50, wheel(12, 39, Math.PI / 2 + (t * Math.PI) / 6)) + at(117, 50, wheel(8, 26, -Math.PI / 2 + Math.PI / 8 - (t * Math.PI) / 4))},
  fly: {name: '나비의 날갯짓', tell: '나비 세 마리가 날개를 접었다 펴요.', draw: t => at(58, 54, flutter(t, 1.05)) + at(130, 30, flutter((t + 0.5) % 1, 0.55)) + at(126, 78, flutter((t + 0.25) % 1, 0.46))},
  sea: {name: '물결 위의 배', tell: '물결이 흐르고 배가 흔들려요.', draw: t => at(80, 56 + 2.5 * Math.cos(2 * Math.PI * t), shape('M-38 0H38Q32 18 18 18H-20Q-32 16 -38 0ZM-3 -4V-50H1V-4ZM5 -46Q32 -24 30 -6H5ZM-7 -40Q-26 -22 -26 -6H-7Z', INK, 0), 1, 7 * Math.sin(2 * Math.PI * t)) + swell(78, 3.5, t) + swell(90, 3.5, t + 0.5)},
};
/** 섞은 그림: k번째 장은 x가 k칸째인 줄에서만 보여요 */
export const mixed = (id: string) => range(SHOTS).map(i => { const c = newId('ml'), n = MW / PITCH; return `<clipPath id="${c}"><path d="${range(n).map(j => boxPath(j * PITCH + i * SLIT, 0, SLIT, MH)).join('')}"/></clipPath><g clip-path="url(#${c})">${MOVES[id].draw(i / SHOTS)}</g>`; }).join('');
/** 줄무늬 창: 되풀이마다 앞의 한 칸만 비어 있어요 */
export const bars = (w: number, h: number) => `<path d="${range(Math.floor(w / PITCH)).map(j => boxPath(j * PITCH + SLIT, 0, PITCH - SLIT, h)).join('')}" fill="${INK}"/>`;
const film = (w: number, h: number) => shape(boxPath(0, 0, w, h), '#EAF4FB', 0.8, INK, 'fill-opacity=".45"') + bars(w, h);
const magic = (id: string, x: number, w = 90) => shape(boxPath(-5, -5, 170, 110), '#fff', 1) + mixed(id) + at(x, -10, film(w, 120));

/* ───────── 줄 타고 올라가는 친구 ───────── */
type Face = (c: boolean) => string;
/** 빨대 자리(뒤에서 본 그림). 위는 좁고 아래는 넓어요 */
export const STRAW: [Pt, Pt] = [[8, -8], [19, 26]];
const arms = (c: boolean, col: string, hand: string) => pair(s => shape(s < 0 ? 'M-22 2L-40 -44A6.5 6.5 0 0 1 -27 -49L-10 -10Z' : 'M22 2L40 -44A6.5 6.5 0 0 0 27 -49L10 -10Z', k(c, col), 0.9) + shape(ellPath(s * 34, -50, 8), k(c, hand), 0.9));
const legs = (c: boolean, col: string, hand: string) => pair(s => shape(ellPath(s * 17, 52, 9, 12, s * -14), k(c, col), 0.9) + shape(ellPath(s * 20, 60, 10, 6.5), k(c, hand), 0.9));
const look = (y: number, r = 3) => pair(s => dot(s * 8.5, y, r) + dot(s * 8.5 - 1, y - 1, r * 0.32, '#fff'));
export const CLIMB: Record<string, {name: string; draw: Face}> = {
  monkey: {name: '원숭이', draw: c => arms(c, '#B5763E', '#F3CFA0') + legs(c, '#B5763E', '#F3CFA0') + shape(ellPath(0, 24, 25, 30), k(c, '#B5763E'), 0.9) + shape(ellPath(0, 28, 15, 20), k(c, '#F3CFA0'), 0.7) + pair(s => shape(ellPath(s * 25, -26, 8.5), k(c, '#B5763E'), 0.9) + shape(ellPath(s * 25, -26, 4.6), k(c, '#F3CFA0'), 0.6)) + shape(ellPath(0, -26, 25, 23), k(c, '#B5763E'), 0.9) + shape('M0 -38C8 -46 20 -40 18 -28C24 -14 12 -7 0 -7S-24 -14 -18 -28C-20 -40 -8 -46 0 -38Z', k(c, '#F3CFA0'), 0.7) + look(-28) + stroke('M-2 -20h.4M2 -20h-.4', 1.2) + stroke('M-9 -16Q0 -7 9 -16', 1)},
  cat: {name: '고양이 소방관', draw: c => arms(c, C.red, '#F9C27A') + legs(c, C.red, INK) + shape(ellPath(0, 24, 25, 30), k(c, C.red), 0.9) + stroke('M0 -2V54', 0.9) + shape(boxPath(-24.4, 24, 48.8, 6), k(c, C.yellow), 0.7) + pair(s => shape(`M${s * 22} -34L${s * 25} -56L${s * 8} -46Z`, k(c, '#F9C27A'), 0.9)) + shape(ellPath(0, -26, 25, 22), k(c, '#F9C27A'), 0.9) + shape('M-26 -34Q-20 -58 0 -58T26 -34Q0 -41 -26 -34Z', k(c, C.red), 0.9) + shape(ellPath(0, -47, 5), k(c, C.yellow), 0.7) + look(-26) + shape('M-3 -20H3L0 -16.5Z', k(c, C.pink), 0.6) + stroke('M0 -16.5Q-3 -11 -7 -14M0 -16.5Q3 -11 7 -14M-14 -19L-24 -21M-14 -16L-24 -15M14 -19L24 -21M14 -16L24 -15', 0.8)},
  astro: {name: '우주인', draw: c => arms(c, '#E6EAF0', C.orange) + legs(c, '#E6EAF0', C.orange) + shape(ellPath(0, 24, 25, 30), k(c, '#E6EAF0'), 0.9) + shape(boxPath(-13, 14, 26, 17), k(c, C.sky), 0.7) + [C.red, C.yellow, C.green].map((v, i) => shape(ellPath(-7 + i * 7, 20, 2.3), k(c, v), 0.5)).join('') + stroke('M-9 26H9', 0.9) + shape(ellPath(0, -28, 27, 25), k(c, '#E6EAF0'), 0.9) + shape(ellPath(0, -27, 20, 17), k(c, '#FBD9B5'), 0.9) + look(-28) + stroke('M-6 -19Q0 -14 6 -19', 1) + shape(ellPath(20, -50, 3.4), k(c, C.red), 0.6)},
  blank: {name: '내가 그리기', draw: () => arms(false, '', '') + legs(false, '', '') + shape(ellPath(0, 24, 25, 30), '#fff', 0.9) + shape(ellPath(0, -27, 26, 24), '#fff', 0.9)},
};
const someone = (o: string) => CLIMB[o === 'blank' ? 'monkey' : o].draw(true);
const straws = (c = C.blue) => pair(s => stroke(`M${s * STRAW[0][0]} ${STRAW[0][1]}L${s * STRAW[1][0]} ${STRAW[1][1]}`, 5.4, INK) + stroke(`M${s * STRAW[0][0]} ${STRAW[0][1]}L${s * STRAW[1][0]} ${STRAW[1][1]}`, 4, c));
/** 뒷모습: 빨대가 보여요 */
const back = () => `<g>${CLIMB.blank.draw(false)}</g>` + straws();
const ropes = (up: number, down: number, spread = 30) => pair(s => stroke(`M${s * 30} ${up}L${s * STRAW[0][0]} ${STRAW[0][1]}M${s * STRAW[1][0]} ${STRAW[1][1]}L${s * spread} ${down}`, 1, C.navy));
const bar = (y: number, w = 40) => shape(boxPath(-w, y - 2.5, 2 * w, 5), C.brown, 0.8) + stroke(`M0 ${y - 2.5}v-9`, 1);
const climb = (id: string, tilt = 0) => bar(-86) + ropes(-84, 92) + g(`rotate(${tilt})`, someone(id)) + pair(s => shape(ellPath(s * 30, 93, 3.4), C.yellow, 0.7));

/* ───────── 종이 띠 놀이공원 ───────── */
/** 띠 폭 14mm. n: 이름, l: 길이, tabs: 풀칠하는 칸의 왼쪽(각 10mm), folds: 접는 자리, at: 바닥에 붙이는 칸의 가운데 */
interface Strip { n: string; l: number; tabs: number[]; folds: number[]; col: string; at: Pt[] }
export const BAND = 14;
export const STRIPS: Strip[] = [
  {n: '큰 다리', l: 190, tabs: [0, 180], folds: [10, 180], col: C.red, at: [[24, 36], [134, 36]]},
  {n: '큰 다리', l: 190, tabs: [0, 180], folds: [10, 180], col: C.orange, at: [[52, 212], [162, 212]]},
  {n: '뾰족 산', l: 180, tabs: [0, 170], folds: [10, 90, 170], col: C.green, at: [[18, 80], [98, 80]]},
  {n: '계단', l: 170, tabs: [0, 160], folds: [10, ...range(10).map(i => 20 + i * 10), 160], col: C.purple, at: [[120, 80], [176, 80]]},
  {n: '동그란 굴', l: 130, tabs: [120], folds: [], col: C.blue, at: [[34, 126]]},
  {n: '동그란 굴', l: 130, tabs: [120], folds: [], col: C.teal, at: [[80, 126]]},
  {n: '물결 길', l: 190, tabs: [0, 60, 120, 180], folds: [10, 60, 70, 120, 130, 180], col: C.yellow, at: [[34, 168], [70, 168], [106, 168], [142, 168]]},
  {n: '용수철 ①', l: 190, tabs: [180], folds: [], col: C.pink, at: [[146, 126]]},
  {n: '용수철 ②', l: 190, tabs: [180], folds: [], col: '#FFE08A', at: []},
];
const bandArt = (s: Strip, c: boolean) => shape(boxPath(0, 0, s.l, BAND), k(c, s.col), 0) + s.tabs.map(x => glue(boxPath(x, 0, 10, BAND))).join('') + s.folds.map(x => fold(`M${x} 0V${BAND}`)).join('') + cut(boxPath(0, 0, s.l, BAND)) + (c ? '' : small(s.n === '계단' ? 128 : s.tabs[0] ? 5 : 15, 8.6, s.n, 4));
/** 띠를 비스듬히 내려다본 모습. p는 옆에서 본 길 */
const ribbon = (p: Pt[], y: number, col: string) => { const q = ([x, z]: Pt, d: number): Pt => [x + (y + d) * 0.42, -z + (y + d) * 0.5]; return p.slice(1).map((b, i) => { const a = p[i], up = Math.abs(b[0] - a[0]) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1); return shape(poly([q(a, 0), q(b, 0), q(b, BAND), q(a, BAND)]), col, 0.5) + `<path d="${poly([q(a, 0), q(b, 0), q(b, BAND), q(a, BAND)])}" fill="#000" fill-opacity="${f(0.2 * (1 - up))}"/>`; }).join(''); };
const arch = (x: number, w: number, h: number, n = 14): Pt[] => range(n + 1).map(i => { const a = Math.PI * (1 - i / n); return [x + w / 2 + (w / 2) * Math.cos(a), h * Math.sin(a)]; });
export const stairs = (x: number): Pt[] => { const p: Pt[] = [[x, 0]]; for (let i = 0; i < 5; i++) p.push([x + i * 10, i * 10 + 10], [x + i * 10 + 10, i * 10 + 10]); return [...p, [x + 50, 0]]; };
const ring = (x: number, r: number): Pt[] => range(19).map(i => { const a = -Math.PI / 2 + (i * Math.PI) / 9; return [x + r * Math.cos(a), r + r * Math.sin(a)]; });
const waves = (x: number): Pt[] => range(3).flatMap(i => arch(x + i * 32, 32, 19, 8));
const doll = (c: boolean, i: number) => shape('M0 34V20Q0 13 8 13T16 20V34Z', k(c, [C.red, C.blue, C.green, C.orange][i]), 0.8) + shape(ellPath(8, 7.5, 6), k(c, '#FBD9B5'), 0.8) + dot(6, 7, 0.7) + dot(10, 7, 0.7) + stroke('M6 9.6Q8 11.2 10 9.6', 0.5);
const park = () => shape('M0 -4H190L256 76H66Z', '#E8F3DA', 1) + ribbon(arch(20, 112, 62), 8, C.red) + ribbon([[8, 0], [48, 60], [88, 0]], 52, C.green) + ribbon(stairs(118), 52, C.purple) + ribbon(ring(24, 19), 88, C.blue) + ribbon(ring(74, 19), 88, C.teal) + ribbon(waves(74), 118, C.yellow) + [[150, 40, 0], [30, 124, 1], [190, 116, 3]].map(([x, y, i]) => at(x + y * 0.42, y * 0.5 - 26, doll(true, i), 0.9)).join('');
const coilCut = (r: number) => 'M' + range(76).map(i => polar(0, 0, r - (i * (r - 7)) / 75, (i * 2 * Math.PI) / 25)).map(([x, y]) => `${f(x)} ${f(y)}`).join('L');
const LANDS: Record<string, {name: string; art: string}> = {
  park: {name: '놀이공원', art: stroke('M0 56Q50 48 96 58T190 54M0 104Q60 96 110 106T190 100M0 148Q70 142 120 150T190 144M0 190Q60 184 110 192T190 186', 0.5, '#AEB6C2') + [[160, 22], [12, 146], [174, 150], [108, 112], [16, 236]].map(([x, y]) => stroke(`M${x} ${y}v7`, 1, '#8B93A0') + shape(ellPath(x, y - 5, 7, 8), '#fff', 0.6, '#8B93A0')).join('')},
  sea: {name: '바닷속', art: [[160, 24], [12, 148], [172, 150], [110, 112], [16, 238]].map(([x, y]) => stroke(`M${x - 4} ${y + 6}q-4 -6 0 -11t0 -9M${x} ${y + 6}q4 -7 0 -12t1 -8M${x + 5} ${y + 6}q3 -5 0 -9`, 0.7, '#8B93A0')).join('') + [[80, 18], [60, 100], [150, 104], [100, 148], [20, 190], [120, 236]].map(([x, y]) => stroke(ellPath(x, y, 2.4) + ellPath(x + 6, y - 5, 1.6), 0.5, '#AEB6C2')).join('')},
  blank: {name: '빈 땅', art: ''},
};

/* ───────── 종이 말이 그림 ───────── */
type Coil = [kind: 'round' | 'drop' | 'eye', x: number, y: number, r: number, wide: number, rot: number, col: string];
export const edge = (kind: Coil[0], a: number): Pt => { const y = -Math.cos(a), s = Math.sin(a); return kind === 'round' ? [s, y] : kind === 'drop' ? [s * Math.sin(a / 2) * 1.25, y] : [s * Math.abs(s), y]; };
/** 말린 종이: 바깥에서 안으로 감기는 한 줄 */
const coil = ([kind, x, y, r, wide, rot, col]: Coil, c: boolean, sw = 0.9) => { const m = kind === 'drop' ? 0.3 : 0, P = ([u, v]: Pt, t: number): Pt => [u * t * r * wide, (m + (v - m) * t) * r], out = range(40).map(i => P(edge(kind, (i * Math.PI) / 20), 1));
  return at(x, y, c ? shape(poly(out), col, sw, col, 'fill-opacity=".28"') + stroke(poly(range(97).map(i => P(edge(kind, ((i % 24) * Math.PI) / 12), 1 - (i / 96) * 0.9)), false), sw, col) : shape(poly(out), '#fff', 0.7, '#7A828E') + stroke(poly(range(49).map(i => P(edge(kind, ((i % 24) * Math.PI) / 12), 0.55 - (i / 48) * 0.45)), false), 0.35, '#AEB6C2'), 1, rot); };
const around = (n: number, d: number, kind: Coil[0], r: number, wide: number, cols: string[], cx: number, cy: number, out = true, off = 0): Coil[] => range(n).map(i => { const a = off + (i * 360) / n, p = polar(cx, cy, d, a * rad); return [kind, p[0], p[1], r, wide, out ? a + 180 : a, cols[i % cols.length]]; });
export const QUILL: Record<string, {name: string; line: string; coils: Coil[]}> = {
  flower: {name: '꽃 한 송이', line: 'M95 72Q90 120 96 166', coils: [...around(8, 27, 'drop', 14.5, 0.82, [C.pink, C.red], 95, 48), ['round', 95, 48, 11, 1, 0, C.yellow], ['eye', 74, 122, 18, 0.55, -58, C.green], ['eye', 115, 134, 18, 0.55, 56, C.green], ['eye', 76, 150, 15, 0.5, -52, C.teal]]},
  butterfly: {name: '나비', line: 'M95 50Q88 28 74 22M95 50Q102 28 116 22', coils: [...([-1, 1] as const).flatMap(s => ([['drop', 50, 38, 25, 0.62, C.purple], ['drop', 102, 36, 23, 0.62, C.blue], ['drop', 150, 35, 19, 0.7, C.teal], ['round', 76, 62, 6.5, 1, C.yellow], ['round', 50, 70, 6, 1, C.orange], ['round', 127, 57, 6.5, 1, C.pink]] as const).map(([q, a, d, r, w, col]): Coil => { const c = polar(95, 78, d, s * a * rad); return [q, c[0], c[1], r, w, s * a + 180, col]; })), ['round', 74, 18, 4.5, 1, 0, C.red], ['round', 116, 18, 4.5, 1, 0, C.red], ['round', 95, 54, 6.5, 1, 0, C.brown], ['eye', 95, 78, 16, 0.42, 0, C.brown], ['eye', 95, 109, 14, 0.38, 0, C.brown]]},
  snow: {name: '눈꽃', line: '', coils: [['round', 95, 88, 10, 1, 0, C.blue], ...around(6, 25, 'eye', 14, 0.6, [C.teal], 95, 88), ...around(6, 53, 'drop', 13, 0.8, [C.blue], 95, 88, false), ...around(6, 74, 'round', 6.5, 1, [C.purple], 95, 88), ...around(6, 38, 'round', 7, 1, [C.sky], 95, 88, true, 30)]},
  blank: {name: '내가 정하기', line: '', coils: []},
};
const quilled = (id: string, c: boolean, sw = 0.9) => { const q = QUILL[id === 'blank' && c ? 'flower' : id]; return (q.line ? stroke(q.line, c ? 1.6 : 1, c ? C.green : '#7A828E') : '') + q.coils.map(x => coil(x, c, sw)).join(''); };
export const THIN = 6, THINS = 32;

/* ───────── 세 색 점 그림 ───────── */
export const INKS = [['노랑', '#FFD21F'], ['빨강', '#E8483F'], ['파랑', '#2F74D8']] as const;
export const COLS = 17, ROWS = 18, GAP = 10.8, DOT = 4.7;
const Y = [1], R = [2], B = [3], O = [1, 2], G = [1, 3], V = [2, 3], S = [3, 0, 0], L = [1, 0], N = [1, 2, 3];
const inE = (x: number, y: number, cx: number, cy: number, a: number, b = a) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 < 1;
/** x는 0~17, y는 0~18칸. 그 자리에서 번갈아 찍을 색 번호들(0은 비워 두기) */
export const SPOTS: Record<string, {name: string; at: (x: number, y: number) => number[]}> = {
  sea: {name: '노을 지는 바다', at: (x, y) => (inE(x, y, 11.5, 14, 4, 1.2) || (y > 9.6 && y < 13.2 && x > 8 && x < 11.6 - (13 - y) * 0.1 && x > 11.6 - (y - 9) * 1.1) ? R : inE(x, y, 5, 8, 3.1) && y < 10.6 ? Y : y < 3 ? V : y < 6.5 ? O : y < 10.6 ? L : y < 14 ? B : G)},
  tree: {name: '사과나무', at: (x, y) => ([[5, 5.5], [8.6, 3.5], [11.6, 6], [8.2, 7.8], [5.4, 8.8]].some(([a, b]) => inE(x, y, a, b, 0.95)) ? R : inE(x, y, 8.4, 6, 6.2, 5) ? G : x > 7 && x < 10 && y < 15 && y > 8 ? N : y > 14.4 ? (y > 16 ? G : Y) : [])},
  fish: {name: '열대어', at: (x, y) => (inE(x, y, 4.4, 8, 0.75) ? B : inE(x, y, 7.4, 8.6, 5.4, 4) ? (Math.abs(x - 7.4) < 1 || Math.abs(x - 10.8) < 0.8 ? V : O) : (x > 11.8 && Math.abs(y - 8.6) < (x - 11.2) * 0.85 && x < 16) || (y < 6 && y > 3.4 && Math.abs(x - 8) < 2.6) ? Y : (x > 14.4 && y > 13) || (x < 2.6 && y > 11.4) || (Math.abs(x - 5) < 0.9 && y > 14.4) ? G : y > 16.4 ? O : S)},
  blank: {name: '빈 점판', at: () => []},
};
export const spots = (id: string) => range(ROWS).flatMap(r => range(COLS).map(c => { const x = c + (r % 2 ? 0.5 : 0), m = SPOTS[id].at(x, r); return {x: DOT + 0.6 + x * GAP, y: DOT + 0.6 + r * GAP * 0.87, n: m.length ? m[(c + r * 2) % m.length] : 0}; }));
const dotted = (id: string, c: boolean, upto = 3) => spots(id === 'blank' && c ? 'sea' : id).map(p => (c ? (p.n && p.n <= upto ? dot(p.x, p.y, DOT, INKS[p.n - 1][1]) : '') : shape(ellPath(p.x, p.y, DOT), '#fff', 0.3, '#AEB6C2') + (p.n ? label(p.x, p.y + 1.3, String(p.n), 3.6, {weight: 500, fill: '#6B7686'}) : ''))).join('');

/* ───────── 이름 도장 ───────── */
const SEAL = '#C8322B';
const letters = (t: string) => { const a = [...t.replace(/\s/g, '')].slice(0, 4); return a.length ? a : ['봄']; };
/** 도장 글자 자리: 옛 도장처럼 오른쪽 줄에서 왼쪽 줄로 읽어요. [글자, x, y, 폭, 높이], 0~1 */
export const sealCells = (t: string): [string, number, number, number, number][] => { const a = letters(t), n = a.length; return n < 3 ? a.map((c, i) => [c, 0, i / n, 1, 1 / n]) : n === 3 ? [[a[0], 0.5, 0, 0.5, 1], [a[1], 0, 0, 0.5, 0.5], [a[2], 0, 0.5, 0.5, 0.5]] : a.map((c, i) => [c, i < 2 ? 0.5 : 0, (i % 2) / 2, 0.5, 0.5]); };
const SEALS: Record<string, {name: string; d: string; m: number}> = {square: {name: '네모', d: 'M5 0H95Q100 0 100 5V95Q100 100 95 100H5Q0 100 0 95V5Q0 0 5 0Z', m: 9}, round: {name: '동그라미', d: ellPath(50, 50, 50), m: 18}, stone: {name: '조약돌', d: 'M46 1C74 -3 97 12 99 42S88 96 56 99S4 88 1 54S18 5 46 1Z', m: 16}};
/** 100×100 도장. on은 색이 찍히는 곳, off는 남는 곳 */
const seal = (o: Record<string, string>, on: string, off: string, line = 'none') => { const s = SEALS[o.shape], w = 100 - 2 * s.m, neg = o.cut === 'white', rim = neg ? '' : `<path d="${s.d}" fill="none" stroke="${on}" stroke-width="5" transform="translate(2.5 2.5) scale(.95)"/>`;
  return `<path d="${s.d}" fill="${neg ? on : off}" stroke="${line}" stroke-width="1"/>` + rim + sealCells(o.name).map(([c, x, y, a, b]) => `<g transform="translate(${f(s.m + (x + a / 2) * w)} ${f(s.m + (y + b / 2) * w)}) scale(${f((a * w) / 10.4)} ${f((b * w) / 10.4)})"><text y="3.6" font-size="10" text-anchor="middle" font-weight="800" fill="${neg ? off : on}" stroke="${line}" stroke-width="${line === 'none' ? 0 : 0.18}">${esc(c)}</text></g>`).join(''); };
/** 도장 판에 옮길 본: 좌우가 바뀌어 있고, 회색은 파내거나 눌러요 */
const mirror = (o: Record<string, string>, size: number) => g(`translate(${size} 0) scale(${-size / 100} ${size / 100})`, seal(o, '#fff', '#C9CED6', INK));
const stamp = (o: Record<string, string>, size: number) => g(`scale(${size / 100})`, seal(o, SEAL, '#fff'));

export const TRICKS: Activity[] = [
  {
    id: 'moire', name: '줄무늬 마술 그림', kind: 'make', grades: [3, 5], minutes: 40,
    intro: '줄무늬 필름을 살살 밀면 멈춰 있던 그림이 움직여요.',
    materials: ['흰 종이에 인쇄한 섞인 그림', '투명 필름(OHP)에 인쇄한 줄무늬 창', '가위', '셀로판테이프'], standards: ['6미02-02', '6미02-05', '4미01-03', '4미02-05'],
    options: [{id: 'pic', label: '움직이는 그림', choices: Object.entries(MOVES).map(([i, m]) => [i, m.name])}],
    example: o => at(9, 22, magic(o.pic, 34), 0.51),
    safety: '필름은 꼭 쓰는 프린터나 복사기에 맞는 것으로 사요. 맞지 않는 필름은 기계 안에서 녹을 수 있어요.',
    sheets: o => [
      {title: `섞인 그림: ${MOVES[o.pic].name}`, note: '흰 종이에 인쇄해요. 두 쪽을 같은 크기로 인쇄해야 움직여요. 인쇄 배율을 바꾸지 마세요.', body: at(15, 12, shape(boxPath(-6, -6, MW + 12, MH + 12), '#fff', 0.8) + mixed(o.pic)) + label(0, 140, '관찰 기록', 6, {anchor: 'start'}) + ['필름 없이 보면 무엇처럼 보이나요?', '필름을 오른쪽으로 밀면 어떻게 움직이나요?', '왼쪽으로 밀면 무엇이 달라지나요?', '필름을 조금 기울이면 어떤 무늬가 보이나요?'].map((t, i) => small(0, 153 + i * 24, t, 4.6) + line(0, 165 + i * 24, 190)).join('')},
      {title: '줄무늬 창', note: '이 쪽만 투명 필름에 인쇄해요. 테두리를 오려 섞인 그림 위에 줄이 똑바로 서게 올려요.', body: at(5, 6, bars(180, 130) + cut(boxPath(-3, -3, 186, 136))) + shape(boxPath(2, 139, 186, 14), '#fff', 0.8) + small(95, 148, '← 여기를 잡고 천천히 밀어요 →', 5, 'middle') + label(0, 172, '왜 움직일까요?', 6, {anchor: 'start'}) + ['1. 움직이는 모습 네 장을 가는 줄로 잘라 한 장에 번갈아 끼워 넣었어요.', '2. 줄무늬 창은 네 줄 가운데 한 줄만 보여 줘요. 그래서 한 번에 한 장만 보여요.', '3. 창을 한 줄만큼 밀면 다음 장이 보여요. 우리 눈은 그 장면들을 이어서 봐요.'].map((t, i) => small(0, 184 + i * 11, t, 4.5)).join('') + range(4).map(i => at(4 + i * 48, 214, shape(boxPath(-2, -2, 42, 28), '#fff', 0.5) + g(`scale(${38 / MW})`, MOVES[o.pic].draw(i / 4)) + small(19, 32, `${i + 1}번째 장`, 4, 'middle'))).join('')}],
    steps: [
      {text: '섞인 그림은 흰 종이에, 줄무늬 창은 필름에 인쇄해요.', art: o => at(6, 12, shape(boxPath(-4, -4, 168, 108), '#fff', 2) + mixed(o.pic), 0.2) + at(44, 12, film(150, 150), 0.21)},
      {text: '줄무늬 창의 테두리를 오려요.', art: () => at(14, 10, film(180, 140), 0.26) + scissors(70, 28, 180, 0.8)},
      {text: '줄이 똑바로 서게 그림 위에 올려요.', art: o => at(20, 14, magic(o.pic, 40, 120), 0.26) + arrow(44, 2, 44, 10)},
      {text: '창을 옆으로 아주 천천히 밀어요.', art: o => at(20, 12, magic(o.pic, 60, 100), 0.26) + arrow(24, 48, 58, 48)},
    ],
    mine: '섞인 그림의 흰 곳을 연한 색으로 칠해 보세요. 배경에 길이나 하늘을 그려도 움직임은 그대로 보여요.',
    guide: {goal: '여러 장면이 이어져 움직임으로 보이는 까닭을 알아보고, 줄무늬를 활용한 움직이는 그림을 즐겨요.',
      flow: [['5분', '섞인 그림만 보고 무엇인지 맞혀 봐요.'], ['10분', '창을 오려 올리고 움직여 봐요.'], ['10분', '왜 움직이는지 네 장의 그림으로 알아봐요.'], ['15분', '배경을 꾸미고 관찰 기록을 써요.']],
      ask: ['한 줄씩 밀 때마다 무엇이 달라졌나요?', '빨리 밀 때와 천천히 밀 때 느낌이 어떻게 다른가요?', '만화 영화와 닮은 점은 무엇일까요?'],
      easier: '필름이 없으면 ‘화면에서 밀어 보기’로 함께 봐요. 모둠마다 필름 한 장이면 충분해요.', harder: '‘내가 만드는 만화 영화’에서 네 장짜리 그림을 그려 움직임을 비교해요.', look: '움직임을 말로 자세히 나타내고 까닭을 자기 말로 설명하는지 살펴봐요.', home: '집에 필름이 없으면 화면에서 창을 밀어 보세요. 그림 네 장을 차례로 가리켜 보면 까닭을 쉽게 알 수 있어요.'},
  },
  {
    id: 'climb', name: '줄 타고 올라가는 친구', kind: 'make', grades: [0, 1, 3], minutes: 40,
    intro: '두 줄을 번갈아 당기면 종이 친구가 영차영차 올라가요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '빨대 1개', '실이나 끈 2줄 (1m씩)', '나무젓가락 1개', '구슬이나 단추 2개', '셀로판테이프', '가위', '색연필'], standards: ['4미02-02', '4미02-05', '4미02-04'],
    options: [{id: 'who', label: '친구', choices: Object.entries(CLIMB).map(([i, x]) => [i, x.name])}],
    example: o => at(50, 51, climb(o.who, -5), 0.47),
    safety: '줄을 목이나 손가락에 감지 않아요. 구슬은 입에 넣지 않게 하고, 놀이가 끝나면 줄을 걸어 두지 말고 치워요.',
    sheets: o => [{title: `줄 타는 친구: ${CLIMB[o.who].name}`, note: '색칠하고 바깥 선을 오려요. 팔과 몸 사이는 오리지 않아도 괜찮아요.', body: at(66, 100, CLIMB[o.who].draw(false), 1.55) + label(162, 12, '뒷면', 5.4) + at(162, 58, back(), 0.62) + small(162, 106, '빨대 5cm 두 개를', 4, 'middle') + small(162, 113, '위는 좁게, 아래는 넓게', 4, 'middle') + small(162, 120, '비스듬히 붙여요', 4, 'middle') + shape(boxPath(134, 0, 56, 128), 'none', 0.5, '#AEB6C2') + stroke('M137 146h50M137 142v8M187 142v8', 0.8) + small(162, 157, '빨대 길이 5cm', 4, 'middle') + label(0, 214, '올라가기 실험', 5.6, {anchor: 'start'}) + ['두 줄을 한꺼번에 당기면 어떻게 되나요?', '줄을 넓게 벌리면 무엇이 달라지나요?'].map((t, i) => small(0, 225 + i * 13, t, 4.4) + line(82, 226 + i * 13, 108)).join('') + legend(157, 206, ['cut'])}],
    steps: [
      {text: '친구를 색칠하고 바깥 선을 오려요.', art: o => at(32, 28, someone(o.who), 0.4) + scissors(68, 26, 180, 0.8)},
      {text: '뒤집어 빨대 두 개를 위는 좁게, 아래는 넓게 붙여요.', art: () => at(40, 28, back(), 0.4) + arrow(66, 12, 50, 26)},
      {text: '젓가락 양쪽에 줄을 묶고 빨대로 내려 끼워요.', art: () => at(40, 32, bar(-82) + ropes(-80, 76) + back(), 0.3)},
      {text: '줄 끝에 구슬을 묶고, 젓가락 가운데를 높이 걸어요.', art: o => at(40, 28, climb(o.who), 0.26)},
      {text: '줄을 살짝 벌려 왼쪽, 오른쪽 번갈아 당겨요.', art: o => at(22, 29, climb(o.who, 9), 0.25) + at(58, 25, climb(o.who, -9), 0.25) + arrow(12, 44, 10, 53) + arrow(68, 42, 71, 52)},
    ],
    mine: '친구가 올라가는 끝에는 무엇이 있을까요? 바나나, 별, 보물을 그려 젓가락에 붙여 보세요.',
    guide: {goal: '간단한 장치로 움직이는 장난감을 만들고, 움직임에 어울리는 인물을 꾸며요.',
      flow: [['5분', '무엇을 타고 높은 곳에 올라갈 수 있는지 이야기해요.'], ['12분', '색칠하고 오려요.'], ['13분', '빨대와 줄을 붙여요.'], ['10분', '번갈아 당기며 올려 보고 관찰해요.']],
      ask: ['왜 두 줄을 번갈아 당겨야 할까요?', '줄을 놓으면 친구는 어떻게 되나요?', '이 친구는 무엇을 찾으러 올라갈까요?'],
      easier: '어른이 빨대와 줄을 미리 붙여 두고 아이는 꾸미기와 당기기를 해요.', harder: '두 친구를 나란히 걸고 누가 먼저 올라가는지 겨뤄요.', look: '왼쪽과 오른쪽 줄을 번갈아 당기며 움직임을 살피는지 봐요.', home: '잘 올라가지 않으면 줄을 더 벌리거나 빨대를 더 비스듬히 붙여 보세요. 미끄러운 실보다 면 끈이 좋아요.'},
  },
  {
    id: 'strips', name: '종이 띠 놀이공원', kind: 'make', grades: [1, 3, 5], minutes: 60,
    intro: '납작한 종이 띠가 다리, 계단, 굴이 되어 일어서요.',
    materials: ['두꺼운 종이에 인쇄한 바닥', '종이 띠 학습지 1장', '가위', '풀이나 셀로판테이프', '색연필'], standards: ['4미02-02', '4미02-03', '6미02-03', '6미02-04'],
    options: [{id: 'land', label: '바닥', choices: Object.entries(LANDS).map(([i, x]) => [i, x.name])}],
    example: () => at(3, 48, park(), 0.365),
    sheets: o => [
      {title: '종이 띠와 친구들', note: '먼저 색칠하고 굵은 선을 오려요. 점선은 접고, 회색 칸에는 풀칠해요.', body: STRIPS.map((s, i) => at(0, i * 18, bandArt(s, false))).join('') + at(36, 206, shape(ellPath(0, 0, 35), '#fff', 0.9) + cut(coilCut(35)) + small(0, 1.4, '빙글 길', 3.6, 'middle')) + range(4).map(i => at(84 + i * 27, 168, doll(false, i) + fold('M0 34H16') + glue(boxPath(0.4, 34.2, 15.2, 8)) + stroke('M0 34V42.4H16V34', 0.9))).join('') + small(84, 222, '친구들은 점선을 뒤로 접어 세워요.', 4.4) + small(84, 230, '빙글 길은 가운데를 다리 위에 붙여 늘어뜨려요.', 4.4) + legend(84, 243, ['cut', 'fold', 'glue'])},
      {title: `놀이공원 바닥: ${LANDS[o.land].name}`, note: '같은 이름의 회색 칸에 띠 끝을 붙여요. 자리를 바꾸거나 띠를 더해도 좋아요.', body: shape(boxPath(0, 0, 190, 250), '#fff', 0.8) + LANDS[o.land].art + STRIPS.map(s => s.at.map(([x, y]) => shape(boxPath(x - 5, y - 8, 10, 16), '#E3E6EB', 0.4, '#8B93A0')).join('') + (s.at.length ? (() => { const a = s.at[0], b = s.at.at(-1)!; return small((a[0] + b[0]) / 2 + (a === b ? 8 : 0), a[1] + (a === b ? 1.5 : s.at.length > 2 ? -11 : 1.5), s.n.replace(' ①', ''), 4.4, a === b ? 'start' : 'middle'); })() : '')).join('')}],
    steps: [
      {text: '띠를 색칠하고 굵은 선을 오려요.', art: () => at(6, 12, [0, 3, 6].map((n, i) => at(0, i * 20, bandArt(STRIPS[n], true))).join(''), 0.32) + scissors(72, 40, 190, 0.7)},
      {text: '다리는 양 끝을 접어 붙이면 둥글게 솟아요.', art: () => at(14, 38, ribbon(arch(0, 112, 62), 0, C.red), 0.44) + arrow(10, 20, 14, 32) + arrow(72, 20, 66, 32)},
      {text: '계단은 앞으로, 뒤로 번갈아 접어요.', art: () => at(18, 44, ribbon(stairs(0), 0, C.purple), 0.72)},
      {text: '용수철은 두 띠를 ㄱ자로 붙이고 번갈아 덮어 접어요.', art: () => at(10, 14, shape(boxPath(0, 0, 40, 9), C.pink, 0.8) + shape(boxPath(0, 0, 9, 34), '#FFE08A', 0.8)) + arrow(34, 34, 22, 22) + at(56, 16, range(7).map(i => shape(poly([[0, i * 4], [12, i * 4 - 3], [17, i * 4 + 2], [5, i * 4 + 5]]), i % 2 ? C.pink : '#FFE08A', 0.7)).reverse().join(''))},
      {text: '바닥에 붙이고 친구들을 세워 길을 이어요.', art: () => at(4, 26, park(), 0.285)},
    ],
    mine: '남은 종이로 띠를 더 잘라 보세요. 꼬기, 말기, 엮기, 매듭 짓기로 나만의 놀이 기구를 만들 수 있어요.',
    guide: {goal: '접고 휘고 말아 평면의 띠를 입체로 바꾸고, 선과 공간이 어울리게 꾸며요.',
      flow: [['5분', '종이 띠 하나를 세우는 방법을 여러 가지로 찾아봐요.'], ['15분', '색칠하고 띠를 오려요.'], ['25분', '접고 휘어 바닥에 붙여요.'], ['10분', '친구를 세우고 나만의 띠를 더해요.'], ['5분', '눈높이를 낮춰 사이사이를 들여다봐요.']],
      ask: ['띠를 접을 때와 휠 때 느낌이 어떻게 다른가요?', '위에서 볼 때와 옆에서 볼 때 무엇이 달라 보이나요?', '어느 길로 가면 가장 신날까요?'],
      easier: '큰 다리 두 개와 동그란 굴부터 해요. 풀 대신 테이프로 붙이면 바로 서요.', harder: '빈 땅을 골라 색종이 띠만으로 서로 이어진 큰 조각을 만들어요.', look: '띠를 다루는 방법을 여러 가지로 시도하고 높이와 간격을 생각하는지 살펴봐요.', home: '작은 장난감이나 구슬이 지나갈 수 있는 길인지 함께 시험해 보세요. 구슬은 어린 동생이 삼키지 않게 치워요.'},
  },
  {
    id: 'quill', name: '돌돌 종이 말이 그림', kind: 'make', grades: [3, 5], minutes: 80,
    intro: '가는 종이를 돌돌 말고 꼭 집어 모으면 레이스 같은 그림이 돼요.',
    materials: ['종이 말이 판 1장', '색종이에 인쇄한 종이 띠 1~2장', '가위', '목공풀', '이쑤시개나 가는 막대'], standards: ['4미02-02', '6미02-02', '6미02-03', '6미02-04'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(QUILL).map(([i, x]) => [i, x.name])}],
    example: o => at(4, 6, quilled(o.pic, true, 1.1), 0.485),
    safety: '이쑤시개의 뾰족한 끝은 미리 잘라 내요.',
    sheets: o => [
      {title: `종이 말이 판: ${QUILL[o.pic].name}`, note: '말아 둔 종이를 모양에 맞게 풀거나 조여서, 아랫면에 풀을 묻혀 세워 붙여요.', body: shape(boxPath(0, 0, 190, 180), '#fff', 0.8) + (o.pic === 'blank' ? small(95, 90, '여기에 연필로 밑그림을 그려요', 5, 'middle') : quilled(o.pic, false)) + label(0, 194, '세 가지 모양 만들기', 5.6, {anchor: 'start'}) + ([['round', '동그라미', '말고 살짝 풀어요'], ['drop', '물방울', '한쪽을 꼭 집어요'], ['eye', '눈', '양쪽을 꼭 집어요']] as const).map(([q, n, t], i) => at(i * 64, 214, coil([q, 12, 0, 11, q === 'eye' ? 0.62 : q === 'drop' ? 0.82 : 1, 0, INK], false) + label(27, -1, n, 4.8, {anchor: 'start'}) + small(27, 7, t, 4))).join('') + (o.pic === 'blank' ? '' : small(0, 242, `필요한 띠: ${QUILL[o.pic].coils.length}개`, 4.6))},
      {title: '가는 종이 띠', note: '색종이에 인쇄하거나, 앞뒤를 색칠한 다음 가로선을 따라 곧게 오려요. 띠 하나로 하나씩 말아요.', body: range(THINS).map(i => small(4, 8.1 + i * THIN, String(i + 1), 3)).join('') + cut(boxPath(0, 4, 190, THIN * THINS) + range(THINS - 1).map(i => `M0 ${4 + (i + 1) * THIN}H190`).join(''), 0.6) + label(0, 212, '말기 연습', 5.6, {anchor: 'start'}) + ['1. 띠 끝을 막대에 대고 팽팽하게 말아요.', '2. 막대를 빼고 손을 살짝 놓으면 저절로 풀려요.', '3. 알맞은 크기에서 끝을 풀로 붙이고 다섯을 세요.'].map((t, i) => small(0, 222 + i * 9, t, 4.4)).join('') + legend(157, 246, ['cut'])}],
    steps: [
      {text: '가는 띠를 곧게 오려요.', art: () => range(5).map(i => shape(boxPath(8, 8 + i * 8, 54, 6), [C.pink, C.yellow, C.green, C.blue, C.purple][i], 0.6)).join('') + scissors(74, 23, 180, 0.7)},
      {text: '막대에 대고 끝까지 돌돌 말아요.', art: () => stroke('M34 28H74', 4, C.pink) + coil(['round', 26, 28, 13, 1, 0, C.red], true, 1.2) + stroke('M26 28L10 50', 2.4, C.brown) + arrow(18, 8, 36, 10, -0.3)},
      {text: '살짝 풀어 크기를 정하고 끝을 붙여요.', art: () => coil(['round', 20, 28, 7, 1, 0, C.red], true, 1) + arrow(31, 28, 42, 28) + coil(['round', 60, 28, 15, 1, 0, C.red], true, 1.2)},
      {text: '손끝으로 꼭 집어 물방울과 눈을 만들어요.', art: () => coil(['drop', 24, 28, 17, 0.82, 0, C.blue], true, 1.2) + coil(['eye', 57, 28, 17, 0.62, 0, C.green], true, 1.2) + arrow(8, 10, 19, 12) + arrow(42, 9, 53, 11)},
      {text: '아랫면에 풀을 묻혀 판에 세워 붙여요.', art: o => at(12, 1, quilled(o.pic, true, 1.6), 0.295)},
    ],
    mine: '빈 곳에 작은 동그라미를 더해 보세요. 두 색 띠를 겹쳐 말면 줄무늬 말이가 돼요.',
    guide: {goal: '종이를 말고 집는 방법을 익히고, 같은 모양의 되풀이로 어울리는 그림을 꾸며요.',
      flow: [['10분', '띠 하나를 말아 동그라미, 물방울, 눈을 만들어 봐요.'], ['15분', '색을 정하고 띠를 오려요.'], ['25분', '필요한 만큼 말아 모양을 잡아요.'], ['20분', '판에 놓아 보고 붙여요.'], ['10분', '옆에서도 보고 친구 작품과 견주어요.']],
      ask: ['얼마나 풀어 주면 이 자리에 꼭 맞을까요?', '같은 모양을 어떻게 되풀이했나요?', '옆에서 비춰 보면 그림자는 어떤가요?'],
      easier: '띠를 두 배로 넓게 오리면 말기 쉬워요. 모둠이 나누어 말고 함께 붙여도 좋아요.', harder: '빈 판에 이름 첫 글자나 동물을 디자인하고 여러 색을 겹쳐 말아요.', look: '말이의 크기를 조절해 자리에 맞추고 꼼꼼히 붙이는지 살펴봐요.', home: '하루에 다섯 개씩 말아 통에 모아 두면 며칠 뒤 한 작품이 돼요.'},
  },
  {
    id: 'dotmix', name: '세 색 점 그림', kind: 'color', grades: [3, 5], minutes: 60,
    intro: '노랑, 빨강, 파랑 점만 찍었는데 멀리서 보면 새로운 색이 보여요.',
    materials: ['학습지 1장', '노랑·빨강·파랑 사인펜이나 물감', '면봉 3개 (물감을 쓸 때)'], standards: ['4미02-03', '6미02-03', '6미03-02', '4미01-03'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(SPOTS).map(([i, x]) => [i, x.name])}],
    example: o => at(4, 4, shape(boxPath(-2, -2, 194, 180), '#fff', 1) + dotted(o.pic, true), 0.49),
    sheets: o => [{title: `세 색 점 그림: ${SPOTS[o.pic].name}`, note: o.pic === 'blank' ? '세 가지 색만 써서 점마다 하나씩 칠해요. 두 색을 번갈아 찍으면 멀리서 섞여 보여요.' : '번호에 맞는 색으로 점을 채워요. 번호가 없는 점은 비워 둬요.', body: dotted(o.pic, false) + INKS.map(([n], i) => at(i * 34, 188, shape(ellPath(5, 0, 4.7), '#fff', 0.7) + label(5, 1.5, String(i + 1), 4.2) + label(13, 1.7, n, 4.8, {anchor: 'start'}))).join('') + label(0, 207, '색이 만나면? 점을 번갈아 칠하고 세 걸음 떨어져서 보세요.', 4.8, {anchor: 'start'}) + ([[1, 2], [1, 3], [2, 3]] as const).map(([a, b], i) => at(i * 65, 214, range(3).flatMap(r => range(4).map(c => shape(ellPath(4 + c * 7 + (r % 2) * 3.5, 4 + r * 6.2, 3), '#fff', 0.4, '#AEB6C2') + label(4 + c * 7 + (r % 2) * 3.5, 5 + r * 6.2, String((c + r * 2) % 2 ? b : a), 2.8, {weight: 500, fill: '#6B7686'}))).join('') + small(0, 29, '보이는 색', 4) + line(20, 30, 32))).join('')}],
    steps: [
      {text: '노랑, 1번 점을 모두 찍어요.', art: o => at(14, 3, shape(boxPath(-2, -2, 194, 180), '#fff', 1.6) + dotted(o.pic, true, 1), 0.28) + crayon(66, 46, INKS[0][1], -120, 0.7)},
      {text: '빨강, 2번 점을 찍어요.', art: o => at(14, 3, shape(boxPath(-2, -2, 194, 180), '#fff', 1.6) + dotted(o.pic, true, 2), 0.28) + crayon(66, 46, INKS[1][1], -120, 0.7)},
      {text: '파랑, 3번 점을 찍어요. 점끼리 섞이지 않게 해요.', art: o => at(14, 3, shape(boxPath(-2, -2, 194, 180), '#fff', 1.6) + dotted(o.pic, true), 0.28) + crayon(66, 46, INKS[2][1], -120, 0.7)},
      {text: '벽에 붙이고 세 걸음, 여섯 걸음 떨어져서 봐요.', art: o => at(6, 6, shape(boxPath(-2, -2, 194, 180), '#fff', 2) + dotted(o.pic, true), 0.17) + at(66, 18, shape(ellPath(0, 0, 5.5), '#FBD9B5', 0.8) + dot(-2.6, -0.4, 0.8) + shape('M-6 24V12Q-6 7 0 7T6 12V24Z', C.blue, 0.8)) + stroke('M42 18H56', 0.8, GUIDE, 'stroke-dasharray="2 1.6"')},
    ],
    mine: '비워 둔 점에 한 색을 더해 보세요. 점을 더 찍을수록 색이 진해 보이나요?',
    guide: {goal: '작은 점의 색이 눈에서 섞여 보이는 것을 알아보고, 가까이와 멀리에서 달라지는 느낌을 나눠요.',
      flow: [['10분', '세 색을 번갈아 칠한 작은 무늬를 멀리서 봐요.'], ['35분', '번호에 맞게 점을 찍어요.'], ['10분', '벽에 붙이고 거리를 바꾸며 봐요.'], ['5분', '쇠라의 점으로 그린 그림을 찾아보고 견주어요.']],
      ask: ['초록 물감이 없는데 어디에서 초록 느낌이 나나요?', '몇 걸음 떨어지면 점이 보이지 않나요?', '물감을 섞은 색과 점으로 섞은 색은 어떻게 다른가요?'],
      easier: '세 명이 한 색씩 맡아 돌아가며 찍거나, 스티커를 붙여요.', harder: '빈 점판에 직접 그림을 계획하고 네 번째 색을 하나만 더해요.', look: '점의 색을 정확히 구분하고 거리에 따라 달라지는 느낌을 말하는지 살펴봐요.', home: '휴대전화로 찍어 아주 작게 줄여 보면 멀리서 보는 것과 비슷해요. 텔레비전과 인쇄된 책도 작은 점으로 이루어져 있어요.'},
  },
  {
    id: 'seal', name: '내 이름 도장', kind: 'draw', grades: [3, 5], minutes: 60,
    intro: '이름을 쓰면 도장 디자인이 돼요. 눌러 그리고 찍어서 작품에 남겨요.',
    materials: ['학습지 2장', '도장을 만들 스티로폼 접시나 우드락', '볼펜', '빨간 수성 물감이나 스탬프 잉크', '스펀지', '두꺼운 종이와 풀 (손잡이)'], standards: ['4미01-04', '4미02-02', '6미02-02', '6미03-01'],
    options: [{id: 'name', label: '이름 (4글자까지)', text: true, max: 4, def: '김하늘'}, {id: 'cut', label: '글자', choices: [['white', '하얀 글자'], ['red', '빨간 글자 (어려움)']]}, {id: 'shape', label: '모양', choices: Object.entries(SEALS).map(([i, x]) => [i, x.name])}],
    example: o => shape(boxPath(8, 6, 84, 88), '#FFFDF7', 0.9) + stroke('M18 80Q34 50 44 62T66 36M30 66Q24 56 30 48M50 58Q60 60 64 70', 1.6, '#6B7686') + shape(ellPath(30, 44, 5) + ellPath(66, 32, 6) + ellPath(47, 54, 4), C.pink, 0.6) + at(54, 58, stamp(o, 30)),
    safety: '조각칼은 쓰지 않아도 돼요. 지우개나 고무판을 파고 싶다면 5~6학년이 어른과 함께, 미는 쪽에 손을 두지 않고 써요.',
    sheets: o => [
      {title: '도장 본', note: '글자가 거꾸로 된 것이 맞아요. 스티로폼 판 위에 본을 올리고 회색 부분을 볼펜으로 꾹꾹 눌러 그려요.', body: ([[60, 0], [45, 72], [30, 129]] as const).map(([s, x]) => at(x, 12, mirror(o, s) + small(s / 2, s + 8, `${s / 10}cm`, 4.2, 'middle'))).join('') + label(168, 60, '찍은 모습', 4.4) + at(153, 64, stamp(o, 30)) + label(0, 104, '도장 이야기', 5.6, {anchor: 'start'}) + ['옛날부터 그림과 글씨를 다 끝내면 이름 도장을 찍어 누가 했는지 알렸어요.', '글자는 오른쪽 줄에서 왼쪽 줄로, 위에서 아래로 읽어요.', '글자가 하얗게 나오는 도장도 있고, 빨갛게 나오는 도장도 있어요.'].map((t, i) => small(0, 115 + i * 9, t, 4.5)).join('') + label(0, 152, '그림 도장도 디자인해요 (내가 좋아하는 것을 단순한 모양으로)', 5, {anchor: 'start'}) + range(3).map(i => at(i * 66, 159, shape(SEALS[['square', 'round', 'stone'][i]].d, '#fff', 1, INK, 'transform="scale(.56)"'))).join('') + small(0, 228, '이 도장을 어디에 찍고 싶나요?', 4.6) + line(66, 229, 124) + line(0, 243, 190)},
      {title: '찍어 보기', note: '스펀지로 물감을 얇게 묻혀 꾹 눌렀다가 똑바로 들어요. 가장 잘 나온 것에 ○를 해요.', body: range(6).map(i => at((i % 3) * 65, Math.floor(i / 3) * 68, shape(boxPath(0, 0, 60, 62), '#fff', 0.6, '#8B93A0') + small(3, 6, `${i + 1}번째`, 3.8))).join('') + label(0, 148, '작은 그림을 그리고 구석에 도장을 찍어 완성해요', 5, {anchor: 'start'}) + shape(boxPath(0, 154, 190, 90), '#fff', 0.8) + stroke(boxPath(158, 212, 26, 26), 0.5, GUIDE, 'stroke-dasharray="2 1.6"') + small(171, 227, '도장', 4.2, 'middle')}],
    steps: [
      {text: '도장 본을 스티로폼 판 위에 올려요.', art: o => shape(boxPath(12, 12, 40, 36), '#EAF4FB', 0.9) + at(18, 14, mirror(o, 30)) + arrow(66, 14, 54, 22)},
      {text: '회색 부분을 볼펜으로 꾹꾹 눌러요.', art: o => shape(boxPath(12, 12, 40, 36), '#EAF4FB', 0.9) + at(18, 14, mirror(o, 30)) + crayon(42, 34, C.navy, -40, 1.1)},
      {text: '본을 떼고 모양대로 오린 다음 손잡이를 붙여요.', art: () => shape('M18 36L30 24H60L48 36Z', '#EAF4FB', 0.9) + shape('M18 36H48V42H18Z', '#CFE3F2', 0.9) + shape('M48 36L60 24V30L48 42Z', '#BBD3E6', 0.9) + shape('M34 31V12H44V31Z', C.orange, 0.9) + arrow(62, 8, 47, 14)},
      {text: '스펀지로 물감을 얇게 묻혀요.', art: o => at(12, 12, g('scale(-1 1) translate(-32 0)', stamp(o, 32))) + shape(boxPath(50, 20, 20, 12), C.yellow, 0.9) + shape(boxPath(50, 32, 20, 4), SEAL, 0.9) + arrow(58, 46, 40, 46)},
      {text: '종이에 꾹 눌렀다가 똑바로 들어요.', art: o => shape(boxPath(16, 6, 48, 44), '#FFFDF7', 0.9) + at(25, 13, stamp(o, 30))},
    ],
    mine: '이름 대신 별명, 좋아하는 낱말, 작은 그림으로도 만들어 보세요. 둘레 모양을 일부러 울퉁불퉁하게 해도 멋져요.',
    guide: {goal: '글자를 정해진 모양 안에 어울리게 놓고, 눌러 찍는 판화의 좌우가 바뀌는 것을 알아봐요.',
      flow: [['10분', '옛 그림에 찍힌 도장을 찾아보고 쓰임을 이야기해요.'], ['10분', '도장 본과 그림 도장을 디자인해요.'], ['20분', '판에 눌러 그리고 손잡이를 붙여요.'], ['15분', '여러 번 찍어 보고 작은 그림을 완성해요.'], ['5분', '서로의 도장에 담긴 생각을 들어요.']],
      ask: ['본의 글자는 왜 거꾸로 되어 있을까요?', '글자와 빈 곳의 크기가 어떻게 어울리나요?', '도장을 찍으면 작품의 느낌이 어떻게 달라지나요?'],
      easier: '두 글자나 별명으로 하고 6cm 본을 써요. 선은 두껍게 여러 번 눌러요.', harder: '‘빨간 글자’를 골라 둘레와 글자만 남기고, 넓은 곳을 고르게 눌러요.', look: '좌우가 바뀌는 것을 알고 물감의 양과 누르는 힘을 조절하는지 살펴봐요.', home: '컵라면 뚜껑이나 과일을 받친 스티로폼도 좋은 도장 판이에요. 다른 활동의 작품에도 찍어 보세요.'},
  },
];
