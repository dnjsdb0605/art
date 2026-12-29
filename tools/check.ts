// 도안 검사기: 모든 활동 × 모든 선택지를 그려 보고 빠진 값, 종이 밖으로 나간 선, 규칙 어긋남을 찾아요.
import {CARS, CAR_IDS, angular, points, profile, size3d} from '../src/art/cars.ts';
import {BOOKS, PALS, PLACE} from '../src/art/craft.ts';
import {ANSWERS, PIXELS, problem} from '../src/art/color.ts';
import {flake} from '../src/art/cut.ts';
import {ACTIVITIES} from '../src/art/index.ts';
import {DOTS, YEARS, dotLabels, monthInfo} from '../src/art/idea.ts';
import {defaults, rng, type Opts, type Pt} from '../src/art/lib.ts';
import {NET} from '../src/art/make.ts';
import {CROWNS, PIECES, PUPPETS, seams} from '../src/art/play.ts';
import {BACK, FRONT, TILE_IDS, tile, triangle} from '../src/art/paper.ts';
import {box3} from '../src/art/studio.ts';
import {PALETTE, side} from '../src/art/canvas.ts';
import {MAZE, PLANE, TTAK, TW, YUT, maze} from '../src/art/folk.ts';
import {decode, encode} from '../src/cart.ts';
import {nameRings, readLines, writeLines} from '../src/art/digital.ts';
import {CB, CF, CT, CW, CX, WEBS, ridges, towers} from '../src/art/magic.ts';
import {FIGURES, TANS, area, bounds, inside} from '../src/art/tangram.ts';
import {EYE, stretch} from '../src/art/wonder.ts';
import {shelf, sky} from '../src/art/scene.ts';
import {GEMS, MOUTH, PULL, SHOWS, flap} from '../src/art/move.ts';
import {GRID, HOLES, HUNTS, TILE, bingo} from '../src/art/class.ts';
import {ANIME, AH, AW, hop, readFrames, writeFrames} from '../src/art/anime.ts';
import {gif} from '../src/gif.ts';
import {BIRD, DINOS, TOYS, TRACK, spread} from '../src/art/toy.ts';
import {BAND, COLS, DOT, GAP, ROWS, MW, PITCH, QUILL, SHOTS, SLIT, edge, SPOTS, STRIPS, THINS, gear, sealCells, spots, stairs} from '../src/art/trick.ts';
import {PACKS} from '../src/packs.ts';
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
    const values = 'frames' in o ? ['', o.def, '/', '///x|00:1,1', Array(20).fill('01:5,5 20,20').join('/'), '99:1,1|00:900,3|00:a,b'] : 'lines' in o ? ['x', '', o.def, '100,100', '0,0 200,200|a,b|50,50 60'] : 'photo' in o ? ['', o.def, '0'.repeat(2304), '9'.repeat(2304)] : 'pixels' in o ? ['', o.def, '0'.repeat(144), '123456789'.repeat(64).slice(0, 576), '9'.repeat(256)] : 'text' in o ? ['', '봄', '김하늘', '사랑해요', '우리반친구들', '가나다라마바사아자차', '<b>&"'] : o.choices.map(c => c[0]);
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

// 입체 자동차: 띠의 칸 길이와 옆면의 변은 같은 꼭짓점에서 나와요. 종이에 들어가는지, 접기 어려운 칸이 없는지 봐요
for (const id of CAR_IDS) {
  const p = profile(id), z = size3d(id), l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * z.s);
  ok(Math.abs(l.reduce((a, b) => a + b, 0) - z.up) < 0.01, `${id}: 띠와 옆면의 둘레가 달라요`);
  ok(Math.min(...l) >= 7, `${id}: ${Math.min(...l).toFixed(1)}mm짜리 칸은 접기 어려워요`);
  ok(z.up + 14 <= 241 && 2 * (z.W + 14) + 6 <= 190 && z.floor + 14 <= 226, `${id}: 띠가 종이보다 커요`);
  const H = CARS[id].H * z.s; ok(34 + 2 * H + 24 + 12 <= 250 && CARS[id].L * z.s <= 180, `${id}: 옆면이 종이보다 커요`);
  ok(p[0][1] === -CARS[id].floor && p.at(-1)![1] === -CARS[id].floor, `${id}: 바닥 높이가 달라요`);
  ok(p.every(q => q[1] <= -CARS[id].floor + 0.01), `${id}: 꼭짓점이 바닥보다 낮아요`);
}
// 손잡은 친구들: 이어진 손이 7mm보다 넓고, 위쪽 선은 접는 선에서 끝나야 해요
for (const [id, q] of Object.entries(PALS)) {
  ok(q.y[1] - q.y[0] >= 7, `${id}: 이어진 곳이 너무 좁아요`);
  ok(/22\.5( [\d.]+)?$/.test(q.up) && q.low.startsWith(`V${q.y[1]}`), `${id}: 손이 접는 선에 닿지 않아요`);
}
// 작은 책: 고리처럼 이어진 여덟 칸(아랫줄 왼→오, 윗줄 오→왼)이 6 7 8 1 2 3 4 5 순서여야 해요
const ring = [[0, 1], [1, 1], [2, 1], [3, 1], [3, 0], [2, 0], [1, 0], [0, 0]].map(([c, r]) => Object.entries(PLACE).find(([, v]) => v[0] === c && v[1] === r)![0]).join('');
ok(ring === '67812345', `작은 책의 쪽 순서가 ${ring}이에요`);
for (const [n, v] of Object.entries(PLACE)) ok(v[2] === (v[1] === 0), `작은 책 ${n}쪽의 위아래가 틀렸어요`);
for (const [id, b] of Object.entries(BOOKS)) ok(b.pages.length === 8, `${id} 책이 ${b.pages.length}쪽이에요`);

