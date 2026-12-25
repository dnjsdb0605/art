import {CARCUT} from './carcut.ts';
import {CRAFT} from './craft.ts';
import {COLOR} from './color.ts';
import {CUT} from './cut.ts';
import {DRAW} from './draw.ts';
import {IDEAS} from './idea.ts';
import type {Activity, Kind} from './lib.ts';
import {MAKE} from './make.ts';
import {PAPER} from './paper.ts';
import {PLAY} from './play.ts';
import {STUDIO} from './studio.ts';

export const ACTIVITIES: Activity[] = [...COLOR, ...CUT, ...CARCUT, ...PLAY, ...CRAFT, ...PAPER, ...MAKE, ...STUDIO, ...IDEAS, ...DRAW];
export const KINDS: Record<Kind, {name: string; color: string}> = {
  color: {name: '색칠하기', color: '#E8483F'}, cut: {name: '자르기', color: '#2F74D8'}, make: {name: '접고 만들기', color: '#F2A51A'}, draw: {name: '그리기·감상', color: '#8A56C9'},
};
