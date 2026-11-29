import type { Lesson } from '../types';
import { PT_Y1_3 } from './y1_3';
import { PT_Y4_6 } from './y4_6';
import { PT_Y7_9 } from './y7_9';
import { PT_LEGACY_LESSONS, LEGACY_YEAR_TERM } from './legacy';
import { PT_LEGACY_DEFS } from './legacy_defs';
import { lessonOf, type PtDef } from './dsl';
export type { PtDef } from './dsl';
export { tableGen } from './dsl';
export { LEGACY_YEAR_TERM };
export const PT_DEFS: PtDef[] = [...PT_Y1_3, ...PT_Y4_6, ...PT_Y7_9];
/** Todas as habilidades de Português com gerador (trilha anual + antigas que ganharam gerador). */
export const PT_GEN_DEFS: PtDef[] = [...PT_DEFS, ...PT_LEGACY_DEFS];
export const PT_LESSONS: Record<string, Lesson> = Object.fromEntries([...PT_DEFS.map(lessonOf), ...PT_LEGACY_LESSONS].map((l) => [l.skillId, l]));
