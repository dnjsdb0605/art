import {Fragment, useEffect, useMemo, useRef, useState, type CSSProperties} from 'react';
import {ACTIVITIES, KINDS} from './art/index.ts';
import {defaults, type Activity, type Kind, type Opts} from './art/lib.ts';
import {Art, GuidePage, LOOKS, RecordPage, SheetPage, TeacherPage} from './Pages.tsx';
import {PACKS, type Pack} from './packs.ts';

/** 주소에는 고른 도안이 담겨요. 직접 쓴 글자(이름)는 담지 않아요 */
function read(): {a?: Activity; pack?: Pack; o: Opts} {
  const [id, q] = location.hash.replace(/^#\/?/, '').split('?');
  const a = ACTIVITIES.find(x => x.id === id);
  if (!a) return {o: {}, pack: PACKS.find(p => `pack/${p.id}` === id)};
  const o = defaults(a), p = new URLSearchParams(q);
  for (const x of a.options) if (!('text' in x) && x.choices.some(c => c[0] === p.get(x.id))) o[x.id] = p.get(x.id)!;
  const seed = Number(p.get('seed'));
  if (Number.isInteger(seed) && seed >= 1 && seed <= 999) o.seed = String(seed);
  return {a, o};
}
function link(a: Activity, o: Opts) {
  const d = defaults(a), p = new URLSearchParams();
  for (const x of a.options) if (!('text' in x) && o[x.id] !== d[x.id]) p.set(x.id, o[x.id]);
  if (a.seeded && o.seed !== '1') p.set('seed', o.seed);
  return `#/${a.id}${p.size ? `?${p}` : ''}`;
}
const gradeText = (a: Activity) => { const g = a.grades, end = g[g.length - 1]; return g[0] ? `${g[0]}~${end + 1}학년` : end ? `유아~${end + 1}학년` : '유아'; };

const Logo = () => (
  <a className="logo" href="#/">
    <svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" strokeWidth="7" strokeLinecap="round"><path d="M12 30a20 20 0 0 1 16-17" stroke="#4285F4" /><path d="M36 13a20 20 0 0 1 16 17" stroke="#34A853" /><path d="M14 40a20 20 0 0 0 36 0" stroke="#FBBC04" /></g><circle cx="32" cy="31" r="5" fill="#EA4335" /></svg>
    <span>1you 미술교실</span>
  </a>
);

export default function App() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const f = () => { setRoute(read()); scrollTo(0, 0); };
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  useEffect(() => { const n = route.a?.name ?? route.pack?.name; document.title = n ? `${n} · 1you 미술교실` : '1you 미술교실'; }, [route]);
  return route.a ? <Maker key={route.a.id} a={route.a} start={route.o} /> : route.pack ? <PackPage key={route.pack.id} p={route.pack} /> : <Home />;
}

function Home() {
  const [kind, setKind] = useState<Kind | ''>(''), [grade, setGrade] = useState(-1);
  const list = ACTIVITIES.filter(a => (!kind || a.kind === kind) && (grade < 0 || a.grades.includes(grade as 1)));
  const [m, s, c] = ['mandala', 'finger', 'cube'].map(id => ACTIVITIES.find(a => a.id === id)!);
  return (
    <div className="mat home">
      <header className="bar"><Logo /><a href="https://www.1you.kr/apps/">다른 프로그램</a></header>
      <main>
        <div className="hero">
          <div>
            <h1>고르고, 인쇄하고,<br />바로 만들어요</h1>
            <p>색칠하고 오리고 접는 미술 학습지 {ACTIVITIES.length}가지예요. 따라 하기 설명서와 선생님·부모님 안내가 한 묶음으로 나와요.</p>
          </div>
          <div className="pile" aria-hidden="true">
            <div style={{'--r': '-7deg'} as CSSProperties}><Art w={190} h={250} html={s.sheets(defaults(s))[0].body} /></div>
            <div style={{'--r': '5deg'} as CSSProperties}><Art w={190} h={250} html={c.sheets(defaults(c))[0].body} /></div>
            <div style={{'--r': '-2deg'} as CSSProperties}><Art w={100} h={132} html={`<g transform="translate(0 16)">${m.example({...defaults(m), seed: '4'})}</g>`} /></div>
          </div>
        </div>
        <section className="packs" aria-labelledby="packs">
          <h2 id="packs">주제 꾸러미</h2><p>무엇부터 할지 고민될 때 골라 보세요. 어울리는 활동을 하는 차례대로 묶었어요.</p>
          <ul>{PACKS.map(p => (
            <li key={p.id}><a href={`#/pack/${p.id}`}>
              <span className="fan" aria-hidden="true">{packArt(p).slice(-3).map(({a, o}, i) => <span key={i}><Art w={100} h={100} html={a.example(o)} /></span>)}</span>
              <strong>{p.name}</strong><small>{p.who} · {p.items.length}가지</small>
            </a></li>))}</ul>
        </section>
        <h2 className="all">활동 모두 보기</h2>
        <div className="filters">
          <div role="group" aria-label="활동 종류">
            {([['', {name: '전체', color: '#1B2433'}], ...Object.entries(KINDS)] as [Kind | '', {name: string; color: string}][]).map(([k, v]) => <button key={k} aria-pressed={kind === k} style={{'--c': v.color} as CSSProperties} onClick={() => setKind(k)}>{v.name}</button>)}
          </div>
          <div role="group" aria-label="학년">
            {[[-1, '모든 학년'], [0, '유아'], [1, '1~2학년'], [3, '3~4학년'], [5, '5~6학년']].map(([g, t]) => <button key={g} aria-pressed={grade === g} onClick={() => setGrade(g as number)}>{t}</button>)}
          </div>
        </div>
        {list.length ? <ul className="cards">
          {list.map(a => (
            <li key={a.id}><a href={`#/${a.id}`} style={{'--c': KINDS[a.kind].color} as CSSProperties}>
              <span className="tab">{KINDS[a.kind].name}</span>
              <Art w={100} h={100} html={a.example(defaults(a))} />
              <h2>{a.name}</h2><p>{a.intro}</p><small>{gradeText(a)} · {a.minutes}분</small>
            </a></li>
          ))}
        </ul> : <p className="none">이 학년에 맞는 활동이 아직 없어요. 다른 종류를 골라 보세요.</p>}
      </main>
      <footer className="site-foot">© 2026 1you, 김원유 · <a href="https://www.1you.kr/privacy/">개인정보처리방침</a><br />적은 글자와 고른 도안은 어디에도 보내거나 저장하지 않아요. 수업과 가정에서 자유롭게 인쇄해 쓰세요.</footer>
    </div>
  );
}

