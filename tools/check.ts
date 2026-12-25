// 도안 검사기: 모든 활동 × 모든 선택지를 그려 보고 빠진 값, 종이 밖으로 나간 선, 규칙 어긋남을 찾아요.
import {CARS, CAR_IDS, angular, points} from '../src/art/cars.ts';
import {ANSWERS, PIXELS, problem} from '../src/art/color.ts';
import {flake} from '../src/art/cut.ts';
import {ACTIVITIES} from '../src/art/index.ts';
import {defaults, rng, type Opts} from '../src/art/lib.ts';
import {NET} from '../src/art/make.ts';
import {STANDARDS} from '../src/art/standards.ts';

const bad: string[] = [];
const ok = (c: boolean, m: string) => { if (!c) bad.push(m); };
let drawn = 0;
const look = (svg: string, where: string) => {
  drawn++;
  ok(svg.length > 50, `${where}: 비어 있어요`);
  ok(!/NaN|undefined|Infinity|null/.test(svg), `${where}: 이상한 값이 있어요`);
  const open = (svg.match(/<g[ >]/g) ?? []).length, close = (svg.match(/<\/g>/g) ?? []).length;
  ok(open === close, `${where}: 묶음이 안 닫혔어요`);
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(x => x[1]);
  ok(new Set(ids).size === ids.length, `${where}: id가 겹쳐요`);
  for (const [, u] of svg.matchAll(/url\(#([^)]+)\)/g)) ok(ids.includes(u), `${where}: ${u}가 없어요`);
};
for (const a of ACTIVITIES) {
  let combos: Opts[] = [defaults(a)];
  for (const o of a.options) {
    const values = 'text' in o ? ['', '봄', '김하늘', '사랑해요', '우리반친구들', '가나다라마바사아자차', '<b>&"'] : o.choices.map(c => c[0]);
    combos = combos.flatMap(c => values.map(v => ({...c, [o.id]: v})));
  }
  if (a.seeded) combos = combos.flatMap(c => ['1', '2', '7', '58', '999'].map(seed => ({...c, seed})));
  for (const o of combos) {
    const w = `${a.id} ${JSON.stringify(o)}`;
    look(a.example(o), `${w} 보기`);
    a.sheets(o).forEach((s, i) => look(s.body, `${w} 학습지 ${i + 1}`));
    a.steps.forEach((s, i) => look(s.art(o), `${w} 순서 ${i + 1}`));
  }
  ok(a.steps.length >= 4 && a.steps.length <= 6, `${a.id}: 순서가 ${a.steps.length}개예요`);
  a.standards.forEach(s => ok(s in STANDARDS, `${a.id}: ${s} 성취기준이 없어요`));
  const sum = a.guide.flow.reduce((n, [m]) => n + parseInt(m), 0);
  ok(sum === a.minutes, `${a.id}: 수업 흐름은 ${sum}분인데 ${a.minutes}분이라고 적었어요`);
}
// 번호 색칠: 줄 길이와 색 번호, 모든 식의 답
for (const [k, p] of Object.entries(PIXELS)) p.rows.forEach((r, i) => { ok(r.length === 14, `${k} ${i}번째 줄이 ${r.length}칸이에요`); ok([...r].every(c => +c <= p.colors.length), `${k} ${i}번째 줄에 없는 색이 있어요`); });
const r = rng(5);
for (const [mode, list] of Object.entries(ANSWERS)) for (const ans of list) for (let i = 0; i < 200; i++) {
  const t = problem(mode, ans, r), v = Function(`return ${t.replace('−', '-').replace('×', '*').replace('÷', '/')}`)();
  ok(v === ans, `${t} ≠ ${ans}`);
}
// 눈꽃: 모든 무늬에서 같은 거리의 홈 깊이를 더해도 종이가 40% 넘게 남아야 해요
for (const fold of ['4', '6']) for (const cuts of ['3', '5', '7']) for (let s = 1; s <= 999; s++) {
  const k = flake({fold, cuts, seed: String(s)});
  const spans = k.cuts.map(c => { const q = c.map(p => p[0]), t = c.map(p => p[1]), low = Math.min(...t) < 1e-9; return {a: Math.min(...q), b: Math.max(...q), d: low ? Math.max(...t) : k.a - Math.min(...t)}; });
  spans.forEach((x, i) => { ok(x.d <= k.a * 0.6, `눈꽃 ${s} 홈이 너무 깊어요`); if (i) ok(x.a > spans[i - 1].b, `눈꽃 ${s} 홈이 겹쳐요`); });
}
// 주사위: 마주 보는 면의 합은 7 (세로 네 칸에서 두 칸 떨어진 면, 양옆 면)
const at = (c: number, y: number) => NET.find(q => q.c === c && q.r === y)!.k;
ok(at(1, 0) + at(1, 2) === 7 && at(1, 1) + at(1, 3) === 7 && at(0, 1) + at(2, 1) === 7, '주사위 마주 보는 면의 합이 7이 아니에요');

// 자동차: 그림 크기가 실제 비율과 맞는지, 각진 모양이 차를 다 감싸는지, 너무 짧은 변이 없는지
for (const id of CAR_IDS) {
  const c = CARS[id], p = c.body.flatMap(points), xs = p.map(q => q[0]), ys = p.map(q => q[1]);
  ok(Math.abs(Math.max(...xs) - Math.min(...xs) - c.L) < c.L * 0.015, `${id}: 길이가 실제 비율과 달라요`);
  ok(Math.abs(-Math.min(...ys) - c.H) < c.H * 0.03, `${id}: 높이가 실제 비율과 달라요 (${-Math.min(...ys)})`);
  const w = Math.min(164, (78 * c.L) / c.H), s = w / c.L, a = angular(id, w, 5);
  a.forEach((u, i) => {
    const v = a[(i + 1) % a.length], len = Math.hypot(v[0] - u[0], v[1] - u[1]);
    ok(len >= 9, `${id}: 각진 모양의 ${i + 1}번째 변이 ${len.toFixed(1)}mm예요`);
    ok(p.every(q => (v[0] - u[0]) * (q[1] * s - u[1]) - (v[1] - u[1]) * (q[0] * s - u[0]) >= 4.9 * len), `${id}: 각진 모양이 차에 너무 붙었어요`);
  });
  ok(a.every(([x]) => x + 95 - w / 2 > -4 && x + 95 - w / 2 < 194), `${id}: 각진 모양이 종이 밖으로 나가요`);
}

console.log(bad.length ? `문제 ${bad.length}개\n` + bad.slice(0, 30).join('\n') : `모두 통과했어요. 활동 ${ACTIVITIES.length}가지, 그림 ${drawn}개`);
process.exit(bad.length ? 1 : 0);
