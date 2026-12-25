// 표현의 기초와 감상: 자화상과 표정, 투시로 그리기, 빛과 그림자, 숨은 무늬와 얼굴 찾기, 우리 반 전시회
import {animal} from './animals.ts';
import {mini, star, tree} from './craft.ts';
import {C, GUIDE, INK, at, boxPath, crayon, cut, dot, ellPath, f, fold, g, label, legend, newId, poly, shape, stroke, type Activity, type Pt} from './lib.ts';

const left = (x: number, y: number, t: string, size = 5) => label(x, y, t, size, {anchor: 'start'});
const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});
const rule = (x: number, y: number, w: number) => stroke(`M${f(x)} ${f(y)}h${f(w)}`, 0.35, '#AEB6C2');
const clip = (d: string, inner: string) => { const u = newId('st'); return `<clipPath id="${u}"><path d="${d}"/></clipPath><g clip-path="url(#${u})">${inner}</g>`; };
const flip = (s: string) => g('scale(-1 1)', s);
const say = (x: number, y: number, w: number, h: number, t: string, size = 5) => shape(`M${x} ${y}h${w}v${h}h${-w + 14}l-6 6v-6h-8Z`, '#fff', 0.7) + label(x + w / 2, y + h / 2 + size * 0.36, t, size);

/* ───────── 자화상과 표정 ───────── */
// 얼굴 상자는 머리 꼭대기 y=0, 턱 y=160, 너비 110. 눈은 가운데(80), 코끝은 눈과 턱의 가운데(120)
export const FACE_H = 160, EYE_Y = 80, NOSE_Y = 120, MOUTH_Y = 133, FACE_W = 110;
const HEAD = `M0 0C36 0 55 26 55 66C55 116 32 160 0 160C-32 160 -55 116 -55 66C-55 26 -36 0 0 0Z`;
const EAR = 'M53 78C66 70 68 90 63 104C60 116 52 118 49 112';
const eye = (x: number, c: boolean, sw = 1) => at(x, EYE_Y, shape('M-11 1Q0 -13 11 1Q0 9 -11 1Z', '#fff', sw) + shape(ellPath(0, -1, 5.4), c ? '#5B4034' : INK, 0) + dot(-1.7, -3, 1.7, '#fff'));
const NOSE = 'M-3 88Q-6 108 -10 114Q-8 121 0 120Q8 121 10 114', LIP = 'M-19 130Q-7 129 0 132Q7 129 19 130Q0 151 -19 130ZM-19 130Q0 143 19 130';
type Mood = {name: string; brow: string; mouth: string; eye?: string};
/** 표정은 눈썹(왼쪽)과 입으로 정해요. 작은 얼굴의 원점은 얼굴 가운데 */
const MOODS: Mood[] = [
  {name: '기쁨', brow: 'M-13 -9Q-8 -13 -4 -10', mouth: 'M-9 6Q0 17 9 6Z', eye: 'M-11 -2Q-8 -6 -5 -2'}, {name: '슬픔', brow: 'M-13 -7L-4 -11', mouth: 'M-7 12Q0 5 7 12'},
  {name: '화남', brow: 'M-13 -12L-4 -7', mouth: 'M-8 11Q0 6 8 11'}, {name: '놀람', brow: 'M-13 -13Q-8 -17 -4 -13', mouth: ellPath(0, 10, 4, 5.4)},
  {name: '졸림', brow: 'M-13 -8H-4', mouth: ellPath(0, 10, 3, 2.4), eye: 'M-11 -3Q-8 0 -5 -3'}, {name: '수줍음', brow: 'M-13 -9Q-8 -11 -4 -9', mouth: 'M-4 9Q0 12 4 9', eye: 'M-11 -1H-5'},
];
const smallFace = (m: Mood | null, r = 20, c = false) => g(`scale(${f(r / 20)})`, shape(ellPath(0, 0, 18, 21), c ? '#FFD9B0' : '#fff', 0.8) + (m ? stroke(m.brow, 1.3) + flip(stroke(m.brow, 1.3)) + (m.eye ? stroke(m.eye, 1.1) + flip(stroke(m.eye, 1.1)) : dot(-8, -2, 1.7) + dot(8, -2, 1.7)) + shape(m.mouth, c && m.name === '기쁨' ? C.red : 'none', 1.1) + (c && m.name === '수줍음' ? shape(ellPath(-11, 5, 3.4, 2.2), '#F9A08F', 0, 'none') + shape(ellPath(11, 5, 3.4, 2.2), '#F9A08F', 0, 'none') : '') : dot(-8, -2, 1.4) + dot(8, -2, 1.4)));
/** 단계 1 얼굴, 2 도움 선, 3 눈코입, 4 머리카락과 색 */
function portrait(step: number) {
  const c = step >= 4, skin = c ? '#FFD9B0' : '#fff', hair = '#4A3628';
  return (c ? shape('M-60 70C-68 -26 68 -26 60 70L68 136Q50 150 34 138L46 60H-46L-34 138Q-50 150 -68 136Z', hair, 1) + shape('M-16 150V176H16V150Z', skin, 1) + shape('M-62 206Q-58 178 -16 172Q0 184 16 172Q58 178 62 206Z', C.teal, 1) : '')
    + shape(EAR, skin, 1) + flip(shape(EAR, skin, 1)) + shape(HEAD, skin, 1.2)
    + (step === 2 || step === 3 ? stroke(`M0 -6V166M-62 ${EYE_Y}H62M-40 ${NOSE_Y}H40`, 0.8, C.red, 'stroke-dasharray="4 3"') : '')
    + (step >= 3 ? eye(-24, c) + eye(24, c) + stroke('M-37 66Q-25 58 -12 64', 2, c ? hair : INK) + flip(stroke('M-37 66Q-25 58 -12 64', 2, c ? hair : INK)) + stroke(NOSE, 1.2) + shape(LIP, c ? '#E98A84' : '#fff', 1) : '')
    + (c ? shape(ellPath(-34, 106, 8, 5), '#F9B49F', 0, 'none') + shape(ellPath(34, 106, 8, 5), '#F9B49F', 0, 'none') + shape('M-55 66C-58 -14 58 -14 55 66Q40 50 22 30Q-10 56 -55 66Z', hair, 1) : '');
}
const guideLines = () => stroke(`M0 -4V${FACE_H + 4}M-62 ${EYE_Y}H62M-46 ${NOSE_Y}H46`, 0.5, '#8B93A0', 'stroke-dasharray="3 2.4"') + [-55, -33, -11, 11, 33, 55].map(x => stroke(`M${x} ${EYE_Y - 4}v8`, 0.5, '#8B93A0')).join('');

