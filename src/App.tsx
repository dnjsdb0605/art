import {Fragment, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties} from 'react';
import {ACTIVITIES, KINDS} from './art/index.ts';
import {defaults, type Activity, type Kind, type Opts} from './art/lib.ts';
import {Art, GuidePage, LOOKS, RecordPage, SheetPage, TeacherPage} from './Pages.tsx';
import {LineEditor, PhotoEditor} from './DrawEditors.tsx';
import {Paint} from './Paint.tsx';
import {AnimePlay} from './AnimePlay.tsx';
import {MoirePlay} from './MoirePlay.tsx';
import {TangramPlay} from './TangramPlay.tsx';
import {PixelEditor} from './PixelEditor.tsx';
import {MAX, cartLink, decode, encode, getCart, getSlot, setCart, setSlot, useCart} from './cart.ts';
import {PACKS, type Pack} from './packs.ts';

/** 주소에는 고른 도안이 담겨요. 직접 쓴 글자(이름)는 담지 않아요 */
function read(): {a?: Activity; pack?: Pack; my?: boolean; paint?: boolean; play?: boolean; o: Opts} {
  const [id, q] = location.hash.replace(/^#\/?/, '').split('?');
  if (id === 'pack/my') { const i = new URLSearchParams(q).get('i'); if (i && i !== encode(getCart())) setCart(decode(i)); return {o: {}, my: true}; }
  const a = ACTIVITIES.find(x => x.id === id);
  if (!a) return {o: {}, pack: PACKS.find(p => `pack/${p.id}` === id)};
  const o = defaults(a), p = new URLSearchParams(q);
  for (const x of a.options) if ('choices' in x && x.choices.some(c => c[0] === p.get(x.id))) o[x.id] = p.get(x.id)!;
  const seed = Number(p.get('seed'));
  if (Number.isInteger(seed) && seed >= 1 && seed <= 999) o.seed = String(seed);
  return {a, o, paint: p.has('paint'), play: ['chilgyo', 'anime', 'moire'].includes(a.id) && p.has('play')};
}
function link(a: Activity, o: Opts) {
  const d = defaults(a), p = new URLSearchParams();
  for (const x of a.options) if ('choices' in x && o[x.id] !== d[x.id]) p.set(x.id, o[x.id]);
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
  useEffect(() => { const n = route.my ? '내 꾸러미' : route.a?.name ?? route.pack?.name; document.title = n ? `${n} · 1you 미술교실` : '1you 미술교실'; }, [route]);
  if (route.my) return <MyPack />;
  return route.a ? <Maker key={route.a.id} a={route.a} start={route.o} paint={route.paint} play={route.play} /> : route.pack ? <PackPage key={route.pack.id} p={route.pack} /> : <Home />;
}

function Home() {
  const [kind, setKind] = useState<Kind | ''>(''), [grade, setGrade] = useState(-1), [word, setWord] = useState(''), cart = useCart();
  useEffect(() => setSlot(-1), []);
  const list = ACTIVITIES.filter(a => (!kind || a.kind === kind) && (grade < 0 || a.grades.includes(grade as 1)) && word.trim().split(/\s+/).every(w => words(a).includes(w)));
  const [m, s, c] = ['mandala', 'finger', 'cube'].map(id => ACTIVITIES.find(a => a.id === id)!);
  return (
    <div className="mat home">
      <header className="bar"><Logo />{cart.length > 0 && <a className="mine" href={cartLink(cart)}>내 꾸러미 {cart.length}</a>}<a href="https://www.1you.kr/apps/">다른 프로그램</a></header>
      <main>
        <div className="hero">
          <div>
            <h1>고르고, 인쇄하고,<br />바로 만들어요</h1>
            <p>색칠하고 오리고 접는 미술 학습지 {ACTIVITIES.length}가지예요. 따라 하기 설명서와 선생님·부모님 안내가 한 묶음으로 나와요.</p>
            <div className="start"><a href="#/mandala?paint=1">화면에서 색칠해 보기</a><a href="#/anime?play=1">움직이는 만화 그리기</a><a href="#/moire?play=1">줄무늬 창 밀어 보기</a><a href="#/chilgyo?play=1">화면에서 칠교 맞추기</a><button type="button" onClick={() => { location.hash = `#/${ACTIVITIES[Math.floor(Math.random() * ACTIVITIES.length)].id}`; }}>아무거나 하나 뽑기</button></div>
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
        <div className="allbar"><h2 className="all">활동 모두 보기</h2><label className="find"><span>활동 찾기</span><input type="search" value={word} onChange={e => setWord(e.target.value)} placeholder="자동차, 토끼, 설날…" autoComplete="off" /></label></div>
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
        </ul> : <p className="none">맞는 활동이 없어요. 다른 낱말로 찾거나 종류와 학년을 바꿔 보세요.</p>}
      </main>
      <footer className="site-foot">© 2026 1you, 김원유 · <a href="https://www.1you.kr/privacy/">개인정보처리방침</a><br />적은 글자, 넣은 사진과 고른 도안은 어디에도 보내거나 저장하지 않아요. 수업과 가정에서 자유롭게 인쇄해 쓰세요.</footer>
    </div>
  );
}

