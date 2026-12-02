import { describe, expect, it } from 'vitest';
import { ContentCatalog } from '@edu/learning';
import { buildItemBank, itemKey, variantOf, ALL_SKILLS, hasGenerator } from '@edu/content-math';
import * as S from '../src/store/db';
import { solve } from './solve';
import { buildDashboard } from '../src/store/dashboard';
import { clampYear, trailOf, yearFromAge } from '../src/store/trail';

const rep = (m: Record<string, string>) => Object.entries(m).map(([skillId, state]) => ({ skillId, state, evidenceCount: state === 'insufficient_evidence' ? 0 : 3 })) as never;
async function world() { S.resetAll(); await S.seedDemo(); const d = S.getDB(); return { luna: d.students.find((s) => s.name === 'Luna')! }; }
const drive = (id: string) => { for (let i = 0; i < 40; i++) { const it = S.currentItem(id); if (!it) break; S.answer(id, it, solve(it) as never, 0); } };
const doneBoth = async () => { const { luna } = await world(); S.startSession(luna.id, 'diagnostic'); drive(luna.id); S.finishSession(luna.id); S.startSession(luna.id, 'diagnostic', 'portugues'); drive(luna.id); S.finishSession(luna.id); return luna; };

describe('trilha de Português por ano', () => {
  it('ano pela idade e limites', () => { expect([yearFromAge(6), yearFromAge(9), yearFromAge(14), yearFromAge(20), yearFromAge(3)]).toEqual([1, 4, 9, 9, 1]); expect(clampYear(0)).toBe(1); expect(clampYear(12)).toBe(9); });
  it('a primeira não consolidada é a atual, a seguinte é a próxima; ano concluído libera o seguinte', () => {
    const t0 = trailOf(3, rep({}), []); expect(t0.nodes.length).toBeGreaterThan(5); expect(t0.current).toBe(t0.nodes[0]); expect(t0.nodes[1]!.status).toBe('next'); expect(t0.nodes[2]!.status).toBe('later'); expect(t0.canAdvance).toBe(false);
    const all = Object.fromEntries(t0.nodes.map((n) => [n.skill.id, 'consolidated'])); const t1 = trailOf(3, rep(all), []); expect(t1.yearDone).toBe(true); expect(t1.canAdvance).toBe(true); expect(t1.current).toBeUndefined();
    const part = trailOf(3, rep({ [t0.nodes[0]!.skill.id]: 'consolidated' }), [t0.nodes[1]!.skill.id]); expect(part.nodes[0]!.status).toBe('done'); expect(part.current).toBe(part.nodes[1]); expect(part.current!.lessonSeen).toBe(true);
    expect(trailOf(9, rep(Object.fromEntries(trailOf(9, rep({}), []).nodes.map((n) => [n.skill.id, 'consolidated']))), []).canAdvance).toBe(false); // 9º ano é o último
  });
});

describe('aula → prática → avanço', () => {
  it('depois dos dois diagnósticos a missão é a aula da habilidade atual; vista a aula, alterna com a prática da trilha', async () => {
    const luna = await doneBoth(); let vm = buildDashboard(S.getDB(), S.getDB().students.find((x) => x.id === luna.id)!);
    expect(vm.mission.route).toMatch(/^\/s\/aula\/[a-z]+\./); const skill = vm.mission.route.split('/').pop()!; expect(vm.plan.items.some((p) => p.id === 'trail')).toBe(true);
    for (let k = 0; k < 20 && vm.mission.route.startsWith('/s/aula/'); k++) { S.markLessonSeen(luna.id, vm.mission.route.split('/').pop()!); vm = buildDashboard(S.getDB(), S.getDB().students.find((x) => x.id === luna.id)!); }
    expect(vm.mission.route).toMatch(/^\/s\/session\?kind=practice&skill=/); void skill;
  });
  it('lessonItems entrega 2 atividades novas da habilidade e elas entram no catálogo', async () => {
    const { luna } = await world(); const its = S.lessonItems(luna.id, 'pt.noun'); expect(its).toHaveLength(2); for (const i of its) { expect(i.skillId).toBe('pt.noun'); expect(S.itemById(i.id).id).toBe(i.id); }
    const r = S.answerGame(luna.id, its[0]!, 'options' in its[0]! ? { choice: its[0]!.correct } : ({} as never), 0, 'practice'); expect(r.grade.correct).toBe(true); expect(S.getDB().students.find((x) => x.id === luna.id)!.learner.responses.at(-1)!.phase).toBe('practice');
  });
  it('prática focada: variantes novas só da habilidade escolhida, sem repetir conteúdo', async () => {
    const { luna } = await world(); S.startSession(luna.id, 'practice', 'portugues', 'pt.adjective'); const ses = S.getDB().students.find((x) => x.id === luna.id)!.session!; expect(ses.skill).toBe('pt.adjective'); expect(ses.itemIds.length).toBeGreaterThanOrEqual(6); expect(ses.itemIds.length).toBeLessThanOrEqual(8);
    const its = ses.itemIds.map((id) => S.itemById(id)); expect(its.every((i) => i.skillId === 'pt.adjective')).toBe(true); expect(new Set(ses.itemIds).size).toBe(ses.itemIds.length);
  });
  it('a prática não repete atividades já feitas quando a habilidade tem gerador', async () => {
    const { luna } = await world(); const seen = new Set<string>(); let repeats = 0;
    for (let r = 0; r < 4; r++) { S.startSession(luna.id, 'practice', 'portugues', 'pt.plural'); const ids = S.getDB().students.find((x) => x.id === luna.id)!.session!.itemIds; for (const id of ids) { if (seen.has(id)) repeats++; seen.add(id); } drive(luna.id); S.finishSession(luna.id); }
    expect(repeats).toBe(0); expect(seen.size).toBeGreaterThanOrEqual(20);
  });
  it('responsável define o ano; a trilha muda; automático volta a seguir a idade', async () => {
    const { luna } = await world(); S.setYear(luna.id, 6); expect(S.getDB().students.find((x) => x.id === luna.id)!.year).toBe(6); S.setYear(luna.id, 0); expect(S.getDB().students.find((x) => x.id === luna.id)!.year).toBeUndefined(); S.setYear(luna.id, 20); expect(S.getDB().students.find((x) => x.id === luna.id)!.year).toBe(9);
  });
});

