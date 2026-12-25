import {ANIMALS, animal} from './animals.ts';
import {C, GUIDE, arrow, at, boxPath, dot, ellPath, fold, label, shape, stroke, type Activity, type Opts} from './lib.ts';
import {HALVES, HALF_CHOICES, whole} from './shapes.ts';

const STEP = ['얼굴', '귀', '눈·코·입', '몸', '무늬'];
const grid = (W: number, H: number, s: number) => { let d = ''; for (let x = s; x < W; x += s) d += `M${x} 0V${H}`; for (let y = s; y < H; y += s) d += `M0 ${y}H${W}`; return stroke(d, 0.25, '#B9C1CC'); };

/** 감상 활동 보기로 쓰려고 직접 그린 그림이에요 */
const moonCat = (W = 100, H = 72) => shape(boxPath(0, 0, W, H), '#2E4374', 0.8) + shape(ellPath(74, 20, 11), '#FFE08A', 0.6) + [[14, 12], [32, 22], [50, 9], [92, 40], [22, 36]].map(([x, y]) => dot(x, y, 0.9, '#FFE9B0')).join('')
  + shape(`M0 ${H}V54Q28 38 54 52T${W} 48V${H}Z`, '#4E7F63', 0.6) + at(36, 40, animal('cat', {color: true, body: true, sw: 1.6}), 0.24);

const lines = (y: number, n: number, gap = 10, x = 0, w = 190) => Array.from({length: n}, (_, i) => stroke(`M${x} ${y + i * gap}H${x + w}`, 0.35, '#AEB6C2')).join('');
const head = (x: number, y: number, t: string) => label(x, y, t, 5.2, {anchor: 'start'});
const WORDS = ['포근한', '쓸쓸한', '신나는', '조용한', '차가운', '씩씩한', '신비한', '답답한', '산뜻한', '무거운'];
function viewSheet(o: Opts) {
  const top = head(0, 5, '작품 이름') + stroke('M28 6H105', 0.35, '#AEB6C2') + head(112, 5, '만든 사람') + stroke('M140 6H190', 0.35, '#AEB6C2');
  if (o.level === '3') return top
    + head(0, 20, '1. 30초 동안 가만히 보고, 떠오르는 대로 작게 그려요') + shape(boxPath(0, 25, 190, 72), '#fff', 0.7)
    + head(0, 110, '2. 가장 먼저 눈에 들어온 것 세 가지') + [0, 1, 2].map(i => shape(boxPath(i * 65, 115, 60, 18), '#fff', 0.5) + label(i * 65 + 4, 121, String(i + 1), 4.4, {fill: GUIDE})).join('')
    + head(0, 147, '3. 작품과 어울리는 말에 ○표 하고, 없으면 새로 적어요') + WORDS.map((w, i) => label(14 + (i % 5) * 32, 158 + Math.floor(i / 5) * 11, w, 5, {weight: 500})).join('') + stroke('M163 160H190M163 171H190', 0.35, '#AEB6C2')
    + head(0, 186, '4. 궁금한 점을 질문으로 만들어요') + label(0, 198, '작품에게', 4.6, {anchor: 'start', weight: 500}) + lines(199, 1, 10, 24, 166) + label(0, 211, '만든 사람에게', 4.6, {anchor: 'start', weight: 500}) + lines(212, 1, 10, 34, 156)
    + head(0, 228, '5. 내가 제목을 다시 짓는다면?') + lines(242, 1);
  return top
    + head(0, 20, '1. 무엇이 보이나요? (내용)') + lines(31, 2)
    + head(0, 56, '2. 어떻게 나타냈나요? (형식)') + ['재료와 도구', '선·모양·색', '되풀이·대비·균형'].map((t, i) => shape(boxPath(i * 64.5, 61, 61, 34), '#fff', 0.5) + label(i * 64.5 + 4, 68, t, 4.4, {anchor: 'start', weight: 500, fill: GUIDE})).join('')
    + head(0, 110, '3. 언제, 어디에서 만들었나요? 그때 무슨 일이 있었나요? (배경)') + lines(121, 2)
    + head(0, 146, '4. 친구와 내 생각을 견주어요') + shape(boxPath(0, 151, 92, 42), '#fff', 0.5) + shape(boxPath(98, 151, 92, 42), '#fff', 0.5) + label(4, 158, '나는 이렇게 보았어요', 4.4, {anchor: 'start', weight: 500, fill: GUIDE}) + label(102, 158, '친구는 이렇게 보았어요', 4.4, {anchor: 'start', weight: 500, fill: GUIDE})
    + head(0, 208, '5. 이 작품을 소개하는 글') + lines(219, 3);
}

