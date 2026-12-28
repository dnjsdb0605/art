/** 움직이는 그림(GIF) 만들기. 색 번호가 적힌 장들을 바깥 도움 없이 한 파일로 묶어요 */
export function gif(w: number, h: number, colors: string[], frames: Uint8Array[], delay: number): Uint8Array<ArrayBuffer> {
  const out: number[] = [], u16 = (v: number) => out.push(v & 255, v >> 8), bits = Math.max(2, Math.ceil(Math.log2(colors.length)));
  out.push(...[...'GIF89a'].map(c => c.charCodeAt(0))); u16(w); u16(h); out.push(0x80 | ((bits - 1) << 4) | (bits - 1), 0, 0);
  for (let i = 0; i < 1 << bits; i++) { const c = parseInt((colors[i] ?? '#000000').slice(1), 16); out.push(c >> 16, (c >> 8) & 255, c & 255); }
  out.push(0x21, 0xff, 11, ...[...'NETSCAPE2.0'].map(c => c.charCodeAt(0)), 3, 1, 0, 0, 0);
  for (const px of frames) {
    out.push(0x21, 0xf9, 4, 4); u16(delay); out.push(0, 0, 0x2c); u16(0); u16(0); u16(w); u16(h); out.push(0, bits);
    const data: number[] = [], clear = 1 << bits; let acc = 0, n = 0, size = bits + 1, next = clear + 2, dict = new Map<number, number>();
    const put = (code: number) => { acc |= code << n; n += size; while (n >= 8) { data.push(acc & 255); acc >>>= 8; n -= 8; } };
    put(clear); let cur = px[0];
    for (let i = 1; i < px.length; i++) {
      const key = cur * 256 + px[i], hit = dict.get(key);
      if (hit !== undefined) { cur = hit; continue; }
      put(cur);
      if (next < 4096) { if (next === 1 << size) size++; dict.set(key, next++); } else { put(clear); dict = new Map(); size = bits + 1; next = clear + 2; }
      cur = px[i];
    }
    put(cur); if (next === 1 << size && size < 12) size++; put(clear + 1); if (n) data.push(acc & 255);
    for (let i = 0; i < data.length; i += 255) { const part = data.slice(i, i + 255); out.push(part.length); for (const b of part) out.push(b); }
    out.push(0);
  }
  out.push(0x3b); return new Uint8Array(out);
}
