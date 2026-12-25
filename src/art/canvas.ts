// 직접 만드는 도안: 화면에서 그리는 번호 색칠, 엉뚱한 생각 그물
import {C, GUIDE, INK, arrow, at, boxPath, crayon, dot, ellPath, g, label, legend, polar, shape, stroke, type Activity, type Opts} from './lib.ts';

const small = (x: number, y: number, t: string, size = 4.2, anchor = 'start') => label(x, y, t, size, {anchor, weight: 500, fill: GUIDE});

/* ───────── 내 그림 번호 색칠 ───────── */
/** 0은 빈칸(하양)이에요. 번호는 값에 들어가니 순서를 바꾸지 않아요 */
export const PALETTE: [string, string][] = [['하양', '#FFFFFF'], ['빨강', '#E8483D'], ['주황', '#F6923A'], ['노랑', '#FFD545'], ['초록', '#4FAE62'], ['하늘', '#86C9EE'], ['파랑', '#3569C9'], ['살구', '#F9CFA5'], ['갈색', '#8A5A38'], ['검정', '#30343B']];
export const SIZES = [12, 16, 24];
const START = ['0000000000000000', '0000000000000000', '0000011111000000', '0000155155100000', '0001555155510000', '0011111111111100', '0111111111111110', '3111111111111113', '1199111111199110', '0999900000999900', '0959900000995900', '0099000000099000', '4444444444444444', '4444444444444444', '0000000000000000', '0000000000000000'].join('');
/** 한 줄의 칸 수. 값이 이상하면 처음 그림을 써요 */
export const side = (v: string) => { const n = Math.sqrt(v.length); return SIZES.includes(n) && /^\d+$/.test(v) ? n : 0; };
const read = (v: string) => (side(v) ? v : START);
function grid(o: Opts, W: number, colored: (n: number) => boolean, numbers: boolean) {
  const v = read(o.pic), n = side(v), s = W / n;
  return [...v].map((ch, i) => { const c = +ch, x = (i % n) * s, y = Math.floor(i / n) * s, on = colored(c); return shape(boxPath(x, y, s, s), on ? PALETTE[c][1] : '#fff', numbers ? 0.35 : W / 400, on && !numbers ? '#0002' : '#8B93A0') + (numbers && c ? label(x + s / 2, y + s * 0.66, ch, s * 0.5, {weight: 500}) : ''); }).join('') + stroke(boxPath(0, 0, W, W), numbers ? 0.9 : W / 100);
}
const used = (o: Opts) => { const s = new Set(read(o.pic)); return PALETTE.map((_, i) => i).filter(i => i && s.has(String(i))); };

/* ───────── 엉뚱한 생각 그물 ───────── */
const WHO = ['할머니', '로봇', '고양이', '구름', '우리 반', '공룡', '소방차', '달팽이'];
const WHERE = ['바닷속', '교실', '달 위', '냉장고 안', '숲속', '무지개 끝', '시장', '꿈속'];
const DOES = ['춤을 춰요', '길을 잃어요', '빵을 구워요', '비밀을 말해요', '하늘을 날아요', '숨바꼭질해요', '노래를 만들어요', '선물을 줘요'];
const CARDS: [string, string, string[]][] = [['누가', C.red, WHO], ['어디에서', C.blue, WHERE], ['무엇을 해요', C.green, DOES]];
const HINT = ['보이는 것', '들리는 소리', '느낌과 기분', '떠오르는 색', '만약에…', '반대로 하면'];
const TOPIC: Record<string, string> = {none: '', season: '우리 동네의 겨울', future: '백 년 뒤의 학교', small: '개미만큼 작아진 나'};
const web = (o: Opts, W: number, H: number, words: string[][], z = 1) => { const cx = W / 2, cy = H / 2, p = HINT.map((_, i) => { const a = polar(0, 0, 1, (i * Math.PI) / 3 + Math.PI / 6); return [cx + a[0] * W * 0.345, cy + a[1] * H * 0.355] as const; });
  return p.map(([x, y]) => stroke(`M${cx} ${cy}L${x} ${y}`, 1.4 * z, '#8B93A0')).join('') + shape(ellPath(cx, cy, 31 * z, 19 * z), z < 1 ? '#FFF1C9' : '#fff', 1.1 * z) + (TOPIC[o.topic] ? label(cx, cy + 2 * z, TOPIC[o.topic], 6 * z) : z < 1 ? '' : small(cx, cy - 10, '주제', 4.4, 'middle'))
    + p.map(([x, y], i) => shape(ellPath(x, y, 25 * z, 14.5 * z), '#fff', 0.8 * z) + label(x, y - 6 * z, HINT[i], 4 * z, {weight: 500, fill: GUIDE}) + (words[i] ?? []).map((t, j) => label(x, y + (2 + j * 7) * z, t, 5.6 * z)).join('') + [-1, 1].map(d => { const dx = x < cx - 20 ? -1 : x > cx + 20 ? 1 : d, X = x + dx * 17 * z, Y = y + d * 27 * z; return stroke(`M${x + dx * 6 * z} ${y + d * 13.6 * z}L${X} ${Y - d * 6 * z}`, 0.8 * z, '#A3ABB7') + shape(ellPath(X, Y, 12 * z, 7 * z), '#fff', 0.6 * z); }).join('')).join(''); };
