// 화면에서 시작하는 미술 세 가지: 내 이름 만다라, 만화경 그리기, 사진으로 만드는 한 줄 그림
import {C, GUIDE, INK, arrow, at, boxPath, crayon, dot, ellPath, esc, f, g, label, newId, polar, poly, shape, stroke, type Activity, type Opts, type Pt} from './lib.ts';

const range = (n: number) => Array.from({length: n}, (_, i) => i);
const small = (x: number, y: number, t: string, size = 4.2) => label(x, y, t, size, {anchor: 'start', weight: 500, fill: GUIDE});
const titleLine = (y: number, t = '작품 제목') => small(0, y, t) + stroke(`M22 ${y + 1}H190`, 0.35, '#AEB6C2');
const RAIN = ['#F0564A', '#F89B3C', '#FFD24A', '#57B36A', '#4A90E2', '#9B72D6', '#F78DA7', '#3DB2A8'];

/* ───────── 내 이름 만다라 ───────── */
/** 반지름 100 원 안에 글자를 n번 돌려 놓아요. 바깥 글자가 크고 안으로 갈수록 작아져요 */
export function nameRings(word: string, n: number) {
  const ch = [...(word.trim() || '봄날')].slice(0, 5), w = 2 * Math.sin(Math.PI / n) * 0.96, cap = w / (1 + w / 2), R = 90;
  const q = Math.min(cap, 1 - (26 / R) ** (1 / ch.length)); let r = R;
  return {ch: ch.map(t => { const s = r * q, m = r - s / 2; r -= s; return {t, s, m}; }), inner: r};
}
function nameMandala(o: Opts, paint: (i: number, j: number) => string, sw = 0.7) {
  const n = +o.n, {ch, inner} = nameRings(o.word, n), petal = (r0: number, r1: number, half: number) => { const [a, b] = [polar(0, 0, (r0 + r1) / 2, -half), polar(0, 0, (r0 + r1) / 2, half)]; return `M0 ${f(-r0)}Q${f(a[0])} ${f(a[1])} 0 ${f(-r1)}Q${f(b[0])} ${f(b[1])} 0 ${f(-r0)}Z`; };
  const turn = (i: number, s: string, off = 0) => g(`rotate(${f(((i + off) * 360) / n)})`, s), bg = paint(-1, 0) !== '#fff';
  return shape(ellPath(0, 0, 97), bg ? '#FFF7E6' : '#fff', sw * 1.4) + shape(ellPath(0, 0, 92), bg ? '#EAF4FB' : '#fff', sw) + range(n * 4).map(i => { const p = polar(0, 0, 94.5, (i * 2 * Math.PI) / (n * 4)); return shape(ellPath(p[0], p[1], 1.4), paint(i, 0), sw * 0.6); }).join('')
    + range(n).map(i => turn(i, stroke(`M0 ${f(-inner)}V-92`, sw * 0.8), 0.5)).join('')
    + range(n).map(i => turn(i, (o.look === 'twin' && i % 2 ? g('scale(-1 1)', letters(ch, i, paint, sw)) : letters(ch, i, paint, sw)))).join('')
    + shape(ellPath(0, 0, inner), bg ? '#fff' : '#fff', sw) + range(n).map(i => turn(i, shape(petal(inner * 0.24, inner * 0.96, 0.42), paint(i, 5), sw * 0.8))).join('') + range(n).map(i => turn(i, shape(petal(inner * 0.2, inner * 0.62, 0.34), paint(i, 6), sw * 0.7), 0.5)).join('') + shape(ellPath(0, 0, inner * 0.22), paint(2, 0), sw * 0.8);
}
const letters = (ch: {t: string; s: number; m: number}[], i: number, paint: (i: number, j: number) => string, sw: number) => ch.map((c, j) => `<text x="0" y="${f(-c.m + c.s * 0.35)}" font-size="${f(c.s)}" text-anchor="middle" class="big" fill="${paint(i, j + 1)}" stroke="${INK}" stroke-width="${f(sw)}" stroke-linejoin="round">${esc(c.t)}</text>`).join('');
const nameC = (i: number, j: number) => RAIN[(i * (j % 2 ? 1 : 3) + j * 3 + 8) % 8], white = () => '#fff';

