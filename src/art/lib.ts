// 도안을 그리는 작은 도구 모음이에요. 모든 길이는 밀리미터(mm)예요.
export const INK = '#23262B';
export const GUIDE = '#7A828E';
export const C = {
  red: '#F0564A', orange: '#F89B3C', yellow: '#FFD24A', green: '#57B36A', teal: '#3DB2A8',
  blue: '#4A90E2', navy: '#3B5BA9', purple: '#9B72D6', pink: '#F78DA7', cream: '#FFF1DC',
  brown: '#C08552', sky: '#BFE3F7', gray: '#DDE1E7', white: '#FFFFFF',
};
export const BRIGHT = [C.red, C.orange, C.yellow, C.green, C.teal, C.blue, C.purple, C.pink];

export type Opts = Record<string, string>;
export const f = (n: number) => String(Math.round(n * 100) / 100);

/** 같은 번호를 넣으면 늘 같은 순서로 나오는 난수 */
export function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = <T,>(r: () => number, a: readonly T[]) => a[Math.floor(r() * a.length)];
export function shuffle<T>(r: () => number, a: readonly T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

let uid = 0;
/** 한 쪽에 그림이 여러 개 있어도 겹치지 않는 이름 */
export const newId = (p: string) => `${p}${++uid}`;

export type Pt = [number, number];
/** 가운데에서 r만큼, 위쪽이 0도, 시계 방향 */
export const polar = (cx: number, cy: number, r: number, a: number): Pt => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
export const poly = (p: Pt[], close = true) => 'M' + p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + (close ? 'Z' : '');
export function ellPath(cx: number, cy: number, rx: number, ry = rx, rot = 0) {
  const a = (rot * Math.PI) / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a);
  return `M${f(cx - dx)} ${f(cy - dy)}A${f(rx)} ${f(ry)} ${f(rot)} 1 1 ${f(cx + dx)} ${f(cy + dy)}A${f(rx)} ${f(ry)} ${f(rot)} 1 1 ${f(cx - dx)} ${f(cy - dy)}Z`;
}
export const boxPath = (x: number, y: number, w: number, h: number) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;

export const shape = (d: string, fill = '#fff', sw = 0.6, stroke = INK, extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
export const stroke = (d: string, sw = 0.6, color = INK, extra = '') => shape(d, 'none', sw, color, extra);
export const dot = (x: number, y: number, r: number, fill = INK) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"/>`;
export const g = (t: string, inner: string) => `<g transform="${t}">${inner}</g>`;
export const at = (x: number, y: number, inner: string, s = 1, rot = 0) => g(`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})`, inner);
export const label = (x: number, y: number, t: string, size = 4, o: {fill?: string; anchor?: string; weight?: number} = {}) =>
  `<text x="${f(x)}" y="${f(y)}" font-size="${size}" text-anchor="${o.anchor ?? 'middle'}" font-weight="${o.weight ?? 700}" fill="${o.fill ?? INK}">${esc(t)}</text>`;
export const esc = (s: string) => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]!);

// 약속한 선: 굵은 실선은 자르고, 점선은 접고, 회색 칸에는 풀칠해요.
export const cut = (d: string, sw = 0.9) => stroke(d, sw);
export const fold = (d: string, sw = 0.5) => stroke(d, sw, GUIDE, 'stroke-dasharray="3 2"');
export const glue = (d: string) => shape(d, '#E3E6EB', 0, 'none');
/** 붙어 있는 조각끼리는 되도록 다른 색이 되게 색 번호를 골라요 */
export function colorize(r: () => number, cells: Pt[][], n: number): number[] {
  const near = (p: Pt, a: Pt, b: Pt) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; if (l < 1e-9) return false; const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l; return t > -1e-6 && t < 1.000001 && Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]) < 0.02; };
  const touch = (A: Pt[], B: Pt[]) => A.some((a, i) => { const e = A[(i + 1) % A.length]; return [0.1, 0.5, 0.9].some(t => { const p: Pt = [a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t]; return B.some((b, j) => near(p, b, B[(j + 1) % B.length])); }); });
  const out: number[] = [];
  cells.forEach((c, i) => {
    const used = Array(n).fill(0);
    for (let j = 0; j < i; j++) if (touch(c, cells[j]) || touch(cells[j], c)) used[out[j]]++;
    const low = Math.min(...used), free = used.map((u, k) => (u === low ? k : -1)).filter(k => k >= 0);
    out.push(pick(r, free));
  });
  return out;
}
export function legend(x: number, y: number, items: ('cut' | 'fold' | 'glue' | 'waste' | 'hole')[]) {
  const name = {cut: '자르는 선', fold: '접는 선', glue: '풀칠', waste: '잘라 내는 곳', hole: '구멍 뚫는 곳'};
  return items.map((k, i) => {
    const X = x + i * 33;
    const mark = k === 'cut' ? cut(`M${X} ${y}h9`) : k === 'fold' ? fold(`M${X} ${y}h9`)
      : shape(boxPath(X + 2, y - 2, 7, 4), k === 'glue' ? '#E3E6EB' : '#C9CED6', 0.4);
    return mark + label(X + 11, y + 1.3, name[k], 3.6, {anchor: 'start', weight: 500});
  }).join('');
}

