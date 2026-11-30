# Changelog

## 0.1.0 — Fase 1 + PoC (em andamento)
- Monorepo, tsconfig estrito, vitest.
- Pacotes: types, security, pedagogy, gamification, parental-control (44 testes).
- services/backend: PoC de protocolo de comandos (8 testes E2E HTTP com agente simulado).
- database: migrations 0001–0005 (RLS, triggers, carteira, KB) — 45 verificações.
- native/: módulos Kotlin/Swift **não compilados**.
- docs/: 20 documentos de memória do projeto.
- Corrigido durante testes: (1) escalada de papel por UPDATE de tabela inteira em `profiles`; (2) append-only da carteira bloqueava exclusão LGPD em cascata; (3) hipótese de erro descartada cedo demais no teste (regra de apoio inicial documentada).

## 0.2.0 — Fase 2 do desenvolvimento
- **Reorganização**: tudo em `platform/` (independente da Loracê); escopo `@edu/*`; marca em `packages/brand`.
- **Conteúdo e motor**: `content-math` (25 habilidades, 129 itens, 35 equívocos, explicações), `learning` (correção por tipo, hipóteses, diagnóstico regressivo, relatório, plano, reavaliação, catálogo editorial com quatro olhos).
- **Banco**: migration 0006 (tipos de atividade, equívocos, auditoria editorial, pedidos de tempo, TTL de comando, credenciais/pareamento, limites comerciais), seed gerado do pacote.
- **Backend PoC**: lockout de pareamento, hash de tokens, revogação, diário de comandos, tempo extra; vetores de assinatura compartilhados.
- **Web**: design system, 5 áreas, 9 tipos de atividade, simulador de dispositivo rotulado, E2E Playwright (20 verificações).
- **Achados corrigidos pelos testes/revisão**: (1) `create_family` executável por PUBLIC; (2) superadmin podia ler dados de crianças via RLS; (3) tema escuro com texto ilegível (E2E visual); (4) plano de estudo incluía "em desenvolvimento" promissor no foco; (5) validação de conteúdo exigiu explicação para o equívoco `off_by_one`.

## 0.3.0 — Fase 3 (parcial): identidade Aprendix, mascote, painel desktop/mobile
- Referências aprovadas em `docs/design/references/`; marca **Aprendix** (provisória) em `packages/brand` com paleta, cores de disciplinas e paleta do mascote; título HTML vem da marca.
- **Mascote axolote** (9 estados, camadas prontas para Rive/Lottie); substitui o mascote anterior; reage a acerto/erro/dica/espera sem nunca demonstrar decepção.
- **Painel do aluno reconstruído** (menu lateral, banner, disciplinas, desempenho, plano, ilha de evolução interativa, tempo, medalhas, notificações, avatar personalizável) e **experiência mobile própria** (navegação inferior fixa, áreas seguras); 4 faixas etárias.
- Novas páginas: Estudar, Missões, Conquistas, Biblioteca, Tutor IA, Área da Família.
- `packages/tutor`: moderação infantil, escada de dicas sem vazar gabarito, provedor indisponível explícito.
- Testes: +16 (tutor, painel, mascote); suíte visual `pnpm e2e:visual` (7 resoluções, axe-core, desempenho, comparação lado a lado); E2E de jornada atualizado.
- Achados corrigidos: pensativo com boca de "tristeza" (violava a regra do mascote); mascote sobrepondo o título do banner; ícones do desktop sobrescrevendo o mobile; guarda de vazamento do tutor falhava por normalização; `aria-label` sem papel no mapa.

## 0.3.1 — correção: "Sair" inacessível em tela estreita
- **Defeito** (reportado ao testar o preview): no celular o botão Sair ficava escondido — no shell adulto o rodapé do menu lateral é ocultado abaixo de 820 px e, no aluno, o menu do avatar fica na área que some abaixo de 1024 px. O usuário não conseguia trocar de perfil.
- **Correção**: barra superior com nome e **Sair** nos perfis adultos; menu do aluno também no topo mobile; a tela de login agora avisa "Você está conectado como…" com Continuar/Sair.
- **Teste de regressão** em `pnpm e2e:visual` (seção 4b): Sair visível e funcional em 390/768/1440 px para professor, responsável, gestor, administrador e aluno.