/* ───────── 만화경 그리기 ───────── */
export type Stroke = Pt[];
/** "x,y x,y|x,y ..." 0~200 정수. 가운데가 100,100이에요. 이상한 값은 버려요 */
export const readLines = (v: string): Stroke[] => v.split('|').slice(0, 400).map(s => s.split(' ').map(p => p.split(',').map(Number) as Pt).filter(p => p.length === 2 && p.every(n => Number.isFinite(n) && n >= 0 && n <= 200))).filter(s => s.length > 0);
export const writeLines = (s: Stroke[]) => s.map(l => l.map(p => p.map(Math.round).join(',')).join(' ')).join('|');
const KDEF = '100,18 108,24 116,34 118,46 112,58 100,66|100,30 105,36 106,44 100,52|100,8 118,14 134,8 148,18|122,40 134,30 146,34 148,46 138,54 126,50 122,40|134,38 138,42 134,46|112,72 122,64 130,68 126,78 116,82';
export const smooth = (p: Stroke) => (p.length < 2 ? ellPath(p[0][0] - 100, p[0][1] - 100, 1.2) : `M${f(p[0][0] - 100)} ${f(p[0][1] - 100)}` + p.slice(1, -1).map((q, i) => `Q${f(q[0] - 100)} ${f(q[1] - 100)} ${f((q[0] + p[i + 2][0]) / 2 - 100)} ${f((q[1] + p[i + 2][1]) / 2 - 100)}`).join('') + `L${f(p.at(-1)![0] - 100)} ${f(p.at(-1)![1] - 100)}`);
/** 그린 선 하나를 n번 돌리고 거울처럼 뒤집어요. 가운데가 0, 반지름 100 */
export function kaleido(v: string, n: number, sw: number, color: (i: number) => string, upto = 1) {
  const s = readLines(v), id = newId('kc'), one = (s.length || v === 'x' ? s : readLines(KDEF)).map((l, i) => stroke(smooth(l), sw, color(i))).join(''), m = Math.max(1, Math.round(n * upto));
  return `<clipPath id="${id}"><path d="${ellPath(0, 0, 97)}"/></clipPath>` + shape(ellPath(0, 0, 97), '#fff', sw * 1.3) + `<g clip-path="url(#${id})">${range(m).map(i => g(`rotate(${f((i * 360) / n)})`, one + g('scale(-1 1)', one))).join('')}</g>`;
}
const ink = () => INK, rain = (i: number) => RAIN[i % 8];

