import {BRIGHT, C, GUIDE, INK, PATTERNS, at, boxPath, colorize, crayon, dot, ellPath, esc, f, g, label, newId, pattern, pick, polar, poly, rng, shape, shuffle, stroke, type Activity, type Opts, type Pattern, type Pt} from './lib.ts';
import {HALVES, HALF_CHOICES} from './shapes.ts';

const PAL = [[C.red, C.yellow, C.orange, C.pink, C.cream], [C.blue, C.teal, C.yellow, C.sky, C.purple], [C.green, C.yellow, C.orange, C.sky, C.pink], [C.purple, C.pink, C.yellow, C.blue, C.sky]];

/* ───────── 만다라 ───────── */
/** 안쪽에서 바깥쪽으로 k번째 띠까지만 색칠해요 */
function mandala(o: Opts, k = 0, R = 92) {
  const r = rng(+o.seed * 7 + 3), n = +o.n, rings = +o.detail, sw = R / 150;
  const pal = shuffle(r, PAL[(+o.seed - 1) % PAL.length]);
  const w = Math.PI / n, r0 = R * 0.13, step = (R - r0) / rings;
  const out: string[] = [];
  let last = '';
  for (let i = 0; i < rings; i++) {
    const a = r0 + i * step, b = a + step, m = (a + b) / 2, on = i < k;
    const c = (j: number) => (on ? pal[(i + j) % pal.length] : '#fff');
    const kinds = ['petal', 'scallop', 'dots', 'tri', 'gem', 'brick', 'drop'].filter(x => x !== last);
    const kind = (last = pick(r, i === rings - 1 ? kinds.filter(x => x === 'petal' || x === 'scallop' || x === 'tri') : kinds));
    const outer = i === rings - 1;
    let s = outer ? '' : shape(ellPath(0, 0, b), c(0), sw);
    for (let q = 0; q < n; q++) {
      const t = 2 * w * q + (i % 2 ? w : 0), P = (rad: number, da: number) => polar(0, 0, rad, t + da), S = (p: Pt) => `${f(p[0])} ${f(p[1])}`;
      const petal = (r1: number, r2: number, ww: number, fill: string) => shape(`M${S(P(r1, 0))}Q${S(P((r1 + r2) / 2, -ww * 1.5))} ${S(P(r2, 0))}Q${S(P((r1 + r2) / 2, ww * 1.5))} ${S(P(r1, 0))}Z`, fill, sw);
      if (kind === 'petal') s += petal(a, b, w, c(1)) + petal(a + step * 0.2, b - step * 0.25, w * 0.45, c(2));
      if (kind === 'scallop') s += shape(`M${S(P(a, -w))}C${S(P(b * 1.02, -w))} ${S(P(b * 1.02, w))} ${S(P(a, w))}Z`, c(1), sw) + dot(...P(a + step * 0.42, 0), 0) + shape(ellPath(...P(a + step * 0.4, 0), Math.min(step * 0.2, a * w * 0.45)), c(2), sw);
      if (kind === 'dots') { const rr = Math.min(step * 0.38, m * Math.sin(w) * 0.86); s += shape(ellPath(...P(m, 0), rr), c(1), sw) + shape(ellPath(...P(m, 0), rr * 0.5), c(2), sw); }
      if (kind === 'tri') s += shape(poly([P(a, -w), P(b, 0), P(a, w)]), c(1), sw) + shape(poly([P(a, -w * 0.4), P(a + step * 0.5, 0), P(a, w * 0.4)]), c(3), sw);
      if (kind === 'gem') s += shape(poly([P(a, 0), P(m, w * 0.92), P(b, 0), P(m, -w * 0.92)]), c(1), sw) + shape(poly([P(a + step * 0.27, 0), P(m, w * 0.42), P(b - step * 0.27, 0), P(m, -w * 0.42)]), c(2), sw);
      if (kind === 'brick') s += shape(`M${S(P(a, 0))}L${S(P(b, 0))}A${f(b)} ${f(b)} 0 0 1 ${S(P(b, w))}L${S(P(a, w))}`, c(1), sw);
      if (kind === 'drop') { const rr = Math.min(step * 0.3, m * w * 0.6), p = P(a + step * 0.64, 0); s += shape(`M${S(P(a, 0))}Q${S(P(m, -w * 0.9))} ${S(P(b - step * 0.06, 0))}Q${S(P(m, w * 0.9))} ${S(P(a, 0))}Z`, c(1), sw) + shape(ellPath(...p, rr * 0.5), c(3), sw); }
    }
    // 안쪽 띠의 바탕 원이 이 띠를 가리지 않게 바깥쪽부터 그려요. 꽃잎이 띠 안쪽 원에 닿아요
    out.unshift(s);
  }
  return out.join('') + shape(ellPath(0, 0, r0), k > 0 ? pal[0] : '#fff', sw) + shape(ellPath(0, 0, r0 * 0.5), k > 0 ? pal[1] : '#fff', sw);
}
const mandalaMini = (o: Opts, k: number) => at(40, 28, mandala({...o, detail: '4', n: '8'}, k, 26));

