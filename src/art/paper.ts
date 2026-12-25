// 종이 구조와 무늬: 뒤집히는 요술 육각형, 돌리는 그림판, 종이 등, 우리 무늬 색칠하기, 끝없는 무늬(테셀레이션)
import {star, tree} from './craft.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, glue, label, legend, newId, polar, poly, scissors, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
const clip = (d: string, inner: string) => { const u = newId('cp'); return `<clipPath id="${u}"><path d="${d}"/></clipPath><g clip-path="url(#${u})">${inner}</g>`; };

/* ───────── 뒤집히는 요술 육각형 (트라이헥사플렉사곤) ───────── */
// 정삼각형 열 개짜리 띠를 세로로 두 줄 이어 그려요. 가운데 선에서 접으면 왼쪽 줄이 앞, 오른쪽 줄이 뒤가 돼요.
// 번호는 접었을 때 보이는 면이에요. 0은 풀칠하는 곳. tools/check.ts가 실제로 접어 보며 확인해요
export const FRONT = [0, 1, 1, 2, 2, 3, 3, 1, 1, 0], BACK = [2, 2, 3, 3, 1, 1, 2, 2, 3, 3];
const S = 42, TH = (S * Math.sqrt(3)) / 2;
export const triangle = (i: number): Pt[] => (i % 2 ? [[TH, (i / 2) * S], [TH, (i / 2 + 1) * S], [0, ((i + 1) / 2) * S]] : [[0, (i / 2) * S], [0, (i / 2 + 1) * S], [TH, ((i + 1) / 2) * S]]);
const mid = (p: Pt[]): Pt => [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3];
const FACE = [C.red, C.blue, C.yellow];
/** 어느 쪽으로 돌려도 이어지도록 세 꼭짓점이 똑같은 무늬만 써요 */
function motif(n: number, p: Pt[], c: boolean) {
  const m = mid(p), to = (q: Pt, t: number): Pt => [m[0] + (q[0] - m[0]) * t, m[1] + (q[1] - m[1]) * t];
  if (n === 1) return p.map(q => { const a = to(q, 0.5); return shape(ellPath(a[0], a[1], 4.4), k(c, C.yellow), 0.5); }).join('') + shape(ellPath(m[0], m[1], 4.4), k(c, '#fff'), 0.5);
  if (n === 2) return [0.66, 0.42].map((t, i) => shape(poly(p.map(q => to(q, t))), k(c, i ? '#fff' : C.sky), 0.5)).join('');
  return clip(poly(p), p.map(q => [15, 10, 5].map((r, i) => shape(ellPath(q[0], q[1], r), k(c, [C.orange, '#fff', C.red][i]), 0.5)).join('')).join('')) + stroke(poly(p), 0.3, '#A3ABB7');
}
function strip(o: Opts, c = false) {
  let s = '';
  for (const [side, nums] of [[0, FRONT], [1, BACK]] as const) for (let i = 0; i < 10; i++) {
    const p = triangle(i).map(([x, y]) => [side ? 2 * TH - x : x, y] as Pt), n = nums[i], m = mid(p);
    s += n ? (c ? shape(poly(p), FACE[n - 1], 0.3) : '') + (o.look === 'own' ? '' : motif(n, p, c)) + dot(m[0], m[1], 3.2, '#fff') + label(m[0], m[1] + 1.8, '①②③'[n - 1], 5.4) : glue(poly(p)) + label(m[0], m[1] + 1.6, '풀', 4.6, {fill: GUIDE, weight: 500});
  }
  const L = 5 * S, seams = Array.from({length: 9}, (_, i) => { const y = ((i + 1) / 2) * S, a: Pt = i % 2 ? [0, y] : [0, y + S / 2], b: Pt = i % 2 ? [TH, y + S / 2] : [TH, y]; return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}M${f(2 * TH - a[0])} ${f(a[1])}L${f(2 * TH - b[0])} ${f(b[1])}`; }).join('');
  return s + fold(seams) + fold(`M${f(TH)} ${S / 2}V${f(L + S / 2)}`, 0.9) + cut(poly([[0, 0], [TH, S / 2], [2 * TH, 0], [2 * TH, L], [TH, L + S / 2], [0, L]]));
}
/** 완성한 육각형. n번 면이 보여요 */
function hexagon(n: number, r: number, own = false) {
  return Array.from({length: 6}, (_, i) => { const p: Pt[] = [[0, 0], polar(0, 0, r, (i * Math.PI) / 3 + Math.PI / 6), polar(0, 0, r, ((i + 1) * Math.PI) / 3 + Math.PI / 6)]; return shape(poly(p), own ? '#fff' : FACE[n - 1], 0.6) + (own ? '' : g('', (() => { const q = r / S, z = p.map(([x, y]) => [x / q, y / q] as Pt); return g(`scale(${f(q * 1000)}e-3)`, motif(n, z, true)); })())); }).join('') + stroke(poly(Array.from({length: 6}, (_, i) => polar(0, 0, r, (i * Math.PI) / 3 + Math.PI / 6))), 0.9);
}

/* ───────── 돌리는 그림판 ───────── */
const R = 82;
const wedge = (r1: number, r2: number, a: number) => { const A = (a * Math.PI) / 180, p = [polar(0, 0, r1, -A), polar(0, 0, r2, -A), polar(0, 0, r2, A), polar(0, 0, r1, A)].map(q => q.map(f).join(' ')); return `M${p[0]}L${p[1]}A${r2} ${r2} 0 0 1 ${p[2]}L${p[3]}A${r1} ${r1} 0 0 0 ${p[0]}Z`; };
const mood = (a: string, brow: string, mouth: string, extra = '') => (c: boolean) => shape(ellPath(0, 0, 19), k(c, a), 0.8) + dot(-7, -2, 2) + dot(7, -2, 2) + stroke(brow, 1.2) + stroke(mouth, 1.3) + extra;
const sprout = (n: number) => (c: boolean) => shape('M-20 12Q0 6 20 12V19H-20Z', k(c, C.brown), 0.7) + (n === 0 ? shape(ellPath(0, 14.5, 3.4, 2.4), k(c, '#F2DDA8'), 0.6) + stroke('M0 -14V4M-3 0L0 4L3 0', 1, c ? C.blue : INK) : stroke(`M0 10V${n === 1 ? -2 : -8}`, 1.4, c ? '#3F8F52' : INK) + shape('M0 4Q-11 3 -11 -5Q-2 -5 0 4ZM0 4Q11 3 11 -5Q2 -5 0 4Z', k(c, C.green), 0.6)
  + (n === 2 ? [0, 1, 2, 3, 4].map(i => { const p = polar(0, -11, 5.4, i * 1.2566); return shape(ellPath(p[0], p[1], 4), k(c, C.pink), 0.6); }).join('') + shape(ellPath(0, -11, 3.2), k(c, C.yellow), 0.6) : n === 3 ? shape(ellPath(0, -11, 8), k(c, C.red), 0.7) + stroke('M0 -19V-22M0 -19Q5 -23 7 -20', 0.8, c ? '#3F8F52' : INK) : ''));
const petals = (c: boolean) => [[-21, -14], [21, -8], [-19, 8], [18, 12]].map(([x, y]) => [0, 1, 2, 3, 4].map(i => { const p = polar(x, y, 2.6, i * 1.2566); return shape(ellPath(p[0], p[1], 1.9), k(c, C.pink), 0.5); }).join('') + dot(x, y, 1.1, c ? C.yellow : INK)).join('');
const sunny = (c: boolean) => shape(ellPath(21, -17, 4.6), k(c, C.yellow), 0.7) + stroke([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = polar(21, -17, 6.4, i * 0.7854), b = polar(21, -17, 8.6, i * 0.7854); return `M${a.map(f).join(' ')}L${b.map(f).join(' ')}`; }).join(''), 0.8);
const fallen = (c: boolean) => [[-20, -4, 30], [20, 2, -40], [-15, 14, 70], [14, 15, 20], [22, 17, -10]].map(([x, y, r], i) => shape('M0 5C-5 2 -4 -3 0 -6C4 -3 5 2 0 5ZM0 7V-3', k(c, i % 2 ? C.red : C.orange), 0.5, INK, `transform="translate(${x} ${y}) rotate(${r})"`)).join('');
const yearTree = (n: number) => (c: boolean) => n === 3
  ? stroke('M0 18V-6M0 4L-10 -8M0 0L11 -11M0 -6L-6 -18M0 -6L6 -19M-6 -3L-14 -4M6 -6L14 -4', 2.4, c ? C.brown : INK) + [[-14, -14], [12, -18], [16, 4], [-15, 6], [0, -22]].map(([x, y]) => dot(x, y, 1.5, c ? '#9DB9D6' : GUIDE)).join('')
  : at(0, 20, tree(c).replace(new RegExp(C.green, 'g'), [C.pink, C.green, C.orange][n]).replace(new RegExp(C.red, 'g'), ['#fff', C.red, C.yellow][n]), 0.98) + [petals, sunny, fallen][n](c);
const TURN: Record<string, {name: string; title: string; parts: [string, (c: boolean) => string][]}> = {
  season: {name: '나무의 사계절', title: '나무의 사계절', parts: [['봄', yearTree(0)], ['여름', yearTree(1)], ['가을', yearTree(2)], ['겨울', yearTree(3)]]},
  mood: {name: '오늘의 기분', title: '오늘 내 기분은?', parts: [['기뻐요', mood(C.yellow, 'M-11 -9Q-7 -12 -3 -9M3 -9Q7 -12 11 -9', 'M-9 5Q0 15 9 5')], ['슬퍼요', mood('#A9CDF0', 'M-11 -7L-4 -11M11 -7L4 -11', 'M-7 11Q0 4 7 11')], ['화나요', mood('#F58A7E', 'M-12 -11L-4 -7M12 -11L4 -7', 'M-7 9H7')], ['놀랐어요', mood('#C9B4EA', 'M-11 -11Q-7 -14 -3 -11M3 -11Q7 -14 11 -11', ellPath(0, 9, 3.6, 4.6))]]},
  grow: {name: '씨앗이 자라요', title: '씨앗이 자라요', parts: [['씨앗', sprout(0)], ['새싹', sprout(1)], ['꽃', sprout(2)], ['열매', sprout(3)]]},
  blank: {name: '내가 정하는 이야기', title: '', parts: [['1', () => ''], ['2', () => ''], ['3', () => ''], ['4', () => '']]},
};
const hole = (c = false) => (c ? shape(ellPath(0, 0, 2.6), '#E8C15A', 0.5) : shape(ellPath(0, 0, 1.9), '#C9CED6', 0.5) + stroke('M-4 0H4M0 -4V4', 0.3));
const wheel = (id: string, c: boolean, lines = true) => shape(ellPath(0, 0, R), '#fff', 0.9) + (lines ? stroke(`M0 ${-R}V${R}M${-R} 0H${R}`, 0.4, '#A3ABB7', 'transform="rotate(45)"') : '') + TURN[id].parts.map(([t, d], i) => `<g transform="rotate(${i * 90}) translate(0 -47)">${g('scale(.98)', d(c))}${id === 'blank' ? small(0, 26, t, 5, 'middle') : label(0, 29.5, t, 6.4)}</g>`).join('');
const WIN = wedge(14, 74, 39);
function cover(id: string, c: boolean, open: boolean) {
  const deco = [100, 140, 180, 220, 260].map((a, i) => { const p = polar(0, 0, 62, (a * Math.PI) / 180); return at(p[0], p[1], shape(star(i % 2 ? 6 : 8), k(c, i % 2 ? C.pink : C.yellow), 0.6)); }).join('');
  const back = c ? '#CDE8E3' : '#fff';
  return (open ? `<path d="${ellPath(0, 0, R)}${WIN}" fill="${back}" fill-rule="evenodd" stroke="${INK}" stroke-width=".9"/>` : shape(ellPath(0, 0, R), back, 0.9) + shape(WIN, '#C9CED6', 0.9)) + deco + (TURN[id].title ? label(0, 36, TURN[id].title, 9) : stroke('M-34 38H34', 0.4, '#A3ABB7') + (open ? '' : small(0, 46, '제목을 써요', 4.4, 'middle')));
}
const turned = (id: string, i: number) => g(`rotate(${-90 * i})`, wheel(id, true, false)) + cover(id, true, true) + hole(true);

/* ───────── 종이 등 ───────── */
const LW = 168, LH = 124, EDGE = 18, NS = 12;
const LAMP: Record<string, {name: string; a: string; b: string; art: (c: boolean) => string}> = {
  two: {name: '빨강과 파랑 등', a: C.red, b: '#3E6FC4', art: c => Array.from({length: NS}, (_, i) => at((i + 0.5) * (LW / NS), LH / 2, [-26, 26].map(y => shape(`M0 ${y - 9}L4 ${y}L0 ${y + 9}L-4 ${y}Z`, k(c, C.yellow), 0.4)).join(''))).join('')},
  star: {name: '밤하늘 등', a: '#34477E', b: '#5A4B9A', art: c => Array.from({length: NS}, (_, i) => at((i + 0.5) * (LW / NS), LH / 2, [-34, -12, 12, 34].map((y, j) => ((i + j) % 2 ? shape(star(4.4), k(c, C.yellow), 0.4).replace('<path', `<path transform="translate(0 ${y})"`) : dot(0, y, 1.1, c ? '#fff' : INK))).join(''))).join('')},
  flower: {name: '꽃무늬 등', a: C.pink, b: '#F9C46B', art: c => Array.from({length: NS}, (_, i) => at((i + 0.5) * (LW / NS), LH / 2, [-28, 0, 28].map((y, j) => ((i + j) % 2 ? shape(`M-3.6 ${y}Q0 ${y - 9} 3.6 ${y}Q0 ${y + 9} -3.6 ${y}Z`, k(c, C.green), 0.4) : [0, 1, 2, 3, 4].map(q => { const p = polar(0, y, 2.8, q * 1.2566); return shape(ellPath(p[0], p[1], 2), k(c, '#fff'), 0.4); }).join('') + dot(0, y, 1.3, c ? C.red : INK))).join(''))).join('')},
  blank: {name: '내가 꾸미는 등', a: '#fff', b: '#fff', art: () => ''},
};
function lantern(id: string, c: boolean, lines = true) {
  const q = LAMP[id], w = LW / NS;
  return (c ? shape(boxPath(0, 0, LW, LH / 2), q.a, 0) + shape(boxPath(0, LH / 2, LW, LH / 2), q.b, 0) : shape(boxPath(0, 0, LW, LH), '#fff', 0)) + q.art(c) + glue(boxPath(LW, 0, 12, LH)) + (lines ? label(LW + 6, LH / 2 + 1.5, '풀', 4.4, {fill: GUIDE, weight: 500}) : '')
    + cut(boxPath(0, 0, LW + 12, LH)) + cut(Array.from({length: NS - 1}, (_, i) => `M${f((i + 1) * w)} ${EDGE}V${LH - EDGE}`).join('')) + fold(`M0 ${LH / 2}H${LW}`, 0.7) + fold(`M${LW} 0V${LH}`);
}
/** 세워 놓은 등. 원점은 바닥 가운데 */
function lamp3d(id: string, handle = true) {
  const q = LAMP[id], r = 22, h = 54, e = 9, b = 9, xs = Array.from({length: 7}, (_, i) => -r * Math.cos((i * Math.PI) / 6)), bow = (x: number) => x * (1 + b / r);
  let s = shape(`M${-r} ${-h}A${r} 6 0 0 0 ${r} ${-h}A${r} 6 0 0 0 ${-r} ${-h}Z`, '#F4E3C2', 0.7) + (handle ? shape(`M-12 ${-h - 1}C-12 ${-h - 26} 12 ${-h - 26} 12 ${-h - 1}L9 ${-h + 1}C9 ${-h - 21} -9 ${-h - 21} -9 ${-h + 1}Z`, id === 'blank' ? '#fff' : '#F4E3C2', 0.7) : '');
  for (let i = 0; i < 6; i++) { const [x1, x2] = [xs[i], xs[i + 1]], g1 = (x2 - x1) * 0.08, m = -h / 2 + 3; s += shape(poly([[x1 + g1, -h + e + 5], [x2 - g1, -h + e + 5], [bow(x2) - g1 * 2, m], [bow(x1) + g1 * 2, m]]), q.a, 0.6) + shape(poly([[bow(x1) + g1 * 2, m], [bow(x2) - g1 * 2, m], [x2 - g1, -e + 5], [x1 + g1, -e + 5]]), q.b, 0.6) + (id === 'blank' ? '' : [-9, 9].map(d => dot(((bow(x1) + bow(x2)) * 0.56 + (x1 + x2) * 0.44) / 2, m + d, i % 5 ? 1.5 : 0.8, C.yellow)).join('')); }
  const ring = (y: number, v: string) => shape(`M${-r} ${y}A${r} 6 0 0 0 ${r} ${y}V${y + e}A${r} 6 0 0 1 ${-r} ${y + e}Z`, v, 0.7);
  return s + ring(-h, q.a) + ring(-e, q.b);
}

/* ───────── 우리 무늬 색칠하기 ───────── */
const ring = (n: number, r: number, d: (i: number) => string) => Array.from({length: n}, (_, i) => { const p = polar(0, 0, r, (i * 2 * Math.PI) / n); return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f((i * 360) / n)})">${d(i)}</g>`; }).join('');
function doorFrame(c: boolean, inner: string) { const W = 150, H = 190; return shape(boxPath(-W / 2, -H / 2, W, H), k(c, '#9A6A3F'), 1) + clip(boxPath(-W / 2 + 10, -H / 2 + 10, W - 20, H - 20), shape(boxPath(-W / 2, -H / 2, W, H), k(c, '#FFF8E7'), 0) + inner) + stroke(boxPath(-W / 2 + 10, -H / 2 + 10, W - 20, H - 20), 1); }
/** 나무 살: 두 줄로 그려 안쪽을 색칠할 수 있어요 */
const bars = (c: boolean, d: string, w = 5) => stroke(d, w + 1.2, INK, 'stroke-linecap="butt"') + stroke(d, w, k(c, '#C08552'), 'stroke-linecap="butt"');
const lattice = (step: number) => { const o: string[] = []; for (let i = -8; i <= 8; i++) o.push(`M${i * step} -160V160`, `M-160 ${i * step}H160`); return o.join(''); };
const HERITAGE: Record<string, {name: string; what: string[]; art: (c: boolean) => string}> = {
  tile: {name: '연꽃무늬 수막새', what: ['수막새는 기와지붕의 처마 끝을 막는 둥근 기와예요.', '가운데에 씨방이 있고, 둘레에 꽃잎이 펼쳐져 있어요.'], art: c => shape(ellPath(0, 0, 90), k(c, '#8C97A6'), 1.2) + shape(ellPath(0, 0, 80), k(c, '#B9C2CE'), 0.8) + ring(32, 85, () => shape(ellPath(0, 0, 3), k(c, '#E6EAF0'), 0.6)) + shape(ellPath(0, 0, 76), k(c, '#5F8F86'), 0.8) + ring(8, 46, () => shape('M0 28C-20 20 -21 -10 0 -28C21 -10 20 20 0 28Z', k(c, C.pink), 0.9) + shape('M0 20C-11 14 -12 -6 0 -18C12 -6 11 14 0 20Z', k(c, '#FCD3DC'), 0.7)) + ring(8, 0, () => shape('M0 -62L5 -72H-5Z', k(c, C.yellow), 0.6).replace('<path', '<path transform="rotate(22.5)"')) + shape(ellPath(0, 0, 20), k(c, C.yellow), 1) + shape(ellPath(0, 0, 3.4), k(c, C.brown), 0.7) + ring(6, 11, () => shape(ellPath(0, 0, 3), k(c, C.brown), 0.7))},
  dan: {name: '단청 연꽃', what: ['단청은 나무로 지은 건물에 여러 색으로 그린 무늬예요.', '건물을 아름답게 꾸미고 나무를 오래가게 해 줘요.'], art: c => { const lay = [['#2F7F73', 88], ['#8FD0B8', 80], ['#E4F4EA', 73]] as const; return lay.map(([v, r]) => ring(12, r * 0.62, () => shape(ellPath(0, 0, r * 0.2, r * 0.38), k(c, v), 0.8))).join('') + shape(ellPath(0, 0, 58), k(c, '#D9482F'), 0.9) + ring(8, 36, () => shape('M0 20C-15 13 -16 -7 0 -20C16 -7 15 13 0 20Z', k(c, '#F28C3A'), 0.9) + shape('M0 14C-8 9 -9 -4 0 -13C9 -4 8 9 0 14Z', k(c, '#FFD98A'), 0.7)) + shape(ellPath(0, 0, 18), k(c, '#2F7F73'), 0.9) + shape(ellPath(0, 0, 13), k(c, '#fff'), 0.7) + ring(6, 0, () => shape('M0 0C-6 -3 -5 -11 0 -12C5 -11 6 -3 0 0Z', k(c, '#3E6FC4'), 0.6)) + shape(ellPath(0, 0, 3.2), k(c, C.yellow), 0.7); }},
  well: {name: '우물살 문', what: ['가로 살과 세로 살을 똑같은 간격으로 짠 문살이에요.', '우물 정(井) 자처럼 생겨서 이런 이름이 붙었어요.'], art: c => doorFrame(c, bars(c, lattice(26)))},
  slant: {name: '빗살 문', what: ['살을 비스듬히 엇갈리게 짠 문살이에요.', '한지를 바르면 마름모꼴 그림자가 비쳐요.'], art: c => doorFrame(c, `<g transform="rotate(45)">${bars(c, lattice(26))}</g>`)},
  bloom: {name: '꽃살 문', what: ['살이 만나는 곳마다 꽃을 새긴 문살이에요.', '절이나 궁궐의 중요한 건물에서 볼 수 있어요.'], art: c => doorFrame(c, `<g transform="rotate(45)">${bars(c, lattice(32))}</g>` + (() => { let s = ''; const q = 32 * Math.SQRT1_2; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) if ((i + j) % 2 === 0) s += at(i * q, j * q, ring(6, 5.6, () => shape(ellPath(0, 0, 3, 4.4), k(c, (i + 10) % 4 < 2 ? C.pink : '#7FB7E6'), 0.5)) + shape(ellPath(0, 0, 3), k(c, C.yellow), 0.5)); return s; })())},
};

