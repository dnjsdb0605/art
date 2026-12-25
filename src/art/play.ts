// 놀이 활동: 종이 퍼즐, 옷 입히기 종이 인형, 종이 왕관, 움직이는 종이 인형
import {animal, animalOutline, animalTop} from './animals.ts';
import {CARS, car, profile, side3d} from './cars.ts';
import {house3d, mini, ringed, star, tree} from './craft.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, glue, label, legend, newId, poly, rng, scissors, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const flip = (inner: string) => g('scale(-1 1)', inner);

/* ───────── 종이 퍼즐 ───────── */
export const PW = 180, PH = 144;
const cloud = (x: number, y: number, s = 1) => at(x, y, shape('M-14 5C-20 5 -20 -4 -13 -4C-12 -12 0 -12 2 -6C8 -10 14 -5 13 -1C19 0 18 5 14 5Z', '#fff'), s);
const sun = (x: number, y: number, c: boolean) => stroke(Array.from({length: 10}, (_, i) => { const a = (i * Math.PI) / 5; return `M${f(x + 13 * Math.cos(a))} ${f(y + 13 * Math.sin(a))}L${f(x + 18 * Math.cos(a))} ${f(y + 18 * Math.sin(a))}`; }).join(''), 1.2, c ? C.orange : INK) + shape(ellPath(x, y, 10), k(c, C.yellow));
const flower = (x: number, y: number, c: boolean, v: string) => stroke(`M${x} ${y}v-9`, 0.8, c ? '#3F8F52' : INK) + [0, 1, 2, 3, 4].map(i => shape(ellPath(x + 3 * Math.sin(i * 1.257), y - 12 - 3 * Math.cos(i * 1.257), 2.2), k(c, v), 0.4)).join('') + shape(ellPath(x, y - 12, 1.6), k(c, C.yellow), 0.4);
const fish = (x: number, y: number, s: number, c: boolean, v: string, back = false) => at(x, y, g(back ? 'scale(-1 1)' : '', shape('M-16 0Q-4 -13 10 -1L19 -9V11L10 3Q-4 14 -16 0Z', k(c, v), 0.8) + dot(-8, -1.5, 1.4) + stroke('M-1 -6Q4 1 -1 8M12 -3L17 -6M12 4L17 7', 0.6)), s);
const SCENES: Record<string, {name: string; art: (c: boolean) => string}> = {
  car: {name: '자동차 마을', art: c => shape(boxPath(0, 0, PW, PH), k(c, '#D6EEFA')) + sun(158, 22, c) + cloud(40, 22) + cloud(104, 14, 0.8) + shape(`M0 84Q45 58 92 78T${PW} 70V${PH}H0Z`, k(c, '#B5DDA0')) + at(36, 88, house3d('home', c), 0.72) + at(118, 86, house3d('school', c), 0.7) + at(86, 90, tree(c), 0.75) + shape(boxPath(0, 88, PW, 56), k(c, '#8B93A0')) + stroke(`M4 116H${PW}`, 1.4, c ? '#fff' : INK, 'stroke-dasharray="13 9"') + at(98, 111, car('santafe', 66, {color: c, sw: 0.6})) + at(8, 138, car('modely', 84, {color: c, sw: 0.6})) + at(112, 139, car('casper', 56, {color: c, sw: 0.6}))},
  animal: {name: '동물 소풍', art: c => shape(boxPath(0, 0, PW, PH), k(c, '#D6EEFA')) + sun(22, 22, c) + cloud(66, 16) + cloud(140, 18, 1.1) + shape(`M0 78Q50 48 96 70T${PW} 62V${PH}H0Z`, k(c, '#B5DDA0')) + at(20, 100, tree(c), 1.25) + at(164, 96, tree(c), 1.1) + at(56, 72, animal('rabbit', {color: c, body: true, sw: 1.2}), 0.62) + at(97, 66, animal('bear', {color: c, body: true, sw: 1.2}), 0.66) + at(138, 72, animal('cat', {color: c, body: true, sw: 1.2}), 0.6) + [[14, 136], [44, 140], [80, 138], [118, 141], [160, 134]].map(([x, y], i) => flower(x, y, c, [C.red, C.pink, C.purple, C.orange, C.pink][i])).join('')},
  sea: {name: '바닷속', art: c => shape(boxPath(0, 0, PW, PH), k(c, '#BFE3F7')) + stroke(`M0 12Q11 4 22 12T44 12T66 12T88 12T110 12T132 12T154 12T176 12T198 12`, 1, c ? '#fff' : INK) + shape(`M0 122Q40 110 84 122T${PW} 116V${PH}H0Z`, k(c, '#F2DDA8')) + [[16, 124], [28, 126], [150, 122], [166, 120]].map(([x, y], i) => stroke(`M${x} ${y}q-7 -10 0 -20t0 -20t0 ${i % 2 ? -14 : -20}`, 2.4, c ? '#3F9F5E' : INK)).join('') + fish(52, 44, 1.35, c, C.orange) + fish(124, 34, 1.1, c, C.yellow, true) + fish(112, 74, 1.7, c, C.red) + fish(46, 88, 1.2, c, C.purple, true)
    + at(92, 112, shape('M-15 0C-17 -20 17 -20 15 0Q12 3 9 0Q6 3 3 0Q0 3 -3 0Q-6 3 -9 0Q-12 3 -15 0Z', k(c, C.pink)) + stroke('M-10 3q-3 6 0 12M-3 3q-3 7 0 14M4 3q3 7 0 14M10 3q3 6 0 12', 1) + dot(-5, -7, 1.2) + dot(5, -7, 1.2) + stroke('M-3 -3Q0 -1 3 -3')) + at(132, 130, shape(star(10), k(c, C.orange))) + at(62, 132, shape('M-11 5Q-13 -9 0 -10Q13 -9 11 5Z', k(c, '#F6C9D3')) + stroke('M0 -10V5M-5 -9L-7 5M5 -9L7 5')) + [[72, 28], [76, 20], [80, 60], [76, 52]].map(([x, y], i) => stroke(ellPath(x, y, 2 + (i % 2)), 0.6)).join('')},
  blank: {name: '내가 그리기', art: () => shape(boxPath(0, 0, PW, PH), '#fff')},
};
export const PIECES: Record<string, [number, number]> = {'4': [2, 2], '6': [3, 2], '12': [4, 3], '20': [5, 4]};
/** 조각 사이의 선. 가로선마다, 세로선마다 하나씩이라 맞닿는 두 조각의 모양이 늘 같아요 */
export function seams(n: string) {
  const [cx, cy] = PIECES[n], w = PW / cx, h = PH / cy, L = Math.min(w, h), r = rng(+n), out: string[] = [], bump = +n >= 12;
  const edge = (x: number, y: number, dx: number, dy: number, len: number) => {
    const s = r() < 0.5 ? -1 : 1, p = (a: number, b: number) => `${f(x + dx * a + dy * b * s)} ${f(y + dy * a + dx * b * s)}`, m = len / 2, q = (a: number) => a * L;
    out.push(!bump ? `M${p(0, 0)}L${p(len, 0)}` : `M${p(0, 0)}L${p(m - q(0.1), 0)}C${p(m - q(0.06), q(0.07))} ${p(m - q(0.16), q(0.08))} ${p(m - q(0.16), q(0.15))}C${p(m - q(0.16), q(0.27))} ${p(m + q(0.16), q(0.27))} ${p(m + q(0.16), q(0.15))}C${p(m + q(0.16), q(0.08))} ${p(m + q(0.06), q(0.07))} ${p(m + q(0.1), 0)}L${p(len, 0)}`);
  };
  for (let j = 1; j < cy; j++) for (let i = 0; i < cx; i++) edge(i * w, j * h, 1, 0, w);
  for (let i = 1; i < cx; i++) for (let j = 0; j < cy; j++) edge(i * w, j * h, 0, 1, h);
  return out;
}
const scene = (id: string, c: boolean) => { const u = newId('pz'); return `<clipPath id="${u}"><path d="${boxPath(0, 0, PW, PH)}"/></clipPath><g clip-path="url(#${u})">${SCENES[id].art(c)}</g>`; };
const puzzle = (o: Opts, c = o.look === 'color') => scene(o.pic, c) + stroke(seams(o.n).join(''), 2.6, '#fff') + cut(seams(o.n).join('') + boxPath(0, 0, PW, PH));