const packArt = (p: Pack) => p.items.map(([id, q, why]) => { const a = ACTIVITIES.find(x => x.id === id)!; return {a, why, o: {...defaults(a), ...q} as Opts}; });
/** 종이를 미리보기 칸 너비에 맞춰 줄이는 비율 */
function useFit() {
  const board = useRef<HTMLDivElement>(null), [k, setK] = useState(0.5);
  useEffect(() => {
    const fit = () => { const w = board.current!.clientWidth - 40, mm = 96 / 25.4, cols = w > 820 ? 2 : 1; setK(Math.min(1, (w - (cols - 1) * 24) / cols / (210 * mm))); };
    const ob = new ResizeObserver(fit); ob.observe(board.current!); return () => ob.disconnect();
  }, []);
  return [board, k] as const;
}
type Show = {guide: boolean; sheet: boolean; teacher: boolean; record: boolean};
const PAGES: [keyof Show, string][] = [['guide', '따라 하기'], ['sheet', '학습지'], ['teacher', '선생님·부모님 안내'], ['record', '관찰 기록표']];
const PickPages = ({show, setShow}: {show: Show; setShow: (f: (s: Show) => Show) => void}) => <fieldset className="opt"><legend>인쇄할 쪽</legend>{PAGES.map(([id, t]) => <label key={id} className="chip"><input type="checkbox" checked={show[id]} onChange={() => setShow(s => ({...s, [id]: !s[id]}))} /><span>{t}</span></label>)}</fieldset>;
const PrintButton = ({n}: {n: number}) => <button className="print" disabled={!n} onClick={() => window.print()}>{n ? `인쇄하기 (${n}쪽)` : '인쇄할 쪽을 골라 주세요'}</button>;
const Kakao = () => /KAKAOTALK/i.test(navigator.userAgent) ? <p className="warn">카카오톡 안에서는 인쇄가 안 될 수 있어요. <a href={`kakaotalk://web/openExternal?url=${encodeURIComponent(location.href)}`}>다른 브라우저로 열기</a></p> : null;

function PackPage({p}: {p: Pack}) {
  const all = useMemo(() => packArt(p).map(x => ({...x, sheets: x.a.sheets(x.o)})), [p]);
  const [on, setOn] = useState(() => all.map(() => true)), [show, setShow] = useState<Show>({guide: true, sheet: true, teacher: true, record: false}), [board, k] = useFit();
  const list = all.filter((_, i) => on[i]);
  const total = list.reduce((n, x) => n + (show.guide ? 1 : 0) + (show.sheet ? x.sheets.length : 0) + (show.teacher ? 1 : 0), 0) + (show.record && list.length ? 1 : 0);
  return (
    <div className="maker">
      <aside className="panel">
        <Logo />
        <a className="back" href="#/">← 활동 모두 보기</a>
        <h1>{p.name}</h1>
        <p>{p.intro}</p>
        <p className="meta">{p.who} · 모두 {all.reduce((n, x) => n + x.a.minutes, 0)}분쯤</p>
        <Kakao />
        <ol className="plan">{all.map((x, i) => (
          <li key={i}><label><input type="checkbox" checked={on[i]} onChange={() => setOn(v => v.map((b, j) => (j === i ? !b : b)))} /><span><b>{i + 1}. {x.a.name}</b>{x.why}</span></label><a href={link(x.a, x.o)} aria-label={`${x.a.name} 도안 바꾸기`}>도안 바꾸기</a></li>))}</ol>
        <PickPages show={show} setShow={setShow} />
        <div className="go"><PrintButton n={total} /></div>
        <p className="hint">A4 용지에 맞췄어요. 한 묶음을 먼저 뽑아 본 다음, 학습지만 골라 학생 수만큼 인쇄하면 종이를 아낄 수 있어요.</p>
      </aside>
      <main className="mat board" ref={board} style={{'--k': k} as CSSProperties} aria-label="인쇄 미리보기">
        {list.map(({a, o, sheets}, i) => <Fragment key={i}>
          {show.guide && <GuidePage a={a} o={o} />}
          {show.sheet && sheets.map((s, j) => <SheetPage key={j} s={s} code={a.seeded ? `무늬 ${o.seed}번` : undefined} />)}
          {show.teacher && <TeacherPage a={a} />}
        </Fragment>)}
        {show.record && list.length > 0 && <RecordPage title={p.name} look={p.intro} cols={list.map((x, i) => `${i + 1}. ${x.a.name}`)} />}
        {!total && <p className="none">왼쪽에서 활동과 인쇄할 쪽을 골라 주세요.</p>}
      </main>
    </div>
  );
}

