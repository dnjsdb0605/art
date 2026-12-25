import {CARS, CAR_IDS, angular, car, from, fullName, outline, steering, wheel} from './cars.ts';
import {C, arrow, at, boxPath, cut, ellPath, label, legend, poly, scissors, shape, stroke, type Activity, type Opts, type Sheet} from './lib.ts';

const isColor = (o: Opts) => o.look === 'color';
/** 길 위에 자르는 선이 있어요. 길 폭만큼 삐뚤어져도 괜찮아요 */
const road = (d: string, color: boolean, w = 17) => stroke(d, w + 0.8, '#8A93A0', 'style="stroke-linecap:butt"') + stroke(d, w, color ? '#F6F0DF' : '#fff', 'style="stroke-linecap:butt"') + cut(d, 1.1);
const LINES = {
  slant: ['M0 14L138 -14', 'M0 12L69 -16L138 12', 'M0 -14L46 16L92 -16L138 12', 'M0 12L34 -16L69 16L104 -16L138 12'],
  curve: ['M0 14Q69 -42 138 14', 'M0 0Q34 -38 69 0Q104 38 138 0', 'M0 0Q23 -34 46 0Q69 34 92 0Q115 -34 138 0', 'M0 0Q17.25 -32 34.5 0Q51.75 32 69 0Q86.25 -32 103.5 0Q120.75 32 138 0'],
};
/** 길 끝에서 기다리는 자동차. 앞이 오른쪽이에요 */
const waiting = (id: string, x: number, y: number, o: Opts, w = 44) => at(x, y, car(id, w, {color: isColor(o), sw: 0.45}));
const lane = (y: number) => stroke(`M-4 ${y}H194`, 0.3, '#C3C9D2');