/* ───────── 사진이 한 줄 그림으로 ───────── */
export const PN = 48;
/** 사진을 넣기 전 보기: 달을 보는 고양이. 0은 밝고 9는 어두워요 */
const CAT = (() => {
  const e = (x: number, y: number, a: number, b: number, w: number, h: number) => ((x - a) / w) ** 2 + ((y - b) / h) ** 2, tri = (x: number, y: number, k: number) => y < 0.36 && y > 0.12 && Math.abs(x - k) < (y - 0.1) * 0.42;
  return range(PN * PN).map(i => { const x = ((i % PN) + 0.5) / PN, y = (Math.floor(i / PN) + 0.5) / PN, h = e(x, y, 0.5, 0.47, 0.31, 0.27), body = e(x, y, 0.5, 1.02, 0.36, 0.3);
    const eye = Math.min(e(x, y, 0.37, 0.43, 0.068, 0.078), e(x, y, 0.63, 0.43, 0.068, 0.078)), shine = Math.min(e(x, y, 0.35, 0.4, 0.026, 0.028), e(x, y, 0.61, 0.4, 0.026, 0.028));
    if (eye < 1) return shine < 1 ? 0 : 9;
    if (e(x, y, 0.5, 0.55, 0.045, 0.03) < 1) return 9;
    if (y > 0.57 && y < 0.65 && Math.abs(Math.hypot(Math.abs(x - 0.5) - 0.05, y - 0.585) - 0.05) < 0.014) return 8;
    if (h >= 1 && (tri(x, y, 0.29) || tri(x, y, 0.71))) return Math.abs(x - (x < 0.5 ? 0.29 : 0.71)) < (y - 0.17) * 0.24 ? 3 : 1;
    if (h < 1) return (Math.abs(x - 0.5) < 0.11 && y < 0.33 && Math.floor((x - 0.39) * 23) % 2 === 0) || (Math.abs(x - 0.5) > 0.2 && Math.abs(y - 0.55 - (Math.abs(x - 0.5) - 0.2) * 0.2) < 0.012) ? 7 : h > 0.86 ? 3 : 1;
    if (body < 1) return body > 0.86 ? 4 : 2;
    return Math.min(8, Math.round(5 + Math.hypot(x - 0.5, y - 0.5) * 4)); }).join('');
})();
const readTone = (v: string) => (/^\d+$/.test(v) && v.length === PN * PN ? v : CAT);
/** 0(밝음)~1(어두움). 칸 사이는 부드럽게 이어요 */
export function tone(v: string) {
  const s = readTone(v), at2 = (x: number, y: number) => +s[Math.max(0, Math.min(PN - 1, y)) * PN + Math.max(0, Math.min(PN - 1, x))];
  return (u: number, w: number) => { const x = u * PN - 0.5, y = w * PN - 0.5, a = Math.floor(x), b = Math.floor(y), p = x - a, q = y - b; return ((at2(a, b) * (1 - p) + at2(a + 1, b) * p) * (1 - q) + (at2(a, b + 1) * (1 - p) + at2(a + 1, b + 1) * p) * q) / 9; };
}
/** 한 변 W인 네모 안에 그려요. rows가 클수록 자세해요 */
export function photoArt(v: string, style: string, W: number, rows: number, color: string, upto = 1) {
  const d = tone(v);
  if (style === 'wave') { const gap = W / rows, step = gap / 4.6; return stroke(range(Math.round(rows * upto)).map(i => { const y = (i + 0.5) * gap; let out = ''; for (let x = 0, k = 0; x <= W; x += step, k++) out += `${k ? 'L' : 'M'}${f(x)} ${f(y + (k % 2 ? 1 : -1) * gap * 0.62 * d(x / W, y / W) ** 1.25)}`; return out; }).join(''), Math.max(0.28, W / 420), color); }
  if (style === 'dots') { const gap = W / rows; return `<path fill="${color}" d="${range(Math.round(rows * upto)).flatMap(j => range(rows + 1).map(i => { const x = (i + (j % 2 ? 0 : 0.5)) * gap, y = (j + 0.5) * gap, r = x > W ? 0 : gap * 0.66 * Math.sqrt(d(x / W, y / W)); return r < gap * 0.12 ? '' : `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`; })).join('')}"/>`; }
  const turns = rows / 2, R = W / 2, gap = R / turns, a: Pt[] = [], b: Pt[] = [], end = turns * 2 * Math.PI * upto;
  for (let th = 0.6; th < end; th += Math.min(0.35, 2.1 / Math.max(6, (th * gap) / (2 * Math.PI)) * (W / 190))) { const r = (th * gap) / (2 * Math.PI), [x, y] = polar(R, R, r, th), h = gap * (0.055 + 0.41 * d(x / W, y / W) ** 1.15); a.push(polar(R, R, r + h, th)); b.push(polar(R, R, r - h, th)); }
  return `<path fill="${color}" d="${poly([...a, ...b.reverse()])}"/>`;
}
/** 왼쪽은 밝고 오른쪽은 어두운 띠 */
const RAMP = range(PN * PN).map(i => Math.floor(((i % PN) / PN) * 10)).join('');
const PALE = '#B4BBC6';

