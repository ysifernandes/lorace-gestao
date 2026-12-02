// Trilha curricular de Português (1º–9º ano): ordem das habilidades do ano, aula pendente e avanço de ano. Lógica pura.
import { ALL_SKILLS, type Skill } from '@edu/content-math';
import type { SkillReport } from '@edu/learning';

export type TrailStatus = 'done' | 'current' | 'next' | 'later';
export interface TrailNode { skill: Skill; state: SkillReport['state'] | 'insufficient_evidence'; status: TrailStatus; lessonSeen: boolean; evidence: number }
export interface Trail { year: number; nodes: TrailNode[]; current?: TrailNode; done: number; total: number; yearDone: boolean; canAdvance: boolean }

export const clampYear = (y: number) => Math.min(9, Math.max(1, Math.round(y)));
/** Ano escolar sugerido pela idade (6 anos = 1º ano) quando o responsável não definiu. */
export const yearFromAge = (age: number) => clampYear(age - 5);
export type TrailSubject = 'matematica' | 'portugues';
export const SUBJECT_NAME: Record<TrailSubject, string> = { matematica: 'Matemática', portugues: 'Português' };
const order = (year: number, subject: TrailSubject) => ALL_SKILLS.filter((k) => k.subject === subject && k.year === year).sort((a, b) => (a.term ?? 0) - (b.term ?? 0) || a.ageMin - b.ageMin);

/** Monta a trilha do ano: a primeira habilidade ainda não consolidada é a atual; a seguinte é a próxima; o resto fica "depois". */
export function trailOf(year: number, rep: SkillReport[], lessonsSeen: string[] = [], subject: TrailSubject = 'portugues'): Trail {
  const byId = new Map(rep.map((r) => [r.skillId, r])); const skills = order(year, subject); let found = false;
  const nodes: TrailNode[] = skills.map((skill, i) => {
    const r = byId.get(skill.id); const state = r?.state ?? 'insufficient_evidence'; const done = state === 'consolidated';
    const status: TrailStatus = done ? 'done' : !found ? (found = true, 'current') : i > 0 && nodes0(i) ? 'next' : 'later';
    return { skill, state, status, lessonSeen: lessonsSeen.includes(skill.id), evidence: r?.evidenceCount ?? 0 };
  });
  function nodes0(i: number) { return skills.slice(0, i).filter((s) => byId.get(s.id)?.state !== 'consolidated').length === 1; }
  const doneN = nodes.filter((n) => n.status === 'done').length;
  return { year, nodes, current: nodes.find((n) => n.status === 'current'), done: doneN, total: nodes.length, yearDone: nodes.length > 0 && doneN === nodes.length, canAdvance: year < 9 && nodes.length > 0 && doneN === nodes.length };
}
