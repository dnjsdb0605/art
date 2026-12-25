// 자동차 옆모습 열 대. 길이는 실제 차의 cm이고, 오른쪽이 앞이에요. 땅이 y=0, 위쪽이 음수예요.
// 비율(길이·높이·바퀴 간격)만 실제 차를 따랐고 그림은 직접 그렸어요. 회사 로고는 넣지 않아요.
import {INK, at, boxPath, cut, dot, ellPath, f, fold, glue, newId, polar, poly, shape, stroke, type Pt} from './lib.ts';

export interface Car {
  name: string; maker: string; L: number; H: number;
  /** 뒷바퀴와 앞바퀴의 자리, 바퀴 반지름 */
  axle: [number, number]; R: number; color: string;
  /** 바깥 모양. M L Q Z만 써요 (검사기와 각진 도안이 점을 뽑아 써요) */
  body: string[];
  /** 차 바닥 높이, 옆거울 자리 */
  floor: number; mirror: Pt;
  glass: string[]; lines: string; front: string; back: string; dark?: string; spokes: number; square?: boolean;
}
export const CARS: Record<string, Car> = {
  modely: {
    name: '모델 Y', maker: '테슬라', L: 479, H: 162, axle: [102, 391], floor: 28, mirror: [326, -108], R: 36, color: '#E5483F', spokes: 10,
    body: ['M10 -26Q0 -40 3 -62Q5 -88 16 -108Q60 -138 120 -153Q175 -164 232 -161Q300 -152 372 -106Q430 -98 460 -80Q480 -66 479 -44Q479 -30 470 -26Z'],
    glass: ['M58 -113Q100 -138 140 -146L132 -110Z', 'M141 -110L149 -148Q185 -153 222 -151L226 -107Z', 'M235 -107L231 -150Q285 -142 340 -103Z'],
    lines: 'M134 -108Q140 -80 150 -60L158 -28M230 -106L232 -28M344 -102Q350 -70 338 -28M160 -92H180M252 -90H272', front: 'M432 -90Q456 -80 468 -66Q448 -72 432 -90Z', back: 'M8 -92L42 -90Q34 -78 5 -78Z',
  },
  modelx: {
    name: '모델 X', maker: '테슬라', L: 504, H: 168, axle: [108, 404], floor: 28, mirror: [350, -112], R: 38, color: '#3E6FC4', spokes: 5,
    body: ['M12 -28Q0 -44 5 -72Q8 -100 20 -120Q90 -157 165 -166Q240 -171 300 -157Q352 -140 398 -108Q455 -99 484 -79Q504 -64 503 -44Q502 -30 494 -28Z'],
    glass: ['M66 -120Q104 -144 144 -152L138 -116Z', 'M147 -116L153 -154Q190 -160 232 -159L236 -112Z', 'M245 -112L241 -158Q305 -150 366 -106Z'],
    lines: 'M140 -114Q144 -86 158 -62L166 -30M152 -163L147 -116M240 -111L244 -30M236 -168L237 -112M370 -105Q374 -70 356 -30M170 -96H190M264 -94H284', front: 'M452 -92Q478 -82 492 -68Q470 -72 452 -92Z', back: 'M12 -100L50 -96Q40 -82 6 -84Z',
  },
  cyber: {
    name: '사이버트럭', maker: '테슬라', L: 568, H: 180, axle: [113, 477], floor: 46, mirror: [440, -128], R: 43, color: '#C3CAD3', spokes: 7, square: true,
    body: ['M16 -46L2 -128L322 -180L548 -114L568 -98L558 -46Z'],
    glass: ['M176 -132L214 -154L306 -169L300 -126Z', 'M312 -126L318 -170L462 -127L446 -120Z'],
    lines: 'M8 -122L170 -130L446 -118L560 -100M188 -130L194 -46M306 -124L306 -46M424 -118L410 -46', front: 'M540 -108L564 -96L562 -90L532 -100Z', back: 'M4 -120L14 -121L16 -112L6 -111Z', dark: 'M16 -46L20 -60H554L558 -46Z',
  },
  casper: {
    name: '캐스퍼', maker: '현대', L: 360, H: 158, axle: [54, 294], floor: 28, mirror: [232, -110], R: 32, color: '#8FB08C', spokes: 5,
    body: ['M8 -28Q2 -34 2 -60L6 -100L22 -146Q26 -154 60 -157Q120 -159 182 -156Q206 -154 216 -146L262 -107L332 -100Q352 -96 356 -76L358 -44Q357 -28 346 -28Z'],
    glass: ['M28 -106L38 -140L84 -143L82 -106Z', 'M92 -106L94 -143H146V-105Z', 'M155 -105V-143L198 -141L240 -104Z'],
    lines: 'M88 -104L92 -60L98 -30M150 -103V-30M248 -103L244 -30M40 -160H180M52 -160V-157M168 -160V-156M168 -88H186M8 -64H50M326 -88H352', front: ellPath(338, -66, 10), back: ellPath(14, -66, 8), dark: 'M8 -28L4 -44H357L346 -28Z',
  },
  ioniq5: {
    name: '아이오닉 5', maker: '현대', L: 464, H: 161, axle: [80, 380], floor: 28, mirror: [316, -109], R: 37, color: '#E9EDF1', spokes: 5,
    body: ['M12 -28L2 -56L8 -92L22 -114L60 -151Q110 -161 170 -161Q222 -160 246 -152L352 -105L438 -90L460 -78L464 -48L452 -28Z'],
    glass: ['M76 -112L104 -146L142 -150L140 -109Z', 'M149 -109L151 -151L214 -151L220 -106Z', 'M229 -106L223 -151Q250 -146 332 -103Z'],
    lines: 'M144 -107L140 -78M156 -52L158 -30M224 -105L228 -30M340 -103L336 -72L322 -30M300 -82L132 -46H306M250 -92H270M166 -94H186', front: boxPath(434, -84, 9, 9) + boxPath(446, -81, 9, 9), back: boxPath(8, -94, 8, 8) + boxPath(18, -94, 8, 8) + boxPath(28, -94, 8, 8), dark: 'M12 -28L6 -42H460L452 -28Z',
  },
  santafe: {
    name: '싼타페', maker: '현대', L: 483, H: 172, axle: [108, 390], floor: 30, mirror: [322, -116], R: 38, color: '#6C7F5E', spokes: 10, square: true,
    body: ['M10 -30Q2 -36 2 -60L5 -108L18 -158Q22 -168 44 -170Q160 -173 268 -170Q292 -169 304 -161L362 -115L456 -107Q474 -104 478 -86L482 -46Q481 -30 470 -30Z'],
    glass: ['M30 -114L40 -152L112 -155V-114Z', 'M121 -114V-155H196V-113Z', 'M205 -113V-155L284 -153L334 -111Z'],
    lines: 'M116 -112L122 -80M200 -111V-32M342 -111L340 -32M44 -176H262M58 -176V-171M248 -176V-170M216 -96H238M130 -96H152M4 -50H34', front: boxPath(454, -100, 18, 7) + boxPath(454, -86, 20, 7) + boxPath(461, -94, 6, 9), back: boxPath(4, -66, 20, 6) + boxPath(4, -54, 20, 6) + boxPath(11, -61, 6, 8), dark: 'M10 -30L3 -44H482L470 -30Z',
  },
  grandeur: {
    name: '그랜저', maker: '현대', L: 504, H: 146, axle: [118, 407], floor: 26, mirror: [332, -104], R: 37, color: '#2F3E55', spokes: 10,
    body: ['M12 -26Q0 -36 3 -62L5 -90Q8 -100 26 -102L72 -107Q120 -134 172 -143Q232 -149 286 -140Q332 -126 376 -99Q450 -91 488 -75Q504 -66 503 -44Q502 -28 492 -26Z'],
    glass: ['M92 -106Q116 -122 138 -129L136 -104Z', 'M144 -104L147 -131Q186 -138 226 -137L230 -101Z', 'M239 -101L235 -137Q290 -132 346 -98Z'],
    lines: 'M140 -102Q146 -78 160 -56L168 -28M234 -100L238 -28M352 -97Q360 -66 346 -28M160 -88H184M258 -86H282M8 -70H60', front: 'M462 -86L492 -72L492 -66L458 -80Z', back: 'M4 -90L40 -94V-87L4 -83Z',
  },
  staria: {
    name: '스타리아', maker: '현대', L: 525, H: 199, axle: [108, 436], floor: 32, mirror: [420, -108], R: 38, color: '#F4C64B', spokes: 10,
    body: ['M12 -32Q3 -40 3 -72L6 -156Q12 -190 42 -196Q140 -201 250 -198Q330 -196 372 -178Q440 -142 490 -98Q522 -70 524 -48Q524 -32 512 -32Z'],
    glass: ['M22 -106L26 -164Q30 -180 50 -182L118 -185V-104Z', 'M127 -104V-185L252 -184V-102Z', 'M261 -102V-184Q310 -182 338 -172L348 -100Z', 'M357 -100L347 -168Q400 -140 442 -102Z'],
    lines: 'M122 -102V-78M256 -100V-34M352 -98L372 -72L376 -34M126 -90H256M264 -88H286', front: 'M462 -108L486 -98L508 -72L502 -70L482 -92L460 -102Z', back: boxPath(6, -150, 9, 62),
  },
  porter: {
    name: '포터', maker: '현대', L: 512, H: 197, axle: [129, 393], floor: 36, mirror: [462, -134], R: 32, color: '#4C86D9', spokes: 6,
    body: ['M322 -36L320 -184Q322 -196 342 -197L438 -195Q458 -193 466 -178L492 -112Q508 -102 511 -78L512 -46Q510 -36 500 -36Z', 'M2 -78L2 -116L314 -116L314 -78Z', 'M24 -56L24 -78L322 -78L322 -56Z'],
    glass: ['M334 -122V-178H358V-122Z', 'M368 -122V-180L444 -178L468 -118Z'],
    lines: 'M363 -186V-122L366 -74M472 -116L468 -84L436 -72M80 -116V-78M158 -116V-78M236 -116V-78M308 -116V-168H318M374 -104H392', front: 'M484 -100L502 -92L504 -74L486 -78Z', back: boxPath(4, -74, 16, 9), dark: 'M24 -56V-78H322V-56Z',
  },
  bus: {
    name: '유니버스 버스', maker: '현대', L: 1202, H: 353, axle: [315, 927], floor: 38, mirror: [1182, -262], R: 52, color: '#4DB6AC', spokes: 8,
    body: ['M24 -38Q6 -50 6 -110L8 -312Q12 -346 50 -349L1118 -352Q1162 -350 1174 -322L1198 -196Q1202 -120 1200 -62Q1198 -38 1180 -38Z'],
    glass: ['M40 -200V-312H190V-200Z', 'M204 -200V-312H354V-200Z', 'M368 -200V-312H518V-200Z', 'M532 -200V-312H682V-200Z', 'M696 -200V-312H846V-200Z', 'M860 -200V-312H1010V-200Z', 'M1030 -60V-312H1112V-60Z', 'M1130 -186V-316H1158L1182 -186Z'],
    lines: 'M8 -178H1022M30 -70H250M390 -70H850M400 -150H520V-84H400ZM540 -150H660V-84H540ZM680 -150H800V-84H680ZM1071 -60V-312', front: 'M1160 -130L1196 -136L1197 -96L1166 -100Z', back: boxPath(10, -160, 14, 60),
  },
};
export const CAR_IDS = Object.keys(CARS);
export const fullName = (id: string) => `${CARS[id].maker} ${CARS[id].name}`;
/** 고른 차부터 차례로 n대 */
export const from = (id: string, n: number) => Array.from({length: n}, (_, i) => CAR_IDS[(CAR_IDS.indexOf(id) + i) % CAR_IDS.length]);