/* ───────── 끝없는 무늬 (테셀레이션) ───────── */
// 윗변을 그대로 아래로, 왼변을 그대로 오른쪽으로 옮긴 조각이라 빈틈없이 이어져요. 한 변의 길이는 1
interface Tile { name: string; top: Pt[]; left: Pt[]; deco: (c: boolean) => string }
const TILES: Record<string, Tile> = {
  cat: {name: '고양이', top: [[0, 0], [0.12, 0], [0.2, -0.2], [0.36, -0.02], [0.64, -0.02], [0.8, -0.2], [0.88, 0], [1, 0]], left: [[0, 0], [0, 0.42], [-0.13, 0.56], [-0.13, 0.7], [0, 0.72], [0, 1]], deco: c => dot(0.35, 0.3, 0.045) + dot(0.65, 0.3, 0.045) + shape('M.46 .39H.54L.5 .44Z', k(c, C.pink), 0.012) + stroke('M.5 .44V.48Q.44 .54 .38 .49M.5 .48Q.56 .54 .62 .49M.28 .42L.12 .39M.28 .46L.13 .48M.72 .42L.88 .39M.72 .46L.87 .48', 0.014)},
  fish: {name: '물고기', top: [[0, 0], [0.25, -0.02], [0.42, -0.14], [0.66, -0.12], [0.76, 0], [1, 0]], left: [[0, 0], [-0.08, 0.14], [-0.24, 0.34], [-0.3, 0.5], [-0.24, 0.66], [-0.08, 0.86], [0, 1]], deco: () => dot(-0.06, 0.4, 0.045) + stroke('M.12 .2Q.22 .5 .12 .8', 0.014) + stroke('M-.24 .56Q-.16 .62 -.1 .56', 0.014) + [[0.32, 0.35], [0.32, 0.65], [0.48, 0.5]].map(([x, y]) => stroke(`M${x} ${y - 0.09}Q${x + 0.1} ${y} ${x} ${y + 0.09}`, 0.014)).join('')},
  ghost: {name: '꼬마 유령', top: [[0, 0], [0.1, -0.02], [0.2, -0.2], [0.36, -0.32], [0.5, -0.35], [0.64, -0.32], [0.8, -0.2], [0.9, -0.02], [1, 0]], left: [[0, 0], [0, 0.22], [-0.14, 0.34], [-0.12, 0.46], [0, 0.44], [0, 1]], deco: c => shape(ellPath(0.38, 0.02, 0.05, 0.08), INK, 0) + shape(ellPath(0.62, 0.02, 0.05, 0.08), INK, 0) + shape(ellPath(0.5, 0.2, 0.07, 0.05), k(c, C.red), 0.014) + (c ? shape(ellPath(0.24, 0.16, 0.05, 0.03), '#FBA9A0', 0, 'none') + shape(ellPath(0.76, 0.16, 0.05, 0.03), '#FBA9A0', 0, 'none') : '')},
};
export const tile = (id: string): Pt[] => { const {top, left} = TILES[id]; return [...top, ...left.slice(1).map(([x, y]) => [x + 1, y] as Pt), ...top.slice(0, -1).reverse().map(([x, y]) => [x, y + 1] as Pt), ...left.slice(1, -1).reverse()]; };
export const TILE_IDS = Object.keys(TILES);
const precise = (d: Pt[], s: number) => d.map(([x, y]) => [x * s, y * s] as Pt);
function pave(id: string, s: number, nx: number, ny: number, c: boolean, sw = 0.6) {
  const col = [[C.yellow, C.teal], [C.orange, C.sky], [C.pink, '#CDB9EC']]; let out = '';
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) out += at(i * s, j * s, shape(poly(precise(tile(id), s)), c ? col[j % 3][(i + j) % 2] : '#fff', sw) + g(`scale(${s})`, TILES[id].deco(c)));
  return out;
}
const CUT: {top: Pt[]; left: Pt[]} = {top: [[0, 0], [0.18, 0], [0.26, 0.18], [0.42, 0.28], [0.6, 0.24], [0.74, 0.08], [0.82, 0], [1, 0]], left: [[0, 0], [0, 0.4], [0.16, 0.5], [0.18, 0.66], [0, 0.74], [0, 1]]};
/** 한 변을 잘라 맞은편으로 미끄러뜨리는 그림 */
const slide = (part: 'top' | 'both', s: number) => { const up = precise(CUT.top, s), down = up.map(([x, y]) => [x, y + s] as Pt), l = precise(CUT.left, s), r = l.map(([x, y]) => [x + s, y] as Pt);
  return shape(poly([...down, ...(part === 'both' ? [...r].reverse() : [[s, 0] as Pt]), ...[...up].reverse(), ...(part === 'both' ? l : [])]), '#FFF1C9', 0.8) + stroke(boxPath(0, 0, s, s), 0.5, GUIDE, 'stroke-dasharray="2 1.6"') + stroke(poly(up, false), 1.6, C.red) + stroke(poly(down, false), 1.6, C.red) + (part === 'both' ? stroke(poly(l, false), 1.6, C.blue) + stroke(poly(r, false), 1.6, C.blue) : ''); };

