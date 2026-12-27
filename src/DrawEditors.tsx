import {useEffect, useRef, useState, type PointerEvent} from 'react';
import {PN, kaleido, photoArt, readLines, smooth, writeLines, type Stroke} from './art/digital.ts';
import {INK, ellPath, polar, type Pt} from './art/lib.ts';

/** 만화경 그림판: 한 번 그은 선이 거울 수만큼 되풀이돼요 */
export function LineEditor({value, n, def, onChange}: {value: string; n: number; def: string; onChange: (v: string) => void}) {
  const [now, setNow] = useState<Stroke>([]), live = useRef<Stroke | null>(null), [past, setPast] = useState<string[]>([]);
  const save = (v: string) => { setPast(p => [...p.slice(-60), value]); onChange(v); };
  const spot = (e: PointerEvent<SVGSVGElement>): Pt => { const r = e.currentTarget.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 200, ((e.clientY - r.top) / r.height) * 200].map(x => Math.max(0, Math.min(200, x))) as Pt; };
  const down = (e: PointerEvent<SVGSVGElement>) => { e.currentTarget.setPointerCapture(e.pointerId); live.current = [spot(e)]; setNow(live.current); };
  const move = (e: PointerEvent<SVGSVGElement>) => { const l = live.current; if (!l) return; const p = spot(e), q = l[l.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.4 || l.length > 500) return; live.current = [...l, p]; setNow(live.current); };
  const up = () => { const l = live.current; if (!l) return; live.current = null; setNow([]); const all = value === 'x' ? [] : readLines(value); save(writeLines([...all, l])); };
  const empty = value === 'x';
  const html = (empty ? `<path d="${ellPath(0, 0, 97)}" fill="#fff" stroke="${INK}"/>` : kaleido(value, n, 1.3, () => INK))
    + `<path d="${Array.from({length: n * 2}, (_, i) => { const p = polar(0, 0, 97, (i * Math.PI) / n); return `M0 0L${p[0]} ${p[1]}`; }).join('')}" stroke="#4a90e2" stroke-opacity=".25" stroke-width=".6"/>`
    + (now.length ? Array.from({length: n}, (_, i) => `<g transform="rotate(${(i * 360) / n})" fill="none" stroke="#F0564A" stroke-width="1.6" stroke-linecap="round"><path d="${smooth(now)}"/><path transform="scale(-1 1)" d="${smooth(now)}"/></g>`).join('') : '');
  return (
    <fieldset className="opt pixel">
      <legend>내 그림</legend>
      <svg className="round" viewBox="-100 -100 200 200" role="img" aria-label="만화경 그림판. 손가락이나 마우스로 선을 그어요" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} dangerouslySetInnerHTML={{__html: html}} />
      <div className="tools">
        <button type="button" disabled={!past.length} onClick={() => { onChange(past[past.length - 1]); setPast(past.slice(0, -1)); }}>되돌리기</button>
        <button type="button" onClick={() => save('x')}>새로 그리기</button>
        <button type="button" onClick={() => save(def)}>처음 그림</button>
      </div>
      <p className="hint">둥근 판에 선을 그어 보세요. 그림은 이 기기 안에만 있고 창을 닫으면 사라져요.</p>
    </fieldset>
  );
}

/** 사진을 48×48 밝기로 바꿔요. 이 기기 안에서만 계산해요 */
async function tones(file: File) {
  const im = await createImageBitmap(file), s = Math.min(im.width, im.height), k = 6, N = PN * k, c = document.createElement('canvas'), x = c.getContext('2d', {willReadFrequently: true})!;
  c.width = c.height = N; x.fillStyle = '#fff'; x.fillRect(0, 0, N, N); x.imageSmoothingQuality = 'high'; x.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, N, N); im.close();
  const d = x.getImageData(0, 0, N, N).data;
  const L = Array.from({length: PN * PN}, (_, q) => { let t = 0; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const p = ((Math.floor(q / PN) * k + j) * N + (q % PN) * k + i) * 4; t += 0.3 * d[p] + 0.59 * d[p + 1] + 0.11 * d[p + 2]; } return t / (k * k); });
  // 어둡거나 뿌연 사진도 또렷해지게 밝기를 펴요
  const o = [...L].sort((a, b) => a - b), lo = o[Math.floor(o.length * 0.03)], hi = Math.max(lo + 20, o[Math.floor(o.length * 0.97)]);
  return L.map(v => Math.max(0, Math.min(9, Math.round(9 - ((v - lo) * 9) / (hi - lo))))).join('');
}
export function PhotoEditor({value, style, def, onChange}: {value: string; style: string; def: string; onChange: (v: string) => void}) {
  const [msg, setMsg] = useState('');
  useEffect(() => { if (value === def) setMsg(''); }, [value, def]);
  const load = async (file?: File) => { if (!file) return; try { onChange(await tones(file)); setMsg('사진을 바꿨어요. 밝고 어두운 곳이 뚜렷할수록 잘 보여요.'); } catch { setMsg('이 사진은 열 수 없어요. JPG나 PNG 사진으로 골라 주세요.'); } };
  return (
    <fieldset className="opt pixel">
      <legend>내 사진</legend>
      <svg className="seen" viewBox="0 0 100 100" role="img" aria-label="바뀐 그림 미리보기" dangerouslySetInnerHTML={{__html: photoArt(value, style, 100, 44, INK)}} />
      <div className="tools">
        <label className="file main">사진 넣기<input type="file" accept="image/*" onChange={e => { void load(e.target.files?.[0]); e.target.value = ''; }} /></label>
        <button type="button" disabled={value === def} onClick={() => onChange(def)}>처음 그림</button>
        <button type="button" onClick={() => onChange([...value].map(c => 9 - +c).join(''))}>밝기 뒤집기</button>
      </div>
      <p className="hint" role="status">{msg || '사진은 이 기기 안에서만 바꾸고, 어디에도 보내거나 저장하지 않아요.'}</p>
    </fieldset>
  );
}