/* ───────── 옷 입히기 종이 인형 ───────── */
// 원점은 머리 꼭대기 한가운데, 발끝이 y=120이에요. 옷도 같은 자리에 그려서 저절로 맞아요
const SKIN = '#FFD9B0', HAIR = '#5B4034';
const BODY = 'M-3.5 27V33L-13 35Q-16 36 -17.5 40L-28 66Q-30 72 -26 73Q-22.5 74 -21 69L-12 50L-11 68L-11 112Q-15 114 -14 118H-2L-1 76H1L2 118H14Q15 114 11 112L11 68L12 50L21 69Q22.5 74 26 73Q30 72 28 66L17.5 40Q16 36 13 35L3.5 33V27Z';
const HEAD = ellPath(0, 16, 13, 14), LONG = 'M-14 14C-16 -4 16 -4 14 14L16 36Q10 40 7 34H-7Q-10 40 -16 36Z', SHORT = 'M-14.5 15C-16 -5 16 -5 14.5 15Q13 20 11 20H-11Q-13 20 -14.5 15Z';
const BASE = boxPath(-20, 117, 40, 14);
function doll(hair: string, c: boolean) {
  const back = hair === 'long' ? LONG : SHORT;
  return shape(back, k(c, HAIR)) + shape(BODY, k(c, SKIN)) + shape('M-7 33.500L-12.5 35L-12 50L-11 72Q0 75 11 72L12 50L12.5 35L7 33.500Q0 41 -7 33.500Z', k(c, '#EAF2FB')) + shape('M-11 110V112Q-15 114 -14 118H-2L-1.7 110ZM11 110V112Q15 114 14 118H2L1.7 110Z', k(c, C.blue)) + shape(HEAD, k(c, SKIN))
    + shape(hair === 'long' ? 'M-13 15C-15 -3 15 -3 13 15Q11 8 4 6Q-6 12 -13 15Z' : 'M-13 13C-14 -4 14 -4 13 13Q8 7 0 8Q-8 7 -13 13Z', k(c, HAIR)) + dot(-5, 18, 1.1) + dot(5, 18, 1.1) + stroke('M-3.5 23Q0 26 3.5 23') + (c ? shape(ellPath(-8.5, 22, 1.9, 1.3), '#FBA9A0', 0, 'none') + shape(ellPath(8.5, 22, 1.9, 1.3), '#FBA9A0', 0, 'none') : '');
}
interface Wear { name: string; d: string; art: (c: boolean) => string }
const TOP = 'M-6 34L-14 34.500Q-19 37 -20.5 41L-31 65L-20.5 71L-14 56', TOPR = 'L14 56L20.5 71L31 65L20.5 41Q19 37 14 34.500L6 34Q0 41 -6 34Z';
const coatD = (y: number, w: number) => `${TOP}L${-w} ${y}H${w}${TOPR}`;
const HAN = 'M-5 33.500L-14 34.500L-33 60Q-36 70 -27 73Q-20 73 -14 57V56H14V57Q20 73 27 73Q36 70 33 60L14 34.500L5 33.500Q0 38 -5 33.500Z';
const hanTop = (c: boolean, v: string, tie: string) => shape(HAN, k(c, v)) + shape('M-5 33.500L-8 34L4 50L7 48L-1 37.500Q-3 36 -5 33.500ZM5 33.500L8 34L0.5 44L-1.5 41Z', '#fff') + shape('M3 48Q10 46 11 50Q9 53 4 51ZM3 50L1 74L5.5 74L6 51ZM5 51L10 68L14 66L8 50Z', k(c, tie)) + shape('M-33 60Q-36 70 -27 73L-24.5 67.500Q-30 66 -28.5 55ZM33 60Q36 70 27 73L24.5 67.500Q30 66 28.5 55Z', k(c, tie), 0.5);
const buttons = (ys: number[], x = 0) => ys.map(y => shape(ellPath(x, y, 1.5), '#fff', 0.5)).join('');
export const WEAR: Record<string, Wear> = {
  chima: {name: '치마저고리', d: 'M-13 55Q-30 84 -31 113Q0 119 31 113Q30 84 13 55Z' + HAN, art: c => shape('M-13 55Q-30 84 -31 113Q0 119 31 113Q30 84 13 55Z', k(c, C.red)) + stroke('M-7 57Q-16 86 -17 115M0 57V116M7 57Q16 86 17 115M-10 57Q-24 86 -25 114M10 57Q24 86 25 114', 0.4) + hanTop(c, C.yellow, C.purple)},
  baji: {name: '바지저고리', d: 'M-13 55Q-22 84 -15 108L-3 108L0 76L3 108L15 108Q22 84 13 55Z' + HAN, art: c => shape('M-13 55Q-22 84 -15 108L-3 108L0 76L3 108L15 108Q22 84 13 55Z', k(c, '#C9D6F2')) + shape('M-16.5 103L-15 109H-3L-2.5 103ZM16.5 103L15 109H3L2.5 103Z', k(c, C.navy)) + hanTop(c, '#A9D8E8', C.navy)},
  duru: {name: '두루마기', d: 'M-14 55L-22 104Q0 109 22 104L14 55Z' + HAN, art: c => shape('M-14 55L-22 104Q0 109 22 104L14 55Z', k(c, '#5F8FD0')) + stroke('M4 56L6 106') + hanTop(c, '#5F8FD0', '#2E4374')},
  winter: {name: '겨울 외투', d: coatD(90, 18), art: c => shape(coatD(90, 18), k(c, C.blue)) + shape('M-9 33.500Q0 46 9 33.500L11 38Q0 51 -11 38Z', k(c, '#FFF1DC')) + shape('M-18.5 85H18.500V92H-18.500Z', k(c, '#FFF1DC')) + shape('M-31.5 63.500L-20 70L-22 74L-33.5 67.500ZM31.5 63.500L20 70L22 74L33.5 67.500Z', k(c, '#FFF1DC')) + stroke('M0 46V85') + buttons([54, 63, 72], 3) + stroke('M-14 70H-6V78H-14.500M14 70H6V78H14.5')},
  rain: {name: '비옷', d: coatD(98, 23), art: c => shape(coatD(98, 23), k(c, C.yellow)) + shape('M-6 34Q0 41 6 34L10 41L2 46L0 42L-2 46L-10 41Z', k(c, C.orange)) + stroke('M0 43V98') + buttons([52, 62, 72, 82], 3) + [[-10, 62], [-13, 82], [13, 90], [11, 70]].map(([x, y]) => shape(`M${x} ${y - 4}Q${x + 4} ${y + 1} ${x} ${y + 2}Q${x - 4} ${y + 1} ${x} ${y - 4}Z`, k(c, C.sky), 0.4)).join('')},
  summer: {name: '여름옷', d: 'M-6 34L-14 34.500Q-19 37 -20.5 41L-25 53L-14.5 57L-14 54L-15 90H-1.500L0 78L1.5 90H15L14 54L14.5 57L25 53L20.5 41Q19 37 14 34.500L6 34Q0 41 -6 34Z', art: c => shape('M-6 34L-14 34.500Q-19 37 -20.5 41L-25 53L-14.5 57L-14 54V68H14V54L14.5 57L25 53L20.5 41Q19 37 14 34.500L6 34Q0 41 -6 34Z', k(c, C.green)) + shape('M-14 67L-15 90H-1.500L0 78L1.5 90H15L14 67Z', k(c, C.orange)) + at(-11, 60, car('modely', 22, {color: c, sw: 0.35}))},
  fire: {name: '소방관', d: `${TOP}L-15 108H-1.500L0 86L1.5 108H15${TOPR}`, art: c => shape(`${TOP}L-15 108H-1.500L0 86L1.5 108H15${TOPR}`, k(c, '#3A4B6B')) + [60, 100].map(y => shape(boxPath(y === 100 ? -15 : -14, y, y === 100 ? 13 : 28, 4), k(c, C.yellow), 0.5) + (y === 100 ? shape(boxPath(2, y, 13, 4), k(c, C.yellow), 0.5) : '')).join('') + shape('M-28.5 59L-18 65L-20 69L-30.5 63ZM28.5 59L18 65L20 69L30.5 63Z', k(c, C.yellow), 0.5) + stroke('M0 40V84M-15 76H15') + label(7.5, 52, '119', 5, {fill: c ? '#fff' : INK})},
  cook: {name: '요리사', d: coatD(76, 15), art: c => shape(coatD(76, 15), '#fff') + shape('M-6 34Q0 41 6 34L8 39L0 45L-8 39Z', k(c, C.red)) + shape('M-15 66H15L17 98Q0 102 -17 98Z', k(c, '#E8F1FA')) + buttons([50, 57, 64], -4) + buttons([50, 57, 64], 4) + stroke('M-7 76H7V86H-7Z')},
  doctor: {name: '의사', d: coatD(94, 18), art: c => shape(coatD(94, 18), '#fff') + shape('M-6 34L0 58L6 34Q0 41 -6 34Z', k(c, C.teal)) + stroke('M-6 34L-10 44L0 60M6 34L10 44L0 60V94M-14 74H-5V83H-14M14 74H5V83H14') + stroke('M-8 36Q-9 54 -3 55M8 36Q9 54 3 55', 1, c ? '#3A3F47' : INK) + shape(ellPath(0, 56, 2.6), k(c, C.gray))},
  shirt: {name: '윗옷', d: coatD(72, 15), art: () => shape(coatD(72, 15), '#fff')},
  dress: {name: '긴 옷', d: coatD(100, 25), art: () => shape(coatD(100, 25), '#fff')},
  suit: {name: '바지옷', d: `${TOP}L-15 108H-1.500L0 86L1.5 108H15${TOPR}`, art: () => shape(`${TOP}L-15 108H-1.500L0 86L1.5 108H15${TOPR}`, '#fff')},
};
WEAR.cook.d += 'M-15 66H15L17 98Q0 102 -17 98Z';
const CLOSET: Record<string, [string, string, string]> = {season: ['winter', 'rain', 'summer'], job: ['fire', 'cook', 'doctor'], hanbok: ['chima', 'baji', 'duru'], blank: ['shirt', 'dress', 'suit']};
/** 어깨에 거는 풀 없는 고리: 뒤로 접어요 */
const TABS = [-1, 1].map(q => boxPath(q > 0 ? 7 : -14, 25, 7, 11)).join('');
const wear = (id: string) => { const w = WEAR[id], y = `M-14 33.500h7M7 33.500h7`; return ringed(w.d + TABS, 1, shape(TABS, '#fff', 0.4) + w.art(false) + shape(boxPath(-14, 25, 7, 8.5) + boxPath(7, 25, 7, 8.5), '#fff', 0.4) + fold(y, 0.7)); };
const dressed = (hair: string, id: string) => doll(hair, true) + WEAR[id].art(true);