function cards(o: Opts): string {
  const W = 45, H = 40, x0 = 5, y0 = 24, all = CAR_IDS, color = isColor(o);
  let s = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
    // 짝끼리 붙지 않게 뒤쪽 열 장은 세 칸씩 밀어요
    const i = r * 4 + c, id = all[i < 10 ? i : (i + 3) % 10], w = Math.min(36, (22 * CARS[id].L) / CARS[id].H);
    s += at(x0 + c * W + (W - w) / 2, y0 + r * H + 28, car(id, w, {color, sw: 0.4})) + label(x0 + (c + 0.5) * W, y0 + r * H + 36, CARS[id].name, 4.4);
  }
  for (let r = 0; r <= 5; r++) s += cut(`M${x0} ${y0 + r * H}h${4 * W}`, 1.1);
  for (let c = 0; c <= 4; c++) s += cut(`M${x0 + c * W} ${y0}v${5 * H}`, 1.1);
  return s + legend(5, 12, ['cut']) + label(185, 13.3, '가로줄은 어른이 먼저 잘라 긴 띠로 만들어 주세요', 4, {anchor: 'end', weight: 500});
}
function straight(o: Opts) {
  return from(o.car, 5).map((id, i) => {
    const y = 28 + i * 48, L = 74 + i * 17;
    return at(-10, y, road(`M0 0H${L}`, isColor(o))) + waiting(id, L - 6, y + 8, o) + (i ? lane(y - 25) : '');
  }).join('') + at(3, 14, scissors(0, 0, 0, 0.7));
}
function roads(o: Opts, kind: 'slant' | 'curve') {
  return from(o.car, 4).map((id, i) => {
    const y = 32 + i * 60, end = +LINES[kind][i].split(' ').pop()!;
    return at(-10, y, road(LINES[kind][i], isColor(o))) + waiting(id, 139, y + Math.max(-4, Math.min(12, end + 8)), o) + (i ? lane(y - 30) : '');
  }).join('') + at(3, 24, scissors(0, 0, 0, 0.7));
}
const WHEEL = 17;
/** 바퀴 없는 자동차. 바퀴 자리는 풀칠하는 회색 동그라미예요 */
function bare(id: string, w: number, color: boolean) {
  const c = CARS[id], s = w / c.L;
  return car(id, w, {color, sw: 0.6, wheels: false}) + c.axle.map(x => shape(ellPath(x * s, -c.R * s, WHEEL - 2.5), '#E3E6EB', 0.5, '#8A93A0', 'stroke-dasharray="1.6 1.6"') + label(x * s, -c.R * s + 1.6, '풀칠', 4.4, {weight: 500})).join('');
}
function wheels(o: Opts) {
  const color = isColor(o), c = CARS[o.car], w = Math.min(172, (74 * c.L) / c.H);
  const round = (x: number, y: number, R: number, inner: string) => at(x, y, inner + cut(ellPath(0, 0, R), 1.1));
  return at(95 - w / 2, 92, bare(o.car, w, color)) + label(95, 119, fullName(o.car), 5.5) + legend(62, 129, ['cut', 'glue'])
    + round(48, 172, 34, steering(30, color)) + round(134, 165, 27, shape(ellPath(0, 0, 24), color ? C.red : '#fff', 0.6) + shape(ellPath(0, 0, 18), '#fff', 0.6) + label(0, 7, '30', 20))
    + round(112, 220, WHEEL, wheel(WHEEL - 2, c.spokes, color, 0.6)) + round(156, 220, WHEEL, wheel(WHEEL - 2, c.spokes, color, 0.6))
    + label(48, 216, '① 핸들', 4.6) + label(134, 198.5, '② 표지판', 4.6) + label(134, 244, '③ 바퀴 두 개', 4.6);
}
const fit = (id: string, W = 164, H = 78) => Math.min(W, (H * CARS[id].L) / CARS[id].H);
function shapes(o: Opts, kind: 'angular' | 'round') {
  return from(o.car, 2).map((id, i) => {
    const w = fit(id), m = kind === 'angular' ? 5 : 4;
    return at(95 - w / 2, 100 + i * 118, (kind === 'angular' ? cut(poly(angular(id, w, m)), 1.1) : outline(id, w, m)) + car(id, w, {color: isColor(o), sw: 0.6})) + label(95, 114 + i * 118, fullName(id), 5.5);
  }).join('') + legend(5, 8, ['cut']);
}
const SHEETS: [string, string, (o: Opts) => string][] = [
  ['1단계 자동차 카드 · 짧은 직선', '짧은 세로줄을 싹둑싹둑 잘라요. 스무 장을 섞어 엎어 놓고 같은 차 두 장을 찾는 놀이를 해요.', cards],
  ['2단계 곧은 길 · 긴 직선', '종이 왼쪽 끝에서 출발해 길 끝의 자동차를 만나러 가요. 아래로 갈수록 길이 길어져요.', straight],
  ['3단계 비탈길 · 꺾이는 선', '뾰족한 곳에 닿으면 가위를 멈추고 종이를 돌린 다음, 다시 출발해요.', o => roads(o, 'slant')],
  ['4단계 굽은 길 · 부드러운 곡선', '가위는 앞만 보고 가요. 종이를 잡은 손이 핸들처럼 천천히 돌아요.', o => roads(o, 'curve')],
  ['5단계 바퀴 달기 · 동그라미', '큰 동그라미부터 차례로 잘라요. 바퀴는 자동차의 회색 자리에 풀로 붙여요.', wheels],
  ['6단계 각진 자동차 · 직선으로 한 바퀴', '곧은 선을 따라 자동차를 한 바퀴 빙 둘러 잘라요.', o => shapes(o, 'angular')],
  ['7단계 진짜 자동차 모양 · 곡선으로 한 바퀴', '자동차를 넓게 한 번 떼어 낸 다음, 굵은 선을 따라 천천히 잘라요.', o => shapes(o, 'round')],
];
const strip = (d: string, y: number) => at(6, y, stroke(d, 8.6, '#8A93A0') + stroke(d, 8, '#F6F0DF') + cut(d, 0.8));

