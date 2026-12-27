import {useCallback, useEffect, useRef, useState, type PointerEvent} from 'react';
import type {Sheet} from './art/lib.ts';

/** 화면 색칠: 학습지를 그림판으로 옮겨 칸을 채우거나 붓으로 칠해요. 어디에도 보내거나 저장하지 않아요 */
const W = 1520, H = 2000;
const INKS: [string, string][] = [['빨강', '#E8483D'], ['다홍', '#F4735E'], ['주황', '#F6923A'], ['노랑', '#FFD545'], ['연두', '#A6D155'], ['초록', '#4FAE62'], ['청록', '#36A9A0'], ['하늘', '#86C9EE'], ['파랑', '#3569C9'], ['남색', '#33406F'], ['보라', '#9B72D6'], ['분홍', '#F78DA7'], ['살구', '#F9CFA5'], ['갈색', '#8A5A38'], ['회색', '#A9B1BD'], ['검정', '#30343B']];
type Tool = 'fill' | 'brush' | 'erase';
const TOOLS: [Tool, string][] = [['fill', '칸 채우기'], ['brush', '붓'], ['erase', '지우개']];
const SIZES = [14, 34, 70];

const data = async (url: string) => { const b = await (await fetch(url)).blob(); return new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = no; r.readAsDataURL(b); }); };
/** 그림으로 바꾸면 웹 글꼴이 빠져서, 이 학습지에 쓰인 글자의 글꼴 조각만 함께 넣어요 */
async function fonts(html: string) {
  const link = document.querySelector<HTMLLinkElement>('link[href*="fonts.googleapis.com/css2"]'); if (!link) return '';
  const used = [...new Set(html.replace(/<[^>]*>/g, ''))].map(c => c.codePointAt(0)!), css = await (await fetch(link.href)).text();
  const need = css.split('@font-face').slice(1).filter(b => {
    const jua = b.includes("'Jua'"), w = b.match(/font-weight:\s*(\d+)/)?.[1] ?? '400';
    if (jua ? !html.includes('class="big"') : !html.includes(`font-weight="${w}"`)) return false;
    const r = b.match(/unicode-range:\s*([^;}]+)/)?.[1]; if (!r) return true;
    const spans = r.split(',').map(x => { const [a, z] = x.trim().slice(2).split('-'); return [parseInt(a, 16), parseInt(z ?? a, 16)]; });
    return used.some(c => spans.some(([a, z]) => c >= a && c <= z));
  });
  return (await Promise.all(need.map(async b => { const u = b.match(/url\(([^)]+)\)/)![1].replace(/["']/g, ''); return `@font-face${b.replace(u, await data(u))}`; }))).join('');
}
async function render(html: string) {
  const css = await fonts(html).catch(() => '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 250" width="${W}" height="${H}"><style>${css} text{font-family:'Gothic A1','Malgun Gothic',sans-serif} text.big{font-family:'Jua','Gothic A1','Malgun Gothic',sans-serif;font-weight:400}</style><rect width="190" height="250" fill="#fff"/>${html}</svg>`;
  const url = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml'})), im = new Image();
  try { im.src = url; await im.decode(); } finally { URL.revokeObjectURL(url); }
  return im;
}
/** 색연필로 칠한 듯한 결 */
const grain = (() => { let c: HTMLCanvasElement | null = null; return () => {
  if (c) return c; c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')!, d = x.createImageData(256, 256);
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const t = (Math.sin((i + j) * 2 * Math.PI / 16 + Math.sin(j * 2 * Math.PI / 64) * 1.6) + 1) / 2; d.data[(j * 256 + i) * 4 + 3] = Math.max(0, Math.min(255, (t * 0.34 + Math.random() * 0.3) * 255)); }
  x.putImageData(d, 0, 0); return c; }; })();

/** 선에 막힌 곳까지 번져 채울 자리를 찾아요. 선 밑으로 조금 더 들어가야 흰 틈이 없어요 */
export function flood(wall: Uint8Array, w: number, h: number, sx: number, sy: number) {
  const mask = new Uint8Array(w * h); if (wall[sy * w + sx]) return null;
  const st = [sy * w + sx]; let n = 0, x0 = w, x1 = 0, y0 = h, y1 = 0;
  while (st.length) {
    const p = st.pop()!, y = Math.floor(p / w), row = y * w; if (mask[p]) continue;
    let a = p, b = p; while (a > row && !wall[a - 1] && !mask[a - 1]) a--; while (b < row + w - 1 && !wall[b + 1] && !mask[b + 1]) b++;
    for (let i = a; i <= b; i++) { mask[i] = 1; n++; for (const q of [i - w, i + w]) if (q >= 0 && q < w * h && !wall[q] && !mask[q] && (i === a || wall[q - 1] || mask[q - 1])) st.push(q); }
    x0 = Math.min(x0, a - row); x1 = Math.max(x1, b - row); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  for (let t = 0; t < 2; t++) { const add: number[] = []; for (let y = Math.max(1, y0 - t - 1); y <= Math.min(h - 2, y1 + t + 1); y++) for (let x = Math.max(1, x0 - t - 1); x <= Math.min(w - 2, x1 + t + 1); x++) { const i = y * w + x; if (!mask[i] && wall[i] && (mask[i - 1] || mask[i + 1] || mask[i - w] || mask[i + w])) add.push(i); } add.forEach(i => { mask[i] = 1; }); }
  return {mask, n, box: [Math.max(0, x0 - 2), Math.max(0, y0 - 2), Math.min(w, x1 + 3), Math.min(h, y1 + 3)] as const};
}

export function Paint({name, sheets, onClose}: {name: string; sheets: Sheet[]; onClose: () => void}) {
  const [no, setNo] = useState(0), [tool, setTool] = useState<Tool>('fill'), [color, setColor] = useState(INKS[0][1]), [size, setSize] = useState(1), [pencil, setPencil] = useState(true), [zoom, setZoom] = useState(1), [ready, setReady] = useState(false), [undo, setUndo] = useState(0), [msg, setMsg] = useState(''), [mirror, setMirror] = useState(false);
  const view = useRef<HTMLCanvasElement>(null), paint = useRef<HTMLCanvasElement | null>(null), line = useRef<HTMLImageElement | null>(null), wall = useRef<Uint8Array | null>(null), past = useRef<ImageData[]>([]), last = useRef<[number, number] | null>(null), kept = useRef(new Map<number, HTMLCanvasElement>()), busy = useRef(false), top = useRef<HTMLDivElement>(null);
  const show = useCallback(() => { const v = view.current?.getContext('2d'); if (!v || !paint.current || !line.current) return; v.globalCompositeOperation = 'source-over'; v.fillStyle = '#fff'; v.fillRect(0, 0, W, H); v.drawImage(paint.current, 0, 0); v.globalCompositeOperation = 'multiply'; v.drawImage(line.current, 0, 0, W, H); }, []);
  useEffect(() => {
    let on = true; setReady(false); past.current = []; setUndo(0);
    void render(sheets[no].body).then(im => {
      if (!on) return;
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', {willReadFrequently: true})!; x.drawImage(im, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H); for (let i = 0; i < m.length; i++) m[i] = 0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2] < 176 ? 1 : 0;
      wall.current = m; line.current = im;
      let p = kept.current.get(no); if (!p) { p = document.createElement('canvas'); p.width = W; p.height = H; kept.current.set(no, p); }
      paint.current = p; setReady(true); show();
    }).catch(() => on && setMsg('학습지를 여는 데 실패했어요. 뒤로 갔다가 다시 눌러 주세요.'));
    return () => { on = false; };
  }, [no, sheets, show]);
  useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', key); document.body.style.overflow = 'hidden'; top.current?.focus(); return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; }; }, [onClose]);
  const ctx = () => paint.current!.getContext('2d', {willReadFrequently: true})!;
  const remember = () => { past.current = [...past.current.slice(-11), ctx().getImageData(0, 0, W, H)]; setUndo(past.current.length); };
  const spot = (e: PointerEvent): [number, number] => { const r = view.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
  /** 고른 색에 색연필 결을 얹은 물감 */
  const dye = () => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')!; x.fillStyle = color; x.fillRect(0, 0, 256, 256); if (pencil) { x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 0.62; x.drawImage(grain(), 0, 0); } return c; };
  const fill = (e: PointerEvent) => {
    const [x, y] = spot(e).map(Math.floor); if (x < 0 || y < 0 || x >= W || y >= H) return;
    let hit = null; for (const [i, j] of [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < W && Y < H && !wall.current![Y * W + X]) { hit = flood(wall.current!, W, H, X, Y); break; } }
    if (!hit) return; remember();
    const [a, b, c, d] = hit.box, w = c - a, h = d - b, t = document.createElement('canvas'); t.width = w; t.height = h; const q = t.getContext('2d')!, im = q.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (hit.mask[(j + b) * W + i + a]) im.data[(j * w + i) * 4 + 3] = 255;
    q.putImageData(im, 0, 0); const cx = ctx(); cx.globalCompositeOperation = 'destination-out'; cx.drawImage(t, a, b); cx.globalCompositeOperation = 'source-over';
    q.globalCompositeOperation = 'source-in'; const pt = q.createPattern(dye(), 'repeat')!; pt.setTransform(new DOMMatrix().translate(-(a % 256), -(b % 256))); q.fillStyle = pt; q.fillRect(0, 0, w, h); cx.drawImage(t, a, b); show();
  };
  const dab = (a: [number, number], b: [number, number]) => { const x = ctx(); x.lineCap = 'round'; x.lineWidth = SIZES[size]; x.globalCompositeOperation = tool === 'erase' ? 'destination-out' : 'source-over'; x.strokeStyle = tool === 'erase' ? '#000' : x.createPattern(dye(), 'repeat')!; x.beginPath(); x.moveTo(...a); x.lineTo(b[0] + 0.01, b[1]); if (mirror) { x.moveTo(W - a[0], a[1]); x.lineTo(W - b[0] - 0.01, b[1]); } x.stroke(); x.globalCompositeOperation = 'source-over'; if (!busy.current) { busy.current = true; requestAnimationFrame(() => { busy.current = false; show(); }); } };
  const down = (e: PointerEvent) => { if (!ready || !e.isPrimary || e.button) return; setMsg(''); if (tool === 'fill') return; (e.target as Element).setPointerCapture(e.pointerId); remember(); last.current = spot(e); dab(last.current, last.current); };
  const move = (e: PointerEvent) => { if (!last.current || !e.isPrimary) return; const p = spot(e); dab(last.current, p); last.current = p; };
  const up = () => { last.current = null; };
  const back = () => { const d = past.current.pop(); if (d) ctx().putImageData(d, 0, 0); setUndo(past.current.length); show(); };
  const clear = () => { remember(); ctx().clearRect(0, 0, W, H); show(); };
  const save = () => view.current!.toBlob(b => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${name}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); setMsg('그림 파일로 저장했어요.'); });
  return (
    <div className="paint" role="dialog" aria-modal="true" aria-label={`${name} 화면에서 색칠하기`} ref={top} tabIndex={-1}>
      <div className="p-bar">
        <button type="button" onClick={onClose}>← 돌아가기</button><h1>{name}</h1>
        <div><button type="button" disabled={!undo} onClick={back}>되돌리기</button><button type="button" disabled={!ready} onClick={clear}>모두 지우기</button><button type="button" disabled={!ready} onClick={() => window.print()}>인쇄</button><button type="button" className="main" disabled={!ready} onClick={save}>그림으로 저장</button></div>
      </div>
      <div className="p-side">
        <div className="tools" role="group" aria-label="도구">{TOOLS.map(([t, n]) => <button type="button" key={t} aria-pressed={tool === t} onClick={() => setTool(t)}>{n}</button>)}</div>
        <div className="inks" role="group" aria-label="색">{INKS.map(([n, c]) => <button type="button" key={n} title={n} aria-label={n} aria-pressed={color === c && tool !== 'erase'} style={{background: c}} onClick={() => { setColor(c); if (tool === 'erase') setTool('fill'); }} />)}<label title="다른 색 고르기" className="any"><input type="color" value={color} aria-label="다른 색 고르기" onChange={e => { setColor(e.target.value.toUpperCase()); if (tool === 'erase') setTool('fill'); }} /></label></div>
        {tool !== 'fill' && <div className="tools" role="group" aria-label="굵기">{['가늘게', '보통', '굵게'].map((n, i) => <button type="button" key={n} aria-pressed={size === i} onClick={() => setSize(i)}>{n}</button>)}<button type="button" aria-pressed={mirror} onClick={() => setMirror(!mirror)}>거울 붓</button></div>}
        <div className="tools" role="group" aria-label="느낌"><button type="button" aria-pressed={pencil} onClick={() => setPencil(true)}>색연필 느낌</button><button type="button" aria-pressed={!pencil} onClick={() => setPencil(false)}>물감 느낌</button></div>
        <div className="tools" role="group" aria-label="크기">{[1, 2, 3].map(z => <button type="button" key={z} aria-pressed={zoom === z} onClick={() => setZoom(z)}>{z === 1 ? '한눈에' : `${z}배`}</button>)}</div>
        {sheets.length > 1 && <div className="tools" role="group" aria-label="학습지">{sheets.map((s, i) => <button type="button" key={i} aria-pressed={no === i} onClick={() => setNo(i)}>{i + 1}쪽</button>)}</div>}
        <p className="hint" role="status">{msg || (tool === 'fill' ? '칸을 누르면 색이 채워져요.' : mirror ? '한쪽을 칠하면 반대쪽도 함께 칠해져요.' : '손가락이나 마우스로 문질러 보세요.')}</p>
      </div>
      <div className="p-desk"><canvas ref={view} width={W} height={H} className={tool} style={{'--z': zoom} as React.CSSProperties} role="img" aria-label={`${sheets[no].title} 색칠하는 종이`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={e => { if (ready && tool === 'fill') fill(e as unknown as PointerEvent); }} />{!ready && <p className="wait">종이를 펴고 있어요…</p>}</div>
    </div>
  );
}
