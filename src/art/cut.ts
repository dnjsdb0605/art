import {animal} from './animals.ts';
import {BRIGHT, C, GUIDE, INK, arrow, at, boxPath, crayon, cut, dot, ellPath, f, fold, label, legend, pattern, pick, polar, poly, rng, scissors, shape, shuffle, stroke, type Activity, type Opts, type Pattern, type Pt} from './lib.ts';
import {HALVES, HALF_CHOICES, foldAxis, whole} from './shapes.ts';

/* ───────── 가위질 길 ───────── */
const FOOD: Record<string, (c: boolean) => string> = {
  rabbit: c => shape('M-3 -8Q-8 -16 -4 -17Q-1 -16 0 -9Q2 -18 6 -15Q7 -12 3 -8Z', c ? C.green : '#fff') + shape('M-6 -8Q0 -11 6 -8Q6 4 0 16Q-6 4 -6 -8Z', c ? C.orange : '#fff') + stroke('M-5 -3H0M5 2H1'),
  bear: c => shape('M-9 -7H9Q13 4 8 13H-8Q-13 4 -9 -7Z', c ? C.yellow : '#fff') + shape(boxPath(-8, -12, 16, 5), c ? C.brown : '#fff') + label(0, 6, '꿀', 7),
  cat: c => shape('M-14 0Q-4 -10 7 -1L14 -7V8L7 2Q-4 11 -14 0Z', c ? C.blue : '#fff') + dot(-8, -1, 1.1),
  panda: c => shape('M-4 16V-14H3V16Z', c ? C.green : '#fff') + stroke('M-4 -4H3M-4 6H3') + shape('M3 -6Q11 -13 14 -8Q10 -3 3 -5Z', c ? '#A9D046' : '#fff'),
  pig: c => shape('M0 -7C-14 -14 -16 12 -3 13Q0 11 3 13C16 12 14 -14 0 -7Z', c ? C.red : '#fff') + stroke('M0 -7Q0 -13 4 -14', 1),
  frog: c => shape(ellPath(-5, -4, 8, 4, -25), c ? C.sky : '#fff') + shape(ellPath(5, -4, 8, 4, 25), c ? C.sky : '#fff') + shape(ellPath(0, 3, 4.5, 8), c ? '#6B7280' : '#fff') + dot(-2, -3, 1) + dot(2, -3, 1),
};
/** 왼쪽(0)에서 오른쪽(L)으로 가는 길 */
export function road(kind: string, L: number, wave: number, amp: number) {
  const n = Math.max(2, Math.round(L / wave)), s = L / n;
  if (kind === 'straight') return `M0 0H${f(L)}`;
  if (kind === 'zig') { let d = 'M0 0'; for (let i = 0; i < n; i++) d += `L${f((i + 0.25) * s)} ${f(-amp)}L${f((i + 0.75) * s)} ${f(amp)}`; return d + `L${f(L)} 0`; }
  if (kind === 'wave') { let d = 'M0 0'; for (let i = 0; i < n; i++) d += `Q${f((i + 0.25) * s)} ${f(-amp * 2)} ${f((i + 0.5) * s)} 0Q${f((i + 0.75) * s)} ${f(amp * 2)} ${f((i + 1) * s)} 0`; return d; }
  let d = 'M0 0'; for (let i = 0; i < n; i++) d += `H${f((i + 0.25) * s)}V${f(-amp)}H${f((i + 0.75) * s)}V${f(amp * 0.6)}`; return d + `H${f(L)}`;
}
const ROADS = ['straight', 'wave', 'zig', 'castle'];
function spiral(R: number, turns: number, color: boolean, sw = 1) {
  const gap = (R - 8) / turns, N = turns * 40, P = (r: number, a: number) => polar(0, 0, r, a), at1 = (t: number) => R - gap * t;
  let d = '';
  for (let i = 0; i <= N; i++) { const t = (i / N) * turns; const p = P(at1(t), t * 2 * Math.PI); d += `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`; }
  let marks = '';
  for (let i = 3; i < N - 34; i += 3) { const t = (i / N) * turns, m = P(at1(t) - gap / 2, t * 2 * Math.PI), s = gap * 0.2; marks += shape(ellPath(m[0], m[1], s, s * 0.62, t * 360), color ? BRIGHT[(i / 3) % 3 === 0 ? 2 : (i / 3) % 3 === 1 ? 0 : 5] : '#fff', sw * 0.6); }
  const end = P(8, turns * 2 * Math.PI);
  // 바깥 원의 첫 바퀴는 종이 가장자리, 나머지는 나선이에요
  return shape(ellPath(0, 0, R), color ? '#A9D98F' : '#fff', sw) + marks + stroke(d, sw) + shape(ellPath(end[0] * 0, 0, 7.2), color ? '#A9D98F' : '#fff', sw * 0.7) + dot(-2.4, -1.5, 1) + dot(2.4, -1.5, 1) + stroke('M-3 2.5Q0 5 3 2.5', sw * 0.7);
}
function lanes(o: Opts, color: boolean) {
  const r = rng(+o.seed * 3 + 11), who = shuffle(r, Object.keys(FOOD)).slice(0, 5), size = {easy: [64, 8], mid: [42, 9], hard: [26, 9]}[o.level]!;
  return who.map((a, i) => {
    const kind = o.kind === 'mix' ? ROADS[i % 4] : o.kind, y = 25 + i * 49;
    return at(-10, y, cut(road(kind, 146, size[0], size[1]), 1.1)) + at(150, y + 5, animal(a, {color, sw: 1.6}), 0.29) + at(178, y + 2, FOOD[a](color), 0.95)
      + (i ? stroke(`M0 ${y - 24.5}H190`, 0.3, '#C3C9D2') : '');
  }).join('') + at(5, 13, scissors(0, 0, 0, 0.7));
}

