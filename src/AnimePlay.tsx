import {useEffect, useMemo, useRef, useState, type PointerEvent} from 'react';
import {AH, AW, LAST, PENS, WIDE, hop, inkFrame, lineD, readFrames, writeFrames, type Frames, type Line} from './art/anime.ts';
import type {Pt} from './art/lib.ts';
import {gif} from './gif.ts';

const NAMES = ['검정', '빨강', '주황', '노랑', '초록', '파랑', '보라', '갈색'], THICK = ['가는 선', '굵은 선', '아주 굵은 선'], SPEED: [string, number][] = [['느리게', 4], ['보통', 8], ['빠르게', 14]];

/** 화면에서 여러 장을 그려 움직여 봐요. 그림은 이 기기 안에만 있고 어디에도 보내지 않아요 */
export function AnimePlay({value, onChange, onClose}: {value: string; onChange: (v: string) => void; onClose: () => void}) {
  const film = useMemo(() => readFrames(value), [value]), [at, setAt] = useState(0), [c, setC] = useState(0), [w, setW] = useState(1), [rub, setRub] = useState(false), [ghost, setGhost] = useState(true), [fps, setFps] = useState(8), [run, setRun] = useState(false), [show, setShow] = useState(0);
  const [now, setNow] = useState<Line | null>(null), live = useRef<Line | null>(null), wiped = useRef<Line[] | null>(null), [rest, setRest] = useState<Line[] | null>(null), [past, setPast] = useState<{v: string; at: number}[]>([]), top = useRef<HTMLDivElement>(null);
  const i = Math.min(at, film.length - 1), page = rest ?? film[i];
  const save = (v: Frames, go = i) => { setPast(p => [...p.slice(-60), {v: value, at: i}]); onChange(writeFrames(v)); setAt(go); };
  const swap = (s: Line[]) => film.map((q, j) => (j === i ? s : q));
  const undo = () => { const p = past.at(-1); if (!p) return; setPast(past.slice(0, -1)); onChange(p.v); setAt(p.at); };
  useEffect(() => { const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', key); document.body.style.overflow = 'hidden'; top.current?.focus(); return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; }; }, [onClose]);
  useEffect(() => { if (!run) return; const t = setInterval(() => setShow(s => s + 1), 1000 / fps); return () => clearInterval(t); }, [run, fps]);

  const spot = (e: PointerEvent<SVGSVGElement>): Pt => { const m = e.currentTarget.getScreenCTM()!; return [Math.max(0, Math.min(AW, (e.clientX - m.e) / m.a)), Math.max(0, Math.min(AH, (e.clientY - m.f) / m.d))]; };
  /** 지우개는 닿은 선을 통째로 지워요 */
  const wipe = (p: Pt) => { const s = wiped.current!, n = s.filter(l => !l.p.some((q, j) => { const r = l.p[Math.min(j + 1, l.p.length - 1)], d = [r[0] - q[0], r[1] - q[1]], t = Math.max(0, Math.min(1, ((p[0] - q[0]) * d[0] + (p[1] - q[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1))); return Math.hypot(q[0] + d[0] * t - p[0], q[1] + d[1] * t - p[1]) < 5 + WIDE[l.w] / 2; })); if (n.length !== s.length) { wiped.current = n; setRest(n); } };
  const down = (e: PointerEvent<SVGSVGElement>) => { if (!e.isPrimary || e.button || run) return; e.currentTarget.setPointerCapture(e.pointerId); if (rub) { wiped.current = film[i]; wipe(spot(e)); return; } live.current = {c, w, p: [spot(e)]}; setNow(live.current); };
  const move = (e: PointerEvent<SVGSVGElement>) => { if (!e.isPrimary) return; if (wiped.current) { wipe(spot(e)); return; } const l = live.current; if (!l) return; const p = spot(e), q = l.p.at(-1)!; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.6 || l.p.length > 600) return; live.current = {...l, p: [...l.p, p]}; setNow(live.current); };
  const up = (e: PointerEvent<SVGSVGElement>) => { if (!e.isPrimary) return; const s = wiped.current, l = live.current; wiped.current = null; live.current = null; setNow(null); setRest(null); if (s && s !== film[i]) save(swap(s)); if (l) save(swap([...film[i], l])); };

  const add = (copy: boolean) => save([...film.slice(0, i + 1), copy ? film[i] : [], ...film.slice(i + 1)], i + 1);
  const store = () => {
    const W = 600, H = 462, cv = document.createElement('canvas'), x = cv.getContext('2d', {willReadFrequently: true})!; cv.width = W; cv.height = H;
    // 선의 흐린 가장자리도 살리려고, 펜 색마다 흰색 쪽으로 옅은 색을 함께 넣어요
    const rgb = (h: string) => [1, 3, 5].map(q => parseInt(h.slice(q, q + 2), 16)), set = ['#ffffff', ...PENS.flatMap(h => [1, 0.66, 0.33].map(t => '#' + rgb(h).map(v => Math.round(255 - (255 - v) * t).toString(16).padStart(2, '0')).join('')))], pal = set.map(rgb), memo = new Map<number, number>();
    const shots = film.map(s => { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.save(); x.scale(3, 3); x.lineCap = x.lineJoin = 'round'; for (const l of s) { x.strokeStyle = PENS[l.c]; x.lineWidth = WIDE[l.w]; x.stroke(new Path2D(lineD(l.p))); } x.restore(); const d = x.getImageData(0, 0, W, H).data, out = new Uint8Array(W * H); for (let q = 0; q < out.length; q++) { const r = d[q * 4], g = d[q * 4 + 1], b = d[q * 4 + 2], key = (r << 16) | (g << 8) | b; let v = memo.get(key); if (v === undefined) { let best = 1e9; v = 0; pal.forEach((p, j) => { const e = (p[0] - r) ** 2 + (p[1] - g) ** 2 + (p[2] - b) ** 2; if (e < best) { best = e; v = j; } }); memo.set(key, v); } out[q] = v; } return out; });
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([gif(W, H, set, shots, Math.round(100 / fps))], {type: 'image/gif'})); a.href = url; a.download = '내가-만든-만화.gif'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
  const html = run ? inkFrame(film[show % film.length]) : (ghost && i > 0 ? `<g opacity=".2">${inkFrame(film[i - 1])}</g>` : '') + inkFrame(page) + (now ? inkFrame([now]) : '');
  return (
    <div className="paint anime" role="dialog" aria-modal="true" aria-label="화면에서 만화 영화 그리기" ref={top} tabIndex={-1}>
      <div className="p-bar">
        <button type="button" onClick={onClose}>← 돌아가기</button><h1>내가 만드는 만화 영화</h1>
        <div><button type="button" disabled={!past.length || run} onClick={undo}>되돌리기</button><button type="button" disabled={film.length < 2} aria-pressed={run} onClick={() => { setShow(0); setRun(!run); }}>{run ? '멈추기' : '재생'}</button><button type="button" className="main" onClick={store}>GIF로 저장</button></div>
      </div>
      <div className="p-side">
        <div className="tools"><button type="button" aria-pressed={!rub} disabled={run} onClick={() => setRub(false)}>펜</button><button type="button" aria-pressed={rub} disabled={run} onClick={() => setRub(true)}>지우개</button><button type="button" aria-pressed={ghost} disabled={run} onClick={() => setGhost(!ghost)}>앞 그림 비치기</button></div>
        <div className="inks" role="group" aria-label="펜 색">{PENS.map((p, j) => <button type="button" key={p} aria-label={NAMES[j]} aria-pressed={c === j && !rub} style={{background: p}} onClick={() => { setC(j); setRub(false); }} />)}</div>
        <div className="tools" role="group" aria-label="굵기">{THICK.map((t, j) => <button type="button" key={t} aria-pressed={w === j} onClick={() => { setW(j); setRub(false); }}>{t}</button>)}</div>
        <div className="tools" role="group" aria-label="빠르기">{SPEED.map(([t, v]) => <button type="button" key={t} aria-pressed={fps === v} onClick={() => setFps(v)}>{t}</button>)}</div>
        <div className="tools"><button type="button" disabled={run} onClick={() => save(swap([]))}>이 장 비우기</button><button type="button" disabled={run} onClick={() => save([[]], 0)}>모두 새로</button><button type="button" disabled={run} onClick={() => save(hop(), 0)}>처음 그림</button></div>
        <p className="hint">그림은 이 기기 안에만 있고 창을 닫으면 사라져요. 남기고 싶으면 GIF로 저장하거나 돌아가서 인쇄해요.</p>
      </div>
      <div className="p-desk">
        <svg className="stage" viewBox={`0 0 ${AW} ${AH}`} role="img" aria-label={`${(run ? show % film.length : i) + 1}번째 장. 손가락이나 마우스로 그려요`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} dangerouslySetInnerHTML={{__html: html}} />
        <div className="reel" role="group" aria-label="장 고르기">
          {film.map((s, j) => <button type="button" key={j} aria-label={`${j + 1}번째 장`} aria-pressed={(run ? show % film.length : i) === j} onClick={() => { setRun(false); setAt(j); }}><svg viewBox={`0 0 ${AW} ${AH}`} aria-hidden="true" dangerouslySetInnerHTML={{__html: inkFrame(s)}} /><span>{j + 1}</span></button>)}
        </div>
        <div className="reel-do"><button type="button" disabled={run || film.length >= LAST} onClick={() => add(false)}>+ 새 장</button><button type="button" disabled={run || film.length >= LAST} onClick={() => add(true)}>이 장 복사</button><button type="button" disabled={run || film.length < 2} onClick={() => save(film.filter((_, j) => j !== i), Math.max(0, i - 1))}>이 장 빼기</button><span>{film.length}장 / {LAST}장까지</span></div>
      </div>
    </div>
  );
}
