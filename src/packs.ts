import type {Opts} from './art/lib.ts';

/** 주제 꾸러미: 여러 활동을 하는 차례대로 묶었어요. items는 [활동, 고를 도안(적지 않은 것은 기본값), 이 차례에 하는 까닭] */
export interface Pack { id: string; name: string; who: string; intro: string; items: [string, Partial<Opts>, string][] }
export const PACKS: Pack[] = [
  {id: 'car', name: '자동차가 좋아요', who: '유아~2학년', intro: '좋아하는 자동차로 가위질과 이야기까지 이어 가요.', items: [
    ['cars', {step: '1', car: 'modely'}, '곧은 선부터 잘라 손을 풀어요.'], ['cars', {step: '4', car: 'casper'}, '조금 더 어려운 길을 잘라요.'], ['dots', {pic: 'car'}, '번호를 따라 선을 그어요.'],
    ['puzzle', {pic: 'car', n: '4'}, '자른 조각을 다시 맞춰요.'], ['turn', {set: 'mood'}, '차 안에서 돌려 볼 기분 판을 만들어요.'], ['book', {book: 'car'}, '자동차 이야기책으로 마무리해요.']]},
  {id: 'first', name: '처음 만나는 종이 놀이', who: '유아~1학년', intro: '긋고, 자르고, 붙이는 손힘을 차근차근 길러요.', items: [
    ['dots', {pic: 'house'}, '연필을 쥐고 점을 이어요.'], ['cars', {step: '2', car: 'bus'}, '짧은 길을 가위로 따라가요.'], ['puzzle', {pic: 'animal', n: '4'}, '큰 조각으로 나누고 맞춰요.'], ['crown', {shape: 'rabbit'}, '띠를 이어 머리에 써 봐요.'], ['zoo', {set: 'friend'}, '접어 세워 역할놀이를 해요.']]},
  {id: 'illusion', name: '눈이 깜짝 착시 미술관', who: '3~6학년', intro: '평평한 종이가 솟고, 움직이고, 달라 보여요.', items: [
    ['bulge', {pic: 'ball'}, '줄만 칠해 공을 솟게 해요.'], ['curve', {web: 'star'}, '곧은 선으로 둥근 별빛을 만들어요.'], ['spin', {}, '빠르게 돌려 두 그림을 겹쳐요.'], ['twin', {set: 'day'}, '보는 자리에 따라 낮과 밤이 바뀌어요.'], ['anamo', {pic: 'cat'}, '낮은 곳에서 숨은 그림을 찾아요.'], ['flip', {set: 'egg'}, '빠르게 넘겨 병아리를 깨워요.'], ['city', {deco: 'window'}, '평평한 종이에서 건물을 세워요.'], ['moire', {pic: 'gear'}, '줄무늬 창을 밀어 톱니바퀴를 돌려요.']]},
  {id: 'theater', name: '종이 극장 여는 날', who: '1~6학년', intro: '펴고, 비추고, 들여다보며 이야기를 무대에 올려요.', items: [
    ['surprise', {pic: 'monster'}, '깜짝 그림으로 관객을 놀라게 해요.'], ['mix', {}, '엉뚱한 주인공을 만나요.'], ['shadow', {set: 'hill'}, '빛과 그림자로 공연해요.'], ['peep', {set: 'forest'}, '깊이가 있는 무대를 만들어요.'], ['show', {}, '초대장을 써서 손님을 불러요.']]},
  {id: 'imagine', name: '상상력 깨우기', who: '유아~4학년', intro: '점, 얼룩, 글자에서 나만 보이는 것을 찾아내요.', items: [
    ['blob', {}, '얼룩에서 친구를 찾아요.'], ['jamo', {set: 'a'}, '글자에 숨은 모습을 꺼내요.'], ['constel', {n: '28'}, '별을 이어 전설을 지어요.'], ['collage', {}, '가위로 바로 그려요.'], ['upside', {who: 'mood'}, '돌려 보면 달라지는 얼굴을 그려요.']]},
  {id: 'together', name: '우리 반이 함께', who: '1~6학년', intro: '새 학기, 학급 행사, 마지막 날에 모두의 손으로 하나를 만들어요.', items: [
    ['bingo', {place: 'room'}, '함께 둘레를 살피며 마음을 열어요.'], ['dice', {set: 'monster'}, '주사위로 엉뚱한 친구를 만나요.'], ['mural', {pic: 'tree', n: '6'}, '모둠마다 큰 나무를 완성해요.'], ['gang', {}, '손잡은 친구들을 둥글게 세워요.'], ['show', {}, '작품을 걸고 손님을 불러요.']]},
  {id: 'gift', name: '마음을 전하는 선물', who: '유아~4학년', intro: '생일, 어버이날, 스승의 날에 직접 만든 마음을 건네요.', items: [
    ['carna', {say: 'parent'}, '시들지 않는 꽃을 접어요.'], ['talk', {who: 'chick'}, '카드 친구가 대신 말해 줘요.'], ['pouch', {}, '작은 선물을 담을 봉투를 접어요.'], ['popup', {theme: 'thanks'}, '열면 튀어나오는 카드를 만들어요.'], ['quill', {pic: 'flower'}, '종이를 돌돌 말아 꽃 그림을 선물해요.']]},
  {id: 'toybox', name: '만들고 놀아요', who: '1~6학년', intro: '다 만들면 바로 놀잇감이 돼요. 쉬는 시간과 비 오는 날에 좋아요.', items: [
    ['fortune', {set: 'art'}, '접고 움직이며 미션을 뽑아요.'], ['fishing', {}, '오린 바다 친구를 낚아요.'], ['balance', {}, '동전을 옮기며 균형을 찾아요.'], ['toy', {who: 'robot'}, '상자 친구를 책상에 세워요.'], ['climb', {who: 'monkey'}, '줄을 번갈아 당겨 높이 올려요.'], ['plane', {deco: 'star'}, '접고 날리며 점수를 적어요.']]},
  {id: 'digital', name: '화면에서 시작하는 미술', who: '3~6학년', intro: '컴퓨터로 도안을 만들고 손으로 마무리해요.', items: [
    ['namering', {n: '8'}, '내 이름으로 무늬를 만들어요.'], ['kaleido', {n: '8'}, '선 하나를 사방으로 퍼뜨려요.'], ['pixel', {}, '네모 칸으로 그림을 단순하게 바꿔요.'], ['photo', {line: 'spiral'}, '사진을 한 줄 그림으로 바꿔요.'], ['anime', {}, '여러 장을 그려 움직이게 해요.']]},
  {id: 'holiday', name: '설날과 명절', who: '1~6학년', intro: '봉투를 접고 연을 꾸미고, 온 가족이 윷을 던져요.', items: [
    ['pouch', {pic: 'bag', say: 'new'}, '마음을 담을 봉투를 접어요.'], ['kite', {kite: 'top'}, '우리나라 연의 무늬를 꾸며요.'], ['gang', {moon: 'rabbit'}, '한가위 달을 세우고 손잡고 돌아요.'], ['yut', {mal: 'animal'}, '윷판과 윷을 만들어 함께 놀아요.'], ['ttak', {pic: 'animal'}, '띠 두 개를 끼워 딱지를 접어요.'], ['doll', {set: 'hanbok'}, '한복의 색을 골라 입혀 봐요.'], ['popup', {theme: 'newyear'}, '새해 카드를 보내요.']]},
  {id: 'vacation', name: '방학에 하나씩', who: '유아~4학년', intro: '집에 있는 재료로 하루에 하나씩, 놀이까지 이어져요.', items: [
    ['calendar', {}, '방학 달력을 꾸며요.'], ['watch', {dial: 'clock'}, '손목시계로 하루 시간을 알아봐요.'], ['maze', {who: 'car', level: 'mid'}, '길을 찾고 마을을 꾸며요.'], ['plane', {deco: 'star'}, '접고 날리고 점수를 적어요.'], ['mobile', {set: 'space'}, '창가에 우주를 걸어요.'], ['pixel', {}, '화면에서 그린 그림을 인쇄해 칠해요.']]},
  {id: 'solid', name: '평면에서 입체로', who: '3~6학년', intro: '종이가 일어서고 움직이는 여덟 가지 방법을 배워요.', items: [
    ['strips', {}, '띠를 접고 휘어 세워요.'], ['lantern', {lamp: 'two'}, '가위집을 내면 종이가 휘어요.'], ['cube', {face: 'blank'}, '전개도를 접어 상자를 만들어요.'], ['popup', {theme: 'thanks'}, '접힌 곳에서 상자가 튀어나와요.'], ['joint', {who: 'robot'}, '할핀으로 움직이는 관절을 만들어요.'], ['flex', {}, '띠 하나에 세 면을 숨겨요.'], ['gem', {gem: 'octa'}, '전개도를 접어 보석을 만들어요.'], ['car3d', {car: 'casper'}, '배운 방법을 모아 입체 자동차를 만들어요.']]},
  {id: 'korea', name: '우리 전통 만나기', who: '3~6학년', intro: '기와, 문살, 조각보, 한복, 책가도에서 우리 색과 무늬를 찾아요.', items: [
    ['korea', {what: 'tile'}, '기와에 새긴 연꽃을 만나요.'], ['korea', {what: 'bloom'}, '문살에서 되풀이를 찾아요.'], ['jogakbo', {style: 'patch'}, '남은 천을 이어 쓴 지혜를 배워요.'], ['lantern', {lamp: 'two'}, '빨강과 파랑이 어울린 등을 만들어요.'], ['doll', {set: 'hanbok'}, '한복의 색을 골라 입혀 봐요.'], ['shelf', {}, '책가도로 나를 소개해요.'], ['seal', {}, '이름 도장을 찍어 작품을 마무리해요.'], ['chilgyo', {fig: 'house'}, '일곱 조각으로 모양을 맞춰요.']]},
  {id: 'color', name: '색과 무늬 탐구', who: '3~6학년', intro: '색을 섞는 일에서 끝없는 무늬까지 규칙을 찾아가요.', items: [
    ['wheel', {}, '색이 섞이는 차례를 알아봐요.'], ['dotmix', {pic: 'sea'}, '세 색 점이 눈에서 섞이는 것을 봐요.'], ['mandala', {}, '둥글게 되풀이되는 색을 정해요.'], ['glass', {shape: 'tree'}, '이웃한 색의 어울림을 살펴요.'], ['korea', {what: 'dan'}, '단청에서 대비되는 색을 찾아요.'], ['tess', {tile: 'cat'}, '한 조각을 밀어 무늬를 만들어요.']]},
  {id: 'skill', name: '그림의 기초 다지기', who: '5~6학년', intro: '보고, 재고, 빛과 깊이를 나타내는 힘을 길러요.', items: [
    ['half', {shape: 'jar', grid: '10'}, '양쪽을 견주며 자리를 재요.'], ['grid', {pic: 'fox'}, '칸을 나누어 비율을 지켜요.'], ['light', {}, '밝기 다섯 단계로 입체감을 내요.'], ['depth', {view: 'gift'}, '소실점으로 깊이를 나타내요.'], ['self', {}, '배운 것을 모아 나를 그려요.']]},
  {id: 'story', name: '이야기를 만들어요', who: '1~4학년', intro: '떠올린 이야기를 그림, 책, 인형극으로 바꿔 봐요.', items: [
    ['find', {what: 'face'}, '물건에서 주인공을 찾아요.'], ['comic', {}, '네 칸으로 줄거리를 세워요.'], ['turn', {set: 'blank'}, '중요한 장면 넷을 골라요.'], ['book', {book: 'story'}, '한 장짜리 책으로 묶어요.'], ['finger', {}, '친구들과 인형극으로 보여 줘요.']]},
  {id: 'show', name: '작은 전시회 열기', who: '3~6학년', intro: '작품을 만들고, 걸고, 함께 이야기하는 전체 과정을 해 봐요.', items: [
    ['sense', {}, '마음을 선으로 나타내요.'], ['self', {}, '전시할 자화상을 그려요.'], ['sign', {kind: 'info'}, '전시장 안내 표시를 디자인해요.'], ['show', {set: 'all'}, '이름표와 초대장을 쓰고 전시해요.'], ['view', {}, '한 작품을 깊이 들여다봐요.']]},
];
