import type {ReactNode} from 'react';
import {KINDS} from './art/index.ts';
import type {Activity, Opts, Sheet} from './art/lib.ts';
import {STANDARDS} from './art/standards.ts';

export function Art({w, h, html, name, className}: {w: number; h: number; html: string; name?: string; className?: string}) {
  return <svg className={className} viewBox={`0 0 ${w} ${h}`} role={name ? 'img' : undefined} aria-label={name} aria-hidden={name ? undefined : true} dangerouslySetInnerHTML={{__html: html}} />;
}

/** A4 한 장. 화면에서는 --k만큼 줄여 보여 주고, 인쇄할 때는 제 크기로 나와요 */
export function Paper({children, label}: {children: ReactNode; label: string}) {
  return <section className="slot" aria-label={label}><div className="paper">{children}</div></section>;
}

export function GuidePage({a, o}: {a: Activity; o: Opts}) {
  return (
    <Paper label="따라 하기">
      <header className="p-head"><span className="p-tag" style={{background: KINDS[a.kind].color}}>따라 하기</span><h2>{a.name}</h2></header>
      <div className="g-top">
        <figure><Art w={100} h={100} html={a.example(o)} name={`${a.name} 완성한 모습`} /><figcaption>이렇게 만들어요</figcaption></figure>
        <div>
          <p className="g-intro">{a.intro}</p>
          <h3>준비물</h3>
          <ul className="g-mat">{a.materials.map(m => <li key={m}>{m}</li>)}</ul>
          {a.safety && <><h3>안전 약속</h3><p>{a.safety}</p></>}
        </div>
      </div>
      <ol className={`g-steps n${a.steps.length}`}>
        {a.steps.map((s, i) => <li key={i}><Art w={80} h={56} html={s.art(o)} /><p><b>{i + 1}</b><span>{s.text}</span></p></li>)}
      </ol>
      <div className="g-mine"><h3>내 생각 더하기</h3><p>{a.mine}</p></div>
      <Foot />
    </Paper>
  );
}

export function SheetPage({s, code}: {s: Sheet; code?: string}) {
  return (
    <Paper label={s.title}>
      <header className="s-head"><h2>{s.title}</h2><p className="s-name">{!s.nameOnly && <><i />학년<i />반</>}<span>이름</span><i className="long" /></p></header>
      <p className="s-note">{s.note}</p>
      <Art className="s-body" w={190} h={250} html={s.body} name={s.title} />
      <Foot code={code} />
    </Paper>
  );
}

export function TeacherPage({a}: {a: Activity}) {
  const t = a.guide;
  return (
    <Paper label="선생님·부모님 안내">
      <header className="p-head"><span className="p-tag dark">선생님·부모님 안내</span><h2>{a.name}</h2></header>
      <div className="t-body">
        <p className="t-goal">{t.goal}</p>
        <h3>수업 흐름 <small>모두 {a.minutes}분쯤</small></h3>
        <table><tbody>{t.flow.map(([m, x]) => <tr key={x}><th scope="row">{m}</th><td>{x}</td></tr>)}</tbody></table>
        <h3>이렇게 물어봐 주세요</h3>
        <ul>{t.ask.map(q => <li key={q}>{q}</li>)}</ul>
        <div className="t-two">
          <div><h3>어려워하면</h3><p>{t.easier}</p></div>
          <div><h3>더 하고 싶어 하면</h3><p>{t.harder}</p></div>
        </div>
        <h3>이런 점을 살펴봐요</h3><p>{t.look}</p>
        <h3>집에서 할 때</h3><p>{t.home}</p>
        {a.safety && <><h3>안전</h3><p>{a.safety}</p></>}
        <h3>관련 성취기준 <small>2022 개정 미술과 교육과정</small></h3>
        <ul className="t-std">{a.standards.map(s => <li key={s}><b>[{s}]</b> {STANDARDS[s]}</li>)}</ul>
        {a.grades[0] < 3 && <p className="t-small">미술과 성취기준은 3학년부터 있어요. {a.grades[0] ? '1~2학년은' : '유아와 1~2학년은'} 활동 내용만 참고해 주세요.</p>}
      </div>
      <Foot />
    </Paper>
  );
}

const MARKS = '◎ 스스로 해요   ○ 도움을 받아 해요   △ 다시 해 봐요';
/** 선생님이 쓰는 한 반 관찰 기록표. 이름은 손으로 적어요 */
export function RecordPage({title, look, cols}: {title: string; look: string; cols: string[]}) {
  return (
    <Paper label="관찰 기록표">
      <header className="p-head"><span className="p-tag dark">관찰 기록표</span><h2>{title}</h2></header>
      <div className="t-body r-body">
        <p className="r-look">{look}</p>
        <p className="r-mark"><span>{MARKS}</span><span>날짜 <i /></span></p>
        <table><thead><tr><th scope="col">번호</th><th scope="col" className="r-name">이름</th>{cols.map((c, i) => <th scope="col" key={i}>{c}</th>)}<th scope="col" className="r-memo">눈에 띈 모습</th></tr></thead>
          <tbody>{Array.from({length: 30}, (_, i) => <tr key={i}><td>{i + 1}</td><td />{cols.map((_, j) => <td key={j} />)}<td /></tr>)}</tbody></table>
      </div>
      <Foot />
    </Paper>
  );
}
export const LOOKS = ['느끼고 떠올리기', '재료와 방법 쓰기', '나누고 존중하기'];

const Foot = ({code}: {code?: string}) => <footer className="p-foot"><span>1you 미술교실 · www.1you.kr</span>{code && <span>{code}</span>}</footer>;
