// 동물 친구 여덟. 가운데(0,0)가 얼굴 한가운데예요. 가면·손가락 인형·주사위·따라 그리기가 함께 써요.
import {INK, ellPath as e, shape, stroke} from './lib.ts';

interface El { s: number; d: string; c?: string; line?: boolean }
export const ANIMALS: [string, string][] = [['rabbit', '토끼'], ['bear', '곰'], ['cat', '고양이'], ['tiger', '호랑이'], ['fox', '여우'], ['panda', '판다'], ['frog', '개구리'], ['pig', '돼지']];
export type Animal = string;

const two = (s: number, make: (k: 1 | -1) => string, c: string): El[] => [{s, d: make(-1), c}, {s, d: make(1), c}];
const smile = (y: number): El => ({s: 3, d: `M0 ${y - 3}V${y}Q-5 ${y + 6} -10 ${y + 1}M0 ${y}Q5 ${y + 6} 10 ${y + 1}`, line: true});
const eyes = (y = -3, r = 3.8) => two(3, k => e(k * 16, y, r), INK);
const cheeks = (y = 10) => two(5, k => e(k * 24, y, 4.8, 3.6), '#FBA9A0');
const headD = e(0, 0, 36, 32);

const COLOR: Record<string, [string, string]> = {
  rabbit: ['#FBE3E6', '#fff'], bear: ['#C98F5A', '#F6DFC0'], cat: ['#FFC25C', '#FFF1DC'], tiger: ['#F9A03A', '#fff'],
  fox: ['#F07F3C', '#fff'], panda: ['#FFFFFF', '#fff'], frog: ['#7CC86A', '#DDF3C8'], pig: ['#FBB6C2', '#FDDCE2'],
};

