import type { Lesson } from '../types';
import { PT_Y1_3 } from './y1_3';
import { PT_Y4_6 } from './y4_6';
import { PT_Y7_9 } from './y7_9';
import { PT_LEGACY_LESSONS, LEGACY_YEAR_TERM } from './legacy';
import { PT_LEGACY_DEFS } from './legacy_defs';
import { MAT_Y1_5 } from './mat_1_5';
import { MAT_NEW_1_3, PT_NEW_1_3 } from './new_1_3';
import { MAT_Y6_9 } from './mat_6_9';
import { MAT_LEGACY_LESSONS, MAT_YEAR_TERM } from './mat_lessons';
import { LESSONS_1_3_MAT } from './lessons_1_3_mat';
import { LESSONS_1_3_PT } from './lessons_1_3_pt';
import { lessonOf, type PtDef } from './dsl';
export type { PtDef } from './dsl';
export { tableGen } from './dsl';
export { LEGACY_YEAR_TERM, MAT_YEAR_TERM };
/** Habilidades NOVAS de Matemática da trilha anual (1º–9º ano). */
export const MAT_DEFS: PtDef[] = [...MAT_Y1_5, ...MAT_NEW_1_3, ...MAT_Y6_9];
export const PT_DEFS: PtDef[] = [...PT_Y1_3, ...PT_NEW_1_3, ...PT_Y4_6, ...PT_Y7_9];
/** Todas as habilidades de Português com gerador (trilha anual + antigas que ganharam gerador). */
export const PT_GEN_DEFS: PtDef[] = [...PT_DEFS, ...PT_LEGACY_DEFS, ...MAT_DEFS];
export const LESSONS: Record<string, Lesson> = Object.fromEntries([...PT_DEFS.map(lessonOf), ...PT_LEGACY_LESSONS, ...MAT_DEFS.map(lessonOf), ...MAT_LEGACY_LESSONS, ...LESSONS_1_3_MAT, ...LESSONS_1_3_PT].map((l) => [l.skillId, l]));
/** Compatibilidade: antigo nome (agora inclui todas as matérias). */
export const PT_LESSONS = LESSONS;