export function wheel(R: number, spokes: number, color: boolean, sw: number) {
  let s = shape(ellPath(0, 0, R), color ? '#3A3F47' : '#fff', sw) + shape(ellPath(0, 0, R * 0.66), color ? '#DDE2E8' : '#fff', sw);
  for (let i = 0; i < spokes; i++) { const a = (i / spokes) * 2 * Math.PI, p = polar(0, 0, R * 0.2, a), q = polar(0, 0, R * 0.62, a); s += stroke(`M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`, color ? sw * 1.6 : sw); }
  return s + shape(ellPath(0, 0, R * 0.18), color ? '#8B93A0' : '#fff', sw);
}
/** 유리, 문 선, 등, 거울, 바퀴. t는 선 굵기(cm)예요 */
function details(id: string, color: boolean, t: number, wheels: boolean) {
  const c = CARS[id], a = c.R * 1.17, y = -c.floor, h = Math.sqrt(a * a - (c.R - c.floor) ** 2), big = id === 'bus' ? 1.9 : 1;
  // 바퀴 덮개는 차 바닥에서 끝나요
  const arch = (x: number) => c.square ? poly([[x - a, y], [x - a, -c.R - a * 0.45], [x - a * 0.6, -c.R - a * 0.98], [x + a * 0.6, -c.R - a * 0.98], [x + a, -c.R - a * 0.45], [x + a, y]])
    : `M${f(x - h)} ${y}A${f(a)} ${f(a)} 0 1 1 ${f(x + h)} ${y}Z`;
  let b = c.dark && color ? shape(c.dark, '#4A5058', t) : '';
  b += c.glass.map(d => shape(d, color ? '#CDE8F5' : '#fff', t * 0.9)).join('') + stroke(c.lines, t * 0.8);
  b += shape(c.front, color ? '#FFF3B8' : '#fff', t * 0.8) + shape(c.back, color ? '#D93A32' : '#fff', t * 0.8);
  b += shape(ellPath(c.mirror[0], c.mirror[1], 9 * big, 6 * big), !color ? '#fff' : id === 'porter' || id === 'bus' ? '#4A5058' : c.color, t * 0.8);
  if (wheels) b += c.axle.map(x => shape(arch(x), color ? '#2C3036' : '#fff', t) + `<g transform="translate(${x} ${-c.R})">${wheel(c.R, c.spokes, color, t)}</g>`).join('');
  return b;
}
const bodies = (id: string, color: boolean, t: number) => CARS[id].body.map((d, i) => shape(d, !color ? '#fff' : i && id === 'porter' ? '#DCE2EA' : CARS[id].color, t)).join('');
/** 폭이 w mm인 자동차. 왼쪽 아래(땅)가 0,0이에요. wheels가 false면 바퀴 자리만 비워 둬요 */
export function car(id: string, w: number, {color = true, sw = 0.5, wheels = true} = {}) {
  const s = w / CARS[id].L, t = sw / s;
  return at(0, 0, bodies(id, color, t) + details(id, color, t, wheels), s);
}