/** 찾을 때 견주는 글: 이름, 소개, 고를 수 있는 도안 이름, 명절처럼 자주 찾는 낱말 */
const MORE: Record<string, string> = {moire: '착시 애니메이션 모아레 OHP 필름 과학 키네그램 나비 톱니바퀴 배', climb: '원숭이 고양이 우주인 소방관 실 빨대 장난감 유아 움직이는', strips: '입체 조형 조각 다리 계단 굴 종이접기 협동', quill: '퀼링 페이퍼 꽃 나비 눈꽃 겨울 어버이날 스승의날 크리스마스', dotmix: '점묘화 쇠라 색 혼합 면봉 물감 바다 사과나무 열대어', seal: '전각 낙관 판화 전통 이름 글자 새 학기 스티로폼 찍기', anime: '애니메이션 플립북 움직이는 그림 GIF 디지털 태블릿', toy: '전개도 상자 고양이 로봇 공룡 페이퍼토이 피규어 입체', fortune: '종이접기 전통 놀이 질문 학급 친구 새 학기', balance: '과학 무게중심 균형 새 장난감 융합', fishing: '바다 물고기 자석 유아 여름 문어 게', bone: '공룡 화석 티라노사우루스 브라키오사우루스 발굴 과학 퍼즐', talk: '팝업 카드 생일 뻐끔', pull: '움직이는 그림 카드 마술 감정', gem: '전개도 다면체 정팔면체 정이십면체 수학 입체 페이퍼크래프트', carna: '어버이날 스승의날 생일 꽃 쿠폰 효도 유아', gang: '추석 한가위 명절 전통 한복 보름달 토끼', mural: '협동화 협동 학급 환경 꾸미기 벽화 새 학기 유아', pop4: '팝아트 앤디 워홀 색 대비', stencil: '스텐실 판화 찍기', dice: '괴물 몬스터 놀이 상상 유아', bingo: '관찰 산책 놀이 새 학기 조형 요소', yut: '설날 추석 명절 전통', kite: '설날 명절 전통', pouch: '설날 세뱃돈 명절 어버이날 전통', ttak: '전통 놀이', korea: '전통', lantern: '전통 명절 추석', jogakbo: '전통', doll: '설날 추석 명절', popup: '설날 어버이날 생일 크리스마스', snowflake: '겨울 크리스마스', chain: '겨울', depth: '원근법 투시', light: '명암 소묘', self: '얼굴 비율', find: '프로타주', tess: '테셀레이션', wheel: '색 혼합', calendar: '새해', maze: '유아', pixel: '픽셀 사진 디지털', mind: '마인드맵 아이디어', show: '전시 감상', bulge: '옵아트 착시', curve: '스트링아트 수학 착시', twin: '아가모그래프 착시 렌티큘러', flip: '플립북 애니메이션 만화 영화', mix: '괴물 몬스터 유아', city: '팝업 키리가미 건축', blob: '괴물 몬스터 상상 유아', namering: '이름 글자', kaleido: '대칭 디지털 유아', photo: '사진 초상화 명암 디지털', surprise: '생일 카드 괴물 유아', peep: '터널북 입체 원근 상자', anamo: '아나모르포시스 착시 트릭아트', upside: '착시 초상화', shadow: '그림자극 연극 빛', chilgyo: '전통 놀이 수학 도형 탱그램 퍼즐', shelf: '전통 민화 조선 그림', constel: '밤하늘 우주 신화 이야기', collage: '콜라주 색종이 유아', jamo: '한글날 타이포그래피 한글 유아'};
const words = (a: Activity) => [a.name, a.intro, KINDS[a.kind].name, MORE[a.id] ?? '', ...a.grades.map(g => ({0: '유아', 1: '1학년 2학년', 3: '3학년 4학년', 5: '5학년 6학년'})[g]), ...a.options.flatMap(x => ('choices' in x ? x.choices.map(c => c[1]) : []))].join(' ');