/* ───────── 종이 왕관 ───────── */
const BH = 28;
/** 원점은 띠 윗선의 한가운데. open은 띠와 이어져서 자르지 않는 자리예요 */
export const CROWNS: Record<string, {name: string; d: string; open: [number, number][]; art: (c: boolean) => string; band: string; c: string}> = {
  king: {name: '임금님 왕관', c: C.yellow, band: C.yellow, d: 'M-90 0L-80 -38L-60 -12L-40 -48L-20 -14L0 -60L20 -14L40 -48L60 -12L80 -38L90 0', open: [[-89, 89]], art: c => [[-80, -38], [-40, -48], [0, -60], [40, -48], [80, -38]].map(([x, y]) => shape(ellPath(x, y + 9, 3), k(c, C.red))).join('') + [-60, -30, 0, 30, 60].map((x, i) => (i % 2 ? shape(ellPath(x, 14, 6), k(c, C.blue)) : shape(`M${x} 5L${x + 8} 14L${x} 23L${x - 8} 14Z`, k(c, C.red)))).join('')},
  rabbit: {name: '토끼 귀', c: '#FBE3E6', band: C.pink, d: 'M-38 0C-56 -44 -40 -66 -27 -64C-12 -60 -12 -28 -14 0M38 0C56 -44 40 -66 27 -64C12 -60 12 -28 14 0', open: [[-38, -14], [14, 38]], art: c => shape('M-31 -4C-43 -38 -34 -56 -27 -54C-19 -51 -18 -26 -20 -4Z', k(c, C.pink)) + flip(shape('M-31 -4C-43 -38 -34 -56 -27 -54C-19 -51 -18 -26 -20 -4Z', k(c, C.pink))) + [-64, 64].map(x => at(x, 14, shape(star(9), k(c, C.yellow)))).join('') + shape('M0 14C-8 4 -20 6 -18 14C-20 22 -8 24 0 14C8 4 20 6 18 14C20 22 8 24 0 14Z', k(c, C.red)) + shape(ellPath(0, 14, 3.5), k(c, C.yellow))},
  cat: {name: '고양이 귀', c: '#FFC25C', band: '#FFC25C', d: 'M-62 0L-48 -46L-16 0M62 0L48 -46L16 0', open: [[-62, -16], [16, 62]], art: c => shape('M-52 -4L-46 -30L-28 -4Z', k(c, C.pink)) + shape('M52 -4L46 -30L28 -4Z', k(c, C.pink)) + [-10, 0, 10].map(x => shape(`M${x - 2} 0H${x + 2}L${x} 11Z`, k(c, '#C97A1E'), 0.5)).join('') + shape(ellPath(0, 19, 6), k(c, C.yellow)) + stroke('M-6 19H6M0 19V25') + [-60, -36, 36, 60].map(x => shape(ellPath(x, 14, 4), k(c, C.blue))).join('')},
  car: {name: '자동차', c: C.red, band: '#8B93A0', d: '', open: [], art: c => stroke('M-84 19H84', 1.6, c ? '#fff' : INK, 'stroke-dasharray="12 8"')},
  cake: {name: '생일 케이크', c: '#FFF1DC', band: '#F9C6D0', d: 'M-52 0V-28H-40V-46H-34V-28H-3V-52H3V-28H34V-46H40V-28H52V0', open: [[-52, 52]], art: c => [[-37, -46], [0, -52], [37, -46]].map(([x, y]) => shape(boxPath(x - 3, y, 6, -y - 28), k(c, C.blue)) + shape(`M${x} ${y - 13}Q${x + 6} ${y - 4} ${x} ${y}Q${x - 6} ${y - 4} ${x} ${y - 13}Z`, k(c, C.orange))).join('') + shape('M-52 -28H52V-16Q45 -8 39 -16Q32 -8 26 -16Q19 -8 13 -16Q6 -8 0 -16Q-6 -8 -13 -16Q-19 -8 -26 -16Q-32 -8 -39 -16Q-45 -8 -52 -16Z', k(c, C.pink)) + label(0, 19, '생일 축하해요', 13, {fill: c ? '#fff' : INK})},
};
CROWNS.cake.d = 'M-52 0V-28H-40V-46Q-46 -54 -37 -62Q-28 -54 -34 -46V-28H-3V-52Q-9 -60 0 -68Q9 -60 3 -52V-28H34V-46Q28 -54 37 -62Q46 -54 40 -46V-28H52V0';
const CARW = 112;
function crown(id: string, c: boolean, sw = 0.9) {
  const q = CROWNS[id], X = 90, s = CARW / CARS.modely.L;
  if (id === 'car') return shape(boxPath(-X, 0, 2 * X, BH), k(c, q.band), sw) + q.art(c) + at(-CARW / 2, 6, side3d('modely', s, c, 0.5, 0.5) + g(`scale(${f(s * 1000) + 'e-3'})`, cut(poly(profile('modely'), false), sw / s)));
  
  return shape(boxPath(-X, 0, 2 * X, BH), k(c, q.band), sw) + shape(q.d, k(c, q.c), sw) + stroke(q.open.map(([a, b]) => `M${a + 1} 0H${b - 1}`).join(''), sw + 0.8, k(c, q.band)) + q.art(c);
}
const band = (c: boolean, t: string) => glue(boxPath(168, 0, 12, BH)) + cut(boxPath(0, 0, 180, BH)) + fold(`M168 0V${BH}`) + label(174, BH / 2 + 1.5, '풀', 4, {fill: GUIDE, weight: 500}) + (c ? '' : label(84, BH / 2 + 1.5, t, 4.4, {fill: '#A3ABB7', weight: 500}));