function face(a: Animal): El[] {
  const [m, l] = COLOR[a];
  const head: El = {s: 1, d: headD, c: m};
  switch (a) {
    case 'rabbit': return [...two(2, k => e(k * 15, -50, 9.5, 27, k * 8), m), ...two(5, k => e(k * 15, -48, 4.5, 18, k * 8), '#F78DA7'), head, ...eyes(), {s: 3, d: e(0, 7, 3.6, 2.6), c: '#F0564A'}, smile(14), ...cheeks()];
    case 'bear': return [...two(2, k => e(k * 27, -25, 12), m), ...two(5, k => e(k * 27, -25, 6), l), head, {s: 5, d: e(0, 13, 15, 12), c: l}, ...eyes(), {s: 3, d: e(0, 7, 5, 3.6), c: INK}, smile(14), ...cheeks(8)];
    case 'cat': return [...two(2, k => `M${k * 33} -13L${k * 31} -45L${k * 8} -31Z`, m), ...two(5, k => `M${k * 28} -20L${k * 27} -36L${k * 15} -29Z`, '#F78DA7'), head,
      {s: 5, d: 'M0 -31V-20M-9 -30L-7 -21M9 -30L7 -21', line: true}, ...eyes(), {s: 3, d: 'M-3.6 5H3.6L0 9.5Z', c: '#F0564A'}, smile(14), {s: 5, d: 'M19 6L33 4M19 11L31 13M-19 6L-33 4M-19 11L-31 13', line: true}];
    case 'tiger': return [...two(2, k => e(k * 27, -25, 11), m), ...two(5, k => e(k * 27, -25, 5.5), l), head, {s: 5, d: e(0, 13, 16, 12), c: l},
      {s: 5, d: 'M-10 -28Q0 -24 10 -28L8 -24Q0 -20 -8 -24ZM-8 -20Q0 -16 8 -20L6 -16Q0 -12.5 -6 -16Z', c: INK},
      ...two(5, k => `M${k * 35.6} -4L${k * 24} -1L${k * 35.9} 2ZM${k * 35} 7L${k * 25} 8L${k * 33} 12Z`, INK), ...eyes(), {s: 3, d: e(0, 7, 5, 3.4), c: '#F0564A'}, smile(14)];
    case 'fox': return [...two(2, k => `M${k * 35} -10L${k * 34} -50L${k * 6} -30Z`, m), ...two(5, k => `M${k * 30} -20L${k * 30} -38L${k * 17} -29Z`, '#5B4034'),
      {s: 1, d: 'M0 -32C22 -34 40 -18 38 2C32 14 14 34 0 36C-14 34 -32 14 -38 2C-40 -18 -22 -34 0 -32Z', c: m},
      ...two(5, k => `M${k * 38} 2C${k * 26} 2 ${k * 14} 6 0 20V36C${k * 14} 34 ${k * 32} 14 ${k * 38} 2Z`, l), ...eyes(-6), {s: 3, d: e(0, 21, 5, 4), c: INK}, {s: 3, d: 'M-7 29Q0 33 7 29', line: true}];
    case 'panda': return [...two(2, k => e(k * 27, -26, 12), '#3A3F47'), head, ...two(5, k => e(k * 16, -2, 8, 10.5, k * 24), '#3A3F47'), ...two(3, k => e(k * 16, -3, 3.8), INK), ...two(5, k => e(k * 15, -4.5, 1.3), '#fff'), {s: 3, d: e(0, 8, 4.4, 3.2), c: INK}, smile(15), ...cheeks(13)];
    case 'frog': return [...two(2, k => e(k * 17, -28, 12), m), head, ...two(2, k => e(k * 17, -28, 7.5), '#fff'), ...two(3, k => e(k * 17, -28, 3.8), INK), {s: 3, d: 'M-20 6Q0 22 20 6', line: true}, {s: 3, d: 'M-4 -5V-4.4M4 -5V-4.4', line: true}, ...cheeks(4)];
    default: return [...two(2, k => `M${k * 12} -30L${k * 36} -40Q${k * 38} -22 ${k * 32} -14Z`, '#F78DA7'), head, ...eyes(-6), {s: 3, d: e(0, 8, 12, 8.5), c: '#F78DA7'}, ...two(3, k => e(k * 4.4, 8, 1.8, 3), INK), {s: 3, d: 'M-8 22Q0 27 8 22', line: true}, ...cheeks(12)];
  }
}
function body(a: Animal): El[] {
  const [m, l] = COLOR[a], limb = a === 'panda' ? '#3A3F47' : m;
  return [...two(4, k => e(k * 14, 81, 11, 7), limb), ...two(4, k => e(k * 25, 48, 7.5, 16, -k * 28), limb), {s: 4, d: e(0, 54, 25, 29), c: m}, {s: 5, d: e(0, 59, 15, 19), c: l}];
}

export interface AnimalOpt { color?: boolean; body?: boolean; upto?: number; sw?: number; ghost?: boolean; eyeHoles?: boolean }
export function animal(a: Animal, o: AnimalOpt = {}) {
  const els = [...(o.body ? body(a) : []), ...face(a)], sw = o.sw ?? 1;
  return els.filter(x => x.s <= (o.upto ?? 9)).map(x => {
    if (o.ghost) return stroke(x.d, sw, '#B4BBC6', 'stroke-dasharray="1.6 1.6"');
    const now = o.upto !== undefined && x.s === o.upto;
    const line = o.upto === undefined || o.color ? INK : now ? '#E0382C' : '#A3ABB7';
    const w = now && !o.color ? sw * 1.5 : sw;
    if (x.line) return stroke(x.d, w, line);
    const small = x.c === INK;
    return shape(x.d, o.color || small ? (small && !o.color && o.upto !== undefined ? line : x.c) : '#fff', w, line);
  }).join('');
}
export const animalOutline = (a: Animal, withBody: boolean) => [...(withBody ? body(a) : []), ...face(a)].filter(x => x.s <= 2 || x.s === 4).map(x => x.d).join('');
/** 가면에서 눈구멍을 뚫을 자리 */
export const eyeY = (a: Animal) => (a === 'frog' ? -28 : a === 'fox' || a === 'pig' ? -6 : -3);
export const eyeX = (a: Animal) => (a === 'frog' ? 17 : 16);
export const animalTop = (a: Animal) => ({rabbit: -78, cat: -45, fox: -50, frog: -40, pig: -40}[a] ?? -38);