## 0.4.0 — Axolote refeito, tela inicial lúdica e primeiros minigames
Feedback do usuário: axolote "estranho/feio" e diferente da referência; tela inicial pouco lúdica; disciplinas diferentes da referência (querem rolagem lateral); aprendizagem não pode ser só perguntas e respostas.
- **Axolote redesenhado** a partir da referência: cabeça mais alta e arredondada, guelras plumosas em leque subindo (haste + folíolos + botão), olhos grandes índigo com brilhos, bochechas, sorriso aberto com língua, mochila com alças laranja, cauda rosa com nadadeiras, capelo inclinado com borla. Mantém os 9 estados e a regra de nunca demonstrar decepção. Bug corrigido na animação das guelras (CSS sobrescrevia o espelhamento).
- **Faixa de disciplinas como na referência**: cartões fixos (ícone redondo, nome, barra + %), rolagem lateral por arrastar (mouse), deslizar (toque), setas e fade na borda; 6 disciplinas (Geografia e Inglês "em breve"). Em tela pequena não empilha mais: desliza.
- **Tela inicial lúdica**: mascote que reage ao toque (pula, muda de expressão e fala uma dica), decoração animada (nuvens, estrelas, bolhas), prateleira de minigames coloridos com estrelas e selo "Para você" (jogo sugerido pela dificuldade identificada), plano de estudos com o minigame da vez, confete nas conquistas.
- **5 minigames jogáveis** (`apps/web/src/games`): Pizzaria das Frações, Mercado Virtual (total, troco com notas e moedas), Laboratório de Cupcakes (fileiras, repartir em caixas, embalar, resto), Montagem de Frases, Detetive de Palavras. Cada rodada é um item pedagógico corrigido pelo MESMO motor (evidência tipo "game", equívocos, XP, minutos). Dicas progressivas pelo mascote, **tentativas ilimitadas, sem vidas e sem tempo**; a 1ª tentativa gera evidência, as seguintes só praticam; estrelas premiam esforço (concluir = ≥1).
- Motor: equívoco agora aparece no relatório de qualquer habilidade com evidência dele (ex.: "contou as fatias que sobram" na Pizzaria).
- Testes: +8 (lógica dos jogos: gabaritos, equívocos, integração com diagnóstico, estrelas) e `pnpm e2e:games` (robô joga os 5 jogos até o fim, erro proposital, axe).
- Bugs corrigidos pelos testes: Mercado exibia total diferente dos itens da cesta; pedido de "metade" na Pizzaria impedia detectar o erro de contar fatias que sobram; estado do jogo anterior ficava preso ao trocar de jogo por link.

## 0.5.0 — Personalização por idade e interesses (11–17 anos)
Feedback: jogos "infantis" demais para 11+; é preciso identificar a idade e adaptar skin/layout/conteúdo.
- **Conteúdo avançado**: +6 habilidades (porcentagem, desconto/acréscimo, proporção, equação do 1º grau, média, juros), +36 itens, +14 equívocos com explicações (31 habilidades, 165 itens, 49 equívocos no total); novos mundos no mapa.
- **Faixa efetiva** = idade (responsável) ± maturidade, com travas de segurança; **diagnóstico e prática só miram o que cabe na idade**.
- **Cadastro inicial** (interesses + estilo) e **Perfil de aprendizagem** para o responsável.
- **Jogos 11–17**: Finanças do Dia a Dia, Escape Room (4 portas), Placar & Estatística; interesses mudam o tema; treino de base com nomes adultos; catálogo por faixa.
- Painel com tom por faixa (sem "Nova Missão!" para adolescentes; mascote discreto/ausente).
- **"Sair" em todas as páginas do aluno** (menu lateral e botão flutuante): antes só existia na tela inicial.
- Testes: 107 unitários; novo `pnpm e2e:teens`.
- Bugs achados pelos testes: contraste das etiquetas dos jogos (axe); "Sair" inacessível fora do painel; comentário engolindo teste.

## 0.5.1
- Minigames: emojis do sistema substituídos por ilustrações vetoriais próprias (`ui/gameart.tsx`, 8 jogos) nos cards e no cabeçalho.
- Correção: o corpo do mascote ficava invisível em telas largas (classe `.ax-float` colidia com o menu do celular → renomeada `.ax-usermenu`); ids de gradiente do mascote agora únicos por instância. Teste de regressão no `e2e:visual`.
- Pendente: emojis restantes nos tabuleiros (produtos do Mercado, onboarding) ainda são do sistema.