/* ───────── 눈꽃 ───────── */
interface Flake { cuts: Pt[][]; outer: Pt[]; remain: Pt[]; a: number; n: number }
export function flake(o: Opts): Flake {
  const n = +o.fold, a = Math.PI / n, r = rng(+o.seed * 19 + 7), count = +o.cuts;
  // 두 옆선에 번갈아 홈을 내요. 홈은 그 자리 너비의 58%를 넘지 않아서 종이가 끊어지지 않아요
  const from = 0.2, to = 0.84, slot = (to - from) / count, cuts: Pt[][] = [], A: Pt[] = [], B: Pt[] = [];
  let side = r() < 0.5 ? 0 : 1;
  for (let i = 0; i < count; i++, side = 1 - side) {
    const r1 = from + slot * i + slot * 0.1, r2 = from + slot * (i + 1) - slot * 0.1, m = (r1 + r2) / 2, d = a * (0.4 + r() * 0.18);
    const kind = pick(r, ['tri', 'gem', 'round', 'hook']);
    let p: Pt[] = kind === 'tri' ? [[r1, 0], [m, d], [r2, 0]] : kind === 'gem' ? [[r1, 0], [r1 + (r2 - r1) * 0.3, d], [r1 + (r2 - r1) * 0.7, d], [r2, 0]]
      : kind === 'hook' ? [[r1, 0], [r2, d], [r2, 0]] : Array.from({length: 9}, (_, k) => [m - ((r2 - r1) / 2) * Math.cos((Math.PI * k) / 8), d * Math.sin((Math.PI * k) / 8)] as Pt);
    if (side) p = p.map(([q, t]) => [q, a - t] as Pt);
    cuts.push(p); (side ? B : A).push(...p);
  }
  const outer: Pt[] = pick(r, [[[1, 0], [0.86, a * 0.5], [0.93, a]], [[0.9, 0], [1, a * 0.45], [0.88, a]], [[1, 0], [0.88, a * 0.35], [0.95, a * 0.6], [0.88, a]]] as Pt[][]);
  const tip = 0.07;
  return {cuts, outer, remain: [[tip, 0], ...A, ...outer, ...B.reverse(), [tip, a]], a, n};
}
const wedgePt = (R: number, base: number, dir: 1 | -1) => ([q, t]: Pt) => polar(0, 0, q * R, base + dir * t);
function flakeOpen(o: Opts, R: number, fill: string) {
  const k = flake(o); let s = '';
  for (let i = 0; i < k.n; i++) for (const dir of [1, -1] as const) s += poly(k.remain.map(wedgePt(R, 2 * k.a * i, dir)));
  return shape(s, fill, 0.35, fill);
}
/** 접은 조각. 접히는 쪽이 앞에 오도록 위쪽 0도에서 왼쪽으로 펼쳐요 */
function flakeWedge(o: Opts, R: number, paper: string, waste: string) {
  const k = flake(o), P = wedgePt(R, 0, -1), a = polar(0, 0, R, 0), b = polar(0, 0, R, -k.a);
  const outerWaste = [...k.outer.map(P), b];
  let s = shape(`M0 0L${f(a[0])} ${f(a[1])}A${R} ${R} 0 0 0 ${f(b[0])} ${f(b[1])}Z`, paper, 0.7);
  if (waste === 'none') return s;
  const last = k.outer[k.outer.length - 1];
  s += shape(`M${f(a[0])} ${f(a[1])}A${R} ${R} 0 0 0 ${f(b[0])} ${f(b[1])}L${outerWaste.slice(0, last ? -1 : undefined).reverse().map(p => `${f(p[0])} ${f(p[1])}`).join('L')}Z`, waste, 0.7);
  s += k.cuts.map(c => shape(poly(c.map(P)), waste, 0.7)).join('');
  s += shape(poly([[0, 0], P([0.07, 0]), P([0.07, k.a])]), waste, 0.6);
  return s;
}
const sector = (R: number, a0: number, a1: number, fill: string) => { const p = polar(0, 0, R, a0), q = polar(0, 0, R, a1); return shape(`M0 0L${f(p[0])} ${f(p[1])}A${R} ${R} 0 0 1 ${f(q[0])} ${f(q[1])}Z`, fill); };

