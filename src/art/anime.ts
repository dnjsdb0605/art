// 내가 만드는 만화 영화: 화면에서 여러 장을 그려 움직여 보고, 넘기는 책으로 인쇄해요
import {BIND, FH, FN, FW, cardOf} from './magic.ts';
import {k, range} from './move.ts';
import {C, INK, arrow, at, boxPath, ellPath, f, legend, scissors, shape, stroke, type Activity, type Pt} from './lib.ts';

/** 그림판 한 장은 가로 200, 세로 154예요. 인쇄하면 가로 78mm가 돼요 */
export const AW = 200, AH = 154, LAST = 16;
export const PENS = [INK, C.red, C.orange, C.yellow, C.green, C.blue, C.purple, C.brown];
/** 선 하나: 색 번호, 굵기 번호(0 가는, 1 굵은, 2 아주 굵은), 점들 */
export interface Line { c: number; w: number; p: Pt[] }
export type Frames = Line[][];
export const WIDE = [2.4, 6, 14];
/** 장은 /로, 선은 |로 나눠요. 선은 ‘색굵기:x,y x,y’ */
export const readFrames = (v: string): Frames => { const out = v.split('/').slice(0, LAST).map(s => s.split('|').slice(0, 300).flatMap(l => { const m = l.match(/^([0-7])([0-2]):(.+)$/); if (!m) return []; const p = m[3].split(' ').map(q => q.split(',').map(Number) as Pt).filter(q => q.length === 2 && q.every(Number.isFinite) && q[0] >= 0 && q[0] <= AW && q[1] >= 0 && q[1] <= AH); return p.length ? [{c: +m[1], w: +m[2], p}] : []; })); return out.length ? out : [[]]; };
export const writeFrames = (v: Frames) => v.map(s => s.map(l => `${l.c}${l.w}:${l.p.map(q => q.map(Math.round).join(',')).join(' ')}`).join('|')).join('/');
export const lineD = (p: Pt[]) => p.length < 2 ? `M${f(p[0][0])} ${f(p[0][1])}h.01` : `M${f(p[0][0])} ${f(p[0][1])}` + p.slice(1, -1).map((q, i) => `Q${f(q[0])} ${f(q[1])} ${f((q[0] + p[i + 2][0]) / 2)} ${f((q[1] + p[i + 2][1]) / 2)}`).join('') + `L${f(p.at(-1)![0])} ${f(p.at(-1)![1])}`;
export const inkFrame = (s: Line[]) => s.map(l => `<path d="${lineD(l.p)}" fill="none" stroke="${PENS[l.c]}" stroke-width="${WIDE[l.w]}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
/** i번째 종이에 들어갈 장. 장 수가 적으면 처음부터 되풀이해요 */
export const pick = (v: Frames, i: number) => v[i % v.length];

/* ───────── 처음 들어 있는 그림: 폴짝폴짝 뛰는 친구 ───────── */
const oval = (x: number, y: number, a: number, b: number, n = 14): Pt[] => range(n + 1).map(i => [x + Math.cos((i * 2 * Math.PI) / n) * a, y + Math.sin((i * 2 * Math.PI) / n) * b]);
export const hop = (n = 8): Frames => range(n).map(i => { const t = i / n, up = Math.sin(t * Math.PI), q = i === 0 ? 0.76 : i === 1 || i === n - 1 ? 1.12 : 1, x = 100, b = 26 * q, a = 25 / Math.sqrt(q), y = 132 - b - 12 * (i ? 1 : 0.4) - up * 44, L = (c: number, w: number, ...p: Pt[]): Line => ({c, w, p}), foot = y + b + 12 * (i ? 1 : 0.4);
  return [L(4, 1, [14, 136], [186, 136]), L(5, 1, ...oval(x, y, a, b)), ...[-1, 1].flatMap(s => [L(0, 1, [x + s * 11, y - 8], [x + s * 11, y - 7]), L(5, 1, [x + s * 12, y + b], [x + s * (up > 0.5 ? 18 : 14), foot]), L(1, 1, [x + s * a, y], [x + s * (a + 14), y + (up > 0.5 ? -20 : 14)])]), L(0, 0, [x - 10, y + 9], [x - 5, y + 15], [x + 5, y + 15], [x + 10, y + 9]), L(3, 1, [x - 12, y - b - 12], [x - 4, y - b - 3], [x, y - b - 16], [x + 4, y - b - 3], [x + 12, y - b - 12])]; });
const HOP = writeFrames(hop());

const S = 78 / AW;
const pane = (s: Line[], w: number, h = (w * AH) / AW) => shape(boxPath(0, 0, w, h), '#fff', 0.6) + at(0, 0, inkFrame(s), w / AW);
const tablet = (inner: string) => shape('M4 0H72Q76 0 76 4V54Q76 58 72 58H4Q0 58 0 54V4Q0 0 4 0Z', INK, 0) + at(5, 4, shape(boxPath(0, 0, 66, 50), '#fff', 0) + inner);

export const ANIME: Activity[] = [{
  id: 'anime', name: '내가 만드는 만화 영화', kind: 'draw', grades: [1, 3, 5], minutes: 60,
  intro: '화면에 조금씩 다른 그림을 그리면 움직이는 만화가 돼요. 책으로 인쇄해 넘길 수도 있어요.',
  materials: ['컴퓨터나 태블릿', '조금 두꺼운 종이에 인쇄한 학습지 2장', '가위', '집게 클립'], standards: ['6미02-05', '6미02-02', '4미02-05', '6미01-04'],
  options: [{id: 'ink', label: '인쇄할 선', choices: [['color', '그린 색 그대로'], ['line', '연한 선 (다시 색칠하기)']]}, {id: 'film', label: '내 그림', frames: true, def: HOP}],
  example: o => { const v = readFrames(o.film); return at(12, 4, tablet(at(2, 0, inkFrame(pick(v, 3)), 0.31))) + range(4).map(i => at(3 + i * 24, 72, pane(pick(v, i * 2), 22))).join(''); },
  sheets: o => { const v = readFrames(o.film), draw = (i: number) => { const s = pick(v, i); return `<clipPath id="an${i}"><path d="${boxPath(0, 0, AW, AH)}"/></clipPath>` + at(0, 0, `<g clip-path="url(#an${i})">${o.ink === 'line' ? s.map(l => stroke(lineD(l.p), 1.6, '#8B93A0')).join('') : inkFrame(s)}</g>`, S); };
    return [0, 1].map(p => ({title: `내가 만드는 만화 영화 (${p + 1}/2)`, note: v.length < FN ? `그림 ${v.length}장을 차례대로 되풀이해 열여섯 장을 채웠어요. 바깥 선을 오려요.` : '바깥 선을 오리고 번호 차례대로 쌓아요.', body: range(8).map(i => at((i % 2) * FW, Math.floor(i / 2) * FH, cardOf(p * 8 + i, draw(p * 8 + i)))).join('') + legend(78, 246, ['cut'])})); },
  steps: [
    {text: '‘화면에서 그리기’를 열고 첫 장을 그려요.', art: o => at(13, 3, tablet(at(2, 0, inkFrame(readFrames(o.film)[0]), 0.31)), 0.72)},
    {text: '다음 장에는 비쳐 보이는 앞 그림을 조금만 바꿔 그려요.', art: o => { const v = readFrames(o.film); return at(4, 14, pane(pick(v, 1), 32)) + arrow(37, 26, 43, 26) + at(44, 14, `<g opacity=".25">${pane(pick(v, 1), 32)}</g>` + at(0, 0, inkFrame(pick(v, 2)), 0.16)); }},
    {text: '재생을 누르고, 어색한 장을 고쳐요.', art: () => at(40, 28, shape(ellPath(0, 0, 20), '#fff', 1.4) + shape('M-6 -10L12 0L-6 10Z', k(true, C.red), 1.2))},
    {text: '인쇄해서 굵은 선을 따라 오려요.', art: o => at(8, 8, cardOf(2, at(0, 0, inkFrame(pick(readFrames(o.film), 2)), S)), 0.66) + scissors(71, 26, 180, 0.7)},
    {text: '1번이 맨 위에 오게 묶고, 엄지로 빠르게 넘겨요.', art: o => at(12, 8, [4, 3, 2, 1].map(q => shape(boxPath(q, q, 92, 58), '#fff', 0.5)).join('') + shape(boxPath(0, 0, 92, 58), '#fff', 0.8) + at(BIND, 0, inkFrame(pick(readFrames(o.film), 3)), 0.37) + shape('M2 22H12V36H2Z', '#4A5058', 0.6), 0.58) + arrow(74, 14, 74, 36, -0.3)},
  ],
  mine: '공이 떨어질 때 납작하게, 튀어 오를 때 길쭉하게 그려 보세요. 살아 있는 것처럼 보여요!',
  guide: {goal: '조금씩 다른 그림을 이어 움직임을 만들고, 빠르기와 장면의 수를 바꾸며 느낌의 차이를 알아봐요.',
    flow: [['5분', '처음 들어 있는 만화를 재생하고 한 장씩 넘겨 봐요.'], ['10분', '무엇이 어떻게 움직일지 네 칸으로 간단히 정해요.'], ['25분', '화면에서 여덟 장을 그려요.'], ['10분', '짝에게 보여 주고 고쳐요.'], ['10분', '함께 감상하거나 책으로 묶어요.']],
    ask: ['느리게 재생하니 무엇이 달라 보이나요?', '어느 장에서 가장 크게 바뀌었나요?', '왜 여러 장의 그림이 움직이는 것처럼 보일까요?'],
    easier: '점 하나가 굴러가는 네 장부터 시작해요. ‘이 장 복사’를 누르고 한 군데만 더 그리면 쉬워요.', harder: '움직이기 전에 살짝 웅크리는 장을 넣거나, 열여섯 장으로 짧은 이야기를 만들어요.', look: '앞 장과 견주며 조금씩 바꾸는지, 재생해 보고 스스로 고치는지 살펴봐요.', home: '움직이는 그림(GIF)으로 저장해 가족에게 보여 주세요. 그림은 창을 닫으면 사라지니 꼭 먼저 저장해요.'},
}];
