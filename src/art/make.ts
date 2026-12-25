import {ANIMALS, animal, animalOutline, animalTop, eyeX, eyeY} from './animals.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, glue, label, legend, polar, poly, scissors, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

/* ───────── 주사위 상자 ───────── */
const PIPS: Record<number, Pt[]> = {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]};
const FACES = ['rabbit', 'bear', 'cat', 'fox', 'panda', 'pig'];
/** 가운데가 (0,0)이고 한 변이 e인 면에 들어갈 그림. k는 1~6이에요 */
function cubeFace(kind: string, k: number, e: number, color: boolean) {
  if (kind === 'animal') return at(0, k === 1 ? e * 0.17 : e * 0.05, animal(FACES[k - 1], {color, sw: 1.8}), e / (k === 1 ? 128 : 104));
  if (kind === 'dice') return PIPS[k].map(([x, y]) => dot(x * e * 0.25, y * e * 0.25, e * (k === 1 ? 0.13 : 0.085), k === 1 && color ? C.red : INK)).join('');
  return color ? [shape(ellPath(0, 0, e * 0.28), C.yellow, e / 60), shape(poly(Array.from({length: 10}, (_, i) => polar(0, 0, e * (i % 2 ? 0.15 : 0.34), (Math.PI * i) / 5))), C.pink, e / 60), shape(poly([[0, -e * 0.3], [e * 0.3, e * 0.24], [-e * 0.3, e * 0.24]]), C.teal, e / 60)][k % 3] : '';
}
/** 마주 보는 면의 수를 더하면 7이에요 */
export const NET: {k: number; c: number; r: number}[] = [{k: 1, c: 1, r: 0}, {k: 3, c: 0, r: 1}, {k: 2, c: 1, r: 1}, {k: 4, c: 2, r: 1}, {k: 6, c: 1, r: 2}, {k: 5, c: 1, r: 3}];
function net(o: Opts) {
  const e = +o.size, x0 = (190 - 3 * e) / 2, y0 = 11 + (220 - 4 * e) / 2, t = Math.min(9, e * 0.18);
  const tab = (x: number, y: number, dir: 'l' | 'r' | 'u') => {
    const p: Pt[] = dir === 'u' ? [[x, y], [x + t, y - t], [x + e - t, y - t], [x + e, y]] : dir === 'l' ? [[x, y], [x - t, y + t], [x - t, y + e - t], [x, y + e]] : [[x, y], [x + t, y + t], [x + t, y + e - t], [x, y + e]];
    return glue(poly(p)) + cut(poly(p, false)) + label((p[1][0] + p[2][0]) / 2 + (dir === 'l' ? t / 2 : dir === 'r' ? -t / 2 : 0), (p[1][1] + p[2][1]) / 2 + (dir === 'u' ? t / 2 + 1.4 : 1.4), '풀', 3.8, {fill: GUIDE, weight: 500});
  };
  const X = (c: number) => x0 + c * e, Y = (r: number) => y0 + r * e;
  let s = tab(X(1), Y(0), 'u') + tab(X(1), Y(0), 'l') + tab(X(2), Y(0), 'r') + tab(X(1), Y(2), 'l') + tab(X(2), Y(2), 'r') + tab(X(1), Y(3), 'l') + tab(X(2), Y(3), 'r');
  // 바깥 둘레에서 풀칠 칸이 없는 변만 굵게 그어요
  s += cut(`M${X(0)} ${Y(1)}H${X(1)}M${X(0)} ${Y(1)}V${Y(2)}H${X(1)}M${X(2)} ${Y(1)}H${X(3)}V${Y(2)}H${X(2)}M${X(1)} ${Y(4)}H${X(2)}`);
  s += fold(`M${X(1)} ${Y(0)}H${X(2)}M${X(1)} ${Y(1)}H${X(2)}M${X(1)} ${Y(2)}H${X(2)}M${X(1)} ${Y(3)}H${X(2)}M${X(1)} ${Y(0)}V${Y(4)}M${X(2)} ${Y(0)}V${Y(4)}`);
  return s + NET.map(q => at(X(q.c) + e / 2, Y(q.r) + e / 2, cubeFace(o.face, q.k, e, false))).join('') + legend(48, 240, ['cut', 'fold', 'glue']);
}
function cube3d(o: Opts, E = 44) {
  const u = E / 100, sq = (c: string) => shape(boxPath(-50, -50, 100, 100), c, 1.6);
  const F = (m: string, k: number, c: string) => g(m, sq(c) + cubeFace(o.face, k, 100, true));
  const a = 0.866 * u, b = 0.5 * u;
  return F(`matrix(${a} ${b} ${-a} ${b} 0 ${-50 * u})`, 1, '#FFFFFF') + F(`matrix(${a} ${b} 0 ${u} ${-50 * a} ${50 * b})`, 2, '#F4F6F9') + F(`matrix(${a} ${-b} 0 ${u} ${50 * a} ${50 * b})`, 4, '#E9EDF2');
}