// 점 잇기: 점과 번호가 종이 안에 있고, 서로 겹치지 않고, 선이 엇갈리지 않아야 해요
const crossing = (a: Pt, b: Pt, c: Pt, d: Pt) => { const s = (p: Pt, q: Pt, t: Pt) => Math.sign((q[0] - p[0]) * (t[1] - p[1]) - (q[1] - p[1]) * (t[0] - p[0])); return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0; };
for (const [id, {p}] of Object.entries(DOTS)) {
  const l = dotLabels(id), n = p.length;
  l.forEach(([x, y], i) => { ok(x > 3 && x < 187 && y > 0 && y < 232, `점 잇기 ${id}: ${i + 1}번이 종이 끝에 있어요`);
    l.forEach((q, j) => ok(j <= i || Math.hypot(q[0] - x, q[1] - y) > 9, `점 잇기 ${id}: ${i + 1}번과 ${j + 1}번이 겹쳐요`));
    p.forEach((q, j) => ok(Math.hypot(q[0] - x, q[1] - y) > 6, `점 잇기 ${id}: 번호 ${i + 1}이 점 ${j + 1}과 겹쳐요`)); });
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ok(!crossing(p[i], p[(i + 1) % n], p[j], p[(j + 1) % n]), `점 잇기 ${id}: 선이 엇갈려요`);
}
// 퍼즐: 안쪽 선의 수가 맞아야 모든 조각이 떨어져요
for (const [n, [x, y]] of Object.entries(PIECES)) ok(x * y === +n && seams(n).length === x * (y - 1) + y * (x - 1), `퍼즐 ${n}조각의 선 수가 달라요`);
// 달력: 다른 방법(첼러의 공식)으로 센 요일, 달마다의 날짜 수
for (const y of YEARS.map(Number)) for (let m = 1; m <= 12; m++) {
  const a = m < 3 ? m + 12 : m, b = m < 3 ? y - 1 : y, h = (1 + Math.floor((13 * (a + 1)) / 5) + (b % 100) + Math.floor((b % 100) / 4) + Math.floor(Math.floor(b / 100) / 4) + 5 * Math.floor(b / 100)) % 7;
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  ok(monthInfo(y, m).first === (h + 6) % 7, `${y}년 ${m}월 1일의 요일이 달라요`);
  ok(monthInfo(y, m).days === [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1], `${y}년 ${m}월의 날짜 수가 달라요`);
}
// 왕관: 띠에 이어진 자리가 띠 안에 있어야 해요. 움직이는 인형: 팔다리 구멍이 몸 안에 있어야 해요
for (const [id, c] of Object.entries(CROWNS)) ok(c.open.every(([a, b]) => a >= -90 && b <= 90 && a < b), `왕관 ${id}: 이어진 자리가 띠를 벗어났어요`);
for (const [id, q] of Object.entries(PUPPETS)) for (const [x, y] of [q.sh, q.hip]) ok(id === 'robot' ? x < 21 && y > 27 && y < 77 : ((x + 2) / 23) ** 2 + ((Math.abs(y - 47) + 2) / 33) ** 2 < 1, `인형 ${id}: 구멍이 몸 가장자리에 너무 가까워요`);