const packArt = (p: Pack) => p.items.map(([id, q, why]) => { const a = ACTIVITIES.find(x => x.id === id)!; return {a, why, o: {...defaults(a), ...q} as Opts}; });
/** 종이를 미리보기 칸 너비에 맞춰 줄이는 비율 */
function useFit() {
  const board = useRef<HTMLDivElement>(null), [k, setK] = useState(0.5);
  useEffect(() => {
    const fit = () => { const w = board.current!.clientWidth - 40; if (w <= 0) return; const mm = 96 / 25.4, cols = w > 820 ? 2 : 1; setK(Math.min(1, (w - (cols - 1) * 24) / cols / (210 * mm))); };
    const ob = new ResizeObserver(fit); ob.observe(board.current!); return () => ob.disconnect();
  }, []);
  return [board, k] as const;
}
type Show = {guide: boolean; sheet: boolean; teacher: boolean; record: boolean};
const PAGES: [keyof Show, string][] = [['guide', '따라 하기'], ['sheet', '학습지'], ['teacher', '선생님·부모님 안내'], ['record', '관찰 기록표']];
const PickPages = ({show, setShow}: {show: Show; setShow: (f: (s: Show) => Show) => void}) => <fieldset className="opt"><legend>인쇄할 쪽</legend>{PAGES.map(([id, t]) => <label key={id} className="chip"><input type="checkbox" checked={show[id]} onChange={() => setShow(s => ({...s, [id]: !s[id]}))} /><span>{t}</span></label>)}</fieldset>;
const PrintButton = ({n}: {n: number}) => <button className="print" disabled={!n} onClick={() => window.print()}>{n ? `인쇄하기 (${n}쪽)` : '인쇄할 쪽을 골라 주세요'}</button>;
const Kakao = () => /KAKAOTALK/i.test(navigator.userAgent) ? <p className="warn">카카오톡 안에서는 인쇄가 안 될 수 있어요. <a href={`kakaotalk://web/openExternal?url=${encodeURIComponent(location.href)}`}>다른 브라우저로 열기</a></p> : null;