/* ───────── 움직이는 종이 인형 ───────── */
interface Puppet { name: string; trunk: string; arm: string; leg: string; sh: Pt; hip: Pt; art: (c: boolean) => string; armArt: (c: boolean) => string; legArt: (c: boolean) => string; top: number }
// 팔과 다리는 구멍이 원점(0,0)이고 아래로 늘어져요
const ARM = 'M-6.5 0A6.5 6.5 0 0 1 6.5 0L7.5 30Q8 41 0 41Q-8 41 -7.5 30Z', LEG = 'M-7.5 0A7.5 7.5 0 0 1 7.5 0L8 32Q17 34 16 43H-8.500Z';
const beast = (a: string, name: string, coat: string, belly: string, limb = coat): Puppet => ({
  name, sh: [15, 36], hip: [11, 69], top: animalTop(a) * 0.62, trunk: ellPath(0, 47, 23, 33), arm: ARM, leg: LEG,
  art: c => shape(ellPath(0, 47, 23, 33), k(c, coat)) + shape(ellPath(0, 53, 12, 17), k(c, belly)) + at(0, 0, animal(a, {color: c, sw: 1}), 0.62),
  armArt: c => shape(ARM, k(c, limb)) + stroke('M-3 41V36.500M3 41V36.5', 0.6), legArt: c => shape(LEG, k(c, limb)) + stroke('M11 43V39M6 43V39', 0.6),
});
const RARM = 'M-6 -6H6V26H9V38H4V31H-4V38H-9V26H-6Z', RLEG = 'M-7 -7H7V32H14V43H-9V32H-7Z', RT = 'M-24 24H24V80H-24ZM-7 18H7V24H-7ZM-21 -20H21V18H-21ZM-2 -28H2V-20H-2Z' + ellPath(0, -31, 4);
export const PUPPETS: Record<string, Puppet> = {
  bear: beast('bear', '곰', '#C98F5A', '#F6DFC0'), rabbit: beast('rabbit', '토끼', '#FBE3E6', '#fff'), panda: beast('panda', '판다', '#FFFFFF', '#fff', '#3A3F47'),
  robot: {name: '로봇', sh: [18, 32], hip: [13, 73], top: -35, trunk: RT, arm: RARM, leg: RLEG,
    art: c => shape('M-2 -28H2V-20H-2ZM-7 18H7V24H-7Z', k(c, '#8B93A0')) + shape(ellPath(0, -31, 4), k(c, C.red)) + shape(boxPath(-21, -20, 42, 38), k(c, '#BFD4EA')) + shape(boxPath(-24, 24, 48, 56), k(c, C.blue)) + [-9, 9].map(x => shape(ellPath(x, -4, 6), '#fff') + dot(x, -4, 2.6)).join('') + shape(boxPath(-10, 7, 20, 6), '#fff') + stroke('M-5 7V13M0 7V13M5 7V13') + shape(boxPath(-14, 42, 28, 20), k(c, '#FFF1DC')) + [C.red, C.yellow, C.green].map((v, i) => shape(ellPath(-8 + i * 8, 48, 2.6), k(c, v))).join('') + stroke('M-10 57H10', 1.2),
    armArt: c => shape(RARM, k(c, '#8B93A0')) + stroke('M-6 10H6M-6 18H6'), legArt: c => shape(RLEG, k(c, '#8B93A0')) + stroke('M-7 14H7M-7 23H7')},
};
const pin = (x: number, y: number, c = false) => (c ? shape(ellPath(x, y, 2.2), '#E8C15A', 0.5) : shape(ellPath(x, y, 1.9), '#C9CED6', 0.5) + stroke(`M${x - 3.6} ${y}h7.200M${x} ${y - 3.6}v7.2`, 0.3));
/** 팔과 다리는 몸 뒤에서 움직여요 */
export function puppet(id: string, c: boolean, a: [number, number, number, number]) {
  const p = PUPPETS[id], [sx, sy] = p.sh, [hx, hy] = p.hip, limb = (x: number, y: number, art: string, r: number) => at(x, y, g(x < 0 ? 'scale(-1 1)' : '', art), 1, r);
  return limb(-sx, sy, p.armArt(c), a[0]) + limb(sx, sy, p.armArt(c), a[1]) + limb(-hx, hy, p.legArt(c), a[2]) + limb(hx, hy, p.legArt(c), a[3]) + p.art(c) + [[-sx, sy], [sx, sy], [-hx, hy], [hx, hy]].map(([x, y]) => pin(x, y, true)).join('');
}
/** 다리 끝(y=113)까지 h 안에 들어가는 크기 */
const fit = (id: string, h: number) => h / (113 - PUPPETS[id].top);
function joints(id: string) {
  const p = PUPPETS[id], a = PUPPETS[id] === PUPPETS.robot ? '' : animalOutline(id, false), S = 1.45;
  const limb = (x: number, y: number, d: string, art: string, m: boolean) => at(x, y, g(m ? 'scale(-1 1)' : '', g(`scale(${S})`, stroke(d, 1.3) + art + pin(0, 0))));
  const trunk = g(`scale(${S})`, stroke(p.trunk, 5 / S) + (a ? g('scale(.62)', stroke(a, 5 / S / 0.62)) : '') + stroke(p.trunk, 3.4 / S, '#fff') + (a ? g('scale(.62)', stroke(a, 3.4 / S / 0.62, '#fff')) : '') + p.art(false) + [[-p.sh[0], p.sh[1]], [p.sh[0], p.sh[1]], [-p.hip[0], p.hip[1]], [p.hip[0], p.hip[1]]].map(([x, y]) => pin(x, y)).join(''));
  return at(95, 6 - p.top * S, trunk) + limb(24, 60, p.arm, p.armArt(false), true) + limb(166, 60, p.arm, p.armArt(false), false) + limb(32, 156, p.leg, p.legArt(false), true) + limb(158, 156, p.leg, p.legArt(false), false)
    + label(24, 44, '왼팔', 4.4) + label(166, 44, '오른팔', 4.4) + label(32, 139, '왼다리', 4.4) + label(158, 139, '오른다리', 4.4) + legend(62, 243, ['cut', 'hole']);
}