// 요술 육각형: 띠를 3|, 6|, 9번째 선에서 접어 보며 자리와 번호를 확인해요. ③은 모두 맞닿아 숨고, 앞은 ①, 뒤는 ②만 보여야 해요
{
  const T = FRONT.map((_, i) => triangle(i).map(p => [...p] as Pt)), at: Pt[][] = T.map(t => t.map(p => [...p] as Pt)), same = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01;
  for (const k of [2, 5, 8]) { const e = T[k].flatMap((p, i) => (T[k + 1].some(q => same(p, q)) ? [at[k][i]] : [])), [a, b] = e, d = [b[0] - a[0], b[1] - a[1]], n = d[0] ** 2 + d[1] ** 2;
    ok(e.length === 2, `요술 육각형: ${k + 1}번과 ${k + 2}번 세모가 이어지지 않아요`);
    for (let j = k + 1; j < 10; j++) at[j] = at[j].map(([x, y]) => { const u = ((x - a[0]) * d[0] + (y - a[1]) * d[1]) / n; return [2 * (a[0] + u * d[0]) - x, 2 * (a[1] + u * d[1]) - y] as Pt; }); }
  const c = at.map(t => [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3] as Pt), spot = c.map(p => c.findIndex(q => same(p, q)));
  ok(new Set(spot).size === 6 && spot.join() === '0,1,2,2,4,5,5,7,0,0', `요술 육각형이 되지 않아요: ${spot.join()}`);
  ok(at[1].some(p => at.every(t => t.some(q => same(p, q)))), '요술 육각형: 세모들이 가운데에서 만나지 않아요');
  const flipped = (i: number) => (i > 2 && i < 6) || i > 8, up = (i: number) => (flipped(i) ? BACK : FRONT)[i], down = (i: number) => (flipped(i) ? FRONT : BACK)[i];
  for (const k of [2, 5, 8]) ok(down(k) === 3 && up(k + 1) === 3, `요술 육각형: ${k + 1}번째에서 ③끼리 맞닿지 않아요`);
  ok(down(9) === 0 && up(0) === 0, '요술 육각형: 풀칠하는 곳이 맞닿지 않아요');
  ok([1, 2, 4, 5, 7, 8].every(i => up(i) === 1), '요술 육각형: 앞에 ①만 보이지 않아요'); ok([0, 1, 3, 4, 6, 7].every(i => down(i) === 2), '요술 육각형: 뒤에 ②만 보이지 않아요');
}
// 끝없는 무늬: 조각의 넓이가 네모와 같고 선이 엇갈리지 않아야 빈틈없이 이어져요
for (const id of TILE_IDS) { const p = tile(id), n = p.length, nx = (i: number) => p[(i + 1) % n]; ok(Math.abs(Math.abs(p.reduce((s, a, i) => s + a[0] * nx(i)[1] - nx(i)[0] * a[1], 0)) / 2 - 1) < 1e-9, `무늬 ${id}: 넓이가 달라요`); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ok(!crossing(p[i], nx(i), p[j], nx(j)), `무늬 ${id}: 선이 엇갈려요`); }
// 투시: 상자의 들어가는 선이 모두 소실점을 지나야 해요
for (const [x, y, w, h] of [[0, 0, 20, 20], [70, 0, 20, 20], [0, 70, 20, 20], [70, 70, 20, 20]]) { const v: Pt = [50, 50], q = points(box3(x, y, w, h, v, 0.5)); for (const [a, b] of q) ok([x, x + w, (x + 50) / 2, (x + w + 50) / 2].some(k => Math.abs(k - a) < 0.02) && [y, y + h, (y + 50) / 2, (y + h + 50) / 2].some(k => Math.abs(k - b) < 0.02), `투시 상자의 꼭짓점이 어긋났어요 (${a}, ${b})`); }
// 미로: 모든 칸이 이어지고 길이 하나뿐이어야 해요 (칸 수 - 1개의 길), 처음에서 끝까지 이웃한 칸으로만 가야 해요
for (const lv of Object.keys(MAZE)) for (let s = 1; s <= 300; s++) { const m = maze(lv, s), n = m.W * m.H, seen = new Set([0]), q = [0]; for (const c of q) for (const d of m.open[c]) if (!seen.has(d)) { seen.add(d); q.push(d); }
  ok(seen.size === n && m.open.reduce((a, b) => a + b.length, 0) === 2 * (n - 1), `미로 ${lv} ${s}번: 막혔거나 길이 둘이에요`); ok(m.path[0] === 0 && m.path.at(-1) === n - 1 && m.path.every((c, i) => !i || m.open[c].includes(m.path[i - 1])), `미로 ${lv} ${s}번: 정답 길이 끊겼어요`); ok(m.path.length >= m.W + m.H - 1, `미로 ${lv} ${s}번: 정답 길이 이상해요`); }
