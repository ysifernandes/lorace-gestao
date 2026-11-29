// E2E dos jogos áudio-primeiro (5–7): Caio (6) joga os 3 jogos pela interface; a voz do aparelho é substituída por um espião
// (o teste não ouve áudio: confere QUE o app pede a fala certa) e confere figuras, bater palmas, retentativa, estrelas, evidências e axe.
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { roundsFor, type GameId } from '../src/games/logic';
const req = createRequire(import.meta.url); const { chromium } = req('playwright'); const axeSrc = readFileSync(req.resolve('axe-core'), 'utf8');
const URL = process.env.URL ?? 'http://127.0.0.1:4173/'; const OUT = process.env.SHOTS ?? '/tmp/shots-audio'; mkdirSync(OUT, { recursive: true }); let fails = 0;
const ok = (c: boolean, m: string) => { console.log(`${c ? '  ✔' : '  ✘'} ${m}`); if (!c) fails++; };
const browser = await chromium.launch(); const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage(); page.setDefaultTimeout(6000);
const errors: string[] = []; page.on('pageerror', (e: Error) => errors.push(e.message)); page.on('console', (m: any) => m.type() === 'error' && errors.push(m.text()));
await page.addInitScript(() => { (window as any).__aprendixAudio = []; Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); }); // aparelho SEM voz própria: o som vem dos clipes pré-gravados
const said = () => page.evaluate(() => (window as any).__aprendixAudio as string[][]);
const waitSaid = async (n: number) => { try { await page.waitForFunction((k: number) => (window as any).__aprendixAudio.length >= k, n, { timeout: 4000 }); } catch { /* o ok() abaixo reporta */ } return said(); };
await page.goto(URL + '#/login'); await page.getByRole('button', { name: 'Aluno Caio (6)' }).click(); await page.waitForTimeout(700);

console.log('1) Central de jogos de 5–7'); await page.goto(URL + '#/s/jogos'); await page.waitForTimeout(600);
const names = await page.locator('.gm-hub .gm-info b').allInnerTexts(); ok(names.length === 4 && ['Fazenda dos Números', 'Rua dos Sons', 'Formas e Padrões', 'Mercado Virtual'].every((n) => names.includes(n)), `jogos: ${names.join(' | ')}`);
ok((await page.locator('.gm-art svg').count()) === 4 && !/[\u{1F300}-\u{1FAFF}]/u.test(await page.locator('.gm-hub').innerText()), 'cards com ilustração vetorial e sem emoji'); await page.screenshot({ path: `${OUT}/hub-caio.png` });