/** 선생님이 직접 묶은 꾸러미. 차례와 도안이 주소에 담겨 나눌 수 있어요 */
function MyPack() {
  const cart = useCart(), [show, setShow] = useState<Show>({guide: true, sheet: true, teacher: false, record: false}), [board, k] = useFit(), [msg, setMsg] = useState('');
  useEffect(() => { setSlot(-1); history.replaceState(null, '', cartLink(cart)); }, [cart]);
  const list = useMemo(() => cart.map(x => ({...x, sheets: x.a.sheets(x.o)})), [cart]);
  const total = list.reduce((n, x) => n + (show.guide ? 1 : 0) + (show.sheet ? x.sheets.length : 0) + (show.teacher ? 1 : 0), 0) + (show.record && list.length ? 1 : 0);
  const move = (i: number, d: number) => { const v = [...cart]; [v[i], v[i + d]] = [v[i + d], v[i]]; setCart(v); };
  const copy = async () => { try { await navigator.clipboard.writeText(location.href); setMsg('주소를 복사했어요. 열면 같은 꾸러미가 나와요. 직접 쓴 글자와 그린 그림은 담기지 않아요.'); } catch { setMsg('복사하지 못했어요. 주소창의 주소를 복사해 주세요.'); } };
  return (
    <div className="maker">
      <aside className="panel">
        <Logo />
        <a className="back" href="#/">← 활동 더 담기</a>
        <h1>내 꾸러미</h1>
        {list.length ? <>
          <p className="meta">{list.length}가지 · 모두 {list.reduce((n, x) => n + x.a.minutes, 0)}분쯤</p>
          <Kakao />
          <ol className="plan">{list.map((x, i) => (
            <li key={i}><b>{i + 1}. {x.a.name}</b><div className="row"><a href={link(x.a, x.o)} onClick={() => setSlot(i)}>도안 바꾸기</a>
              <button type="button" disabled={!i} aria-label={`${x.a.name} 앞으로`} onClick={() => move(i, -1)}>↑</button><button type="button" disabled={i === list.length - 1} aria-label={`${x.a.name} 뒤로`} onClick={() => move(i, 1)}>↓</button><button type="button" aria-label={`${x.a.name} 빼기`} onClick={() => setCart(cart.filter((_, j) => j !== i))}>빼기</button></div></li>))}</ol>
          <PickPages show={show} setShow={setShow} />
          <div className="go"><PrintButton n={total} /></div>
          <button className="copy" onClick={copy}>이 꾸러미 주소 복사</button>
          <p className="hint" role="status">{msg}</p>
        </> : <p>아직 담은 활동이 없어요. 활동을 열고 ‘내 꾸러미에 담기’를 누르면 여기에 차례대로 모여요.</p>}
      </aside>
      <main className="mat board" ref={board} style={{'--k': k} as CSSProperties} aria-label="인쇄 미리보기">
        {list.map(({a, o, sheets}, i) => <Fragment key={i}>
          {show.guide && <GuidePage a={a} o={o} />}
          {show.sheet && sheets.map((s, j) => <SheetPage key={j} s={s} code={a.seeded ? `무늬 ${o.seed}번` : undefined} />)}
          {show.teacher && <TeacherPage a={a} />}
        </Fragment>)}
        {show.record && list.length > 0 && <RecordPage title="내 꾸러미" look="활동마다 눈에 띈 모습을 짧게 적어 두세요." cols={list.map((x, i) => `${i + 1}. ${x.a.name}`)} />}
        {!total && <p className="none">담은 활동의 학습지가 여기에 보여요.</p>}
      </main>
    </div>
  );
}

