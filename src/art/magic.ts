// 눈을 속이고 움직이는 그림 일곱 가지: 볼록 줄무늬, 직선으로 그리는 곡선, 요리조리 그림, 넘기면 움직이는 책, 뒤죽박죽 친구 책, 일어서는 종이 도시, 얼룩 친구
import {animal} from './animals.ts';
import {star} from './craft.ts';
import {HALVES} from './shapes.ts';
import {BRIGHT, C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, label, legend, newId, polar, poly, rng, scissors, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
const range = (n: number) => Array.from({length: n}, (_, i) => i);
const pencil = (x: number, y: number, rot = -50) => at(x, y, shape('M0 0L4 -2.4H22V2.4H4Z', C.yellow, 0.5) + shape('M0 0L4 -2.4V2.4Z', '#F5E1C3', 0.5) + shape(boxPath(22, -2.4, 4, 4.8), C.pink, 0.5), 0.8, rot);

/* ───────── 볼록 솟는 줄무늬 ───────── */
/** M L H V C 길을 점으로 나눠요 */
export function flat(d: string): Pt[] {
  const out: Pt[] = [];
  for (const [, c, a] of d.matchAll(/([MLHVC])([^A-Z]*)/g)) {
    const n = (a.match(/-?[\d.]+/g) ?? []).map(Number);
    if (c === 'H') out.push([n[0], out.at(-1)![1]]); else if (c === 'V') out.push([out.at(-1)![0], n[0]]);
    else if (c === 'C') for (let i = 0; i < n.length; i += 6) { const p = out.at(-1)!; for (let j = 1; j <= 16; j++) { const t = j / 16, u = 1 - t; out.push([0, 1].map(q => u ** 3 * p[q] + 3 * u * u * t * n[i + q] + 3 * u * t * t * n[i + 2 + q] + t ** 3 * n[i + 4 + q]) as Pt); } }
    else for (let i = 0; i < n.length; i += 2) out.push([n[i], n[i + 1]]);
  }
  return out;
}
const BUMPS: Record<string, string> = {heart: '하트', ball: '공', bubble: '방울 셋', drop: '물방울'};
const round = (x: number, y: number, r: number) => range(72).map(i => polar(x, y, r, (i * Math.PI) / 36));
/** 가운데가 0, 높이가 1쯤인 모양의 테두리. 위아래로 끊기는 곳이 적은 모양이라야 줄이 매끄러워요 */
const bump = (id: string): Pt[][] => {
  if (id === 'ball') return [round(0, 0, 0.44)];
  if (id === 'bubble') return [round(-0.17, -0.24, 0.27), round(0.24, 0.06, 0.2), round(-0.13, 0.34, 0.23)];
  const h = id === 'heart' ? flat(HALVES.heart.d).map(([x, y]) => [x / 215, (y - 94) / 205] as Pt) : flat('M0 -52C6 -30 34 -8 34 16C34 36 18 48 0 48').map(([x, y]) => [x / 100, y / 100] as Pt);
  return [[...h, ...h.map(([x, y]) => [-x, y] as Pt).reverse()]];
};
/** 가로줄 n+1개의 높이. 모양 안에서는 가운데 줄 사이가 넓고 가장자리로 갈수록 촘촘해져서 공처럼 솟아 보여요. 줄끼리는 절대 겹치지 않아요 */
export function ridges(id: string, W: number, H: number, n: number, step = 1.6) {
  const ps = bump(id).map(l => l.map(([x, y]) => [W / 2 + x * W, H / 2 + y * Math.min(W * 1.02, H * 0.85)] as Pt)), cols = Math.round(W / step);
  const spans = range(cols + 1).map(c => { const x = (c * W) / cols + 1e-6, ys: number[] = []; ps.forEach(p => p.forEach((a, j) => { const b = p[(j + 1) % p.length]; if (a[0] <= x !== b[0] <= x) ys.push(a[1] + ((x - a[0]) * (b[1] - a[1])) / (b[0] - a[0])); })); return ys.sort((a, b) => a - b); });
  return range(n + 1).map(i => spans.map(ys => { const Y = (i * H) / n; for (let q = 0; q + 1 < ys.length; q += 2) if (Y > ys[q] && Y < ys[q + 1]) { const w = ys[q + 1] - ys[q], u = (Y - ys[q]) / w; return ys[q] + w * (0.16 * u + 0.42 * (1 - Math.cos(Math.PI * u))); } return Y; }));
}
function opArt(id: string, W: number, H: number, n: number, paint: (i: number) => string, sw = 0.5) {
  const r = ridges(id, W, H, n), X = (c: number) => (c * W) / (r[0].length - 1);
  return range(n).map(i => shape(poly([...r[i].map((y, c) => [X(c), y] as Pt), ...r[i + 1].map((y, c) => [X(c), y] as Pt).reverse()]), paint(i), sw)).join('') + stroke(boxPath(0, 0, W, H), sw * 1.6);
}
const OPC: Record<string, [string, string]> = {heart: [C.red, '#FFE3DC'], ball: [C.navy, C.sky], bubble: [C.purple, '#FFE9A8'], drop: [C.teal, '#FFF1DC']};
const two = (id: string) => (i: number) => OPC[id][i % 2];

/* ───────── 직선으로 그리는 곡선 ───────── */
interface Web { name: string; rule: string; lines: [number, number][]; pts: Pt[]; no: string[]; base: string }
const web = (pts: Pt[], no: string[], lines: [number, number][], name: string, rule: string, base: string): Web => ({name, rule, lines, pts, no, base});
const ring = (n: number) => range(n).map(i => polar(95, 95, 84, (i * 2 * Math.PI) / n));
const mul = (n: number, m: number, name: string, rule: string) => web(ring(n), range(n).map(i => String(i || n)), range(n - 1).map(i => [i + 1, ((i + 1) * m) % n] as [number, number]).filter(([a, b]) => a !== b), name, rule, ellPath(95, 95, 84));
const arm = (a: Pt, b: Pt, n: number) => range(n).map(i => [a[0] + ((b[0] - a[0]) * (i + 1)) / n, a[1] + ((b[1] - a[1]) * (i + 1)) / n] as Pt);
export const WEBS: Record<string, Web> = {
  star: (() => { const n = 12, o: Pt = [95, 95], tips: Pt[] = [[95, 9], [181, 95], [95, 181], [9, 95]], pts = tips.flatMap(t => arm(o, t, n)), no = tips.flatMap((_, q) => range(n).map(i => String(q % 2 ? n - i : i + 1)));
    return web(pts, no, range(4).flatMap(q => range(n).map(i => [q * n + i, ((q + 1) % 4) * n + (n - 1 - i)] as [number, number])), '별빛', '이웃한 두 선에서 같은 수끼리 이어요. 1은 1과, 2는 2와!', 'M95 9V181M9 95H181'); })(),
  heart: mul(36, 2, '사과 하트', '두 배가 되는 수와 이어요. 36이 넘으면 36을 빼요.'),
  shell: mul(40, 3, '조개', '세 배가 되는 수와 이어요. 40이 넘으면 40을 빼고, 또 넘으면 한 번 더 빼요.'),
  leaf: (() => { const n = 16, A: Pt = [12, 12], B: Pt = [178, 12], D: Pt = [178, 178], E: Pt = [12, 178], pts = [...arm(A, E, n), ...arm(E, D, n), ...arm(D, B, n), ...arm(B, A, n)], num = range(n).map(i => String(i + 1));
    return web(pts, [...num, ...num, ...num, ...num], [0, 2].flatMap(q => range(n).map(i => [q * n + i, (q + 1) * n + i] as [number, number])), '잎사귀', '왼쪽과 아래쪽, 오른쪽과 위쪽에서 같은 수끼리 이어요.', 'M12 12H178V178H12Z'); })(),
};
const HUE = [C.red, C.orange, C.yellow, C.green, C.teal, C.blue, C.purple, C.pink];
const lineArt = (id: string, upto: number, c: boolean, sw = 0.6) => { const w = WEBS[id], n = Math.round(w.lines.length * upto); return stroke(w.base, sw * 1.4) + w.lines.slice(0, n).map(([a, b], i) => stroke(poly([w.pts[a], w.pts[b]], false), sw, c ? HUE[Math.floor((i / w.lines.length) * 8)] : '#8B93A0')).join(''); };
function webSheet(id: string) {
  const w = WEBS[id], out = (p: Pt, i: number): Pt => {
    if (id === 'star') return Math.abs(p[0] - 95) < 0.1 ? [p[0] + 4, p[1] + 1.2] : [p[0], p[1] + 5];
    if (id === 'leaf') return [[p[0] - 4.6, p[1] + 1.2], [p[0], p[1] + 5.4], [p[0] + 4.6, p[1] + 1.2], [p[0], p[1] - 2.6]][Math.floor(i / 16)] as Pt;
    const d = Math.hypot(p[0] - 95, p[1] - 95); return [95 + ((p[0] - 95) * 89) / d, 95 + ((p[1] - 95) * 89) / d + 1.2];
  };
  const pairs = id === 'heart' || id === 'shell' ? w.lines.map(([a, b]) => `${w.no[a]}→${w.no[b]}`) : [];
  return stroke(w.base, 0.5) + w.lines.slice(0, 3).map(([a, b]) => stroke(poly([w.pts[a], w.pts[b]], false), 0.35, '#8B93A0')).join('') + w.pts.map((p, i) => dot(p[0], p[1], 0.9) + label(...out(p, i), w.no[i], 3.5, {weight: 500})).join('')
    + shape(boxPath(0, 196, 190, pairs.length ? 46 : 22), '#fff', 0.5) + label(6, 204, '잇는 규칙', 5, {anchor: 'start'}) + label(6, 212, w.rule, 4.6, {anchor: 'start', weight: 500}) + pairs.map((t, i) => label(14 + (i % 10) * 18, 220 + Math.floor(i / 10) * 6, t, 3.7, {weight: 500})).join('');
}

/* ───────── 요리조리 두 얼굴 그림 ───────── */
const SW = 15, SN = 6, AW = SW * SN, AH = 150;
type Pic = (c: boolean) => string;
const hut = (c: boolean, night: boolean) => shape('M0 128Q30 112 58 122T90 118V150H0Z', k(c, night ? '#2F6B57' : '#A9D98F'), 0.8) + shape(boxPath(24, 92, 42, 40), k(c, night ? '#8C7BB5' : '#FFE9B8'), 0.9) + shape('M17 94L45 68L73 94Z', k(c, night ? '#6A3C5B' : C.red), 0.9) + shape(boxPath(39, 108, 12, 24), k(c, C.brown), 0.8) + [28, 53].map(x => shape(boxPath(x, 100, 9, 9), k(c, night ? C.yellow : C.sky), 0.7)).join('');
const eggD = 'M45 42C66 42 77 74 77 94C77 116 63 128 45 128C27 128 13 116 13 94C13 74 24 42 45 42Z';
const nest = (c: boolean) => shape('M4 112H86Q82 142 45 142T4 112Z', k(c, '#C89B62'), 0.9) + stroke('M10 120L30 126M24 116L48 124M44 134L70 122M60 116L80 124M18 132L40 136', 0.7);
export const chick = (c: boolean, wing = 0) => shape(ellPath(0, 0, 25, 27), k(c, C.yellow), 0.9) + shape('M-4 -26Q-6 -36 0 -34Q2 -40 5 -33Q10 -33 5 -26Z', k(c, C.orange), 0.8) + dot(-9, -6, 2.4) + dot(9, -6, 2.4) + shape('M-5 1H5L0 8Z', k(c, C.orange), 0.8) + [-1, 1].map(d => shape(`M${d * 21} ${-2 - wing}Q${d * 37} ${4 - wing * 2.6} ${d * 23} 13Z`, k(c, '#F6B93B'), 0.8)).join('');
const head = (c: boolean) => shape(ellPath(45, 84, 36, 39), k(c, '#FFDDB8'), 0.9) + shape('M9 78C6 28 84 28 81 78C74 60 62 54 45 58C30 54 16 62 9 78Z', k(c, '#5B4034'), 0.9);
export const TWINS: Record<string, {name: string; a: Pic; b: Pic; t: [string, string]}> = {
  day: {name: '낮과 밤', t: ['낮', '밤'], a: c => shape(boxPath(0, 0, AW, AH), k(c, '#CDEBFA'), 0) + shape(star(24, 12, 0.72), k(c, C.orange), 0.8, INK, 'transform="translate(26 32)"') + shape(ellPath(26, 32, 14), k(c, C.yellow), 0.8) + shape('M50 48C44 48 44 38 51 38C52 29 66 29 68 37C77 34 82 47 73 48Z', '#fff', 0.8) + hut(c, false),
    b: c => shape(boxPath(0, 0, AW, AH), k(c, '#33406F'), 0) + shape('M62 14A20 20 0 1 0 76 46A16 16 0 0 1 62 14Z', k(c, C.yellow), 0.8) + [[16, 20, 6], [32, 46, 4.5], [78, 62, 4], [12, 66, 4]].map(([x, y, r]) => at(x, y, shape(star(r), k(c, '#FFF3B0'), 0.7))).join('') + hut(c, true)},
  egg: {name: '알과 병아리', t: ['알', '병아리'], a: c => shape(boxPath(0, 0, AW, AH), k(c, '#FDF0DC'), 0) + shape(eggD, k(c, '#FFFDF6'), 0.9) + shape('M16 80L25 72L34 80L45 72L56 80L65 72L74 80L76 92L65 84L56 92L45 84L34 92L25 84L14 92Z', k(c, C.pink), 0.7) + shape(ellPath(34, 60, 4.4), k(c, C.sky), 0.7) + shape(ellPath(55, 60, 4.4), k(c, C.sky), 0.7) + nest(c),
    b: c => shape(boxPath(0, 0, AW, AH), k(c, '#E3F4E4'), 0) + at(45, 84, chick(c, 6), 1.22) + shape('M12 100L22 92L32 101L45 92L58 101L68 92L78 100C78 118 64 128 45 128C27 128 12 118 12 100Z', k(c, '#FFFDF6'), 0.9) + nest(c)},
  mood: {name: '우는 얼굴과 웃는 얼굴', t: ['우는 얼굴', '웃는 얼굴'], a: c => shape(boxPath(0, 0, AW, AH), k(c, '#C9D6E8'), 0) + [12, 30, 50, 72].map((x, i) => shape(`M${x} ${8 + (i % 2) * 10}q5 9 0 11q-5 -2 0 -11Z`, k(c, C.blue), 0.6)).join('') + shape('M10 150Q14 124 45 124T80 150Z', k(c, C.navy), 0.9) + head(c) + stroke('M23 73Q29 68 36 72M54 72Q61 68 67 73M35 108Q45 98 55 108', 1.4) + dot(30, 82, 3) + dot(60, 82, 3) + [27, 63].map(x => shape(`M${x} 89q6 11 0 14q-6 -3 0 -14Z`, k(c, C.sky), 0.7)).join(''),
    b: c => shape(boxPath(0, 0, AW, AH), k(c, '#FFF0BF'), 0) + [[14, 18, C.pink], [44, 14, C.teal], [76, 20, C.orange]].map(([x, y, v]) => at(x as number, y as number, shape(star(7, 5, 0.6), k(c, v as string), 0.7))).join('') + shape('M10 150Q14 124 45 124T80 150Z', k(c, C.orange), 0.9) + head(c) + stroke('M22 82Q29 73 36 82M54 82Q61 73 68 82', 1.6) + shape('M31 95H59Q56 113 45 113T31 95Z', k(c, C.red), 0.9) + shape(ellPath(20, 94, 5, 3.6), k(c, '#FBA9A0'), 0.6) + shape(ellPath(70, 94, 5, 3.6), k(c, '#FBA9A0'), 0.6)},
  pets: {name: '토끼와 호랑이', t: ['토끼', '호랑이'], a: c => shape(boxPath(0, 0, AW, AH), k(c, '#E3F4E4'), 0) + at(45, 90, animal('rabbit', {color: c, sw: 0.9}), 1.1), b: c => shape(boxPath(0, 0, AW, AH), k(c, '#FFF1DC'), 0) + at(45, 78, animal('tiger', {color: c, sw: 0.9}), 1.14)},
};
const strip = (inner: string, i: number) => { const id = newId('sl'); return `<clipPath id="${id}"><path d="${boxPath(i * SW, 0, SW, AH)}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const woven = (set: string, c: boolean) => { const a = TWINS[set].a(c), b = TWINS[set].b(c); return range(SN).map(i => at(i * SW, 0, strip(a, i)) + at((i + 1) * SW, 0, strip(b, i))).join(''); };
/** 지그재그로 세운 모습. a와 b는 두 면이 보이는 너비 */
function zigzag(set: string, a: number, b: number, s: number) {
  const A = TWINS[set].a(true), B = TWINS[set].b(true), d = 5, m = (w: number, x: number, dy: number, y: number, inner: string, dark: string, i: number) => `<g transform="translate(${f(x)} ${f(y)}) matrix(${f(w / SW)} ${f(dy / SW)} 0 1 0 0) translate(${-i * SW} 0)">${strip(inner, i)}<path d="${boxPath(i * SW, 0, SW, AH)}" fill="${dark}" stroke="${INK}" stroke-width="0.7"/></g>`;
  return g(`scale(${s})`, range(SN).map(i => m(a, i * (a + b), d, 0, A, a >= b ? '#0000' : '#0002', i) + m(b, i * (a + b) + a, -d, d, B, b >= a ? '#0000' : '#0002', i)).join(''));
}

/* ───────── 넘기면 움직이는 책 ───────── */
export const FW = 95, FH = 60, FN = 16, BIND = 17;
type Frame = (t: number, i: number, c: boolean) => string;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const FLIPS: Record<string, {name: string; draw: Frame}> = {
  flower: {name: '씨앗이 꽃으로', draw: (t, _i, c) => { const h = clamp((t - 0.08) / 0.55) * 30, l = clamp((t - 0.3) / 0.3), b = clamp((t - 0.55) / 0.35), y = 50 - h;
    return shape(ellPath(8 + t * 58, 20 - Math.sin(t * Math.PI) * 9, 5), k(c, C.yellow), 0.6) + shape('M0 50H76V60H0Z', k(c, '#C89B62'), 0.6) + (h < 2 ? shape(ellPath(38, 53, 2.6, 1.8), k(c, C.brown), 0.6) : stroke(`M38 50Q${f(38 + Math.sin(t * 9) * 2)} ${f(50 - h / 2)} 38 ${f(y)}`, 1.5, c ? C.green : INK)) + (l > 0.05 ? [-1, 1].map(d => shape(`M38 44Q${f(38 + d * 10 * l)} ${f(44 - 9 * l)} ${f(38 + d * 14 * l)} ${f(44 - 3 * l)}Q${f(38 + d * 8 * l)} 45 38 44Z`, k(c, C.green), 0.6)).join('') : '')
      + (b > 0.02 ? range(6).map(q => { const p = polar(38, y, 6.4 * b, (q * Math.PI) / 3); return shape(ellPath(...p, 4.2 * b), k(c, C.pink), 0.6); }).join('') + shape(ellPath(38, y, 3.8 * b + 0.6), k(c, C.yellow), 0.6) : h > 8 ? shape(ellPath(38, y, 1.6 + h / 24, 2.2 + h / 16), k(c, C.green), 0.6) : ''); }},
  ball: {name: '통통 튀는 공', draw: (t, i, c) => { const p = (i % 8) / 8, up = 4 * p * (1 - p), sq = p === 0 ? 0.66 : p === 0.125 || p === 0.875 ? 1.12 : 1, r = 8, x = 10 + t * 56, y = 50 - (p === 0 ? r * sq : r + up * 30);
    return stroke('M0 50H76', 0.8) + shape(ellPath(x, 52.5, 8 - up * 5, 1.5), '#C9CED6', 0, 'none') + `<g transform="translate(${f(x)} ${f(y)}) scale(${f(1 / sq)} ${f(sq)}) rotate(${f(t * 300)})">${shape(ellPath(0, 0, r), k(c, C.red), 0.7) + shape(star(4.6), k(c, C.yellow), 0.6)}</g>`; }},
  egg: {name: '알에서 나온 병아리', draw: (_t, i, c) => { const wob = i < 6 ? [0, -9, 9, -9, 9, 0][i] : 0, open = clamp((i - 8) / 5), jag = 'L-9 1L-4.5 -3L0 1.5L4.5 -3L9 1L14 -2';
    const low = shape(`M-14 -2${jag}C15 11 8 17 0 17S-15 11 -14 -2Z`, k(c, '#FFF7E6'), 0.7), top = shape(`M-14 -2${jag}C13 -12 7 -20 0 -20S-13 -12 -14 -2Z`, k(c, '#FFF7E6'), 0.7);
    return stroke('M0 50H76', 0.8) + at(38, 33, (i < 7 ? shape('M0 -20C8 -20 15 -8 15 2C15 11 8 17 0 17S-15 11 -15 2C-15 -8 -8 -20 0 -20Z', k(c, '#FFF7E6'), 0.7) + (i > 3 ? stroke(`M-14 -2${jag.split('L').slice(0, i - 1).join('L')}`, 0.8) : '') : (i > 8 ? at(0, 6 - open * 14, chick(c, i > 12 ? (i % 2) * 16 : 0), 0.46) : '') + low + at(open * 17, -open * 9, top, 1, open * 46)), 1, wob); }},
  mine: {name: '내가 그리기', draw: (t, i) => stroke('M0 50H76', 0.5, '#AEB6C2') + shape(ellPath(8 + t * 60, 40 - Math.abs(Math.sin((i * Math.PI) / 5)) * 26, 3), '#fff', 0.4, '#AEB6C2')},
};
const frame = (set: string, i: number, c: boolean) => FLIPS[set].draw(i / (FN - 1), i, c);
export const cardOf = (i: number, art: string) => cut(boxPath(0, 0, FW, FH)) + stroke(`M${BIND} 0V${FH}`, 0.3, '#AEB6C2') + label(BIND / 2, 10, String(i + 1), 6) + `<text transform="translate(${BIND / 2 + 1.4} 38) rotate(-90)" font-size="4" text-anchor="middle" font-weight="500" fill="${GUIDE}">집는 곳</text>` + at(BIND + 1, 0, art);
const card = (set: string, i: number) => cardOf(i, frame(set, i, false));
const flipbook = (set: string, i: number) => [4, 3, 2, 1].map(q => shape(boxPath(q, q, 92, 58), '#fff', 0.5)).join('') + shape(boxPath(0, 0, 92, 58), '#fff', 0.8) + at(BIND, 0, frame(set, i, true), 0.96) + shape('M2 22H12V36H2Z', '#4A5058', 0.6) + stroke('M12 24H20V34H12', 1, '#8B93A0');

/* ───────── 뒤죽박죽 친구 책 ───────── */
// 한 사람은 84×240, 머리·몸·다리가 80씩이에요. 목은 x 32~52, 허리는 x 26~58에서 만나야 어떻게 섞어도 이어져요.
export const NECK = [32, 52], WAIST = [26, 58];
const eye = (x: number, y: number, r: number, c: boolean) => shape(ellPath(x, y, r), '#fff', 0.8) + dot(x + r * 0.2, y + r * 0.15, r * 0.5) + (c ? '' : '');
type Three = [Pic, Pic, Pic];
export const CREW: Record<string, {name: string; p: Three}> = {
  robot: {name: '로봇', p: [
    c => shape(boxPath(32, 64, 20, 16), k(c, '#C5CDD8'), 0.9) + stroke('M32 70H52M32 75H52', 0.7) + stroke('M42 22V10', 1.2) + shape(ellPath(42, 8, 4.5), k(c, C.red), 0.9) + [10, 66].map(x => shape(boxPath(x, 36, 8, 16), k(c, C.orange), 0.9)).join('') + shape('M22 22H62Q66 22 66 26V62Q66 66 62 66H22Q18 66 18 62V26Q18 22 22 22Z', k(c, '#9CC9EA'), 1) + eye(31, 38, 6.5, c) + eye(53, 38, 6.5, c) + shape(boxPath(28, 52, 28, 7), k(c, '#fff'), 0.8) + stroke('M35 52V59M42 52V59M49 52V59', 0.7),
    c => stroke('M18 96Q7 106 11 122M66 96Q77 106 73 122', 5.4) + stroke('M18 96Q7 106 11 122M66 96Q77 106 73 122', 3.8, k(c, '#C5CDD8')) + [11, 73].map(x => shape(`M${x - 5} 120Q${x - 8} 132 ${x - 2} 134V127H${x + 2}V134Q${x + 8} 132 ${x + 5} 120Z`, k(c, C.orange), 0.9)).join('') + shape('M32 80H52V86H68V144H58V160H26V144H16V86H32Z', k(c, '#9CC9EA'), 1) + shape(boxPath(24, 96, 36, 24), k(c, '#EAF4FB'), 0.8) + stroke('M28 110L34 104L40 113L46 101L51 108H56', 1, c ? C.red : INK) + [28, 42, 56].map((x, i) => shape(ellPath(x, 131, 4), k(c, [C.red, C.yellow, C.green][i]), 0.8)).join(''),
    c => shape('M26 160H58V174H26Z', k(c, '#C5CDD8'), 0.9) + [28, 46].map(x => shape(boxPath(x, 174, 10, 42), k(c, '#9CC9EA'), 0.9) + stroke(`M${x} 188h10M${x} 200h10`, 0.7)).join('') + shape('M14 230V222Q16 214 28 214H39V230Z', k(c, C.orange), 0.9) + shape('M70 230V222Q68 214 56 214H45V230Z', k(c, C.orange), 0.9)]},
  dino: {name: '공룡', p: [
    c => [[20, 26, -40], [31, 14, -18], [46, 11, 8], [59, 18, 32]].map(([x, y, r]) => at(x, y, shape('M-6 6L0 -8L6 6Z', k(c, C.orange), 0.9), 1, r)).join('') + shape('M32 80V70C16 68 12 54 14 42C16 22 32 16 46 17C64 18 72 30 73 42C79 48 80 64 66 67C60 69 56 69 52 69V80Z', k(c, '#8CCB72'), 1) + eye(33, 38, 7, c) + eye(54, 36, 7, c) + dot(66, 49, 1.2) + dot(72, 51, 1.2) + shape('M30 56Q50 62 74 56Q68 65 54 65Q38 65 30 56Z', '#fff', 0.8) + stroke('M40 58.6V64M48 59.6V65M57 59.4V65M65 58V63.6', 0.7),
    c => shape('M22 128Q6 130 4 150Q14 142 27 148Z', k(c, '#8CCB72'), 0.9) + shape('M32 80H52C54 92 72 100 70 124C70 142 60 150 58 160H26C24 150 14 142 14 124C12 100 30 92 32 80Z', k(c, '#8CCB72'), 1) + shape('M42 96C56 98 60 112 58 128C56 146 50 156 42 156S28 146 26 128C24 112 28 98 42 96Z', k(c, '#E7F3C4'), 0.8) + stroke('M28 114H56M26.5 126H57.5M28 138H55.5', 0.7) + [-1, 1].map(d => shape(`M${42 + d * 24} 102Q${42 + d * 39} 106 ${42 + d * 34} 118L${42 + d * 29} 121L${42 + d * 27} 116Q${42 + d * 28} 112 ${42 + d * 22} 110Z`, k(c, '#6DB355'), 0.9)).join(''),
    c => [-1, 1].map(d => shape(`M42 160H${42 + d * 16}C${42 + d * 32} 176 ${42 + d * 28} 206 ${42 + d * 22} 214H${42 + d * 34}Q${42 + d * 40} 230 ${42 + d * 30} 230H${42 + d * 5}V214Q${42 + d * 4} 190 42 184Z`, k(c, '#8CCB72'), 0.9) + [12, 21, 30].map(q => shape(`M${42 + d * q - 3.4} 230a3.4 4.6 0 0 1 6.8 0Z`, '#fff', 0.7)).join('')).join('')]},
  king: {name: '임금님', p: [
    c => shape('M14 40Q10 66 24 70H60Q74 66 70 40Z', k(c, '#7A4A2B'), 0.9) + shape(boxPath(32, 60, 20, 20), k(c, '#FFD9B0'), 0.9) + shape(ellPath(42, 46, 23, 24), k(c, '#FFE1BF'), 1) + shape('M20 30L16 8L30 18L42 4L54 18L68 8L64 30Q42 24 20 30Z', k(c, C.yellow), 1) + [[16, 8], [42, 4], [68, 8]].map(([x, y]) => shape(ellPath(x, y, 2.6), k(c, C.red), 0.7)).join('') + dot(33, 44, 2.3) + dot(51, 44, 2.3) + shape(ellPath(27, 52, 3.6, 2.6), k(c, '#FBA9A0'), 0.4) + shape(ellPath(57, 52, 3.6, 2.6), k(c, '#FBA9A0'), 0.4) + shape('M42 53Q34 50 30 57Q37 60 42 56Q47 60 54 57Q50 50 42 53Z', k(c, '#7A4A2B'), 0.8) + stroke('M38 62Q42 65 46 62', 0.9),
    c => shape('M32 80H52C70 84 78 102 80 128L68 132L62 118L58 160H26L22 118L16 132L4 128C6 102 14 84 32 80Z', k(c, C.red), 1) + shape('M36 80H48V160H36Z', '#fff', 0.8) + [90, 104, 118, 146].map((y, i) => shape(ellPath(42, y, 1.6, 2.4), k(c, INK), 0.6) + (i ? '' : '')).join('') + shape('M27 130H57V137H27Z', k(c, C.yellow), 0.8) + shape(boxPath(37, 128, 10, 11), k(c, C.orange), 0.8) + [10, 74].map(x => shape(ellPath(x, 134, 5.4), k(c, '#FFE1BF'), 0.8)).join('') + shape('M24 82Q42 98 60 82L62 90Q42 108 22 90Z', '#fff', 0.8),
    c => shape('M26 160H58L68 204H16Z', k(c, C.purple), 1) + stroke('M34 162L30 203M42 160V204M50 162L54 203', 0.7) + shape('M16 204H68V210H16Z', '#fff', 0.8) + [32, 52].map(x => shape(boxPath(x - 4, 210, 8, 10), '#fff', 0.8)).join('') + shape('M36 230V221H27Q14 222 14 230Z', k(c, C.navy), 0.9) + shape('M48 230V221H57Q70 222 70 230Z', k(c, C.navy), 0.9)]},
  alien: {name: '외계인', p: [
    c => [[24, 12, -8], [42, 8, 0], [60, 12, 8]].map(([x, y, d]) => stroke(`M${x - d} 34Q${x} 26 ${x} ${y}`, 1.4) + shape(ellPath(x, y, 6.5), '#fff', 0.9) + dot(x + 1, y + 1, 2.8)).join('') + shape('M32 80V72C12 72 8 54 14 42C20 28 32 26 42 26S64 28 70 42C76 54 72 72 52 72V80Z', k(c, '#C6A2EA'), 1) + shape('M26 52Q42 48 58 52Q56 67 42 67T26 52Z', k(c, '#5B3B80'), 0.9) + shape('M32 51.5L35 57L38 50.8ZM46 50.8L49 57L52 51.5Z', '#fff', 0.7) + [[20, 46, 3], [64, 46, 3], [66, 58, 2], [18, 58, 2]].map(([x, y, r]) => shape(ellPath(x, y, r), k(c, C.pink), 0.6)).join(''),
    c => [-1, 1].flatMap(d => [96, 122].map(y => shape(`M${42 + d * 20} ${y - 5}Q${42 + d * 36} ${y - 4} ${42 + d * 37} ${y + 14}Q${42 + d * 34} ${y + 19} ${42 + d * 30} ${y + 14}Q${42 + d * 30} ${y + 5} ${42 + d * 20} ${y + 6}Z`, k(c, '#C6A2EA'), 0.9))).join('') + shape('M32 80H52C56 86 66 90 66 110C66 130 56 140 58 160H26C28 140 18 130 18 110C18 90 28 86 32 80Z', k(c, C.teal), 1) + shape(star(13), k(c, C.yellow), 0.9, INK, 'transform="translate(42 112)"') + stroke('M25 138Q42 146 59 138M26 150Q42 157 58 150', 0.8),
    c => shape('M26 160H58C64 176 78 196 76 214C75 224 64 224 64 214C64 206 58 198 55 192C56 206 56 222 48 228C40 230 40 220 42 210C42 220 42 230 34 228C27 222 28 206 29 192C26 198 20 206 20 214C20 224 9 224 8 214C6 196 20 176 26 160Z', k(c, '#C6A2EA'), 1) + [[34, 174], [50, 176], [42, 188], [20, 200], [66, 202], [35, 212], [50, 213]].map(([x, y]) => shape(ellPath(x, y, 2.3), k(c, C.pink), 0.6)).join('')]},
};
const CREWS = Object.keys(CREW);
const blankPal: Pic = () => [80, 160].map((y, i) => { const [a, b] = i ? WAIST : NECK; return stroke(`M${a} ${y - 5}v10M${b} ${y - 5}v10`, 0.9); }).join('') + ['머리', '몸', '다리'].map((t, i) => small(42, 12 + i * 80, t, 4.2, 'middle')).join('');
const pal = (id: string, c = false) => (CREW[id] ? CREW[id].p.map(p => p(c)).join('') : blankPal(c));
const MB = 10, mixCard = (id: string) => cut(boxPath(0, 0, MB + 84, 240) + `M${MB} 80h84M${MB} 160h84`) + fold(`M${MB} 0V240`) + [40, 120, 200].map(y => `<text transform="translate(${MB / 2 + 1.4} ${y}) rotate(-90)" font-size="4" text-anchor="middle" font-weight="500" fill="${GUIDE}">묶는 곳</text>`).join('') + at(MB, 0, pal(id));
const mixed = (a: string, b: string, d: string) => CREW[a].p[0](true) + CREW[b].p[1](true) + CREW[d].p[2](true);

/* ───────── 일어서는 종이 도시 ───────── */
export const CX = 10, CW = 170, CT = 4, CB = 236, CF = 122;
export interface Tower { x: number; w: number; h: number; d: number; c: string }
/** 접으면 상자가 되는 칼집: 위로 h, 아래로 d. 띠의 길이는 h+d라서 지붕(d)과 앞면(h)이 딱 맞아요 */
export function towers(seed: number): Tower[] {
  const r = rng(seed + 400), n = 4 + Math.floor(r() * 2), gaps = 7, inner = CW - 20 - gaps * (n - 1), ws = range(n).map(() => 0.75 + r() * 0.5), sum = ws.reduce((a, b) => a + b, 0), off = Math.floor(r() * BRIGHT.length);
  let x = CX + 10, last = 0;
  return ws.map((q, i) => { const w = (q / sum) * inner; let h = 34 + Math.round(r() * 46); if (Math.abs(h - last) < 10) h = h > 56 ? h - 16 : h + 16; last = h; const t = {x, w, h, d: Math.min(h - 14, 14 + Math.round(r() * 18)), c: BRIGHT[(off + i * 3) % BRIGHT.length]}; x += w + gaps; return t; });
}
/** 건물 앞면 그림. 왼쪽 위가 0, 너비 w, 높이 h */
function front(t: Tower, deco: string, c: boolean, i: number) {
  const {w, h} = t;
  if (deco === 'blank') return '';
  if (deco === 'face') { const R = Math.min(6, w / 6); return eye(w * 0.3, h * 0.34, R, c) + eye(w * 0.7, h * 0.34, R, c) + (i % 2 ? shape(`M${f(w * 0.25)} ${f(h * 0.62)}H${f(w * 0.75)}V${f(h * 0.8)}H${f(w * 0.25)}Z`, k(c, INK), 0.6) + stroke(`M${f(w * 0.42)} ${f(h * 0.62)}V${f(h * 0.8)}M${f(w * 0.58)} ${f(h * 0.62)}V${f(h * 0.8)}`, 0.6, c ? '#fff' : INK) : shape(`M${f(w * 0.22)} ${f(h * 0.6)}H${f(w * 0.78)}Q${f(w * 0.7)} ${f(h * 0.86)} ${f(w * 0.5)} ${f(h * 0.86)}T${f(w * 0.22)} ${f(h * 0.6)}Z`, k(c, '#8E2F3A'), 0.6)); }
  const cols = w > 30 ? 3 : 2, cw = w / cols, rows = Math.max(1, Math.floor((h - 18) / 12));
  return range(rows).flatMap(y => range(cols).map(x => shape(boxPath(x * cw + cw * 0.24, 6 + y * 12, cw * 0.52, 7), k(c, (x + y + i) % 3 ? '#FFF3B0' : '#CDE8F5'), 0.5))).join('') + shape(boxPath(w / 2 - 3.5, h - 11, 7, 11), k(c, C.brown), 0.5);
}
function citySheet(o: Opts) {
  const ts = towers(+o.seed), solid: string[] = []; let x = CX;
  ts.forEach(t => { solid.push(`M${f(x)} ${CF}H${f(t.x)}`); x = t.x + t.w; }); solid.push(`M${f(x)} ${CF}H${CX + CW}`);
  return cut(boxPath(CX, CT, CW, CB - CT)) + fold(solid.join('')) + ts.map((t, i) => at(t.x, CF - t.h + t.d, front(t, o.deco, false, i)) + cut(`M${f(t.x)} ${CF - t.h}V${CF + t.d}M${f(t.x + t.w)} ${CF - t.h}V${CF + t.d}`) + fold(`M${f(t.x)} ${CF - t.h}h${f(t.w)}M${f(t.x)} ${CF - t.h + t.d}h${f(t.w)}M${f(t.x)} ${CF + t.d}h${f(t.w)}`) + shape(`M${f(t.x + t.w / 2 - 2)} ${CF - t.h + t.d - 1.4}h4l-2 -3.4Z`, GUIDE, 0, 'none')).join('')
    + [[34, 20], [96, 22], [150, 27]].map(([a, b]) => at(a, b, shape('M-12 4C-18 4 -18 -4 -11 -4C-10 -11 4 -12 6 -5C14 -8 18 3 10 4Z', '#fff', 0.5))).join('') + stroke(`M${CX + 8} 196H${CX + CW - 8}M${CX + 8} 216H${CX + CW - 8}`, 0.5) + stroke(`M${CX + 14} 206H${CX + CW - 10}`, 0.5, INK, 'stroke-dasharray="9 7"') + legend(24, 244, ['cut', 'fold']) + shape('M92 246h4l-2 -3.6Z', GUIDE, 0, 'none') + small(98, 245.3, '밖으로 볼록하게 접는 선', 3.6);
}
/** 90도로 세운 모습. back은 뒤로 누운 정도 */
function city3d(o: Opts, s: number, c = true, pop = 1) {
  const ts = towers(+o.seed), P = (x: number, h: number, z: number): Pt => [(x - CX - z * 0.42) * s, (-h + z * 0.5) * s], quad = (p: Pt[], v: string, sw = 0.7) => shape(poly(p), v, sw);
  return quad([P(CX, 0, 0), P(CX + CW, 0, 0), P(CX + CW, 112, 0), P(CX, 112, 0)], k(c, '#CDEBFA')) + quad([P(CX, 0, 0), P(CX + CW, 0, 0), P(CX + CW, 0, 106), P(CX, 0, 106)], k(c, '#CFE6B8')) + quad([P(CX, 0, 70), P(CX + CW, 0, 70), P(CX + CW, 0, 92), P(CX, 0, 92)], k(c, '#8B93A0'), 0.4)
    + ts.map((t, i) => { const d = t.d * pop, a = t.x, b = t.x + t.w, [fx, fy] = P(a, t.h, d); return quad([P(b, 0, 0), P(b, t.h, 0), P(b, t.h, d), P(b, 0, d)], '#0003', 0.4) + quad([P(a, t.h, 0), P(b, t.h, 0), P(b, t.h, d), P(a, t.h, d)], k(c, '#fff'), 0.6) + quad([P(a, t.h, d), P(b, t.h, d), P(b, 0, d), P(a, 0, d)], k(c, t.c), 0.7) + at(fx, fy, front(t, o.deco, c, i), s); }).join('');
}

/* ───────── 얼룩에서 태어난 친구 ───────── */
export function blob(r: () => number, R: number): string {
  const n = 8 + 2 * Math.floor(r() * 2.99), p = range(n).map(i => polar(0, 0, R * (i % 2 ? 0.92 + r() * 0.24 : 0.52 + r() * 0.4), ((i + (r() - 0.5) * 0.45) * 2 * Math.PI) / n)), mid = (a: Pt, b: Pt) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
  return `M${mid(p[n - 1], p[0])}` + p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${mid(q, p[(i + 1) % n])}`).join('') + 'Z';
}
/** [몸 뒤에 그리는 팔다리와 모자, 얼굴] */
const LIFE: [(c: boolean) => string, (c: boolean) => string][] = [
  [() => stroke('M-12 0V46H-20M12 0V46H20', 1.8), c => eye(-9, -7, 7.5, c) + eye(9, -7, 7.5, c) + shape('M-10 6H10Q7 18 0 18T-10 6Z', k(c, '#8E2F3A'), 0.9)],
  [() => stroke('M0 4Q-40 2 -48 -20M0 4Q40 2 48 -20', 1.8), c => eye(0, -6, 11, c) + stroke('M-9 13Q0 20 9 13', 1.4)],
  [c => stroke('M-10 0V46M10 0V46', 1.8) + shape('M-13 -14L0 -50L13 -14Z', k(c, C.yellow), 1), c => dot(-10, -4, 3) + dot(10, -4, 3) + shape('M-5 3H5L0 10Z', k(c, C.orange), 0.9)],
  [() => stroke('M-6 0Q-18 -40 -34 -42M6 0Q18 -40 34 -42', 1.8), c => [-15, 0, 15].map(x => eye(x, -7, 6, c)).join('') + stroke('M-12 10H12M-6 10V15M0 10V15M6 10V15', 1.2)],
];
const spots = (seed: number, n: number, R: number) => { const r = rng(seed + 90); return range(n).map(() => blob(r, R)); };
const pals4 = (o: Opts, face: number, c = true) => spots(+o.seed, 4, 36).map((d, i) => at(26 + (i % 2) * 48, 26 + Math.floor(i / 2) * 49, (face > 1 ? LIFE[i][0](c) : '') + shape(d, c ? BRIGHT[(i * 3 + +o.seed) % 8] : '#fff', 1.4) + (face ? LIFE[i][1](c) : ''), 0.52)).join('');
const PARTS = (c: boolean): string[] => [eye(-8, 0, 8, c) + eye(9, 0, 8, c), eye(0, 0, 11, c), shape(ellPath(-8, 0, 8), '#fff', 0.8) + shape(ellPath(9, 0, 8), '#fff', 0.8) + stroke('M-14 1Q-8 6 -2 1M3 1Q9 6 15 1', 1), shape('M-14 -6H14Q11 9 0 9T-14 -6Z', '#fff', 0.8) + shape('M-9 -6V-1H-3V-6M3 -6V-1H9V-6', '#fff', 0.7), shape('M-13 -4Q0 10 13 -4Q0 3 -13 -4Z', '#fff', 0.8), shape(ellPath(0, 0, 6, 8), '#fff', 0.8), shape('M-15 9L-9 -9L-2 9ZM2 9L9 -9L15 9Z', '#fff', 0.8), shape('M-15 8V-7L-7 1L0 -10L7 1L15 -7V8Z', '#fff', 0.8), shape('M-13 8V4H-8V-10H8V4H13V8Z', '#fff', 0.8) + stroke('M-8 0H8', 0.7), shape('M0 6Q-16 14 -15 0T0 -4Q16 -14 15 0T0 6Z', '#fff', 0.8), shape('M-12 -9H-4V3H2Q4 9 -2 9H-12ZM5 -9H13V3H19Q21 9 15 9H5Z', '#fff', 0.8, INK, 'transform="translate(-3 0)"'), shape(star(11), '#fff', 0.8)];