/** M L Q Z 길에서 점을 뽑아요 */
export function points(d: string): Pt[] {
  const out: Pt[] = [];
  for (const [, k, a] of d.matchAll(/([MLQHV])([^MLQHVZ]*)/g)) {
    const n = a.trim().split(/[ ,]+/).map(Number), l = out[out.length - 1];
    if (k === 'Q') for (let i = 1; i <= 12; i++) { const t = i / 12, u = 1 - t; out.push([u * u * l[0] + 2 * u * t * n[0] + t * t * n[2], u * u * l[1] + 2 * u * t * n[1] + t * t * n[3]]); }
    else if (k === 'H') out.push([n[0], l[1]]); else if (k === 'V') out.push([l[0], n[0]]); else out.push([n[0], n[1]]);
  }
  return out;
}
const base = (c: Car) => boxPath(c.axle[0], -46, c.axle[1] - c.axle[0], 46);
/** 자동차에서 m mm 떨어진 부드러운 자르는 선. 차보다 먼저 그려요 */
export function outline(id: string, w: number, m: number, sw = 1.1) {
  const c = CARS[id], s = w / c.L, all = c.body.join('') + base(c) + c.axle.map(x => ellPath(x, -c.R, c.R)).join('');
  const l = (n: number, col: string) => shape(all, col, n / s, col);
  return at(0, 0, l(2 * m + sw, INK) + l(2 * m - sw, '#fff'), s);
}
/** 자동차를 감싸는 각진 모양 (곧은 선 여섯 개). 폭 w mm, 여유 m mm */
export function angular(id: string, w: number, m: number): Pt[] {
  const c = CARS[id], s = w / c.L, p: Pt[] = [...c.body.flatMap(points), ...c.axle.flatMap(x => [[x - c.R, -c.R], [x, 0], [x + c.R, -c.R]] as Pt[])].map(([x, y]) => [x * s, y * s]);
  const far = (nx: number, ny: number) => Math.max(...p.map(([x, y]) => x * nx + y * ny)) + m;
  const R = far(1, 0), L = -far(-1, 0), T = -far(0, -1), B = far(0, 1);
  // 앞뒤 위쪽 모서리에서 가장 많이 덜어 내는 빗금을 찾아요
  const slant = (dir: 1 | -1) => {
    const X = dir > 0 ? R : L; let best = {area: 0, a: [X, T] as Pt, b: [X, T] as Pt};
    for (let deg = 15; deg <= 75; deg++) {
      const a = (deg * Math.PI) / 180, nx = dir * Math.sin(a), ny = -Math.cos(a), h = far(nx, ny);
      const x = (h - ny * T) / nx, y = (h - nx * X) / ny, dx = Math.abs(X - x), dy = y - T;
      if (x < L || x > R || y > B - 8 || dy < 0) continue;
      if (dx * dy > best.area) best = {area: dx * dy, a: [x, T], b: [X, y]};
    }
    return best;
  };
  const F = slant(1), K = slant(-1);
  return [[L, B], K.b, K.a, F.a, F.b, [R, B]];
}
/** 핸들과 표지판: 동그라미 자르기 연습용 */
export const steering = (R: number, color: boolean, sw = 0.6) => shape(ellPath(0, 0, R), color ? '#4A5058' : '#fff', sw) + shape(ellPath(0, 0, R * 0.78), '#fff', sw)
  + shape(poly([[-R * 0.77, -R * 0.12], [R * 0.77, -R * 0.12], [R * 0.76, R * 0.14], [R * 0.2, R * 0.24], [R * 0.13, R * 0.77], [-R * 0.13, R * 0.77], [-R * 0.2, R * 0.24], [-R * 0.76, R * 0.14]]), color ? '#4A5058' : '#fff', sw) + shape(ellPath(0, R * 0.02, R * 0.24), color ? '#8B93A0' : '#fff', sw) + dot(0, R * 0.02, R * 0.06);

