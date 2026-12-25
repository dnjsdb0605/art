import {useEffect, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react';
import {PALETTE, SIZES, side} from './art/canvas.ts';

/** 칸 수를 바꿀 때 그림을 가운데 두고 옮겨요 */
function resize(v: string, n: number) {
  const m = side(v), out = Array(n * n).fill('0');
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) out[y * n + x] = m > n ? v[Math.floor(((y + 0.5) * m) / n) * m + Math.floor(((x + 0.5) * m) / n)] : (() => { const d = Math.floor((n - m) / 2), a = x - d, b = y - d; return a >= 0 && b >= 0 && a < m && b < m ? v[b * m + a] : '0'; })();
  return out.join('');
}
const RGB = PALETTE.map(([, c]) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)));
/** 사진 가운데 네모를 칸으로 나누고 가장 가까운 색을 골라요. 이 기기 안에서만 계산해요 */
async function fromPhoto(file: File, n: number) {
  const im = await createImageBitmap(file), s = Math.min(im.width, im.height), k = 8, c = document.createElement('canvas'), x = c.getContext('2d', {willReadFrequently: true})!;
  c.width = c.height = n * k; x.fillStyle = '#fff'; x.fillRect(0, 0, n * k, n * k); x.imageSmoothingQuality = 'high';
  x.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, n * k, n * k); im.close();
  const d = x.getImageData(0, 0, n * k, n * k).data;
  const cells = Array.from({length: n * n}, (_, q) => { const t = [0, 0, 0]; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const p = ((Math.floor(q / n) * k + j) * n * k + (q % n) * k + i) * 4; for (let z = 0; z < 3; z++) t[z] += d[p + z]; } return t.map(v => v / (k * k)); });
  // 어둡거나 뿌연 사진도 또렷해지게 밝기를 펴요
  const L = cells.map(([r, g, b]) => 0.3 * r + 0.59 * g + 0.11 * b).sort((a, b) => a - b), lo = L[Math.floor(L.length * 0.03)], hi = L[Math.floor(L.length * 0.97)], fix = (v: number) => (hi - lo < 30 ? v : Math.max(0, Math.min(255, ((v - lo) * 255) / (hi - lo))));
  return cells.map(t => { const [r, g, b] = t.map(fix); let best = 0, far = Infinity; RGB.forEach(([R, G, B], i) => { const m = (r + R) / 2, e = (2 + m / 256) * (r - R) ** 2 + 4 * (g - G) ** 2 + (2 + (255 - m) / 256) * (b - B) ** 2; if (e < far) { far = e; best = i; } }); return best; }).join('');
}

export function PixelEditor({value, onChange}: {value: string; onChange: (v: string) => void}) {
  const [v, setV] = useState(value), [color, setColor] = useState(1), [past, setPast] = useState<string[]>([]), [at, setAt] = useState(0), [msg, setMsg] = useState(''), [focus, setFocus] = useState(false);
  const live = useRef(v), start = useRef<string | null>(null), last = useRef(-1), n = side(v);
  useEffect(() => { if (value !== live.current) { live.current = value; setV(value); } }, [value]);
  const show = (s: string) => { live.current = s; setV(s); };
  const save = (s: string, from: string) => { if (s === from) return; show(s); setPast(p => [...p.slice(-39), from]); onChange(s); };
  const put = (s: string, i: number) => s.slice(0, i) + color + s.slice(i + 1);
  const cell = (e: PointerEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * n), y = Math.floor(((e.clientY - r.top) / r.height) * n); return x >= 0 && y >= 0 && x < n && y < n ? y * n + x : -1; };
  /** 빠르게 그어도 빠지는 칸이 없게 사이를 채워요 */
  const line = (a: number, b: number) => { let s = live.current; const x1 = a % n, y1 = Math.floor(a / n), x2 = b % n, y2 = Math.floor(b / n), k = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1); for (let i = 0; i <= k; i++) s = put(s, Math.round(y1 + ((y2 - y1) * i) / k) * n + Math.round(x1 + ((x2 - x1) * i) / k)); show(s); };
  const down = (e: PointerEvent<SVGSVGElement>) => { const i = cell(e); if (i < 0) return; e.currentTarget.setPointerCapture(e.pointerId); start.current = live.current; last.current = i; setAt(i); line(i, i); };
  const move = (e: PointerEvent<SVGSVGElement>) => { if (start.current === null) return; const i = cell(e); if (i < 0 || i === last.current) return; line(last.current, i); last.current = i; };
  const up = () => { if (start.current === null) return; const from = start.current; start.current = null; save(live.current, from); };
  const key = (e: KeyboardEvent) => {
    const d = ({ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n} as Record<string, number>)[e.key];
    if (d) { e.preventDefault(); setAt(i => { const j = i + d; return j < 0 || j >= n * n || (Math.abs(d) === 1 && Math.floor(j / n) !== Math.floor(i / n)) ? i : j; }); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); save(put(live.current, at), live.current); }
  };
  const photo = async (file?: File) => { if (!file) return; try { save(await fromPhoto(file, n), live.current); setMsg('사진을 바꿨어요. 칸을 눌러 더 다듬어 보세요.'); } catch { setMsg('이 사진은 열 수 없어요. JPG나 PNG 사진으로 골라 주세요.'); } };
  return (
    <fieldset className="opt pixel">
      <legend>내 그림</legend>
      <svg viewBox={`0 0 ${n} ${n}`} tabIndex={0} role="application" aria-label={`${n}칸 그림판. 화살표로 옮기고 스페이스로 칠해요. 지금 ${Math.floor(at / n) + 1}줄 ${(at % n) + 1}칸, ${PALETTE[+v[at] || 0][0]}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} onFocus={e => setFocus(e.currentTarget.matches(':focus-visible'))} onBlur={() => setFocus(false)}>
        {[...v].map((c, i) => <rect key={i} x={i % n} y={Math.floor(i / n)} width="1" height="1" fill={PALETTE[+c][1]} />)}
        <path d={Array.from({length: n + 1}, (_, i) => `M${i} 0V${n}M0 ${i}H${n}`).join('')} stroke="#8B93A0" strokeWidth={n / 500} fill="none" />
        {focus && <rect x={at % n} y={Math.floor(at / n)} width="1" height="1" fill="none" stroke="#4285f4" strokeWidth=".16" />}
      </svg>
      <div className="inks" role="group" aria-label="색">{PALETTE.map(([name, c], i) => <button type="button" key={name} aria-pressed={color === i} aria-label={i ? name : '하양 (지우기)'} title={i ? name : '하양 (지우기)'} style={{background: c}} onClick={() => setColor(i)} />)}</div>
      <div className="tools">
        <button type="button" disabled={!past.length} onClick={() => { const p = past[past.length - 1]; setPast(past.slice(0, -1)); show(p); onChange(p); }}>되돌리기</button>
        <button type="button" onClick={() => save('0'.repeat(n * n), live.current)}>모두 지우기</button>
        <label className="file">사진 넣기<input type="file" accept="image/*" onChange={e => { void photo(e.target.files?.[0]); e.target.value = ''; }} /></label>
      </div>
      <div className="tools" role="group" aria-label="칸 수">{SIZES.map(s => <button type="button" key={s} aria-pressed={n === s} onClick={() => { if (s !== n) { setAt(0); save(resize(live.current, s), live.current); } }}>{s}칸</button>)}</div>
      <p className="hint" role="status">{msg || '사진과 그림은 이 기기 안에서만 써요. 창을 닫으면 사라져요.'}</p>
    </fieldset>
  );
}