/* ───────── 종이 짜기 ───────── */
const over = (style: string, i: number, j: number) => (style === 'plain' ? (i + j) % 2 === 0 : (i + j) % 4 < 2);
const STRIP: Pattern[] = ['dots', 'lines', 'waves', 'zig', 'rings', 'cross'];
function woven(o: Opts, W: number, rows = 99, base = C.navy) {
  const n = +o.n, m = W * 0.0625, s = (W - 2 * m) / n;
  let x = shape(boxPath(0, 0, W, W), base, W / 200);
  for (let j = 0; j < Math.min(rows, n); j++) for (let i = 0; i < n; i++) if (over(o.style, i, j)) x += shape(boxPath(m + i * s, m + j * s, s, s), [C.yellow, C.pink, C.teal][j % 3], W / 260);
  for (let i = 0; i <= n; i++) x += stroke(`M${f(m + i * s)} ${f(m)}V${f(W - m)}`, W / 260);
  return x;
}
const weaveBase = (o: Opts) => {
  const n = +o.n, s = 140 / n, x0 = 25;
  let b = cut(boxPath(15, 8, 160, 164)) + fold('M15 90H175');
  for (let i = 0; i <= n; i++) b += cut(`M${f(x0 + i * s)} 18V162`);
  return b;
};