/* ───────── 투시로 그리기 ───────── */
/** 앞면 네모에서 소실점 쪽으로 t만큼 들어간 상자. t는 0(앞면)에서 1(소실점) */
const toward = (p: Pt, v: Pt, t: number): Pt => [p[0] + (v[0] - p[0]) * t, p[1] + (v[1] - p[1]) * t];
export function box3(x: number, y: number, w: number, h: number, v: Pt, t: number, c?: [string, string, string], sw = 0.8) {
  const F: Pt[] = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], B = F.map(p => toward(p, v, t)), side = (i: number, j: number, col: string) => shape(poly([F[i], F[j], B[j], B[i]]), col, sw);
  const [a, b, d] = c ?? ['#fff', '#fff', '#fff'];
  return (y > v[1] ? side(0, 1, d) : '') + (y + h < v[1] ? side(3, 2, d) : '') + (x > v[0] ? side(0, 3, b) : '') + (x + w < v[0] ? side(1, 2, b) : '') + shape(poly(F), a, sw);
}
const rays = (p: Pt[], v: Pt, t = 0.82) => stroke(p.map(q => { const e = toward(q, v, t); return `M${f(q[0])} ${f(q[1])}L${f(e[0])} ${f(e[1])}`; }).join(''), 0.4, '#8B93A0', 'stroke-dasharray="2.4 2"');
type View = {name: string; tip: string; start: (help: boolean) => string; done: () => string};
const V: Pt = [95, 92];
const horizon = (y = V[1]) => stroke(`M0 ${y}H190`, 0.6, C.blue) + shape(ellPath(V[0], y, 2), C.red, 0) + label(V[0], y - 5, '소실점', 4.4, {fill: C.red}) + label(39, y - 2.6, '눈높이 선', 4.2, {fill: C.blue, anchor: 'start', weight: 500});
const BLOCK: [number, number, number, number, number, [string, string, string]][] = [[0, 34, 34, 130, 0.42, ['#F6C89A', '#D99E6A', '#F9E1C6']], [150, 14, 40, 150, 0.42, ['#A9CDF0', '#7BA6D6', '#D6E8F8']]];
const VIEWS: Record<string, View> = {
  street: {name: '길과 건물', tip: '건물의 모서리에서 소실점으로 선을 긋고, 뒤쪽 세로선을 그어 건물을 만들어요.',
    start: help => horizon() + stroke(`M40 200L${V[0] - 1.5} ${V[1] + 2}M150 200L${V[0] + 1.5} ${V[1] + 2}`, 0.9) + BLOCK.map(([x, y, w, h]) => (help ? rays(x < 95 ? [[x + w, y], [x + w, y + h]] : [[x, y], [x, y + h]], V) : '') + shape(boxPath(x, y, w, h), '#fff', 1)).join(''),
    done: () => shape(boxPath(0, 0, 190, 92), '#D6EEFA', 0) + shape(boxPath(0, 92, 190, 108), '#CFE6BD', 0) + shape(`M40 200L95 92L150 200Z`, '#8B93A0', 0.8) + [0, 0.35, 0.6, 0.77].map(t => shape(poly([toward([93, 200], V, t), toward([97, 200], V, t), toward([97, 200], V, t + 0.13), toward([93, 200], V, t + 0.13)]), '#fff', 0)).join('')
      + [0.86, 0.72, 0.5].map(t => { const p = toward([32, 176], V, t), q = toward([158, 176], V, t), s = (1 - t) * 1.9; return at(p[0], p[1], tree(true), s) + at(q[0], q[1], tree(true), s); }).join('') + BLOCK.map(([x, y, w, h, t, c]) => box3(x, y, w, h, V, t, c, 0.9)).join('')
      + [0, 1, 2, 3].flatMap(j => [[6, 46 + j * 27, 9, 14], [20, 46 + j * 27, 9, 14], [156, 26 + j * 32, 11, 17], [173, 26 + j * 32, 11, 17]]).map(([x, y, w, h]) => shape(boxPath(x, y, w, h), '#FFF6DD', 0.6)).join('')},
  room: {name: '내 방', tip: '벽과 바닥이 만나는 선이 모두 소실점을 향해요. 창문, 문, 침대도 같은 방향으로 그려요.',
    start: help => stroke(boxPath(0, 0, 190, 200), 1) + stroke(boxPath(57, 60, 76, 80), 0.9) + stroke('M0 0L57 60M190 0L133 60M0 200L57 140M190 200L133 140', 0.9) + shape(ellPath(95, 100, 1.8), C.red, 0) + label(95, 95, '소실점', 4.4, {fill: C.red}) + (help ? rays([[0, 50], [0, 150], [190, 50], [190, 150], [48, 200], [95, 200], [142, 200]], [95, 100], 0.4) : ''),
    done: () => { const v: Pt = [95, 100], q = (x: number, y1: number, y2: number, t1: number, t2: number, c: string) => shape(poly([toward([x, y1], v, t1), toward([x, y1], v, t2), toward([x, y2], v, t2), toward([x, y2], v, t1)]), c, 0.8); return shape(poly([[0, 0], [190, 0], [133, 60], [57, 60]]), '#FBFBF7', 0.8) + shape(poly([[0, 0], [57, 60], [57, 140], [0, 200]]), '#FBE3C4', 0.8) + shape(poly([[190, 0], [133, 60], [133, 140], [190, 200]]), '#F3D2A6', 0.8) + shape(poly([[0, 200], [57, 140], [133, 140], [190, 200]]), '#D9A066', 0.8) + shape(boxPath(57, 60, 76, 80), '#FFF0D8', 0.8)
      + [38, 76, 114, 152].map(x => stroke(`M${x} 200L${toward([x, 200], v, 0.6).map(f).join(' ')}`, 0.6, '#A8733F')).join('') + shape(boxPath(74, 74, 42, 34), '#BFE3F7', 0.9) + stroke('M95 74V108M74 91H116', 0.9) + q(0, 36, 200, 0.14, 0.4, '#8FB6D9') + dot(33, 112, 1.6) + q(190, 60, 120, 0.12, 0.46, '#fff') + at(169, 98, shape(star(8), C.yellow, 0.6)) + box3(112, 158, 62, 26, v, 0.32, [C.teal, '#2C8C83', '#7FD0C8'], 0.9); }},
  gift: {name: '떠 있는 상자', tip: '눈높이 선보다 위에 있는 상자는 밑면이, 아래에 있는 상자는 윗면이 보여요.',
    start: help => { const b: [number, number, number, number][] = [[14, 20, 38, 34], [138, 26, 36, 36], [22, 140, 42, 38], [126, 146, 44, 34], [80, 158, 26, 26]]; return horizon() + b.map(([x, y, w, h]) => { const r = x + w < V[0] ? x + w : x, a: Pt[] = y > V[1] ? [[x, y], [x + w, y], [r, y + h]] : [[x, y + h], [x + w, y + h], [r, y]]; return (help ? rays(a, V, 0.6) : '') + shape(boxPath(x, y, w, h), '#fff', 1); }).join(''); },
    done: () => shape(boxPath(0, 0, 190, 200), '#EAF4FB', 0) + stroke('M0 92H190', 0.6, C.blue) + ([[14, 20, 38, 34, [C.red, '#B93A31', '#8E2B25']], [138, 26, 36, 36, [C.yellow, '#D9A92E', '#B3861B']], [22, 140, 42, 38, [C.green, '#3D8A50', '#A5DDB0']], [126, 146, 44, 34, [C.purple, '#7350AB', '#CDB6EE']], [80, 158, 26, 26, [C.orange, '#C9721F', '#FFD09A']]] as [number, number, number, number, [string, string, string]][]).map(([x, y, w, h, c]) => box3(x, y, w, h, V, 0.36, c, 0.9)).join('')},
};

