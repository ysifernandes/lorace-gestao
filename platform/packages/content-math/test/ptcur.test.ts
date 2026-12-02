import { describe, expect, it } from 'vitest';
import { PT_GEN_DEFS } from '../src/ptcur';
import { ALL_SKILLS, MATH_SKILLS, MAT_DEFS, LESSONS, PT_SKILLS, PT_DEFS, PT_LESSONS, MISCONCEPTIONS, EXPLANATIONS, buildItemBank, variantOf, resolveItem, hasGenerator, validateContent } from '@edu/content-math';

describe('Português 1º–9º ano (rascunho autoral)', () => {
  it('estrutura: 9 anos, cada ano com habilidades, bimestres 1–4, sem código BNCC', () => {
    for (let y = 1; y <= 9; y++) expect(PT_SKILLS.filter((s) => s.year === y).length, `ano ${y}`).toBeGreaterThanOrEqual(3);
    for (const s of PT_SKILLS) { expect(s.year, s.id).toBeGreaterThanOrEqual(1); expect(s.year, s.id).toBeLessThanOrEqual(9); expect([1, 2, 3, 4], s.id).toContain(s.term); expect(s.bnccCode).toBeNull(); }
  });
  it('pré-requisitos existem e nunca vêm de um ano posterior', () => {
    const by = new Map(ALL_SKILLS.map((s) => [s.id, s]));
    for (const d of PT_DEFS) for (const p of d.prereqs) { const ps = by.get(p); expect(ps, `${d.id} → ${p}`).toBeTruthy(); if (ps?.year) expect(ps.year, `${d.id} depende de ${p}`).toBeLessThanOrEqual(d.year); }
  });
  it('perguntas bem formadas: certa fora das erradas, ≥3 erradas distintas, equívocos com explicação', () => {
    for (const d of PT_GEN_DEFS) {
      expect(d.q.length, d.id).toBeGreaterThanOrEqual(8); expect(MISCONCEPTIONS[d.mis[0]], d.id).toBeTruthy(); expect(EXPLANATIONS[d.mis[0]], d.id).toBeTruthy();
      for (const [stem, ok, bad, why] of d.q) { const texts = bad.map((b) => (typeof b === 'string' ? b : b[0])); expect(texts.length, `${d.id}: ${stem}`).toBeGreaterThanOrEqual(3); expect(new Set([ok, ...texts]).size, `${d.id}: ${stem}`).toBe(texts.length + 1); expect(why.length, d.id).toBeGreaterThan(1); for (const b of bad) if (typeof b !== 'string') expect(MISCONCEPTIONS[b[1]], `${d.id}: tag ${b[1]}`).toBeTruthy(); }
    }
  });
  it('toda habilidade de Português tem mini-aula com pelo menos 2 blocos', () => {
    for (const s of PT_SKILLS) { const l = PT_LESSONS[s.id]; expect(l, s.id).toBeTruthy(); expect(l!.blocks.length, s.id).toBeGreaterThanOrEqual(2); expect(l!.blocks.every((b) => b.body.length > 0 && b.body.every((t) => t.trim().length > 3)), s.id).toBe(true); }
  });
  it('o banco tem 6 itens por habilidade da trilha e passa na validação estrutural', () => {
    const bank = buildItemBank(); for (const d of PT_DEFS) expect(bank.filter((i) => i.skillId === d.id).length, d.id).toBe(6); expect(validateContent()).toEqual([]);
  });
  it('a prática não se esgota: variantes novas (ids únicos, resolvíveis) com enunciados/alternativas diferentes', () => {
    for (const d of PT_GEN_DEFS) { expect(hasGenerator(d.id)).toBe(true); const vs = Array.from({ length: 30 }, (_, k) => variantOf(d.id, k % 6, 1000 + k * 7)); expect(new Set(vs.map((v) => v.id)).size, d.id).toBe(30);
      expect(new Set(vs.map((v) => JSON.stringify([v.statement, (v as { options?: unknown }).options]))).size, d.id).toBeGreaterThanOrEqual(6); for (const v of vs.slice(0, 3)) expect(JSON.stringify(resolveItem(v.id))).toBe(JSON.stringify(v)); }
  });
  it('em cada pergunta a alternativa certa é única e as erradas carregam equívoco', () => {
    for (const d of PT_GEN_DEFS) for (let n = 0; n < 6; n++) { const it = variantOf(d.id, n, 4242 + n) as { options: { id: string; text: string; misconception?: string }[]; correct: string }; expect(it.options).toHaveLength(4); expect(it.options.filter((o) => o.id === it.correct)).toHaveLength(1); expect(it.options.filter((o) => o.id !== it.correct).every((o) => o.misconception), d.id).toBe(true); }
  });

  it('Matemática 1º–9º ano: todo ano tem habilidades, todas com aula, ano/bimestre e pré-requisitos coerentes', () => {
    for (let y = 1; y <= 9; y++) expect(MATH_SKILLS.filter((s) => s.year === y).length, `ano ${y}`).toBeGreaterThanOrEqual(4);
    const by = new Map(ALL_SKILLS.map((s) => [s.id, s]));
    for (const s of MATH_SKILLS) { expect(s.year, s.id).toBeGreaterThanOrEqual(1); expect([1, 2, 3, 4], s.id).toContain(s.term); expect(LESSONS[s.id], `aula de ${s.id}`).toBeTruthy(); expect(s.bnccCode).toBeNull(); }
    for (const s of ALL_SKILLS) for (const p of s.prerequisites) { const ps = by.get(p)!; if (s.year && ps.year) expect(ps.year, `${s.id} depende de ${p}`).toBeLessThanOrEqual(s.year); }
    for (const d of MAT_DEFS) expect(buildItemBank().filter((i) => i.skillId === d.id).length, d.id).toBe(6);
  });

  it('bloco 1º–3º: toda aula está no formato v2 (para que serve, exemplo resolvido, erro comum) e as do 1º ano têm narração curta', () => {
    for (const s of ALL_SKILLS.filter((k) => (k.year ?? 9) <= 3)) { const l = LESSONS[s.id]!; const kinds = l.blocks.map((b) => b.t);
      expect(kinds, `${s.id}`).toContain('why'); expect(kinds, `${s.id}`).toContain('worked'); expect(kinds, `${s.id}`).toContain('mistake'); expect(l.blocks.length, s.id).toBeGreaterThanOrEqual(5);
      expect(l.blocks.filter((b) => b.t === 'worked').every((b) => !!b.title && b.body.length >= 1), s.id).toBe(true); expect(l.blocks.filter((b) => b.t === 'mistake').every((b) => b.body.length >= 2), s.id).toBe(true);
      if (s.year === 1) { expect(l.say, `${s.id} sem narração`).toBeTruthy(); expect(l.say!.length, s.id).toBeLessThanOrEqual(200); } }
  });
});