## 0.6.0 — 5–7 áudio-primeiro e ampliação de conteúdo
- **Decisão do produto**: o responsável **vê tudo, sempre** (sem espaço privado do adolescente). Registrado em PRIVACY.md; transparência com o próprio adolescente continua recomendada.
- **Conteúdo**: +12 habilidades de Matemática (contagem, comparação, ordem, formas, padrões, tempo, dinheiro, decimais, negativos, perímetro, área) e +6 de Português (letras/sons, sílabas, rimas, verbos, pontuação, sinônimos). Total: 49 habilidades, 273 itens, 81 equívocos (seed regenerado; DB tests OK).
- **Jogos**: Fazenda dos Números, Rua dos Sons, Formas e Padrões (5–7, áudio-primeiro, figuras SVG próprias, "bata palmas"). Pizzaria passou a 8–10. Emojis removidos do registro de jogos.
- **Atividades**: figuras `count/shape/pattern` e botão "Ouvir" também no diagnóstico e na prática.
- **Motor**: diagnóstico com teto de 26; habilidades novas ligadas ao grafo. Teste da jornada simula aluno de 11 anos (targets por idade).
- **Testes**: 126 unitários; novo `e2e:audio`.
- Limitações: voz do navegador (não gravada); Português ainda fora da jornada adaptativa; conteúdo em rascunho sem revisão profissional.

## 0.6.1 — voz e celular (correção)
- Voz: módulo único (`ui/figures.tsx`) com voz pt-BR escolhida explicitamente, referência viva da fala (bug do Chrome), `cancel` seguido de atraso, desbloqueio em gesto (`primeSpeech`, necessário no iOS/Android), sem fala duplicada, efeitos sonoros por Web Audio (toque/acerto/tentar de novo) e aviso na tela quando o aparelho não tem voz. Antes: fala disparada só por efeito (bloqueada no celular) e sem aviso.
- Celular (≤560px): alternativas sem texto vazando (alto-falante no canto), botão "Pronto!" fixo acima da navegação, cabeçalho compacto sem sobrepor o menu do usuário, figuras menores. `e2e:audio` cobre 360×640 e 390×844 com toque.
- Limite: o teste usa um espião da voz; **som real só dá para validar num aparelho**.

## 0.6.2 — voz ElevenLabs
- A voz do navegador não funcionava nos aparelhos do usuário → fala agora vem de **clipes pré-gravados (ElevenLabs, 137 clipes, ≈0,7 MB)**, encadeados por um planejador de frases (frases-modelo + palavras + números + letras). Fallback: voz do aparelho. Ver docs/AUDIO.md.
- Jogos 5–7 repetem um conjunto finito de variações (`AUDIO_POOL`), para que toda fala possível esteja gravada. "Quantas peixes" corrigido para "Quantos peixes".
- Mascote fala os reforços ("Isso! Mandou muito bem!"…) para a faixa 5–7. `audio.test.ts` garante cobertura total; `e2e:audio` simula aparelho sem voz.

## 0.7.0 — Português na jornada adaptativa
- **Jornada com duas matérias**: diagnóstico próprio de Português (`/s/session?kind=diagnostic&subject=portugues`), com teto de 26 itens **por matéria**; depois do diagnóstico de Matemática a missão do início vira o de Português; plano, prática, reavaliação, relatório, snapshots e card "Português" do painel passam a incluir as duas matérias. Mundos de Português (Vila das Letras, Floresta das Histórias, Ilha da Gramática, Oficina de Escrita) e grupos de desempenho.
- **Conteúdo**: +26 itens de Português (4 textos curtos, vocabulário, concordância, ordenar frases, ortografia) e 2 equívocos de ortografia; grafo: leitura/ortografia dependem de sílabas. Banco: 49 habilidades, 299 itens, 83 equívocos.
- **Correção**: gráfico de evolução quebrava quando um snapshot não tinha a habilidade (snapshot só de Português) — achado pelo novo passo 4b do `e2e`.
- **Teste**: 136 unitários; `e2e` cobre o diagnóstico de Português pela interface.
- Pendente: mapa do professor/gestor ainda só tem colunas de Matemática; jogos de Português para 8–17; Ciências, História, Geografia e Inglês.

## 0.8.0 — Português completo (1º–9º ano): trilha, aulas, banco que se renova
- **Currículo** (rascunho): 40 habilidades novas + 12 anteriores = 52, em 9 anos/4 bimestres, cada uma com mini-aula e gerador por tabela (docs/CURRICULO_PORTUGUES.md). 5 habilidades antigas ganharam gerador (os itens fixos delas foram substituídos).
- **Fluxo**: trilha do ano → aula → "tente você" → prática focada (8 variantes) → avanço automático → oferta do ano seguinte. Página `/s/aula/:skill`, card "Minha trilha de Português" em Estudar, missão do início (aula, prática da trilha, trilha concluída), seletor "Ano escolar" para o responsável.
- **Atividades que se renovam**: `variantOf/resolveItem` (ids `skill.n~seed`), `freshen` troca atividades já vistas por variantes novas; contador de sementes por aluno. Migração do catálogo guardado no navegador (`ContentCatalog.ensure`): conteúdo novo do código entra sem apagar edições.
- **Testes**: 151 unitários (+15); novos `ptcur.test.ts` e `trail.test.ts`; `e2e` cobre aula → prática focada → trilha; `e2e:visual` e `e2e:teens` verificam aula/trilha (axe, celular, tema escuro). Banco: 89 habilidades, 539 itens, 126 equívocos.
- **Correções achadas pelos testes**: contraste do item ativo do menu e de botões/etiquetas no tema escuro do adolescente; ids de variantes repetidos.
- **Limitações**: ver docs/CURRICULO_PORTUGUES.md (produção de texto e oralidade sem avaliação; profundidade de 4–8 habilidades por ano; conteúdo sem revisão profissional).