/* ───────── 가면 ───────── */
const MS = 1.9;
function mask(a: string, color: boolean, s = MS) {
  const holeFill = color ? '#4B5563' : '#C9CED6';
  return at(0, 0, animal(a, {color, sw: 1.6 / s}), s) + [-1, 1].map(k => shape(ellPath(k * eyeX(a) * s, eyeY(a) * s, 6 * s, 5 * s), holeFill, 0.9 * (s / MS)) + shape(ellPath(k * 32 * s, 5 * s, 1.4 * s), holeFill, 0.6 * (s / MS))).join('');
}

/* ───────── 손가락 인형 ───────── */
const FS = 0.37;
function puppet(a: string, color: boolean, band = true) {
  const o = animalOutline(a, true), strip = boxPath(-33, 32, 66, 14);
  const ring = (w: number, c: string) => g(`scale(${FS})`, stroke(o, w / FS, c)) + (band ? shape(strip, c, w - 5, c) : '');
  return ring(6.8, INK) + ring(5, '#fff') + (band ? glue(boxPath(23, 32, 10, 14)) + stroke('M23 32V46', 0.5) + label(28, 40.5, '풀', 3.6, {fill: GUIDE, weight: 500}) : '') + g(`scale(${FS})`, animal(a, {color, body: true, sw: 1.5}));
}
const SETS: Record<string, string[]> = {forest: ['rabbit', 'bear', 'fox', 'tiger', 'frog', 'cat'], farm: ['pig', 'cat', 'rabbit', 'frog', 'panda', 'bear']};
const crew = (o: Opts) => SETS[o.set] ?? Array(6).fill(o.set);