function PackPage({p}: {p: Pack}) {
  useEffect(() => setSlot(-1), []);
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

function Maker({a, start, paint, play}: {a: Activity; start: Opts; paint?: boolean; play?: boolean}) {
  const [painting, setPainting] = useState(!!paint), [playing, setPlaying] = useState(!!play), close = useCallback(() => { setPainting(false); setPlaying(false); }, []);
  const [slot] = useState(() => getSlot(a.id)), [o, setO] = useState(() => (slot < 0 ? start : getCart()[slot].o)), [copies, setCopies] = useState(1), [show, setShow] = useState<Show>({guide: true, sheet: true, teacher: true, record: false}), [msg, setMsg] = useState(''), cart = useCart();
  const put = () => { if (slot >= 0) { setCart(cart.map((x, i) => (i === slot ? {a, o} : x))); return setMsg('꾸러미에 바꾼 도안을 넣었어요.'); } if (cart.length >= MAX) return setMsg(`꾸러미에는 ${MAX}가지까지 담을 수 있어요.`); setCart([...cart, {a, o}]); setMsg('내 꾸러미에 담았어요.'); };
  const set = (k: string, v: string) => setO(p => ({...p, [k]: v}));
  useEffect(() => { const u = link(a, o); if (location.hash !== u) history.replaceState(null, '', u); }, [a, o]);
  const [board, k] = useFit();
  const sheets = useMemo(() => Array.from({length: a.seeded ? copies : 1}, (_, i) => {
    const seed = String(((+o.seed - 1 + i) % 999) + 1);
    return a.sheets({...o, seed}).map(s => ({s, code: a.seeded ? `무늬 ${seed}번` : undefined}));
  }).flat(), [a, o, copies]);
  const bodies = useMemo(() => sheets.map(x => x.s), [sheets]);
  const total = (show.guide ? 1 : 0) + (show.sheet ? sheets.length : 0) + (show.teacher ? 1 : 0) + (show.record ? 1 : 0);
  const copy = async () => { try { await navigator.clipboard.writeText(location.href); setMsg(a.options.some(x => !('choices' in x)) ? '주소를 복사했어요. 직접 쓴 글자와 그린 그림은 담기지 않아요.' : '주소를 복사했어요. 열면 똑같은 도안이 나와요.'); } catch { setMsg('복사하지 못했어요. 주소창의 주소를 복사해 주세요.'); } };
  return (
    <>{playing && (a.id === 'anime' ? <AnimePlay value={o.film} onChange={v => set('film', v)} onClose={close} /> : a.id === 'moire' ? <MoirePlay first={o.pic} onClose={close} /> : <TangramPlay first={o.fig} onClose={close} />)}{painting && <Paint name={a.name} sheets={bodies} onClose={close} />}
    <div className="maker" hidden={painting || playing}>
      <aside className="panel">
        <Logo />
        <a className="back" href="#/">← 활동 모두 보기</a>
        <h1>{a.name}</h1>
        <p>{a.intro}</p>
        <p className="meta"><b style={{background: KINDS[a.kind].color}}>{KINDS[a.kind].name}</b>{gradeText(a)} · {a.minutes}분</p>
        <Kakao />
        {a.options.map(x => 'frames' in x ? <div key={x.id} className="opt"><span>{x.label}</span><button className="again" onClick={() => setPlaying(true)}>화면에서 그리기</button><p className="hint">그림은 이 기기 안에만 있고 창을 닫으면 사라져요.</p></div> : 'pixels' in x ? <PixelEditor key={x.id} value={o[x.id]} onChange={v => set(x.id, v)} />
          : 'lines' in x ? <LineEditor key={x.id} value={o[x.id]} n={+o.n} def={x.def} onChange={v => set(x.id, v)} /> : 'photo' in x ? <PhotoEditor key={x.id} value={o[x.id]} style={o.line} def={x.def} onChange={v => set(x.id, v)} /> : 'text' in x
          ? <label key={x.id} className="opt"><span>{x.label}</span><input type="text" value={o[x.id]} maxLength={x.max} onChange={e => set(x.id, e.target.value)} autoComplete="off" /></label>
          : <fieldset key={x.id} className="opt"><legend>{x.label}</legend>{x.choices.map(([v, t]) => <label key={v} className="chip"><input type="radio" name={x.id} checked={o[x.id] === v} onChange={() => set(x.id, v)} /><span>{t}</span></label>)}</fieldset>)}
        {a.seeded && <div className="opt"><span>무늬 {o.seed}번</span><button className="again" onClick={() => set('seed', String(1 + Math.floor(Math.random() * 999)))}>다른 무늬로 바꾸기</button></div>}
        {a.seeded && <fieldset className="opt"><legend>서로 다른 무늬로</legend>{[1, 2, 4, 6, 15, 30].map(n => <label key={n} className="chip"><input type="radio" name="copies" checked={copies === n} onChange={() => setCopies(n)} /><span>{n}장</span></label>)}</fieldset>}
        <PickPages show={show} setShow={setShow} />
        <div className="go"><PrintButton n={total} /></div>
        {a.id === 'moire' && <button className="copy onscreen" onClick={() => setPlaying(true)}>필름 없이 화면에서 밀어 보기</button>}
        {a.id === 'chilgyo' && <button className="copy onscreen" onClick={() => setPlaying(true)}>화면에서 칠교 맞추기</button>}
        <button className="copy onscreen" onClick={() => setPainting(true)}>종이 없이 화면에서 색칠하기</button>
        <p className="hint">A4 용지에 맞췄어요. 파일로 남기려면 인쇄 창에서 “PDF로 저장”을 골라요.</p>
        <div className="pair"><button className="copy" onClick={put}>{slot < 0 ? '내 꾸러미에 담기' : '꾸러미에 바꿔 넣기'}</button><button className="copy" onClick={copy}>이 도안 주소 복사</button></div>
        <p className="hint" role="status">{msg}{cart.length > 0 && <> <a href={cartLink(cart)}>내 꾸러미 {cart.length}가지 보기</a></>}</p>
      </aside>
      <main className="mat board" ref={board} style={{'--k': k} as CSSProperties} aria-label="인쇄 미리보기">
        {show.guide && <GuidePage a={a} o={o} />}
        {show.sheet && sheets.map((x, i) => <SheetPage key={i} s={x.s} code={x.code} />)}
        {show.teacher && <TeacherPage a={a} />}
        {show.record && <RecordPage title={a.name} look={a.guide.look} cols={LOOKS} />}
        {!total && <p className="none">왼쪽에서 인쇄할 쪽을 골라 주세요.</p>}
      </main>
    </div></>
  );
}