// 윷판: 점 29개가 모두 다른 자리에 있고, 반 바퀴 돌려도 같은 모양이어야 해요
ok(YUT.length === 29 && new Set(YUT.map(p => p.map(v => v.toFixed(3)).join())).size === 29, '윷판의 점이 29개가 아니에요'); ok(YUT.every(([x, y]) => YUT.some(([a, b]) => Math.hypot(1 - x - a, 1 - y - b) < 1e-9)), '윷판이 대칭이 아니에요');
// 딱지: 띠의 두 끝을 접어 가운데로 넘기면 세모의 직각이 마주 보는 모서리에 와야 네 세모가 차례로 끼워져요
{ const flat = (p: Pt, [a, b]: [Pt, Pt]): Pt => { const d = [b[0] - a[0], b[1] - a[1]], n = d[0] ** 2 + d[1] ** 2, u = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / n; return [2 * (a[0] + u * d[0]) - p[0], 2 * (a[1] + u * d[1]) - p[1]]; };
  const [t1, t2, d1, d2] = TTAK, far = (e: Pt, d: [Pt, Pt], h: [Pt, Pt]) => flat(flat(e, d), h), a = far([0, 0], d1, t1), b = far([TW, 3 * TW], d2, t2);
  ok(Math.hypot(a[0] - TW, a[1] - TW) < 1e-9 && Math.hypot(b[0], b[1] - 2 * TW) < 1e-9, `딱지의 세모가 마주 보지 않아요 (${a} / ${b})`); }
ok(PLANE.every((d, i) => d === (i ? PLANE[i - 1] : 90) / 2), '비행기의 접는 선이 절반씩이 아니에요');
// 번호 색칠 처음 그림과 내 꾸러미 주소
{ const o = defaults(ACTIVITIES.find(a => a.id === 'pixel')!); ok(side(o.pic) === 16, `처음 그림이 ${o.pic.length}칸이에요`); ok(PALETTE.length === 10, '색이 열 가지가 아니에요');
  for (const a of ACTIVITIES) { const x = {...defaults(a), ...Object.fromEntries(a.options.flatMap(q => ('choices' in q ? [[q.id, q.choices.at(-1)![0]]] : []))), ...(a.seeded ? {seed: '37'} : {})}, y = decode(encode([{a, o: x}, {a, o: defaults(a)}])); ok(y.length === 2 && JSON.stringify(y[0].o) === JSON.stringify(x) && JSON.stringify(y[1].o) === JSON.stringify(defaults(a)), `${a.id}: 꾸러미 주소로 되살아나지 않아요`); }
  ok(decode('없음*cars~step.99*mandala~seed.0').length === 2, '이상한 꾸러미 주소를 걸러 내지 못해요'); }
