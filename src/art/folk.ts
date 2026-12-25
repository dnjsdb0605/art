// 명절과 방학 놀이: 윷놀이, 방패연, 복주머니 봉투, 딱지, 종이비행기, 손목시계, 모빌, 미로
import {animal, eyeY} from './animals.ts';
import {CARS, CAR_IDS, car, outline} from './cars.ts';
import {mini, ringed, star, tree} from './craft.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, glue, label, legend, newId, pattern, polar, poly, rng, scissors, shape, shuffle, stroke, type Activity, type Opts, type Pattern, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
const clip = (d: string, inner: string) => { const u = newId('fk'); return `<clipPath id="${u}"><path d="${d}"/></clipPath><g clip-path="url(#${u})">${inner}</g>`; };
const carAt = (id: string, w: number, c = true, sw = 0.5) => at(-w / 2, (w * CARS[id].H) / CARS[id].L / 2, car(id, w, {color: c, sw}));
const pal = (a: string, z: number, c = true) => { const s = a === 'rabbit' ? z * 0.72 : z; return at(0, a === 'rabbit' ? s * 19 : -eyeY(a) * s * 0.4, animal(a, {color: c, sw: 1.4}), s); };

/* ───────── 윷놀이 ───────── */
/** 윷판의 점 29개: 둘레 20, 대각선 8, 가운데 1. 오른쪽 아래(출발)부터 시계 반대 방향 */
export const YUT: Pt[] = [...Array.from({length: 20}, (_, i): Pt => { const t = (i % 5) / 5; return [[1, 1 - t], [1 - t, 0], [0, t], [t, 1]][Math.floor(i / 5)] as Pt; }), ...[1 / 6, 2 / 6, 4 / 6, 5 / 6].flatMap((t): Pt[] => [[t, t], [1 - t, t]]), [0.5, 0.5]];
const BW = 164;
function yutBoard(c: boolean) {
  const q = (p: Pt): Pt => [p[0] * BW, p[1] * BW], big = (i: number) => i === 28 || (i < 20 && i % 5 === 0);
  const pic = [[0.5, 0.2, 0], [0.8, 0.5, 1], [0.5, 0.8, 2], [0.2, 0.5, 3]].map(([x, y, i]) => at(x * BW, y * BW, stroke(ellPath(0, 0, 13), 0.4, '#A3ABB7', 'stroke-dasharray="2 1.6"') + (c ? shape(star(8), [C.pink, C.sky, C.green, C.orange][i], 0.5) : ''))).join('');
  return stroke(boxPath(0, 0, BW, BW) + `M0 0L${BW} ${BW}M${BW} 0L0 ${BW}`, 0.7) + pic + YUT.map((p, i) => { const [x, y] = q(p), b = big(i); return shape(ellPath(x, y, b ? 10.5 : 6.6), b ? k(c, C.yellow) : k(c, '#FFF1DC'), 0.9) + (b ? stroke(ellPath(x, y, 8.2), 0.5) : ''); }).join('') + label(BW, BW + 1.8, '출발', 5.4);
}
const FLAT = 24, ROUND = 36, SH = 112;
/** 반달 모양 윷 한 개. 납작한 면 24, 둥근 면 36, 풀칠 8 */
const yutStick = (c: boolean, back: boolean) => shape(boxPath(0, 0, FLAT, SH), k(c, '#F4E0BD'), 0) + shape(boxPath(FLAT, 0, ROUND, SH), k(c, '#C89255'), 0) + glue(boxPath(FLAT + ROUND, 0, 8, SH))
  + [0, 1, 2].map(i => { const y = 30 + i * 26, x = FLAT + ROUND / 2; return stroke(`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`, 1.6); }).join('') + (back ? label(FLAT / 2, SH / 2 + 2.6, '뒷도', 7.5) : '') + label(FLAT + ROUND + 4, SH / 2 + 1.5, '풀', 4, {fill: GUIDE, weight: 500})
  + fold(`M${FLAT} 0V${SH}M${FLAT + ROUND} 0V${SH}`) + cut(boxPath(0, 0, FLAT + ROUND + 8, SH));
/** 던진 윷. up이면 납작한 면이 보여요 */
const thrown = (up: boolean, h = 40) => shape(`M-5 ${-h / 2}Q0 ${-h / 2 - 3} 5 ${-h / 2}V${h / 2}Q0 ${h / 2 + 3} -5 ${h / 2}Z`, up ? '#F4E0BD' : '#C89255', 0.7) + (up ? '' : [-1, 0, 1].map(i => stroke(`M-2 ${i * h * 0.24 - 2}l4 4M2 ${i * h * 0.24 - 2}l-4 4`, 0.8)).join(''));
const token = (o: Opts, i: number, team: number, c: boolean) => cut(ellPath(0, 0, 13)) + (team ? stroke(ellPath(0, 0, 11.4), 0.5) + stroke(ellPath(0, 0, 10), 0.5) : stroke(ellPath(0, 0, 10.9), 1.8, c ? C.red : INK))
  + (o.mal === 'car' ? carAt(CAR_IDS[(i * 2 + team) % 10], 15, c, 0.35) : o.mal === 'animal' ? pal(['rabbit', 'bear', 'cat', 'tiger'][i], 0.16, c) : '');
const COUNT: [string, string, number][] = [['도', '1칸', 1], ['개', '2칸', 2], ['걸', '3칸', 3], ['윷', '4칸, 한 번 더', 4], ['모', '5칸, 한 번 더', 0]];

/* ───────── 방패연 ───────── */
const KW = 132, KH = 190, KR = 25;
const KITES: Record<string, {name: string; what: string; art: (c: boolean) => string}> = {
  top: {name: '꼭지연', what: '이마에 둥근 꼭지를 붙인 연이에요.', art: c => shape(ellPath(KW / 2, 33, 21), k(c, C.red), 0.8) + shape(boxPath(0, KH - 34, KW, 34), k(c, '#3E6FC4'), 0.8)},
  half: {name: '반달연', what: '이마에 반달을 붙인 연이에요.', art: c => shape(`M${KW / 2 - 30} 18A30 30 0 0 0 ${KW / 2 + 30} 18Z`, k(c, C.yellow), 0.8) + shape(`M0 ${KH}V${KH - 26}Q${KW / 4} ${KH - 48} ${KW / 2} ${KH - 26}T${KW} ${KH - 26}V${KH}Z`, k(c, '#3DA58A'), 0.8)},
  skirt: {name: '치마연', what: '아래쪽을 치마처럼 여러 색으로 나누어 칠한 연이에요.', art: c => [C.red, C.yellow, '#3E6FC4', '#3DA58A'].map((v, i) => shape(boxPath((i * KW) / 4, 126, KW / 4, KH - 126), k(c, v), 0.8)).join('') + shape(ellPath(KW / 2, 33, 14), k(c, '#23262B'), 0.8)},
  blank: {name: '내가 꾸미는 연', what: '나만의 무늬를 그리고 연의 이름을 지어요.', art: () => ''},
};
const HOLE = ellPath(KW / 2, KH / 2, KR);
const ribs = (sw = 0.5, v = '#A3ABB7') => stroke(`M0 5H${KW}M0 ${KH / 2}H${KW / 2 - KR}M${KW / 2 + KR} ${KH / 2}H${KW}M${KW / 2} 0V${KH / 2 - KR}M${KW / 2} ${KH / 2 + KR}V${KH}` + (() => { const L = Math.hypot(KW, KH), u = KW / L, v2 = KH / L, x = KW / 2, y = KH / 2; return `M0 0L${f(x - u * KR)} ${f(y - v2 * KR)}M${f(x + u * KR)} ${f(y + v2 * KR)}L${KW} ${KH}M${KW} 0L${f(x + u * KR)} ${f(y - v2 * KR)}M${f(x - u * KR)} ${f(y + v2 * KR)}L0 ${KH}`; })(), sw, v);
const kite = (id: string, c: boolean, done: boolean) => (done ? `<path d="${boxPath(0, 0, KW, KH)}${HOLE}" fill="#fff" fill-rule="evenodd"/>` : shape(boxPath(0, 0, KW, KH), '#fff', 0)) + KITES[id].art(c) + ribs(done ? 1.6 : 0.5, done ? '#D8B98A' : '#C2C8D1') + (done ? '' : shape(HOLE, '#C9CED6', 0)) + cut(boxPath(0, 0, KW, KH) + HOLE);