for (const [g, label] of [['contagem', 'Fazenda dos Números'], ['sons', 'Rua dos Sons'], ['formas', 'Formas e Padrões']] as [GameId, string][]) {
  console.log(`2) ${label}`); await page.goto(URL + `#/s/jogos/${g}`); await page.waitForTimeout(900); const rounds = roundsFor(g, 1);
  const first = (await waitSaid(1)).length; ok(first >= 1 && (await said()).at(-1)!.length >= 1, 'a pergunta é falada (clipes gravados) ao abrir a rodada'); ok((await page.getByRole('button', { name: /^Ouvir a pergunta/ }).count()) === 1, 'botão "Ouvir a pergunta" presente');
  await page.waitForTimeout(900); await page.getByRole('button', { name: /^Ouvir a pergunta/ }).click(); ok((await waitSaid(first + 1)).length === first + 1, 'tocar em "Ouvir a pergunta" repete a fala');
  for (let i = 0; i < rounds.length; i++) {
    const it: any = rounds[i]!.item; const right = it.options.find((o: any) => o.id === it.correct).text; const wrong = it.options.find((o: any) => o.id !== it.correct).text;
    const radios = page.locator('[role=radio]'); const texts = (await radios.allInnerTexts()).map((t: string) => t.replace(/opção \d+/g, '').trim().split('\n')[0]!.trim());
    const idx = (t: string) => texts.findIndex((x: string) => x === t || x.startsWith(t));
    if (g === 'contagem' && i === 0) { ok((await page.locator('.fg-obj').count()) === it.figure.n, `${it.figure.n} objetos desenhados para contar`); await page.locator('.fg-obj').first().click(); ok(/Você tocou 1/.test(await page.locator('.fg-hint').innerText()), 'tocar num objeto marca como contado'); await page.screenshot({ path: `${OUT}/contagem-1.png` }); }
    if (g === 'sons' && it.skillId === 'pt.syllable') { await page.locator('.gm-drum').click(); await page.locator('.gm-drum').click(); ok((await page.locator('.gm-drum output').innerText()) === '2', 'bater palmas conta as batidas'); }
    if (g === 'formas' && it.figure?.type === 'pattern') { ok((await page.locator('.fg-chip').count()) === 5 && (await page.locator('.fg-slot').count()) === 1, 'padrão com 5 fichas e 1 lacuna'); ok((await page.locator('.gm-opt > svg').count()) === 4, 'alternativas do padrão são desenhadas'); await page.screenshot({ path: `${OUT}/formas-padrao.png` }); }
    if (i === 0) { const before = (await said()).length; await radios.nth(idx(wrong)).click(); ok((await waitSaid(before + 1)).length === before + 1, 'tocar numa alternativa a lê em voz alta'); await page.getByRole('button', { name: 'Pronto!' }).click(); await page.waitForTimeout(250);
      ok(/Tentar de novo/.test(await page.locator('.gm-actions').innerText()), 'erro: mascote incentiva e oferece tentar de novo (sem punição)'); await page.getByRole('button', { name: 'Tentar de novo' }).click(); await page.waitForTimeout(200); }
    await page.locator('[role=radio]').nth(idx(right)).click(); await page.getByRole('button', { name: 'Pronto!' }).click(); await page.waitForTimeout(250);
    await page.getByRole('button', { name: /Próxima rodada|Ver resultado/ }).click(); await page.waitForTimeout(350);
  }
  const body = await page.locator('main').innerText(); ok(/missão cumprida/i.test(body), 'partida concluída'); ok((await page.locator('.gm-stars [class*=on], .gm-stars span.on').count()) >= 1 || /estrela/.test(await page.locator('.gm-stars').first().getAttribute('aria-label')), 'estrelas concedidas'); await page.screenshot({ path: `${OUT}/${g}-fim.png` });
}

console.log('3) Evidências e acessibilidade'); await page.goto(URL + '#/s/progress'); await page.waitForTimeout(500); ok(/atividade/.test(await page.locator('body').innerText()), 'jogos geraram evidências no progresso');
for (const [w, h] of [[1280, 900], [390, 844]] as const) { await page.setViewportSize({ width: w, height: h }); await page.goto(URL + '#/s/jogos/formas'); await page.waitForTimeout(700); await page.addScriptTag({ content: axeSrc }); const res = await page.evaluate(async () => (await (window as any).axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map((v: any) => `${v.id}:${v.impact}`)); ok(res.length === 0, `${w}px: axe WCAG A/AA sem violações${res.length ? ' → ' + res.join(',') : ''}`);
  const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1); ok(!over, `${w}px: sem rolagem horizontal`); }
await page.setViewportSize({ width: 1280, height: 900 });