// 볼록 줄무늬: 줄끼리 겹치거나 뒤집히지 않아야 칸을 칠할 수 있어요
for (const id of ['heart', 'ball', 'bubble', 'drop']) for (const n of [11, 14, 20, 22, 28]) { const r = ridges(id, 190, 228, n); ok(r.every((l, i) => !i || l.every((y, c) => y - r[i - 1][c] > (228 / n) * 0.12)), `볼록 줄무늬 ${id} ${n}: 줄이 겹쳐요`); ok(r.some((l, i) => l.some(y => Math.abs(y - (i * 228) / n) > 8)), `볼록 줄무늬 ${id}: 솟지 않아요`); }
// 직선 곡선: 규칙에 적은 수끼리 이어져야 해요
for (const [id, w] of Object.entries(WEBS)) for (const [a, b] of w.lines) { const x = +w.no[a], y = +w.no[b]; ok(id === 'heart' ? (x * 2 - 1) % 36 + 1 === y : id === 'shell' ? (x * 3 - 1) % 40 + 1 === y : x === y, `${id}: ${x}와 ${y}를 이어요`); }
// 종이 도시: 띠가 겹치지 않고, 지붕과 앞면을 더하면 칼집 길이와 같고, 접었을 때 종이 밖으로 나오지 않아야 해요
for (let s = 1; s <= 999; s++) { const t = towers(s); ok(t.every((q, i) => q.x >= (i ? t[i - 1].x + t[i - 1].w + 5 : CX + 8) && q.x + q.w <= CX + CW - 8 && q.w >= 16 && q.h > q.d + 12), `종이 도시 ${s}번: 건물 자리가 이상해요`); ok(t.every(q => CF - q.h > CT + 30 && CF + q.d < 190 && q.h + q.d < CB - CF), `종이 도시 ${s}번: 접으면 밖으로 나와요`); }
// 이름 만다라: 글자가 옆 칸을 넘지 않아야 해요
for (const w of ['김', '봄날', '김하늘', '사랑해요', '우리반친구']) for (const n of [6, 8, 12]) { const {ch, inner} = nameRings(w, n); ok(inner > 14 && ch.every(c => c.s <= 2 * c.m * Math.sin(Math.PI / n) + 0.01), `이름 만다라 ${w} ${n}: 글자가 겹쳐요`); }
ok(writeLines(readLines('1,2 3,4|5,6')) === '1,2 3,4|5,6', '만화경 선을 되살리지 못해요');
// 칠교: 모든 모양이 진짜 조각 일곱(변의 길이와 순서가 같은 것)으로 되어 있고 서로 겹치지 않아야 해요
{ const sides = (p: Pt[]) => p.map((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); }), sig = (p: Pt[]) => [...sides(p).map(x => x.toFixed(3)).sort(), area(p).toFixed(3)].join(); ok(Math.abs(TANS.reduce((s, t) => s + area(t.p), 0) - 16) < 1e-9, '칠교 조각의 넓이가 큰 네모와 달라요');
  for (const [id, q] of Object.entries({square: {p: TANS.map(t => t.p)}, ...FIGURES})) { ok(q.p.length === 7 && q.p.every((p, i) => sig(p) === sig(TANS[i].p)), `칠교 ${id}: 조각의 크기가 달라요`); const b = bounds(q.p); let twice = 0; for (let x = b.x + 0.013; x < b.x + b.w; x += 0.07) for (let y = b.y + 0.017; y < b.y + b.h; y += 0.07) if (q.p.filter(p => inside([x, y], p)).length > 1) twice++; ok(!twice, `칠교 ${id}: 조각이 겹쳐요`); ok(b.w * 20 <= 190 && b.h * 20 <= 200, `칠교 ${id}: 모양판이 종이보다 커요`); } }
// 비밀 그림: 바닥의 점에서 눈으로 이은 곧은 선이 세워 둔 그림의 같은 자리를 지나야 해요
for (const x of [-45, 0, 20, 45]) for (const z of [0, 20, 66]) { const [gx, gy] = stretch([x, z]), t = EYE.D / (EYE.D - gy); ok(Math.abs(gx * t - x) < 1e-9 && Math.abs(EYE.H * (1 - t) - z) < 1e-9, `비밀 그림 ${x}, ${z}: 자리가 어긋나요`); ok(Math.abs(gx) < 95 && gy > -228, '비밀 그림이 종이보다 커요'); }
// 책가도: 칸이 책장을 빈틈없이 채우고, 그림을 그릴 만큼 넓어야 해요. 별자리: 별이 모자라지 않아야 해요
for (let s = 1; s <= 999; s++) { const c = shelf(s, 178, 206, 'half'); ok(Math.abs(c.reduce((a, q) => a + q.w * q.h, 0) - 178 * 206) < 0.01 && c.every(q => q.w > 40 && q.h > 32), `책가도 ${s}번: 칸이 이상해요`); }
for (const n of [28, 45, 70]) for (let s = 1; s <= 200; s++) ok(sky(s, n, 93).length >= n * 0.85, `별자리 ${s}번: 별이 모자라요 (${sky(s, n, 93).length}/${n})`);
// 종이 보석: 펼친 그림의 면이 입체의 면과 같고, 접는 곳·풀칠 칸의 수가 모서리 수와 맞고, 서로 겹치지 않아야 해요
{ const len = (p: number[][]) => p.map((a, i) => Math.hypot(...a.map((v, j) => v - p[(i + 1) % p.length][j])).toFixed(2)).sort().join(), mid = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
  for (const [id, g] of Object.entries({...GEMS, ...TOYS})) { const n = g.net; ok(n.faces.map(len).sort().join('|') === g.solid.map(len).sort().join('|'), `보석 ${id}: 펼친 면과 입체의 면이 달라요`); ok(n.folds === n.faces.length - 1 && n.folds + n.tabs.length === g.edges, `보석 ${id}: 풀칠 칸 수가 맞지 않아요`);
    const key = (p: Pt[]) => p.map(q => q.map(v => v.toFixed(3)).join()).sort().join('/'), sides = n.faces.flatMap(p => p.map((a, i) => key([a, p[(i + 1) % p.length]]))), shared = new Set(sides.filter((s, i) => sides.indexOf(s) !== i)); ok(shared.size === n.folds, `보석 ${id}: 이어진 면이 ${shared.size}곳이에요`); ok(n.tabs.every(e => sides.includes(key(e)) && !shared.has(key(e))), `보석 ${id}: 풀칠 칸이 가장자리에 없어요`);
    const all = [...n.faces, ...n.tabs.map(e => flap(e, mid(n.faces.find(p => p.some((a, i) => key([a, p[(i + 1) % p.length]]) === key(e)))!)))]; let twice = 0; for (let x = -10.03; x < 195; x += 0.9) for (let y = -10.07; y < 180; y += 0.9) if (all.filter(p => inside([x, y], p)).length > 1) twice++; ok(!twice, `보석 ${id}: 펼친 그림이 ${twice}곳 겹쳐요`); } }