## 0.9.0 — Matemática 1º–9º ano (mesmo modelo do Português)
- **Matemática**: ano/bimestre e **mini-aula para as 37 habilidades antigas** + **29 habilidades novas** com aula e gerador (dezenas, valor posicional, par/ímpar, sólidos, medidas, ler tabelas, números grandes, ângulos, chance, decimais, ordem das operações, MMC/MDC, potências, triângulos, álgebra, probabilidade, círculo, distributiva, volume, raiz, Pitágoras, 2º grau, funções, semelhança, notação científica). Total: 66. Ver docs/CURRICULO_MATEMATICA.md.
- **Trilhas por matéria**: o ano escolar é único; Estudar mostra a trilha de Matemática e a de Português; a missão do início escolhe a aula/prática da trilha de cada matéria, alternando; ao concluir as duas trilhas do ano, oferece o ano seguinte.
- **Diagnóstico por janela de anos** (ano do aluno e anterior, teto de 30 por matéria): evita diagnósticos de 40+ itens.
- Correções: `pt.write.sentence` dependia de habilidade de ano posterior; testes dirigem qualquer tipo de item (`solve`).
- Testes: 152 unitários; banco: 118 habilidades, 713 itens, 155 equívocos. Demonstrações e2e passam a usar equívocos dentro da janela do ano de cada aluno.
- **Fora do escopo desta etapa**: Ciências, História, Geografia, Inglês (a estrutura de trilha/aula/gerador já suporta novas matérias).

## 0.10.0 — Bloco 1º–3º ano: aulas v2 e mais habilidades
- **Formato de aula v2** (blocos novos: *para que serve*, *passo a passo*, *exemplo resolvido*, *erro comum*, figuras): todas as 55 habilidades do 1º ao 3º ano (Matemática e Português) foram reescritas. Teste exige que cada aula do bloco tenha os blocos why/worked/mistake e ≥5 blocos.
- **11 habilidades novas** no bloco: Matemática (fazer 10, dias/semanas/meses, ler as horas, grupos iguais, repartir, metade/terça/quarta, simetria) e Português (maiúsculas, tipos de frase, título e assunto, dicionário, fábulas); ligadas ao grafo (ex.: grupos iguais → tabuada; metade → frações).
- **Narração gravada** (ElevenLabs) nas aulas do 1º ano: 19 frases inteiras (≈1.500 caracteres); as demais aulas usam a voz do aparelho como reserva. Pacote de voz: 156 clipes, ≈1,3 MB.
- Banco: 130 habilidades, 785 itens, 167 equívocos. Testes: 153 unitários; e2e de áudio cobre a aula do 1º ano (blocos, figura, narração e celular 360/390 px). Orçamento de JS do e2e visual subiu para 1 000 KB (o currículo faz parte do pacote).
- **Próximos blocos**: 4º–7º e 8º–9º (mesma estrutura, aulas mais densas). Revisão pedagógica e BNCC seguem pendentes.
- **Correção**: a voz lia as alternativas como “opção 1, 2, 3, 4” enquanto a tela mostra A, B, C, D; agora fala “opção A, B, C, D”. Teste novo garante as letras e a cobertura pelo pacote de voz.
- **Correção: atividades repetidas.** Medimos: 87% das sessões de prática focada tinham a mesma pergunta duas vezes (listas pequenas de perguntas por habilidade + sorteio). Agora cada sessão evita repetir o CONTEÚDO (enunciado + figura + resposta, `itemKey`), prioriza o que o aluno nunca respondeu (usando até níveis distantes se só neles houver conteúdo novo) e, se o pool da habilidade é pequeno, faz sessão mais curta em vez de repetir. Jogos de áudio também não repetem pergunta na partida. Gerador que gerava alternativas repetidas (ex.: dinheiro) agora tenta a próxima semente em vez de falhar.
- **Limite honesto**: 8 habilidades têm só 6–8 conteúdos no total (fatores, comparar/simplificar/somar frações, juros, formas, rimas…); depois que o aluno vê todos, só dá para repetir. Precisam de mais perguntas.
