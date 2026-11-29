// Planejador de falas: transforma um texto em uma SEQUÊNCIA de clipes pré-gravados (ElevenLabs).
// Frases-modelo e palavras soltas formam a biblioteca; o texto é coberto pelo casamento mais longo. Se algo não está na
// biblioteca, devolve null e o app usa a voz do aparelho (fallback).
const UNITS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const TENS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
/** Número por extenso em português (0–99). */
export function numToPt(n: number): string { if (n < 20) return UNITS[n]!; const t = Math.floor(n / 10), u = n % 10; return u ? `${TENS[t]} e ${UNITS[u]}` : TENS[t]!; }
const LETTER_NAMES: Record<string, string> = { a: 'á', b: 'bê', c: 'cê', d: 'dê', e: 'é', f: 'éfe', g: 'gê', h: 'agá', i: 'i', j: 'jóta', k: 'cá', l: 'éle', m: 'ême', n: 'êne', o: 'ó', p: 'pê', q: 'quê', r: 'érre', s: 'ésse', t: 'tê', u: 'u', v: 'vê', w: 'dáblio', x: 'xis', y: 'ípsilon', z: 'zê' };

export const norm = (t: string) => t.toLowerCase().replace(/__+/g, ' lacuna ').replace(/[?!.,:;…"“”()]/g, ' ').replace(/\s+/g, ' ').trim();
export const letterKey = (t: string) => (/^[A-Za-z]$/.test(t.trim()) ? `letra:${t.trim().toLowerCase()}` : null);
/** O que será falado para uma chave da biblioteca (texto enviado ao gerador de voz). */
export function sayFor(key: string): string {
  if (/^\d+$/.test(key)) return numToPt(Number(key)); if (key.startsWith('letra:')) return LETTER_NAMES[key.slice(6)] ?? key.slice(6); if (key === 'lacuna') return 'o que falta'; return key;
}
export function plan(text: string, keys: ReadonlySet<string>, maxLen = 40): string[] | null {
  const w = norm(text).split(' ').filter(Boolean); if (!w.length) return null; const out: string[] = [];
  for (let i = 0; i < w.length;) { let hit = 0; for (let l = Math.min(maxLen, w.length - i); l >= 1; l--) { if (keys.has(w.slice(i, i + l).join(' '))) { hit = l; break; } } if (!hit) return null; out.push(w.slice(i, i + hit).join(' ')); i += hit; }
  return out;
}
export function planOption(text: string, keys: ReadonlySet<string>): string[] | null { const l = letterKey(text); return l ? (keys.has(l) ? [l] : null) : plan(text, keys); }