export const DRAW: Activity[] = [
  {
    id: 'steps', name: '차근차근 따라 그리기', kind: 'draw', grades: [1, 3], minutes: 30,
    intro: '동그라미 하나에서 시작해 다섯 번 만에 동물을 완성해요.',
    materials: ['연필', '지우개', '색연필', '학습지 1장'], standards: ['4미02-01', '4미02-03'],
    options: [{id: 'animal', label: '동물', choices: ANIMALS}, {id: 'help', label: '도움 선', choices: [['on', '점선 있어요'], ['off', '빈칸 (직접 그리기)']]}],
    example: o => at(50, o.animal === 'rabbit' ? 47 : 37, animal(o.animal, {color: true, body: true, sw: 1.8}), o.animal === 'rabbit' ? 0.56 : 0.66),
    sheets: o => [{title: `${ANIMALS.find(a => a[0] === o.animal)![1]} 따라 그리기`, note: '위 그림에서 굵은 빨간 선이 이번에 그릴 부분이에요.', body: STEP.map((t, i) => shape(boxPath(i * 38, 0, 36, 44), '#fff', 0.5) + at(i * 38 + 18, o.animal === 'rabbit' ? 21 : 17.5, animal(o.animal, {body: true, upto: i + 1, sw: 2.2}), 0.24) + label(i * 38 + 18, 51, `${i + 1} ${t}`, 4.4)).join('')
      + shape(boxPath(0, 58, 190, 184), '#fff', 0.8) + (o.help === 'on' ? at(95, o.animal === 'rabbit' ? 145 : 126, animal(o.animal, {body: true, ghost: true, sw: 0.7}), 1.02) : '')}],
    steps: STEP.map((_, i) => ({
      text: ['연필로 힘을 빼고 둥근 얼굴을 그려요.', '얼굴 위에 귀를 붙여요. 크기와 자리를 잘 봐요.', '눈, 코, 입을 그려요. 눈은 얼굴 가운데쯤에 둬요.', '얼굴 아래에 몸과 팔다리를 그려요.', '무늬를 더하고, 겹친 선을 지운 다음 색칠해요.'][i],
      art: (o: Opts) => at(40, o.animal === 'rabbit' ? 26.5 : 21, animal(o.animal, {body: true, upto: i + 1, sw: 2.4, color: i === 4}), o.animal === 'rabbit' ? 0.31 : 0.37),
    })),
    mine: '똑같이 그렸다면 이제 바꿔 봐요. 모자를 씌우거나, 무언가를 들게 하거나, 둘레에 사는 곳을 그려 주세요.',
    guide: {
      goal: '복잡해 보이는 대상도 쉬운 모양으로 나누어 볼 수 있음을 알고, 내 생각을 더해 그릴 수 있어요.',
      flow: [['5분', '그림에서 동그라미와 세모를 찾아봐요.'], ['10분', '순서에 따라 함께 그려요.'], ['15분', '나만의 모습으로 바꾸고 배경을 그려요.']],
      ask: ['이 동물은 어떤 모양들로 이루어져 있나요?', '눈의 위치를 바꾸면 느낌이 어떻게 달라지나요?', '내 그림에서 바꾼 곳은 어디인가요?'],
      easier: '점선이 있는 도안으로 먼저 그리고, 빈칸 도안으로 한 번 더 그리게 해 주세요.', harder: '같은 방법으로 도안에 없는 동물을 모양으로 나누어 그려 보게 해 주세요.',
      look: '똑같이 그렸는지보다, 자기 생각을 더해 바꾼 부분이 있는지 살펴봐요.', home: '“잘 그렸다”는 말 대신 “귀를 크게 그렸네, 왜 그랬어?”처럼 물어봐 주세요.',
    },
  },
  {
    id: 'half', name: '반쪽 그림 완성하기', kind: 'draw', grades: [1, 3, 5], minutes: 20,
    intro: '모눈을 세어 가며 사라진 오른쪽 절반을 그려요.',
    materials: ['연필', '지우개', '색연필', '학습지 1장'], standards: ['4미02-03', '6미02-05'],
    options: [{id: 'shape', label: '그림', choices: [HALF_CHOICES[1], HALF_CHOICES[0], ...HALF_CHOICES.slice(2)]}, {id: 'grid', label: '모눈', choices: [['10', '1cm'], ['20', '2cm'], ['0', '없어요 (어려움)']]}],
    example: o => at(50, 4, whole(o.shape, {color: true, deco: true, sw: 1.4, side: 'left'}) + stroke(HALVES[o.shape].d, 1.4, C.red, 'stroke-dasharray="5 4"'), 0.48),
    sheets: o => [{title: `반쪽 그림 · ${HALVES[o.shape].name}`, note: '가운데 점선에서 몇 칸 떨어져 있는지 세어 점을 찍고, 점을 이어요.', body: shape(boxPath(0, 0, 190, 240), '#fff', 0.7) + (o.grid === '0' ? '' : at(-5, 0, `<svg x="5" width="190" height="240" overflow="hidden">${at(-5, 0, grid(200, 240, +o.grid))}</svg>`)) + fold('M95 0V240', 0.8) + at(95, 20, whole(o.shape, {deco: true, sw: 1, side: 'left'}).replace(/fill="#fff"/g, 'fill="none"'), 1.05)}],
    steps: [
      {text: '왼쪽 그림에서 뾰족한 곳, 꺾이는 곳을 찾아요.', art: o => at(44, 3, whole(o.shape, {deco: false, sw: 2.4, side: 'left'}), 0.265) + fold('M44 2V54')},
      {text: '가운데 점선까지 몇 칸인지 세고, 오른쪽 같은 칸 수에 점을 찍어요.', art: () => at(8, 4, grid(64, 48, 8)) + fold('M40 2V54') + stroke('M40 12L16 20L24 44', 1.3) + dot(16, 20, 1.6) + dot(64, 20, 1.8, C.red) + arrow(38, 26, 20, 26, 0, GUIDE) + arrow(42, 26, 60, 26, 0, C.red) + label(29, 34, '3칸', 5) + label(51, 34, '3칸', 5, {fill: C.red})},
      {text: '점을 이어 바깥 선을 그린 다음 안쪽 무늬를 그려요.', art: o => at(40, 3, whole(o.shape, {deco: false, sw: 2.4, side: 'left'}) + stroke(HALVES[o.shape].d, 3, C.red), 0.265) + fold('M40 2V54')},
      {text: '양쪽을 같은 색으로 칠해 완성해요.', art: o => at(40, 3, whole(o.shape, {color: true, deco: true, sw: 2.4}), 0.265)},
    ],
    mine: '양쪽이 꼭 같아야 할까요? 오른쪽은 다른 색이나 무늬로 바꿔 “낮과 밤”처럼 꾸며 보세요.',
    guide: {
      goal: '가운데 선을 기준으로 양쪽이 같은 모양을 자세히 보고 그릴 수 있어요.',
      flow: [['3분', '거울을 점선에 대고 완성된 모습을 미리 봐요.'], ['12분', '칸을 세어 점을 찍고 선을 이어요.'], ['5분', '색칠하고 짝과 바꿔 보며 확인해요.']],
      ask: ['왼쪽의 이 점은 점선에서 몇 칸 떨어져 있나요?', '거울로 본 모습과 내 그림은 어디가 다른가요?', '우리 몸이나 건물에서도 양쪽이 같은 곳을 찾을 수 있나요?'],
      easier: '하트나 나무처럼 단순한 그림을 고르고, 점은 함께 찍어 주세요.', harder: '모눈 없이 그리거나, 종이를 거꾸로 놓고 그려 보게 해 주세요.',
      look: '떨어진 거리를 살피며 그리는지, 관찰한 것을 끝까지 옮기는지 살펴봐요.', home: '작은 손거울 하나면 훨씬 재미있어져요. 얼굴 사진 절반으로도 해 볼 수 있어요.',
    },
  },
  {
    id: 'view', name: '작품과 이야기 나누기', kind: 'draw', grades: [3, 5], minutes: 40,
    intro: '어떤 작품이든 이 한 장이면 보고, 묻고, 느낌을 적을 수 있어요.',
    materials: ['감상할 작품 (교과서, 책, 전시회, 온라인 미술관)', '연필', '학습지 1장'], standards: ['4미03-01', '4미03-04', '6미03-02', '6미03-04'],
    options: [{id: 'level', label: '활동지', choices: [['3', '3~4학년'], ['5', '5~6학년']]}],
    example: () => shape(boxPath(4, 10, 92, 80), '#B98350', 0.8) + shape(boxPath(9, 15, 82, 70), '#FFF7E6', 0.6) + at(14, 23, moonCat(), 0.72),
    sheets: o => [{title: '작품과 이야기 나누기', note: '정답은 없어요. 작품을 충분히 본 다음 내 생각을 그대로 적어요.', body: viewSheet(o)}],
    steps: [
      {text: '말하지 않고 30초 동안 작품 구석구석을 천천히 봐요.', art: () => at(8, 5, moonCat(), 0.64)},
      {text: '눈에 들어온 것을 적어요. 보기: “고양이가 달이 아니라 우리를 봐요.”', art: () => at(8, 5, moonCat(), 0.64) + stroke(ellPath(31, 32, 12), 1.4, C.red) + stroke(ellPath(55, 18, 10), 1.4, C.red)},
      {text: '질문을 만들어요. 보기: “왜 밤에 혼자 나와 있니?”', art: () => shape('M12 8H68Q72 8 72 12V34Q72 38 68 38H40L30 48V38H12Q8 38 8 34V12Q8 8 12 8Z', '#fff', 0.8) + label(40, 31, '?', 24, {fill: C.blue})},
      {text: '친구와 바꿔 읽고, 같은 점과 다른 점을 이야기해요.', art: () => at(20, 32, animal('rabbit', {color: true, sw: 1.8}), 0.34) + at(60, 32, animal('bear', {color: true, sw: 1.8}), 0.34) + shape('M30 6H50V16H42L40 20L38 16H30Z', C.yellow, 0.6)},
    ],
    mine: '이 작품의 앞이나 뒤에 어떤 일이 있었을까요? 뒷면에 이어지는 장면을 한 컷 그려 보세요.',
    guide: {
      goal: '작품을 자세히 보고 스스로 질문을 만들며, 서로 다른 생각을 존중할 수 있어요.',
      flow: [['5분', '작품 정보를 알려 주지 않고 먼저 조용히 봐요.'], ['20분', '활동지를 차례로 채워요.'], ['10분', '모둠에서 질문을 바꿔 답해 봐요.'], ['5분', '작품과 미술가 이야기를 들려주고 생각이 바뀐 점을 나눠요.']],
      ask: ['무엇을 보고 그렇게 생각했나요?', '친구의 생각 가운데 새로웠던 것은 무엇인가요?', '이 작품을 어디에 걸어 두고 싶나요?'],
      easier: '낱말 고르기(3번)부터 시작하고, 말로 한 것을 어른이 받아 적어 줘도 좋아요.', harder: '비슷한 주제의 두 작품을 골라 두 장을 나란히 채우고 견주게 해 주세요.',
      look: '맞고 틀림이 아니라, 작품에서 본 것을 근거로 말하는지 살펴봐요.', home: '전시회에 갈 때 한 장 가져가세요. 다 보려 하기보다 마음에 드는 작품 하나를 오래 보는 편이 좋아요.',
    },
  },
];