const LOOK = {id: 'look', label: '그림', choices: [['color', '색이 있어요'], ['line', '내가 색칠해요']] as [string, string][]};
const hair = (o: Opts) => (o.hair === 'long' ? 'short' : 'long');

export const PLAY: Activity[] = [
  {
    id: 'puzzle', name: '종이 퍼즐 만들기', kind: 'cut', grades: [0, 1, 3], minutes: 25,
    intro: '그림을 조각조각 오려 나만의 퍼즐을 만들어요.',
    materials: ['학습지 2장', '두꺼운 종이 (과자 상자도 좋아요)', '풀', '가위', '색연필', '지퍼 봉투'], standards: ['4미02-02', '4미02-03'], safety: '두꺼운 종이는 힘이 들어요. 어린아이는 어른이 함께 잘라 주세요.',
    options: [{id: 'pic', label: '그림', choices: Object.entries(SCENES).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'n', label: '조각 수', choices: [['4', '4조각 (유아)'], ['6', '6조각'], ['12', '12조각'], ['20', '20조각 (어려움)']]}, LOOK],
    example: o => { const [cx, cy] = PIECES[o.n], w = PW / cx, h = PH / cy, u = newId('gap'), one = newId('one'), s = 0.5; return at(5, 6, `<clipPath id="${u}"><path clip-rule="evenodd" d="${boxPath(-2, -2, PW + 4, PH + 4)}${boxPath(PW - w, PH - h, w + 3, h + 3)}"/></clipPath><g clip-path="url(#${u})">${puzzle(o, true)}</g>`, s) + at(5, 6, stroke(boxPath(PW - w, PH - h, w, h), 0.8, GUIDE, 'stroke-dasharray="4 3"'), s) + at(11, 17, `<clipPath id="${one}"><path d="${boxPath(PW - w, PH - h, w, h)}"/></clipPath><g clip-path="url(#${one})">${puzzle(o, true)}</g>` + stroke(boxPath(PW - w, PH - h, w, h), 1.2), s, 4); },
    sheets: o => [{title: `${SCENES[o.pic].name} 퍼즐`, note: o.pic === 'blank' ? '그림을 먼저 그리고 색칠한 다음, 두꺼운 종이에 붙여 오려요.' : '두꺼운 종이에 붙여 말린 다음, 굵은 선을 따라 오려요.', body: at(5, 12, puzzle(o)) + legend(5, 168, ['cut']) + label(95, 186, '다 오린 조각은 지퍼 봉투에 넣고 이름을 써요.', 5, {weight: 500}), nameOnly: o.n === '4'}, {title: '퍼즐 놓는 판', note: '이 종이는 오리지 않아요. 조각을 하나씩 올려 그림을 맞춰요.', body: at(5, 12, stroke(seams(o.n).join('') + boxPath(0, 0, PW, PH), 0.7, '#8B93A0')) + label(5, 176, '다 맞추는 데 걸린 시간', 5, {anchor: 'start'}) + ['첫 번째', '두 번째', '세 번째'].map((t, i) => shape(boxPath(5 + i * 62, 183, 56, 24), '#fff', 0.6) + label(9 + i * 62, 190, t, 4.2, {anchor: 'start', weight: 500, fill: GUIDE})).join(''), nameOnly: o.n === '4'}],
    steps: [
      {text: '그림을 색칠하고 뒷면에 풀을 골고루 발라요.', art: o => at(14, 5, scene(o.pic, true), 0.29) + crayon(66, 44, C.orange, -140, 0.6)},
      {text: '두꺼운 종이에 붙이고, 책으로 눌러 말려요.', art: o => mini(boxPath(10, 8, 60, 44), '#D9B98C') + at(14, 11, scene(o.pic, true), 0.29)},
      {text: '굵은 선을 따라 조각을 하나씩 오려요.', art: o => at(14, 5, puzzle(o, true), 0.29) + scissors(12, 46, -30, 0.7)},
      {text: '조각을 섞고, 놓는 판 위에 맞춰 봐요.', art: o => at(14, 5, stroke(seams(o.n).join('') + boxPath(0, 0, PW, PH), 2, '#8B93A0'), 0.29) + arrow(74, 50, 62, 40, 0.2)},
    ],
    mine: '‘내가 그리기’로 가족이나 친구에게 줄 퍼즐 편지를 만들어 보세요. 다 맞추면 편지가 보여요.',
    guide: {
      goal: '그림의 색과 모양을 단서로 조각을 맞추고, 선을 따라 정확하게 오려요.',
      flow: [['8분', '그림을 색칠하고 두꺼운 종이에 붙여요.'], ['10분', '조각을 오려요.'], ['7분', '섞어서 맞추고, 친구와 바꿔 해 봐요.']],
      ask: ['어느 조각부터 찾으면 쉬울까요?', '이 조각이 가장자리인 것을 어떻게 알았나요?', '그림의 어떤 부분을 보고 자리를 찾았나요?'],
      easier: '4조각으로 시작해요. 놓는 판 위에 올리면 모양만 보고도 맞출 수 있어요.', harder: '20조각을 놓는 판 없이 맞추거나, 내가 그린 그림으로 만들어요.',
      look: '선을 따라 차분히 오리는지, 색과 선이 이어지는 곳을 찾는지 살펴봐요.', home: '조각이 섞이지 않게 뒷면에 작은 표시를 해 두면 정리하기 쉬워요. 풀을 바른 뒤 충분히 말려야 잘 잘려요.',
    },
  },
  {
    id: 'doll', name: '옷 입히기 종이 인형', kind: 'cut', grades: [1, 3], minutes: 35,
    intro: '날씨와 하는 일에 맞춰 종이 인형의 옷을 갈아입혀요.',
    materials: ['조금 두꺼운 종이에 인쇄한 학습지 1장', '색연필', '가위'], standards: ['4미01-04', '4미02-03'], safety: '팔과 옷 사이처럼 좁은 곳은 종이를 돌려 가며 천천히 잘라요.',
    options: [{id: 'set', label: '옷', choices: [['season', '날씨에 맞는 옷'], ['job', '일할 때 입는 옷'], ['hanbok', '한복'], ['blank', '내가 꾸미는 옷']]}, {id: 'hair', label: '머리', choices: [['short', '짧은 머리'], ['long', '긴 머리']]}],
    example: o => at(27, 5, dressed(o.hair, CLOSET[o.set][0]), 0.74) + at(73, 5, dressed(hair(o), CLOSET[o.set][1]), 0.74),
    sheets: o => [{title: '옷 입히기 종이 인형', note: '색칠한 다음 바깥쪽 굵은 선을 따라 오려요. 어깨의 네모 고리는 뒤로 접어 걸어요.', body: at(45, 5, ringed(BODY + HEAD + (o.hair === 'long' ? LONG : SHORT) + BASE, 1, shape(BASE, '#fff', 0.4) + doll(o.hair, false) + fold('M-20 118.500H20', 0.7) + label(0, 126.5, '뒤로 접어 세워요', 3.8, {weight: 500, fill: GUIDE}))) + CLOSET[o.set].map((id, i) => at(...([[140, -14], [45, 126], [140, 108]] as Pt[])[i], wear(id))).join('') + CLOSET[o.set].map((id, i) => label(([108, 88, 108])[i], [8, 236, 136][i], WEAR[id].name, 4.4, {weight: 500})).join('') + legend(118, 244, ['cut', 'fold'])}],
    steps: [
      {text: '인형과 옷을 색칠해요. 무늬도 그려 넣어요.', art: o => at(24, 4, doll(o.hair, true), 0.4) + at(56, -4, WEAR[CLOSET[o.set][0]].art(true), 0.5) + crayon(66, 48, C.purple, -150, 0.6)},
      {text: '바깥쪽 굵은 선을 따라 고리까지 함께 오려요.', art: o => at(44, -10, wear(CLOSET[o.set][0]), 0.56) + scissors(12, 44, -25, 0.7)},
      {text: '인형 발밑의 칸을 뒤로 접어 세워요.', art: o => at(40, 3, shape(BASE, '#E9EDF2') + doll(o.hair, true), 0.39) + arrow(62, 40, 54, 52, 0.4)},
      {text: '옷의 고리를 어깨에 걸고 뒤로 접으면 완성이에요.', art: o => at(40, 3, dressed(o.hair, CLOSET[o.set][0]), 0.43) + [35.2, 44.8].map(x => stroke(ellPath(x, 17, 3.2), 1, C.red)).join('')},
    ],
    mine: '‘내가 꾸미는 옷’으로 십 년 뒤의 내가 입을 옷을 디자인해 보세요.',
    guide: {
      goal: '옷의 모양과 색이 쓰임에 따라 다르다는 것을 알고, 어울리는 색과 무늬로 꾸며요.',
      flow: [['5분', '오늘 입은 옷을 살펴보고 왜 골랐는지 이야기해요.'], ['12분', '인형과 옷을 색칠해요.'], ['13분', '오리고 고리를 접어요.'], ['5분', '옷을 갈아입히며 역할 놀이를 해요.']],
      ask: ['비 오는 날에는 어떤 옷이 좋을까요?', '소방관의 옷에는 왜 밝은 줄이 있을까요?', '한복에서 가장 마음에 드는 선은 어디인가요?'],
      easier: '옷 한 벌만 골라 만들고, 바깥 선에서 조금 떨어져 넉넉하게 잘라도 좋아요.', harder: '옷을 종이에 대고 그려 새로운 옷을 디자인하고, 모자와 가방도 만들어요.',
      look: '쓰임이나 날씨를 생각해 색과 무늬를 고르는지 살펴봐요.', home: '인형 뒤에 두꺼운 종이를 덧대면 오래 가지고 놀 수 있어요. 옷은 봉투에 모아 두세요.',
    },
  },
  {
    id: 'crown', name: '종이 왕관', kind: 'make', grades: [0, 1], minutes: 20,
    intro: '머리에 꼭 맞는 왕관을 만들어 오늘의 주인공이 돼요.',
    materials: ['조금 두꺼운 종이에 인쇄한 학습지 1장', '색연필', '안전 가위', '풀이나 테이프'], standards: ['4미02-02', '4미02-04'], safety: '스테이플러 심은 머리에 닿을 수 있어요. 풀이나 테이프로 붙여 주세요.',
    options: [{id: 'shape', label: '모양', choices: Object.entries(CROWNS).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => at(50, 62, animal('bear', {color: true, sw: 1.3}), 0.84) + at(50, 34, crown(o.shape, true, 1.2), 0.345),
    sheets: o => [{title: `종이 왕관 · ${CROWNS[o.shape].name}`, note: '왕관과 긴 띠 두 개를 오려 이어 붙여요. 머리 둘레에 맞춰 남는 띠는 잘라요.', body: at(95, 78, crown(o.shape, false)) + at(5, 130, band(false, '왕관 옆에 이어 붙이는 띠')) + at(5, 172, band(false, '머리 둘레에 맞춰 붙이는 띠')) + legend(48, 222, ['cut', 'fold', 'glue']), nameOnly: true}],
    steps: [
      {text: '왕관을 색칠하고 스티커나 무늬로 꾸며요.', art: o => at(40, 34, crown(o.shape, true, 1.3), 0.36) + crayon(62, 50, C.pink, -150, 0.6)},
      {text: '왕관과 긴 띠 두 개를 오려요.', art: o => at(40, 24, crown(o.shape, false, 1.6), 0.32) + at(11, 38, cut(boxPath(0, 0, 180, BH), 2.4), 0.32) + scissors(8, 52, -20, 0.6)},
      {text: '왕관 양쪽 끝에 띠를 이어 붙여요.', art: o => shape('M8 34H26V43H8ZM54 34H72V43H54Z', '#E3E6EB') + at(40, 34, crown(o.shape, true, 1.6), 0.24) + arrow(14, 24, 22, 32, 0.2) + arrow(66, 24, 58, 32, -0.2)},
      {text: '머리에 둘러 보고, 손가락 하나가 들어가게 붙여요.', art: o => at(40, 34, animal('bear', {color: true, sw: 1.6}), 0.5) + at(40, 17.5, crown(o.shape, true, 1.6), 0.205)},
    ],
    mine: '긴 띠에 나를 칭찬하는 말이나 좋아하는 것을 그려 넣어 보세요.',
    guide: {
      goal: '머리 둘레를 재어 몸에 맞는 것을 만들고, 자기 작품을 쓰고 뽐내요.',
      flow: [['3분', '어떤 날에 왕관을 쓰고 싶은지 이야기해요.'], ['8분', '왕관을 색칠하고 꾸며요.'], ['6분', '오리고 띠를 이어 붙여요.'], ['3분', '왕관을 쓰고 한 사람씩 소개해요.']],
      ask: ['왕관을 쓰니 어떤 기분이 드나요?', '내 머리 둘레는 띠 몇 개만큼일까요?', '친구의 왕관에서 멋진 곳은 어디인가요?'],
      easier: '뾰족한 곳은 어른이 미리 잘라 주고, 아이는 띠를 곧게 자르는 일을 맡아요.', harder: '색종이나 단추를 붙여 보석을 만들고, 왕관에 어울리는 망토도 꾸며요.',
      look: '좋아하는 색과 모양을 스스로 고르는지, 작품을 소중히 다루는지 살펴봐요.', home: '생일이나 가족 행사 때 사람 수만큼 뽑아 함께 써 보세요. 띠가 짧으면 종이를 더 이어 주세요.',
    },
  },
  {
    id: 'joint', name: '움직이는 종이 인형', kind: 'make', grades: [1, 3, 5], minutes: 35,
    intro: '할핀으로 팔다리를 이어 춤추는 인형을 만들어요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '색연필', '가위', '할핀 4개 (없으면 실과 단추)', '송곳 (어른이 써요)'], standards: ['4미02-02', '6미02-04'], safety: '구멍은 어른이 뚫어요. 할핀 끝은 뒤에서 넓게 벌리고 테이프로 덮어요.',
    options: [{id: 'who', label: '인형', choices: Object.entries(PUPPETS).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => at(50, 5 - PUPPETS[o.who].top * fit(o.who, 90), puppet(o.who, true, [140, -65, 18, -30]), fit(o.who, 90)),
    sheets: o => [{title: `움직이는 종이 인형 · ${PUPPETS[o.who].name}`, note: '다섯 조각을 오리고, 회색 동그라미에 구멍을 뚫어 할핀으로 이어요.', body: joints(o.who)}],
    steps: [
      {text: '다섯 조각을 색칠하고 바깥쪽 굵은 선을 따라 오려요.', art: o => at(40, 5 - PUPPETS[o.who].top * 0.36, PUPPETS[o.who].art(true), 0.36) + at(14, 18, PUPPETS[o.who].armArt(true), 0.4) + at(66, 18, PUPPETS[o.who].armArt(true), 0.4) + at(22, 34, flip(PUPPETS[o.who].legArt(true)), 0.4) + at(58, 34, PUPPETS[o.who].legArt(true), 0.4)},
      {text: '회색 동그라미에 어른과 함께 구멍을 뚫어요.', art: o => at(40, 14, PUPPETS[o.who].armArt(true) + pin(0, 0), 0.95) + arrow(58, 6, 46, 12, -0.2)},
      {text: '팔과 다리를 몸 뒤에 대고 할핀을 꽂아요.', art: o => at(28, 3 - PUPPETS[o.who].top * fit(o.who, 50), puppet(o.who, true, [20, -20, 0, 0]), fit(o.who, 50)) + at(62, 16, shape(ellPath(0, 0, 5, 2.4), '#E8C15A') + stroke('M-1 2V20M1 2V20', 1.2, '#B8923A')) + arrow(56, 40, 42, 28, 0.2)},
      {text: '할핀 다리를 양쪽으로 벌리고, 팔다리를 움직여 봐요.', art: o => at(40, 3 - PUPPETS[o.who].top * fit(o.who, 50), puppet(o.who, true, [130, -120, 25, -25]), fit(o.who, 50))},
    ],
    mine: '달리기, 만세, 인사하기 같은 자세를 만들고 배경 그림 앞에 세워 이야기를 꾸며 보세요.',
    guide: {
      goal: '몸이 관절에서 움직인다는 것을 알고, 움직임으로 느낌을 나타내요.',
      flow: [['5분', '팔과 다리가 어디에서 굽혀지는지 몸으로 해 봐요.'], ['10분', '조각을 색칠해요.'], ['12분', '오리고 할핀으로 이어요.'], ['8분', '자세를 바꾸며 이야기를 만들어요.']],
      ask: ['팔을 어디에 이어야 만세를 할 수 있을까요?', '기쁠 때와 슬플 때 자세는 어떻게 다른가요?', '더 잘 움직이게 하려면 무엇을 고칠까요?'],
      easier: '팔 두 개만 할핀으로 잇고 다리는 풀로 붙여요.', harder: '팔과 다리를 반으로 나누어 팔꿈치와 무릎도 움직이게 만들어요.',
      look: '움직여 보고 불편한 곳을 고치는지, 자세로 느낌을 나타내는지 살펴봐요.', home: '할핀은 문구점에서 살 수 있어요. 작은 부품이니 어린 동생이 입에 넣지 않게 해 주세요.',
    },
  },
];
