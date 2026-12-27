import {useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react';
import {INK, poly, type Pt} from './art/lib.ts';
import {FIGURES, TANS, inside, placed, silhouette, solved} from './art/tangram.ts';

/** 화면에서 맞추는 칠교. 끌어서 옮기고, 톡 누르면 돌아가요. 어디에도 저장하지 않아요 */
interface Bit { x: number; y: number; rot: number; flip: boolean }
const HOME: Pt[][] = TANS.map(({p}) => { const x = p.reduce((s, q) => s + q[0], 0) / p.length, y = p.reduce((s, q) => s + q[1], 0) / p.length; return p.map(q => [q[0] - x, q[1] - y]); });
const pts = (i: number, b: Bit): Pt[] => { const a = (b.rot * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a); return HOME[i].map(([u, y]) => { const x = b.flip ? -u : u; return [b.x + x * c - y * s, b.y + x * s + y * c]; }); };
const SPOT = {wide: {W: 21, H: 12, cx: 6.4, cy: 6, at: [[14.5, 2.2], [18.6, 2.2], [15, 6], [18, 5.6], [19.6, 7.4], [14.4, 9.6], [18.2, 10]]}, tall: {W: 12, H: 18, cx: 6, cy: 5.8, at: [[2.5, 12.4], [9.4, 12.4], [6, 12.6], [1.8, 15.4], [4.5, 15], [9.8, 15.6], [6.9, 15.9]]}};
const start = (tall: boolean): Bit[] => SPOT[tall ? 'tall' : 'wide'].at.map(([x, y], i) => ({x, y, rot: (i * 3) % 8, flip: false}));

export function TangramPlay({first, onClose}: {first: string; onClose: () => void}) {
  const [tall] = useState(() => innerWidth < innerHeight), S = SPOT[tall ? 'tall' : 'wide'];
  const [fig, setFig] = useState(first), [bits, setBits] = useState(() => start(tall)), [on, setOn] = useState(0), [hint, setHint] = useState(false), [order, setOrder] = useState(() => TANS.map((_, i) => i));
  const svg = useRef<SVGSVGElement>(null), drag = useRef<{i: number; dx: number; dy: number; far: boolean; sx: number; sy: number} | null>(null), top = useRef<HTMLDivElement>(null);
  const goal = useMemo(() => (fig === 'free' ? [] : placed(fig, 1).map(p => p.map(([x, y]) => [x + S.cx, y + S.cy] as Pt))), [fig, S]);
  // 모양 안쪽을 촘촘히 찍어 모두 덮였는지 봐요. 답과 다르게 맞춰도 다 덮이면 완성이에요
  const grid = useMemo(() => { const out: Pt[] = []; for (let x = 0.07; x < S.W; x += 0.17) for (let y = 0.07; y < S.H; y += 0.17) if (goal.some(p => inside([x, y], p))) out.push([x, y]); return out; }, [goal, S]);
  const done = useMemo(() => { if (!grid.length || drag.current) return false; const ps = bits.map((b, i) => pts(i, b)); return grid.filter(q => ps.some(p => inside(q, p))).length >= grid.length * 0.975; }, [bits, grid]);
  useEffect(() => { const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', key); document.body.style.overflow = 'hidden'; top.current?.focus(); return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; }; }, [onClose]);

  /** 가까운 꼭짓점끼리 딱 붙여요 */
  const snap = (i: number, b: Bit, all: Bit[]): Bit => {
    const mine = pts(i, b), other = [...goal.flat(), ...all.flatMap((q, j) => (j === i ? [] : pts(j, q)))]; let best = 0.42, d: Pt = [0, 0];
    for (const m of mine) for (const o of other) { const l = Math.hypot(o[0] - m[0], o[1] - m[1]); if (l < best) { best = l; d = [o[0] - m[0], o[1] - m[1]]; } }
    return {...b, x: b.x + d[0], y: b.y + d[1]};
  };
  const put = (i: number, f: (b: Bit) => Bit, stick = true) => setBits(all => all.map((b, j) => { if (j !== i) return b; const n = f(b), k = {...n, x: Math.max(0.6, Math.min(S.W - 0.6, n.x)), y: Math.max(0.6, Math.min(S.H - 0.6, n.y))}; return stick ? snap(i, k, all) : k; }));
  const turn = (i: number) => put(i, b => ({...b, rot: (b.rot + 1) % 8}));
  const spot = (e: PointerEvent): Pt => { const m = svg.current!.getScreenCTM()!; return [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; };
  const down = (i: number) => (e: PointerEvent) => { if (!e.isPrimary || e.button) return; svg.current!.setPointerCapture(e.pointerId); const [x, y] = spot(e); drag.current = {i, dx: bits[i].x - x, dy: bits[i].y - y, far: false, sx: x, sy: y}; setOn(i); setOrder(o => [...o.filter(q => q !== i), i]); };
  const move = (e: PointerEvent) => { const d = drag.current; if (!d || !e.isPrimary) return; const [x, y] = spot(e); if (!d.far && Math.hypot(x - d.sx, y - d.sy) < 0.2) return; d.far = true; put(d.i, b => ({...b, x: x + d.dx, y: y + d.dy}), false); };
  const up = () => { const d = drag.current; if (!d) return; drag.current = null; if (d.far) put(d.i, b => ({...b})); else turn(d.i); };
  const key = (i: number) => (e: KeyboardEvent) => { const m = {ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.25], ArrowDown: [0, 0.25]}[e.key]; if (m) { e.preventDefault(); put(i, b => ({...b, x: b.x + m[0], y: b.y + m[1]}), false); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); turn(i); } };
  const choose = (id: string) => { setFig(id); setHint(false); setBits(start(tall)); };
  const ids = Object.keys(FIGURES), next = ids[(ids.indexOf(fig) + 1) % ids.length];
  return (
    <div className="paint tan" role="dialog" aria-modal="true" aria-label="화면에서 칠교 맞추기" ref={top} tabIndex={-1}>
      <div className="p-bar">
        <button type="button" onClick={onClose}>← 돌아가기</button><h1>칠교 놀이</h1>
        <div><button type="button" onClick={() => turn(on)}>돌리기</button><button type="button" onClick={() => put(on, b => ({...b, flip: !b.flip}))}>뒤집기</button><button type="button" onClick={() => setBits(start(tall))}>처음으로</button>{fig !== 'free' && <button type="button" aria-pressed={hint} onClick={() => setHint(!hint)}>{hint ? '도움 끄기' : '도움 보기'}</button>}</div>
      </div>
      <div className="p-side">
        <div className="figs" role="group" aria-label="맞출 모양">{ids.map(q => <button type="button" key={q} aria-pressed={fig === q} onClick={() => choose(q)}><svg viewBox="-6 -6 12 12" aria-hidden="true" dangerouslySetInnerHTML={{__html: silhouette(q, 1.15, '#3E6A5C', '')}} />{FIGURES[q].name}</button>)}<button type="button" aria-pressed={fig === 'free'} onClick={() => choose('free')}><svg viewBox="-6 -6 12 12" aria-hidden="true" dangerouslySetInnerHTML={{__html: solved('square', 1.7, true, 0.25)}} />내 마음대로</button></div>
        <p className="hint">조각을 끌어서 옮기고, 톡 누르면 돌아가요. 기운 네모는 뒤집어야 맞을 때도 있어요.</p>
        <div className="won" role="status">{done && <><b>다 맞췄어요!</b><button type="button" onClick={() => choose(next)}>다음 모양: {FIGURES[next].name}</button></>}</div>
      </div>
      <div className="p-desk"><svg ref={svg} viewBox={`0 0 ${S.W} ${S.H}`} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {fig !== 'free' && <g><g transform={`translate(${S.cx} ${S.cy})`} dangerouslySetInnerHTML={{__html: placed(fig, 1).map(p => `<path d="${poly(p)}" fill="#22463C" stroke="#22463C" stroke-width=".03"/>`).join('')}} />{hint && goal.map((p, i) => <path key={i} d={poly(p)} fill="none" stroke="#fff" strokeWidth=".06" strokeDasharray=".2 .14" />)}</g>}
        {order.map(i => <path key={i} className="tanbit" tabIndex={0} role="button" aria-label={`${TANS[i].name} 조각. 화살표로 옮기고 스페이스로 돌려요`} d={poly(pts(i, bits[i]))} fill={TANS[i].c} stroke={on === i && !done ? '#fff' : INK} strokeWidth={on === i && !done ? 0.11 : 0.06} strokeLinejoin="round" onPointerDown={down(i)} onKeyDown={key(i)} onFocus={() => setOn(i)} />)}
      </svg></div>
    </div>
  );
}
