// Frases-modelo (falas fixas) e universo de textos dos jogos/atividades 5–7: define o que é pré-gravado.
import { buildItemBank, makeItem, LESSONS } from '@edu/content-math';
import { AUDIO_PLANS, AUDIO_POOL, audioRoundsAt } from '../games/logic';
import { letterKey, norm } from './plan';

/** Frases completas ou modelos de frase (o texto exato é o que será falado; a chave é a versão normalizada). */
export const PHRASES: string[] = [
  'Quantas', 'Quantos', 'você vê', 'Qual número é maior', 'Qual número é menor', 'ou', 'e', 'Que número vem depois do', 'Que número vem antes do', 'Que número fica entre', 'Complete a sequência', 'Que número continua',
  'Com que letra começa a palavra', 'Qual palavra começa com o mesmo som de', 'Quantas sílabas tem a palavra', 'Bata palmas para cada pedacinho', 'Qual palavra rima com',
  'Qual é o nome desta forma', 'Quantos lados tem este', 'Qual ficha continua o padrão', 'Não dá para saber', 'Os dois são iguais',
  'opção', 'Isso! Mandou muito bem!', 'Quase! Errar faz parte. Vamos de novo?', 'Que jogo incrível! Você é demais!', 'Estou aqui. Pense no seu ritmo!',
];
/** Quais habilidades do banco entram no universo falado (as de 5–7). */
const BANK_SKILLS = ['num.count', 'num.compare', 'num.order', 'geo.shapes', 'pat.seq', 'pt.letter.sound', 'pt.syllable', 'pt.rhyme'];

export interface Spoken { text: string; option: boolean }
/** Todos os textos que o app pode pedir para falar nos jogos áudio-primeiro e nas atividades de 5–7. */
export function universe(): Spoken[] {
  const out: Spoken[] = []; const add = (it: any) => { out.push({ text: it.spoken ?? it.statement, option: false }); for (const o of it.options ?? []) out.push({ text: o.text, option: true }); };
  for (const g of Object.keys(AUDIO_PLANS)) for (let s = 1; s <= AUDIO_POOL; s++) for (let lift = 0; lift <= 2; lift++) for (const r of audioRoundsAt(g, s, lift)) add(r.item);
  for (const it of buildItemBank()) if (BANK_SKILLS.includes(it.skillId)) add(it);
  for (const p of PHRASES) out.push({ text: p, option: false });
  for (const l of Object.values(LESSONS)) if (l.say) out.push({ text: l.say, option: false });
  return out;
}
/** Biblioteca final: frases-modelo + todas as palavras/números/letras que sobram. */
export function libraryKeys(): Map<string, string> {
  const keys = new Map<string, string>(); for (const p of PHRASES) keys.set(norm(p), p);
  for (const l of Object.values(LESSONS)) if (l.say) keys.set(norm(l.say), l.say); // narração da aula: frase inteira (prosódia natural)
  for (const l of 'abcd') keys.set(`letra:${l}`, `letra:${l}`); // rótulos A–D das alternativas, falados em "opção A…"
  const tpl = [...keys.keys()].sort((a, b) => b.split(' ').length - a.split(' ').length);
  for (const { text, option } of universe()) {
    const l = option ? letterKey(text) : null; if (l) { keys.set(l, l); continue; }
    let rest = ' ' + norm(text) + ' '; for (const t of tpl) rest = rest.split(' ' + t + ' ').join('  '); // tira as frases-modelo (substituição que preserva espaço)
    for (const w of rest.split(' ').filter(Boolean)) if (!keys.has(w)) keys.set(w, w);
  }
  return keys;
}
export { makeItem };
