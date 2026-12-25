import {useSyncExternalStore} from 'react';
import {ACTIVITIES} from './art/index.ts';
import {defaults, type Activity, type Opts} from './art/lib.ts';

/** 내 꾸러미에 담은 활동. 저장하지 않고, 고른 도안만 주소에 담아요 */
export interface Item { a: Activity; o: Opts }
export const MAX = 12;
let items: Item[] = [];
const subs = new Set<() => void>();
export const setCart = (v: Item[]) => { items = v; subs.forEach(f => f()); };
export const useCart = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => items);
export const getCart = () => items;
/** 꾸러미에서 ‘도안 바꾸기’로 연 자리. 그림과 글자를 그대로 이어서 고칠 수 있어요 */
let slot = -1;
export const setSlot = (i: number) => { slot = i; };
export const getSlot = (id: string) => (items[slot]?.a.id === id ? slot : -1);

/** 활동~선택.값~선택.값 을 *로 이어요. 직접 쓴 글자와 그린 그림은 담지 않아요 */
export const encode = (list: Item[]) => list.map(({a, o}) => {
  const d = defaults(a), q = a.options.filter(x => 'choices' in x && o[x.id] !== d[x.id]).map(x => `${x.id}.${o[x.id]}`);
  if (a.seeded && o.seed !== '1') q.push(`seed.${o.seed}`);
  return [a.id, ...q].join('~');
}).join('*');
export const decode = (s: string): Item[] => s.split('*').slice(0, MAX).flatMap(p => {
  const [id, ...q] = p.split('~'), a = ACTIVITIES.find(x => x.id === id);
  if (!a) return [];
  const o = defaults(a);
  for (const e of q) { const [k, v = ''] = e.split('.'), x = a.options.find(y => y.id === k); if (x && 'choices' in x && x.choices.some(c => c[0] === v)) o[k] = v; if (k === 'seed' && a.seeded && /^[1-9]\d{0,2}$/.test(v)) o.seed = v; }
  return [{a, o}];
});
export const cartLink = (list: Item[]) => `#/pack/my${list.length ? `?i=${encode(list)}` : ''}`;