export const CARCUT: Activity[] = [{
  id: 'cars', name: '자동차 가위질', kind: 'cut', grades: [0, 1], minutes: 15,
  intro: '짧은 직선부터 자동차 모양까지, 일곱 단계로 가위질을 익혀요.',
  materials: ['유아용 안전 가위', '풀', '색연필', '학습지 (하루 한 장)'], standards: ['4미02-02'],
  safety: '가위는 꼭 어른과 함께, 앉아서 써요. 건넬 때는 날을 감싸 쥐고 손잡이 쪽을 내밀어요.',
  options: [
    {id: 'step', label: '단계', choices: [['all', '모두 (7장)'], ['1', '1 짧은 직선'], ['2', '2 긴 직선'], ['3', '3 꺾이는 선'], ['4', '4 굽은 길'], ['5', '5 동그라미'], ['6', '6 각진 자동차'], ['7', '7 진짜 모양']]},
    {id: 'car', label: '자동차', choices: CAR_IDS.map(id => [id, fullName(id)] as [string, string])},
    {id: 'look', label: '그림', choices: [['color', '색이 있어요'], ['line', '내가 색칠해요']]},
  ],
  example: o => {
    const w = fit(o.car, 86, 42);
    return at(50 - w / 2, 48, outline(o.car, w, 3, 0.9) + car(o.car, w, {sw: 0.4})) + strip('M0 0H62', 61) + strip('M0 3L15 -3L31 3L46 -3L62 3', 75) + strip('M0 0Q8 -9 15.5 0Q23 9 31 0Q39 -9 46.5 0Q54 9 62 0', 90)
      + at(83, 76, wheel(12, CARS[o.car].spokes, true, 0.5));
  },
  sheets: o => SHEETS.filter((_, i) => o.step === 'all' || o.step === String(i + 1)).map(([title, note, draw]): Sheet => ({title, note, body: draw(o), nameOnly: true})),
  steps: [
    {text: '엄지는 작은 구멍, 나머지 손가락은 큰 구멍에 넣어요. 엄지가 하늘을 봐요.', art: () => scissors(32, 28, 0, 2.2)},
    {text: '짧은 선은 가위를 크게 벌려 한두 번에 싹둑 잘라요.', art: o => shape(boxPath(4, 14, 72, 28), '#fff') + cut('M28 14V42M52 14V42') + from(o.car, 3).map((id, i) => at(7 + i * 24, 33, car(id, 18, {sw: 0.3}))).join('') + scissors(28, 48, -90, 0.7)},
    {text: '길에서는 가위 끝을 다 닫지 말고 조금씩 앞으로 가요.', art: o => at(2, 28, road('M0 0H46', true, 14)) + at(48, 34, car(o.car, 30, {sw: 0.35})) + scissors(14, 28, 0, 0.8)},
    {text: '굽은 곳에서는 가위 대신 종이를 돌려요.', art: () => at(36, 28, wheel(17, 5, true, 0.5) + cut(ellPath(0, 0, 20), 1)) + arrow(60, 40, 60, 14, 0.35) + scissors(16, 30, 90, 0.7)},
    {text: '모양은 넓게 떼어 낸 다음, 굵은 선을 따라 한 바퀴 돌아요.', art: o => { const w = fit(o.car, 60, 34); return at(40 - w / 2, 44, outline(o.car, w, 3, 0.9) + car(o.car, w, {sw: 0.4})) + scissors(8, 50, -20, 0.6); }},
  ],
  mine: '오린 자동차를 큰 종이에 붙이고 도로, 신호등, 주차장을 그려 우리 동네를 만들어요.',
  guide: {
    goal: '곧은 선에서 굽은 선으로 나아가며, 종이를 돌려 원하는 모양대로 오려요.',
    flow: [['2분', '가위 쥐는 법과 안전 약속을 함께 확인해요.'], ['3분', '선을 손가락으로 따라가며 “부릉” 소리를 내 봐요.'], ['8분', '학습지 한 장을 천천히 오려요. 더 하고 싶어 해도 한두 장이면 충분해요.'], ['2분', '오린 자동차로 놀고 가위를 제자리에 둬요.']],
    ask: ['이 차는 어디로 가는 길일까요?', '굽은 길에서 어느 손이 움직였나요?', '두 자동차의 모양은 어디가 다른가요?'],
    easier: '종이를 어른이 팽팽하게 잡아 주세요. 조금 두꺼운 종이가 덜 휘어서 자르기 쉬워요.',
    harder: '‘내가 색칠해요’로 뽑아 색칠부터 해요. 7단계 자동차는 두꺼운 종이에 붙여 놀아요.',
    look: '선에서 벗어나도 괜찮아요. 가위를 바르게 쥐는지, 종이 잡은 손을 돌리는지, 스스로 끝까지 해 보는지를 살펴 주세요.',
    home: '쉽게 하면 다음 단계로 가고, 힘들어하면 앞 단계를 다른 자동차로 한 번 더 해요. 그림은 실제 차의 비율을 참고해 직접 그렸고, 자동차 회사에서 만든 자료는 아니에요.',
  },
}];