/* ───────── 팝업 카드 ───────── */
const balloon = (x: number, y: number, c: string) => stroke(`M${x} ${y}Q${x + 3} ${y + 12} ${x} ${y + 24}`, 0.6) + shape(ellPath(x, y - 10, 8.5, 10.5), c) + shape(`M${x - 2} ${y + 2}L${x} ${y}L${x + 2} ${y + 2}Z`, c);
const THEMES: Record<string, {name: string; msg: string; pics: ((c: boolean) => string)[]}> = {
  birthday: {name: '생일', msg: '생일 축하해요!', pics: [
    c => { const k = (v: string) => (c ? v : '#fff'); return shape('M-20 0V-16H20V0Z', k(C.pink)) + shape('M-20 -16Q-20 -22 -14 -22H14Q20 -22 20 -16V-13Q16 -8 13 -13T7 -13T0 -13T-7 -13T-13 -13T-20 -13Z', k('#fff')) + shape(boxPath(-13, -34, 26, 12), k(C.yellow)) + [-7, 0, 7].map((x, i) => shape(boxPath(x - 1.3, -44, 2.6, 10), k(BR[i])) + shape(`M${x} -52Q${x + 4} -46 ${x} -44.5Q${x - 4} -46 ${x} -52Z`, k(C.orange))).join(''); },
    c => shape(boxPath(-15, -24, 30, 24), c ? C.teal : '#fff') + shape(boxPath(-17, -31, 34, 8), c ? C.teal : '#fff') + shape('M-3.5 0V-31H3.5V0Z', c ? C.yellow : '#fff') + shape('M0 -31C-14 -46 -18 -32 0 -31C18 -32 14 -46 0 -31Z', c ? C.yellow : '#fff'),
    c => at(0, -24, balloon(-8, 0, c ? C.red : '#fff') + balloon(9, 0, c ? C.blue : '#fff') + balloon(0, -9, c ? C.yellow : '#fff'))]},
  thanks: {name: '고마워요', msg: '고마워요!', pics: [
    c => stroke('M0 0V-26', 2.4, c ? C.green : INK) + shape('M0 -10Q12 -22 15 -12Q10 -5 0 -6Z', c ? C.green : '#fff') + shape('M-9 -28H9L5 -20H-5Z', c ? C.green : '#fff') + shape('M-18 -42L-13 -44L-14 -49L-8 -48L-6 -53L0 -50L6 -53L8 -48L14 -49L13 -44L18 -42L9 -28H-9Z', c ? C.red : '#fff') + stroke('M-6 -30Q-9 -38 -6 -44M6 -30Q9 -38 6 -44M0 -30V-45', 0.7),
    c => shape('M0 0C-34 -20 -20 -44 0 -30C20 -44 34 -20 0 0Z', c ? C.pink : '#fff') + shape('M0 -9C-15 -18 -9 -30 0 -23C9 -30 15 -18 0 -9Z', c ? C.red : '#fff'),
    c => shape(boxPath(-19, -27, 38, 27), c ? C.cream : '#fff') + stroke('M-19 0L-4 -14M19 0L4 -14', 0.6) + shape('M-19 -27L0 -9L19 -27Z', c ? '#FFE2B3' : '#fff') + shape(ellPath(0, -12, 4), c ? C.red : '#fff')]},
  newyear: {name: '새해', msg: '새해 복 많이 받으세요!', pics: [
    c => Array.from({length: 12}, (_, i) => { const p = polar(0, -24, 25, (i * Math.PI) / 6), a = polar(0, -24, 16, (i * Math.PI) / 6 - 0.2), b = polar(0, -24, 16, (i * Math.PI) / 6 + 0.2); return shape(poly([a, p, b]), c ? C.orange : '#fff'); }).join('') + shape(ellPath(0, -24, 16), c ? C.red : '#fff') + dot(-5, -26, 1.4) + dot(5, -26, 1.4) + stroke('M-5 -20Q0 -15 5 -20', 0.8),
    c => shape('M-10 -28C-26 -18 -22 0 0 0C22 0 26 -18 10 -28Z', c ? C.red : '#fff') + shape('M-14 -36L-7 -32L0 -37L7 -32L14 -36L10 -28H-10Z', c ? C.yellow : '#fff') + shape(boxPath(-11, -29, 22, 3.4), c ? C.blue : '#fff') + label(0, -8, '복', 14, {fill: c ? '#fff' : INK}),
    c => shape('M0 -46L18 -23L0 0L-18 -23Z', c ? C.sky : '#fff') + shape(ellPath(0, -23, 6.5), c ? C.red : '#fff') + stroke('M0 -46V-29.5M0 -16.5V0M-18 -23H-6.5M6.5 -23H18', 0.6)]},
  winter: {name: '크리스마스', msg: '메리 크리스마스!', pics: [
    c => shape(boxPath(-4, -8, 8, 8), c ? C.brown : '#fff') + ['M-20 -8H20L0 -28Z', 'M-16 -20H16L0 -38Z', 'M-11 -32H11L0 -47Z'].map(d => shape(d, c ? C.green : '#fff')).join('') + [[-9, -12], [7, -13], [-4, -24], [6, -25], [0, -36]].map(([x, y], i) => shape(ellPath(x, y, 2.4), c ? BR[i % 3] : '#fff', 0.5)).join('') + shape(poly(Array.from({length: 10}, (_, i) => polar(0, -48, i % 2 ? 2.6 : 6, (Math.PI * i) / 5))), c ? C.yellow : '#fff'),
    c => shape('M-9 -38H9V-16Q20 -13 20 -5Q19 0 12 0H-4Q-10 0 -9 -8Z', c ? C.red : '#fff') + shape(boxPath(-12, -45, 24, 9), c ? '#F7F9FB' : '#fff'),
    c => shape(ellPath(0, -12, 15, 12.5), '#fff') + shape(ellPath(0, -33, 10.5), '#fff') + shape('M-9 -42H9L7 -52H-7ZM-13 -42H13V-39H-13Z', c ? '#3A3F47' : '#fff') + dot(-3.5, -35, 1.2) + dot(3.5, -35, 1.2) + shape('M0 -32L8 -30L0 -29Z', c ? C.orange : '#fff') + shape('M-10 -25Q0 -20 10 -25V-21Q0 -16 -10 -21Z', c ? C.red : '#fff')]},
};
const BR = [C.red, C.blue, C.purple];
const BOX: Record<string, {x: number; w: number; d: number; p: number}[]> = {three: [{x: 14, w: 34, d: 20, p: 1}, {x: 54, w: 42, d: 36, p: 0}, {x: 102, w: 34, d: 20, p: 2}], one: [{x: 50, w: 50, d: 34, p: 0}]};
const cardFlat = (o: Opts) => {
  const m = 105; let s = cut(boxPath(0, 0, 150, 210)), x = 0, folds = '';
  for (const b of BOX[o.box]) { folds += `M${x} ${m}H${b.x}M${b.x} ${m}h${b.w}M${b.x} ${m - b.d}h${b.w}M${b.x} ${m + b.d}h${b.w}`; x = b.x + b.w; s += cut(`M${b.x} ${m - b.d}v${2 * b.d}M${b.x + b.w} ${m - b.d}v${2 * b.d}`); }
  return s + fold(folds + `M${x} ${m}H150`);
};
/** 반쯤 편 카드를 비스듬히 본 모습 */
function cardOpen(o: Opts, pics: boolean, color = true) {
  const P = (x: number, y: number, z: number): Pt => [x - z * 0.32, -y + z * 0.42], q = (p: Pt[], c: string) => shape(poly(p), c, 0.9);
  let s = q([P(0, 0, 0), P(150, 0, 0), P(150, 105, 0), P(0, 105, 0)], color ? '#BFE3F7' : '#fff') + q([P(0, 0, 0), P(150, 0, 0), P(150, 0, 105), P(0, 0, 105)], color ? '#FFE9A8' : '#fff');
  for (const b of [...BOX[o.box]].sort((a, c) => a.d - c.d)) {
    const [x, X, d] = [b.x, b.x + b.w, b.d];
    s += q([P(x, d, 0), P(X, d, 0), P(X, d, d), P(x, d, d)], '#fff') + q([P(x, 0, d), P(X, 0, d), P(X, d, d), P(x, d, d)], '#F1F3F6');
    s += q([P(X, 0, 0), P(X, d, 0), P(X, d, d), P(X, 0, d)], '#D9DEE6');
    if (pics) { const p = P(x + b.w / 2, 0, d); s += at(p[0], p[1], THEMES[o.theme].pics[b.p](color), b.w > 40 ? 1.05 : 0.8); }
  }
  return s;
}