export const scissors = (x: number, y: number, rot = 0, s = 1) => at(x, y,
  shape('M0 0L15 -4.6Q17 -4.8 16.5 -3.4L1 2Z', '#C9D0DA', 0.5) + shape('M0 0L15 4.6Q17 4.8 16.5 3.4L1 -2Z', '#E3E8EF', 0.5) +
  stroke(ellPath(-5, -4, 4.2, 3, 28), 2, C.red) + stroke(ellPath(-5, 4, 4.2, 3, -28), 2, C.red) + dot(3, 0, 0.8), s, rot);
export const crayon = (x: number, y: number, color: string, rot = 0, s = 1) => at(x, y,
  shape('M0 0L4 -2.4H22V2.4H4Z', color, 0.5) + shape('M7 -2.4H18V2.4H7Z', '#fff', 0.4) + stroke('M9.5 -2.4V2.4M15.5 -2.4V2.4', 0.4), s, rot);
export const arrow = (x1: number, y1: number, x2: number, y2: number, bend = 0, color = C.red) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const a = Math.atan2(y2 - my, x2 - mx), h = 3.2;
  const p = (d: number) => `${f(x2 - h * Math.cos(a + d))} ${f(y2 - h * Math.sin(a + d))}`;
  return stroke(`M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}M${p(0.6)}L${f(x2)} ${f(y2)}L${p(-0.6)}`, 1, color);
};

/** 무늬 채우기 (글자 꾸미기, 직조 띠에 써요) */
export const PATTERNS = ['dots', 'lines', 'waves', 'check', 'scale', 'cross', 'zig', 'rings'] as const;
export type Pattern = (typeof PATTERNS)[number];
export function pattern(kind: Pattern, s = 8, bg = '#fff', fg = INK, sw = 0.6) {
  const id = newId('pt'), h = s / 2;
  const L = (d: string) => stroke(d, sw, fg);
  const inner: Record<Pattern, string> = {
    dots: dot(h, h, s * 0.2, fg) + [[0, 0], [s, 0], [0, s], [s, s]].map(([x, y]) => dot(x, y, s * 0.2, fg)).join(''),
    lines: L(`M${h} 0V${s}`),
    waves: L(`M0 ${h}Q${s / 4} ${s * 0.1} ${h} ${h}T${s} ${h}`),
    check: `<path d="M0 0h${h}v${h}h${-h}ZM${h} ${h}h${h}v${h}h${-h}Z" fill="${fg}"/>`,
    scale: L(`M0 0A${h} ${h} 0 0 0 ${s} 0M${-h} ${h}A${h} ${h} 0 0 0 ${h} ${h}A${h} ${h} 0 0 0 ${s + h} ${h}`),
    cross: L(`M0 0L${s} ${s}M${s} 0L0 ${s}`),
    zig: L(`M0 ${s * 0.75}L${h} ${s * 0.25}L${s} ${s * 0.75}`),
    rings: L(ellPath(h, h, s * 0.36) + ellPath(h, h, s * 0.16)),
  };
  return {url: `url(#${id})`, def: `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><rect width="${s}" height="${s}" fill="${bg}"/>${inner[kind]}</pattern>`};
}

export interface Choice { id: string; label: string; choices: [string, string][] }
export interface TextOption { id: string; label: string; text: true; max: number; def: string }
/** 화면에서 칸을 칠해 만드는 그림. 값은 칸마다 색 번호 한 글자씩 이은 문자열이에요 */
export interface PixelOption { id: string; label: string; pixels: true; def: string }
/** 만화경처럼 화면에 그은 선. 값은 "x,y x,y|x,y" 꼴이에요 */
export interface LineOption { id: string; label: string; lines: true; def: string }
/** 넣은 사진의 밝기 48×48. 0은 밝고 9는 어두워요 */
export interface PhotoOption { id: string; label: string; photo: true; def: string }
/** 화면에서 그린 여러 장의 그림(만화 영화). 형식은 anime.ts에 적었어요 */
export interface FrameOption { id: string; label: string; frames: true; def: string }
export type Option = Choice | FrameOption | TextOption | PixelOption | LineOption | PhotoOption;
export interface Sheet { title: string; note: string; body: string; /** 유아용: 학년·반 칸 없이 이름만 */ nameOnly?: boolean }
export interface Step { text: string; art: (o: Opts) => string }
export type Kind = 'color' | 'cut' | 'make' | 'draw';
export interface Activity {
  id: string; name: string; kind: Kind;
  /** 추천 학년: 0은 유아, 1은 1~2학년, 3은 3~4학년, 5는 5~6학년 */
  grades: (0 | 1 | 3 | 5)[];
  minutes: number; intro: string; materials: string[]; standards: string[];
  options: Option[]; seeded?: boolean;
  /** 다 만든 모습. 보기 상자는 0 0 100 100이에요 */
  example: (o: Opts) => string;
  /** 학습지. 보기 상자는 0 0 190 250이에요 */
  sheets: (o: Opts) => Sheet[];
  /** 순서 그림. 보기 상자는 0 0 80 56이에요 */
  steps: Step[];
  mine: string; safety?: string;
  guide: {goal: string; flow: [string, string][]; ask: string[]; easier: string; harder: string; look: string; home: string};
}
export const defaults = (a: Activity): Opts =>
  Object.fromEntries([...a.options.map(o => [o.id, 'choices' in o ? o.choices[0][0] : o.def]), ['seed', '1']]);
