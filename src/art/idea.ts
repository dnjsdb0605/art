// 그리기 활동: 점 잇기, 모눈 따라 그리기, 네 컷 만화, 소리와 맛을 선으로, 픽토그램, 달력 꾸미기
import {animal, animalOutline} from './animals.ts';
import {car} from './cars.ts';
import {house3d, mini, star, tree} from './craft.ts';
import {C, GUIDE, INK, arrow, at, boxPath, crayon, dot, ellPath, f, g, label, newId, polar, poly, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const k = (c: boolean, v: string) => (c ? v : '#fff');
const rule = (x: number, y: number, w: number) => stroke(`M${x} ${y}h${w}`, 0.35, '#AEB6C2');
const left = (x: number, y: number, t: string, size = 5) => label(x, y, t, size, {anchor: 'start'});
const small = (x: number, y: number, t: string, size = 4.2) => label(x, y, t, size, {anchor: 'start', weight: 500, fill: GUIDE});

/* ───────── 점 잇기 ───────── */
/** 190×230 자리에 그려요. p를 차례로 이으면 그림이 되고, deco는 미리 그려 둔 부분이에요 */
export const DOTS: Record<string, {name: string; p: Pt[]; c: string; deco: (c: boolean) => string}> = {
  house: {name: '집', c: '#FFE9B8', p: [[35, 200], [35, 108], [15, 108], [95, 34], [175, 108], [155, 108], [155, 200]], deco: c => shape('M80 200V150Q95 134 110 150V200Z', k(c, C.brown), 1) + dot(104, 176, 1.8) + shape(boxPath(48, 122, 24, 24), k(c, '#CDE8F5'), 1) + shape(boxPath(118, 122, 24, 24), k(c, '#CDE8F5'), 1) + stroke('M60 122v24M48 134h24M130 122v24M118 134h24', 0.8) + shape(ellPath(95, 84, 11), k(c, '#CDE8F5'), 1)},
  car: {name: '자동차', c: C.red, p: [[12, 158], [14, 118], [42, 106], [68, 66], [124, 66], [148, 102], [174, 112], [178, 158]], deco: c => [50, 142].map(x => shape(`M${x - 19} 158A19 19 0 0 0 ${x + 19} 158Z`, k(c, '#4A5058'), 1) + shape(`M${x - 9} 158A9 9 0 0 0 ${x + 9} 158Z`, k(c, '#DDE1E7'), 0.8)).join('') + shape('M56 102L74 76H92V102Z', k(c, '#CDE8F5'), 1) + shape('M100 76H119L136 102H100Z', k(c, '#CDE8F5'), 1) + stroke('M96 76V150M80 116h8M106 116h8', 0.9) + shape(ellPath(170, 124, 4, 6), k(c, C.yellow), 0.8) + shape(boxPath(15, 122, 6, 10), k(c, C.orange), 0.8)},
  star: {name: '별', c: C.yellow, p: Array.from({length: 10}, (_, i) => polar(95, 122, i % 2 ? 40 : 82, (Math.PI * i) / 5)), deco: c => dot(82, 116, 3) + dot(108, 116, 3) + stroke('M83 130Q95 142 107 130', 1.4) + (c ? shape(ellPath(74, 127, 5, 3.4), '#F9A08F', 0, 'none') + shape(ellPath(116, 127, 5, 3.4), '#F9A08F', 0, 'none') : '')},
  fish: {name: '물고기', c: C.orange, p: [[14, 118], [40, 84], [82, 66], [120, 78], [142, 100], [176, 70], [168, 118], [176, 164], [142, 136], [120, 158], [82, 170], [40, 152]], deco: c => dot(44, 108, 3.4) + stroke('M20 128Q28 134 34 128', 1.2) + stroke('M64 80Q78 118 64 156', 1) + shape('M86 112Q106 100 112 118Q106 136 86 124Z', k(c, C.yellow), 1) + [[128, 40], [140, 26], [118, 24]].map(([x, y]) => stroke(ellPath(x, y, 5), 0.9)).join('')},
  rocket: {name: '로켓', c: '#EAF2FB', p: [[95, 18], [120, 58], [124, 126], [154, 166], [154, 194], [120, 178], [112, 198], [78, 198], [70, 178], [36, 194], [36, 166], [66, 126], [70, 58]], deco: c => shape(ellPath(95, 82, 14), k(c, C.sky), 1) + shape(ellPath(95, 82, 9), k(c, '#EAF6FD'), 0.8) + shape(boxPath(78, 120, 34, 10), k(c, C.red), 0.9) + shape('M82 202Q80 218 95 232Q110 218 108 202Z', k(c, C.orange), 1) + shape('M89 202Q88 212 95 220Q102 212 101 202Z', k(c, C.yellow), 0.8) + [[24, 40], [164, 52], [20, 108], [170, 118]].map(([x, y]) => at(x, y, shape(star(5), k(c, C.yellow), 0.7))).join('')},
  cat: {name: '고양이', c: '#FFC25C', p: [[34, 34], [62, 60], [95, 53], [128, 60], [156, 34], [164, 86], [166, 124], [152, 158], [124, 180], [95, 186], [66, 180], [38, 158], [24, 124], [26, 86]], deco: c => dot(68, 114, 5) + dot(122, 114, 5) + shape('M88 130H102L95 139Z', k(c, C.pink), 0.9) + stroke('M95 139V146Q84 156 76 148M95 146Q106 156 114 148', 1.3) + stroke('M56 136L30 130M56 144L32 148M134 136L160 130M134 144L158 148', 1) + stroke('M80 66V80M95 64V82M110 66V80', 1.6, c ? '#C97A1E' : INK)},
  dino: {name: '공룡', c: C.green, p: [[12, 70], [18, 50], [38, 44], [52, 54], [58, 86], [76, 106], [108, 100], [138, 112], [160, 138], [178, 152], [144, 162], [144, 196], [122, 196], [116, 170], [86, 170], [82, 196], [62, 196], [58, 154], [42, 126], [34, 92], [28, 78]], deco: c => dot(30, 58, 2.6) + stroke('M14 70Q20 73 25 70', 1) + [[86, 124, 6], [104, 116, 4.4], [122, 128, 6.4], [100, 140, 5]].map(([x, y, r]) => shape(ellPath(x, y, r), k(c, '#8FD39C'), 0.8)).join('') + shape('M160 60Q176 60 176 74Q160 78 156 68Z', k(c, C.green), 0.8) + stroke('M168 76V96', 1)},
};
const area = (p: Pt[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
/** 번호는 그림 바깥쪽으로 7mm 떨어뜨려요 */
export const dotLabels = (id: string): Pt[] => { const p = DOTS[id].p, w = Math.sign(area(p)); return p.map((q, i) => {
  const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], u = (s: Pt, e: Pt): Pt => { const l = Math.hypot(e[0] - s[0], e[1] - s[1]); return [((e[1] - s[1]) / l) * w, (-(e[0] - s[0]) / l) * w]; };
  const m = u(a, q), n = u(q, b), v: Pt = [m[0] + n[0], m[1] + n[1]], l = Math.hypot(...v) || 1; return [q[0] + (v[0] / l) * 7.4, q[1] + (v[1] / l) * 7.4]; }); };
function dotSheet(id: string, line: string) {
  const {p, deco} = DOTS[id], lab = dotLabels(id);
  return deco(false) + (line === 'on' ? stroke(poly(p), 0.7, '#C3C9D2', 'stroke-dasharray="1 2.4"') : '') + p.map(([x, y], i) => dot(x, y, 1.7, i ? INK : C.red) + label(lab[i][0], lab[i][1] + 2.2, String(i + 1), 6.4, {fill: i ? INK : C.red})).join('');
}
const dotDone = (id: string, c = true, n = 99, sw = 1.4) => { const {p, deco, c: v} = DOTS[id], part = p.slice(0, n), all = n >= p.length; return (all ? shape(poly(p), k(c, v), sw) : '') + deco(c && all) + (all ? '' : stroke(poly(part, false), sw * 1.6, C.red)) + (all ? '' : p.map(([x, y], i) => dot(x, y, 2.6, i ? INK : C.red)).join('')); };

/* ───────── 모눈 따라 그리기 ───────── */
// 그림은 80×60 상자(모눈 8×6)에 맞춰요
const COPY: Record<string, {name: string; art: (c: boolean) => string}> = {
  car: {name: '승용차', art: c => at(3, 48, car('grandeur', 74, {color: c, sw: 0.7}))},
  suv: {name: '작은 차', art: c => at(7, 53, car('casper', 66, {color: c, sw: 0.7}))},
  truck: {name: '사이버트럭', art: c => at(3, 48, car('cyber', 74, {color: c, sw: 0.7}))},
  bus: {name: '버스', art: c => at(2, 44, car('bus', 76, {color: c, sw: 0.6}))},
  bear: {name: '곰', art: c => at(40, 22, animal('bear', {color: c, body: true, sw: 1.4}), 0.42)},
  fox: {name: '여우', art: c => at(40, 24, animal('fox', {color: c, body: true, sw: 1.4}), 0.4)},
  house: {name: '집', art: c => at(31, 55, house3d('home', c), 0.68)},
};
const GRID: Record<string, [number, number]> = {'8': [8, 6], '4': [4, 3]};
const mesh = (nx: number, ny: number, s: number) => stroke(Array.from({length: nx + 1}, (_, i) => `M${i * s} 0V${ny * s}`).join('') + Array.from({length: ny + 1}, (_, i) => `M0 ${i * s}H${nx * s}`).join(''), 0.3, '#9AA3B0') + stroke(boxPath(0, 0, nx * s, ny * s), 0.8);
const names = (nx: number, ny: number, s: number, t: number) => Array.from({length: nx}, (_, i) => label((i + 0.5) * s, -2, String(i + 1), t, {fill: GUIDE})).join('') + Array.from({length: ny}, (_, i) => label(-t * 0.8, (i + 0.5) * s + t * 0.35, '가나다라마바'[i], t, {fill: GUIDE})).join('');
const gridArt = (o: Opts, w: number, c: boolean, inside = true) => { const [nx, ny] = GRID[o.grid], s = w / nx; return (inside ? at(0, 0, COPY[o.pic].art(c), w / 80) : '') + mesh(nx, ny, s); };

/* ───────── 네 컷 만화 ───────── */
const bubble = (x: number, y: number, w: number, h: number, tail: number) => shape(`M${x + 5} ${y}H${x + w - 5}Q${x + w} ${y} ${x + w} ${y + 5}V${y + h - 5}Q${x + w} ${y + h} ${x + w - 5} ${y + h}H${f(tail + 4)}L${f(tail)} ${y + h + 7}L${f(tail - 4)} ${y + h}H${x + 5}Q${x} ${y + h} ${x} ${y + h - 5}V${y + 5}Q${x} ${y} ${x + 5} ${y}Z`, '#fff', 0.6);
const START: Record<string, {name: string; say: string; art: (c: boolean) => string}> = {
  free: {name: '자유롭게', say: '', art: () => ''},
  car: {name: '자동차의 하루', say: '오늘은 어디로 가 볼까?', art: c => stroke('M2 64H90', 0.8) + at(18, 64, car('casper', 54, {color: c, sw: 0.5}))},
  animal: {name: '동물 친구들', say: '어? 저게 뭐지?', art: c => at(26, 49, animal('rabbit', {color: c, sw: 1.4}), 0.34) + at(64, 51, animal('bear', {color: c, sw: 1.4}), 0.34)},
  town: {name: '우리 마을', say: '문을 여는 순간!', art: c => stroke('M2 64H90', 0.8) + at(32, 64, house3d('home', c), 0.5) + at(78, 64, tree(c), 0.55)},
};
const PART: Record<string, string[]> = {'4': ['시작', '무슨 일이?', '큰일 났다!', '마무리'], '6': ['시작', '만남', '무슨 일이?', '큰일 났다!', '방법 찾기', '마무리']};
function comic(o: Opts) {
  const n = +o.cuts, h = n === 4 ? 108 : 70, W = 92;
  return left(0, 6, '제목') + rule(14, 7, 100) + left(122, 6, '그린 사람') + rule(147, 7, 43) + PART[o.cuts].map((t, i) => { const x = (i % 2) * 98, y = 14 + Math.floor(i / 2) * (h + 6), st = START[o.start], first = !i && o.start !== 'free';
    return at(x, y, shape(boxPath(0, 0, W, h), '#fff', 1) + shape(boxPath(0, 0, 10, 8), INK, 0) + label(5, 6, String(i + 1), 5.4, {fill: '#fff'}) + small(13, 6, t) + (first ? at(0, h - 70, st.art(false)) + bubble(8, 11, 76, n === 4 ? 20 : 13, 36) + label(46, n === 4 ? 23.5 : 19.5, st.say, 5.4, {weight: 500}) : o.bubble === 'on' ? bubble(i % 2 ? 38 : 8, 12, 46, n === 4 ? 24 : 16, i % 2 ? 72 : 22) : '')); }).join('');
}

/* ───────── 소리와 맛을 선으로 ───────── */
const LINES: [string, (w: number) => string][] = [
  ['부드러운 선', w => `M0 0Q${w / 8} -9 ${w / 4} 0T${w / 2} 0T${w * 0.75} 0T${w} 0`], ['뾰족한 선', w => 'M0 4' + Array.from({length: 10}, (_, i) => `L${f(((i + 1) * w) / 10)} ${i % 2 ? 4 : -5}`).join('')],
  ['끊어지는 선', w => Array.from({length: 6}, (_, i) => `M${f((i * w) / 6)} 0h${f(w / 11)}`).join('')], ['뱅글뱅글 선', w => 'M0 3' + Array.from({length: 6}, (_, i) => `C${f(((i + 1.5) * w) / 6)} 7 ${f(((i + 1.2) * w) / 6)} -9 ${f(((i + 0.6) * w) / 6)} -5C${f(((i + 0.1) * w) / 6)} -2 ${f(((i + 0.5) * w) / 6)} 4 ${f(((i + 1) * w) / 6)} 3`).join('')],
];
const SENSE: Record<string, {name: string; box: [string, string][]}> = {
  mix: {name: '네 가지 감각', box: [['소리', '귀를 기울여 들은 소리'], ['냄새', '코로 맡은 냄새'], ['맛', '혀로 느낀 맛'], ['촉감', '손으로 만진 느낌']]},
  sound: {name: '여러 가지 소리', box: [['빗소리', '토독토독? 쏴아?'], ['자동차가 지나가는 소리', '가까워졌다 멀어져요'], ['종소리', '울림이 오래 남아요'], ['내가 고른 소리', '무슨 소리인가요?']]},
  taste: {name: '여러 가지 맛', box: [['단맛', '사탕, 꿀, 과일'], ['신맛', '레몬, 귤, 식초'], ['매운맛', '고추, 김치'], ['내가 고른 맛', '무엇을 먹었나요?']]},
};
const spiral = (r: number, n: number) => 'M' + Array.from({length: n * 16 + 1}, (_, i) => polar(0, 0, (r * i) / (n * 16), (i * Math.PI) / 8).map(f).join(' ')).join('L');
/** 보기 그림: 빗소리, 자동차 소리, 종소리, 신맛을 선과 색으로 */
const feel = (n: number) => { const u = newId('fl'), inner = [
  shape(boxPath(0, 0, 44, 44), '#DCEBF8', 0) + Array.from({length: 22}, (_, i) => stroke(`M${f((i * 17) % 44)} ${f((i * 11) % 40)}l-2 ${4 + (i % 3) * 2}`, 1 + (i % 3) * 0.5, [C.blue, C.navy, C.teal][i % 3])).join('') + [10, 25, 37].map((x, i) => stroke(ellPath(x, 40, 4 + i, 1.4), 0.8, C.navy)).join(''),
  shape(boxPath(0, 0, 44, 44), '#FFF3D6', 0) + [0, 1, 2, 3, 4].map(i => stroke(`M0 ${22 + (i - 2) * 2}Q22 ${22 + (i - 2) * 16} 44 ${22 + (i - 2) * 2}`, 1 + (2 - Math.abs(i - 2)) * 1.2, [C.orange, C.red, INK, C.red, C.orange][i])).join(''),
  shape(boxPath(0, 0, 44, 44), '#F1E8FA', 0) + [18, 14, 10, 6, 2.5].map((r, i) => stroke(ellPath(22, 22, r), 0.8 + i * 0.5, [C.purple, '#B79BE0', C.pink, C.orange, C.yellow][i])).join(''),
  shape(boxPath(0, 0, 44, 44), '#F2FAD9', 0) + shape(star(19, 11, 0.5), '#FFE45C', 1, C.green).replace('<path', '<path transform="translate(22 22)"') + g('translate(22 22)', stroke(spiral(8, 2), 1.2, C.green)),
][n]; return `<clipPath id="${u}"><path d="${boxPath(0, 0, 44, 44)}"/></clipPath><g clip-path="url(#${u})">${inner}</g>` + stroke(boxPath(0, 0, 44, 44), 0.8); };
const sense = (o: Opts) => left(0, 5, '먼저 여러 가지 선을 따라 그으며 손을 풀어요') + LINES.map(([t, d], i) => at((i % 2) * 98, 20 + Math.floor(i / 2) * 17, small(0, 1.5, t) + at(26, 0, stroke(d(62), 0.7, '#A3ABB7', 'stroke-dasharray="1.6 1.6"')))).join('')
  + SENSE[o.what].box.map(([t, q], i) => at((i % 2) * 98, 54 + Math.floor(i / 2) * 97, left(0, 0, t) + small(0, 6.4, q) + shape(boxPath(0, 9, 92, 68), '#fff', 0.8) + small(0, 84, '떠오른 말') + rule(18, 85, 74))).join('');

/* ───────── 픽토그램 ───────── */
const triangle = (r: number) => poly([polar(0, 0, r, 0), polar(0, 0, r, (Math.PI * 2) / 3), polar(0, 0, r, (Math.PI * 4) / 3)]);
/** 테두리만. r은 모양의 크기 */
const board = (kind: string, r: number, c: boolean) => kind === 'no' ? shape(ellPath(0, 0, r), '#fff', 0.8) + stroke(ellPath(0, 0, r * 0.92), r * 0.13, c ? C.red : '#D5DAE1') + stroke(ellPath(0, 0, r) + ellPath(0, 0, r * 0.84), 0.7) : kind === 'care' ? shape(triangle(r * 1.2), k(c, C.yellow), 0.8) + stroke(triangle(r * 1.02), r * 0.07, c ? INK : '#D5DAE1') : shape(boxPath(-r * 0.92, -r * 0.92, r * 1.84, r * 1.84), k(c, C.blue), 0.8) + (c ? '' : stroke(boxPath(-r * 0.8, -r * 0.8, r * 1.6, r * 1.6), 0.5, '#AEB6C2'));
const slash = (r: number) => stroke(`M${f(-r * 0.62)} ${f(-r * 0.62)}L${f(r * 0.62)} ${f(r * 0.62)}`, r * 0.13, C.red);
const icon: Record<string, (r: number) => string> = {
  no: r => g(`scale(${r / 40})`, stroke('M0 24V-4M0 14Q-12 14 -14 4M0 18Q12 18 14 8', 4) + [0, 1, 2, 3, 4].map(i => dot(8.5 * Math.sin(i * 1.257), -13 - 8.5 * Math.cos(i * 1.257), 6)).join('') + dot(0, -13, 4, '#fff')) + slash(r),
  care: r => g(`translate(0 ${r * 0.16}) scale(${r / 88})`, `<path d="${animalOutline('cat', false)}" fill="${INK}"/>` + dot(-14, -2, 5, C.yellow) + dot(14, -2, 5, C.yellow) + stroke('M-10 13Q0 20 10 13', 3, C.yellow)),
  info: r => g(`scale(${r / 40})`, shape('M-3 20Q-14 12 -27 14V-14Q-14 -16 -3 -8ZM3 20Q14 12 27 14V-14Q14 -16 3 -8Z', '#fff', 0, 'none') + stroke('M-21 -7Q-14 -8 -8 -4M-21 0Q-14 -1 -8 3M21 -7Q14 -8 8 -4M21 0Q14 -1 8 3', 2, C.blue)),
};
const SIGN: Record<string, {name: string; ask: string; idea: string[]; eg: string}> = {
  no: {name: '하지 않아요 (동그라미)', ask: '무엇을 하지 않기로 할까요?', idea: ['복도에서 뛰기', '꽃 꺾기', '쓰레기 버리기'], eg: '꽃을 꺾지 않아요'},
  care: {name: '조심해요 (세모)', ask: '무엇을 조심해야 할까요?', idea: ['미끄러운 바닥', '뜨거운 물', '닫히는 문'], eg: '고양이가 지나가요'},
  info: {name: '알려 줘요 (네모)', ask: '어떤 곳을 알려 줄까요?', idea: ['책 읽는 곳', '손 씻는 곳', '함께 노는 곳'], eg: '책 읽는 곳이에요'},
};
function signSheet(o: Opts) {
  const s = SIGN[o.kind];
  return left(0, 6, `1. ${s.ask}`) + small(0, 14, `보기: ${s.idea.join(', ')}`) + rule(0, 24, 190)
    + left(0, 36, '2. 작게 세 번 그려 보고, 가장 잘 알아볼 수 있는 것을 골라요') + [0, 1, 2].map(i => shape(boxPath(i * 65, 41, 60, 50), '#fff', 0.5) + at(i * 65 + 30, o.kind === 'care' ? 71 : 66, board(o.kind, 19, false))).join('')
    + left(0, 104, '3. 크게 그리고 색칠해요. 글자 없이 그림만으로 알려 줘요') + at(95, o.kind === 'care' ? 183 : 167, board(o.kind, 54, false)) + small(0, 236, '친구가 알아맞힌 뜻') + rule(36, 237, 154);
}

/* ───────── 달력 ───────── */
export const YEARS = ['2027', '2028'];
/** 그달의 날짜 수와 1일의 요일(일요일이 0) */
export const monthInfo = (y: number, m: number) => ({days: new Date(Date.UTC(y, m, 0)).getUTCDate(), first: new Date(Date.UTC(y, m - 1, 1)).getUTCDay()});
const IDEA = ['새해에 하고 싶은 일', '겨울을 따뜻하게 해 주는 것', '새로 만난 친구들', '봄에 피는 꽃', '고마운 사람들', '초록이 가득한 숲', '비 오는 날의 풍경', '바다에서 만난 것들', '가을이 오는 소리', '알록달록 단풍', '따뜻한 저녁 시간', '올해 가장 기뻤던 일'];
const RED = '#D93A32';
function month(y: number, m: number, w: number, h: number, t: number) {
  const {days, first} = monthInfo(y, m), rows = Math.ceil((days + first) / 7), cw = w / 7, ch = h / rows;
  return [...'일월화수목금토'].map((d, i) => label((i + 0.5) * cw, -t * 0.6, d, t, {fill: i ? INK : RED})).join('') + stroke(Array.from({length: 8}, (_, i) => `M${f(i * cw)} 0V${h}`).join('') + Array.from({length: rows + 1}, (_, i) => `M0 ${f(i * ch)}H${w}`).join(''), 0.4)
    + Array.from({length: days}, (_, i) => { const q = first + i; return label((q % 7) * cw + t * 0.4, Math.floor(q / 7) * ch + t * 1.15, String(i + 1), t, {anchor: 'start', weight: 500, fill: q % 7 ? INK : RED}); }).join('');
}
const rowsOf = (y: number, m: number) => { const q = monthInfo(y, m); return Math.ceil((q.days + q.first) / 7); };
const YO = (o: Opts) => [+o.year, +o.month] as [number, number];
const scenery = (w: number, h: number, m: number) => { const u = newId('sc'), s = m < 3 || m === 12 ? 0 : m < 6 ? 1 : m < 9 ? 2 : 3, sky = ['#CFE0F2', '#FBE4EC', '#C9ECF7', '#FBE9CF'][s], hill = ['#F7FAFD', '#BFE2A6', '#7CC47F', '#E2B25C'][s], fall = ['#fff', C.pink, C.yellow, C.orange][s];
  return `<clipPath id="${u}"><path d="${boxPath(0, 0, w, h)}"/></clipPath><g clip-path="url(#${u})">` + shape(boxPath(0, 0, w, h), sky, 0) + shape(`M0 ${h * 0.7}Q${w * 0.3} ${h * 0.45} ${w * 0.55} ${h * 0.68}T${w} ${h * 0.6}V${h}H0Z`, hill, 0.6) + at(w * 0.24, h * 0.84, house3d('home', true), h / 125) + (s ? at(w * 0.66, h * 0.86, tree(true).replace(new RegExp(C.green, 'g'), [C.green, C.pink, C.green, C.orange][s]), h / 72) : at(w * 0.68, h * 0.6, shape(ellPath(0, 9, 9) + '', '#fff', 0.8) + shape(ellPath(0, -5, 6.5), '#fff', 0.8) + dot(-2, -6, 0.9) + dot(2, -6, 0.9) + shape('M0 -4L5 -3L0 -2Z', C.orange, 0.4), h / 50)) + Array.from({length: 14}, (_, i) => dot(((i * 37) % 100) * w / 100, ((i * 23) % 60) * h / 100, h / 60, fall)).join('') + '</g>' + stroke(boxPath(0, 0, w, h), 0.8); };

export const IDEAS: Activity[] = [
  {
    id: 'dots', name: '점 잇기', kind: 'draw', grades: [0, 1], minutes: 15,
    intro: '숫자를 차례로 이으면 숨은 그림이 나타나요.',
    materials: ['학습지 1장', '연필', '색연필'], standards: ['4미02-02', '4미02-03'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(DOTS).sort((a, b) => a[1].p.length - b[1].p.length).map(([id, q]) => [id, `${q.name} (점 ${q.p.length}개)`] as [string, string])}, {id: 'line', label: '도움 선', choices: [['off', '점만 있어요'], ['on', '흐린 선도 있어요 (유아)']]}],
    example: o => at(5, -3, dotDone(o.pic), 0.47),
    sheets: o => [{title: '점 잇기', note: '빨간 1번에서 시작해 차례로 이어요. 마지막 점은 다시 1번과 이어요.', body: at(0, 8, dotSheet(o.pic, o.line)), nameOnly: true}],
    steps: [
      {text: '빨간 1번 점을 찾아 연필을 대요.', art: o => at(17, 0, dotDone(o.pic, false, 1), 0.24) + stroke(ellPath(17 + DOTS[o.pic].p[0][0] * 0.24, DOTS[o.pic].p[0][1] * 0.24, 4), 1, C.red)},
      {text: '숫자를 소리 내어 세며 다음 점까지 곧게 이어요.', art: o => at(17, 0, dotDone(o.pic, false, Math.ceil(DOTS[o.pic].p.length / 2)), 0.24)},
      {text: '마지막 점을 1번과 이으면 그림이 완성돼요.', art: o => at(17, 0, dotDone(o.pic, false, 99, 2), 0.24)},
      {text: '좋아하는 색으로 칠하고 둘레에 배경을 그려요.', art: o => at(17, 0, dotDone(o.pic, true, 99, 2), 0.24) + crayon(66, 46, C.teal, -140, 0.6)},
    ],
    mine: '뒷면에 점을 찍고 번호를 붙여, 친구에게 줄 점 잇기를 직접 만들어 보세요.',
    guide: {
      goal: '숫자의 순서를 따라 곧은 선을 긋고, 나타난 모양을 알아맞혀요.',
      flow: [['2분', '점만 보고 무슨 그림일지 맞혀 봐요.'], ['6분', '숫자를 세며 점을 이어요.'], ['7분', '색칠하고 배경을 그려요.']],
      ask: ['무엇이 나올 것 같나요? 왜 그렇게 생각했나요?', '다음 숫자는 어디에 있을까요?', '이 그림은 지금 어디에 있을까요?'],
      easier: '흐린 선이 있는 도안을 고르고, 먼저 손가락으로 따라가 봐요.', harder: '점이 21개인 공룡을 하거나, 자를 대고 반듯하게 이어요.',
      look: '다음 숫자를 스스로 찾는지, 점에서 점까지 멈추지 않고 긋는지 살펴봐요.', home: '숫자를 아직 모르면 어른이 “다음은 여기”라고 짚어 주세요. 숫자를 외우게 하려고 서두르지 않아도 돼요.',
    },
  },
  {
    id: 'grid', name: '모눈 따라 크게 그리기', kind: 'draw', grades: [3, 5], minutes: 35,
    intro: '작은 그림을 한 칸씩 옮겨 큰 그림으로 그려요.',
    materials: ['학습지 1장', '연필', '지우개', '색연필'], standards: ['4미02-03', '6미02-05'],
    options: [{id: 'pic', label: '그림', choices: Object.entries(COPY).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'grid', label: '모눈', choices: [['8', '48칸'], ['4', '12칸 (어려움)']]}],
    example: o => at(9, 7, gridArt(o, 32, false)) + arrow(44, 22, 56, 34, -0.2) + at(9, 40, gridArt(o, 76, true)),
    sheets: o => [{title: `모눈 따라 크게 그리기 · ${COPY[o.pic].name}`, note: '한 칸에 있는 선만 보고, 아래 같은 칸에 옮겨 그려요.', body: at(51, 10, gridArt(o, 88, false) + names(...GRID[o.grid], 88 / GRID[o.grid][0], 4.4)) + at(11, 96, gridArt(o, 172, false, false) + names(...GRID[o.grid], 172 / GRID[o.grid][0], 5.4)) + small(11, 236, '큰 그림의 가로와 세로는 작은 그림의 두 배쯤이에요.')}],
    steps: [
      {text: '작은 그림에서 한 칸을 골라요. 보기: 3번 줄의 다 칸.', art: o => at(12, 7, gridArt({...o, grid: '8'}, 56, false)) + stroke(boxPath(12 + 14, 7 + 14, 7, 7), 1.6, C.red)},
      {text: '선이 칸의 어디로 들어와 어디로 나가는지 봐요.', art: () => mini(boxPath(8, 12, 28, 28)) + mini(boxPath(44, 12, 28, 28)) + stroke('M8 32Q20 30 36 18', 1.6) + dot(8, 32, 1.8, C.red) + dot(36, 18, 1.8, C.red) + dot(44, 32, 1.8, C.red) + dot(72, 18, 1.8, C.red)},
      {text: '큰 모눈의 같은 칸에 연하게 옮겨 그려요.', art: o => { const u = newId('hf'); return `<clipPath id="${u}"><path d="${boxPath(12, 7, 30, 42)}"/></clipPath><g clip-path="url(#${u})">${at(12, 7, COPY[o.pic].art(false), 0.7)}</g>` + at(12, 7, gridArt({...o, grid: '8'}, 56, false, false)); }},
      {text: '선을 또렷하게 이은 다음 색칠해요.', art: o => at(12, 7, COPY[o.pic].art(true), 0.7) + stroke(boxPath(12, 7, 56, 42), 0.7)},
    ],
    mine: '좋아하는 사진이나 그림 위에 모눈을 긋고, 같은 방법으로 크게 그려 보세요.',
    guide: {
      goal: '모눈을 이용해 위치와 크기를 견주며 그림을 같은 비율로 크게 옮겨 그려요.',
      flow: [['5분', '칸의 이름을 부르며 자리 찾기 놀이를 해요.'], ['20분', '쉬운 칸부터 한 칸씩 옮겨 그려요.'], ['10분', '선을 다듬고 색칠해요.']],
      ask: ['이 선은 칸의 가운데보다 위에 있나요, 아래에 있나요?', '큰 그림의 한 칸은 작은 그림의 몇 배일까요?', '모눈이 없다면 무엇을 기준으로 그릴까요?'],
      easier: '바깥 선이 지나는 칸에 먼저 점만 찍고, 나중에 이어요.', harder: '12칸 모눈을 고르거나, 교실 벽에 붙일 큰 종이에 모둠이 나누어 그려요.',
      look: '칸 안에서 선의 자리를 살피며 그리는지 봐요. 똑같지 않아도 괜찮아요.', home: '하루에 두 줄씩 그려도 좋아요. 완성을 서두르지 말고 이어 그리게 해 주세요.',
    },
  },
  {
    id: 'comic', name: '네 컷 만화 그리기', kind: 'draw', grades: [1, 3, 5], minutes: 40,
    intro: '시작부터 마무리까지, 짧은 이야기를 만화로 그려요.',
    materials: ['학습지 1장', '연필', '검정 펜', '색연필'], standards: ['4미02-01', '6미01-04', '6미02-01'],
    options: [{id: 'start', label: '첫 장면', choices: Object.entries(START).map(([id, q]) => [id, q.name] as [string, string])}, {id: 'cuts', label: '칸 수', choices: [['4', '네 컷'], ['6', '여섯 컷']]}, {id: 'bubble', label: '말풍선', choices: [['on', '있어요'], ['off', '없어요']]}],
    example: o => [0, 1, 2, 3].map(i => at(5 + (i % 2) * 46, 6 + Math.floor(i / 2) * 46, shape(boxPath(0, 0, 43, 43), ['#EAF4FB', '#FFF6DD', '#FBE3E1', '#E6F5E3'][i], 1) + [
      o.start === 'free' || o.start === 'animal' ? at(21, 30, animal('rabbit', {color: true, sw: 1.5}), 0.27) : o.start === 'car' ? at(5, 37, car('casper', 33, {color: true, sw: 0.4})) : at(16, 38, house3d('home', true), 0.36),
      at(15, 30, animal('bear', {color: true, sw: 1.5}), 0.26) + bubble(22, 5, 18, 10, 26) + label(31, 12.4, '안녕!', 5),
      at(22, 24, shape(star(18, 9, 0.6), C.yellow, 0.8)) + label(22, 27, '쿵!', 9, {fill: C.red}),
      at(13, 29, animal('bear', {color: true, sw: 1.5}), 0.24) + at(31, 30, animal('rabbit', {color: true, sw: 1.5}), 0.22) + shape('M22 13C16 9 18 4 22 7C26 4 28 9 22 13Z', C.red, 0.5)][i])).join(''),
    sheets: o => [{title: `${o.cuts === '4' ? '네' : '여섯'} 컷 만화`, note: '칸마다 있는 작은 말을 보고 이야기를 이어 가요. 글보다 그림으로 먼저 보여 줘요.', body: comic(o)}],
    steps: [
      {text: '누가, 어디에서, 무엇을 하는 이야기인지 정해요.', art: () => at(18, 34, animal('rabbit', {color: true, sw: 1.6}), 0.28) + ['누가?', '어디서?', '무엇을?'].map((t, i) => bubble(38, 5 + i * 15, 30, 10, 42).replace(/L[\d.]+ [\d.]+L/, 'L') + label(53, 12 + i * 15, t, 5.4)).join('')},
      {text: '칸마다 막대 사람으로 간단히 그려 순서를 정해요.', art: () => [0, 1, 2, 3].map(i => at(6 + i * 17.5, 14, mini(boxPath(0, 0, 15.5, 26)) + stroke(ellPath(7.7, 8, 2.4) + `M7.7 10.400V17L${[4, 5, 3, 5][i]} 22M7.7 17L${[11, 10, 13, 11][i]} 22M${[3, 3, 2, 3][i]} ${[14, 11, 8, 9][i]}L7.7 12.500L${[12, 13, 13, 13][i]} ${[14, 11, 8, 9][i]}`, 0.8))).join('')},
      {text: '표정과 몸짓을 크게 그리고 말풍선에 짧게 써요.', art: () => mini(boxPath(12, 4, 56, 48)) + at(32, 36, animal('bear', {color: true, sw: 1.6}), 0.34) + bubble(36, 8, 28, 12, 44) + label(50, 16.4, '우아!', 6.4)},
      {text: '펜으로 선을 또렷하게 긋고 색칠해요.', art: () => mini(boxPath(12, 4, 56, 48), '#FFF6DD') + at(40, 28, shape(star(20, 9, 0.62), C.yellow, 0.8)) + label(40, 32, '쿵!', 11, {fill: C.red}) + crayon(70, 48, C.red, -150, 0.6)},
    ],
    mine: '마지막 칸을 두 가지로 그려 보고, 친구에게 어느 쪽이 더 재미있는지 물어보세요.',
    guide: {
      goal: '이야기의 흐름을 칸으로 나누고, 표정과 소리 글자로 느낌을 전해요.',
      flow: [['5분', '네 컷 만화를 보고 칸마다 하는 일을 찾아요.'], ['10분', '막대 사람으로 줄거리를 짜요.'], ['20분', '그림과 말풍선을 그리고 색칠해요.'], ['5분', '돌려 읽고 재미있는 칸을 칭찬해요.']],
      ask: ['세 번째 칸에서 무슨 일이 생기면 깜짝 놀랄까요?', '말 없이 표정만으로 마음을 보여 주려면 어떻게 할까요?', '큰 소리는 어떤 글자 모양이 어울릴까요?'],
      easier: '첫 장면이 그려진 도안을 고르고, 말풍선은 어른이 받아 적어 줘도 좋아요.', harder: '여섯 컷으로 늘리고, 멀리서 본 모습과 가까이서 본 모습을 섞어 그려요.',
      look: '칸과 칸이 이어지는지, 표정과 몸짓으로 이야기를 보여 주는지 살펴봐요.', home: '오늘 있었던 일을 네 컷 일기로 그려 보세요. 한 칸에 한 문장이면 충분해요.',
    },
  },
  {
    id: 'sense', name: '소리와 맛을 선으로', kind: 'draw', grades: [1, 3, 5], minutes: 40,
    intro: '듣고 맡고 맛본 느낌을 선과 색으로 나타내요.',
    materials: ['학습지 1장', '색연필, 크레파스, 사인펜', '들려줄 소리나 맛볼 음식'], standards: ['4미01-02', '6미01-01', '6미01-02'], safety: '음식은 알레르기가 있는지 먼저 확인해요. 모르는 것은 맛보거나 냄새 맡지 않아요.',
    options: [{id: 'what', label: '주제', choices: Object.entries(SENSE).map(([id, q]) => [id, q.name] as [string, string])}],
    example: () => [0, 1, 2, 3].map(i => at(5 + (i % 2) * 46, 6 + Math.floor(i / 2) * 46, feel(i))).join(''),
    sheets: o => [{title: `소리와 맛을 선으로 · ${SENSE[o.what].name}`, note: '무엇인지 알아볼 수 있는 그림 대신, 느낌을 선과 색과 모양으로만 나타내요.', body: sense(o)}],
    steps: [
      {text: '눈을 감고 하나에만 집중해 느껴요.', art: () => at(40, 28, animal('bear', {color: true, sw: 1.6}).replace(/<path[^>]*(?:M-19\.8 -3|M12\.2 -3)[^>]*\/>/g, ''), 0.5) + stroke('M28 27Q32 30 36 27M44 27Q48 30 52 27', 1.2) + stroke('M64 16Q70 26 64 36M70 12Q78 26 70 40', 1.2, C.blue)},
      {text: '빠른지 느린지, 날카로운지 부드러운지 말해 봐요.', art: () => LINES.slice(0, 3).map(([, d], i) => at(12, 13 + i * 15, stroke(d(56), 1.4, [C.teal, C.red, C.purple][i]))).join('')},
      {text: '어울리는 색을 두세 가지 고르고 선으로 그어요.', art: () => at(18, 6, feel(1)) + crayon(66, 44, C.orange, -145, 0.6)},
      {text: '떠오른 말을 적고, 친구 그림이 무엇인지 맞혀 봐요.', art: () => at(4, 14, feel(0), 0.72) + bubble(42, 12, 32, 14, 46) + label(58, 21.4, '빗소리?', 6)},
    ],
    mine: '좋아하는 노래 한 곡을 들으며, 처음부터 끝까지 선 하나로 이어 그려 보세요. 느린 곳과 빠른 곳이 보이나요?',
    guide: {
      goal: '눈에 보이지 않는 느낌을 선, 색, 모양으로 바꾸어 나타내요.',
      flow: [['5분', '여러 가지 선을 따라 그으며 손을 풀어요.'], ['20분', '하나씩 느끼고 네 칸에 나타내요.'], ['10분', '떠오른 말을 적고 서로 맞혀 봐요.'], ['5분', '같은 것을 다르게 나타낸 까닭을 이야기해요.']],
      ask: ['이 소리에 색이 있다면 무슨 색일까요?', '신맛은 둥근 모양일까요, 뾰족한 모양일까요?', '친구와 다르게 나타낸 까닭은 무엇일까요?'],
      easier: '두 칸만 하고, 큰 소리와 작은 소리처럼 차이가 뚜렷한 것을 골라요.', harder: '색을 하나만 쓰고 선의 굵기와 간격만으로 나타내 봐요.',
      look: '정답은 없어요. 느낌과 고른 선·색을 이어서 설명하는지 살펴봐요.', home: '집 안의 소리를 1분 동안 모아 보세요. 냉장고, 물소리, 발소리도 멋진 그림이 돼요.',
    },
  },
  {
    id: 'sign', name: '픽토그램 만들기', kind: 'draw', grades: [3, 5], minutes: 40,
    intro: '글자 없이도 누구나 알 수 있는 그림 표지판을 만들어요.',
    materials: ['학습지 1장', '연필', '지우개', '검정 사인펜', '색연필'], standards: ['4미01-04', '6미01-04'],
    options: [{id: 'kind', label: '표지판', choices: Object.entries(SIGN).map(([id, q]) => [id, q.name] as [string, string])}],
    example: o => { const all = ['no', 'care', 'info'], [a, b, c] = [o.kind, ...all.filter(x => x !== o.kind)], y = (q: string, v: number) => (q === 'care' ? v + 4 : v); return at(50, y(a, 34), board(a, 27, true) + icon[a](27)) + at(26, y(b, 80), board(b, 15, true) + icon[b](15)) + at(74, y(c, 80), board(c, 15, true) + icon[c](15)); },
    sheets: o => [{title: '픽토그램 만들기', note: '멀리서 잠깐 봐도 알 수 있게, 굵고 단순하게 그려요.', body: signSheet(o)}],
    steps: [
      {text: '학교에서 꼭 알려 주고 싶은 것을 하나 정해요.', art: o => bubble(10, 8, 60, 24, 24) + label(40, 23, SIGN[o.kind].eg, 6)},
      {text: '자세한 그림에서 꼭 필요한 모양만 남겨요.', art: () => at(20, 28, animal('cat', {color: true, sw: 1.8}), 0.36) + arrow(37, 28, 46, 28) + g('translate(62 28) scale(.36)', `<path d="${animalOutline('cat', false)}" fill="${INK}"/>` + dot(-14, -2, 5, '#fff') + dot(14, -2, 5, '#fff') + stroke('M-10 13Q0 20 10 13', 3, '#fff'))},
      {text: '작게 세 번 그려 보고 가장 쉬운 것을 골라요.', art: o => [0, 1, 2].map(i => at(15 + i * 25, o.kind === 'care' ? 32 : 28, board(o.kind, 10.5, i === 1) + (i === 1 ? icon[o.kind](10.5) : ''))).join('') + stroke(ellPath(40, 29, 14, 17), 1.2, C.red)},
      {text: '크게 그려 색칠하고, 친구에게 뜻을 물어봐요.', art: o => at(30, o.kind === 'care' ? 32 : 28, board(o.kind, 21, true) + icon[o.kind](21)) + bubble(54, 8, 22, 14, 60) + label(65, 18.4, '아하!', 6)},
    ],
    mine: '세 가지 모양의 표지판을 모두 만들어 우리 반 약속 표지판 모음을 꾸며 보세요.',
    guide: {
      goal: '그림이 뜻을 전하는 방법을 알고, 누구나 알아볼 수 있게 단순하게 나타내요.',
      flow: [['7분', '학교와 길에서 본 표지판을 떠올려요.'], ['8분', '알려 줄 것을 정하고 작게 그려 봐요.'], ['18분', '크게 그리고 색칠해요.'], ['7분', '서로의 표지판이 무슨 뜻인지 맞혀 봐요.']],
      ask: ['글자를 모르는 사람도 알 수 있을까요?', '모양과 색만 보고 어떤 느낌이 드나요?', '무엇을 빼면 더 알아보기 쉬울까요?'],
      easier: '물건 하나만 까맣게 칠해 그려요. 손바닥이나 신발처럼 모양이 뚜렷한 것이 좋아요.', harder: '색을 두 가지만 쓰거나, 휴대전화 그림 문자처럼 아주 작은 크기로도 그려 봐요.',
      look: '보는 사람을 생각하며 고쳐 그리는지, 필요 없는 것을 덜어 내는지 살펴봐요.', home: '산책하며 표지판을 다섯 개 찾아 사진으로 모아 보세요. 같은 모양끼리 묶으면 규칙이 보여요.',
    },
  },
  {
    id: 'calendar', name: '달력 꾸미기', kind: 'draw', grades: [1, 3, 5], minutes: 40,
    intro: '달마다 그림을 그려 우리만의 달력을 만들어요.',
    materials: ['학습지 1장', '연필', '색연필이나 물감', '검정 펜'], standards: ['4미01-04', '4미02-01', '6미02-03'],
    options: [{id: 'year', label: '해', choices: YEARS.map(y => [y, `${y}년`] as [string, string])}, {id: 'month', label: '달', choices: Array.from({length: 12}, (_, i) => [String(i + 1), `${i + 1}월`] as [string, string])}],
    example: o => { const [y, m] = YO(o); return shape(boxPath(12, 3, 76, 94), '#fff', 0.9) + at(16, 7, scenery(68, 40, m)) + label(50, 56, `${m}월`, 7) + at(16, 64, month(y, m, 68, 29, 3.2)); },
    sheets: o => { const [y, m] = YO(o); return [{title: `${y}년 ${m}월 달력`, note: `이달의 그림 주제: ${IDEA[m - 1]}. 다른 주제로 그려도 좋아요.`, body: shape(boxPath(0, 0, 190, 106), '#fff', 0.8) + label(95, 124, `${m}월`, 15) + small(0, 124, `${y}년`, 7) + at(0, 138, month(y, m, 190, 104, 6))}]; },
    steps: [
      {text: '이달에 떠오르는 날씨, 색, 있었던 일을 이야기해요.', art: o => bubble(10, 8, 60, 24, 24) + label(40, 23, IDEA[+o.month - 1], 5)},
      {text: '위쪽 칸에 이달을 나타내는 그림을 크게 그려요.', art: o => at(10, 8, scenery(60, 40, +o.month)) + crayon(68, 50, C.orange, -145, 0.6)},
      {text: '생일과 약속, 학교 행사를 날짜 칸에 적어요.', art: o => at(8, 12, month(+o.year, +o.month, 64, 38, 3.6)) + stroke(ellPath(8 + (64 / 7) * 3.5, 12 + (38 / rowsOf(...YO(o))) * 1.5, 5, 4), 1.2, C.red)},
      {text: '벽에 걸고, 다음 달은 다른 모둠이 맡아요.', art: o => stroke('M40 3L30 8M40 3L50 8', 0.7) + dot(40, 3, 1.2) + shape(boxPath(22, 8, 36, 45), '#fff', 0.8) + at(24, 10, scenery(32, 19, +o.month)) + at(24, 35, month(+o.year, +o.month, 32, 15, 1.7))},
    ],
    mine: '열두 모둠이 한 달씩 맡아 그리면 우리 반 달력 한 권이 돼요. 표지도 만들어 보세요.',
    guide: {
      goal: '달마다 다른 느낌을 색과 그림으로 나타내고, 생활에서 쓰는 물건을 직접 꾸며요.',
      flow: [['5분', '맡은 달에 떠오르는 것을 모아요.'], ['25분', '그림을 그리고 색칠해요.'], ['5분', '중요한 날을 적어요.'], ['5분', '완성한 달력을 걸고 소개해요.']],
      ask: ['이달을 색 하나로 나타낸다면 무슨 색일까요?', '그림과 숫자가 어울리게 하려면 어떻게 할까요?', '꼭 기억하고 싶은 날은 언제인가요?'],
      easier: '큰 그림 하나만 그리고 배경은 넓게 한 색으로 칠해요.', harder: '열두 달 그림에 같은 주인공이 나오게 이어 그려요.',
      look: '달의 느낌에 맞는 색과 소재를 고르는지, 그림과 글자를 어울리게 꾸미는지 살펴봐요.', home: '공휴일은 표시되어 있지 않아요. 집에 있는 달력을 보며 아이가 직접 빨간색으로 칠하게 해 주세요.',
    },
  },
];
