// Currículo de Língua Portuguesa (1º ao 9º ano) — conteúdo AUTORAL em rascunho, sem revisão profissional e SEM códigos BNCC.
// Cada habilidade tem: perguntas (da mais fácil à mais difícil), mini-aula, equívocos com explicação. Os geradores sorteiam
// perguntas e alternativas por semente, então a prática gera variantes novas (ver `variantOf`).
import type { Figure, Item, Lesson, LessonBlock } from '../types';
import { ri, shuffle } from '../rng';

/** [enunciado, resposta certa, alternativas erradas (texto ou [texto, equívoco]), por que, dica?, texto de apoio?] */
export type Q = [stem: string, ok: string, bad: (string | [string, string])[], why: string, hint?: string, ctx?: string];
export interface PtDef {
  /** matéria (padrão: portugues) */
  subject?: 'matematica' | 'portugues';
  id: string; year: number; term: 1 | 2 | 3 | 4; unit: string; name: string; description: string; prereqs: string[];
  /** equívoco padrão das alternativas erradas sem marcação: [id, rótulo, descrição, título da explicação, texto da explicação] */
  mis: [string, string, string, string, string];
  extraMis?: [string, string, string, string, string][];
  q: Q[];
  lesson: { title: string; say?: string; blocks: [LessonBlock['t'], string, string[], Figure?][] };
}
export const lessonOf = (d: PtDef): Lesson => ({ skillId: d.id, title: d.lesson.title, ...(d.lesson.say ? { say: d.lesson.say } : {}), blocks: d.lesson.blocks.map(([t, title, body, figure]) => ({ t, ...(title ? { title } : {}), body, ...(figure ? { figure } : {}) })) });

type D = { text: string; tag?: string };
type McFn = (skillId: string, n: number, statement: string, correct: string, distractors: D[], hints: string[], justification: string, rng: () => number, extra?: { kind?: 'multiple_choice' | 'word_problem' | 'reasoning'; context?: string }) => Item;
/** Gerador por tabela: o nível n (0–5) sorteia entre as perguntas do seu "degrau"; as 3 alternativas erradas são sorteadas entre as cadastradas. */
export function tableGen(d: PtDef, mc: McFn) {
  return (n: number, r: () => number): Item => {
    const len = d.q.length; const lo = Math.min(len - 1, Math.floor((n * len) / 6)); const hi = Math.max(lo, Math.min(len - 1, Math.floor(((n + 1) * len) / 6) - 1));
    const [stem, ok, bad, why, hint, ctx] = d.q[lo + ri(r, 0, hi - lo)]!; const dflt = d.mis[0];
    const ds: D[] = shuffle(r, bad.map((b) => (typeof b === 'string' ? { text: b, tag: dflt } : { text: b[0], tag: b[1] }))).slice(0, 3);
    return mc(d.id, n, stem, ok, ds, [hint ?? 'Releia com calma e lembre da regra da aula.', `Revise a aula: ${d.lesson.title}.`], why, r, ctx ? { context: ctx } : {});
  };
}