const hole = '#CFE3F2';
export const CUT: Activity[] = [
  {
    id: 'scissors', name: '가위질 길 따라가기', kind: 'cut', grades: [1], minutes: 20, seeded: true,
    intro: '가위로 길을 따라 잘라 배고픈 동물 친구를 만나러 가요.',
    materials: ['안전 가위', '색연필', '학습지 1장'], standards: ['4미02-02'], safety: '가위는 앉아서 쓰고, 건넬 때는 날을 감싸 쥐고 손잡이 쪽을 내밀어요.',
    options: [{id: 'kind', label: '길 모양', choices: [['mix', '섞어서'], ['straight', '곧은 길'], ['wave', '물결 길'], ['zig', '뾰족 길'], ['castle', '성벽 길'], ['snake', '뱅글뱅글 뱀']]}, {id: 'level', label: '굽이', choices: [['mid', '보통'], ['easy', '크게 (쉬움)'], ['hard', '촘촘히']]}],
    example: o => (o.kind === 'snake' ? at(50, 50, spiral(46, 4, true, 0.8)) : at(6, 7, lanes({...o, level: 'mid'}, true).replace(/<path d="M0 [\d.]+H190"[^>]*>/g, ''), 0.45) + ''),
    sheets: o => (o.kind === 'snake'
      ? [{title: '뱅글뱅글 뱀', note: '비늘을 색칠한 다음, 바깥쪽 끝에서 시작해 굵은 선을 따라 잘라요.', body: at(95, 118, spiral(92, {easy: 3, mid: 4, hard: 5}[o.level]!, false)) + at(103, 20, scissors(0, 0, 180, 0.8)) + legend(45, 232, ['cut'])}]
      : [{title: '가위질 길', note: '종이를 돌려 왼쪽이 내 앞에 오게 놓고, 길을 따라 잘라요.', body: lanes(o, false)}]),
    steps: [
      {text: '엄지는 작은 구멍, 나머지 손가락은 큰 구멍에 넣고 가위를 쥐어요.', art: () => scissors(32, 28, 0, 2.2)},
      {text: '길이 시작되는 쪽이 내 배 앞에 오게 종이를 돌려 놓아요.', art: () => at(40, 28, shape(boxPath(-15, -21, 30, 42), '#fff') + stroke('M0 21V8Q-8 4 0 0T0 -10', 1.1), 1, 0) + arrow(64, 40, 64, 14, 0.3)},
      {text: '가위 날을 끝까지 다물지 말고 조금씩 열고 닫으며 나아가요.', art: () => stroke('M4 28H76', 1, GUIDE, 'stroke-dasharray="2 2"') + stroke('M4 28H36', 1.4) + scissors(33, 28, 0, 1.5)},
      {text: '모퉁이에서는 가위를 멈추고 가위 대신 종이를 돌려요.', art: () => stroke('M6 44L30 16L54 44', 1.3) + scissors(22, 25, -49, 1) + arrow(50, 12, 66, 28, -0.35)},
    ],
    mine: '빈 종이에 나만의 길을 그리고, 길 끝에 무엇이 있을지 그림으로 나타내 보세요.',
    guide: {
      goal: '가위를 안전하게 쥐고, 여러 가지 선을 따라 자를 수 있어요.',
      flow: [['3분', '가위 쥐는 법과 약속을 함께 확인해요.'], ['12분', '쉬운 길부터 차례로 잘라요.'], ['5분', '자른 조각을 다시 맞춰 보거나 이어 붙여요.']],
      ask: ['어떤 길이 가장 자르기 어려웠나요?', '모퉁이에서는 어떻게 했나요?', '자른 조각은 무엇처럼 보이나요?'],
      easier: '곧은 길과 “크게”를 고르고, 종이를 어른이 살짝 잡아 주세요. 두꺼운 종이가 자르기 더 쉬워요.', harder: '뱅글뱅글 뱀을 골라 한 번도 끊지 않고 자르게 해 주세요. 실에 매달면 빙글빙글 돌아요.',
      look: '날이 아니라 종이를 돌려 가며 자르는지, 약속을 지키는지 살펴봐요.', home: '왼손잡이 어린이에게는 왼손용 가위를 준비해 주세요. 광고지로 먼저 연습해도 좋아요.',
    },
  },
  {
    id: 'symmetry', name: '반으로 접어 오리기', kind: 'cut', grades: [1, 3], minutes: 20,
    intro: '절반만 오렸는데 펼치면 온전한 모양이 나와요.',
    materials: ['가위', '색연필', '학습지 1장'], standards: ['4미02-02', '4미02-03'], safety: '두 겹을 한꺼번에 자르니 천천히 잘라요. 가위를 들고 돌아다니지 않아요.',
    options: [{id: 'shape', label: '모양', choices: HALF_CHOICES}, {id: 'hole', label: '안쪽 구멍', choices: [['on', '있어요'], ['off', '없어요 (쉬움)']]}],
    example: o => shape(boxPath(0, 0, 100, 100), hole, 0, 'none') + at(50, 5, whole(o.shape, {color: true, holes: o.hole === 'on' ? hole : undefined, sw: 1.4}), 0.47),
    sheets: o => { const h = HALVES[o.shape]; return [{title: `접어 오리기 · ${h.name}`, note: '그림이 바깥에 보이게 반으로 접고, 굵은 선만 따라 오려요.', body: at(95, 14, foldAxis(-12, 206) + at(0, 0, cut(h.d) + (o.hole === 'on' ? h.hole.map(d => shape(d, '#C9CED6', 0.9)).join('') : ''), 1.02)) + label(48, 112, '이쪽은 뒤로 접어요', 5, {fill: GUIDE, weight: 500}) + arrow(62, 124, 34, 124, -0.35, GUIDE) + legend(o.hole === 'on' ? 42 : 60, 232, o.hole === 'on' ? ['cut', 'fold', 'waste'] : ['cut', 'fold'])}]; },
    steps: [
      {text: '점선을 따라 그림이 바깥에 보이게 반으로 접고 손톱으로 꾹 눌러요.', art: o => shape(boxPath(12, 4, 28, 48), '#EEF1F5', 0.6, INK, 'stroke-dasharray="2 1.5"') + shape(boxPath(40, 4, 28, 48), '#fff') + at(40, 7, cut(HALVES[o.shape].d, 3), 0.23) + arrow(20, 14, 34, 14, -0.5)},
      {text: '접힌 쪽을 잡고 굵은 선을 따라 두 겹을 한꺼번에 오려요.', art: o => shape(boxPath(26, 4, 28, 48), '#fff') + at(26, 7, cut(HALVES[o.shape].d, 3), 0.23) + scissors(58, 34, 200, 1)},
      {text: '안쪽 회색 칸은 접힌 선에서 시작해 잘라 내요.', art: o => at(28, 4, shape(HALVES[o.shape].d + 'Z', '#fff', 3) + HALVES[o.shape].hole.map(d => shape(d + 'Z', '#C9CED6', 3)).join(''), 0.25)},
      {text: '살살 펼쳐요. 접힌 선을 가운데 두고 양쪽이 똑같아요.', art: o => shape(boxPath(0, 0, 80, 56), hole, 0, 'none') + at(40, 4, whole(o.shape, {color: true, holes: hole, sw: 3}), 0.25)},
    ],
    mine: '남은 종이를 반으로 접고 절반 모양을 직접 그려 오려 보세요. 펼치기 전에 무엇이 될지 먼저 맞혀 봐요.',
    guide: {
      goal: '접어서 오리면 양쪽이 똑같은 모양이 되는 것을 알고, 원하는 모양을 만들 수 있어요.',
      flow: [['3분', '나비, 나뭇잎처럼 양쪽이 똑같은 것을 찾아봐요.'], ['10분', '접고 오려서 펼쳐요.'], ['7분', '색칠해 꾸미고, 내 모양도 하나 만들어요.']],
      ask: ['펼치기 전에 어떤 모양일 거라고 생각했나요?', '접힌 쪽을 잘라 버리면 어떻게 될까요?', '우리 둘레에 양쪽이 똑같은 것은 무엇이 있나요?'],
      easier: '안쪽 구멍을 “없어요”로 바꾸고 하트부터 시작해 주세요.', harder: '두 번 접어 오리면 어떤 모양이 될지 먼저 그려 보고 확인하게 해 주세요.',
      look: '접힌 쪽을 알맞게 잡는지, 펼친 모양을 짐작해 보는지 살펴봐요.', home: '색종이나 잡지에 이 학습지를 겹쳐 오리면 알록달록한 모양이 여러 개 나와요.',
    },
  },
  {
    id: 'snowflake', name: '눈꽃 오리기', kind: 'cut', grades: [3, 5], minutes: 30, seeded: true,
    intro: '동그라미를 접어 몇 군데만 오리면 눈꽃이 피어나요.',
    materials: ['끝이 잘 드는 가위', '얇은 종이에 인쇄한 학습지'], standards: ['4미02-03', '6미02-03'], safety: '여러 겹이라 힘이 들어가요. 손가락이 날 앞에 있지 않은지 늘 확인해요.',
    options: [{id: 'fold', label: '접는 방법', choices: [['6', '12겹 (여섯 갈래)'], ['4', '8겹 (네 갈래, 쉬움)']]}, {id: 'cuts', label: '잘라 낼 홈', choices: [['5', '5곳'], ['3', '3곳 (쉬움)'], ['7', '7곳']]}],
    example: o => shape(boxPath(0, 0, 100, 100), '#3E6FB8', 0, 'none') + at(50, 50, flakeOpen(o, 45, '#fff')),
    sheets: o => {
      const R = 93, n = +o.fold; let lines = '';
      for (let i = 0; i < n; i++) { const p = polar(0, 0, R, (Math.PI * i) / n), q = polar(0, 0, R, (Math.PI * i) / n + Math.PI); lines += fold(`M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`); }
      const nums: [number, string][] = n === 6 ? [[Math.PI / 2, '①'], [Math.PI / 6, '②'], [-Math.PI / 6, '②'], [0, '③']] : [[Math.PI / 2, '①'], [0, '②'], [-Math.PI / 4, '③']];
      return [{title: '눈꽃 오리기', note: '늘 뒤로 접어서, 회색이 그려진 조각이 끝까지 앞에 남게 해요.', body:
        at(95, 96, cut(ellPath(0, 0, R)) + lines + flakeWedge(o, R, 'none', '#C9CED6') + nums.map(([a, t]) => { const p = polar(0, 0, R * 0.965, a); return dot(p[0], p[1], 4, '#fff') + label(p[0], p[1] + 2, t, 6); }).join(''))
        + legend(4, 206, ['cut', 'fold', 'waste']) + label(4, 220, '①부터 순서대로 뒤로 접고, 회색 칸을 모두 잘라 내요.', 4.4, {anchor: 'start', weight: 500}) + label(4, 229, '펼치면 오른쪽 모양이 돼요.', 4.4, {anchor: 'start', weight: 500})
        + shape(boxPath(146, 196, 44, 44), '#5B6472', 0, 'none') + at(168, 218, flakeOpen(o, 20, '#fff'))}];
    },
    steps: [
      {text: '동그라미를 오린 다음, ① 선에서 아래쪽 절반을 뒤로 접어요.', art: () => at(40, 40, stroke(ellPath(0, 0, 26), 0.5, GUIDE, 'stroke-dasharray="2 2"') + sector(26, -Math.PI / 2, Math.PI / 2, '#fff')) .replace('translate(40 40)', 'translate(40 30)') + arrow(70, 40, 62, 24, -0.4)},
      {text: '② 선에서 뒤로 접어 부채꼴로 만들어요. (12겹은 양쪽을, 8겹은 오른쪽을 접어요)', art: o => at(40, 46, sector(37, -Math.PI / 2, Math.PI / 2, '#EEF1F5').replace('/>', 'stroke-dasharray="2 2"/>') + (o.fold === '6' ? sector(37, -Math.PI / 6, Math.PI / 6, '#fff') : sector(37, -Math.PI / 2, 0, '#fff')))},
      {text: '③ 선에서 한 번 더 뒤로 접어요. 회색이 그려진 조각이 앞에 보이면 잘 접은 거예요.', art: o => at(50, 54, flakeWedge(o, 50, '#fff', '#C9CED6'))},
      {text: '회색 칸을 잘라 내요. 옆선의 홈은 양쪽에서 가위를 넣어 잘라요.', art: o => at(46, 54, flakeWedge(o, 50, '#fff', '#fff').replace(/stroke-width="0.7"/g, 'stroke-width="0.7" stroke-dasharray="2 1.4"')) + scissors(62, 28, 180, 1)},
      {text: '찢어지지 않게 한 겹씩 살살 펼치고, 책 사이에 끼워 납작하게 눌러요.', art: o => shape(boxPath(0, 0, 80, 56), '#3E6FB8', 0, 'none') + at(40, 28, flakeOpen(o, 25, '#fff'))},
    ],
    mine: '학습지 없이 종이만 접어서 홈의 자리와 모양을 스스로 정해 오려 보세요. 똑같은 눈꽃은 하나도 없어요.',
    guide: {
      goal: '한 조각의 모양이 되풀이되어 전체 무늬가 되는 것을 알고, 바라는 무늬를 계획해 오릴 수 있어요.',
      flow: [['5분', '눈 결정 사진을 보고 갈래가 몇 개인지 세어 봐요.'], ['10분', '순서대로 접고, 회색 조각이 앞에 있는지 짝과 확인해요.'], ['10분', '홈을 오려 내고 펼쳐요.'], ['5분', '창문에 붙이고 서로 다른 점을 찾아요.']],
      ask: ['홈 하나가 펼친 뒤에는 몇 개로 늘어났나요?', '가운데 가까이 자른 곳은 펼치면 어디에 있나요?', '더 큰 구멍을 내려면 어떻게 해야 할까요?'],
      easier: '8겹에 홈 3곳을 골라 주세요. 접는 것까지만 어른이 도와줘도 돼요.', harder: '“다른 무늬”를 눌러 나온 도안을 보고, 펼친 모양을 먼저 그려 보게 해 주세요.',
      look: '접는 순서를 지켰는지, 자른 자리와 펼친 무늬를 이어 설명하는지 살펴봐요.', home: '보통 복사 용지로도 되지만 얇을수록 잘 잘려요. 손힘이 약하면 접은 뒤 어른이 한 번 더 눌러 주세요.',
    },
  },
  {
    id: 'weave', name: '종이 짜기', kind: 'cut', grades: [3, 5], minutes: 40,
    intro: '종이 띠를 위아래로 번갈아 끼워 천처럼 짜요.',
    materials: ['가위', '풀', '색연필', '학습지 2장'], standards: ['4미02-02', '6미02-03'], safety: '접힌 쪽에서 자르기 시작하고, 바깥 테두리까지 자르지 않아요.',
    options: [{id: 'n', label: '띠', choices: [['7', '7줄'], ['5', '5줄 (쉬움)'], ['10', '10줄']]}, {id: 'style', label: '짜는 법', choices: [['plain', '한 칸씩 번갈아'], ['twill', '두 칸씩 계단처럼']]}],
    example: o => at(3, 3, woven(o, 94)),
    sheets: o => {
      const n = +o.n, s = 140 / n - 0.6; let b = '';
      for (let j = 0; j < n; j++) { const p = pattern(STRIP[j % STRIP.length], 8, '#fff', '#8B93A0', 0.4), y = 8 + j * (s + (n > 7 ? 5 : 8)); b += p.def + shape(boxPath(10, y, 170, s), p.url, 0.9) + label(5, y + s / 2 + 1.5, String(j + 1), 4.5, {weight: 500}); }
      return [
        {title: '종이 짜기 ① 바탕', note: '바탕을 색칠하고 테두리를 오린 다음, 점선을 접어 세로선을 잘라요.', body: weaveBase(o) + legend(62, 184, ['cut', 'fold']) + at(15, 198, woven(o, 42, 99, '#6B7480')) + label(66, 212, o.style === 'plain' ? '첫 줄은 위, 아래, 위, 아래 …' : '첫 줄은 위, 위, 아래, 아래 …', 5, {anchor: 'start'}) + label(66, 222, o.style === 'plain' ? '다음 줄은 반대로 아래부터 끼워요.' : '다음 줄은 한 칸씩 옆으로 옮겨요.', 5, {anchor: 'start', weight: 500})},
        {title: '종이 짜기 ② 띠', note: '바탕과 다른 색으로 띠를 칠하고 하나씩 오려요.', body: b},
      ];
    },
    steps: [
      {text: '바탕과 띠를 서로 다른 색으로 칠해요. 색이 다를수록 무늬가 잘 보여요.', art: () => shape(boxPath(8, 8, 28, 28), C.navy) + [C.yellow, C.pink, C.teal].map((c, i) => shape(boxPath(44, 10 + i * 10, 30, 6), c)).join('') + crayon(30, 46, C.red, 0, 1)},
      {text: '바탕을 점선에서 접고, 접힌 쪽부터 세로선을 잘라요. 테두리에서 멈춰요.', art: () => shape(boxPath(14, 4, 52, 28), C.navy) + [0, 1, 2, 3, 4, 5].map(i => stroke(`M${20 + i * 8} 32V8`, 0.9, '#fff')).join('') + scissors(44, 42, -90, 0.9)},
      {text: '띠 하나를 위, 아래로 번갈아 끼우고 위쪽으로 바짝 밀어요.', art: o => at(16, 4, woven(o, 48, 1))},
      {text: '다음 띠는 앞 줄과 엇갈리게 끼워요. 끝까지 되풀이해요.', art: o => at(16, 4, woven(o, 48, 3))},
      {text: '띠 양 끝을 뒤에서 풀로 붙이고 남은 부분은 잘라요.', art: o => at(16, 4, woven(o, 48))},
    ],
    mine: '띠의 폭을 넓게, 좁게 바꾸거나 구불구불하게 오려 끼우면 어떤 무늬가 될까요? 띠 하나를 골라 바꿔 보세요.',
    guide: {
      goal: '위아래로 엮는 규칙을 알고, 규칙에 따라 달라지는 무늬를 만들 수 있어요.',
      flow: [['5분', '옷감이나 돗자리를 가까이 보며 실이 어떻게 엮였는지 살펴봐요.'], ['10분', '바탕과 띠를 색칠하고 오려요.'], ['20분', '규칙에 맞게 띠를 끼워요.'], ['5분', '무늬를 견주고 어디에 쓸지 이야기해요.']],
      ask: ['둘째 줄을 첫째 줄과 똑같이 끼우면 어떻게 될까요?', '멀리서 보면 어떤 무늬가 보이나요?', '우리 생활에서 이렇게 엮어 만든 물건은 무엇이 있나요?'],
      easier: '5줄을 고르고 두꺼운 종이에 인쇄해 주세요. 첫 줄은 함께 끼워요.', harder: '“두 칸씩 계단처럼”을 골라 빗금 무늬를 만들게 해 주세요.',
      look: '위아래 규칙을 끝까지 지키는지, 틀린 곳을 스스로 찾아 고치는지 살펴봐요.', home: '헌 잡지나 포장지를 띠로 쓰면 더 멋진 무늬가 나와요. 컵 받침으로 써 보세요.',
    },
  },
];