console.log('3b) Celular: 360×640 e 390×844 (touch)'); const mctx = await browser.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const mp = await mctx.newPage(); mp.setDefaultTimeout(6000);
await mp.addInitScript(() => { (window as any).__aprendixAudio = []; Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); });
await mp.goto(URL + '#/login'); await mp.getByRole('button', { name: 'Aluno Caio (6)' }).click(); await mp.waitForTimeout(700);
for (const [w, h] of [[360, 640], [390, 844]] as const) { await mp.setViewportSize({ width: w, height: h });
  for (const g of ['contagem', 'sons', 'formas']) { await mp.goto(URL + `#/s/jogos/${g}`); await mp.waitForTimeout(900);
    const m = await mp.evaluate(() => { const bad: string[] = []; document.querySelectorAll('.gm-opt').forEach((b) => { const r = b.getBoundingClientRect(); const t = b.querySelector('.gm-opt-t, small') as HTMLElement | null; if (r.right > window.innerWidth + 1 || r.left < -1) bad.push('fora da tela'); if (t && t.scrollWidth > t.clientWidth + 1) bad.push('texto vaza'); }); const go = document.querySelector('.gm-go') as HTMLElement; const gr = go.getBoundingClientRect(); const nav = document.querySelector('.ax-bottom, .ax-bnav, nav[aria-label*="inferior" i]') as HTMLElement | null; return { bad, over: document.documentElement.scrollWidth > window.innerWidth + 1, goVisible: gr.top >= 0 && gr.bottom <= window.innerHeight, goOverNav: nav ? gr.bottom > nav.getBoundingClientRect().top + 1 : false }; });
    ok(m.bad.length === 0 && !m.over, `${w}px ${g}: alternativas dentro da tela, texto sem vazar, sem rolagem lateral${m.bad.length ? ' → ' + m.bad.join(',') : ''}`); ok(m.goVisible && !m.goOverNav, `${w}px ${g}: botão "Pronto!" alcançável sem ficar atrás da navegação`);
    ok((await mp.getByRole('button', { name: /^Ouvir a pergunta/ }).isVisible()) && (await mp.locator('.gm-novoice').count()) === 0 && (await mp.evaluate(() => (window as any).__aprendixAudio.length)) >= 1, `${w}px ${g}: sem voz do aparelho, a fala vem dos clipes gravados (sem aviso de erro)`); }
  await mp.goto(URL + '#/s/jogos'); await mp.waitForTimeout(500); ok(!(await mp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), `${w}px: central de jogos sem rolagem lateral`); }
await mp.screenshot({ path: `${OUT}/mobile-hub.png` }); await mctx.close();

console.log('3c) Mini-aula do 1º ano: formato v2 e narração gravada'); await page.setViewportSize({ width: 1280, height: 900 }); await page.goto(URL + '#/s/aula/num.count'); await page.waitForTimeout(700);
for (const k of ['why', 'worked', 'mistake', 'step']) ok((await page.locator(`.ax-lblock.${k}`).count()) >= 1, `aula tem bloco "${k}"`); ok((await page.locator('.ax-lblock .fg-count').count()) >= 1, 'aula mostra figura de objetos para contar');
{ const before = (await said()).length; await page.getByRole('button', { name: /^Ouvir a aula/ }).click(); const after = await waitSaid(before + 1); ok(after.length === before + 1 && after.at(-1)!.length === 1, 'narração da aula toca como UM clipe gravado (frase inteira)'); }
for (const [w, h] of [[360, 640], [390, 844]] as const) { await page.setViewportSize({ width: w, height: h }); await page.goto(URL + '#/s/aula/add.make10'); await page.waitForTimeout(600); ok(!(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), `${w}px: aula sem rolagem lateral`); }
await page.setViewportSize({ width: 1280, height: 900 });
console.log('4) Diagnóstico de 5–7 com figuras e voz'); await page.goto(URL + '#/s/session?kind=diagnostic'); await page.waitForTimeout(700); const q = await page.locator('h2').first().innerText(); ok(q.length > 5, `primeira pergunta: "${q}"`); ok((await page.getByRole('button', { name: /^Ouvir/ }).count()) >= 1, 'botão Ouvir também no diagnóstico');
ok(errors.length === 0, `sem erros de console/JS (${errors.length}${errors[0] ? ': ' + errors[0].slice(0, 90) : ''})`);
await browser.close(); console.log(fails ? `\nFALHAS: ${fails}` : '\nAUDIO OK'); process.exit(fails ? 1 : 0);