function Maker({a, start}: {a: Activity; start: Opts}) {
  const [o, setO] = useState(start), [copies, setCopies] = useState(1), [show, setShow] = useState<Show>({guide: true, sheet: true, teacher: true, record: false}), [msg, setMsg] = useState('');
  const set = (k: string, v: string) => setO(p => ({...p, [k]: v}));
  useEffect(() => { history.replaceState(null, '', link(a, o)); }, [a, o]);
  const [board, k] = useFit();
  const sheets = useMemo(() => Array.from({length: a.seeded ? copies : 1}, (_, i) => {
    const seed = String(((+o.seed - 1 + i) % 999) + 1);
    return a.sheets({...o, seed}).map(s => ({s, code: a.seeded ? `무늬 ${seed}번` : undefined}));
  }).flat(), [a, o, copies]);
  const total = (show.guide ? 1 : 0) + (show.sheet ? sheets.length : 0) + (show.teacher ? 1 : 0) + (show.record ? 1 : 0);
  const copy = async () => { try { await navigator.clipboard.writeText(location.href); setMsg('주소를 복사했어요. 열면 똑같은 도안이 나와요.'); } catch { setMsg('복사하지 못했어요. 주소창의 주소를 복사해 주세요.'); } };
  return (
    <div className="maker">
      <aside className="panel">
        <Logo />
        <a className="back" href="#/">← 활동 모두 보기</a>
        <h1>{a.name}</h1>
        <p>{a.intro}</p>
        <p className="meta"><b style={{background: KINDS[a.kind].color}}>{KINDS[a.kind].name}</b>{gradeText(a)} · {a.minutes}분</p>
        <Kakao />
        {a.options.map(x => 'text' in x
          ? <label key={x.id} className="opt"><span>{x.label}</span><input type="text" value={o[x.id]} maxLength={x.max} onChange={e => set(x.id, e.target.value)} autoComplete="off" /></label>
          : <fieldset key={x.id} className="opt"><legend>{x.label}</legend>{x.choices.map(([v, t]) => <label key={v} className="chip"><input type="radio" name={x.id} checked={o[x.id] === v} onChange={() => set(x.id, v)} /><span>{t}</span></label>)}</fieldset>)}
        {a.seeded && <div className="opt"><span>무늬 {o.seed}번</span><button className="again" onClick={() => set('seed', String(1 + Math.floor(Math.random() * 999)))}>다른 무늬로 바꾸기</button></div>}
        {a.seeded && <fieldset className="opt"><legend>서로 다른 무늬로</legend>{[1, 2, 4, 6].map(n => <label key={n} className="chip"><input type="radio" name="copies" checked={copies === n} onChange={() => setCopies(n)} /><span>{n}장</span></label>)}</fieldset>}
        <PickPages show={show} setShow={setShow} />
        <div className="go"><PrintButton n={total} /></div>
        <p className="hint">A4 용지에 맞췄어요. 파일로 남기려면 인쇄 창에서 “PDF로 저장”을 골라요.</p>
        <button className="copy" onClick={copy}>이 도안 주소 복사</button>
        <p className="hint" role="status">{msg}</p>
      </aside>
      <main className="mat board" ref={board} style={{'--k': k} as CSSProperties} aria-label="인쇄 미리보기">
        {show.guide && <GuidePage a={a} o={o} />}
        {show.sheet && sheets.map((x, i) => <SheetPage key={i} s={x.s} code={x.code} />)}
        {show.teacher && <TeacherPage a={a} />}
        {show.record && <RecordPage title={a.name} look={a.guide.look} cols={LOOKS} />}
        {!total && <p className="none">왼쪽에서 인쇄할 쪽을 골라 주세요.</p>}
      </main>
    </div>
  );
}