describe('migração do catálogo guardado', () => {
  it('ensure acrescenta só o que falta, sem sobrescrever edições nem criar auditoria', () => {
    const bank = buildItemBank(); const c = new ContentCatalog(bank.slice(0, 50), Date.now, { allowDraft: true }); const edited = structuredClone(c.get(bank[0]!.id)); edited.statement = 'EDITADO'; (c as never as { items: Map<string, unknown> }).items.set(edited.id, edited);
    const n = c.ensure(bank); expect(n).toBe(bank.length - 50); expect(c.all()).toHaveLength(bank.length); expect(c.get(edited.id).statement).toBe('EDITADO'); expect(c.audit).toHaveLength(0); expect(c.ensure(bank)).toBe(0);
  });
});

describe('sem atividade repetida', () => {
  it('prática focada: nenhuma pergunta aparece duas vezes na sessão, em nenhuma habilidade com gerador', async () => {
    const { luna } = await world(); const bad: string[] = [];
    for (const k of ALL_SKILLS.filter((x) => hasGenerator(x.id))) { S.startSession(luna.id, 'practice', k.subject as never, k.id); const ids = S.getDB().students.find((x) => x.id === luna.id)!.session!.itemIds; const keys = ids.map((id) => itemKey(S.itemById(id))); if (new Set(keys).size !== keys.length) bad.push(`${k.id}: ${keys.length - new Set(keys).size} repetida(s)`); S.abandonSession(luna.id); }
    expect(bad).toEqual([]);
  });
  it('depois de responder, a sessão seguinte prioriza conteúdo que ainda não apareceu (enquanto houver)', async () => {
    const { luna } = await world(); const first = new Set<string>(); S.startSession(luna.id, 'practice', 'portugues', 'pt.plural'); for (const id of S.getDB().students.find((x) => x.id === luna.id)!.session!.itemIds) first.add(itemKey(S.itemById(id))); drive(luna.id); S.finishSession(luna.id);
    const pool = new Set<string>(); for (let i = 0; i < 300; i++) pool.add(itemKey(variantOf('pt.plural', i % 6, 100 + i * 5))); const remaining = [...pool].filter((k) => !first.has(k)).length;
    S.startSession(luna.id, 'practice', 'portugues', 'pt.plural'); const second = S.getDB().students.find((x) => x.id === luna.id)!.session!.itemIds.map((id) => itemKey(S.itemById(id))); const fresh = second.filter((k) => !first.has(k)).length;
    expect(fresh).toBeGreaterThanOrEqual(Math.min(remaining, second.length) - 1); // (pode faltar 1 por limite de tentativas de nível)
  });
  it('habilidade com poucos conteúdos (pool pequeno) faz sessão curta em vez de repetir', async () => {
    const { luna } = await world(); S.startSession(luna.id, 'practice', 'matematica', 'factors'); const ids = S.getDB().students.find((x) => x.id === luna.id)!.session!.itemIds;
    expect(new Set(ids.map((id) => itemKey(S.itemById(id)))).size).toBe(ids.length); expect(ids.length).toBeGreaterThanOrEqual(1); expect(ids.length).toBeLessThanOrEqual(8);
  });
  it('variantOf nunca falha por alternativas repetidas (tenta a próxima semente) e é determinístico', async () => {
    const { variantOf, resolveItem } = await import('@edu/content-math'); for (let i = 0; i < 400; i++) { const v = variantOf('meas.money', i % 6, 1000 + i * 3); expect(JSON.stringify(resolveItem(v.id))).toBe(JSON.stringify(v)); }
  });
});