const card = (k: number, t: string, z = 1, c = false) => shape(boxPath(0, 0, 44 * z, 27 * z), c ? ['#FDE4E1', '#E0EDFB', '#E2F3E6'][k] : '#fff', 0.9) + stroke(`M${3 * z} ${3 * z}h${38 * z}`, [0.5, 1.6, 0.5][k] * z, c ? CARDS[k][1] : INK, k === 2 ? 'stroke-dasharray="1.5 1.5"' : '') + label(22 * z, 9.5 * z, CARDS[k][0], 3.8 * z, {weight: 500, fill: GUIDE}) + label(22 * z, 19 * z, t, (t.length > 7 ? 5.4 : 6) * z);
const sample = (z: number) => g(`scale(${z})`, shape(boxPath(0, 0, 80, 60), '#DDF1FB', 0.8) + shape('M0 48Q20 40 40 47T80 46V60H0Z', '#F2DDA8', 0.7) + shape('M28 40C22 40 22 30 29 30C29 22 42 21 44 28C52 24 58 32 53 37C52 41 48 40 46 40Z', '#fff', 0.8) + dot(35, 33, 1.2) + dot(43, 33, 1.2) + stroke('M36 36Q39 39 42 36M30 40L26 46M46 40L52 45', 0.9) + shape(boxPath(56, 34, 12, 10), '#C08552', 0.7) + shape(ellPath(62, 33, 8, 4), '#E9B26C', 0.7) + [[12, 12], [20, 22], [66, 14]].map(([x, y]) => stroke(ellPath(x, y, 2.4), 0.6, '#5A9CC4')).join(''));

