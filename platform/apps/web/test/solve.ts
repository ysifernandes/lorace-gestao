import type { Item } from '@edu/content-math';
/** Resposta CORRETA de qualquer item (apenas para testes). */
export function solve(it: Item) {
  switch (it.kind) {
    case 'fill_in': return { text: it.accepted[0]! }; case 'ordering': return { order: it.correctOrder }; case 'matching': return { pairs: it.pairs }; case 'drag_drop': return { placement: it.solution };
    case 'fraction_visual': return { shaded: it.targetNum }; case 'simulation': return { num: it.targetNum }; default: return { choice: it.correct };
  }
}