/* ───────── 빛과 그림자 ───────── */
const TONE = ['#FFFFFF', '#D5D8DC', '#A3A8AF', '#6C727B', '#2F333A'];
/** 빛이 왼쪽 위에서 오는 그림. 오른쪽 위는 뒤집어서 써요 */
function solid(kind: 'ball' | 'can' | 'cube', shade: boolean, sw = 0.8) {
  const u = newId('gr'), stops = (a: [number, string][]) => a.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');
  if (kind === 'ball') return (shade ? `<ellipse cx="13" cy="24" rx="30" ry="6" fill="#8B9099"/>` : stroke(ellPath(13, 24, 30, 6), 0.4, '#8B93A0', 'stroke-dasharray="2 1.6"')) + (shade ? `<radialGradient id="${u}" cx=".33" cy=".3" r=".78">${stops([[0, TONE[0]], [0.3, TONE[1]], [0.62, TONE[2]], [0.86, TONE[3]], [1, '#8F949C']])}</radialGradient>` : '') + shape(ellPath(0, 0, 24), shade ? `url(#${u})` : '#fff', sw) + (shade ? '' : stroke('M15.5 -18.500C14 2 2 14 -18.5 15.5', 0.4, '#8B93A0', 'stroke-dasharray="2 1.6"') + stroke(ellPath(-9, -10, 5, 4, -40), 0.4, '#8B93A0', 'stroke-dasharray="2 1.6"'));
  if (kind === 'can') { const body = 'M-17 -20V20A17 5 0 0 0 17 20V-20'; return (shade ? shape('M0 25L52 18L46 10L17 14V20A17 5 0 0 1 0 25Z', '#8B9099', 0, 'none') : stroke('M0 25L52 18L46 10L17 14', 0.4, '#8B93A0', 'stroke-dasharray="2 1.6"')) + (shade ? `<linearGradient id="${u}">${stops([[0, TONE[1]], [0.22, TONE[0]], [0.5, TONE[2]], [0.82, TONE[3]], [1, TONE[2]]])}</linearGradient>` : '') + shape(body, shade ? `url(#${u})` : '#fff', sw) + shape(ellPath(0, -20, 17, 5), shade ? TONE[1] : '#fff', sw) + (shade ? '' : stroke('M-9 -14V23M4 -14V24M12 -15V22', 0.4, '#8B93A0', 'stroke-dasharray="2 1.6"')); }
  return (shade ? shape('M4 26L44 18L38 8L20 10V18Z', '#8B9099', 0, 'none') : stroke('M4 26L44 18L38 8L20 10', 0.4, '#8B93A0', 'stroke-dasharray="2 1.6"')) + shape('M-20 -12L4 -6V26L-20 18Z', shade ? TONE[1] : '#fff', sw) + shape('M4 -6L22 -14V16L4 26Z', shade ? TONE[3] : '#fff', sw) + shape('M-20 -12L0 -19L22 -14L4 -6Z', shade ? TONE[0] : '#fff', sw);
}
const lamp = (x: number, y: number, m: boolean) => at(x, y, g(m ? 'scale(-1 1)' : '', shape(ellPath(0, 0, 6), C.yellow, 0.7) + stroke('M7 5L16 12M4 8L9 17M9 1L19 4', 1, C.orange)));
/** 연필 선을 겹쳐 만든 다섯 단계 */
const hatch = (n: number, w: number, h: number) => clip(boxPath(0, 0, w, h), Array.from({length: n}, (_, q) => `<g transform="translate(${w / 2} ${h / 2}) rotate(${[45, -45, 0, 90][q]})">${stroke(Array.from({length: 40}, (_, i) => `M-60 ${f((i - 20) * (2.2 - n * 0.2))}H60`).join(''), 0.35, '#4A4F58')}</g>`).join(''));