export const MAGIC: Activity[] = [
  {
    id: 'bulge', name: '볼록 솟는 줄무늬', kind: 'color', grades: [3, 5], minutes: 40,
    intro: '줄만 칠했는데 그림이 종이에서 튀어나와 보여요.',
    materials: ['학습지 2장', '색연필이나 사인펜 두 가지 색', '연필', '자'], standards: ['6미02-03', '4미02-03', '6미03-02'],
    options: [{id: 'pic', label: '숨은 모양', choices: Object.entries(BUMPS)}, {id: 'n', label: '줄 굵기', choices: [['20', '보통'], ['14', '굵게'], ['28', '가늘게']]}],
    example: o => at(6, 4, opArt(o.pic, 88, 92, +o.n > 20 ? 22 : +o.n, two(o.pic), 0.4)),
    sheets: o => [{title: '볼록 솟는 줄무늬', note: '한 줄 건너 한 줄씩 같은 색으로 칠해요. 선을 끝까지 따라가며 칠하면 모양이 솟아올라요.', body: at(0, 2, opArt(o.pic, 190, 228, +o.n, () => '#fff')) + small(0, 240, '눈을 가늘게 뜨고 멀리서 보면 더 볼록해 보여요.')},
      {title: '내 손을 튀어나오게', note: '손을 대고 연필로 연하게 따라 그린 다음, 줄을 이어요. 손 밖은 곧게, 손안은 둥글게!', body: stroke(boxPath(0, 2, 190, 228), 0.8) + range(22).map(i => { const y = 12 + i * 10; return stroke(`M0 ${y}H9M181 ${y}H190`, 0.6) + stroke(`M11 ${y}H179`, 0.35, '#C9CED6', 'stroke-dasharray="0.6 3"'); }).join('') + small(0, 240, '점선은 길잡이예요. 손안에서는 점선보다 조금 위로 둥글게 넘어가요.')}],
    steps: [
      {text: '한 줄을 골라 왼쪽 끝부터 오른쪽 끝까지 칠해요.', art: o => at(20, 4, opArt(o.pic, 40, 46, 11, i => (i === 4 ? OPC[o.pic][0] : '#fff'), 0.4)) + crayon(61, 24, OPC[o.pic][0], -30, 0.7)},
      {text: '한 줄 건너 한 줄씩 같은 색을 칠해요.', art: o => at(20, 4, opArt(o.pic, 40, 46, 11, i => (i % 2 ? '#fff' : OPC[o.pic][0]), 0.4))},
      {text: '빈 줄은 다른 색으로 채워요. 밝은 색과 어두운 색이 잘 어울려요.', art: o => at(20, 4, opArt(o.pic, 40, 46, 11, two(o.pic), 0.4))},
      {text: '둘째 장에는 내 손을 대고 그려 같은 방법으로 솟게 해요.', art: () => stroke(range(6).map(i => { const y = 10 + i * 8; return i < 1 ? `M8 ${y}H72` : `M8 ${y}H26Q40 ${y - 9} 54 ${y}H72`; }).join(''), 0.9) + stroke('M26 52V22Q26 12 33 12H47Q54 12 54 22V52', 0.7, C.red, 'stroke-dasharray="2 1.6"') + pencil(60, 36)},
    ],
    mine: '손 대신 내 이름의 첫 글자나 좋아하는 물건의 테두리를 그려 솟아오르게 해 보세요.',
    guide: {goal: '선의 방향과 색의 반복만으로 평면이 입체로 보이는 착시를 알아보고 표현해요.',
      flow: [['5분', '완성 그림을 멀리서, 가까이에서 보며 느낌을 말해요.'], ['20분', '두 색으로 번갈아 칠해요.'], ['12분', '내 손을 그리고 줄을 이어요.'], ['3분', '벽에 모아 걸고 멀리서 봐요.']],
      ask: ['종이는 평평한데 왜 솟아 보일까요?', '어떤 두 색이 가장 볼록해 보이나요?', '줄이 휘는 정도를 바꾸면 어떻게 달라질까요?'],
      easier: '굵은 줄을 고르고 한 가지 색만 칠해요.', harder: '솟은 부분만 다른 두 색으로 칠하거나, 손안의 줄을 아래로 휘어 움푹 들어가게 해요.', look: '줄을 건너뛰지 않고 번갈아 칠하는지, 선의 변화와 입체감을 이어서 말하는지 살펴봐요.', home: '가족의 손을 한 장에 겹치지 않게 모아 그려 보세요. 옵아트라는 미술을 함께 찾아봐도 좋아요.'},
  },
  {
    id: 'curve', name: '직선으로 그리는 곡선', kind: 'draw', grades: [3, 5], minutes: 40,
    intro: '자로 곧은 선만 그었는데 둥근 곡선이 나타나요.',
    materials: ['학습지 1장', '자', '색연필이나 색 볼펜'], standards: ['6미02-05', '6미02-03', '4미02-05'],
    options: [{id: 'web', label: '모양', choices: Object.entries(WEBS).map(([id, w]) => [id, w.name] as [string, string])}],
    example: o => at(1, 1, lineArt(o.web, 1, true, 0.7), 0.515),
    sheets: o => [{title: `직선으로 그리는 곡선 · ${WEBS[o.web].name}`, note: '점과 점을 자로 이어요. 처음 세 줄은 그려 두었어요.', body: webSheet(o.web)}],
    steps: [
      {text: '이을 두 점을 찾아 자를 대요.', art: o => at(15, 3, lineArt(o.web, 0.1, true, 1.4), 0.265) + shape(boxPath(-4, -3, 44, 7), '#FFF1C9', 0.6, INK, 'transform="translate(26 34) rotate(-38)"')},
      {text: '규칙대로 한 줄씩 그어요. 수를 소리 내어 말하면 헷갈리지 않아요.', art: o => at(15, 3, lineArt(o.web, 0.4, true, 1.2), 0.265)},
      {text: '몇 줄마다 색을 바꾸면 무지개처럼 돼요.', art: o => at(15, 3, lineArt(o.web, 0.75, true, 1.2), 0.265)},
      {text: '끝까지 이은 다음, 곡선이 어디에 나타났는지 손가락으로 따라가요.', art: o => at(15, 3, lineArt(o.web, 1, true, 1.2), 0.265)},
    ],
    mine: '두꺼운 종이에 점마다 구멍을 뚫고 털실로 꿰어 보세요. 실로 그린 그림이 돼요.',
    guide: {goal: '수의 규칙에 따라 직선을 되풀이해 그으며 선이 모여 만드는 곡선의 아름다움을 느껴요.',
      flow: [['5분', '다리나 놀이터 그물에서 곧은 줄이 만든 곡선을 찾아봐요.'], ['5분', '규칙을 읽고 두세 줄을 함께 그어요.'], ['25분', '색을 바꾸며 끝까지 이어요.'], ['5분', '나타난 곡선을 찾고 이름을 붙여요.']],
      ask: ['곡선은 한 번도 그리지 않았는데 어디에서 생겼나요?', '점이 더 많으면 곡선이 어떻게 달라질까요?', '수의 규칙을 바꾸면 어떤 모양이 될까요?'],
      easier: '‘별빛’이나 ‘잎사귀’처럼 같은 수끼리 잇는 모양을 골라요.', harder: '‘사과 하트’와 ‘조개’를 견주고, 네 배 규칙으로 빈 원에 새로 그려요.', look: '자를 바르게 대고 규칙을 끝까지 지키는지, 색의 차례를 스스로 정하는지 살펴봐요.', home: '달력 뒷면에 큰 십자를 그리고 1cm마다 점을 찍어 크게 해 보세요.'},
  },
  {
    id: 'twin', name: '요리조리 두 얼굴 그림', kind: 'make', grades: [1, 3, 5], minutes: 45,
    intro: '왼쪽에서 볼 때와 오른쪽에서 볼 때 그림이 달라져요.',
    materials: ['학습지 (바로 접기 1장, 내 그림 2장)', '색연필', '가위', '풀', '받침 종이'], standards: ['4미01-03', '6미02-05', '6미02-04'],
    options: [{id: 'set', label: '두 그림', choices: Object.entries(TWINS).map(([id, t]) => [id, t.name] as [string, string])}],
    example: o => at(2, 2, zigzag(o.set, 15, 5, 0.29)) + at(62, 52, zigzag(o.set, 5, 15, 0.29)) + label(68, 25, TWINS[o.set].t[0], TWINS[o.set].t[0].length > 4 ? 6.6 : 8) + small(68, 33, '왼쪽에서', 5, 'middle') + label(30, 75, TWINS[o.set].t[1], TWINS[o.set].t[1].length > 4 ? 6.6 : 8) + small(30, 83, '오른쪽에서', 5, 'middle'),
    sheets: o => [{title: '요리조리 두 얼굴 그림', note: '색칠하고 오린 다음, 점선을 따라 앞뒤로 번갈아 접어 지그재그로 세워요.', body: at(5, 6, woven(o.set, false) + cut(boxPath(0, 0, 180, AH)) + fold(range(11).map(i => `M${(i + 1) * SW} 0V${AH}`).join(''))) + range(12).map(i => label(5 + SW * (i + 0.5), 164, i % 2 ? '나' : '가', 5)).join('') + small(95, 174, `‘가’ 칸만 모으면 ${TWINS[o.set].t[0]}, ‘나’ 칸만 모으면 ${TWINS[o.set].t[1]}! 한쪽 칸을 다 칠하고 다른 쪽을 칠해요.`, 4.6, 'middle') + at(40, 188, zigzag(o.set, 14, 9, 0.29)) + at(0, 0, legend(118, 214, ['cut', 'fold']))},
      {title: '내 그림 두 장', note: '두 칸에 서로 다른 그림을 그려요. 색칠하고 세로 선을 따라 띠로 오려요.', body: [0, 1].map(q => at(2 + q * 98, 6, label(45, 2, q ? '나 그림' : '가 그림', 5.4) + cut(boxPath(0, 8, 88, 150)) + stroke(range(5).map(i => `M${f((i + 1) * 88 / 6)} 8V158`).join(''), 0.6) + range(6).map(i => label(((i + 0.5) * 88) / 6, 154, `${q ? '나' : '가'}${i + 1}`, 4, {weight: 500, fill: GUIDE})).join(''))).join('') + shape(boxPath(2, 176, 186, 48), '#fff', 0.5) + label(8, 187, '어떤 두 그림이 좋을까요?', 5.4, {anchor: 'start'}) + ['어제의 나와 십 년 뒤의 나', '봄의 나무와 겨울의 나무', '애벌레와 나비', '빈 접시와 맛있는 음식'].map((t, i) => label(8 + (i % 2) * 92, 199 + Math.floor(i / 2) * 11, `· ${t}`, 5, {anchor: 'start', weight: 500})).join('') + legend(2, 236, ['cut'])},
      {title: '띠를 붙이는 받침', note: '띠의 이름과 같은 칸에 차례대로 붙이고, 다 마르면 지그재그로 접어요.', body: at(7, 6, shape(boxPath(0, 0, 176, 150), '#fff', 0) + range(12).map(i => shape(boxPath((i * 88) / 6, 0, 88 / 6, 150), i % 2 ? '#F1F3F6' : '#fff', 0, 'none') + label(((i + 0.5) * 88) / 6, 76, `${i % 2 ? '나' : '가'}${Math.floor(i / 2) + 1}`, 5, {fill: GUIDE})).join('') + fold(range(11).map(i => `M${f(((i + 1) * 88) / 6)} 0V150`).join('')) + cut(boxPath(0, 0, 176, 150))) + label(0, 176, '내 작품의 제목', 5.4, {anchor: 'start'}) + stroke('M38 177H190', 0.35, '#AEB6C2') + label(0, 192, '보는 사람이 놀랄 순간은 언제일까요?', 5.4, {anchor: 'start'}) + stroke('M0 206H190M0 218H190', 0.35, '#AEB6C2') + legend(2, 236, ['cut', 'fold'])}],
    steps: [
      {text: '‘가’ 칸을 먼저 칠하고, ‘나’ 칸을 칠해요.', art: o => at(10, 3, woven(o.set, true), 0.33) + crayon(68, 40, C.red, -150, 0.7)},
      {text: '바깥 선을 오려요.', art: o => at(10, 3, woven(o.set, true), 0.33) + scissors(74, 30, 180, 0.8)},
      {text: '점선을 앞으로 한 번, 뒤로 한 번 번갈아 접어요.', art: () => stroke('M8 40L18 20L28 40L38 20L48 40L58 20L68 40', 1.4) + arrow(18, 12, 18, 18) + arrow(28, 50, 28, 43) + arrow(38, 12, 38, 18) + arrow(48, 50, 48, 43)},
      {text: '세워 놓고 왼쪽과 오른쪽으로 걸어가며 봐요.', art: o => at(23, 5, zigzag(o.set, 13, 9, 0.25)) + arrow(12, 50, 34, 50, 0.12) + arrow(68, 50, 46, 50, -0.12)},
    ],
    mine: '둘째 장에 내 그림 두 가지를 그려 보세요. 보는 사람이 자리를 옮길 때 어떤 일이 벌어지면 재미있을까요?',
    guide: {goal: '보는 위치에 따라 달라지는 그림을 만들며 시점과 움직임을 작품의 일부로 느껴요.',
      flow: [['5분', '완성품을 세우고 좌우로 걸으며 봐요.'], ['20분', '두 그림을 색칠해요.'], ['12분', '오리고 지그재그로 접어요.'], ['8분', '복도에 세우고 함께 걸으며 감상해요.']],
      ask: ['정면에서는 무엇이 보이나요?', '두 그림은 어떤 사이인가요?', '몇 걸음 움직였을 때 그림이 바뀌었나요?'],
      easier: '바로 접는 첫째 장만 써요. 접는 선을 어른이 자로 눌러 자국을 내 줘요.', harder: '둘째, 셋째 장으로 내 그림 두 가지를 띠로 엮어요.', look: '두 그림을 견주어 색을 다르게 고르는지, 보는 사람의 움직임을 생각하는지 살펴봐요.', home: '현관에 세워 두고 나갈 때는 ‘잘 다녀와’, 들어올 때는 ‘어서 와’가 보이게 만들어 보세요.'},
  },
  {
    id: 'flip', name: '넘기면 움직이는 책', kind: 'make', grades: [1, 3, 5], minutes: 45,
    intro: '열여섯 장을 묶어 빠르게 넘기면 그림이 살아나요.',
    materials: ['조금 두꺼운 종이에 인쇄한 학습지 2장', '색연필', '가위', '집게 클립'], standards: ['4미02-05', '6미02-05', '6미02-02'],
    options: [{id: 'set', label: '움직임', choices: Object.entries(FLIPS).map(([id, t]) => [id, t.name] as [string, string])}],
    example: o => at(2, 6, flipbook(o.set, 12)) + [2, 6, 9, 13].map((i, q) => at(2 + q * 24.5, 74, shape(boxPath(0, 0, 22, 18), '#fff', 0.5) + at(1, 0, frame(o.set, i, true), 0.29))).join(''),
    sheets: o => [0, 1].map(p => ({title: `넘기면 움직이는 책 (${p + 1}/2)`, note: o.set === 'mine' ? '연한 동그라미가 움직이는 길을 따라 내 그림을 조금씩 바꿔 그려요.' : '색칠하고 오려요. 모든 장에서 같은 것은 같은 색으로 칠해야 해요.', body: range(8).map(i => at((i % 2) * FW, Math.floor(i / 2) * FH, card(o.set, p * 8 + i))).join('') + legend(78, 246, ['cut'])})),
    steps: [
      {text: '열여섯 장을 칠해요. 같은 것은 늘 같은 색으로!', art: o => range(4).map(i => at(5 + (i % 2) * 36, 4 + Math.floor(i / 2) * 25, shape(boxPath(0, 0, 34, 22), '#fff', 0.6) + at(4, 0, frame(o.set, 4 + i * 3, true), 0.36))).join('')},
      {text: '굵은 선을 따라 오려요.', art: o => at(8, 8, card(o.set, 9), 0.66) + scissors(75, 26, 180, 0.8)},
      {text: '1번이 맨 위에 오게 쌓고, 오른쪽 끝을 가지런히 맞춰요.', art: () => range(6).map(i => shape(boxPath(16 + (5 - i) * 1.4, 34 - i * 4, 44, 14), '#fff', 0.7)).join('') + label(26, 24, '1', 6) + arrow(74, 24, 66, 24)},
      {text: '왼쪽을 집게로 집고, 오른쪽 끝을 엄지로 빠르게 넘겨요.', art: o => at(14, 8, flipbook(o.set, 14), 0.56) + arrow(74, 14, 74, 36, -0.3)},
    ],
    mine: '빈 책을 골라 나만의 움직임을 만들어 보세요. 한 장에 조금씩만 바꾸면 부드러워지고, 많이 바꾸면 빨라져요.',
    guide: {goal: '조금씩 다른 그림이 이어져 움직임이 되는 만화 영화의 원리를 알아보고 표현해요.',
      flow: [['5분', '공책 귀퉁이에 점을 옮겨 그려 넘겨 봐요.'], ['20분', '열여섯 장을 색칠해요.'], ['12분', '오리고 차례대로 묶어요.'], ['8분', '짝과 바꿔 넘기고, 빨리와 천천히를 견주어요.']],
      ask: ['몇 번 장에서 가장 큰 변화가 있나요?', '거꾸로 넘기면 어떤 이야기가 되나요?', '공이 바닥에 닿을 때는 왜 납작하게 그렸을까요?'],
      easier: '색칠은 움직이는 것 하나만 해요. 모둠이 두 장씩 나눠 칠해도 좋아요.', harder: '빈 책에 두 가지가 함께 움직이는 장면을 그리거나, 앞의 장 사이에 새 장을 끼워 더 부드럽게 해요.', look: '차례를 지켜 묶는지, 앞뒤 장의 변화를 견주어 그리는지 살펴봐요.', home: '휴대폰의 느린 동작으로 넘기는 모습을 찍어 보세요.'},
  },
  {
    id: 'mix', name: '뒤죽박죽 친구 책', kind: 'make', grades: [0, 1, 3], minutes: 50,
    intro: '머리와 몸과 다리를 따로 넘겨 엉뚱한 친구를 만나요.',
    materials: ['학습지 3장', '색연필', '가위', '스테이플러나 집게'], standards: ['4미02-01', '4미02-04'], safety: '스테이플러는 어른이 찍고, 심의 뾰족한 쪽에 테이프를 붙여 주세요.',
    options: [{id: 'set', label: '친구', choices: [['all', '친구 넷과 빈 장 둘'], ['blank', '빈 장만']]}],
    example: () => at(4, 3, mixed('king', 'robot', 'alien'), 0.39) + at(38, 3, mixed('alien', 'king', 'dino'), 0.39) + at(70, 3, mixed('dino', 'alien', 'robot'), 0.35),
    sheets: o => (o.set === 'blank' ? [['', '']] : [CREWS.slice(0, 2), CREWS.slice(2), ['', '']]).map(p => ({title: '뒤죽박죽 친구 책', note: p[0] ? `${CREW[p[0]].name}과 ${CREW[p[1]].name}이에요. 색칠한 뒤 바깥 선을 먼저 오리고, 가로 선은 점선까지만 잘라요.` : '굵은 눈금에 목과 허리를 맞춰 그리면 다른 친구와 꼭 이어져요.', nameOnly: true, body: p.map((id, i) => at(i * 96, 0, mixCard(id))).join('') + legend(62, 246, ['cut', 'fold'])})),
    steps: [
      {text: '친구들을 색칠하고 바깥 선을 오려요.', art: () => ['robot', 'dino', 'king', 'alien'].map((id, i) => at(3 + i * 19, 3, pal(id, true), 0.21)).join('')},
      {text: '여러 장을 겹쳐 왼쪽을 단단히 묶어요.', art: () => range(4).map(i => shape(boxPath(24 + (3 - i) * 2, 9 - i * 2, 32, 44), '#fff', 0.7)).join('') + at(28, 4, pal('robot', true), 0.175) + stroke('M26 12V18M26 24V30M26 36V42', 1.4, C.red)},
      {text: '가로 선을 점선 앞까지만 잘라 세 칸으로 나눠요.', art: () => at(24, 3, shape(boxPath(-10, 0, 94, 240), '#fff', 2) + pal('dino', true) + cut('M0 80H84M0 160H84', 3), 0.21) + scissors(58, 20, 180, 0.7) + scissors(58, 37, 180, 0.7)},
      {text: '칸마다 다르게 넘겨 새 친구를 만들고 이름을 지어요.', art: () => at(16, 3, mixed('alien', 'robot', 'king'), 0.21) + at(46, 3, mixed('robot', 'king', 'dino'), 0.21)},
    ],
    mine: '빈 장에 나와 가족을 그려 넣어 보세요. 머리는 아빠, 몸은 로봇, 다리는 내가 될 수도 있어요!',
    guide: {goal: '부분을 섞어 새로운 인물을 떠올리고, 이름과 이야기를 붙이며 상상을 넓혀요.',
      flow: [['5분', '머리, 몸, 다리를 가린 그림으로 누구인지 맞혀요.'], ['25분', '친구들을 색칠하고 빈 장을 그려요.'], ['12분', '오리고 묶고 칸을 나눠요.'], ['8분', '가장 엉뚱한 친구를 뽑아 이름을 지어요.']],
      ask: ['이 친구는 어디에 살까요?', '머리와 다리의 생각이 다르면 어떤 일이 생길까요?', '우리 책으로 친구를 모두 몇 가지나 만들 수 있을까요?'],
      easier: '두 장(친구 넷)만 색칠해 묶어요. 가로 선은 어른이 잘라 줘요.', harder: '빈 장 두 개를 채우고, 섞인 친구가 주인공인 네 컷 만화를 그려요.', look: '이어지는 자리를 맞추어 그리는지, 뜻밖의 조합을 즐기며 이야기를 붙이는지 살펴봐요.', home: '여섯 장이면 6×6×6, 모두 216가지 친구가 나와요. 하루에 하나씩 골라 인사해 보세요.'},
  },
  {
    id: 'city', name: '일어서는 종이 도시', kind: 'make', grades: [3, 5], minutes: 50, seeded: true,
    intro: '칼집을 내고 접으면 종이 한 장에서 건물이 솟아요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 1장', '색연필', '가위나 안전 칼', '자'], standards: ['4미02-05', '6미02-03', '6미02-04', '6미02-05'], safety: '안전 칼은 선생님이나 어른과 함께 쓰고, 두꺼운 받침을 깔아요. 가위만 쓸 때는 가운데를 반으로 접어 잘라요.',
    options: [{id: 'deco', label: '건물', choices: [['window', '창문 있는 도시'], ['face', '살아 있는 건물'], ['blank', '빈 건물']]}],
    example: o => at(22, 58, city3d(o, 0.43)),
    sheets: o => [{title: '일어서는 종이 도시', note: '건물의 세로 선 두 개만 잘라요. 세모 표시가 있는 선은 밖으로 볼록하게, 나머지 점선은 안으로 접어요.', body: citySheet(o)}],
    steps: [
      {text: '하늘과 길, 건물을 먼저 색칠해요.', art: o => at(24, 1, citySheet(o), 0.21) + crayon(62, 40, C.blue, -150, 0.7)},
      {text: '바깥을 오리고, 가운데 점선을 반으로 접었다 펴요.', art: () => shape('M22 10H58V28H22Z', '#CDEBFA', 0.8) + shape('M22 28H58L64 44H16Z', '#CFE6B8', 0.8) + arrow(68, 40, 64, 16, 0.3)},
      {text: '건물마다 세로 선 두 개를 잘라요.', art: () => shape(boxPath(18, 6, 44, 44), '#fff', 0.8) + fold('M18 28H30M50 28H62') + cut('M30 14V38M50 14V38', 1.4) + scissors(30, 44, -90, 0.7) + scissors(50, 44, -90, 0.7)},
      {text: '건물을 앞으로 밀어내며 세모 선은 볼록하게, 나머지는 오목하게 접어요.', art: () => shape('M14 6H66V30H14Z', '#CDEBFA', 0.8) + shape('M14 30H66L58 52H6Z', '#CFE6B8', 0.8) + shape('M32 14H48L43 24H27Z', '#fff', 0.8) + shape('M27 24H43V44H27Z', C.yellow, 0.8) + arrow(40, 8, 34, 20, 0.2)},
      {text: '직각으로 세우고 나무와 사람을 그려 붙여요.', art: o => at(20, 31, city3d(o, 0.23))},
    ],
    mine: '빈 건물을 골라 내가 살고 싶은 도시를 꾸며 보세요. 무늬 번호를 바꾸면 건물의 높이와 너비가 모두 달라져요.',
    guide: {goal: '자르기와 접기만으로 평면을 공간으로 바꾸며 높이와 깊이의 어울림을 생각해요.',
      flow: [['5분', '종이를 반 접어 칼집 두 개로 계단 하나를 만들어 봐요.'], ['18분', '하늘과 건물을 색칠해요.'], ['17분', '자르고 접어 세워요.'], ['10분', '여러 작품을 이어 큰 거리를 만들어요.']],
      ask: ['건물이 앞으로 더 나오려면 어디를 바꿔야 할까요?', '높은 건물과 낮은 건물을 어떻게 놓으면 보기 좋을까요?', '빛을 옆에서 비추면 무엇이 달라지나요?'],
      easier: '건물 두 채만 자르고 나머지는 그림으로 남겨요.', harder: '솟은 건물 위에 칼집을 한 번 더 내어 작은 건물이나 발코니를 만들어요.', look: '볼록 접기와 오목 접기를 가려 하는지, 높낮이의 변화를 생각해 꾸미는지 살펴봐요.', home: '뒤에서 손전등을 비추면 창밖으로 그림자 도시가 생겨요. 잠들기 전에 해 보세요.'},
  },
  {
    id: 'blob', name: '얼룩에서 태어난 친구', kind: 'draw', grades: [0, 1, 3], minutes: 30, seeded: true,
    intro: '아무 모양도 아닌 얼룩에 눈을 그리면 친구가 돼요.',
    materials: ['학습지 2장', '색연필이나 사인펜', '가위', '풀'], standards: ['4미02-01', '6미01-03', '4미01-02'],
    options: [{id: 'n', label: '얼룩', choices: [['4', '네 개'], ['1', '크게 하나'], ['9', '작게 아홉 개']]}],
    example: o => pals4(o, 2),
    sheets: o => { const n = +o.n, q = Math.sqrt(n), W = 190 / q, H = (n === 1 ? 220 : 240) / q, R = [0, 84, 40, 25][q];
      return [{title: '얼룩에서 태어난 친구', note: '종이를 이리저리 돌려 봐요. 무엇처럼 보이나요? 눈, 입, 팔다리를 그려 깨워 주세요.', nameOnly: true, body: spots(+o.seed, n, R).map((d, i) => at((i % q) * W + W / 2, Math.floor(i / q) * H + H / 2 - (n === 9 ? 5 : 6), shape(d, '#fff', 0.9)) + (n === 9 ? stroke(`M${f((i % q) * W + 12)} ${f(Math.floor(i / q) * H + H - 6)}h${f(W - 24)}`, 0.35, '#AEB6C2') : small((i % q) * W + 6, Math.floor(i / q) * H + H - 5, '이름') + stroke(`M${f((i % q) * W + 17)} ${f(Math.floor(i / q) * H + H - 4)}h${f(W - 26)}`, 0.35, '#AEB6C2'))).join('')},
        {title: '눈, 입, 모자 조각', note: '그리기가 망설여지면 칠하고 오려서 붙여요. 거꾸로 붙이거나 여러 번 써도 좋아요.', nameOnly: true, body: [...PARTS(false), ...PARTS(false)].map((p, i) => at((i % 4) * 47.5 + 23.75, Math.floor(i / 4) * 39 + 20, cut(boxPath(-21.5, -17, 43, 34)) + at(0, 0, p, 1.1))).join('') + legend(78, 243, ['cut'])}]; },
    steps: [
      {text: '종이를 돌리며 얼룩이 무엇처럼 보이는지 찾아요.', art: o => at(14, 2, pals4(o, 0, false), 0.52) + arrow(64, 12, 68, 40, 0.4)},
      {text: '눈을 먼저 그려요. 하나도 좋고 셋도 좋아요.', art: o => at(14, 2, pals4(o, 1, false), 0.52)},
      {text: '팔, 다리, 뿔, 모자를 더해요.', art: o => at(14, 2, pals4(o, 2, false), 0.52)},
      {text: '색칠하고 이름을 지어 줘요.', art: o => at(14, 2, pals4(o, 2), 0.52)},
    ],
    mine: '물감을 종이에 떨어뜨려 말린 진짜 얼룩으로도 해 보세요. 구름이나 돌멩이에서도 친구를 찾을 수 있어요.',
    guide: {goal: '우연히 생긴 모양에서 닮은 것을 찾아내고, 덧그려 나만의 인물로 발전시켜요.',
      flow: [['5분', '구름 사진이나 얼룩을 보며 무엇처럼 보이는지 말해요.'], ['15분', '얼룩에 눈과 몸을 그려요.'], ['5분', '색칠하고 이름을 지어요.'], ['5분', '친구의 얼룩과 견주어 소개해요.']],
      ask: ['종이를 거꾸로 돌리면 무엇이 보이나요?', '이 친구는 기분이 어떤가요?', '같은 얼룩인데 왜 서로 다른 친구가 되었을까요?'],
      easier: '둘째 장의 눈과 입을 오려 붙이기부터 해요.', harder: '크게 하나를 골라 얼룩 속까지 무늬로 채우고 사는 곳을 그려요.', look: '정답을 찾기보다 자기 눈에 보이는 것을 믿고 표현하는지 살펴봐요.', home: '온 가족이 같은 번호의 얼룩을 한 장씩 받아 그린 다음 한꺼번에 뒤집어 견주어 보세요.'},
  },
];