/* ───────── 스테인드글라스 ───────── */
function voronoi(r: () => number, n: number, W: number, H: number): Pt[][] {
  let sites: Pt[] = Array.from({length: n}, () => [r() * W, r() * H]);
  let cells: Pt[][] = [];
  for (let round = 0; round < 3; round++) {
    cells = sites.map((s, i) => {
      let c: Pt[] = [[0, 0], [W, 0], [W, H], [0, H]];
      sites.forEach((q, j) => {
        if (i === j) return;
        const mx = (s[0] + q[0]) / 2, my = (s[1] + q[1]) / 2, dx = q[0] - s[0], dy = q[1] - s[1];
        const side = (p: Pt) => (p[0] - mx) * dx + (p[1] - my) * dy;
        const next: Pt[] = [];
        c.forEach((p, k) => {
          const e = c[(k + 1) % c.length], a = side(p), b = side(e);
          if (a <= 0) next.push(p);
          if ((a < 0 && b > 0) || (a > 0 && b < 0)) { const t = a / (a - b); next.push([p[0] + (e[0] - p[0]) * t, p[1] + (e[1] - p[1]) * t]); }
        });
        c = next;
      });
      return c;
    });
    sites = cells.map(c => [c.reduce((a, p) => a + p[0], 0) / c.length, c.reduce((a, p) => a + p[1], 0) / c.length]);
  }
  return cells;
}
const FISH = 'M-76 -46Q-58 -14 -46 -6C-18 -58 40 -62 74 -14Q82 0 74 14C40 62 -18 58 -46 6Q-58 14 -76 46Q-66 0 -76 -46Z';
function glass(o: Opts, colored: 0 | 1 | 2) {
  const r = rng(+o.seed * 13 + 5), W = 190, H = 210, n = +o.n, id = newId('gl');
  const warm = shuffle(r, [C.red, C.orange, C.yellow, C.pink]), cool = shuffle(r, [C.sky, '#A9D9D2', '#C9C3EE', '#CFE8BE']);
  const paint = (cells: Pt[][], pal: string[], on: boolean) => { const k = colorize(r, cells, pal.length); return cells.map((c, i) => shape(poly(c), on ? pal[k[i]] : '#fff', 1.1)).join(''); };
  const h = HALVES[o.shape], fish = o.shape === 'fish';
  const inner = fish ? `<path d="${FISH}" transform="translate(95 105) scale(1.12)"/>` : `<path d="${h.d}Z" transform="translate(95 10)"/><path d="${h.d}Z" transform="translate(95 10) scale(-1 1)"/>`;
  const edge = fish ? at(95, 105, shape(FISH, 'none', 2) + shape(ellPath(48, -12, 7), '#fff', 1.2) + dot(49, -12, 3), 1.12) : at(95, 10, stroke(h.d, 2.2) + g('scale(-1 1)', stroke(h.d, 2.2)));
  return `<clipPath id="${id}">${inner}</clipPath>` + paint(voronoi(r, Math.round(n * 0.7), W, H), cool, colored === 2)
    + `<g clip-path="url(#${id})">${paint(voronoi(r, n, W, H), warm, colored > 0)}</g>` + edge + stroke(boxPath(0, 0, W, H), 2.2);
}

/* ───────── 번호 색칠 ───────── */
interface Pixel { name: string; colors: [string, string][]; rows: string[] }
export const PIXELS: Record<string, Pixel> = {
  heart: {name: '하트', colors: [['빨강', C.red], ['분홍', C.pink]], rows: ['00000000000000', '00011000011000', '00122100111100', '01221111111110', '01211111111110', '01111111111110', '01111111111110', '00111111111100', '00011111111000', '00001111110000', '00000111100000', '00000011000000', '00000000000000']},
  melon: {name: '수박', colors: [['빨강', C.red], ['검정', '#3A3F47'], ['연두', '#BFE08A'], ['초록', C.green]], rows: ['00000000000000', '44000000000044', '43111111111134', '43112111211134', '43111111111134', '04311121111340', '04311111111340', '00431121113400', '00043111134000', '00004333340000', '00000444400000', '00000000000000']},
  cat: {name: '고양이', colors: [['주황', C.orange], ['분홍', C.pink], ['검정', '#3A3F47']], rows: ['01000000000010', '01100000000110', '01210000001210', '01111111111110', '11111111111111', '11311111111311', '11311111111311', '11111122111111', '12111311311121', '11111133111111', '01111111111110', '00111111111100']},
  flower: {name: '꽃', colors: [['분홍', C.pink], ['노랑', C.yellow], ['초록', C.green]], rows: ['00011100111000', '00111111111100', '00111122111100', '00011222211000', '00111222211100', '01111122111110', '01111111111110', '00111133111100', '00000033000000', '00330033003300', '00333033033300', '00033333333000', '00000333300000', '00000033000000']},
  fish: {name: '물고기', colors: [['주황', C.orange], ['노랑', C.yellow], ['검정', '#3A3F47'], ['하늘', '#8CCBEE']], rows: ['00000000000400', '00000111100040', '10001111110400', '11011122211100', '11111122211310', '11111122211111', '11011122211110', '10001111111100', '00000111110000', '00000000000000', '44444444444444']},
  rocket: {name: '로켓', colors: [['빨강', C.red], ['하늘', '#8CCBEE'], ['노랑', C.yellow], ['파랑', C.blue]], rows: ['00000011000000', '00000111100000', '00000111100000', '00004444440000', '00004422440000', '00004222240000', '00004422440000', '00004444440000', '00114444441100', '01114444441110', '01104444440110', '00000333300000', '00000033000000']},
};
/** 답이 정해진 식을 하나 만들어요 */
export function problem(mode: string, ans: number, r: () => number): string {
  if (mode === 'add') { const a = 1 + Math.floor(r() * (ans - 1)); return `${a}+${ans - a}`; }
  if (mode === 'sub') { const b = 1 + Math.floor(r() * 9); return `${ans + b}−${b}`; }
  if (mode === 'mul') { const a = pick(r, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => ans % x === 0 && ans / x <= 9)); return `${a}×${ans / a}`; }
  if (mode === 'div') { const b = 2 + Math.floor(r() * 8); return `${ans * b}÷${b}`; }
  return String(ans);
}
export const ANSWERS: Record<string, number[]> = {num: [0, 1, 2, 3, 4], add: [6, 7, 8, 9, 10, 11, 12], sub: [2, 3, 4, 5, 6, 7, 8], mul: [6, 8, 12, 16, 18, 24, 36], div: [2, 3, 4, 5, 6, 7, 8, 9]};
function byNumber(o: Opts, colored: number, plain = false) {
  const r = rng(+o.seed * 31 + 1), p = PIXELS[o.pic], s = 190 / 14, ans = o.mode === 'num' ? ANSWERS.num : shuffle(r, ANSWERS[o.mode]);
  let x = '';
  p.rows.forEach((row, j) => [...row].forEach((ch, i) => {
    const k = +ch, on = k > 0 && k <= colored;
    x += shape(boxPath(i * s, j * s, s, s), on ? p.colors[k - 1][1] : '#fff', 0.4, on ? INK : '#8B93A0');
    if (!plain) x += label(i * s + s / 2, j * s + s / 2 + 1.6, problem(o.mode, ans[k], r), o.mode === 'num' ? 5.4 : 4.3, {weight: 500});
  }));
  const key = [...p.colors.map((c, i) => [ans[i + 1], c[0], c[1]] as const), [ans[0], '그대로', '#fff'] as const];
  const w = 190 / key.length;
  const keys = key.map(([a, name, c], i) => shape(boxPath(i * w, 0, 12, 12), colored ? c : '#fff', 0.6) + label(i * w + 6, 8, String(a), 6) + label(i * w + 15, 8, name, 5, {anchor: 'start'})).join('');
  return {grid: x, keys, rows: p.rows.length * s};
}