// 구멍 판: 구멍끼리 3.5mm 넘게 떨어져야 종이 다리가 끊어지지 않아요
for (const [id, h] of Object.entries(HOLES)) { const gap = (a: Pt[], b: Pt[]) => Math.min(...a.map(p => Math.min(...b.map((q, i) => { const r = b[(i + 1) % b.length], dx = r[0] - q[0], dy = r[1] - q[1], t = Math.max(0, Math.min(1, ((p[0] - q[0]) * dx + (p[1] - q[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(q[0] + t * dx - p[0], q[1] + t * dy - p[1]); })))); ok(h.p.length === h.col.length, `구멍 판 ${id}: 색 수가 달라요`); h.p.forEach((a, i) => { h.p.forEach((b, j) => { if (j > i) { const g = Math.min(gap(a, b), gap(b, a)) * 1.08; ok(g >= 3.5 && !inside(a[0], b) && !inside(b[0], a), `구멍 판 ${id}: ${i}와 ${j} 사이가 ${g.toFixed(1)}mm예요`); } }); ok(a.every(([x, y]) => Math.abs(x) * 1.08 < 88 && y * 1.08 < 103 && y * 1.08 > -108), `구멍 판 ${id}: 판 밖으로 나가요`); }); }
// 말하는 입: 접었을 때 입술 끝이 카드 밖으로 나오지 않아야 해요. 당기는 그림: 띠의 그림이 창과 꼭 맞고 옆 그림이 보이지 않아야 해요
for (const [id, m] of Object.entries(MOUTH)) for (const a of [m.a, m.b]) ok((2 * m.L * a * a) / (m.L ** 2 + a * a) < 90 && a < 50, `말하는 입 ${id}: 입이 카드 밖으로 나와요`);
ok(PULL.gap > PULL.win && PULL.first + 2 * PULL.gap + PULL.win < 160 && PULL.x * 2 + PULL.win === PULL.card && PULL.strip < 60 && Object.values(SHOWS).every(s => s.frames.length === 3), '당기는 그림의 크기가 맞지 않아요');
// 큰 그림: 조각과 풀칠 칸이 종이 안에 있고 조각 수가 맞아야 해요. 빙고: 한 판에 같은 칸이 없어야 해요
for (const [n, [c, r]] of Object.entries(GRID)) ok(c * r === +n && TILE.w + TILE.tab <= 190 && TILE.h + TILE.tab <= 250, `큰 그림 ${n}장: 조각 수가 달라요`);
for (const id of Object.keys(HUNTS)) for (let s = 1; s <= 999; s++) { const b = bingo(id, 4, s); ok(b.length === 16 && new Set(b.map(x => x[0])).size === 16, `빙고 ${id} ${s}번: 칸이 겹치거나 모자라요`); }
// 균형 잡는 새: 종이 두께가 달라도 동전 자리 안에서 부리 끝에 무게중심이 와야 해요 (10원 동전 1.22g, 인쇄 배율 1.08)
{ let A = 0, M = 0; BIRD.forEach((p, i) => { const q = BIRD[(i + 1) % BIRD.length], c = p[0] * q[1] - q[0] * p[1]; A += c / 2; M += ((p[1] + q[1]) * c) / 6; });
  for (const gsm of [75, 120, 180, 250]) { const y = (-(Math.abs(A) * 1.08 ** 2 * 1e-6 * gsm) * (M / A) * 1.08) / (2 * 1.22); ok(y < TRACK[0][1] * 1.08 && y > TRACK[1][1] * 1.08, `균형 새: ${gsm}g 종이는 동전 자리가 ${y.toFixed(1)}mm라서 길을 벗어나요`); }
  for (const t of TRACK) for (let a = 0; a < 12; a++) ok(inside([t[0] + (Math.cos((a * Math.PI) / 6) * 9) / 1.08, t[1] + (Math.sin((a * Math.PI) / 6) * 9) / 1.08], BIRD), '균형 새: 동전이 날개 밖으로 나가요'); }
// 공룡 뼈: 오리는 조각끼리 겹치지 않고 확인 칸 위에서 끝나야 해요
for (const id of Object.keys(DINOS)) { const b = spread(id).map(([p, x, y, q]) => ({n: p.name, l: q[0] + x, t: q[1] + y, r: q[2] + x, b: q[3] + y})); b.forEach((p, i) => { ok(p.l >= 2 && p.r <= 188 && p.t >= 2 && p.b <= 206, `${id} ${p.n}: 종이를 벗어나요`); b.slice(i + 1).forEach(q => ok(p.r + 3 < q.l || q.r + 3 < p.l || p.b + 3 < q.t || q.b + 3 < p.t, `${id}: ${p.n}과 ${q.n}이 겹쳐요`)); }); }
// 만화 영화: 적었다 읽어도 같고, GIF를 풀면 그린 그대로여야 해요
{ const v = readFrames(ANIME[0].options.flatMap(x => ('frames' in x ? [x.def] : []))[0]); ok(v.length === 8 && v.every((s, i) => s.length === hop()[i].length), '만화: 처음 그림의 장이나 선이 빠졌어요'); ok(writeFrames(readFrames(writeFrames(v))) === writeFrames(v), '만화: 다시 읽으면 달라져요'); ok(v.flat().every(l => l.p.every(p => p[0] >= 0 && p[0] <= AW && p[1] >= 0 && p[1] <= AH)), '만화: 그림이 판을 벗어나요');
  const rnd = rng(9), W = 150, H = 110, src = [0, 1, 2].map(m => Uint8Array.from({length: W * H}, (_, i) => (m === 0 ? 3 : m === 1 ? Math.floor(rnd() * 25) : Math.floor(i / 40) % 25))), g = gif(W, H, Array.from({length: 25}, (_, i) => '#0000' + i.toString(16).padStart(2, '0')), src, 12), got: number[][] = [];
  let p = 13 + 3 * 32; while (g[p] !== 0x3b) { if (g[p] === 0x21) { p += 2; while (g[p]) p += g[p] + 1; p++; continue; } p += 10; const min = g[p++], data: number[] = []; while (g[p]) { for (let i = 1; i <= g[p]; i++) data.push(g[p + i]); p += g[p] + 1; } p++;
    const clear = 1 << min, out: number[] = []; let size = min + 1, acc = 0, n = 0, dict: number[][] = [], prev: number[] | null = null; const reset = () => { dict = Array.from({length: clear + 2}, (_, i) => [i]); size = min + 1; prev = null; };
    for (const b of data) { acc |= b << n; n += 8; while (n >= size) { const c = acc & ((1 << size) - 1); acc >>>= size; n -= size; if (c === clear) { reset(); continue; } if (c === clear + 1) { n = -99; break; } const e: number[] = c < dict.length ? dict[c] : [...prev!, prev![0]]; for (const x of e) out.push(x); if (prev && dict.length < 4096) { dict.push([...prev, e[0]]); if (dict.length === 1 << size && size < 12) size++; } prev = e; } if (n < 0) break; } got.push(out); }
  ok(got.length === 3 && got.every((o, i) => o.length === W * H && o.every((x, j) => x === src[i][j])), 'GIF를 풀면 그림이 달라져요'); }
// 줄무늬 그림: 줄이 그림 폭에 딱 떨어져야 하고, 톱니바퀴는 네 장 모두에서 서로 파고들지 않아야 해요
ok(Number.isInteger(MW / PITCH) && PITCH === SLIT * SHOTS, '줄무늬가 그림 폭에 맞지 않아요');
for (let i = 0; i < SHOTS; i++) { const t = i / SHOTS, a = gear(12, 39, Math.PI / 2 + (t * Math.PI) / 6).map(([x, y]) => [x + 52, y + 50] as Pt), b = gear(8, 26, -Math.PI / 2 + Math.PI / 8 - (t * Math.PI) / 4).map(([x, y]) => [x + 117, y + 50] as Pt); ok(!a.some((p, j) => b.some((q, m) => crossing(p, a[(j + 1) % a.length], q, b[(m + 1) % b.length]))), `톱니바퀴 ${i + 1}번째 장: 이가 서로 겹쳐요`); }
// 종이 띠: 풀칠 칸과 접는 선이 띠 안에 있고, 계단 띠의 길이가 모양과 맞고, 바닥 자리가 서로 겹치지 않아야 해요
{ const spot = STRIPS.flatMap(s => s.at); spot.forEach(([x, y], i) => { ok(x > 5 && x < 185 && y > 9 && y < 241, '종이 띠: 붙이는 자리가 종이 끝에 있어요'); spot.forEach(([u, v], j) => ok(j <= i || Math.abs(u - x) > 12 || Math.abs(v - y) > 18, '종이 띠: 붙이는 자리가 겹쳐요')); });
  for (const s of STRIPS) { ok(s.l <= 190 && s.tabs.every(x => x >= 0 && x + 10 <= s.l) && s.folds.every(x => x > 0 && x < s.l), `${s.n}: 띠를 벗어났어요`); ok(!s.at.length || s.tabs.length === 1 || s.at.length === s.tabs.length, `${s.n}: 붙이는 칸과 자리 수가 달라요`); }
  const p = stairs(0), len = p.slice(1).reduce((n, q, i) => n + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0), s = STRIPS.find(x => x.n === '계단')!; ok(len + 20 === s.l && s.folds.length === p.length, `계단: 띠 ${s.l}mm와 모양 ${len + 20}mm, 접는 선 ${s.folds.length}개와 ${p.length}개`); ok(BAND * STRIPS.length < 166, '종이 띠가 종이보다 많아요'); }
// 종이 말이: 자리가 판 안에 있고 많이 겹치지 않으며, 띠 한 장으로 충분해야 해요
for (const [id, q] of Object.entries(QUILL)) { ok(q.coils.length <= THINS, `종이 말이 ${id}: 띠가 모자라요`);
  const o = q.coils.map(([kind, x, y, r, w, rot]) => Array.from({length: 48}, (_, i) => { const [u, v] = edge(kind, (i * Math.PI) / 24), a = (rot * Math.PI) / 180, X = u * r * w, Y = v * r; return [x + X * Math.cos(a) - Y * Math.sin(a), y + X * Math.sin(a) + Y * Math.cos(a)] as Pt; }));
  o.forEach((p, i) => { ok(p.every(([x, y]) => x > 2 && x < 188 && y > 2 && y < 178), `종이 말이 ${id}: ${i + 1}번째가 판 밖이에요`); o.forEach((z, j) => { const deep = i === j ? 0 : p.filter(c => inside(c, z)).length; ok(deep <= 3, `종이 말이 ${id}: ${i + 1}번째와 ${j + 1}번째가 겹쳐요 (${deep})`); }); }); }
// 점 그림: 점이 서로 닿지 않고 종이 안에 있고, 그림마다 세 색을 다 써요
for (const id of Object.keys(SPOTS)) { const p = spots(id); ok(p.length === COLS * ROWS && p.every(q => q.x + DOT < 190 && q.y + DOT < 181), `점 그림 ${id}: 종이 밖이에요`); ok(id === 'blank' || [1, 2, 3].every(n => p.filter(q => q.n === n).length > 12), `점 그림 ${id}: 거의 안 쓰는 색이 있어요`); }
ok(Math.min(GAP, Math.hypot(GAP / 2, GAP * 0.87)) > 2 * DOT, '점 그림: 점끼리 닿아요');
// 이름 도장: 글자 칸이 도장을 빈틈없이 나눠야 해요
for (const t of ['', '봄', '하늘', '김하늘', '남궁하늘', '가나다라마']) { const c = sealCells(t); ok(Math.abs(c.reduce((n, q) => n + q[3] * q[4], 0) - 1) < 1e-9 && c.length === Math.min(4, Math.max(1, t.length)), `도장 ${t}: 글자 칸이 이상해요`); }
// 주제 꾸러미: 활동과 선택지가 실제로 있어야 해요
for (const p of PACKS) for (const [id, o] of p.items) { const a = ACTIVITIES.find(q => q.id === id); ok(!!a, `꾸러미 ${p.id}: ${id} 활동이 없어요`); for (const [k, v] of Object.entries(o ?? {})) ok(!!a?.options.some(q => q.id === k && 'choices' in q && q.choices.some(c => c[0] === v)), `꾸러미 ${p.id}: ${id}에 ${k}=${v}이 없어요`); }

console.log(bad.length ? `문제 ${bad.length}개\n` + bad.slice(0, 30).join('\n') : `모두 통과했어요. 활동 ${ACTIVITIES.length}가지, 그림 ${drawn}개`);
process.exit(bad.length ? 1 : 0);