/* ───────── 바람개비 ───────── */
function motif(kind: string, S: number, color: boolean) {
  const c = (i: number) => (color ? [C.red, C.yellow, C.blue][i % 3] : '#fff'), h = S / 2;
  if (kind === 'lines') return [0.08, 0.16, 0.24, 0.32].map((t, i) => { const a = t * S, b = (t + 0.05) * S; return shape(poly([[a, a], [S - a, a], [S - b, b], [b, b]]), c(i), 0.6); }).join('');
  if (kind === 'dots') return [[0.24, 0.1], [0.42, 0.1], [0.6, 0.1], [0.34, 0.2], [0.52, 0.2], [0.44, 0.31]].map(([x, y], i) => shape(ellPath(x * S + S * 0.05, y * S, S * 0.036), c(i), 0.6)).join('');
  if (kind === 'flower') return at(h, S * 0.2, Array.from({length: 6}, (_, i) => shape(ellPath(0, -S * 0.065, S * 0.036, S * 0.052), c(0), 0.6, INK, `transform="rotate(${i * 60})"`)).join('') + shape(ellPath(0, 0, S * 0.034), c(1), 0.6)) + [0.25, 0.75].map(x => shape(ellPath(x * S, S * 0.09, S * 0.028), c(2), 0.6)).join('');
  return '';
}
function pinSquare(kind: string, S: number) {
  const h = S / 2, stop = S * 0.09, k = (h - stop) / h;
  let s = cut(boxPath(0, 0, S, S));
  for (let i = 0; i < 4; i++) s += g(`rotate(${i * 90} ${h} ${h})`, motif(kind, S, false) + cut(`M0 0L${f(h * k)} ${f(h * k)}`) + shape(ellPath(S * 0.9, S * 0.04, S * 0.014), '#C9CED6', 0.6));
  return s + shape(ellPath(h, h, S * 0.014), '#C9CED6', 0.6);
}
/** 다 접은 바람개비. 한 변이 S인 종이의 한가운데가 (0,0)이에요 */
function pinFolded(S: number, blades = 4, stick = true, kind = 'lines') {
  const h = S / 2, col = [C.red, C.yellow, C.teal, C.blue]; let s = stick ? shape(boxPath(-1.2, 0, 2.4, S * 0.95), '#E9C48F', 0.6) : '';
  for (let i = 0; i < 4; i++) {
    const front = poly([[0, 0], [-h, -h], [0, -h], [h / 2, -h / 2]]), full = poly([[0, 0], [-h, -h], [h, -h]]);
    s += g(`rotate(${i * 90})`, i < blades ? shape(front, col[i], 0.7) + (kind !== 'plain' ? [0.25, 0.5].map(t => stroke(`M${f(-h * (1 - t))} ${f(-h * (1 - t))}H${f(0 + (h / 2) * t * 0)}`, 0.8, '#fff')).join('') : '') + shape(poly([[0, 0], [0, -h], [h / 2, -h / 2]]), '#fff', 0.7) : shape(full, '#fff', 0.7));
  }
  return s + shape(ellPath(0, 0, S * 0.035), C.orange, 0.6);
}