/* ───────── 조각보 ───────── */
const FABRIC = ['#E8584E', '#F3C14B', '#4F79C4', '#F7F3EA', '#7DBB8A', '#F2A5B5', '#8E78C2', '#9FD0E3'];
function jogakbo(o: Opts, part: number, W = 176, H = 216) {
  const r = rng(+o.seed * 17 + 9), out: string[] = [];
  const paint = (cells: Pt[][]) => { const k = colorize(r, cells, FABRIC.length), n = cells.length; cells.forEach((p, i) => out.push(shape(poly(p), part === 1 || (part > 0 && (i * 5) % n < n * part) ? FABRIC[k[i]] : '#fff', 0.8))); };
  if (o.style === 'ring') {
    const n = +o.size === 0 ? 4 : +o.size === 1 ? 5 : 7, s = W / n, m = Math.floor(H / s), bend = s * 0.2;
    paint(Array.from({length: n * m}, (_, q) => { const x = (q % n) * s, y = Math.floor(q / n) * s; return [[x, y], [x + s, y], [x + s, y + s], [x, y + s]] as Pt[]; }));
    const lens = (x: number, y: number, X: number, Y: number) => { const nx = (Y - y) / s, ny = (x - X) / s, mx = (x + X) / 2, my = (y + Y) / 2, b = bend * 2; return `M${f(x)} ${f(y)}Q${f(mx + nx * b)} ${f(my + ny * b)} ${f(X)} ${f(Y)}Q${f(mx - nx * b)} ${f(my - ny * b)} ${f(x)} ${f(y)}Z`; };
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
      if (i < n && j > 0 && j < m) out.push(shape(lens(i * s, j * s, (i + 1) * s, j * s), part > 0 ? '#FFF7E6' : '#fff', 0.7));
      if (j < m && i > 0 && i < n) out.push(shape(lens(i * s, j * s, i * s, (j + 1) * s), part > 0 ? '#FFF7E6' : '#fff', 0.7));
    }
    out.push(stroke(boxPath(0, 0, W, m * s), 1.4), stroke(boxPath(-5, -5, W + 10, m * s + 10), 1.4));
    return {svg: out.join(''), h: m * s};
  }
  const leaves: Pt[][] = [];
  const min = [46, 32, 22][+o.size];
  const split = (x: number, y: number, w: number, h: number) => {
    const can = (v: number) => v >= min * 1.7;
    if (!can(w) && !can(h)) {
      if (r() < 0.22) { r() < 0.5 ? leaves.push([[x, y], [x + w, y], [x, y + h]], [[x + w, y], [x + w, y + h], [x, y + h]]) : leaves.push([[x, y], [x + w, y], [x + w, y + h]], [[x, y], [x + w, y + h], [x, y + h]]); }
      else leaves.push([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
      return;
    }
    const t = 0.38 + r() * 0.24;
    if (can(w) && (w > h || !can(h))) { split(x, y, w * t, h); split(x + w * t, y, w * (1 - t), h); }
    else { split(x, y, w, h * t); split(x, y + h * t, w, h * (1 - t)); }
  };
  split(0, 0, W, H);
  paint(leaves);
  out.push(stroke(boxPath(0, 0, W, H), 1.4), stroke(boxPath(-5, -5, W + 10, H + 10), 1.4));
  return {svg: out.join(''), h: H};
}

/* ───────── 색상환 ───────── */
export const WHEEL: [string, string, string][] = [['노랑', '#FFDD33', ''], ['연두', '#A9D046', '노랑+초록'], ['초록', '#3FA652', '노랑+파랑'], ['청록', '#1E9A96', '초록+파랑'], ['파랑', '#2B6FD0', ''], ['남색', '#4350B0', '파랑+보라'], ['보라', '#7C49A8', '빨강+파랑'], ['자주', '#B03A86', '보라+빨강'], ['빨강', '#E3352F', ''], ['다홍', '#EE5F2B', '빨강+주황'], ['주황', '#F58A24', '빨강+노랑'], ['귤색', '#FBB02B', '주황+노랑']];
function wheel(o: Opts, stage: number, R = 88) {
  const twelve = o.n === '12', list = twelve ? WHEEL : WHEEL.filter((_, i) => i % 2 === 0), n = list.length, w = Math.PI / n;
  let s = '';
  list.forEach(([name, c], i) => {
    const t = 2 * w * i, k = twelve ? i : i * 2, on = k % 4 === 0 ? stage >= 1 : k % 2 === 0 ? stage >= 2 : stage >= 3;
    const a = polar(0, 0, R, t - w), b = polar(0, 0, R, t + w), q = polar(0, 0, R * 0.56, t + w), d = polar(0, 0, R * 0.56, t - w);
    s += shape(`M${f(a[0])} ${f(a[1])}A${R} ${R} 0 0 1 ${f(b[0])} ${f(b[1])}L${f(q[0])} ${f(q[1])}A${f(R * 0.56)} ${f(R * 0.56)} 0 0 0 ${f(d[0])} ${f(d[1])}Z`, on ? c : '#fff', R / 130);
    if (o.hint === 'on' && R > 60) { const p = polar(0, 0, R * 0.78, t); s += label(p[0], p[1] + 2, name, 5.4, {fill: on ? '#fff' : INK}); }
  });
  // 가운데 세모 셋: 섞기 전의 기본 세 색
  [0, 4, 8].forEach(k => {
    const t = (2 * Math.PI * k) / 12, p = polar(0, 0, R * 0.5, t), a = polar(0, 0, R * 0.5, t + (2 * Math.PI) / 3), b = polar(0, 0, R * 0.5, t - (2 * Math.PI) / 3);
    const m1: Pt = [(p[0] + a[0]) / 2, (p[1] + a[1]) / 2], m2: Pt = [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2];
    s += shape(poly([p, m1, [0, 0], m2]), stage >= 1 ? WHEEL[k][1] : '#fff', R / 130);
  });
  return s;
}

/* ───────── 글자 꾸미기 ───────── */
const cleanWord = (s: string) => ([...s.replace(/\s/g, '')].slice(0, 9).join('') || '내이름');
function letters(o: Opts, colored: number, H = 245) {
  const word = [...cleanWord(o.word)], n = word.length, r = rng(+o.seed * 5 + 2);
  const cols = n <= 3 ? 1 : n <= 6 ? 2 : 3, rows = Math.ceil(n / cols), s = Math.min(190 / cols, H / rows);
  const x0 = (190 - cols * s) / 2, pats = shuffle(r, PATTERNS), id = newId('wd');
  let defs = '', body = '', texts = '';
  word.forEach((ch, i) => {
    const row = Math.floor(i / cols), left = row === rows - 1 && n % cols ? ((cols - (n % cols)) * s) / 2 : 0;
    const x = x0 + left + (i % cols) * s + s / 2, y = row * s + s * 0.87;
    const t = `<text x="${f(x)}" y="${f(y)}" font-size="${f(s * 1.06)}" text-anchor="middle" class="big">${esc(ch)}</text>`;
    const c = BRIGHT[(i * 3 + +o.seed) % BRIGHT.length], on = i < colored;
    const p = pattern(pats[i % pats.length] as Pattern, s * 0.13, on ? '#fff' : '#fff', on ? c : '#9AA2AE', s * (on ? 0.025 : 0.006));
    const usePattern = on || o.fill === 'pattern';
    if (usePattern) defs += p.def;
    body += g('', t.replace('<text', `<text fill="${usePattern ? p.url : '#fff'}" stroke="${INK}" stroke-width="${f(Math.max(0.9, s * 0.014))}" stroke-linejoin="round"`));
    texts += t;
  });
  let split = '';
  if (o.fill === 'bands' && !colored) {
    for (let y = 10; y < rows * s; y += s * 0.17) split += stroke(`M0 ${f(y)}q24 ${f(-s * 0.09)} 48 0t48 0t48 0t48 0`, 0.7);
    split = `<clipPath id="${id}">${texts}</clipPath><g clip-path="url(#${id})">${split}</g>`;
  }
  return {svg: defs + body + split, h: rows * s};
}
const patternBank = (y: number) => PATTERNS.map((k, i) => { const p = pattern(k, 6), x = i * 24; return p.def + shape(boxPath(x + 1, y, 20, 20), p.url, 0.6); }).join('');

export const COLOR: Activity[] = [
  {
    id: 'mandala', name: '만다라 색칠하기', kind: 'color', grades: [1, 3, 5], minutes: 30, seeded: true,
    intro: '빙 둘러 되풀이되는 무늬를 가운데부터 색칠해요.',
    materials: ['색연필이나 사인펜', '학습지 1장'], standards: ['4미02-03', '6미02-03'],
    options: [{id: 'detail', label: '무늬 띠', choices: [['5', '5겹'], ['4', '4겹 (쉬움)'], ['7', '7겹 (자세함)']]}, {id: 'n', label: '한 바퀴에', choices: [['12', '12번'], ['8', '8번'], ['16', '16번']]}],
    example: o => at(50, 50, mandala(o, 99, 48)),
    sheets: o => [{title: '만다라', note: '같은 띠에 있는 같은 모양은 같은 색으로 칠해 보세요.', body: at(95, 122, mandala(o, 0, 94))}],
    steps: [
      {text: '색연필을 서너 가지만 골라요. 색이 적을수록 무늬가 잘 보여요.', art: () => [C.red, C.yellow, C.blue].map((c, i) => crayon(22, 16 + i * 12, c, 0, 1.7)).join('')},
      {text: '가운데 동그라미부터 칠해요.', art: o => mandalaMini(o, 1)},
      {text: '한 띠씩 바깥으로 나가요. 같은 모양에는 같은 색을 칠해요.', art: o => mandalaMini(o, 2)},
      {text: '빈틈없이 칠하고, 멀리 놓고 보며 어떤 무늬가 먼저 보이는지 찾아요.', art: o => mandalaMini(o, 9)},
    ],
    mine: '바깥쪽 빈 곳에 내가 만든 무늬를 한 바퀴 더 그려 넣어 보세요. 같은 간격으로 되풀이하면 돼요.',
    guide: {
      goal: '모양과 색을 되풀이하면 어떤 느낌이 생기는지 알고, 규칙을 정해 색칠할 수 있어요.',
      flow: [['5분', '접시, 꽃, 창문에서 빙 둘러 되풀이되는 무늬를 찾아봐요.'], ['20분', '색을 서너 가지 정하고 가운데부터 한 띠씩 칠해요.'], ['5분', '작품을 나란히 붙여 놓고 색에 따라 달라진 느낌을 이야기해요.']],
      ask: ['어떤 모양이 몇 번 되풀이되나요?', '왜 이 색들을 골랐나요?', '똑같은 도안인데 친구 작품은 왜 다르게 보일까요?'],
      easier: '4겹, 8번 도안을 골라 주세요. 띠마다 쓸 색을 먼저 점으로 찍어 두면 헷갈리지 않아요.', harder: '한 가지 색을 진하게, 중간, 연하게 세 단계로만 칠해 보게 해 주세요.',
      look: '규칙을 정해 색을 되풀이했는지, 색을 고른 까닭을 말할 수 있는지 살펴봐요.', home: '잔잔한 음악을 틀고 어른도 한 장 같이 칠해 보세요.',
    },
  },
  {
    id: 'glass', name: '색유리창 색칠하기', kind: 'color', grades: [3, 5], minutes: 40, seeded: true,
    intro: '조각조각 나뉜 창에 따뜻한 색과 차가운 색을 나눠 칠해요.',
    materials: ['사인펜이나 색연필', '검정 네임펜', '학습지 1장'], standards: ['4미02-03', '6미02-03'],
    options: [{id: 'shape', label: '모양', choices: [['fish', '물고기'], ...HALF_CHOICES.filter(([k]) => k !== 'rocket')]}, {id: 'n', label: '조각', choices: [['34', '보통'], ['20', '크게'], ['60', '잘게']]}],
    example: o => at(7, 2.5, glass(o, 2), 0.453),
    sheets: o => [{title: '색유리창', note: '그림 안쪽과 바깥쪽에 서로 다른 느낌의 색을 칠해 보세요.', body: at(0, 18, glass(o, 0))}],
    steps: [
      {text: '색연필을 따뜻한 색과 차가운 색으로 나눠요. 한쪽은 그림, 한쪽은 바탕에 써요.', art: () => [C.red, C.orange, C.yellow].map((c, i) => crayon(6, 14 + i * 13, c, 0, 1.3)).join('') + [C.blue, C.teal, C.purple].map((c, i) => crayon(46, 14 + i * 13, c, 0, 1.3)).join('') + stroke('M40 6V50', 0.6, GUIDE)},
      {text: '그림 안쪽 조각부터 칠해요. 옆 조각과는 다른 색으로 칠해요.', art: o => at(17, 2, glass({...o, n: '20'}, 1), 0.246)},
      {text: '바깥쪽 바탕 조각을 칠해요.', art: o => at(17, 2, glass({...o, n: '20'}, 2), 0.246)},
      {text: '검은 선을 네임펜으로 한 번 더 굵게 그으면 진짜 색유리창 같아요.', art: o => at(17, 2, glass({...o, n: '20'}, 2), 0.246) + crayon(56, 40, '#3A3F47', 35, 1.1)},
    ],
    mine: '바탕 조각 몇 개에 별, 물결, 점 같은 작은 무늬를 그려 넣어 보세요.',
    guide: {
      goal: '따뜻한 색과 차가운 색의 느낌을 견주고, 그림이 잘 드러나게 색을 고를 수 있어요.',
      flow: [['5분', '색유리(스테인드글라스)로 만든 창을 사진으로 살펴봐요.'], ['5분', '색연필을 따뜻한 색과 차가운 색으로 나눠요.'], ['25분', '그림과 바탕을 나눠 칠해요.'], ['5분', '창문에 붙여 놓고 빛이 비칠 때 색을 살펴봐요.']],
      ask: ['그림과 바탕 가운데 무엇이 먼저 눈에 들어오나요?', '색을 서로 바꾸면 어떤 느낌일까요?', '빛이 들어오면 색이 어떻게 달라 보이나요?'],
      easier: '조각을 “크게”로 고르고, 그림만 칠하고 바탕은 비워 두어도 좋아요.', harder: '옆에 붙은 조각끼리 색이 조금씩 옅어지게 이어 칠해 보게 해 주세요.',
      look: '그림과 바탕이 색으로 나뉘어 보이는지, 색의 느낌을 말로 설명하는지 살펴봐요.', home: '얇은 종이에 인쇄해 사인펜으로 칠하고 창문에 붙이면 빛이 비쳐 더 예뻐요.',
    },
  },
  {
    id: 'number', name: '번호 색칠하기', kind: 'color', grades: [1, 3], minutes: 30, seeded: true,
    intro: '계산한 답의 색을 칠하면 숨은 그림이 나타나요.',
    materials: ['색연필', '학습지 1장'], standards: ['4미02-05'],
    options: [{id: 'pic', label: '숨은 그림', choices: ['cat', 'flower', 'heart', 'fish', 'rocket', 'melon'].map(k => [k, PIXELS[k].name] as [string, string])}, {id: 'mode', label: '칸에 적을 것', choices: [['num', '번호'], ['add', '덧셈'], ['sub', '뺄셈'], ['mul', '곱셈구구'], ['div', '나눗셈']]}],
    example: o => { const b = byNumber(o, 9, true); return at(5, (100 - b.rows * 0.474) / 2, b.grid, 0.474); },
    sheets: o => { const b = byNumber(o, 0); return [{title: o.mode === 'num' ? '번호대로 색칠하기' : '계산하고 색칠하기', note: o.mode === 'num' ? '위 상자를 먼저 칠한 다음, 번호에 맞는 색을 칠해요.' : '칸에 있는 식을 계산하고, 답에 맞는 색을 칠해요.', body: b.keys + at(0, 24, b.grid)}]; },
    steps: [
      {text: '위쪽 상자에 적힌 이름대로 색을 칠해 색 약속을 만들어요.', art: o => { const p = PIXELS[o.pic].colors; return p.map((c, i) => shape(boxPath(8, 5 + i * 12, 9, 9), c[1], 0.6) + label(21, 12 + i * 12, `${i + 1}  ${c[0]}`, 6, {anchor: 'start'})).join('') + crayon(50, 28, C.red, -20, 1.2); }},
      {text: '한 가지 색을 골라 그 번호 칸만 모두 찾아 칠해요.', art: o => { const b = byNumber(o, 1, true); return at(40 - 95 * 0.275, (56 - b.rows * 0.275) / 2, b.grid, 0.275); }},
      {text: '다음 색으로 넘어가요. 색을 하나씩 끝내면 빠뜨리지 않아요.', art: o => { const b = byNumber(o, 2, true); return at(40 - 95 * 0.275, (56 - b.rows * 0.275) / 2, b.grid, 0.275); }},
      {text: '“그대로” 칸은 비워 둬요. 어떤 그림이 나왔나요?', art: o => { const b = byNumber(o, 9, true); return at(40 - 95 * 0.275, (56 - b.rows * 0.275) / 2, b.grid, 0.275); }},
    ],
    mine: '비워 둔 바탕 칸에 어울리는 색을 정해 칠하고, 그림에 제목을 붙여 보세요.',
    guide: {
      goal: '번호나 계산 결과를 색과 이어 보며, 작은 네모가 모여 그림이 되는 것을 알 수 있어요.',
      flow: [['5분', '색 약속 상자를 함께 칠하고 식 하나를 같이 풀어 봐요.'], ['20분', '한 색씩 칸을 찾아 칠해요.'], ['5분', '나온 그림에 제목을 붙이고, 멀리서도 봐요.']],
      ask: ['몇 번 색을 칠할 때 그림이 보이기 시작했나요?', '멀리서 보면 가까이서 볼 때와 무엇이 다른가요?', '네모 칸으로 또 무엇을 그릴 수 있을까요?'],
      easier: '번호 도안을 고르고, 큰 칸으로 보이도록 두 사람이 한 장을 나눠 칠해도 좋아요.', harder: '모눈종이에 나만의 번호 그림을 만들어 친구에게 내 보게 해 주세요.',
      look: '색 약속을 지켜 칠했는지, 나온 그림에 어울리는 제목을 붙였는지 살펴봐요.', home: '요즘 배우는 계산으로 골라 인쇄하면 연산 연습도 함께 돼요.',
    },
  },
  {
    id: 'jogakbo', name: '조각보 색칠하기', kind: 'color', grades: [3, 5], minutes: 40, seeded: true,
    intro: '자투리 천을 이어 만든 우리 조각보를 내 색으로 꾸며요.',
    materials: ['색연필이나 물감', '학습지 1장'], standards: ['4미03-02', '6미03-01'],
    options: [{id: 'style', label: '무늬', choices: [['patch', '네모와 세모'], ['ring', '여의주 무늬']]}, {id: 'size', label: '조각', choices: [['1', '보통'], ['0', '크게'], ['2', '잘게']]}],
    example: o => { const j = jogakbo(o, 1, 176, 200); return at(12.5, (100 - j.h * 0.43) / 2, j.svg, 0.43); },
    sheets: o => { const j = jogakbo(o, 0); return [{title: '조각보', note: '천 조각마다 색을 정하고, 몇 조각에는 무늬도 그려 보세요.', body: at(7, 10 + (226 - j.h) / 2, j.svg)}]; },
    steps: [
      {text: '좋아하는 색을 다섯 가지 골라요. 흰색이나 연한 색도 하나 넣어요.', art: () => FABRIC.slice(0, 5).map((c, i) => shape(boxPath(6 + i * 14, 21, 12, 14), c, 0.6)).join('')},
      {text: '큰 조각부터 띄엄띄엄 칠해 색을 골고루 흩어 놓아요.', art: o => { const j = jogakbo({...o, size: '0'}, 0.4, 176, 130); return at(15, (56 - j.h * 0.28) / 2, j.svg, 0.28); }},
      {text: '남은 조각을 칠해요. 같은 색이 서로 붙지 않게 해요.', art: o => { const j = jogakbo({...o, size: '0'}, 1, 176, 130); return at(15, (56 - j.h * 0.28) / 2, j.svg, 0.28); }},
      {text: '조각이 만나는 선 옆에 짧은 선을 촘촘히 그려 바느질 자국을 만들어요.', art: () => shape(boxPath(8, 8, 32, 40), FABRIC[1], 0.7) + shape(boxPath(40, 8, 32, 40), FABRIC[2], 0.7) + stroke('M37 11V46M43 11V46', 0.9, '#fff', 'stroke-dasharray="3 2.4"')},
    ],
    mine: '조각보로 무엇을 싸고 싶나요? 누구에게 줄지 생각하고 그 사람을 닮은 색을 골라 보세요.',
    guide: {
      goal: '조각보에 담긴 생활의 지혜를 알고, 색과 모양의 어울림을 살려 나타낼 수 있어요.',
      flow: [['10분', '조각보 사진을 보며 왜 작은 천을 이어 붙였을지 이야기해요.'], ['25분', '색을 정해 칠하고 바느질 자국을 그려요.'], ['5분', '작품을 모두 이어 붙여 큰 조각보를 만들어요.']],
      ask: ['옛날 사람들은 왜 남은 천을 버리지 않았을까요?', '조각보와 닮은 현대 그림이나 물건을 본 적이 있나요?', '이 조각보로 무엇을 싸면 좋을까요?'],
      easier: '조각을 “크게”로 고르고, 바탕 몇 조각은 어른이 먼저 칠해 주세요.', harder: '색종이나 헌 포장지를 조각 크기로 오려 붙여 보게 해 주세요.',
      look: '조각보가 쓰인 까닭을 말할 수 있는지, 색이 고르게 어울리는지 살펴봐요.', home: '집에 있는 헌 천이나 포장지에서 마음에 드는 무늬를 찾아 따라 그려 보세요.',
    },
  },
  {
    id: 'wheel', name: '색상환 만들기', kind: 'color', grades: [3, 5], minutes: 40,
    intro: '빨강, 노랑, 파랑만으로 열두 가지 색을 만들어요.',
    materials: ['물감 세 가지 (빨강·노랑·파랑)', '붓과 물통', '팔레트', '학습지 1장'], standards: ['4미02-02', '4미02-03', '6미02-03'],
    options: [{id: 'n', label: '색 수', choices: [['12', '12색'], ['6', '6색 (쉬움)']]}, {id: 'hint', label: '색 이름', choices: [['on', '적어 주기'], ['off', '비워 두기']]}],
    example: o => at(50, 50, wheel(o, 3, 47)),
    sheets: o => {
      const eq = [['빨강', '노랑'], ['노랑', '파랑'], ['빨강', '파랑']].map(([a, b], i) => { const x = i * 65; return shape(ellPath(x + 9, 203, 8), '#fff') + label(x + 9, 204.6, a, 4.4, {weight: 500}) + label(x + 20.5, 205, '+', 6) + shape(ellPath(x + 32, 203, 8), '#fff') + label(x + 32, 204.6, b, 4.4, {weight: 500}) + label(x + 43, 205, '=', 6) + shape(ellPath(x + 53, 203, 8), '#fff'); }).join('');
      const tint = Array.from({length: 7}, (_, i) => shape(boxPath(38 + i * 21.5, 226, 21.5, 16), '#fff')).join('');
      return [{title: '색상환', note: '가운데 세 칸에는 빨강, 노랑, 파랑을 섞지 않고 그대로 칠해요.', body: at(95, 92, wheel(o, 0, 88)) + eq + label(0, 236, '물을 조금씩 더', 4.6, {anchor: 'start'}) + tint}];
    },
    steps: [
      {text: '가운데 세 칸과 같은 색 자리에 노랑, 파랑, 빨강을 그대로 칠해요.', art: o => at(40, 28, wheel(o, 1, 26))},
      {text: '두 색을 같은 양만큼 섞어 주황, 초록, 보라를 만들고 가운데 자리에 칠해요.', art: o => at(40, 28, wheel(o, 2, 26))},
      {text: '빈칸은 양옆 색을 섞어 채워요. (6색이면 여기까지예요)', art: o => at(40, 28, wheel(o, 3, 26))},
      {text: '색을 바꿀 때마다 붓을 깨끗이 씻고 휴지에 물기를 닦아요.', art: () => shape('M22 18H50L46 48H26Z', '#DDF0FA') + stroke('M24 27H48', 0.6, C.blue) + crayon(36, 32, '#C08552', -62, 1.5)},
      {text: '맨 아래 칸에는 한 가지 색에 물을 조금씩 더해 점점 옅게 칠해요.', art: () => [1, 0.8, 0.6, 0.42, 0.26, 0.12].map((a, i) => shape(boxPath(4 + i * 12, 19, 12, 18), '#fff') + `<rect x="${4 + i * 12}" y="19" width="12" height="18" fill="${C.blue}" fill-opacity="${a}" stroke="${INK}" stroke-width=".6"/>`).join('')},
    ],
    mine: '두 색을 섞어 세상에 없던 색을 하나 만들고, 그 색에 이름을 지어 뒷면에 적어 보세요.',
    guide: {
      goal: '물감을 섞어 여러 색을 만들고, 색이 이어지는 순서와 서로 돋보이게 하는 색을 알 수 있어요.',
      flow: [['5분', '세 가지 물감만으로 몇 가지 색을 만들 수 있을지 짐작해요.'], ['25분', '기본 세 색 → 섞은 세 색 → 사이 색 순서로 칠해요.'], ['10분', '마주 보는 색을 찾고, 물의 양에 따라 옅어지는 색을 칠해요.']],
      ask: ['초록 맞은편에는 어떤 색이 있나요?', '노랑에 파랑을 조금 넣을 때와 많이 넣을 때 무엇이 달랐나요?', '생각한 색과 다르게 나온 까닭은 무엇일까요?'],
      easier: '6색을 고르고 색연필을 겹쳐 칠하는 방법으로 바꿔도 돼요.', harder: '색 이름을 “비워 두기”로 인쇄해 이름과 섞는 방법을 스스로 적게 해 주세요.',
      look: '양을 조절해 색을 섞는지, 붓과 물을 바르게 쓰는지 살펴봐요.', home: '물감 대신 빨강, 노랑, 파랑 색 점토를 섞어 붙여도 돼요. 물감은 손과 책상을 닦을 물휴지를 준비해 주세요.',
    },
  },
  {
    id: 'letters', name: '글자 꾸미기', kind: 'color', grades: [1, 3, 5], minutes: 40, seeded: true,
    intro: '내 이름이나 좋아하는 말을 큰 글자로 뽑아 무늬로 채워요.',
    materials: ['사인펜이나 색연필', '학습지 1장'], standards: ['4미01-04', '6미01-02'],
    options: [{id: 'word', label: '글자 (9자까지)', text: true, max: 9, def: '봄날'}, {id: 'fill', label: '글자 속', choices: [['plain', '빈 글자'], ['bands', '물결 칸 나누기'], ['pattern', '연한 무늬 넣기']]}],
    example: o => { const w = letters(o, 99, 200); return at(2.5, (100 - w.h * 0.5) / 2, w.svg, 0.5); },
    sheets: o => { const w = letters(o, 0, 212); return [{title: '글자 꾸미기', note: '아래 무늬를 골라 글자 속을 채워요. 새 무늬를 만들어도 좋아요.', body: at(0, (212 - w.h) / 2, w.svg) + patternBank(224)}]; },
    steps: [
      {text: '이 글자를 보면 무엇이 떠오르나요? 어울리는 색과 무늬를 정해요.', art: () => shape('M10 12Q10 6 18 6H62Q70 6 70 12V30Q70 36 62 36H34L24 46V36H18Q10 36 10 30Z', '#fff') + dot(28, 21, 3, C.green) + dot(40, 21, 3, C.pink) + dot(52, 21, 3, C.yellow)},
      {text: '글자 속을 선으로 몇 칸 나눠요. 곧은 선, 굽은 선 모두 좋아요.', art: o => { const w = letters({...o, word: cleanWord(o.word).slice(0, 1), fill: 'bands'}, 0, 190); return at(14, 1, w.svg, 0.275); }},
      {text: '칸마다 점, 줄, 물결 같은 무늬를 하나씩 채워요.', art: () => PATTERNS.slice(0, 6).map((k, i) => { const p = pattern(k, 6, '#fff', BRIGHT[i], 1); return p.def + shape(boxPath(7 + (i % 3) * 23, 5 + Math.floor(i / 3) * 24, 20, 20), p.url, 0.7); }).join('')},
      {text: '색을 입히고 글자 둘레를 굵게 그으면 또렷해져요.', art: o => { const w = letters({...o, word: cleanWord(o.word).slice(0, 1)}, 9, 190); return at(14, 1, w.svg, 0.275); }},
    ],
    mine: '글자 둘레 빈 곳에 나를 나타내는 작은 그림을 세 개 그려 넣어 보세요.',
    guide: {
      goal: '글자도 그림처럼 느낌을 전할 수 있음을 알고, 나를 나타내는 무늬와 색으로 꾸밀 수 있어요.',
      flow: [['5분', '과자 봉지나 간판에서 재미있는 글자를 찾아봐요.'], ['5분', '이름이나 낱말에 어울리는 색과 무늬를 정해요.'], ['25분', '글자 속을 나누고 무늬로 채워요.'], ['5분', '작품을 보고 어떤 사람일지 맞혀 봐요.']],
      ask: ['이 무늬는 나의 어떤 점을 닮았나요?', '글자 모양이 달라지면 느낌이 어떻게 달라질까요?', '우리 둘레에서 본 가장 재미있는 글자는 무엇인가요?'],
      easier: '“연한 무늬 넣기”를 골라 무늬를 따라 그리며 시작하게 해 주세요.', harder: '글자가 뜻하는 것을 닮게(예: 비 → 빗방울) 꾸며 보게 해 주세요.',
      look: '무늬와 색을 고른 까닭이 글자의 뜻이나 자기와 이어지는지 살펴봐요.', home: '방문에 붙일 이름표나 생일 축하 글자로 써 보세요.',
    },
  },
];