/* ───────── 입체 자동차 ───────── */
/** 실제 차의 폭(cm) */
const WIDE: Record<string, number> = {modely: 192, modelx: 200, cyber: 203, casper: 160, ioniq5: 189, santafe: 190, grandeur: 188, staria: 200, porter: 174, bus: 250};
/** 접을 수 있게 곧은 선으로 바꾼 옆모습. 뒤 바닥에서 지붕을 지나 앞 바닥까지의 꼭짓점(cm)이에요 */
export function profile(id: string): Pt[] {
  const c = CARS[id];
  if (id === 'porter') return [[2, -36], [2, -116], [316, -116], [321, -194], [446, -195], [466, -178], [492, -112], [511, -84], [511, -36]];
  if (id === 'bus') return [[10, -38], [6, -340], [1126, -352], [1172, -308], [1201, -176], [1198, -38]];
  const slim = (p: Pt[], eps: number): Pt[] => {
    const [a, b] = [p[0], p[p.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let far = 0, k = 0;
    p.forEach((q, i) => { const d = Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / L; if (d > far) { far = d; k = i; } });
    return far > eps && k ? [...slim(p.slice(0, k + 1), eps).slice(0, -1), ...slim(p.slice(k), eps)] : [a, b];
  };
  const raw = points(c.body[0]), p = slim(raw, c.L * 0.012).map(q => [...q] as Pt), min = c.L * 0.06;
  p[0][1] = p[p.length - 1][1] = -c.floor;
  // 너무 짧아서 접기 어려운 변은 이웃 점과 합쳐요
  for (let i = 1; i < p.length; i++) if (Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) < min) { p.splice(i === p.length - 1 ? i - 1 : i === 1 ? 1 : i, 1); i = 0; }
  return p;
}
const seg = (p: Pt[]) => p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
/** 옆면 두 장과 접는 띠가 종이에 다 들어가는 크기 */
export function size3d(id: string) {
  const c = CARS[id], up = seg(profile(id)).reduce((a, b) => a + b, 0), s = Math.min(150 / c.L, 226 / up, 84 / c.H);
  return {s, up: up * s, W: WIDE[id] * s, floor: (profile(id).at(-1)![0] - profile(id)[0][0]) * s};
}
/** 옆면의 바깥 선. 차 바닥 아래로 바퀴가 나와요 */
export function sidePath(id: string) {
  const c = CARS[id], p = profile(id), y = -c.floor, h = Math.sqrt(c.R ** 2 - (c.R - c.floor) ** 2), arc = (x: number) => `H${f(x + h)}A${c.R} ${c.R} 0 ${c.floor > c.R ? 1 : 0} 1 ${f(x - h)} ${y}`;
  return poly(p, false) + arc(c.axle[1]) + arc(c.axle[0]) + 'Z';
}
export function side3d(id: string, s: number, color: boolean, sw = 0.5, edge = 0.9) {
  const c = CARS[id], t = sw / s, clip = newId('side'), d = sidePath(id);
  return at(0, 0, `<clipPath id="${clip}"><path d="${d}"/></clipPath><g clip-path="url(#${clip})">` + shape(poly(profile(id)), !color ? '#fff' : id === 'porter' ? '#4A5058' : c.color, t)
    + (id === 'porter' ? bodies(id, color, t) : '') + details(id, color, t, true) + '</g>' + stroke(d, edge / s), s);
}
/** 등이 달린 높이 */
const mid = (d: string) => { if (/[Ah]/.test(d)) return +d.match(/^M[-\d.]+ (-?[\d.]+)/)![1]; const y = points(d).map(q => q[1]); return (Math.min(...y) + Math.max(...y)) / 2; };
/** 접는 띠의 칸마다 창문, 등, 번호판을 그려요. 폭 W, 길이 h인 칸의 왼쪽 위가 0,0이고 위쪽이 차 앞이에요 */
function panel(id: string, a: Pt, b: Pt, W: number, h: number, color: boolean, sw: number, last: 'front' | 'back' | '') {
  const c = CARS[id], steep = Math.abs(b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), m = (a[1] + b[1]) / 2, belt = Math.max(...points(c.glass[0]).map(q => q[1]));
  const bed = id === 'porter' && b[0] <= 316, has = (y: number) => y >= Math.min(a[1], b[1]) && y <= Math.max(a[1], b[1]), front = b[1] > a[1];
  let s = shape(boxPath(0, 0, W, h), !color ? '#fff' : bed ? '#DCE2EA' : c.color, 0, 'none');
  const lit = has(mid(front ? c.front : c.back));
  if (steep > 0.2 && m < belt + 4 && h > 11 && !(front && lit)) { const i = Math.min(4, h * 0.16), [u, v] = front ? [0.09, 0.15] : [0.15, 0.09]; s += shape(poly([[W * u, i], [W * (1 - u), i], [W * (1 - v), h - i], [W * v, h - i]]), color ? '#CDE8F5' : '#fff', sw); }
  const lamp = (col: string) => [0.05, 0.75].map(x => shape(boxPath(W * x, h * 0.25, W * 0.2, Math.min(6, h * 0.5)), color ? col : '#fff', sw)).join('');
  if (lit) s += lamp(front ? '#FFF3B8' : '#D93A32');
  if (last && h > 7) s += shape(boxPath(W * 0.32, h - Math.min(9, h - 1.5), W * 0.36, Math.min(7, h - 3)), '#fff', sw);
  return s;
}
/** 접는 띠: 앞·지붕·뒤를 한 번에 감싸요. 칸의 길이는 옆면의 변과 똑같아요 */
export function strip3d(id: string, color: boolean) {
  const {s, W} = size3d(id), p = profile(id), l = seg(p).map(x => x * s), T = 7, n = l.length;
  let y = 0, out = '', tabs = '', lines = '', folds = '';
  for (let i = n - 1; i >= 0; i--) {
    const h = l[i], k = Math.min(2.6, h * 0.25);
    out += at(0, y, panel(id, p[i], p[i + 1], W, h, color, 0.5, i === n - 1 ? 'front' : i === 0 ? 'back' : ''));
    for (const [x, d] of [[0, -1], [W, 1]] as const) { const q: Pt[] = [[x, y], [x + d * T, y + k], [x + d * T, y + h - k], [x, y + h]]; tabs += glue(poly(q)); lines += poly(q, false); }
    if (i < n - 1) folds += `M0 ${f(y)}H${f(W)}`;
    y += h;
  }
  return out + tabs + cut(lines + `M0 0H${f(W)}M0 ${f(y)}H${f(W)}`) + fold(folds + `M0 0V${f(y)}M${f(W)} 0V${f(y)}`);
}
/** 바닥: 네 둘레가 모두 풀칠 칸이에요 */
export function floor3d(id: string) {
  const {W, floor: L} = size3d(id), T = 7, k = 3;
  const q: Pt[][] = [[[0, 0], [k, -T], [W - k, -T], [W, 0]], [[W, 0], [W + T, k], [W + T, L - k], [W, L]], [[W, L], [W - k, L + T], [k, L + T], [0, L]], [[0, L], [-T, L - k], [-T, k], [0, 0]]];
  return q.map(x => glue(poly(x))).join('') + cut(q.map(x => poly(x, false)).join('')) + fold(boxPath(0, 0, W, L));
}
/** 다 만든 모습을 비스듬히 본 그림. near를 끄면 안쪽이 보여요 */
export function car3d(id: string, w: number, {color = true, near = true, upto = 99} = {}) {
  const c = CARS[id], s = w / c.L, p = profile(id), dx = WIDE[id] * 0.42, dy = -WIDE[id] * 0.3, t = 0.5 / s, off = ([x, y]: Pt): Pt => [x + dx, y + dy];
  const quad = (i: number) => {
    const [a, b] = [p[i], p[i + 1]], out = (b[1] - a[1]) * dx - (b[0] - a[0]) * dy > 0, bed = id === 'porter' && b[0] <= 316;
    if (near && !out) return '';
    if (!near) return shape(poly([a, b, off(b), off(a)]), out ? (bed ? '#EEF1F5' : c.color) : '#F6F7F9', t);
    const g = (u: number, v: number): Pt => [a[0] + (b[0] - a[0]) * u + dx * v, a[1] + (b[1] - a[1]) * u + dy * v];
    const steep = Math.abs(b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), belt = Math.max(...points(c.glass[0]).map(q => q[1])), win = steep > 0.2 && (a[1] + b[1]) / 2 < belt + 4 && Math.hypot(b[0] - a[0], b[1] - a[1]) > c.L * 0.075 && !(b[1] > a[1] && mid(c.front) >= a[1] && mid(c.front) <= b[1]);
    const lamp = b[1] > a[1] && mid(c.front) >= a[1] && mid(c.front) <= b[1];
    return shape(poly([a, b, off(b), off(a)]), !color ? '#F1F3F6' : bed ? '#EEF1F5' : c.color, t) + (color ? `<path d="${poly([a, b, off(b), off(a)])}" fill="#fff" opacity=".18"/>` : '')
      + (win ? shape(poly([g(0.14, 0.12), g(0.86, 0.12), g(0.86, 0.88), g(0.14, 0.88)]), color ? '#CDE8F5' : '#fff', t) : '')
      + (lamp ? [0.06, 0.72].map(v => shape(poly([g(0.25, v), g(0.7, v), g(0.7, v + 0.22), g(0.25, v + 0.22)]), color ? '#FFF3B8' : '#fff', t * 0.8)).join('') : '');
  };
  const order = p.slice(1).map((_, i) => i).filter(i => i < upto);
  const up = (i: number) => +((p[i + 1][1] - p[i][1]) * dx - (p[i + 1][0] - p[i][0]) * dy > 0);
  // 안쪽을 보여 줄 때는 먼 옆면 → 안쪽이 보이는 칸 → 바깥이 보이는 칸 순서로 겹쳐요
  const far = near ? '' : g2(dx, dy, shape(sidePath(id), '#fff', t));
  order.reverse(); if (!near) order.sort((i, j) => up(i) - up(j));
  return at(0, 0, far + order.map(quad).join(''), s) + (near ? side3d(id, s, color, 0.45, 0.7) : '');
}
const g2 = (x: number, y: number, inner: string) => `<g transform="translate(${f(x)} ${f(y)})">${inner}</g>`;