/* ───────── 숨은 무늬와 얼굴 찾기 ───────── */
const LEAF = 'M0 34C-24 22 -26 -10 0 -34C26 -10 24 22 0 34Z', VEIN = 'M0 42V-32M0 22L-14 10M0 22L14 10M0 8L-16 -5M0 8L16 -5M0 -7L-13 -18M0 -7L13 -18M0 -19L-6 -25M0 -19L6 -25';
const rubLeaf = (v: string) => { const lines = stroke(Array.from({length: 70}, (_, i) => `M-60 ${f(-60 + i * 1.75)}L60 ${f(-84 + i * 1.75)}`).join(''), 0.8, v); return g('', stroke(Array.from({length: 26}, (_, i) => `M-34 ${f(-46 + i * 4)}L34 ${f(-60 + i * 4)}`).join(''), 0.5, v, 'opacity=".35"')) + clip(LEAF, shape(boxPath(-40, -50, 80, 100), '#fff', 0, 'none') + lines) + stroke(VEIN, 2.4, '#fff') + stroke(LEAF, 1.6, v) + stroke(VEIN, 0.5, v); };
const rubCoin = (v: string) => stroke(Array.from({length: 24}, (_, i) => `M-24 ${f(-26 + i * 2.6)}L24 ${f(-34 + i * 2.6)}`).join(''), 0.5, v, 'opacity=".4"') + shape(ellPath(0, 0, 17), '#fff', 1.4, v) + stroke(Array.from({length: 36}, (_, i) => { const a = (i * Math.PI) / 18; return `M${f(17 * Math.cos(a))} ${f(17 * Math.sin(a))}L${f(15 * Math.cos(a))} ${f(15 * Math.sin(a))}`; }).join(''), 0.7, v) + clip(ellPath(0, 0, 14), stroke(Array.from({length: 26}, (_, i) => `M-20 ${f(-20 + i * 1.7)}L20 ${f(-26 + i * 1.7)}`).join(''), 0.7, v)) + shape(star(8), '#fff', 1, v);
const FOUND = ['나뭇잎', '동전', '나무껍질', '벽이나 바닥', '신발 바닥', '내가 고른 것'];
/** 얼굴처럼 보이는 물건: 자동차 앞모습, 콘센트, 가방 */
const things: ((c: boolean) => string)[] = [
  c => shape('M-26 12V-4Q-26 -9 -20 -10L-14 -22H14L20 -10Q26 -9 26 -4V12Z', c ? C.red : '#fff', 0.9) + shape('M-17 -11L-11 -20H11L17 -11Z', c ? '#CDE8F5' : '#fff', 0.8) + shape(ellPath(-17, -2, 5), c ? '#FFF3B8' : '#fff', 0.9) + shape(ellPath(17, -2, 5), c ? '#FFF3B8' : '#fff', 0.9) + stroke('M-9 3Q0 9 9 3', 1.4) + shape(boxPath(-24, 12, 9, 7), c ? '#4A5058' : '#fff', 0.8) + shape(boxPath(15, 12, 9, 7), c ? '#4A5058' : '#fff', 0.8),
  c => shape(boxPath(-20, -20, 40, 40), c ? '#F5F2EA' : '#fff', 0.9) + shape(ellPath(0, 0, 15), c ? '#fff' : '#fff', 0.8) + dot(-6, -1, 2.4) + dot(6, -1, 2.4),
  c => shape('M-18 -10Q-18 -18 0 -18Q18 -18 18 -10V20H-18Z', c ? C.blue : '#fff', 0.9) + stroke('M-7 -18Q-7 -27 0 -27Q7 -27 7 -18', 1.4) + shape(boxPath(-13, 3, 26, 13), c ? '#7FB1EE' : '#fff', 0.8) + stroke('M-13 7H13', 0.8) + dot(-7, -7, 2.4) + dot(7, -7, 2.4),
];

/* ───────── 우리 반 전시회 ───────── */
const tag = (w: number, h: number) => cut(boxPath(0, 0, w, h)) + stroke(boxPath(3.5, 3.5, w - 7, h - 7), 0.4, '#A3ABB7') + label(w / 2, 14, '작품 이름표', 5.4) + ['제목', '이름', '재료'].map((t, i) => small(8, 26 + i * 11, t, 4.6) + rule(20, 27 + i * 11, w - 28)).join('') + small(8, 60, '이렇게 봐 주세요', 4.6) + rule(8, 71, w - 16) + rule(8, 81, w - 16);
const ticket = (i: number) => cut(boxPath(0, 0, 92, 54)) + at(9, 10, shape([star(5), 'M0 5C-8 0 -6 -6 0 -3C6 -6 8 0 0 5Z', ellPath(0, 0, 4.6)][i % 3], '#fff', 0.7)) + label(18, 12, ['이 부분이 특별해요', '이런 기분이 들었어요', '이것이 궁금해요'][i % 3], 5.2, {anchor: 'start'}) + rule(7, 25, 78) + rule(7, 36, 78) + small(7, 47, '받는 친구', 4) + rule(23, 48, 24) + small(50, 47, '쓴 사람', 4) + rule(63, 48, 22);
const SHOW: Record<string, {name: string; title: string; note: string; body: () => string}> = {
  tag: {name: '작품 이름표', title: '작품 이름표', note: '작품 옆에 붙일 이름표예요. 보는 사람에게 해 주고 싶은 말을 한 줄 적어요.', body: () => [0, 1, 2, 3].map(i => at((i % 2) * 97, Math.floor(i / 2) * 97, tag(93, 90))).join('') + legend(78, 204, ['cut'])},
  card: {name: '초대장', title: '전시회 초대장', note: '바깥 선을 오리고 점선에서 접어요. 겉장에는 전시회를 나타내는 그림을 그려요.', body: () => at(0, 4, cut(boxPath(0, 0, 190, 128)) + fold('M95 0V128') + small(47.5, 10, '뒷면', 4.4, 'middle') + small(47.5, 64, '우리 반 전시회', 6, 'middle') + small(47.5, 74, '만든 사람들', 4.4, 'middle') + rule(20, 88, 55) + rule(20, 100, 55) + stroke(boxPath(103, 8, 79, 78), 0.5, '#A3ABB7') + small(142.5, 48, '겉그림', 4.4, 'middle') + label(142.5, 103, '전시회에 초대해요', 8) + rule(112, 118, 61)) + label(0, 148, '안쪽에 옮겨 적어요', 5.4, {anchor: 'start'}) + ['보내는 사람과 받는 사람', '전시회 이름', '언제', '어디에서', '꼭 보았으면 하는 작품과 까닭'].map((t, i) => small(0, 160 + i * 15, t, 4.8) + rule(66, 161 + i * 15, 124)).join('') + legend(62, 238, ['cut', 'fold'])},
  note: {name: '감상 쪽지', title: '감상 쪽지', note: '잘했다는 말 대신 작품에서 본 것을 적어요. 다 쓴 쪽지는 작품 옆에 붙여요.', body: () => Array.from({length: 8}, (_, i) => at((i % 2) * 97, Math.floor(i / 2) * 58, ticket(i))).join('') + legend(78, 240, ['cut'])},
};
const frame = (x: number, y: number, w: number, h: number, inner: string, v = '#B98350') => at(x, y, shape(boxPath(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6), v, 0.8) + clip(boxPath(-w / 2, -h / 2, w, h), shape(boxPath(-w / 2, -h / 2, w, h), '#FFF7E6', 0) + inner) + stroke(boxPath(-w / 2, -h / 2, w, h), 0.6));
const gallery = () => shape(boxPath(4, 6, 92, 70), '#F7EFE2', 0.8) + shape(boxPath(4, 76, 92, 18), '#D9B98C', 0.8) + frame(26, 34, 26, 30, at(0, 3, animal('cat', {color: true, sw: 1.6}), 0.3)) + frame(68, 30, 34, 22, shape(boxPath(-17, 2, 34, 12), '#A9D98F', 0) + at(5, 8, tree(true), 0.34) + shape(ellPath(-9, -4, 4), C.yellow, 0.5), '#5B6472') + [26, 68].map((x, i) => shape(boxPath(x - 7, i ? 47 : 56, 14, 7), '#fff', 0.5) + stroke(`M${x - 5} ${i ? 49.5 : 58.5}h10M${x - 5} ${i ? 51.5 : 60.5}h7`, 0.5, GUIDE)).join('') + at(34, 90, animal('rabbit', {color: true, sw: 1.6}), 0.22) + at(56, 88, animal('bear', {color: true, sw: 1.6}), 0.24);

