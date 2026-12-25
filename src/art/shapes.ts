// 반으로 접어 오리는 모양. x=0이 접는 선이고 오른쪽 절반만 적어요. 높이는 0~190이에요.
import {C, f, shape, stroke, fold, g} from './lib.ts';

export interface Half { name: string; d: string; c: string; hole: string[]; deco: [string, string][] }
const circ = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
export const HALVES: Record<string, Half> = {
  heart: {name: '하트', c: C.red, d: 'M0 42C8 12 38 0 60 9C92 24 90 70 64 106C44 134 16 158 0 180', hole: ['M0 78C4 62 20 58 29 66C40 77 32 94 22 106C14 116 5 124 0 132'], deco: [[circ(60, 40, 9), C.yellow], [circ(48, 96, 7), C.pink]]},
  butterfly: {name: '나비', c: C.blue, d: 'M0 46C5 46 7 51 7 58C16 22 48 2 78 14C92 42 80 84 46 96C74 102 78 134 62 156C44 172 16 158 7 126V146Q5 156 0 156', hole: ['M0 84L4 92L0 100'], deco: [['M26 60C32 36 52 22 68 28C72 46 60 70 34 80Z', C.yellow], [circ(46, 126, 14), C.orange], [circ(54, 46, 7), C.red]]},
  tree: {name: '나무', c: C.green, d: 'M0 6L32 56H17L49 104H28L66 156H12V184H0', hole: ['M0 66L10 78L0 90', 'M0 108L14 124L0 140'], deco: [[circ(20, 92, 5), C.red], [circ(38, 142, 6), C.yellow], [circ(13, 46, 4), C.orange]]},
  jar: {name: '항아리', c: '#C07F50', d: 'M0 14H27C33 14 33 24 28 27C24 34 28 40 40 48C74 70 82 112 60 148C50 164 36 170 33 182H0', hole: ['M0 80C6 72 18 74 18 84C28 84 30 96 20 100C24 110 12 118 6 110Q4 116 0 118'], deco: [['M23 34H0V42H33Q24 38 23 34Z', '#7A4A2B'], ['M52 158Q40 168 36 172H0V162H48Z', '#7A4A2B'], [circ(48, 94, 8), C.yellow]]},
  rocket: {name: '로켓', c: '#F5F6F8', d: 'M0 6C22 26 34 60 34 96V116L64 146V172L34 156H22L16 184L8 166L0 188', hole: ['M0 58A15 15 0 0 1 0 88'], deco: [['M0 6C12 17 21 32 27 48H0Z', C.red], ['M34 116L64 146V172L34 156Z', C.red], ['M0 104H34V114H0Z', C.blue], ['M22 156L16 184L8 166L0 188V156Z', C.orange]]},
  mushroom: {name: '버섯', c: C.cream, d: 'M0 12C50 12 86 50 84 90C82 104 44 104 25 101C26 130 30 150 36 170C30 184 10 184 0 184', hole: ['M0 30A15 15 0 0 1 0 60', 'M0 146C10 146 14 154 14 168H0'], deco: [['M0 12C50 12 86 50 84 90C82 104 44 104 25 101L0 100Z', C.red], [circ(40, 48, 9), '#fff'], [circ(60, 80, 7), '#fff'], [circ(22, 80, 7), '#fff']]},
};
export const HALF_CHOICES = Object.entries(HALVES).map(([k, h]) => [k, h.name] as [string, string]);
/** 가운데 이음매가 흰 줄로 보이지 않게 접는 선을 0.7만큼 넘겨 닫아요 */
const close = (d: string) => `${d}H-0.7V${d.match(/^M0 ([\d.]+)/)![1]}Z`;
const mirror = (s: string) => g('scale(-1 1)', s);

/** 펼친 모습. holes를 켜면 오려 낸 곳이 종이 바깥 색으로 보여요 */
export function whole(k: string, o: {color?: boolean; deco?: boolean; holes?: string; sw?: number; side?: 'both' | 'right' | 'left'} = {}) {
  const h = HALVES[k], sw = o.sw ?? 1;
  const paint = o.color ? (c: string) => c : () => '#fff', both = (s: string) => (o.side === 'right' ? s : o.side === 'left' ? mirror(s) : s + mirror(s));
  // 바탕 → 무늬 → 구멍 → 바깥 선 순서로 양쪽을 함께 그려야 가운데에 금이 보이지 않아요
  return both(shape(close(h.d), paint(h.c), 0, 'none')) + (o.deco ? both(h.deco.map(([d, c]) => shape(d, paint(c), sw * 0.8)).join('')) : '')
    + (o.holes ? both(h.hole.map(d => shape(close(d), o.holes!, 0, 'none')).join('')) + both(h.hole.map(d => stroke(d, sw * 0.8)).join('')) : '') + both(stroke(h.d, sw));
}
export const foldAxis = (y0: number, y1: number) => fold(`M0 ${f(y0)}V${f(y1)}`);