export const DIGITAL: Activity[] = [
  {
    id: 'namering', name: '내 이름 만다라', kind: 'color', grades: [1, 3, 5], minutes: 40,
    intro: '내 이름이 꽃처럼 돌아 하나뿐인 무늬가 돼요.',
    materials: ['학습지 1장', '색연필이나 사인펜'], standards: ['6미02-02', '4미01-04', '6미02-03'],
    options: [{id: 'word', label: '이름이나 낱말 (5자까지)', text: true, max: 5, def: '봄날'}, {id: 'n', label: '몇 번 돌릴까요', choices: [['8', '여덟 번'], ['6', '여섯 번'], ['12', '열두 번']]}, {id: 'look', label: '글자 놓기', choices: [['plain', '그대로 돌리기'], ['twin', '거울처럼 마주 보기']]}],
    example: o => at(50, 50, nameMandala(o, nameC, 1), 0.5),
    sheets: o => [{title: '내 이름 만다라', note: '같은 자리의 글자는 같은 색으로 칠하면 무늬가 살아나요. 가운데부터 바깥으로 칠해요.', body: at(95, 100, nameMandala(o, white, 0.62), 0.97) + label(0, 214, '이 이름에 어울리는 느낌을 색 세 가지로 고르면?', 5.2, {anchor: 'start'}) + range(3).map(i => shape(ellPath(12 + i * 26, 229, 8.5), '#fff', 0.7)).join('') + small(84, 230, '고른 까닭') + stroke('M103 231H190', 0.35, '#AEB6C2')}],
    steps: [
      {text: '이름이나 좋아하는 낱말을 적고 인쇄해요.', art: o => shape(boxPath(8, 18, 34, 16), '#fff', 1) + label(25, 29, ([...o.word.trim()].slice(0, 5).join('') || '봄날'), 8) + arrow(44, 26, 51, 26) + at(65, 28, nameMandala(o, white, 1.6), 0.135)},
      {text: '느낌에 어울리는 색 세 가지를 골라요.', art: () => [C.red, C.yellow, C.blue].map((v, i) => crayon(20, 16 + i * 12, v, 0, 1.7)).join('')},
      {text: '한 글자를 칠했으면, 같은 자리의 글자를 모두 같은 색으로 칠해요.', art: o => at(40, 28, nameMandala(o, (_i, j) => (j === 1 ? C.red : '#fff'), 1.2), 0.27)},
      {text: '남은 칸을 채우고 멀리서 봐요. 글자가 무늬로 보이나요?', art: o => at(40, 28, nameMandala(o, nameC, 1.2), 0.27)},
    ],
    mine: '친구의 이름으로 만들어 생일에 선물해 보세요. ‘거울처럼 마주 보기’를 고르면 이름이 비밀 무늬로 숨어요.',
    guide: {goal: '글자를 조형 요소로 바라보고 반복과 대칭으로 나를 나타내는 무늬를 만들어요.',
      flow: [['5분', '내 이름의 뜻과 느낌을 나눠요.'], ['5분', '화면에서 이름을 넣고 돌리는 수를 골라요.'], ['25분', '색 규칙을 정해 칠해요.'], ['5분', '이름을 가리고 누구의 무늬인지 맞혀요.']],
      ask: ['내 이름은 어떤 색과 어울리나요?', '돌리는 수를 바꾸면 느낌이 어떻게 달라지나요?', '글자가 무늬로 보이기 시작한 때는 언제인가요?'],
      easier: '두 글자와 ‘여섯 번’을 골라 칸을 크게 해요.', harder: '글자 속에도 작은 무늬를 채우거나, 오려서 이름표나 책갈피로 써요.', look: '색의 규칙을 스스로 정하고 지키는지, 느낌과 색을 이어 말하는지 살펴봐요.', home: '적은 이름은 어디에도 보내거나 저장하지 않아요. 가족 이름을 모두 만들어 냉장고에 붙여 보세요.'},
  },
  {
    id: 'kaleido', name: '만화경 그리기', kind: 'color', grades: [0, 1, 3, 5], minutes: 40,
    intro: '화면에 선 하나를 그으면 눈꽃처럼 사방으로 퍼져요.',
    materials: ['컴퓨터, 태블릿이나 휴대폰', '인쇄한 학습지', '색연필'], standards: ['6미02-02', '4미02-03', '6미02-05'],
    options: [{id: 'n', label: '거울 수', choices: [['8', '여덟'], ['6', '여섯'], ['12', '열둘'], ['4', '넷']]}, {id: 'draw', label: '내 그림', lines: true, def: KDEF}],
    example: o => at(50, 50, kaleido(o.draw, +o.n, 1.6, rain), 0.5),
    sheets: o => [{title: '내가 그린 만화경', note: '선으로 막힌 칸을 색칠해요. 마주 보는 칸을 같은 색으로 칠하면 더 만화경 같아요.', body: at(95, 100, kaleido(o.draw, +o.n, 0.75, ink), 0.97) + titleLine(218) + small(0, 234, '선이 몇 번씩 되풀이되었나요?') + stroke('M58 235H190', 0.35, '#AEB6C2')}],
    steps: [
      {text: '화면의 둥근 판에 선을 하나 그어요.', art: o => at(40, 28, shape(ellPath(0, 0, 97), '#fff', 2) + stroke(range(+o.n).map(i => { const p = polar(0, 0, 97, (i * 2 * Math.PI) / +o.n); return `M0 0L${f(p[0])} ${f(p[1])}`; }).join(''), 1, '#C9CED6') + stroke(smooth(readLines(KDEF)[0]), 5, C.red), 0.27)},
      {text: '거울처럼 똑같은 선이 사방에 나타나요.', art: o => at(40, 28, kaleido(KDEF.split('|')[0], +o.n, 3, () => C.red), 0.27)},
      {text: '빈 곳을 보며 선을 더해요. 선끼리 만나면 칸이 생겨요.', art: o => at(40, 28, kaleido(o.draw, +o.n, 2, ink), 0.27)},
      {text: '인쇄해서 칠하거나, 화면에서 바로 색칠해요.', art: o => at(40, 28, kaleido(o.draw, +o.n, 3, rain), 0.27)},
    ],
    mine: '눈을 감고 선 하나를 그어 보세요. 뜻하지 않은 선이 어떤 꽃이 되는지 지켜봐요.',
    guide: {goal: '디지털 도구의 대칭 기능을 탐색하며 우연과 계획을 오가는 무늬를 만들어요.',
      flow: [['5분', '거울 두 장 사이에 물건을 놓고 몇 개로 보이는지 세요.'], ['12분', '화면에서 선을 그으며 거울 수를 바꿔 봐요.'], ['18분', '인쇄해 색칠해요.'], ['5분', '서로의 무늬에서 처음 그은 선을 찾아요.']],
      ask: ['가운데 가까이 그린 선과 가장자리에 그린 선은 어떻게 달라 보이나요?', '거울 수가 늘면 느낌이 어떻게 바뀌나요?', '손으로 그렸다면 얼마나 걸렸을까요?'],
      easier: '거울을 넷으로 하고 점만 콕콕 찍어 봐요.', harder: '사계절처럼 주제를 정하고, 선의 느낌만으로 나타내요.', look: '되돌리고 다시 그리며 스스로 고쳐 나가는지, 도구의 특징을 찾아 쓰는지 살펴봐요.', home: '그림은 이 기기 안에만 있고 창을 닫으면 사라져요. 마음에 들면 바로 PDF로 남겨 두세요.'},
  },
  {
    id: 'photo', name: '사진이 한 줄 그림으로', kind: 'draw', grades: [3, 5], minutes: 45,
    intro: '사진을 달팽이 줄 하나로 바꾸고, 펜으로 따라 그려요.',
    materials: ['컴퓨터, 태블릿이나 휴대폰', '인쇄한 학습지', '검은 사인펜'], standards: ['6미02-02', '6미02-03', '6미01-01'],
    options: [{id: 'pic', label: '내 사진', photo: true, def: CAT}, {id: 'line', label: '그리는 방법', choices: [['spiral', '달팽이 한 줄'], ['wave', '떨리는 줄'], ['dots', '크고 작은 점']]}, {id: 'ink', label: '학습지', choices: [['trace', '연하게 (따라 그리기)'], ['done', '진하게 (완성 모습)']]}],
    example: o => at(3, 3, photoArt(o.pic, o.line, 94, 44, INK)),
    sheets: o => [{title: '사진이 한 줄 그림으로', note: o.ink === 'done' ? '완성한 모습이에요. 멀리서 보고, 다시 가까이에서 봐요.' : {spiral: '가운데에서 시작해 회색 줄을 따라가요. 굵은 곳은 굵게, 가는 곳은 가늘게!', wave: '왼쪽에서 오른쪽으로 한 줄씩 따라가요. 많이 떨리는 곳이 어두운 곳이에요.', dots: '회색 점을 하나씩 칠해요. 큰 점이 모인 곳이 어두운 곳이에요.'}[o.line]!, body: photoArt(o.pic, o.line, 190, o.line === 'dots' ? 46 : 60, o.ink === 'done' ? INK : PALE) + (o.line === 'spiral' && o.ink !== 'done' ? dot(95, 95, 1.2, C.red) : '') + small(0, 206, '가까이에서 보면') + stroke('M34 207H190', 0.35, '#AEB6C2') + small(0, 222, '멀리서 보면') + stroke('M34 223H190', 0.35, '#AEB6C2') + titleLine(238)}],
    steps: [
      {text: '얼굴이나 물건이 크게 나온 사진을 골라 넣어요.', art: o => shape(boxPath(8, 12, 30, 32), '#fff', 0.9) + at(10, 14, `<g opacity=".5">${photoArt(o.pic, 'dots', 26, 26, INK)}</g>`) + arrow(41, 28, 48, 28) + at(50, 15, photoArt(o.pic, o.line, 26, 20, INK))},
      {text: '연하게 인쇄한 줄을 검은 펜으로 따라가요.', art: o => at(16, 4, photoArt(o.pic, o.line, 48, 26, PALE) + photoArt(o.pic, o.line, 48, 26, INK, 0.45)) + at(58, 40, shape('M0 0L4 -2.4H22V2.4H4Z', INK, 0.5), 0.8, 40)},
      {text: '어두운 곳은 검게 모이고, 밝은 곳은 비워져요. 사진과 견주며 그려요.', art: o => at(17, 3, photoArt(RAMP, o.line, 46, 22, INK)) + label(8, 29, '밝음', 4.4, {weight: 500}) + label(71, 29, '어두움', 4.4, {weight: 500})},
      {text: '세 걸음 물러나 봐요. 줄이 그림으로 보이나요?', art: o => at(16, 4, photoArt(o.pic, o.line, 48, 26, INK))},
    ],
    mine: '한 줄을 다 그린 다음, 배경에 색을 옅게 칠해 보세요. 줄은 그대로인데 느낌이 달라져요.',
    guide: {goal: '사진의 밝고 어두움을 선의 굵기와 떨림, 점의 크기로 바꾸며 명암의 원리를 이해해요.',
      flow: [['5분', '신문 사진을 돋보기로 보며 점을 찾아요.'], ['8분', '사진을 넣고 세 가지 방법을 견주어요.'], ['25분', '펜으로 따라 그려요.'], ['7분', '멀리 걸고 가까이와 멀리에서 감상해요.']],
      ask: ['선은 검은색 하나인데 왜 회색이 보일까요?', '어떤 사진이 한 줄 그림에 잘 어울리나요?', '세 가지 방법은 느낌이 어떻게 다른가요?'],
      easier: '진하게 인쇄한 완성 모습을 보고, 절반만 따라 그려요.', harder: '빈 종이에 연필로 달팽이 줄을 긋고, 사진을 보며 굵기를 스스로 정해요.', look: '밝고 어두운 곳을 가려 선의 굵기를 바꾸는지, 끝까지 차분히 이어 가는지 살펴봐요.', home: '사진은 이 기기 안에서만 바뀌고 어디에도 보내거나 저장하지 않아요. 다른 사람의 사진을 쓸 때는 먼저 물어보세요.'},
  },
];
