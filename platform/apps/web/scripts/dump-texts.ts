import { makeItem, buildItemBank } from '@edu/content-math';
const SK: [string, number[]][] = [['num.count', [0, 1, 2, 3, 4]], ['num.compare', [0, 1, 2, 3]], ['num.order', [0, 1, 2, 3, 4, 5]], ['pt.letter.sound', [0, 1, 2, 3, 4, 5]], ['pt.syllable', [0, 1, 2, 3]], ['pt.rhyme', [0, 1, 2, 3, 4, 5]], ['geo.shapes', [0, 1, 2, 3, 4, 5]], ['pat.seq', [0, 1, 2, 3, 4, 5]]];
const texts = new Set<string>();
for (const [s, lv] of SK) for (const l of lv) for (let seed = 1; seed <= 24; seed++) { const it: any = makeItem(s, l, seed * 131 + 17 + s.length); texts.add(it.spoken ?? it.statement); for (const o of it.options) texts.add('OPT:' + o.text); }
console.log([...texts].length); for (const t of [...texts].slice(0, 400)) console.log(t);