/* ───────── 복주머니 봉투 ───────── */
const EW = 82, EH = 164, SIDE = 48;
const POUCH: Record<string, {name: string; art: (c: boolean) => string}> = {
  bag: {name: '복주머니', art: c => at(EW / 2, 74, shape('M-15 -18C-34 -2 -34 34 0 36C34 34 34 -2 15 -18Z', k(c, C.red), 0.9) + shape('M-15 -18L-20 -33Q-13 -28 -10 -34Q-4 -28 0 -34Q4 -28 10 -34Q13 -28 20 -33L15 -18Z', k(c, C.yellow), 0.9) + stroke('M-17 -18Q0 -12 17 -18', 1.6, c ? '#3E6FC4' : INK) + shape(ellPath(0, 9, 14), k(c, C.yellow), 0.7) + label(0, 15.4, '복', 17))},
  flower: {name: '꽃가지', art: c => at(EW / 2, 74, stroke('M-26 36Q-10 16 -6 -4T14 -38M-7 2Q8 0 20 8M-13 16Q-24 10 -28 -2', 2, c ? '#7A4A2B' : INK) + [[-6, -8, 9], [16, -32, 8], [22, 10, 8], [-27, -8, 7], [-20, 28, 6]].map(([x, y, r]) => [0, 1, 2, 3, 4].map(i => { const p = polar(x, y, r * 0.62, i * 1.2566); return shape(ellPath(p[0], p[1], r * 0.46), k(c, C.pink), 0.6); }).join('') + shape(ellPath(x, y, r * 0.28), k(c, C.yellow), 0.5)).join(''))},
  blank: {name: '내가 그려요', art: () => ''},
};
const SAY: Record<string, string> = {new: '새해 복 많이 받으세요', thanks: '고맙습니다', none: ''};
function envelope(o: Opts, c: boolean, tint = false) {
  const x = SIDE, v = c || tint ? '#FFF1DC' : '#fff';
  const out = `M${x} 40L${x + 8} 0H${x + EW - 8}L${x + EW} 40H${x + EW + SIDE}V${40 + EH}H${x + EW}L${x + EW - 5} ${40 + EH + 18}H${x + 5}L${x} ${40 + EH}H0V40Z`;
  return shape(out, v, 0) + glue(boxPath(0, 40, 14, EH)) + glue(`M${x} ${40 + EH}H${x + EW}l-5 18H${x + 5}Z`) + at(x, 40, POUCH[o.pic].art(c) + (SAY[o.say] ? label(EW / 2, 138, SAY[o.say], 6.6) : '')) + fold(`M${x} 40H${x + EW}V${40 + EH}H${x}Z`) + cut(out);
}
/** 다 접은 앞면. 가로 82, 세로 164 */
const pouch = (o: Opts) => shape(boxPath(0, 0, EW, EH), '#FFF1DC', 1) + POUCH[o.pic].art(true) + (SAY[o.say] ? label(EW / 2, 138, SAY[o.say], 6.6) : '');