export const MAKE: Activity[] = [
  {
    id: 'cube', name: '주사위 상자 접기', kind: 'make', grades: [3, 5], minutes: 40,
    intro: '펼친 그림을 오리고 접어 여섯 면을 꾸민 상자를 만들어요.',
    materials: ['두꺼운 종이에 인쇄한 학습지', '가위', '풀', '색연필', '자'], standards: ['4미02-05', '6미02-05'], safety: '풀칠한 뒤에는 열을 셀 때까지 꾹 눌러요. 가위는 쓰고 나서 바로 제자리에 둬요.',
    options: [{id: 'face', label: '면에 그릴 것', choices: [['animal', '동물 얼굴'], ['dice', '주사위 눈'], ['blank', '빈 면 (직접 그리기)']]}, {id: 'size', label: '크기', choices: [['54', '크게 (5.4cm)'], ['42', '작게 (4.2cm)']]}],
    example: o => at(50, 50, cube3d(o, 48)),
    sheets: o => [{title: '주사위 상자', note: '오리기 전에 먼저 색칠해요. 접는 선은 자를 대고 볼펜으로 살짝 그어 두면 잘 접혀요.', body: net(o)}],
    steps: [
      {text: '여섯 면을 먼저 색칠해요. 상자가 된 다음에는 칠하기 어려워요.', art: () => NET.map(q => shape(boxPath(16 + q.c * 13, 2 + q.r * 13, 13, 13), [C.red, C.yellow, C.teal, C.pink, C.blue, C.orange][q.k - 1], 0.6)).join('') + crayon(58, 40, C.red, -30, 0.9)},
      {text: '풀칠하는 회색 칸까지 붙여서 굵은 선을 따라 오려요.', art: () => at(22, 1, g('scale(.215)', glue('M54 11L63 2H99L108 11ZM54 11L45 20V56L54 65ZM108 11L117 20V56L108 65ZM54 119L45 128V164L54 173ZM108 119L117 128V164L108 173ZM54 173L45 182V218L54 227ZM108 173L117 182V218L108 227Z') + NET.map(q => shape(boxPath(q.c * 54, 11 + q.r * 54, 54, 54), '#fff', 3)).join(''))) + scissors(64, 30, 200, 0.9)},
      {text: '점선을 모두 안쪽으로 한 번씩 접었다 펴요. 풀칠 칸도 접어요.', art: () => shape(poly([[8, 40], [40, 40], [40, 12], [8, 12]]), '#fff') + shape(poly([[40, 40], [40, 12], [60, 4], [60, 32]]), '#EEF1F5') + fold('M40 12V40') + arrow(72, 30, 62, 14, 0.35)},
      {text: '옆면부터 풀로 붙이고, 뚜껑이 되는 면을 마지막에 덮어요.', art: () => shape(poly([[22, 24], [40, 32], [40, 54], [22, 46]]), '#F4F6F9') + shape(poly([[40, 32], [58, 24], [58, 46], [40, 54]]), '#E9EDF2') + shape(poly([[22, 24], [40, 16], [58, 24], [40, 32]]), '#C9CED6') + shape(poly([[22, 24], [40, 16], [34, 3], [16, 11]]), '#fff') + arrow(48, 8, 48, 20, 0.3)},
    ],
    mine: '빈 면 도안에 나에 대한 것 여섯 가지(좋아하는 음식, 색, 놀이 …)를 그려 자기소개 상자를 만들어 보세요.',
    guide: {
      goal: '평평한 종이가 입체가 되는 과정을 알고, 여섯 면에 주제를 담아 꾸밀 수 있어요.',
      flow: [['5분', '과자 상자를 펼쳐 어떤 모양인지 살펴봐요.'], ['15분', '여섯 면에 담을 주제를 정해 꾸며요.'], ['15분', '오리고 접어 붙여요.'], ['5분', '상자를 굴려 나온 면으로 이야기를 나눠요.']],
      ask: ['서로 마주 보는 면은 펼친 그림에서 어디에 있나요?', '풀칠 칸이 없으면 어떻게 될까요?', '여섯 면을 하나로 묶는 주제는 무엇인가요?'],
      easier: '크게(5.4cm)를 고르고, 접는 선을 어른이 미리 그어 주세요.', harder: '수학 시간에 배운 다른 전개도를 직접 그려 만들어 보게 해 주세요.',
      look: '면의 위치를 생각하며 꾸몄는지, 선을 지켜 반듯하게 만들었는지 살펴봐요.', home: '주사위 눈으로 만들면 말판 놀이에 바로 쓸 수 있어요. 안에 휴지를 채우면 잘 찌그러지지 않아요.',
    },
  },
  {
    id: 'mask', name: '동물 가면 만들기', kind: 'make', grades: [1, 3], minutes: 40,
    intro: '동물 얼굴을 색칠하고 오려 쓰고, 그 동물이 되어 봐요.',
    materials: ['두꺼운 종이에 인쇄한 학습지', '색연필이나 크레파스', '가위', '고무줄이나 끈', '구멍 뚫는 펀치'], standards: ['4미02-01', '4미02-04'], safety: '눈구멍은 어른이 먼저 뚫어 줘요. 가면을 쓰고 뛰거나 계단을 오르내리지 않아요.',
    options: [{id: 'animal', label: '동물', choices: [ANIMALS[3], ...ANIMALS.filter((_, i) => i !== 3)]}],
    example: o => { const top = animalTop(o.animal), s = Math.min(1.25, 92 / (36 - top)); return at(50, 50 - ((36 + top) / 2) * s, mask(o.animal, true, s)); },
    sheets: o => [{title: `${ANIMALS.find(a => a[0] === o.animal)![1]} 가면`, note: '색칠한 다음 바깥 선을 따라 오리고, 눈구멍은 어른과 함께 뚫어요.', body: at(95, Math.max(100, 12 - animalTop(o.animal) * MS), mask(o.animal, false)) + legend(62, 240, ['cut', 'hole'])}],
    steps: [
      {text: '이 동물은 어떤 기분일까요? 기분에 어울리는 색으로 얼굴을 칠해요.', art: o => at(36, 34, animal(o.animal, {color: true, sw: 1.6}), 0.52) + crayon(58, 44, C.orange, -30, 0.9)},
      {text: '바깥 선을 따라 천천히 오려요.', art: o => at(34, 34, animal(o.animal, {sw: 1.6}), 0.52) + scissors(62, 34, 180, 1)},
      {text: '눈 자리의 회색 칸을 뚫고, 양옆 작은 동그라미에도 구멍을 내요.', art: o => at(40, 34, mask(o.animal, false, 0.52))},
      {text: '양쪽 구멍에 고무줄을 묶어 머리 둘레에 맞춰요.', art: o => stroke('M23 36Q40 58 57 36', 1.6, C.red) + at(40, 30, mask(o.animal, true, 0.52))},
    ],
    mine: '눈썹, 수염, 무늬, 장식을 더해 세상에 하나뿐인 동물로 바꾸고 이름을 지어 주세요.',
    guide: {
      goal: '나타내고 싶은 성격을 정해 색과 무늬로 꾸미고, 만든 가면으로 놀이할 수 있어요.',
      flow: [['5분', '동물의 표정과 움직임을 흉내 내며 어떤 성격으로 할지 정해요.'], ['25분', '색칠하고 오려서 끈을 달아요.'], ['10분', '가면을 쓰고 짧은 역할 놀이를 해요.']],
      ask: ['이 동물은 어떤 성격인가요? 어디를 보면 알 수 있나요?', '눈썹 모양을 바꾸면 표정이 어떻게 달라지나요?', '가면을 쓰니 목소리나 몸짓이 어떻게 달라졌나요?'],
      easier: '곰이나 판다처럼 둥근 얼굴을 고르면 오리기 쉬워요.', harder: '색종이나 천을 붙여 귀와 수염을 도드라지게 만들어 보게 해 주세요.',
      look: '정한 성격이 색과 무늬에 드러나는지, 자기 작품을 소중히 다루는지 살펴봐요.', home: '끈 대신 나무젓가락을 아래에 붙이면 손에 들고 쓰는 가면이 돼요.',
    },
  },
  {
    id: 'finger', name: '손가락 인형극', kind: 'make', grades: [1, 3], minutes: 40,
    intro: '작은 동물 여섯을 손가락에 끼우고 이야기를 만들어요.',
    materials: ['색연필', '가위', '풀', '학습지 1장'], standards: ['4미02-01', '4미02-05'], safety: '작은 조각을 자를 때는 종이를 돌려 가며 잘라요.',
    options: [{id: 'set', label: '친구들', choices: [['forest', '숲속 친구들'], ['farm', '마을 친구들'], ...ANIMALS.map(([k, n]) => [k, `${n} 여섯`] as [string, string])]}],
    example: o => crew(o).slice(0, 4).map((a, i) => at(26 + (i % 2) * 48, 26 + Math.floor(i / 2) * 48, puppet(a, true, false), 0.68)).join(''),
    sheets: o => [{title: '손가락 인형', note: '색칠하고 바깥 선을 따라 오린 다음, 아래 띠를 둥글게 말아 붙여요.', body: crew(o).map((a, i) => at(47.5 + (i % 2) * 95, 33 + Math.floor(i / 2) * 81, puppet(a, false))).join('')}],
    steps: [
      {text: '인형 여섯을 색칠해요. 저마다 다른 표정이나 옷 무늬를 더해도 좋아요.', art: o => at(24, 27, puppet(crew(o)[0], true, false), 0.75) + at(56, 27, puppet(crew(o)[1], false, false), 0.75)},
      {text: '흰 테두리를 남기고 바깥 선을 따라 오려요. 아래 띠도 함께 오려요.', art: o => at(36, 26, puppet(crew(o)[0], true), 0.66) + scissors(74, 24, 190, 0.8)},
      {text: '띠를 뒤로 둥글게 말아 손가락 굵기에 맞추고 회색 칸에 풀칠해요.', art: () => stroke('M22 28A18 9 0 1 1 58 28A18 9 0 1 1 22 28', 1) + shape('M22 28V40A18 9 0 0 0 58 40V28A18 9 0 0 1 22 28Z', '#fff', 0.9) + shape('M49 35.8V47.8A18 9 0 0 0 58 40V28A18 9 0 0 1 49 35.8Z', '#E3E6EB', 0.7)},
      {text: '손가락에 끼우고 누가, 어디서, 무엇을 하는지 정해 인형극을 해요.', art: o => [0, 1, 2].map(i => shape(`M${10 + i * 24} 60V34Q${10 + i * 24} 27 ${16 + i * 24} 27T${22 + i * 24} 34V60Z`, '#FFDDC2') + at(16 + i * 24, 24, puppet(crew(o)[i], true, false), 0.46)).join('')},
    ],
    mine: '빈 종이에 내 모습 인형도 하나 만들어 이야기에 함께 나오게 해 보세요.',
    guide: {
      goal: '떠올린 이야기에 맞게 인물을 꾸미고, 친구와 함께 인형극으로 나타낼 수 있어요.',
      flow: [['5분', '좋아하는 이야기 속 동물을 떠올려요.'], ['20분', '인형을 꾸미고 오려 붙여요.'], ['15분', '두세 명이 모여 짧은 이야기를 만들고 보여 줘요.']],
      ask: ['이 친구의 이름과 성격은 무엇인가요?', '어떤 일이 일어나면 이야기가 재미있어질까요?', '인물의 기분을 목소리로 어떻게 나타낼까요?'],
      easier: '인형 둘만 만들고, 아는 옛이야기를 그대로 해 봐도 좋아요.', harder: '상자로 작은 무대와 배경을 만들어 보게 해 주세요.',
      look: '인물의 성격이 꾸민 모습에 드러나는지, 친구와 이야기를 맞춰 가는지 살펴봐요.', home: '자기 전에 동화책을 읽고 인형으로 뒷이야기를 이어 보세요.',
    },
  },
  {
    id: 'popup', name: '튀어나오는 카드', kind: 'make', grades: [3, 5], minutes: 40,
    intro: '짧게 자르고 앞으로 밀어 내면 그림이 벌떡 일어나요.',
    materials: ['두꺼운 종이에 인쇄한 학습지 2장', '가위', '풀', '색연필', '겉장으로 쓸 색지'], standards: ['4미02-04', '6미02-04'], safety: '칼을 쓰지 않아도 돼요. 반으로 접은 채 접힌 쪽에서 가위로 잘라요.',
    options: [{id: 'theme', label: '주제', choices: Object.entries(THEMES).map(([k, t]) => [k, t.name] as [string, string])}, {id: 'box', label: '받침', choices: [['three', '3개'], ['one', '1개 (쉬움)']]}],
    example: o => at(19, 57, cardOpen(o, true), 0.5),
    sheets: o => {
      const t = THEMES[o.theme], list = o.box === 'one' ? [0] : [0, 1, 2];
      return [
        {title: '튀어나오는 카드 ① 속지', note: '테두리를 오리고 반으로 접은 다음, 접힌 쪽에서 짧은 세로선을 잘라요.', body: at(20, 6, cardFlat(o)) + legend(62, 232, ['cut', 'fold'])},
        {title: '튀어나오는 카드 ② 그림', note: '색칠하고 둘레를 조금 남겨 오린 다음, 받침 앞면에 붙여요.', body: list.map((k, i) => at(list.length === 1 ? 95 : 33 + i * 62, 74, t.pics[k](false), list.length === 1 ? 1.2 : i === 0 ? 1.2 : 1)).join('')
          + shape('M10 96H180L172 112L180 128H10L18 112Z', '#fff', 0.8) + `<text x="95" y="118" font-size="${t.msg.length > 9 ? 13 : 17}" text-anchor="middle" font-weight="900" fill="#fff" stroke="${INK}" stroke-width=".6">${t.msg}</text>`
          + shape(boxPath(10, 142, 170, 96), '#fff', 0.8) + label(18, 155, '받는 사람', 5, {anchor: 'start'}) + [172, 190, 208].map(y => stroke(`M18 ${y}H172`, 0.4, '#AEB6C2')).join('') + label(118, 229, '보내는 사람', 5, {anchor: 'start'})},
      ];
    },
    steps: [
      {text: '속지 테두리를 오리고 가운데 점선에서 반으로 접어요.', art: () => shape(boxPath(22, 6, 36, 22), '#fff') + shape(poly([[22, 28], [58, 28], [66, 48], [14, 48]]), '#EEF1F5') + fold('M22 28H58') + arrow(72, 44, 66, 18, 0.3)},
      {text: '접힌 쪽에서 시작해 짧은 세로선을 자르고, 선이 끝나는 곳을 앞뒤로 접었다 펴요.', art: o => { const b = BOX[o.box]; return at(10, 2, shape(boxPath(0, 0, 150, 90), '#fff', 2) + b.map(q => cut(`M${q.x} 90v${-q.d}M${q.x + q.w} 90v${-q.d}`, 2) + fold(`M${q.x} ${90 - q.d}h${q.w}`, 1.6)).join(''), 0.38) + scissors(35, 44, -90, 0.8); }},
      {text: '카드를 반쯤 펴고 자른 부분을 앞으로 밀어 내어 받침을 세워요.', art: o => at(20, 32, cardOpen(o, false), 0.29)},
      {text: '색칠한 그림을 받침 앞면에 붙여요. 그림이 받침 아래로 내려오지 않게 해요.', art: o => at(20, 32, cardOpen(o, true), 0.29)},
      {text: '글자 띠를 붙이고, 받침 뒤는 비우고 풀칠해 겉장에 붙여요.', art: () => shape(boxPath(18, 6, 44, 44), C.red, 0.8) + shape(boxPath(22, 10, 36, 36), '#fff', 0.6) + shape('M40 38C28 30 32 20 40 26C48 20 52 30 40 38Z', C.pink)},
    ],
    mine: '받침에 붙일 그림을 하나는 직접 그려 보세요. 받는 사람만 아는 비밀 그림이면 더 좋아요.',
    guide: {
      goal: '접고 자르는 구조를 이해해 받는 사람에게 마음을 전하는 카드를 만들 수 있어요.',
      flow: [['5분', '누구에게 어떤 마음을 전할지 정해요.'], ['15분', '속지를 자르고 받침을 세워요.'], ['15분', '그림과 글을 꾸며 붙여요.'], ['5분', '펼쳐 보며 고칠 곳을 찾아 다듬어요.']],
      ask: ['세로선을 더 길게 자르면 받침은 어떻게 달라질까요?', '받는 사람이 카드를 펴면 무엇을 가장 먼저 볼까요?', '만들다가 바꾸고 싶었던 곳은 어디인가요?'],
      easier: '받침 1개를 고르고, 접는 선을 어른이 한 번 눌러 주세요.', harder: '받침 앞에 더 작은 받침을 붙여 두 겹으로 튀어나오게 해 보세요.',
      look: '전하려는 마음이 그림과 글에 드러나는지, 만들면서 고친 점을 말하는지 살펴봐요.', home: '속지를 두꺼운 종이에 인쇄하면 받침이 튼튼해요. 생신이나 스승의 날에 맞춰 만들어 보세요.',
    },
  },
  {
    id: 'pinwheel', name: '바람개비 만들기', kind: 'make', grades: [1, 3], minutes: 30,
    intro: '네 귀퉁이를 가운데로 모아 바람에 도는 바람개비를 만들어요.',
    materials: ['학습지 1장', '색연필', '가위', '할핀이나 압정', '수수깡이나 빨대'], standards: ['4미01-03', '4미02-02'], safety: '핀은 어른이 꽂아 줘요. 뾰족한 끝은 수수깡 조각이나 테이프로 감싸요.',
    options: [{id: 'motif', label: '무늬', choices: [['lines', '줄무늬'], ['dots', '물방울'], ['flower', '꽃'], ['plain', '빈 종이']]}, {id: 'size', label: '크기', choices: [['168', '크게 1개'], ['112', '작게 2개']]}],
    example: o => at(50, 38, pinFolded(62, 4, true, o.motif)),
    sheets: o => { const S = +o.size; return [{title: '바람개비', note: '뒷면에도 색을 칠하면 접었을 때 두 가지 색이 함께 보여요.', body: (S > 150 ? [22] : [2, 122]).map(y => at((190 - S) / 2, y, pinSquare(o.motif, S))).join('') + legend(62, 243, ['cut', 'hole'])}]; },
    steps: [
      {text: '앞면 무늬를 칠하고, 뒤집어서 뒷면에도 다른 색을 칠해요.', art: o => at(10, 12, g('scale(.19)', pinSquare(o.motif, 168).replace(/stroke-width="[\d.]+"/g, 'stroke-width="3"'))) + shape(boxPath(46, 12, 30, 30), C.yellow)},
      {text: '네모를 오리고, 귀퉁이에서 가운데 쪽으로 선이 끝나는 곳까지만 잘라요.', art: () => at(22, 11, shape(boxPath(0, 0, 42, 42), '#fff') + cut('M0 0L17 17M42 0L25 17M0 42L17 25M42 42L25 25')) + scissors(17, 6, 45, 0.6)},
      {text: '작은 동그라미가 있는 귀퉁이 넷을 차례로 가운데에 모아요. 꾹 접지 말고 둥글게 말아요.', art: () => at(40, 28, pinFolded(44, 2, false))},
      {text: '가운데를 핀으로 꿰어 수수깡에 꽂아요. 종이와 수수깡 사이를 조금 띄워야 잘 돌아요.', art: () => at(40, 20, pinFolded(34))},
    ],
    mine: '무늬를 바꾸면 돌 때 어떻게 보일까요? 빈 종이 도안에 무늬를 그려 실험해 보세요.',
    guide: {
      goal: '움직이는 작품을 만들고, 돌 때 달라 보이는 색과 무늬를 몸으로 느낄 수 있어요.',
      flow: [['5분', '바람에 움직이는 것을 찾아 흉내 내 봐요.'], ['15분', '앞뒤를 칠하고 오려 만들어요.'], ['10분', '운동장이나 복도에서 돌려 보고 느낌을 나눠요.']],
      ask: ['돌 때 무늬가 어떻게 보이나요?', '걸을 때와 뛸 때 무엇이 달랐나요?', '더 잘 돌게 하려면 무엇을 바꾸면 될까요?'],
      easier: '크게 1개를 고르고, 귀퉁이를 모을 때 어른이 가운데를 잡아 주세요.', harder: '색을 두 가지로만 칠해 돌 때 섞여 보이는 색을 찾아보게 해 주세요.',
      look: '재료를 알맞게 다루는지, 돌 때의 느낌을 자기 말로 나타내는지 살펴봐요.', home: '핀 대신 할핀과 빨대를 쓰면 더 안전해요. 넓고 차가 없는 곳에서 돌려 주세요.',
    },
  },
];
