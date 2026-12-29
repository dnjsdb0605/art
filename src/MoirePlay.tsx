// 필름 없이 화면에서 줄무늬 창을 밀어 보는 곳
import {useEffect, useMemo, useRef, useState, type PointerEvent} from 'react';
import {MH, MOVES, MW, PITCH, SLIT, bars, mixed} from './art/trick.ts';

export function MoirePlay({first, onClose}: {first: string; onClose: () => void}) {
  const [pic, setPic] = useState(first), [x, setX] = useState(0), [run, setRun] = useState(false), [lift, setLift] = useState(false), drag = useRef<{sx: number; x: number} | null>(null), top = useRef<HTMLDivElement>(null);
  const art = useMemo(() => mixed(pic), [pic]), film = useMemo(() => bars(MW + 60, MH + 12), []);
  useEffect(() => { const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', key); document.body.style.overflow = 'hidden'; top.current?.focus(); return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; }; }, [onClose]);
  // 저절로 밀 때는 한 줄씩 또박또박 옮겨요
  useEffect(() => { if (!run) return; const t = setInterval(() => setX(v => (Math.round(v / SLIT) + 1) * SLIT), 170); return () => clearInterval(t); }, [run]);
  const spot = (e: PointerEvent<SVGSVGElement>) => { const m = e.currentTarget.getScreenCTM()!; return (e.clientX - m.e) / m.a; };
  const down = (e: PointerEvent<SVGSVGElement>) => { if (!e.isPrimary || e.button || lift) return; e.currentTarget.setPointerCapture(e.pointerId); setRun(false); drag.current = {sx: spot(e), x}; };
  // 줄이 아주 가늘어서 손가락이 움직인 거리의 5분의 1만 밀어요
  const move = (e: PointerEvent<SVGSVGElement>) => { const d = drag.current; if (d && e.isPrimary) setX(d.x + (spot(e) - d.sx) / 5); };
  const up = () => { drag.current = null; };
  const step = (n: number) => { setRun(false); setX(v => (Math.round(v / SLIT) + n) * SLIT); };
  return (
    <div className="paint anime" role="dialog" aria-modal="true" aria-label="화면에서 줄무늬 창 밀어 보기" ref={top} tabIndex={-1}>
      <div className="p-bar">
        <button type="button" onClick={onClose}>← 돌아가기</button><h1>줄무늬 마술 그림</h1>
        <div><button type="button" aria-pressed={lift} onClick={() => { setLift(!lift); setRun(false); }}>{lift ? '창 올리기' : '창 치우기'}</button><button type="button" className="main" disabled={lift} aria-pressed={run} onClick={() => setRun(!run)}>{run ? '멈추기' : '저절로 밀기'}</button></div>
      </div>
      <div className="p-side">
        <div className="tools" role="group" aria-label="그림">{Object.entries(MOVES).map(([i, m]) => <button type="button" key={i} aria-pressed={pic === i} onClick={() => setPic(i)}>{m.name}</button>)}</div>
        <p className="hint">그림을 옆으로 천천히 끌면 창이 조금씩 밀려요. ‘창 치우기’를 누르면 네 장이 섞인 그림이 보여요.</p>
        <p className="hint" role="status">{lift ? '네 장의 그림이 가는 줄로 섞여 있어요.' : MOVES[pic].tell}</p>
      </div>
      <div className="p-desk">
        <svg className="stage" viewBox={`-6 -6 ${MW + 12} ${MH + 12}`} role="img" aria-label={`${MOVES[pic].name}. 옆으로 끌면 움직여요`} style={{cursor: lift ? 'default' : 'ew-resize', aspectRatio: `${MW + 12} / ${MH + 12}`}} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <g dangerouslySetInnerHTML={{__html: art}} />
          {!lift && <g transform={`translate(${(((x % PITCH) + PITCH) % PITCH) - 6 * PITCH} -6)`} dangerouslySetInnerHTML={{__html: film}} />}
        </svg>
        <div className="reel-do"><button type="button" disabled={lift} onClick={() => step(-1)}>← 한 줄</button><button type="button" disabled={lift} onClick={() => step(1)}>한 줄 →</button></div>
      </div>
    </div>
  );
}