/* ───────── 딱지 ───────── */
// 긴 띠(정사각형 세 칸) 두 개를 열십자로 놓고, 양 끝을 세모로 접어 끼워요. 두 겹이 되게 80×120으로 인쇄해 반으로 접어요
export const TW = 40;
/** 띠의 접는 선. 가로 40, 세로 120. 양 끝 칸의 대각선은 나란해요 */
export const TTAK: [Pt, Pt][] = [[[0, TW], [TW, TW]], [[0, 2 * TW], [TW, 2 * TW]], [[0, TW], [TW, 0]], [[0, 3 * TW], [TW, 2 * TW]]];
const TP: Record<string, [Pattern, Pattern]> = {animal: ['dots', 'zig'], car: ['lines', 'check'], star: ['cross', 'waves']};
function ttakStrip(p: Pattern, bg: string, c: boolean) {
  const t = pattern(p, 8, k(c, bg), c ? INK : '#9AA2AE', 0.5);
  const l = TTAK.map(([a, b]) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${2 * TW - a[0]} ${a[1]}L${2 * TW - b[0]} ${b[1]}`).join('');
  return t.def + shape(boxPath(0, 0, 2 * TW, 3 * TW), t.url, 0) + stroke(l, 1.8, '#fff') + fold(l) + stroke(`M${TW} 0V${3 * TW}`, 2, '#fff') + fold(`M${TW} 0V${3 * TW}`, 0.9) + cut(boxPath(0, 0, 2 * TW, 3 * TW));
}
const badge = (o: Opts, i: number, c: boolean) => (o.pic === 'car' ? carAt(CAR_IDS[i * 2], 23, c, 0.4) : o.pic === 'animal' ? pal(['tiger', 'rabbit', 'bear', 'fox', 'panda'][i], 0.28, c) : shape(star(11, [5, 6, 8, 7, 4][i], [0.45, 0.6, 0.7, 0.5, 0.4][i]), k(c, [C.yellow, C.pink, C.sky, C.orange, C.green][i]), 0.6));
/** 다 접은 딱지. 가운데가 0,0, 한 변 40 */
function ttakji(o: Opts, i: number, sticker = true) {
  const h = TW / 2, v = [C.red, C.yellow, C.sky, C.green];
  return [0, 1, 2, 3].map(q => `<g transform="rotate(${q * 90})">${shape(poly([[-h, -h], [h, -h], [-h, h]]), v[(q % 2) + (i % 2) * 2], 0.7)}</g>`).join('') + clip(poly([[-h, -h], [0, 0], [-h, h]]), shape(poly([[-h, -h], [h, -h], [-h, h]]), v[(i % 2) * 2], 0.7)) + stroke(boxPath(-h, -h, TW, TW), 0.9) + (sticker ? shape(boxPath(-13, -13, 26, 26), '#fff', 0.6) + g('scale(.9)', badge(o, i, true)) : '');
}

/* ───────── 종이비행기 ───────── */
const AW = 170, AH = 240;
/** 가운데 위에서 뻗는 접는 선의 각도(도). 접을 때마다 꼭 절반이 돼요 */
export const PLANE = [45, 22.5, 11.25];
const ray = (deg: number, dir: number) => { const a = (deg * Math.PI) / 180, t = Math.min(AW / 2 / Math.sin(a), AH / Math.cos(a)); return [AW / 2 + dir * t * Math.sin(a), t * Math.cos(a)] as Pt; };
const PLANES: Record<string, {name: string; art: (c: boolean) => string}> = {
  star: {name: '별', art: c => [[24, 40, 9], [146, 40, 9], [22, 112, 12], [148, 112, 12], [40, 160, 7], [130, 160, 7], [24, 206, 13], [146, 206, 13]].map(([x, y, r], i) => shape(star(r), k(c, [C.yellow, C.red, C.blue, C.green][i >> 1]), 0.7).replace('<path', `<path transform="translate(${x} ${y})"`)).join('')},
  stripe: {name: '줄무늬', art: c => [96, 116, 136, 196, 216].map((y, i) => shape(boxPath(0, y, 30, 12), k(c, [C.red, C.yellow, C.blue, C.orange, C.teal][i]), 0.6) + shape(boxPath(AW - 30, y, 30, 12), k(c, [C.red, C.yellow, C.blue, C.orange, C.teal][i]), 0.6)).join('')},
  blank: {name: '내가 꾸며요', art: () => ''},
};
const planeSheet = (id: string, c: boolean) => shape(boxPath(0, 0, AW, AH), '#fff', 0) + PLANES[id].art(c) + fold(`M${AW / 2} 0V${AH}` + PLANE.flatMap(d => [-1, 1].map(s => { const p = ray(d, s); return `M${AW / 2} 0L${f(p[0])} ${f(p[1])}`; })).join('')) + PLANE.map((d, i) => { const p = ray(d, -1), t = [0.5, 0.36, 0.7][i], x = AW / 2 + (p[0] - AW / 2) * t, y = p[1] * t; return shape(ellPath(x, y, 4), '#fff', 0.6) + label(x, y + 1.9, String(i + 1), 5.4); }).join('') + cut(boxPath(0, 0, AW, AH));
/** 날고 있는 비행기. 코가 오른쪽 위 */
const plane3d = (v = C.sky, w = C.yellow) => shape('M46 -26L-34 -4L-22 6Z', v, 0.8) + shape('M46 -26L-22 6L-19 18Z', '#DDE6F0', 0.8) + shape('M46 -26L-19 18L-12 8Z', '#B9C7D8', 0.8) + shape('M46 -26L-12 8L18 22Z', v, 0.8) + shape(star(4), w, 0.5).replace('<path', '<path transform="translate(8 6)"') + shape(star(3), w, 0.5).replace('<path', '<path transform="translate(-14 -4)"');
const target = (c: boolean) => [[82, C.sky, '1'], [58, C.green, '3'], [36, C.yellow, '5'], [16, C.red, '10']].map(([r, v]) => shape(ellPath(95, 84, +r), k(c, String(v)), 0.9)).join('') + [[95, 87, '10', 9], [95, 58, '5', 9], [95, 36, '3', 9], [95, 13, '1', 9]].map(([x, y, t, z]) => label(+x, +y, String(t), +z)).join('');

/* ───────── 손목시계 ───────── */
const BAND = 'M-90 -10H-16.16A19 19 0 0 1 16.16 -10H90V10H16.16A19 19 0 0 1 -16.16 10H-90Z';
const face = (c: boolean, hand?: [number, number]) => shape(ellPath(0, 0, 15.5), k(c, '#FFFDF5'), 0.8) + Array.from({length: 12}, (_, i) => { const p = polar(0, 0, 12.2, ((i + 1) * Math.PI) / 6); return label(p[0], p[1] + 1.3, String(i + 1), 3.7); }).join('') + dot(0, 0, 1) + (hand ? [[7, hand[0], 1.5], [9.4, hand[1], 0.9]].map(([r, a, w]) => { const p = polar(0, 0, r, a); return stroke(`M0 0L${f(p[0])} ${f(p[1])}`, w); }).join('') : '');
const DIALS: Record<string, [string, (i: number, c: boolean) => string]> = {
  clock: ['시계', (i, c) => face(c, c ? [((i * 2 + 3) * Math.PI) / 6, 0] : undefined)],
  car: ['자동차', (i, c) => shape(ellPath(0, 0, 15.5), k(c, '#EAF4FB'), 0.8) + stroke('M-14 7H14', 0.6, GUIDE) + at(-12.5, 6.5, car(CAR_IDS[(i * 2) % 10], 25, {color: c, sw: 0.4}))],
  animal: ['동물', (i, c) => shape(ellPath(0, 0, 15.5), k(c, C.cream), 0.8) + pal(['rabbit', 'bear', 'cat', 'fox', 'panda'][i], 0.29, c)],
  blank: ['내가 그려요', () => stroke(ellPath(0, 0, 15.5), 0.8)],
};
const BANDS: Pattern[] = ['dots', 'zig', 'lines', 'rings', 'waves'];
function watch(set: string, i: number, c: boolean, tab = true) {
  const v = [C.yellow, C.sky, C.pink, C.green, C.orange][i], t = pattern(BANDS[i], 7, k(c, v), INK, 0.5);
  return t.def + shape(BAND, k(c, v), 0) + shape(boxPath(-74, -10, 50, 20) + boxPath(24, -10, 66, 20), t.url, 0) + (tab ? glue(boxPath(-90, -10, 16, 20)) + label(-82, 1.5, '풀', 4.2, {fill: GUIDE, weight: 500}) : '') + DIALS[set][1](i, c) + cut(BAND);
}

/* ───────── 모빌 ───────── */
const BRIGHTS = [C.red, C.yellow, C.blue, C.green, C.pink, C.sky];
type Hang = [string, (c: boolean) => string, number]; // 바깥 모양, 안쪽 그림, 위 끝의 y
const cloud = 'M-24 12C-36 12 -36 -6 -23 -7C-22 -22 -1 -24 5 -11C15 -18 27 -9 24 -1C35 1 33 12 25 12Z';
const HANG: Record<string, {name: string; items: Hang[]}> = {
  space: {name: '우주', items: [
    [star(30), c => shape(star(30), k(c, C.yellow), 0.8) + dot(-6, 2, 1.6) + dot(6, 2, 1.6) + stroke('M-5 7Q0 12 5 7', 1), -30],
    ['M8 -28A28 28 0 1 0 20 20A23 23 0 0 1 8 -28Z', c => shape('M8 -28A28 28 0 1 0 20 20A23 23 0 0 1 8 -28Z', k(c, '#FBE08A'), 0.8) + stroke(ellPath(-14, 4, 3.4) + ellPath(-8, 16, 2.4) + ellPath(-19, -9, 2), 0.7), -28],
    [ellPath(0, 0, 21) + ellPath(0, 0, 36, 8, -16), c => shape(ellPath(0, 0, 36, 8, -16), k(c, C.pink), 0.8) + shape(ellPath(0, 0, 21), k(c, C.orange), 0.8) + stroke('M-20 -6Q0 -12 19 -10M-20 7Q0 4 20 5', 0.8) + shape('M-34.6 9.9A36 8 -16 0 0 34.6 -9.9A32 5 -16 0 1 -34.6 9.9Z', k(c, C.pink), 0.8), -21],
    ['M0 -34C13 -22 15 -4 13 12L24 24V32H-24V24L-13 12C-15 -4 -13 -22 0 -34Z', c => shape('M13 8L24 24V32L11 24ZM-13 8L-24 24V32L-11 24Z', k(c, C.red), 0.8) + shape('M0 -34C13 -22 15 -4 12 24H-12C-15 -4 -13 -22 0 -34Z', k(c, '#F5F6F8'), 0.8) + shape('M0 -34C6 -28 10 -22 11.5 -16H-11.5C-10 -22 -6 -28 0 -34Z', k(c, C.red), 0.8) + shape(ellPath(0, -3, 6), k(c, C.sky), 0.8) + shape('M-7 24H7L0 32Z', k(c, C.orange), 0.8), -34],
    [ellPath(0, 0, 26), c => shape(ellPath(0, 0, 26), k(c, '#6FB6EC'), 0.8) + shape('M-16 -16Q-6 -24 2 -18Q8 -10 -2 -6Q-6 4 -14 0Q-22 -6 -16 -16ZM6 4Q16 -4 22 4Q20 16 10 18Q2 12 6 4Z', k(c, C.green), 0.7), -26],
    ['M-32 4Q-20 -6 -14 -7A14 14 0 0 1 14 -7Q20 -6 32 4Q20 14 0 14T-32 4Z', c => shape('M-14 -5A14 14 0 0 1 14 -5Z', k(c, C.sky), 0.8) + shape('M-32 4Q-16 -7 0 -7T32 4Q20 14 0 14T-32 4Z', k(c, C.purple), 0.8) + [-18, -6, 6, 18].map(x => shape(ellPath(x, 4, 2.6), k(c, C.yellow), 0.6)).join(''), -20]]},
  sea: {name: '바다', items: [
    ['M-30 0Q-12 -24 14 -4L30 -16V18L14 5Q-12 24 -30 0Z', c => shape('M-30 0Q-12 -24 14 -4L30 -16V18L14 5Q-12 24 -30 0Z', k(c, C.orange), 0.8) + stroke('M-14 -11Q-7 0 -14 11', 0.8) + dot(-20, -2, 1.8) + stroke('M-3 -4q3 4 0 8M5 -3q3 3 0 6', 0.7), -13],
    ['M-32 6C-32 -20 8 -24 18 2L22 -8L32 -14L30 2Q24 20 -4 20Q-32 20 -32 6Z', c => shape('M-32 6C-32 -20 8 -24 18 2L22 -8L32 -14L30 2Q24 20 -4 20Q-32 20 -32 6Z', k(c, C.blue), 0.8) + shape('M-31 10Q-12 16 8 12Q2 20 -4 20Q-28 20 -31 10Z', k(c, '#EAF4FB'), 0.7) + dot(-20, 2, 1.8), -16],
    [star(29, 5, 0.55), c => shape(star(29, 5, 0.55), k(c, C.pink), 0.8) + [0, 1, 2, 3, 4].map(i => { const p = polar(0, 0, 17, i * 1.2566); return shape(ellPath(p[0], p[1], 2.2), k(c, '#fff'), 0.6); }).join('') + dot(-5, 0, 1.6) + dot(5, 0, 1.6) + stroke('M-4 5Q0 9 4 5', 1), -29],
    ['M-20 -4A20 20 0 0 1 20 -4V20Q17 28 13 20Q10 14 7 22Q0 32 -7 22Q-10 14 -13 20Q-17 28 -20 20Z', c => shape('M-20 -4A20 20 0 0 1 20 -4V20Q17 28 13 20Q10 14 7 22Q0 32 -7 22Q-10 14 -13 20Q-17 28 -20 20Z', k(c, C.purple), 0.8) + dot(-7, -4, 2) + dot(7, -4, 2) + stroke('M-5 4Q0 9 5 4', 1), -24],
    ['M0 24L-26 6Q-28 -16 -10 -20Q0 -28 10 -20Q28 -16 26 6Z', c => shape('M0 24L-26 6Q-28 -16 -10 -20Q0 -28 10 -20Q28 -16 26 6Z', k(c, C.yellow), 0.8) + stroke('M0 24L-17 -14M0 24L-6 -21M0 24L6 -21M0 24L17 -14', 0.8), -23],
    [ellPath(-4, 0, 22, 16) + ellPath(24, -4, 9, 8) + ellPath(-18, 16, 6, 5) + ellPath(10, 16, 6, 5), c => shape(ellPath(24, -4, 9, 8) + ellPath(-18, 16, 6, 5) + ellPath(10, 16, 6, 5), k(c, '#9BD38A'), 0.8) + shape(ellPath(-4, 0, 22, 16), k(c, C.green), 0.8) + stroke('M-4 -9L6 -3V5L-4 10L-14 5V-3ZM-4 -9V-16M6 -3L15 -8M6 5L14 9M-4 10V16M-14 5L-22 9M-14 -3L-23 -8', 0.7) + dot(26, -6, 1.5), -16]]},
  car: {name: '자동차', items: []},
  blank: {name: '빈 모양', items: [ellPath(0, 0, 27), star(31), boxPath(-23, -23, 46, 46), poly([[0, -29], [31, 23], [-31, 23]]), 'M0 26C-40 0 -26 -28 0 -11C26 -28 40 0 0 26Z', cloud].map((d, i): Hang => [d, c => shape(d, k(c, BRIGHTS[i]), 0.8), [-27, -31, -23, -29, -13, -19][i]])},
};
const HCAR = CAR_IDS.slice(0, 6);
/** 매다는 조각 하나. 위에 구멍 뚫는 고리가 있어요 */
function hang(set: string, i: number, c: boolean, edge = true) {
  const tabAt = (y: number) => edge ? shape(ellPath(0, y - 3, 1.5), '#C9CED6', 0.5) : '';
  if (set === 'car') { const id = HCAR[i], w = Math.min(62, (32 * CARS[id].L) / CARS[id].H), h = (w * CARS[id].H) / CARS[id].L, x = tabX(id) * w, y = h / 2 - h; return (edge ? shape(ellPath(x - w / 2, y - 1, 6), '#fff', 0.9) + at(-w / 2, h / 2, outline(id, w, 2.5, 0.9)) + shape(ellPath(x - w / 2, y - 1, 5.5), '#fff', 0, 'none') : '') + at(-w / 2, h / 2, car(id, w, {color: c, sw: 0.5})) + g(`translate(${f(x - w / 2)} 0)`, tabAt(y)); }
  const [d, art, top] = HANG[set].items[i];
  return (edge ? ringed(d + ellPath(0, top - 2, 3.4), 1, '') : '') + art(c) + tabAt(top);
}
/** 지붕에서 가장 높은 곳의 자리(0~1) */
function tabX(id: string) { const p = [...CARS[id].body[0].matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]), y = Math.min(...p.map(q => q[1])), t = p.filter(q => q[1] < y + 3).map(q => q[0]); return (Math.min(...t) + Math.max(...t)) / 2 / CARS[id].L; }
const topY = (set: string, i: number) => { if (set !== 'car') return HANG[set].items[i][2]; const q = CARS[HCAR[i]], w = Math.min(62, (32 * q.L) / q.H); return (-w * q.H) / q.L / 2; };
/** 다 만든 모빌. 가운데 위가 0,0, 너비 84, 높이 88 */
function mobile(set: string) {
  const bar = (x: number, y: number, w: number) => stroke(`M${x - w / 2} ${y}H${x + w / 2}`, 2.4, '#C89255', 'stroke-linecap="round"'), th = (x: number, y1: number, y2: number) => stroke(`M${x} ${y1}V${y2}`, 0.5, GUIDE), p = (x: number, y: number, i: number, s = 0.3) => at(x, y - topY(set, i) * s, hang(set, i, true, false), s);
  return th(0, 0, 12) + th(-28, 12, 30) + th(28, 12, 30) + bar(0, 12, 60) + th(0, 12, 30) + p(0, 30, 0, 0.36) + bar(-28, 30, 28) + bar(28, 30, 28) + th(-40, 30, 46) + th(-17, 30, 62) + th(17, 30, 62) + th(40, 30, 46) + p(-40, 46, 1) + p(-17, 62, 2) + p(17, 62, 3) + p(40, 46, 4);
}

/* ───────── 미로 ───────── */
export const MAZE: Record<string, [number, number]> = {easy: [6, 7], mid: [10, 11], hard: [15, 17]};
/** 어디로 가도 길이 하나뿐인 미로. open[칸]에는 뚫린 이웃 칸이 들어 있어요 */
export function maze(level: string, seed: number) {
  const [W, H] = MAZE[level], r = rng(seed * 53 + W), open: number[][] = Array.from({length: W * H}, () => []), seen = new Set([0]), st = [0];
  const near = (c: number) => { const x = c % W, y = Math.floor(c / W); return [x > 0 && c - 1, x < W - 1 && c + 1, y > 0 && c - W, y < H - 1 && c + W].filter((n): n is number => n !== false); };
  while (st.length) { const c = st[st.length - 1], n = shuffle(r, near(c).filter(q => !seen.has(q)))[0]; if (n === undefined) st.pop(); else { open[c].push(n); open[n].push(c); seen.add(n); st.push(n); } }
  const from = new Map([[0, -1]]), q = [0]; for (const c of q) for (const n of open[c]) if (!from.has(n)) { from.set(n, c); q.push(n); }
  const path: number[] = []; for (let c = W * H - 1; c >= 0; c = from.get(c)!) path.unshift(c);
  return {W, H, open, path};
}
const GO: Record<string, {name: string; a: (c: boolean) => string; b: (c: boolean) => string; say: string}> = {
  car: {name: '자동차가 집으로', a: c => carAt('casper', 24, c), b: c => shape('M-9 0V9H9V0', k(c, C.cream), 0.7) + shape('M-12 0L0 -10L12 0Z', k(c, C.red), 0.7) + shape(boxPath(-2.5, 3, 5, 6), k(c, C.brown), 0.6), say: '자동차를 집까지 데려다주세요.'},
  rabbit: {name: '토끼가 당근으로', a: c => at(0, 3, animal('rabbit', {color: c, sw: 1.8}), 0.17), b: c => shape('M0 10C-6 2 -6 -4 0 -5C6 -4 6 2 0 10Z', k(c, C.orange), 0.7) + shape('M0 -5Q-7 -8 -6 -12Q-1 -11 0 -5Q1 -11 6 -12Q7 -8 0 -5Z', k(c, C.green), 0.6), say: '토끼가 당근을 찾게 도와주세요.'},
  cat: {name: '고양이가 물고기로', a: c => at(0, 1, animal('cat', {color: c, sw: 1.8}), 0.24), b: c => shape('M-11 0Q-3 -9 6 -1L12 -6V7L6 2Q-3 9 -11 0Z', k(c, C.blue), 0.7) + dot(-6, -1, 1), say: '고양이가 물고기를 찾게 도와주세요.'},
};
function mazeArt(o: Opts, c: boolean, way = 0) {
  const m = maze(o.level, +o.seed), s = Math.min(186 / m.W, 196 / m.H), X = (190 - s * m.W) / 2, Y = 26, P = (n: number): Pt => [X + ((n % m.W) + 0.5) * s, Y + (Math.floor(n / m.W) + 0.5) * s];
  let d = '';
  for (let n = 0; n < m.W * m.H; n++) { const x = X + (n % m.W) * s, y = Y + Math.floor(n / m.W) * s; if (n % m.W < m.W - 1 && !m.open[n].includes(n + 1)) d += `M${f(x + s)} ${f(y)}v${f(s)}`; if (n < m.W * (m.H - 1) && !m.open[n].includes(n + m.W)) d += `M${f(x)} ${f(y + s)}h${f(s)}`; }
  const B = Y + s * m.H, R = X + s * m.W;
  const p = m.path.slice(0, Math.ceil(m.path.length * way)).map(P);
  return shape(boxPath(X, Y, s * m.W, s * m.H), c ? '#F3F8EA' : '#fff', 0) + (p.length > 1 ? stroke(poly([[X + s / 2, Y - 4], ...p, ...(way === 1 ? [[R - s / 2, B + 4] as Pt] : [])], false), Math.min(5, s * 0.24), C.red) : '') + stroke(d + `M${f(X + s)} ${Y}H${f(R)}V${f(B)}M${f(R - s)} ${f(B)}H${f(X)}V${Y}`, 1.5, '#3E4653') + at(X + s / 2 + 18, 13, GO[o.who].a(c)) + arrow(X + s / 2, 9, X + s / 2, 22) + at(R - Math.max(s / 2, 12), B + 14, GO[o.who].b(c));
}

export const FOLK: Activity[] = [
  {
    id: 'yut', name: '우리 반 윷놀이', kind: 'make', grades: [1, 3, 5], minutes: 60,
    intro: '윷판, 윷, 말을 직접 꾸며 온 가족이 함께 놀아요.',
    materials: ['학습지 2장 (윷은 두꺼운 종이)', '색연필', '가위', '풀', '자'], standards: ['4미01-04', '4미02-04', '6미02-05'],
    options: [{id: 'mal', label: '말 그림', choices: [['animal', '동물'], ['car', '자동차'], ['blank', '내가 그려요']]}],
    example: o => at(7, 6, yutBoard(true), 0.36) + [true, true, false, true].map((u, i) => at(79 + (i % 2) * 13, 22 + (i >> 1) * 36, thrown(u, 32), 0.8, [-12, 10, 16, -8][i])).join('') + [0, 1, 2].map(i => at(20 + i * 24, 88, token(o, i, i % 2, true), 0.72)).join(''),
    sheets: o => [{title: '윷판', note: '점은 모두 29개예요. 네 빈자리에는 우리 가족이나 우리 반을 나타내는 그림을 그려요.', body: at(13, 13, yutBoard(false)) + COUNT.map(([n, t, up], i) => at(6 + i * 38, 200, [0, 1, 2, 3].map(j => at(3 + j * 7, 14, thrown(j < up, 24).replace(/#F4E0BD/g, '#fff').replace(/#C89255/g, '#DDE1E7'), 0.62)).join('') + label(13.5, 32, n, 7) + small(13.5, 39.5, t, 4, 'middle'))).join('')},
      {title: '윷과 말', note: '윷은 두 점선에서 접고 둥글게 말아 풀칠 칸에 붙여요. X 무늬가 있는 면이 볼록해지게 해 주세요.', body: [0, 1, 2, 3].map(i => at((i % 2) * 73, 2 + (i >> 1) * 118, yutStick(false, i === 0))).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => at(170, 16 + i * 29.4, token(o, i % 4, i >> 2, false))).join('') + legend(20, 243, ['cut', 'fold', 'glue'])}],
    steps: [
      {text: '윷판의 큰 점과 빈자리를 꾸며요.', art: () => at(16, 4, yutBoard(true), 0.29)},
      {text: '윷을 오려 점선에서 접고, X 무늬 면을 볼록하게 말아 붙여요.', art: () => at(6, 8, yutStick(true, false), 0.36) + arrow(34, 28, 44, 28) + at(60, 28, shape('M-9 16V-16Q0 -26 9 -16V16Q0 6 -9 16Z', '#C89255', 0.8) + shape('M-9 16Q0 6 9 16Z', '#F4E0BD', 0.8) + [-10, -2].map(y => stroke(`M-3 ${y - 3}l6 6M3 ${y - 3}l-6 6`, 1)).join(''))},
      {text: '말을 오려 편을 나눠요. 테두리 모양이 같으면 한편이에요.', art: o => [0, 1].map(t => [0, 1].map(i => at(16 + i * 18 + t * 30, t ? 40 : 17, token(o, i, t, true), 0.62)).join('')).join('')},
      {text: '윷을 던져 나온 만큼 말을 옮겨요. 윷이나 모는 한 번 더 던져요.', art: o => [true, false, true, false].map((u, i) => at(8 + i * 12, 24, thrown(u, 26), 0.8, [-10, 7, -6, 10][i])).join('') + label(27, 50, '개! 두 칸', 5.4) + stroke('M56 46V10', 0.8) + [46, 34, 22, 10].map((y, i) => shape(ellPath(56, y, i ? 3.6 : 5), i ? '#FFF1DC' : C.yellow, 0.7)).join('') + at(66, 22, token(o, 0, 0, true), 0.5) + arrow(68, 40, 68, 32)},
    ],
    mine: '우리 반만의 규칙을 하나 만들어 보세요. ‘꽃 칸에 서면 노래 부르기’처럼 빈자리를 쓰면 재미있어요.',
    guide: {
      goal: '설과 정월 대보름에 즐기던 윷놀이의 짜임을 알고, 놀이 도구를 우리 이야기로 꾸며요.',
      flow: [['7분', '윷놀이를 해 본 경험과 도·개·걸·윷·모의 이름을 이야기해요.'], ['18분', '윷판과 말을 꾸며요.'], ['15분', '윷을 접어 붙이고 던져 봐요.'], ['20분', '모둠끼리 규칙을 정해 놀아요.']],
      ask: ['윷판의 점은 왜 네 방향으로 이어져 있을까요?', '도와 개, 걸, 윷, 모는 어떤 동물을 뜻한다고 할까요?', '윷을 어떻게 꾸미면 우리 모둠 것인 줄 알 수 있을까요?'],
      easier: '윷판과 말만 만들고, 윷은 교실에 있는 나무 윷을 써요.', harder: '윷을 100번 던져 무엇이 자주 나오는지 표로 정리해 봐요.',
      look: '약속된 모양은 지키면서 자기 생각을 담아 꾸미는지, 규칙을 함께 정하는지 살펴봐요.', home: '도는 돼지, 개는 개, 걸은 양, 윷은 소, 모는 말을 뜻한다고 전해져요. 종이 윷은 가벼우니 담요 위에서 던지면 좋아요.',
    },
  },
  {
    id: 'kite', name: '방패연 꾸미기', kind: 'make', grades: [3, 5], minutes: 50,
    intro: '가운데에 구멍이 있는 우리나라 연을 꾸며 걸어요.',
    materials: ['학습지 1장', '색연필이나 물감', '가위', '얇은 빨대나 나무 꼬치 5개', '셀로판테이프', '실'], standards: ['4미01-04', '4미02-03', '6미03-01'], safety: '나무 꼬치를 쓸 때는 뾰족한 끝을 어른이 먼저 잘라 주세요.',
    options: [{id: 'kite', label: '연의 종류', choices: Object.entries(KITES).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => stroke('M54 0V12', 0.7, GUIDE) + `<g transform="translate(21 8) rotate(6 29 42)">${g('scale(.44)', kite(o.kite, true, true))}</g>`,
    sheets: o => [{title: `방패연 꾸미기 · ${KITES[o.kite].name}`, note: '연한 회색 선은 뒷면에 살을 붙일 자리예요. 색칠한 다음 바깥과 가운데 구멍을 오려요.', body: at(29, 4, kite(o.kite, false, false)) + legend(62, 203, ['cut', 'waste']) + shape(boxPath(0, 211, 190, 30), '#fff', 0.5) + label(6, 221, KITES[o.kite].name, 5.4, {anchor: 'start'}) + label(6, 231, KITES[o.kite].what, 5, {anchor: 'start', weight: 500})}],
    steps: [
      {text: '이마와 아래쪽의 무늬를 진하게 칠해요.', art: o => at(24, 4, kite(o.kite, true, false), 0.25) + crayon(62, 14, C.red, 140, 0.8)},
      {text: '바깥을 오리고, 반으로 살짝 접어 가운데 구멍을 오려 내요.', art: o => at(24, 4, kite(o.kite, true, false), 0.25) + scissors(64, 30, 180, 0.8)},
      {text: '뒷면에 살 다섯 개를 테이프로 붙여요.', art: () => at(24, 4, shape(boxPath(0, 0, KW, KH), '#fff', 3) + shape(HOLE, '#F4F6F9', 3) + stroke(`M0 6H${KW}M0 ${KH / 2}H${KW}M${KW / 2} 0V${KH}M0 0L${KW} ${KH}M${KW} 0L0 ${KH}`, 5, '#D8B98A') + [[10, 6], [122, 6], [66, 176], [10, 95], [122, 95]].map(([x, y]) => shape(boxPath(x - 8, y - 5, 16, 10), '#DCE9F5', 1.4)).join(''), 0.25)},
      {text: '가운데 살에 실을 묶어 창가나 천장에 걸어요.', art: o => stroke('M40 0V24', 0.6, GUIDE) + at(26, 8, kite(o.kite, true, true), 0.22)},
    ],
    mine: '이름을 새로 지어 보세요. 무늬를 보고 친구가 이름을 맞힐 수 있을까요?',
    guide: {
      goal: '우리나라 방패연의 모양과 무늬를 알고, 멀리서도 눈에 띄는 색과 무늬를 디자인해요.',
      flow: [['8분', '연 사진을 보며 무늬와 이름을 짝지어요.'], ['20분', '무늬를 정해 칠해요.'], ['15분', '오리고 살을 붙여요.'], ['7분', '멀리 걸어 두고 가장 잘 보이는 연을 찾아요.']],
      ask: ['가운데 구멍은 왜 있을까요?', '하늘에 떠 있을 때 잘 보이려면 어떤 색이 좋을까요?', '무늬의 자리에 따라 이름이 달라지는 까닭은 무엇일까요?'],
      easier: '살을 붙이지 않고 두꺼운 종이에 인쇄해 벽에 붙여요.', harder: '여러 나라의 연을 찾아 모양과 쓰임을 견주어요.',
      look: '큰 색면과 무늬로 또렷하게 나타내는지, 우리 연의 특징을 설명하는지 살펴봐요.', home: '이 도안은 꾸며서 걸어 두는 작은 연이에요. 날리는 연은 한지와 대나무로 더 크고 가볍게 만들어요.',
    },
  },
  {
    id: 'pouch', name: '복주머니 봉투', kind: 'make', grades: [1, 3, 5], minutes: 30,
    intro: '마음을 담아 건네는 봉투를 직접 접어요.',
    materials: ['학습지 1장', '색연필', '가위', '풀'], standards: ['4미01-04', '4미02-04'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(POUCH).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'say', label: '글', choices: [['new', '새해 복 많이 받으세요'], ['thanks', '고맙습니다'], ['none', '없어요']]}],
    example: o => at(62, 12, pouch(o), 0.42, 9) + at(12, 14, pouch({...o, pic: o.pic === 'flower' ? 'bag' : 'flower'}), 0.42, -7),
    sheets: o => [{title: '복주머니 봉투', note: '바깥을 오리고 점선에서 뒤로 접어요. 지폐나 편지가 들어가는 크기예요.', body: at(6, 6, envelope(o, false)) + label(13, 134, '풀', 5, {fill: GUIDE, weight: 500}) + label(95, 222, '풀', 5, {fill: GUIDE, weight: 500}) + legend(48, 240, ['cut', 'fold', 'glue'])}],
    steps: [
      {text: '앞면을 색칠하고 바깥 선을 오려요.', art: o => at(13, 2, envelope(o, true), 0.235) + scissors(66, 42, 180, 0.6)},
      {text: '점선을 모두 뒤로 접었다 펴요. 아래 날개를 먼저 접어 올려요.', art: () => at(40, 28, g('scale(.23) translate(-89 -111)', shape(`M48 40H130V204H48Z`, '#FFF8EC', 3) + shape('M0 40H48V204H0ZM130 40H178V204H130ZM56 0H122L130 40H48Z', '#FFF8EC', 3) + shape('M48 204L53 186H125L130 204Z', '#E3E6EB', 3))) + arrow(52, 52, 52, 44)},
      {text: '왼쪽을 접고, 회색 칸에 풀칠해 오른쪽을 덮어 붙여요.', art: () => at(40, 28, g('scale(.23) translate(-89 -111)', shape('M56 0H122L130 40H48Z', '#FFF8EC', 3) + shape(boxPath(48, 40, 82, 164), '#FFF8EC', 3) + shape(boxPath(48, 40, 48, 164), '#FFF1DC', 3) + shape(boxPath(82, 40, 14, 164), '#E3E6EB', 3) + shape(boxPath(130, 40, 48, 164), '#FFF8EC', 3))) + arrow(66, 18, 46, 18, -0.3)},
      {text: '짧은 편지를 넣고 위 뚜껑을 덮어요.', art: o => at(30, 8, shape(boxPath(3, -22, 76, 60), '#fff', 2) + stroke('M12 -10H70M12 0H60', 2, '#AEB6C2') + pouch(o), 0.25) + arrow(60, 6, 48, 6)},
    ],
    mine: '봉투 안에 넣을 ‘말로 하는 선물’을 적어 보세요. ‘어깨 주무르기 10분’도 좋아요.',
    guide: {
      goal: '봉투의 쓰임에 어울리는 그림과 글을 정하고, 전개도를 접어 생활에 쓰는 물건을 만들어요.',
      flow: [['5분', '누구에게 어떤 마음을 전할지 정해요.'], ['10분', '앞면을 꾸며요.'], ['10분', '오리고 접어 붙여요.'], ['5분', '짧은 글을 써서 넣어요.']],
      ask: ['복주머니에는 어떤 마음이 담겨 있을까요?', '받는 사람이 좋아하는 색은 무엇인가요?', '글자를 어디에 쓰면 잘 보일까요?'],
      easier: '오리는 일은 어른이 돕고, 아이는 색칠과 접기를 해요.', harder: '빈 봉투로 받는 사람에게 꼭 맞는 무늬를 디자인해요.',
      look: '쓰임과 받는 사람을 생각하며 꾸미는지, 접는 순서를 지키는지 살펴봐요.', home: '설날뿐 아니라 어버이날, 스승의 날에도 쓸 수 있어요. 글을 ‘고맙습니다’로 바꿔 보세요.',
    },
  },
  {
    id: 'ttak', name: '딱지 접기', kind: 'make', grades: [1, 3], minutes: 30,
    intro: '종이띠 두 개를 끼워 튼튼한 딱지를 접어요.',
    materials: ['학습지 1장 (딱지 두 개)', '색연필', '가위', '풀'], standards: ['4미02-02', '4미01-04'], safety: '딱지를 칠 때는 옆 사람과 두 걸음 떨어져요.',
    options: [{id: 'pic', label: '붙일 그림', choices: [['animal', '동물'], ['car', '자동차'], ['star', '별']]}],
    example: o => at(34, 34, ttakji(o, 0), 1.35, -10) + at(68, 70, ttakji(o, 1), 1.2, 12),
    sheets: o => [{title: '딱지 접기 (두 개)', note: '같은 무늬 띠와 다른 무늬 띠를 하나씩 쓰면 딱지 하나가 돼요.', body: [0, 1, 2, 3].map(i => at((i % 2) * 80, (i >> 1) * 120, ttakStrip(TP[o.pic][i % 2], '#fff', false))).join('') + [0, 1, 2, 3, 4].map(i => at(176.5, 14 + i * 42, cut(boxPath(-13, -13, 26, 26)) + g('scale(.9)', badge(o, i, false)))).join('') + small(176.5, 218, '딱지에', 4, 'middle') + small(176.5, 224, '붙여요', 4, 'middle') + legend(62, 247.5, ['cut', 'fold'])}],
    steps: [
      {text: '색칠해 오린 띠를 가운데 긴 점선에서 반으로 접어요.', art: o => at(6, 8, ttakStrip(TP[o.pic][0], C.red, true), 0.33) + arrow(36, 28, 48, 28) + at(54, 8, clip(boxPath(-1, -1, TW + 1, 3 * TW + 2), ttakStrip(TP[o.pic][0], C.red, true)) + cut(`M${TW} 0V${3 * TW}`), 0.33)},
      {text: '양 끝을 빗금 점선에서 세모로 접어요. 두 띠를 똑같이 접어요.', art: () => at(40, 28, shape(poly([[-24, -8], [8, -8], [24, 8], [-8, 8]]), C.red, 0.8) + stroke('M-8 -8V8M8 -8V8', 0.5, '#fff')) + arrow(12, 12, 20, 18, -0.2) + arrow(68, 44, 60, 38, -0.2)},
      {text: '두 띠를 열십자로 겹쳐 놓아요.', art: () => at(40, 28, shape(poly([[-24, -8], [8, -8], [24, 8], [-8, 8]]), C.red, 0.8) + `<g transform="rotate(90)">${shape(poly([[-24, -8], [8, -8], [24, 8], [-8, 8]]), C.yellow, 0.8)}</g>`)},
      {text: '세모를 차례로 가운데로 접고, 마지막 세모는 첫 세모 밑에 끼워요.', art: o => at(26, 28, ttakji(o, 0, false), 0.85) + arrow(52, 10, 40, 18, -0.2) + at(64, 34, ttakji(o, 0), 0.5)},
    ],
    mine: '붙일 그림 대신 내 이름의 첫 글자를 멋지게 그려 ‘내 딱지’ 표시를 만들어 보세요.',
    guide: {
      goal: '두 띠가 서로 맞물리는 짜임을 이해하고, 놀이에 쓰는 물건을 나답게 꾸며요.',
      flow: [['5분', '딱지놀이 방법을 이야기하고 완성품을 풀어 봐요.'], ['8분', '띠와 그림을 색칠해요.'], ['10분', '접어 끼우고 그림을 붙여요.'], ['7분', '약속을 정해 딱지를 쳐요.']],
      ask: ['풀 없이도 딱지가 풀리지 않는 까닭은 무엇일까요?', '두 띠를 다르게 접으면 어떻게 될까요?', '잘 넘어가지 않는 딱지는 무엇이 다를까요?'],
      easier: '접는 선을 어른이 먼저 눌러 주고, 끼우는 일은 함께해요.', harder: '달력 종이나 우유갑으로 더 큰 딱지를 접어 두께와 힘을 견주어요.',
      look: '접는 방향을 살피며 끼우는지, 무늬를 자기답게 꾸미는지 살펴봐요.', home: '종이 두 장을 1:3 크기의 띠로 만들면 어떤 종이로도 접을 수 있어요. 광고지로 접으면 재활용도 돼요.',
    },
  },
  {
    id: 'plane', name: '종이비행기 날리기', kind: 'make', grades: [1, 3, 5], minutes: 35,
    intro: '번호대로 접고 꾸민 다음, 점수판에 착륙해요.',
    materials: ['학습지 2장', '색연필', '가위'], standards: ['4미02-05', '4미01-03', '6미02-05'], safety: '사람 얼굴 쪽으로 날리지 않아요. 앞 코는 살짝 접어 무디게 해요.',
    options: [{id: 'deco', label: '무늬', choices: Object.entries(PLANES).map(([id, q]) => [id, q.name] as [string, string])}],
    example: () => at(46, 62, plane3d(), 0.98) + stroke('M8 90Q16 78 6 70M22 94Q32 84 24 76', 0.9, '#8FB6D9', 'stroke-dasharray="3 2.4"') + at(18, 22, shape(cloud, '#fff', 0.8), 0.42) + at(80, 82, shape(cloud, '#fff', 0.8), 0.36),
    sheets: o => [{title: '종이비행기 접기', note: '점선을 모두 한 번씩 접었다 편 다음, 그림이 바닥을 보게 놓고 ① ② ③ 차례로 접어요.', body: at(10, 0, planeSheet(o.deco, false)) + legend(62, 246, ['cut', 'fold'])},
      {title: '착륙 점수판', note: '바닥에 놓고 다섯 번 날려요. 비행기 코가 닿은 곳의 점수를 적어요.', body: target(false) + ['1번', '2번', '3번', '4번', '5번', '모두'].map((t, i) => shape(boxPath(i * 31.6, 180, 31.6, 26), '#fff', 0.7) + label(i * 31.6 + 15.8, 187.5, t, 4.8)).join('') + label(0, 220, '더 멀리, 더 곧게 날리려고 바꾼 점', 5, {anchor: 'start'}) + stroke('M0 231H190M0 242H190', 0.35, '#AEB6C2')}],
    steps: [
      {text: '색칠하고 오린 다음, 점선을 모두 접었다 펴요.', art: o => at(23, 3, planeSheet(o.deco, true), 0.21) + arrow(66, 34, 66, 20)},
      {text: '①에서 두 모서리를 가운데 선에 맞춰 접어요.', art: () => at(40, 4, shape('M0 0L17 17V48H-17V17Z', '#fff', 0.9) + shape('M0 0L17 17H0ZM0 0L-17 17H0Z', C.sky, 0.9) + fold('M0 17V48')) + arrow(66, 8, 54, 16, 0.2) + arrow(14, 8, 26, 16, -0.2)},
      {text: '②도 빗변을 가운데 선에 맞춰 한 번 더 접어요.', art: () => at(40, 4, shape('M0 0L17 41V48H-17V41Z', '#fff', 0.9) + shape('M0 0L17 41L0 24ZM0 0L-17 41L0 24Z', C.sky, 0.9) + fold('M0 24V48')) + arrow(68, 20, 54, 26, 0.2) + arrow(12, 20, 26, 26, -0.2)},
      {text: '반으로 접고, ③에서 양쪽 날개를 아래로 접어 내려요.', art: () => at(8, 38, shape('M0 0H48L41 -17Z', '#fff', 0) + shape('M0 0L44 -17H50V0Z', C.sky, 0.9) + fold('M0 0L50 -9.9')) + arrow(50, 14, 52, 32, 0.4)},
      {text: '날개를 옆으로 펴고, 손목을 부드럽게 밀어 날려요.', art: () => at(36, 32, plane3d(), 0.62) + stroke('M10 46Q16 40 10 34M20 50Q26 44 20 38', 0.8, '#8FB6D9', 'stroke-dasharray="3 2"')},
    ],
    mine: '날개 끝을 위로 조금 접어 올려 보세요. 나는 길이 어떻게 달라지는지 보고, 무늬로 표시해 둬요.',
    guide: {
      goal: '접기의 정확함이 나는 모습에 주는 영향을 알아보고, 움직일 때 돋보이는 무늬를 디자인해요.',
      flow: [['5분', '여러 비행기의 날개 모양을 견주어요.'], ['10분', '무늬를 색칠해요.'], ['8분', '번호대로 접어요.'], ['12분', '날려 보고 고쳐 다시 날려요.']],
      ask: ['양쪽 날개가 다르면 어떻게 날까요?', '날아갈 때 어떤 무늬가 잘 보이나요?', '한 가지만 바꾼다면 무엇을 바꾸고 싶나요?'],
      easier: '접는 선을 자로 한 번 그어 주면 곧게 접을 수 있어요.', harder: '한 번에 한 가지만 바꾸며 다섯 번씩 날려 기록을 견주어요.',
      look: '선을 맞춰 접으려고 하는지, 날려 본 결과로 고칠 점을 찾는지 살펴봐요.', home: '복도나 거실에 테이프로 출발선을 붙이면 놀이터가 돼요. 이면지로 여러 대를 접어 봐도 좋아요.',
    },
  },
  {
    id: 'watch', name: '종이 손목시계', kind: 'cut', grades: [0, 1], minutes: 20,
    intro: '곧은 띠를 오려 손목에 감는 첫 가위질 놀이예요.',
    materials: ['학습지 1장 (다섯 개)', '색연필', '안전 가위', '풀이나 테이프'], standards: ['4미02-02', '4미01-04'], safety: '손목에 딱 붙지 않게, 손가락 하나가 들어갈 만큼 남기고 붙여요.',
    options: [{id: 'dial', label: '가운데 그림', choices: Object.entries(DIALS).map(([id, q]) => [id, q[0]] as [string, string])}],
    example: o => at(50, 26, watch(o.dial, 0, true, false), 0.5) + at(50, 52, watch(o.dial, 1, true, false), 0.5) + at(50, 78, watch(o.dial, 2, true, false), 0.5),
    sheets: o => [{title: '종이 손목시계 (다섯 개)', note: o.dial === 'clock' ? '바늘을 그려 넣어요. 지금은 몇 시인가요?' : '띠를 색칠하고 굵은 선을 따라 오려요.', nameOnly: true, body: [0, 1, 2, 3, 4].map(i => at(95, 22 + i * 46, watch(o.dial, i, false))).join('') + legend(62, 243, ['cut', 'glue'])}],
    steps: [
      {text: '무늬를 색칠해요. 시계라면 바늘도 그려요.', art: o => at(40, 28, watch(o.dial, 0, true, false), 0.4) + crayon(62, 40, C.yellow, -140, 0.6)},
      {text: '곧은 선을 먼저 자르고, 둥근 곳은 종이를 돌리며 잘라요.', art: o => at(40, 32, watch(o.dial, 0, true), 0.4) + scissors(14, 20, 20, 0.7)},
      {text: '손목에 감아 길이를 재고, 남는 띠는 잘라 내요.', art: () => at(40, 28, shape('M-12 -26H12L10 26H-10Z', '#FFD9B0', 0.8) + shape('M-13 -5Q0 1 13 -5V5Q0 11 -13 5Z', C.yellow, 0.8) + shape(ellPath(0, 1, 8), '#fff', 0.8) + stroke('M0 1V-4M0 1H4', 1)) + arrow(66, 18, 56, 26, -0.3)},
      {text: '풀칠 칸을 겹쳐 붙이고, 친구에게 자랑해요.', art: o => at(28, 28, shape(ellPath(0, 0, 15, 17), '#fff', 0) + stroke(ellPath(0, 0, 14, 17), 5, INK) + stroke(ellPath(0, 0, 14, 17), 3.8, C.yellow) + at(0, 14, DIALS[o.dial][1](0, true), 0.62)) + label(60, 26, o.dial === 'clock' ? '지금은' : '내 손목에', 5.4) + label(60, 34, o.dial === 'clock' ? '3시예요!' : '쏙!', 5.4)},
    ],
    mine: '빈 시계에 ‘내가 가장 좋아하는 시각’을 그려 보세요. 그때 무엇을 하는지도 이야기해요.',
    guide: {
      goal: '긴 띠와 둥근 모양을 이어 오리고, 몸에 쓰는 물건을 꾸며요.',
      flow: [['3분', '시계를 보며 바늘과 숫자를 찾아요.'], ['7분', '띠와 가운데를 색칠해요.'], ['6분', '오려서 손목에 감아요.'], ['4분', '시각을 묻고 답하며 놀아요.']],
      ask: ['간식을 먹는 때는 몇 시인가요?', '어떤 무늬가 손목에서 가장 잘 보이나요?', '누구에게 시계를 선물하고 싶나요?'],
      easier: '가운데 둥근 곳은 어른이 오려 주고, 아이는 띠의 곧은 선만 잘라요.', harder: '가운데 그림을 자동차나 동물로 바꿔 다섯 개를 모두 다르게 꾸며요.',
      look: '긴 선을 멈추지 않고 이어 자르는지, 종이를 돌려 가며 자르는지 살펴봐요.', home: '붙일 때 풀 대신 붙였다 떼는 테이프를 쓰면 여러 번 찰 수 있어요.',
    },
  },
  {
    id: 'mobile', name: '흔들흔들 모빌', kind: 'cut', grades: [1, 3, 5], minutes: 50,
    intro: '무게와 균형을 맞춰 공중에 그림을 걸어요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '색연필', '가위', '펀치', '실', '나무젓가락이나 빨대 3개', '테이프'], standards: ['6미02-03', '6미02-04', '4미02-04'], safety: '의자에 올라가 거는 일은 어른이 해요.',
    options: [{id: 'set', label: '이야기', choices: Object.entries(HANG).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => at(50, 6, mobile(o.set), 0.9),
    sheets: o => [{title: `흔들흔들 모빌 · ${HANG[o.set].name}`, note: '앞면을 칠하고 오린 다음, 뒷면도 칠해요. 고리의 회색 점에 구멍을 뚫어요.', body: [0, 1, 2, 3, 4, 5].map(i => at(48 + (i % 2) * 94, 42 + Math.floor(i / 2) * 78, hang(o.set, i, false), o.set === 'space' ? 0.96 : 1.05)).join('') + legend(62, 243, ['cut', 'hole'])}],
    steps: [
      {text: '여섯 조각을 앞뒤로 칠하고 오려요.', art: o => [0, 1, 2, 3].map(i => at(20 + (i % 2) * 40, 15 + (i >> 1) * 28, hang(o.set, i, true), 0.36)).join('')},
      {text: '고리에 구멍을 뚫고 길이가 다른 실을 묶어요.', art: o => [[0, 21, 26], [1, 58, 18]].map(([i, x, y]) => stroke(`M${x} ${y}Q${x - 4} ${y / 2} ${x + 2} 3`, 0.8, GUIDE) + at(x, y - (topY(o.set, i) - 3) * 0.42, hang(o.set, i, true), 0.42)).join('')},
      {text: '짧은 막대 두 개에 두 조각씩 묶어요. 실을 옮겨 막대를 수평으로 맞춰요.', art: o => stroke('M40 4V16', 0.7, GUIDE) + stroke('M20 16H60', 2.4, '#C89255') + stroke('M24 16V28M56 16V28', 0.6, GUIDE) + at(24, 28 - topY(o.set, 1) * 0.36, hang(o.set, 1, true, false), 0.36) + at(56, 28 - topY(o.set, 2) * 0.36, hang(o.set, 2, true, false), 0.36) + arrow(34, 10, 38, 10) + arrow(47, 10, 43, 10)},
      {text: '긴 막대의 양 끝과 가운데에 모두 매달아 높이 걸어요.', art: o => at(40, 2, mobile(o.set), 0.62)},
    ],
    mine: '남은 한 조각을 어디에 걸지 정해 보세요. 한쪽에 더 걸면 막대의 어디에 실을 묶어야 할까요?',
    guide: {
      goal: '무게와 거리에 따라 균형이 달라지는 것을 찾고, 움직이는 작품을 짜임새 있게 구성해요.',
      flow: [['7분', '움직이는 작품의 사진이나 영상을 봐요.'], ['18분', '조각을 앞뒤로 칠하고 오려요.'], ['18분', '아래쪽 막대부터 균형을 맞춰 묶어요.'], ['7분', '걸어 두고 바람에 움직이는 모습을 봐요.']],
      ask: ['한쪽으로 기울면 실을 어느 쪽으로 옮겨야 할까요?', '모빌은 왜 볼 때마다 모양이 달라 보일까요?', '그림자는 어떻게 움직이나요?'],
      easier: '막대 하나에 세 조각만 매달아요.', harder: '빈 모양으로 크기가 다른 조각을 디자인해, 어긋난 듯 균형 잡힌 모빌을 만들어요.',
      look: '기울어지는 까닭을 찾아 고치는지, 움직일 때의 모습을 생각하며 구성하는지 살펴봐요.', home: '아기 침대 바로 위에는 걸지 마세요. 창가에 걸면 바람에 잘 움직여요.',
    },
  },
  {
    id: 'maze', name: '미로 찾고 마을 꾸미기', kind: 'draw', grades: [0, 1, 3], minutes: 20, seeded: true,
    intro: '길을 찾아 선을 긋고, 남은 길을 마을로 꾸며요.',
    materials: ['학습지 1장', '색연필'], standards: ['4미02-05', '4미02-02'],
    options: [{id: 'who', label: '누가 갈까요', choices: Object.entries(GO).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'level', label: '난이도', choices: [['easy', '쉬워요'], ['mid', '보통이에요'], ['hard', '어려워요']]}],
    example: o => at(13, 0, mazeArt({...o, level: 'easy'}, true, 1), 0.385),
    sheets: o => [{title: '미로 찾고 마을 꾸미기', note: `${GO[o.who].say} 막힌 길에는 나무와 집을 그려 줘요.`, nameOnly: true, body: mazeArt(o, false)}],
    steps: [
      {text: '손가락으로 먼저 길을 따라가 봐요.', art: o => at(19, 0, mazeArt({...o, level: 'easy'}, false, 0.35), 0.216)},
      {text: '벽에 닿지 않게 천천히 선을 그어요.', art: o => at(19, 0, mazeArt({...o, level: 'easy'}, false, 0.7), 0.216)},
      {text: '도착했으면 출발부터 다시 이으며 색을 바꿔 봐요.', art: o => at(19, 0, mazeArt({...o, level: 'easy'}, true, 1), 0.216)},
      {text: '막힌 길에 나무, 꽃, 집을 그려 마을을 완성해요.', art: () => mini(boxPath(8, 5, 64, 46), '#F3F8EA') + at(22, 38, tree(true), 0.6) + at(60, 32, GO.car.b(true), 1) + at(41, 40, shape(star(5), C.yellow, 0.5)) + stroke('M10 46H70', 1.6, '#3E4653')},
    ],
    mine: '모눈종이에 미로를 직접 그려 보세요. 정답 길을 먼저 그리고 막힌 길을 덧붙이면 쉬워요.',
    guide: {
      goal: '눈으로 길을 살피고 손의 힘을 조절해 선을 그으며, 빈 공간을 상상으로 채워요.',
      flow: [['3분', '손가락으로 길을 따라가 봐요.'], ['7분', '선을 그어 길을 찾아요.'], ['10분', '남은 길을 마을로 꾸며요.']],
      ask: ['막힌 길을 만나면 어디로 돌아가야 할까요?', '이 마을에는 누가 살까요?', '길을 더 어렵게 하려면 어떻게 할까요?'],
      easier: '‘쉬워요’를 고르고, 도착한 곳에서 거꾸로 찾아봐도 좋아요.', harder: '어려운 미로를 골라 연필을 떼지 않고 한 번에 그어요.',
      look: '벽을 피해 선을 조절하는지, 빈 곳을 이야기로 채우는지 살펴봐요.', home: '무늬 번호를 바꾸면 늘 새로운 미로가 나와요. 여러 장 뽑아 두면 기다리는 시간에 좋아요.',
    },
  },
];