export const STUDIO: Activity[] = [
  {
    id: 'self', name: '자화상과 표정', kind: 'draw', grades: [3, 5], minutes: 60,
    intro: '눈, 코, 입의 자리를 재어 나를 닮은 얼굴을 그려요.',
    materials: ['학습지 2장', '손거울', '연필', '지우개', '색연필이나 물감'], standards: ['4미02-01', '6미01-01', '6미01-02'],
    options: [{id: 'help', label: '도움 선', choices: [['on', '얼굴과 도움 선이 있어요'], ['off', '빈 종이에 그려요']]}],
    example: () => at(50, 9, portrait(4), 0.4),
    sheets: o => [{title: '나의 자화상', note: o.help === 'on' ? '점선은 자리를 잡는 도움 선이에요. 연하게 그리고, 거울을 보며 내 얼굴에 맞게 옮겨요.' : '거울을 보고 얼굴의 길이와 너비부터 견주어요. 종이를 가득 채워 크게 그려요.', body: shape(boxPath(0, 0, 190, 206), '#fff', 0.8) + (o.help === 'on' ? at(95, 20, stroke(HEAD, 0.6, '#8B93A0') + guideLines()) + [[EYE_Y, '눈은 가운데쯤'], [NOSE_Y, '코끝은 눈과 턱의 가운데쯤']].map(([y, t]) => small(3, 20 + +y - 3, String(t), 3.7)).join('') : '') + left(0, 218, '거울 속 나를 보고 찾은 점') + rule(0, 229, 190) + rule(0, 240, 190)},
      {title: '표정 연구', note: '눈썹과 입만 바꿔도 마음이 달라 보여요. 거울을 보며 표정을 지은 다음 그려요.', body: [...MOODS, null, null, null].map((m, i) => { const x = (i % 3) * 65, y = Math.floor(i / 3) * 78; return at(x, y, shape(boxPath(0, 0, 60, 73), '#fff', 0.6) + (i < 3 ? at(30, 32, smallFace(m, 26)) : at(30, 32, shape(ellPath(0, 0, 23.4, 27.3), '#fff', 0.8) + (i < 6 ? dot(-10.4, -2.6, 1.8) + dot(10.4, -2.6, 1.8) : ''))) + (m ? label(30, 69, m.name, 5) : small(6, 69, '내 표정') + rule(21, 70, 34))); }).join('')}],
    steps: [
      {text: '거울을 보고 얼굴 모양을 크고 연하게 그려요.', art: () => at(40, 5, portrait(1), 0.28)},
      {text: '가운데에 눈의 자리, 눈과 턱의 가운데에 코끝 자리를 표시해요.', art: () => at(40, 5, portrait(2), 0.28)},
      {text: '눈, 코, 입, 귀를 내 얼굴과 견주며 그려요.', art: () => at(40, 5, portrait(3), 0.28)},
      {text: '머리카락의 흐름을 그리고, 얼굴빛을 섞어 칠해요.', art: () => at(40, 5, portrait(4), 0.24)},
      {text: '눈썹과 입을 바꿔 여러 표정도 그려 봐요.', art: () => MOODS.slice(0, 3).map((m, i) => at(15 + i * 25, 27, smallFace(m, 12.5, true)) + label(15 + i * 25, 50, m.name, 5)).join('')},
    ],
    mine: '얼굴 둘레에 나를 나타내는 물건, 색, 낱말을 그려 넣어 ‘나를 소개하는 자화상’으로 바꿔 보세요.',
    guide: {
      goal: '얼굴의 비율을 관찰로 확인하고, 표정과 색으로 나의 특징과 마음을 나타내요.',
      flow: [['7분', '눈을 감고 떠올린 얼굴과 거울 속 얼굴을 견주어요.'], ['13분', '표정 연구지로 눈썹과 입의 변화를 익혀요.'], ['30분', '자리를 잡고 자화상을 그려 색칠해요.'], ['10분', '이름을 가리고 전시해 누구인지 맞혀 봐요.']],
      ask: ['눈은 생각한 것보다 위에 있나요, 아래에 있나요?', '두 눈 사이에 눈 하나가 더 들어갈까요?', '거울 속 내 얼굴에서 처음 알게 된 점은 무엇인가요?'],
      easier: '표정 연구지만 먼저 해도 충분해요. 셀로판지를 거울에 대고 따라 그려 봐도 좋아요.', harder: '빛이 한쪽에서 오게 앉아, 그늘진 곳을 어두운 색으로 나타내요.',
      look: '닮게 그렸는지보다 보고 확인하며 고치는지, 나의 특징을 찾아 넣는지 살펴봐요.', home: '비율은 자리를 잡는 도움일 뿐 사람마다 달라요. 외모를 평가하는 말은 피하고 “눈썹이 이렇게 생겼구나”처럼 본 것을 말해 주세요.',
    },
  },
  {
    id: 'depth', name: '한 점으로 모이는 그림', kind: 'draw', grades: [5], minutes: 50,
    intro: '소실점 하나로 멀고 가까운 공간을 그려요.',
    materials: ['학습지 1장', '연필', '긴 자', '지우개', '색연필'], standards: ['6미02-03', '6미02-04', '6미02-05'],
    options: [{id: 'view', label: '장면', choices: Object.entries(VIEWS).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'help', label: '도움 선', choices: [['on', '점선 있어요'], ['off', '없어요 (어려움)']]}],
    example: o => at(4, 3, clip(boxPath(0, 0, 190, 200), VIEWS[o.view].done()) + stroke(boxPath(0, 0, 190, 200), 1.4), 0.47),
    sheets: o => [{title: `한 점으로 모이는 그림 · ${VIEWS[o.view].name}`, note: VIEWS[o.view].tip, body: clip(boxPath(-1, -1, 192, 202), VIEWS[o.view].start(o.help === 'on')) + stroke(boxPath(0, 0, 190, 200), 0.9) + left(0, 214, '약속 세 가지') + ['세로선은 언제나 똑바로 세워요.', '앞으로 나오거나 뒤로 들어가는 선은 소실점으로 모아요.', '멀어질수록 작게, 사이는 좁게 그려요.'].map((t, i) => label(0, 223 + i * 8.6, `${i + 1}. ${t}`, 4.8, {anchor: 'start', weight: 500})).join('')}],
    steps: [
      {text: '눈높이 선을 긋고 그 위에 소실점을 하나 찍어요.', art: () => mini(boxPath(8, 5, 64, 46)) + stroke('M8 24H72', 1, C.blue) + dot(40, 24, 2, C.red)},
      {text: '앞면이 되는 네모를 그려요.', art: () => mini(boxPath(8, 5, 64, 46)) + stroke('M8 24H72', 0.7, C.blue) + dot(40, 24, 1.8, C.red) + shape(boxPath(12, 33, 18, 14), '#fff', 1.2)},
      {text: '모서리에서 소실점으로 연한 선을 그어요.', art: () => mini(boxPath(8, 5, 64, 46)) + stroke('M8 24H72', 0.7, C.blue) + rays([[12, 33], [30, 33], [30, 47]], [40, 24], 0.96) + dot(40, 24, 1.8, C.red) + shape(boxPath(12, 33, 18, 14), '#fff', 1.2)},
      {text: '뒤쪽 모서리를 앞면과 나란하게 그어 상자를 닫아요.', art: () => mini(boxPath(8, 5, 64, 46)) + stroke('M8 24H72', 0.7, C.blue) + box3(12, 33, 18, 14, [40, 24], 0.4, ['#FFF1C9', '#E9C46A', '#FFF8E4'], 1) + dot(40, 24, 1.8, C.red)},
      {text: '필요 없는 선을 지우고, 자세한 모습을 더해 색칠해요.', art: o => at(16, 3, clip(boxPath(0, 0, 190, 200), VIEWS[o.view].done()) + stroke(boxPath(0, 0, 190, 200), 3), 0.25)},
    ],
    mine: '소실점을 가운데가 아닌 왼쪽이나 오른쪽으로 옮겨 그려 보세요. 서 있는 자리가 바뀐 것처럼 보여요.',
    guide: {
      goal: '선이 한 점으로 모이는 원리를 알고, 평평한 종이에 깊이 있는 공간을 나타내요.',
      flow: [['7분', '복도나 길 사진에서 선이 모이는 곳을 찾아 자를 대 봐요.'], ['10분', '상자 하나를 함께 그리며 순서를 익혀요.'], ['25분', '도안에 공간을 완성하고 색칠해요.'], ['8분', '서로의 그림에서 소실점을 찾아봐요.']],
      ask: ['교실 앞에 서면 천장과 바닥의 선은 어디로 모이나요?', '같은 키의 나무인데 왜 다르게 그려야 할까요?', '눈높이 선을 아래로 내리면 누구의 눈으로 본 그림이 될까요?'],
      easier: '점선이 있는 ‘떠 있는 상자’로 상자 두 개만 완성해도 좋아요.', harder: '도움 선 없이 그리고, 창문의 간격도 멀어질수록 좁아지게 나타내요.',
      look: '들어가는 선을 소실점에 맞추는지, 맞지 않는 곳을 스스로 찾아 고치는지 살펴봐요.', home: '길에서 찍은 사진을 인쇄해 자로 선을 이어 보세요. 소실점이 눈높이에 생기는 것을 볼 수 있어요.',
    },
  },
  {
    id: 'light', name: '빛과 그림자', kind: 'draw', grades: [5], minutes: 45,
    intro: '연필 하나로 동그라미를 공처럼 보이게 만들어요.',
    materials: ['학습지 1장', '4B 연필', '지우개', '휴지나 면봉'], standards: ['6미02-03', '6미02-04'],
    options: [{id: 'from', label: '빛이 오는 쪽', choices: [['left', '왼쪽 위'], ['right', '오른쪽 위']]}],
    example: o => { const m = o.from === 'right', q = (x: number, y: number, s: number, d: string) => at(x, y, g(m ? 'scale(-1 1)' : '', d), s); return shape(boxPath(4, 6, 92, 88), '#F4F5F7', 0.6) + lamp(m ? 88 : 12, 14, m) + q(m ? 66 : 34, 43, 0.8, solid('ball', true)) + q(m ? 34 : 66, 36, 0.52, solid('can', true)) + q(m ? 46 : 54, 75, 0.66, solid('cube', true)); },
    sheets: o => { const m = o.from === 'right', q = (x: number, y: number, s: number, d: string) => at(x, y, g(m ? 'scale(-1 1)' : '', d), s); return [{title: '빛과 그림자', note: '점선은 밝기가 바뀌는 곳이에요. 경계를 딱 자르지 말고 조금씩 어두워지게 칠해요.', body: left(0, 5, '1. 선을 겹쳐 다섯 단계 밝기를 만들어요') + [0, 1, 2, 3, 4].map(i => at(i * 38, 10, hatch(i, 34, 17) + stroke(boxPath(0, 0, 34, 17), 0.7)) + shape(boxPath(i * 38, 30, 34, 17), '#fff', 0.7) + small(i * 38 + 17, 53, ['가장 밝게', '', '중간', '', '가장 어둡게'][i], 4, 'middle')).join('') + left(0, 68, '2. 빛을 받는 쪽은 밝게, 반대쪽은 어둡게 칠해요') + shape(boxPath(0, 74, 190, 166), '#fff', 0.8) + lamp(m ? 178 : 12, 86, m) + q(m ? 142 : 48, 126, 1.2, solid('ball', false)) + q(m ? 66 : 124, 128, 1.1, solid('can', false)) + q(m ? 104 : 86, 199, 1.15, solid('cube', false)) + small(m ? 142 : 48, 168, '공', 4.4, 'middle') + small(m ? 66 : 124, 168, '원기둥', 4.4, 'middle') + small(m ? 104 : 86, 237, '정육면체', 4.4, 'middle')}]; },
    steps: [
      {text: '선을 한 번, 두 번, 세 번 겹쳐 밝기를 다르게 만들어요.', art: () => [0, 1, 2, 3, 4].map(i => at(6 + i * 14, 18, hatch(i, 12, 20) + stroke(boxPath(0, 0, 12, 20), 0.7))).join('')},
      {text: '빛이 오는 쪽을 정하고, 가장 밝은 곳은 비워 둬요.', art: o => { const m = o.from === 'right'; return lamp(m ? 68 : 12, 10, m) + at(m ? 34 : 46, 30, g(m ? 'scale(-1 1)' : '', solid('ball', false)), 0.85); }},
      {text: '빛의 반대쪽으로 갈수록 선을 겹쳐 어둡게 해요.', art: o => { const m = o.from === 'right'; return lamp(m ? 68 : 12, 10, m) + at(m ? 34 : 46, 30, g(m ? 'scale(-1 1)' : '', solid('ball', true)), 0.85); }},
      {text: '빛의 반대쪽 바닥에 그림자를 넣으면 물체가 놓여요.', art: o => { const m = o.from === 'right'; return at(m ? 58 : 22, 28, g(m ? 'scale(-1 1)' : '', solid('can', true)), 0.72) + at(m ? 26 : 58, 32, g(m ? 'scale(-1 1)' : '', solid('cube', true)), 0.66); }},
    ],
    mine: '책상 위 물건 하나에 손전등을 비추고, 빛의 자리를 옮기며 같은 물건을 두 번 그려 보세요.',
    guide: {
      goal: '빛의 방향에 따라 달라지는 밝기를 관찰하고, 명암으로 입체감을 나타내요.',
      flow: [['5분', '손전등으로 공을 비추며 밝은 곳과 어두운 곳을 찾아요.'], ['10분', '다섯 단계 밝기를 만들어요.'], ['22분', '세 가지 입체에 명암을 넣어요.'], ['8분', '멀리서 보며 더 어둡게 할 곳을 찾아 고쳐요.']],
      ask: ['가장 어두운 곳은 가장자리인가요, 조금 안쪽인가요?', '정육면체는 공과 달리 밝기가 어디에서 갑자기 바뀌나요?', '그림자를 지우면 물체가 어떻게 보이나요?'],
      easier: '정육면체의 세 면을 밝음, 중간, 어두움으로만 나눠 칠해요.', harder: '바닥에서 되비친 빛 때문에 공의 가장자리가 살짝 밝아지는 것도 나타내요.',
      look: '실제로 비추어 보고 그리는지, 밝기의 단계를 나누어 쓰는지 살펴봐요.', home: '달걀이나 귤처럼 무늬 없는 물건이 연습하기 좋아요. 손전등은 눈에 직접 비추지 않게 해 주세요.',
    },
  },
  {
    id: 'find', name: '숨은 무늬와 얼굴 찾기', kind: 'draw', grades: [1, 3, 5], minutes: 40,
    intro: '늘 보던 물건에서 무늬를 떠내고 숨은 얼굴을 찾아요.',
    materials: ['학습지 1장', '크레파스나 색연필', '나뭇잎, 동전처럼 울퉁불퉁한 물건', '사진기 (없어도 돼요)'], standards: ['4미01-01', '4미01-02', '6미01-03'], safety: '밖에서 모을 때는 찻길을 피하고, 살아 있는 나뭇잎은 뜯지 않고 떨어진 것을 주워요.',
    options: [{id: 'what', label: '활동지', choices: [['rub', '문질러 무늬 모으기'], ['face', '물건 속 얼굴 찾기']]}],
    example: o => o.what === 'rub' ? at(36, 46, g('scale(.98)', rubLeaf('#2E9C62'))) + at(76, 72, g('scale(.95)', rubCoin('#B0692B'))) + crayon(70, 22, C.green, -40, 1) : at(50, 30, things[0](true), 1.15) + at(26, 74, things[1](true), 0.9) + at(74, 76, things[2](true), 0.88),
    sheets: o => [o.what === 'rub' ? {title: '문질러 무늬 모으기', note: '물건 위에 이 종이를 올리고, 크레파스를 눕혀 살살 문질러요.', body: FOUND.map((t, i) => { const x = (i % 3) * 65, y = Math.floor(i / 3) * 96; return shape(boxPath(x, y, 60, 64), '#fff', 0.7) + label(x, y + 72, t, 4.8, {anchor: 'start'}) + small(x, y + 81, '만진 느낌', 4) + rule(x + 17, y + 82, 43); }).join('') + left(0, 203, '모은 무늬 가운데 하나를 골라요. 무엇처럼 보이나요?') + shape(boxPath(0, 208, 190, 32), '#fff', 0.7)}
      : {title: '물건 속 얼굴 찾기', note: '눈, 코, 입처럼 보이는 곳을 찾아 물건을 그리고, 이름과 할 말을 지어 줘요.', body: [0, 1, 2, 3].map(i => { const x = (i % 2) * 98, y = Math.floor(i / 2) * 121; return shape(boxPath(x, y, 92, 76), '#fff', 0.8) + [['어디에서', 85], ['이름', 95], ['지금 기분', 105], ['하고 싶은 말', 115]].map(([t, q]) => small(x, y + +q, String(t), 4.2) + rule(x + 24, y + +q + 1, 68)).join(''); }).join('')}],
    steps: [
      {text: '둘레의 물건을 손으로 만지고 여러 쪽에서 살펴봐요.', art: o => o.what === 'rub' ? at(24, 28, shape(LEAF, C.green, 1.2) + stroke(VEIN, 1, '#2F7A44'), 0.6) + at(58, 28, shape(ellPath(0, 0, 13), '#E2B25C', 0.8) + shape(star(7), '#F4D58D', 0.7)) : [0, 1, 2].map(i => at(15 + i * 25, 30, things[i](false), 0.46)).join('')},
      {text: '울퉁불퉁한 곳이나 얼굴처럼 보이는 곳을 찾아요.', art: o => o.what === 'rub' ? at(40, 28, shape(LEAF, C.green, 1.2) + stroke(VEIN, 1.2, '#2F7A44'), 0.72) + stroke(ellPath(46, 26, 11), 1.4, C.red) : at(40, 30, things[0](true), 0.95) + [24, 56].map(x => stroke(ellPath(x, 28, 7), 1.5, C.blue)).join('') + stroke(ellPath(40, 35, 11, 5), 1.5, C.blue)},
      {text: '종이를 대고 문지르거나, 특징을 살려 그려요.', art: o => o.what === 'rub' ? mini(boxPath(16, 5, 48, 46)) + clip(boxPath(16, 5, 48, 46), at(38, 28, rubLeaf('#2E9C62'), 0.56)) + crayon(54, 14, C.green, -30, 0.7) : mini(boxPath(14, 5, 52, 46)) + at(40, 30, things[2](true), 0.8)},
      {text: '무엇처럼 보이는지 상상해 새 이름과 이야기를 붙여요.', art: o => o.what === 'rub' ? at(24, 30, rubLeaf('#2E9C62'), 0.5) + dot(20, 26, 1.8) + dot(28, 26, 1.8) + say(40, 8, 34, 13, '나는 초록 물고기!', 4) : at(24, 34, things[1](true), 0.8) + say(42, 8, 32, 13, '깜짝이야!', 5)},
    ],
    mine: '모은 무늬를 오려 붙여 새로운 동물이나 마을을 만들어 보세요. 재료가 곧 색종이가 돼요.',
    guide: {
      goal: '보고 만지는 감각으로 둘레의 물건을 새롭게 살피고, 나만의 뜻을 붙여요.',
      flow: [['5분', '눈을 감고 물건을 만져 무엇인지 맞혀요.'], ['20분', '교실과 운동장에서 무늬나 얼굴을 모아요.'], ['10분', '하나를 골라 상상해 그리고 이름을 붙여요.'], ['5분', '어디에서 찾았는지 서로 맞혀 봐요.']],
      ask: ['눈으로 볼 때와 만질 때 무엇이 달랐나요?', '이 물건이 말을 한다면 무슨 말을 할까요?', '늘 지나치던 곳에서 새로 찾은 것은 무엇인가요?'],
      easier: '종이가 움직이지 않게 어른이 눌러 주고, 동전처럼 또렷한 것부터 문질러요.', harder: '무늬만 보고 어디에서 떴는지 찾아가는 ‘무늬 지도’를 만들어요.',
      look: '여러 감각을 써서 탐색하는지, 본 것을 자기 말로 새롭게 풀어내는지 살펴봐요.', home: '산책길에 활동지를 접어 가져가 보세요. 얇은 종이일수록 무늬가 또렷하게 나와요.',
    },
  },
  {
    id: 'show', name: '우리 반 작은 전시회', kind: 'draw', grades: [1, 3, 5], minutes: 60,
    intro: '이름표, 초대장, 감상 쪽지로 전시회를 열어요.',
    materials: ['학습지', '가위', '펜', '붙임 풀이나 집게', '전시할 작품'], standards: ['4미03-03', '4미03-04', '6미03-03'],
    options: [{id: 'set', label: '인쇄할 것', choices: [['all', '모두 (3장)'], ...Object.entries(SHOW).map(([id, q]) => [id, q.name] as [string, string])]}],
    example: () => gallery(),
    sheets: o => (o.set === 'all' ? Object.values(SHOW) : [SHOW[o.set]]).map(q => ({title: q.title, note: q.note, body: q.body()})),
    steps: [
      {text: '전시회 이름과 장소를 정하고 역할을 나눠요.', art: () => ['꾸미기', '안내', '초대'].map((t, i) => at(15 + i * 25, 26, animal(['bear', 'rabbit', 'cat'][i], {color: true, sw: 1.8}), 0.24) + label(15 + i * 25, 50, t, 5.4)).join('')},
      {text: '작품마다 이름표를 쓰고, 눈높이에 맞춰 걸어요.', art: () => frame(28, 24, 28, 26, at(0, 2, animal('fox', {color: true, sw: 1.6}), 0.26)) + shape(boxPath(50, 20, 22, 15), '#fff', 0.7) + stroke('M53 24.500h16M53 28h12M53 31.500h14', 0.7, GUIDE) + stroke('M4 24H10M4 24l3 -2M4 24l3 2', 0.8, C.red)},
      {text: '보여 주고 싶은 사람에게 초대장을 보내요.', art: () => at(40, 28, shape('M-26 -14L0 -18V18L-26 14Z', '#EEF1F5', 0.8) + shape('M0 -18L26 -14V14L0 18Z', '#fff', 0.8) + label(13, 2, '초대', 7) + at(13, -8, shape(star(4), C.yellow, 0.5)))},
      {text: '천천히 둘러보고, 본 것을 쪽지에 적어 붙여요.', art: () => at(24, 32, animal('rabbit', {color: true, sw: 1.8}), 0.32) + say(38, 8, 38, 15, '색이 노래해요', 5)},
    ],
    mine: '작품을 놓는 차례를 바꿔 보세요. 비슷한 색끼리, 이야기가 이어지게 놓으면 전시회가 달라 보여요.',
    guide: {
      goal: '전시를 함께 준비하며 미술 문화를 경험하고, 서로 다른 생각을 존중하며 감상해요.',
      flow: [['10분', '가 본 전시회를 떠올리고 관람 약속을 정해요.'], ['20분', '이름표와 초대장을 써요.'], ['10분', '작품을 놓을 자리를 정해 걸어요.'], ['20분', '돌아가며 안내하고 쪽지를 남겨요.']],
      ask: ['전시회에서 지켜야 할 약속은 무엇일까요?', '이 두 작품을 나란히 걸면 어떤 느낌이 드나요?', '쪽지를 받고 새로 알게 된 점은 무엇인가요?'],
      easier: '이름표에는 제목과 이름만 쓰고, 하고 싶은 말은 말로 전해요.', harder: '모둠마다 주제를 정해 전시를 기획하고 안내 글과 지도를 만들어요.',
      look: '맡은 일을 함께 해 나가는지, 작품에서 본 것을 근거로 쪽지를 쓰는지 살펴봐요.', home: '거실 벽 한쪽을 한 달에 한 번 전시장으로 바꿔 보세요. 가족이 이름표를 읽고 쪽지를 남기면 아이가 무척 좋아해요.',
    },
  },
];