export const CANVAS: Activity[] = [
  {
    id: 'pixel', name: '내 그림으로 번호 색칠', kind: 'color', grades: [1, 3, 5], minutes: 40,
    intro: '화면에 칸을 칠하거나 사진을 넣으면 번호 학습지가 돼요.',
    materials: ['컴퓨터, 태블릿이나 휴대폰', '인쇄한 학습지', '색연필'], standards: ['6미02-02', '4미02-05'],
    options: [{id: 'pic', label: '내 그림', pixels: true, def: START}],
    example: o => at(5, 5, grid(o, 90, () => true, false)),
    sheets: o => { const u = used(o); return [{title: '번호를 따라 칠해요', note: '번호에 맞는 색을 칠해요. 번호가 없는 칸은 비워 두거나 마음대로 칠해요.', body: at(0, 0, grid(o, 190, () => false, true)) + u.map((n, i) => at((i % 5) * 38, 197 + Math.floor(i / 5) * 15, shape(boxPath(0, 0, 11, 11), '#fff', 0.7) + label(5.5, 7.6, String(n), 6) + label(14, 7.5, PALETTE[n][0], 5, {anchor: 'start'}))).join('') + small(0, 238, '이 그림의 제목은') + stroke('M34 239H190', 0.35, '#AEB6C2')}]; },
    steps: [
      {text: '화면에서 색을 고르고 칸을 눌러 그림을 그려요.', art: o => at(17, 5, grid(o, 46, c => c !== 1, false)) + at(66, 34, shape('M-3 8V-6Q-3 -9 0 -9Q3 -9 3 -6V0L8 2Q10 3 9 7L7 13H-1L-6 6Q-5 3 -3 4', '#fff', 0.9))},
      {text: '또는 사진을 넣어요. 큰 모양이 또렷한 사진이 좋아요.', art: o => shape(boxPath(4, 14, 30, 24), '#DDF1FB', 0.9) + shape('M4 38L14 24L21 32L26 27L34 38Z', C.green, 0.7) + shape(ellPath(27, 20, 3), C.yellow, 0.6) + arrow(37, 26, 45, 26) + at(48, 12, grid(o, 28, () => true, false))},
      {text: '인쇄해서 번호에 맞는 색을 칠해요.', art: o => at(17, 5, grid(o, 46, c => c > 0 && c < 4, false)) + crayon(60, 40, C.red, -150, 0.7)},
      {text: '멀리서 보고 어떤 그림인지 맞혀 봐요.', art: o => at(17, 5, grid(o, 46, () => true, false))},
    ],
    mine: '친구와 학습지를 바꿔 칠해 보세요. 다 칠할 때까지 무슨 그림인지는 비밀이에요!',
    guide: {
      goal: '디지털 도구로 그림을 단순하게 바꾸고, 인쇄와 색칠로 이어 작품을 완성해요.',
      flow: [['5분', '확대한 화면이나 전광판에서 작은 네모를 찾아요.'], ['15분', '화면에서 칸을 칠해 도안을 만들어요.'], ['15분', '인쇄해 친구와 바꿔 칠해요.'], ['5분', '원래 그림과 견주어 이야기해요.']],
      ask: ['칸이 적을 때와 많을 때 무엇이 다른가요?', '꼭 남겨야 알아볼 수 있는 부분은 어디인가요?', '화면으로 그릴 때와 손으로 칠할 때의 느낌은 어떻게 다른가요?'],
      easier: '12칸을 고르고 하트나 얼굴처럼 큰 모양부터 그려요.', harder: '24칸으로 그림자 색까지 나누어 그리거나, 두 장을 이어 큰 그림을 만들어요.',
      look: '복잡한 모양을 단순하게 바꾸는지, 도구의 특징을 살려 고쳐 나가는지 살펴봐요.', home: '사진과 그림은 이 기기 안에서만 바뀌고 어디에도 보내거나 저장하지 않아요. 창을 닫으면 사라지니 PDF로 남겨 두세요.',
    },
  },
  {
    id: 'mind', name: '엉뚱한 생각 그물', kind: 'draw', grades: [3, 5], minutes: 45,
    intro: '낱말을 이어 가며 아무도 생각 못 한 주제를 찾아요.',
    materials: ['학습지 2장', '연필', '색연필', '가위', '그림을 그릴 종이'], standards: ['6미02-01', '4미02-01'],
    options: [{id: 'topic', label: '가운데 주제', choices: [['none', '비워 두기'], ['season', '우리 동네의 겨울'], ['future', '백 년 뒤의 학교'], ['small', '개미만큼 작아진 나']]}],
    example: () => at(2, 9, card(0, '구름', 0.66, true), 1, -8) + at(35, 6, card(1, '바닷속', 0.66, true)) + at(68, 4, card(2, '빵을 구워요', 0.66, true), 1, 8) + arrow(50, 27, 50, 36) + at(11, 39, sample(0.97)),
    sheets: o => [{title: '생각 그물', note: '가운데에 주제를 쓰고, 떠오르는 낱말을 바깥으로 이어 가요. 맞고 틀린 답은 없어요.', body: at(0, 2, web(o, 190, 196, [])) + label(0, 212, '가장 마음에 드는 낱말 두 개를 이으면?', 5, {anchor: 'start'}) + stroke('M0 225H190M0 238H190', 0.35, '#AEB6C2')},
      {title: '엉뚱한 주제 뽑기 카드', note: '카드를 오려 세 묶음으로 뒤집어 놓고, 한 장씩 뽑아 한 문장을 만들어요.', body: CARDS.flatMap(([, , w], k) => w.map((t, i) => at((i % 4) * 47.5 + 1.5, 2 + k * 76 + Math.floor(i / 4) * 31, card(k, t)))).join('') + legend(78, 238, ['cut'])}],
    steps: [
      {text: '가운데 주제에서 떠오르는 낱말을 이어 적어요.', art: o => at(2, 0, web(o, 76, 56, [['눈사람'], ['뽀드득'], ['포근함'], ['하양']], 0.32))},
      {text: '생각이 막히면 카드를 세 장 뽑아 문장을 만들어요.', art: () => CARDS.map(([, , w], k) => at(4 + k * 25, 18, card(k, [w[3], w[0], w[2]][k], 0.5, true))).join('')},
      {text: '문장을 작은 그림 두세 가지로 빠르게 그려 봐요.', art: () => [0, 1, 2].map(i => at(4 + i * 25, 16, shape(boxPath(0, 0, 22, 24), '#fff', 0.8) + [stroke('M5 14Q4 8 9 9Q12 4 15 9Q20 9 17 14Z', 0.8), stroke('M3 18H19M8 14Q11 8 14 14', 0.8), stroke('M4 5H18V19H4ZM8 12Q11 7 14 12', 0.8)][i])).join('') + stroke(ellPath(40, 28, 15, 15), 1.3, C.red)},
      {text: '하나를 골라 큰 종이에 완성하고 제목을 붙여요.', art: () => at(9, 5, sample(0.77))},
    ],
    mine: '빈 종이에 나만의 낱말 카드를 더해 보세요. 우리 반 친구들의 낱말을 모으면 더 엉뚱해져요.',
    guide: {
      goal: '낱말을 잇고 우연히 짝지으며 생각을 넓히고, 하나를 골라 표현 주제로 발전시켜요.',
      flow: [['8분', '가운데 낱말 하나로 함께 생각 그물을 만들어 봐요.'], ['10분', '저마다 생각 그물을 채워요.'], ['7분', '카드를 뽑아 문장을 만들고 소리 내어 읽어요.'], ['20분', '작은 그림으로 시험해 보고 하나를 그려요.']],
      ask: ['처음 떠오른 생각과 마지막 생각은 얼마나 다른가요?', '어울리지 않는 두 낱말을 이으니 어떤 장면이 보이나요?', '왜 이 생각을 골랐나요?'],
      easier: '카드 두 종류(누가, 무엇을)만 뽑아 바로 그려요.', harder: '같은 문장으로 모둠 친구들이 저마다 그려, 서로 다른 해석을 견주어요.',
      look: '생각을 멈추지 않고 이어 가는지, 여러 생각을 견주어 하나를 고르는지 살펴봐요.', home: '잠들기 전에 카드 세 장을 뽑아 이야기 짓기 놀이를 해 보세요.',
    },
  },
];
