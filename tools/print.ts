// 인쇄 확인: 크롬 하나로 여러 활동을 PDF로 뽑고, 화면과 미리보기 그림(OG)도 찍어요.
// 사용법: npm run preview -- --port 8790 을 켜 두고  node tools/print.ts <저장할 폴더> [--og public/og.png] [활동 주소 ...]
import {spawn} from 'node:child_process';
import {mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {ACTIVITIES} from '../src/art/index.ts';

const args = process.argv.slice(2), og = args.indexOf('--og'), ogFile = og >= 0 ? args.splice(og, 2)[1] : '';
const out = resolve(args.shift() ?? 'print-check'), list = args.length ? args : ogFile ? [] : ACTIVITIES.map(a => a.id);
const site = process.env.SITE ?? 'http://localhost:8790/', port = 47381, prof = join(out, 'chrome');
mkdirSync(out, {recursive: true});
const chrome = spawn(process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank'], {stdio: 'ignore'});
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
async function tab(url: string) {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method: 'PUT'})).json() as {webSocketDebuggerUrl: string; id: string};
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => (ws.onopen = r));
  let n = 0; const wait2 = new Map<number, (v: any) => void>(), errors: string[] = [];
  ws.onmessage = e => { const m = JSON.parse(String(e.data)); if (m.id) wait2.get(m.id)?.(m.result ?? m.error); else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text); };
  const send = (method: string, params = {}) => new Promise<any>(r => { wait2.set(++n, r); ws.send(JSON.stringify({id: n, method, params})); });
  await send('Runtime.enable'); await send('Page.enable');
  const size = (width: number, height: number, mobile = false) => send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile});
  await size(1440, 900); await send('Page.navigate', {url});
  for (let i = 0; i < 80; i++) { const r = await send('Runtime.evaluate', {expression: `document.readyState==='complete' && !!document.querySelector('h1') && document.fonts.ready.then(()=>document.fonts.status==='loaded')`, awaitPromise: true}); if (r.result?.value) break; await wait(100); }
  await wait(250);
  return {send, size, errors, close: () => fetch(`http://127.0.0.1:${port}/json/close/${t.id}`)};
}
try {
  for (let i = 0; i < 50; i++) { try { await fetch(`http://127.0.0.1:${port}/json/version`); break; } catch { await wait(150); } }
  const jobs = [...list];
  await Promise.all(Array.from({length: 4}, async () => {
    for (let id = jobs.shift(); id; id = jobs.shift()) {
      const p = await tab(`${site}#/${id.replace('!', '')}`);
      // 주소 끝에 !를 붙이면 관찰 기록표까지 켜요
      if (id.endsWith('!')) { await p.send('Runtime.evaluate', {expression: `[...document.querySelectorAll('.chip input[type=checkbox]:not(:checked)')].forEach(x => x.click())`}); await wait(200); }
      if (!(await p.send('Runtime.evaluate', {expression: `document.querySelectorAll('.paper, .paint').length`})).result?.value) console.log(`! ${id}: 학습지가 열리지 않았어요. 미리보기 서버가 켜져 있나요?`);
      const pdf = await p.send('Page.printToPDF', {preferCSSPageSize: true, printBackground: false});
      writeFileSync(join(out, `${id.replace(/[^\w-]+/g, '_')}.pdf`), Buffer.from(pdf.data, 'base64'));
      // 종이에서 글이 넘치거나 겹치는 곳을 찾아요
      const r = await p.send('Runtime.evaluate', {returnByValue: true, expression: `[...document.querySelectorAll('.paper')].flatMap(p => { const f = p.querySelector('.p-foot').getBoundingClientRect(), m = p.querySelector('.g-mine')?.getBoundingClientRect(), s = p.querySelector('.g-steps')?.getBoundingClientRect(), t = p.querySelector('.t-body')?.getBoundingClientRect(), h = p.querySelector('.s-head'); return [m && s && s.bottom > m.top && '순서가 아래 칸과 겹쳐요', t && t.bottom > f.top && '안내가 바닥글과 겹쳐요', h && h.scrollWidth > h.clientWidth + 1 && '제목 줄이 넘쳐요'].filter(Boolean); }).join(', ')`});
      if (r.result.value || p.errors.length) console.log(`! ${id}: ${r.result.value} ${p.errors.join(' ')}`);
      await p.close();
    }
  }));
  if (ogFile) {
    const p = await tab(site); await p.size(1200, 630);
    await p.send('Runtime.evaluate', {expression: `document.head.insertAdjacentHTML('beforeend','<style>html{overflow:hidden}.bar,.filters,.cards,.site-foot{display:none!important}.home main{max-width:none;padding:0 0 0 64px}.hero{height:630px;padding:0;grid-template-columns:560px 1fr;gap:0}.hero h1{font-size:96px!important;line-height:1.1}.hero p{font-size:33px!important;font-weight:700;margin-top:26px!important;line-height:1.45}.pile{height:560px;width:600px}.pile>div{width:330px}.pile>:nth-child(3){margin-left:-165px;top:70px}</style>');document.querySelector('.hero h1').innerHTML='1you<br>미술교실';document.querySelector('.hero p').innerHTML='색칠하고 오리고 접는<br>학습지를 골라 바로 인쇄해요';`});
    await wait(200);
    writeFileSync(resolve(ogFile), Buffer.from((await p.send('Page.captureScreenshot', {format: 'png'})).data, 'base64'));
    for (const [name, w, h, url] of [['home-pc', 1440, 1500, ''], ['home-phone', 390, 1500, ''], ['maker-pc', 1440, 1000, '#/snowflake'], ['maker-phone', 390, 1700, '#/letters']] as const) {
      const q = await tab(site + url); await q.size(w, h, w < 500); await wait(300);
      const r = await q.send('Runtime.evaluate', {expression: 'document.documentElement.scrollWidth - innerWidth'}); if (r.result.value > 0) console.log(`! ${name}: 옆으로 ${r.result.value}px 넘쳐요`);
      writeFileSync(join(out, `${name}.png`), Buffer.from((await q.send('Page.captureScreenshot', {format: 'png'})).data, 'base64'));
    }
  }
  console.log('끝났어요:', out);
} finally {
  chrome.kill(); await wait(600);
  try { rmSync(prof, {recursive: true, force: true}); } catch { /* 크롬이 아직 닫는 중이면 그냥 둬요 */ }
}