export const PAPER: Activity[] = [
  {
    id: 'flex', name: '뒤집히는 요술 육각형', kind: 'make', grades: [3, 5], minutes: 45,
    intro: '가운데를 꼬집어 펼치면 숨어 있던 셋째 면이 나타나요.',
    materials: ['학습지 1장 (얇은 종이)', '색연필', '가위', '풀', '자', '다 쓴 볼펜'], standards: ['4미01-03', '6미02-05'], safety: '접는 선은 다 쓴 볼펜과 자로 눌러 그어요. 칼은 쓰지 않아요.',
    options: [{id: 'look', label: '무늬', choices: [['pattern', '무늬가 있어요'], ['own', '내가 그려요']]}],
    example: o => at(50, 34, hexagon(1, 31, o.look === 'own')) + at(25, 79, hexagon(2, 17, o.look === 'own')) + at(75, 79, hexagon(3, 17, o.look === 'own')) + arrow(42, 79, 57, 79, -0.3),
    sheets: o => [{title: '뒤집히는 요술 육각형 (두 개)', note: '가운데 긴 점선에서 반으로 접어 붙이면, 앞뒤에 번호가 있는 띠가 돼요.', body: at(10, 4, strip(o)) + at(107, 4, strip(o)) + legend(48, 247, ['cut', 'fold', 'glue'])}],
    steps: [
      {text: '색칠하고 오린 다음, 그림이 바깥에 오게 긴 점선에서 접어 붙여요.', art: () => at(6, 4, strip({look: 'pattern'}, true), 0.2) + arrow(23, 28, 38, 28, -0.2) + at(44, 4, clip(boxPath(-1, -1, TH + 1, 5.5 * S + 2), strip({look: 'pattern'}, true)), 0.2) + label(66, 26, '앞뒤가', 4.4, {weight: 500}) + label(66, 33, '있는 띠', 4.4, {weight: 500})},
      {text: '세모 사이의 점선을 모두 앞뒤로 꼭꼭 접었다 펴요.', art: () => at(9, 38, g('rotate(-90) scale(.29)', clip(boxPath(-1, -1, TH + 1, 5.5 * S + 2), strip({look: 'pattern'}, true)))) + arrow(26, 48, 38, 40, 0.3) + arrow(54, 20, 44, 27, 0.3)},
      {text: '③과 ③이 서로 맞닿아 숨도록 두 번 접어요.', art: () => { const t = (x: number, y: number, up: boolean, n: string, v: string) => { const h = 15.6, p: Pt[] = up ? [[x, y + h], [x + 18, y + h], [x + 9, y]] : [[x, y], [x + 18, y], [x + 9, y + h]], m = mid(p); return shape(poly(p), v, 0.6) + label(m[0], m[1] + 2, n, 6); }; return t(10, 20, true, '③', FACE[2]) + t(19, 20, false, '③', FACE[2]) + arrow(40, 27, 49, 27, 0) + t(53, 20, true, '①', FACE[0]) + arrow(16, 14, 32, 14, -0.4) + label(40, 48, '③은 안쪽으로 숨어요', 4.6, {weight: 500}); }},
      {text: '육각형이 되면, 마지막 ③도 맞닿게 접으며 ‘풀’끼리 붙여요.', art: () => at(30, 28, hexagon(1, 21)) + at(62, 24, shape(poly([[-9, 8], [9, 8], [0, -7.6]]), '#E3E6EB', 0.6) + label(0, 4.5, '풀', 5, {fill: GUIDE})) + arrow(60, 36, 46, 38, 0.3)},
      {text: '세 군데를 뒤로 모아 꼬집고, 가운데를 바깥으로 펼쳐요.', art: () => at(20, 28, hexagon(1, 16)) + arrow(37, 28, 45, 28) + at(62, 28, hexagon(3, 16)) + [[4, 28], [28, 13], [28, 43]].map(([x, y]) => dot(x, y, 1.8, C.red)).join('')},
    ],
    mine: '‘내가 그려요’로 만든 다음, 접은 육각형의 세 면에 낮·노을·밤처럼 이어지는 그림을 그려 보세요. 뒤집을 때마다 조각의 방향이 바뀌는 것도 살펴봐요.',
    guide: {
      goal: '평면인 종이띠가 면이 셋인 도형으로 바뀌는 구조를 탐색하고, 변하는 무늬를 디자인해요.',
      flow: [['5분', '완성품을 뒤집어 보여 주고 면이 몇 개인지 맞혀 봐요.'], ['12분', '면마다 어울리는 색을 정해 칠해요.'], ['18분', '접는 선을 내고 번호를 맞춰 접어 붙여요.'], ['10분', '펼쳐 보며 무늬가 바뀌는 까닭을 이야기해요.']],
      ask: ['종이는 앞뒤 두 면인데, 왜 그림은 세 가지일까요?', '셋째 면은 어디에 숨어 있었나요?', '펼칠 때 가운데 무늬는 어떻게 달라졌나요?'],
      easier: '두 사람이 함께 접어요. 붙이기 전에 ①만 보이는지 확인하면 실수가 줄어요.', harder: '세 면이 이어지는 이야기를 그리거나, 풀 대신 셀로판테이프로 붙여 더 부드럽게 움직이게 해요.',
      look: '번호를 보고 접는 순서를 스스로 고치는지, 면마다 다른 느낌을 계획하는지 살펴봐요.', home: '잘 안 펼쳐지면 모든 선을 한 번 더 꼭꼭 접어 주세요. 두꺼운 종이는 잘 뒤집히지 않아요.',
    },
  },
  {
    id: 'turn', name: '돌리는 그림판', kind: 'make', grades: [0, 1, 3], minutes: 35,
    intro: '동그란 판을 돌리면 창문 속 그림이 하나씩 바뀌어요.',
    materials: ['조금 두꺼운 종이에 인쇄한 학습지 2장', '색연필', '가위', '할핀 1개', '송곳 (어른이 써요)'], standards: ['4미02-05', '4미01-04'], safety: '창문을 뚫는 일과 가운데 구멍은 어른이 도와줘요.',
    options: [{id: 'set', label: '이야기', choices: Object.entries(TURN).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => at(50, 50, g('scale(.58)', turned(o.set, 0))) + stroke('M9 24A50 50 0 0 1 24 9', 1.2, C.red) + arrow(22, 10, 25, 8.4, 0),
    sheets: o => [{title: `돌리는 그림판 · 덮개`, note: '동그라미를 오리고, 회색 창문을 잘라 내요. 가운데 표시에 구멍을 뚫어요.', body: at(95, 96, cover(o.set, false, false) + hole()) + legend(62, 200, ['cut', 'waste', 'hole']) + small(95, 216, '창문은 살짝 접어 가위집을 낸 다음 안에서부터 잘라요.', 4.6, 'middle'), nameOnly: true},
      {title: `돌리는 그림판 · 그림`, note: o.set === 'blank' ? '네 칸에 이어지는 그림을 그려요. 숫자가 아래로 오게 종이를 돌려 가며 그려요.' : '네 칸의 그림을 색칠하고 동그라미를 오려요.', body: at(95, 96, wheel(o.set, false) + hole()) + legend(78, 200, ['cut', 'hole']), nameOnly: true}],
    steps: [
      {text: '덮개와 그림판을 색칠하고 둥글게 오려요.', art: o => at(22, 28, g('scale(.23)', cover(o.set, true, false))) + at(58, 28, g('scale(.23)', wheel(o.set, true)))},
      {text: '덮개의 회색 창문을 잘라 내요.', art: o => at(44, 28, g('scale(.3)', cover(o.set, true, true))) + scissors(20, 10, 20, 0.7)},
      {text: '그림판 위에 덮개를 올리고 가운데에 할핀을 꽂아요.', art: o => at(28, 30, g('scale(.28)', wheel(o.set, true, false))) + at(46, 26, g('scale(.28)', cover(o.set, true, true))) + at(46, 26, hole(true)) + arrow(66, 10, 50, 22, 0.2)},
      {text: '뒤판을 돌리며 창문 속 이야기를 들려줘요.', art: o => [0, 1, 2].map(i => at(14.5 + i * 25.5, 28, g('scale(.15)', turned(o.set, i)))).join('')},
    ],
    mine: '‘내가 정하는 이야기’에 하루 일과나 요리 순서처럼 네 장면으로 이어지는 것을 그려 보세요.',
    guide: {
      goal: '달라지는 모습을 네 장면으로 나누어 나타내고, 돌아가는 구조로 이야기를 전해요.',
      flow: [['5분', '처음, 다음, 끝이 있는 일을 떠올려요.'], ['12분', '그림판과 덮개를 색칠해요.'], ['13분', '오리고 창문을 내고 할핀을 꽂아요.'], ['5분', '돌리며 짝에게 이야기해요.']],
      ask: ['이 그림 다음에는 어떤 그림이 나올까요?', '네 장면 가운데 가장 많이 달라진 곳은 어디인가요?', '거꾸로 돌리면 어떤 이야기가 될까요?'],
      easier: '창문은 어른이 미리 뚫어 주고, 아이는 색칠과 둥글게 오리기를 맡아요.', harder: '빈 판에 과학이나 국어 시간에 배운 내용을 네 장면으로 나타내요.',
      look: '장면이 바뀌는 순서를 생각하며 그리는지, 그림을 말로 풀어내는지 살펴봐요.', home: '‘오늘의 기분’은 냉장고에 붙여 두고 가족이 함께 돌려 봐도 좋아요. 할핀 끝은 테이프로 덮어 주세요.',
    },
  },
  {
    id: 'lantern', name: '접어 만드는 종이 등', kind: 'make', grades: [1, 3], minutes: 35,
    intro: '반으로 접어 가위집을 내면 볼록한 등이 돼요.',
    materials: ['학습지 1장', '색연필이나 사인펜', '가위', '풀', '작은 전지 촛불 (없어도 돼요)'], standards: ['4미02-02', '4미01-04'], safety: '진짜 촛불은 절대 넣지 않아요. 불빛이 필요하면 전지로 켜는 작은 등을 써요.',
    options: [{id: 'lamp', label: '무늬', choices: Object.entries(LAMP).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => at(50, 88, lamp3d(o.lamp), 1.08),
    sheets: o => [{title: '접어 만드는 종이 등', note: '색칠한 다음 가운데 점선에서 반으로 접고, 접힌 쪽에서 굵은 선을 따라 잘라요.', body: at(5, 8, lantern(o.lamp, false)) + at(5, 148, cut(boxPath(0, 0, 180, 18)) + glue(boxPath(0, 0.5, 14, 17)) + glue(boxPath(166, 0.5, 14, 17)) + fold('M14 0V18M166 0V18') + small(90, 10.6, '손잡이', 5, 'middle')) + legend(48, 184, ['cut', 'fold', 'glue']) + small(95, 200, '위아래 끝은 남겨 두어야 등이 떨어지지 않아요.', 4.8, 'middle')}],
    steps: [
      {text: '무늬를 색칠하고 바깥 네모를 오려요.', art: o => at(12, 8, lantern(o.lamp, true, false), 0.31) + crayon(68, 46, C.yellow, -145, 0.6)},
      {text: '그림이 바깥에 오게 반으로 접어요. 접힌 쪽부터 선 끝까지만 잘라요.', art: o => at(12, 14, clip(boxPath(-1, LH / 2, LW + 14, LH / 2 + 1), lantern(o.lamp, true, false)).replace('<g', '<g transform="translate(0 -62)"'), 0.31) + stroke('M12 14H68', 1.2) + scissors(30, 6, 90, 0.7)},
      {text: '펼쳐서 둥글게 말고, 옆의 풀칠 칸을 붙여요.', art: o => at(40, 49, lamp3d(o.lamp, false), 0.78) + arrow(12, 30, 20, 38, -0.3) + arrow(68, 30, 60, 38, 0.3)},
      {text: '위아래를 살짝 눌러 볼록하게 하고 손잡이를 붙여요.', art: o => at(40, 52, lamp3d(o.lamp), 0.6) + arrow(66, 6, 52, 8, 0.2)},
    ],
    mine: '여러 개를 만들어 실에 걸면 교실이 환해져요. 등에 바라는 일을 적어 보세요.',
    guide: {
      goal: '종이에 가위집을 내면 휘고 벌어진다는 것을 알고, 생활에서 쓰는 등을 꾸며요.',
      flow: [['5분', '집과 거리에서 본 등의 모양을 떠올려요.'], ['12분', '무늬와 색을 정해 칠해요.'], ['13분', '접고 자르고 말아 붙여요.'], ['5분', '걸어 놓고 빛과 그림자를 살펴봐요.']],
      ask: ['선 끝까지 다 자르면 어떻게 될까요?', '가위집의 간격을 좁게 하면 모양이 어떻게 달라질까요?', '우리나라의 청사초롱에는 어떤 색을 썼을까요?'],
      easier: '선을 하나 걸러 하나씩만 잘라요. 띠가 넓어져 다루기 쉬워요.', harder: '안쪽에 노란 종이를 말아 넣어, 틈으로 다른 색이 비치게 만들어요.',
      look: '자를 곳과 남길 곳을 가려 자르는지, 무늬를 되풀이해 꾸미는지 살펴봐요.', home: '명절이나 여름밤에 창가에 걸어 보세요. 크기를 줄여 인쇄하면 작은 등도 만들 수 있어요.',
    },
  },
  {
    id: 'korea', name: '우리 무늬 색칠하기', kind: 'color', grades: [3, 5], minutes: 40,
    intro: '기와, 단청, 문살에 담긴 우리나라 무늬를 만나요.',
    materials: ['학습지 1장', '색연필이나 사인펜'], standards: ['4미02-03', '4미03-02', '6미03-01'],
    options: [{id: 'what', label: '무늬', choices: Object.entries(HERITAGE).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => at(50, 50, g('scale(.5)', HERITAGE[o.what].art(true))),
    sheets: o => [{title: `우리 무늬 · ${HERITAGE[o.what].name}`, note: '되풀이되는 모양을 먼저 찾고, 같은 모양에는 같은 색을 칠해 보세요.', body: at(95, 100, HERITAGE[o.what].art(false)) + shape(boxPath(0, 208, 190, 34), '#fff', 0.5) + label(6, 217, '알고 색칠해요', 5, {anchor: 'start'}) + HERITAGE[o.what].what.map((t, i) => label(6, 226 + i * 9, t, 5, {anchor: 'start', weight: 500})).join('')}],
    steps: [
      {text: '무늬가 어디에 쓰이는지 읽고, 가운데에서 바깥으로 살펴봐요.', art: o => at(40, 28, g('scale(.27)', HERITAGE[o.what].art(false)))},
      {text: '되풀이되는 모양을 손가락으로 세어 봐요.', art: o => at(40, 28, g('scale(.27)', HERITAGE[o.what].art(false))) + stroke(ellPath(40, 15.5, 6), 1.3, C.red) + stroke(ellPath(40, 40.5, 6), 1.3, C.red)},
      {text: '쓸 색을 네다섯 가지로 정해 순서대로 칠해 봐요.', art: () => ['#3E6FC4', '#D9482F', '#FFD24A', '#FFFFFF', '#23262B'].map((v, i) => shape(ellPath(12 + i * 14, 24, 5.6), v, 0.7) + label(12 + i * 14, 38, ['파랑', '빨강', '노랑', '하양', '검정'][i], 4.4, {weight: 500})).join('')},
      {text: '멀리서 보며 어떤 느낌이 나는지 말해 봐요.', art: o => at(40, 28, g('scale(.27)', HERITAGE[o.what].art(true)))},
    ],
    mine: '우리 동네의 오래된 건물이나 물건에서 무늬를 하나 찾아 뒷면에 옮겨 그려 보세요.',
    guide: {
      goal: '우리나라 건물에 쓰인 무늬의 쓰임과 특징을 알고, 색의 어울림을 생각하며 나타내요.',
      flow: [['8분', '사진이나 영상으로 기와, 단청, 문살을 봐요.'], ['25분', '색을 정하고 되풀이되는 무늬를 칠해요.'], ['7분', '모아 붙이고 서로의 색을 견주어요.']],
      ask: ['이 무늬를 왜 이곳에 넣었을까요?', '같은 무늬인데 색이 다르면 느낌이 어떻게 달라지나요?', '다른 나라의 무늬와 닮은 점, 다른 점은 무엇인가요?'],
      easier: '문살처럼 칸이 큰 무늬를 고르고, 색을 세 가지만 써요.', harder: '파랑·빨강·노랑·하양·검정의 다섯 색(오방색)만으로 칠하고 그 뜻을 조사해요.',
      look: '무늬의 규칙을 찾아 색에 살리는지, 쓰임을 연결해 설명하는지 살펴봐요.', home: '도안은 실제 유물을 그대로 옮긴 것이 아니라 특징을 살려 새로 그린 것이에요. 가까운 박물관이나 절에서 진짜 무늬를 찾아보세요.',
    },
  },
  {
    id: 'tess', name: '끝없는 무늬 만들기', kind: 'color', grades: [3, 5], minutes: 45,
    intro: '한 조각을 밀고 또 밀어 빈틈없는 무늬를 만들어요.',
    materials: ['학습지 2장', '두꺼운 종이', '가위', '테이프', '연필', '색연필'], standards: ['6미02-03', '6미02-05', '4미02-05'],
    options: [{id: 'tile', label: '조각', choices: Object.entries(TILES).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'size', label: '크기', choices: [['36', '크게'], ['26', '작게']]}],
    example: o => clip(boxPath(5, 5, 90, 90), at(-13, -6, pave(o.tile, 28, 5, 4, true, 0.7))) + stroke(boxPath(5, 5, 90, 90), 0.9),
    sheets: o => { const s = +o.size, nx = Math.ceil(190 / s) + 2, ny = Math.ceil(236 / s) + 2; return [
      {title: `끝없는 무늬 · ${TILES[o.tile].name}`, note: '조각마다 모양과 크기가 똑같아요. 이웃한 조각이 다른 색이 되게 칠해 보세요.', body: clip(boxPath(0, 0, 190, 236), at(-s * 0.6, -s * 0.5, pave(o.tile, s, nx, ny, false))) + stroke(boxPath(0, 0, 190, 236), 0.9)},
      {title: '내 조각 디자인하기', note: '네모에서 잘라 낸 만큼 맞은편에 붙이면, 어떤 모양이든 빈틈없이 이어져요.', body: label(0, 6, '1. 네모를 오려요', 5, {anchor: 'start'}) + at(0, 14, cut(boxPath(0, 0, 60, 60)) + small(30, 5.4, '여기를 자유롭게 잘라 내요', 3.8, 'middle') + small(30, 58, '잘라 낸 조각을 이쪽 바깥에 붙여요', 3.4, 'middle')) + label(74, 6, '2. 밀어서 붙여요', 5, {anchor: 'start'}) + at(84, 36, slide('top', 34)) + arrow(101, 49, 101, 66) + at(142, 36, slide('both', 34)) + arrow(152, 57, 172, 57) + small(74, 86, '위에서 잘라 아래로, 왼쪽에서 잘라 오른쪽으로 곧게 밀어요.', 4.2) + label(0, 100, '3. 두꺼운 종이에 본을 떠서, 작은 점에 맞춰 밀어 가며 이어 그려요', 5, {anchor: 'start'}) + shape(boxPath(0, 106, 190, 130), '#fff', 0.9) + Array.from({length: 3}, (_, j) => Array.from({length: 4}, (_, i) => dot(5 + i * 60, 111 + j * 60, 0.8, '#A3ABB7')).join('')).join('')},
    ]; },
    steps: [
      {text: '네모의 윗변을 원하는 모양으로 잘라 내요.', art: () => at(24, 14, shape(boxPath(0, 0, 32, 32), '#FFF1C9', 0.8) + shape(poly(precise(CUT.top, 32)), '#E3E6EB', 0.4) + stroke(poly(precise(CUT.top, 32), false), 1.6, C.red)) + scissors(18, 11, 20, 0.6)},
      {text: '잘라 낸 조각을 그대로 아래로 밀어 붙여요.', art: () => at(24, 14, slide('top', 30)) + arrow(39, 25, 39, 40)},
      {text: '왼쪽도 잘라서 오른쪽으로 밀어 붙이면 내 조각이 돼요.', art: () => at(24, 14, slide('both', 30)) + arrow(34, 32, 51, 32)},
      {text: '조각을 밀어 가며 이어 그리고, 무엇처럼 보이는지 꾸며요.', art: o => clip(boxPath(10, 4, 60, 48), at(1, 2, pave(o.tile, 19, 4, 3, true, 0.5))) + stroke(boxPath(10, 4, 60, 48), 0.8)},
    ],
    mine: '내 조각을 돌려 보며 무엇이 보이는지 찾아보세요. 눈 하나만 그려 넣어도 살아 있는 것처럼 바뀌어요.',
    guide: {
      goal: '모양을 밀어 옮기는 규칙으로 빈틈없는 무늬를 만들고, 되풀이와 어울림을 느껴요.',
      flow: [['7분', '타일과 보도블록처럼 빈틈없는 무늬를 찾아요.'], ['13분', '네모를 자르고 밀어 붙여 조각을 만들어요.'], ['20분', '이어 그리고 색칠해요.'], ['5분', '이어 붙여 전시하고 규칙을 설명해요.']],
      ask: ['잘라 낸 조각을 뒤집어 붙이면 왜 안 맞을까요?', '색을 두 가지만 써도 이웃한 조각을 나눌 수 있을까요?', '어디까지 이어 그릴 수 있을까요?'],
      easier: '첫 장의 무늬를 색칠하며 규칙을 먼저 익히고, 조각은 윗변만 바꿔 만들어요.', harder: '미술가 에스허르(에셔)의 작품을 찾아보고, 두 동물이 맞물리는 무늬에 도전해요.',
      look: '밀어 옮긴다는 규칙을 이해하고 지키는지, 색으로 무늬를 살리는지 살펴봐요.', home: '욕실 타일이나 포장지에서 되풀이되는 한 조각을 함께 찾아보세요. 찾은 조각에 스티커를 붙이면 더 재미있어요.',
    },
  },
];
