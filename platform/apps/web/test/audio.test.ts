import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { numToPt, norm, plan, planOption, sayFor, letterKey } from '../src/audio/plan';
import { PHRASES, universe, libraryKeys } from '../src/audio/library';

const pack = JSON.parse(readFileSync(new URL('../src/audio/pack.json', import.meta.url), 'utf8')) as { clips: Record<string, string> };
const keys = new Set(Object.keys(pack.clips));

describe('falas pré-gravadas (ElevenLabs)', () => {
  it('números por extenso', () => { expect([0, 7, 12, 19, 20, 21, 30, 45, 99].map(numToPt)).toEqual(['zero', 'sete', 'doze', 'dezenove', 'vinte', 'vinte e um', 'trinta', 'quarenta e cinco', 'noventa e nove']); });
  it('letras viram o nome da letra', () => { expect(letterKey('B')).toBe('letra:b'); expect(sayFor('letra:b')).toBe('bê'); expect(letterKey('BOLA')).toBeNull(); expect(sayFor('12')).toBe('doze'); });
  it('planejador usa a frase-modelo mais longa e as palavras que sobram', () => {
    expect(plan('Qual número é maior: 4 ou 9?', new Set(['qual número é maior', 'qual', '4', 'ou', '9']))).toEqual(['qual número é maior', '4', 'ou', '9']);
    expect(plan('Quantas maçãs você vê?', new Set(['quantas', 'maçãs', 'você vê']))).toEqual(['quantas', 'maçãs', 'você vê']);
    expect(plan('palavra desconhecida', new Set(['palavra']))).toBeNull(); expect(planOption('B', new Set(['letra:b']))).toEqual(['letra:b']); expect(norm('Complete: 5, __, 7?')).toBe('complete 5 lacuna 7');
  });
  it('TODO texto que os jogos e atividades de 5–7 podem falar está coberto pelo pacote (senão cairia na voz do aparelho)', () => {
    const miss = universe().filter((u) => !(u.option ? planOption(u.text, keys) : plan(u.text, keys))).map((u) => u.text); expect([...new Set(miss)]).toEqual([]);
  });
  it('a biblioteca e o pacote coincidem (nada sobrando ou faltando)', () => { const lib = [...libraryKeys().keys()].sort(); expect(lib.filter((k) => !keys.has(k))).toEqual([]); expect([...keys].filter((k) => !lib.includes(k))).toEqual([]); });
  it('os clipes são MP3 válidos e o pacote é leve', () => {
    for (const [k, b] of Object.entries(pack.clips)) { const u = Buffer.from(b, 'base64'); expect(u.length, k).toBeGreaterThan(800); expect(u.subarray(0, 3).toString('latin1') === 'ID3' || (u[0] === 0xff && (u[1]! & 0xe0) === 0xe0), k).toBe(true); }
    expect(JSON.stringify(pack).length).toBeLessThan(1_500_000);
  });
  it('as falas de reforço do mascote estão gravadas', () => { for (const f of ['Isso! Mandou muito bem!', 'Quase! Errar faz parte. Vamos de novo?', 'Que jogo incrível! Você é demais!']) expect(plan(f, keys), f).not.toBeNull(); expect(PHRASES).toContain('opção'); });

  it('a leitura das alternativas fala as LETRAS A–D (iguais às da tela), não números', async () => {
    const { partsOf } = await import('../src/ui/figures'); const { makeItem } = await import('@edu/content-math');
    const it = makeItem('pt.letter.sound', 1, 7) as never as { statement: string; options: { text: string }[] }; const parts = partsOf(it, true);
    const labels = parts.flatMap((p, i) => (parts[i - 1]?.text === 'opção' ? [p.text] : [])); expect(labels).toEqual(['A', 'B', 'C', 'D']); expect(parts.some((p) => /^opção \d/.test(p.text))).toBe(false);
    for (const p of parts) expect(p.option ? planOption(p.text, keys) : plan(p.text, keys), p.text).not.toBeNull();
  });
});
