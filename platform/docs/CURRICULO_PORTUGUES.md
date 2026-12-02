# Currículo de Língua Portuguesa — 1º ao 9º ano (RASCUNHO)

**Status:** implementado e testado tecnicamente; **conteúdo em rascunho autoral, SEM revisão pedagógica profissional e SEM códigos BNCC** (`bnccCode: null`). Não é um currículo oficial nem substitui a escola. Antes de uso com crianças reais: revisão por professores de Língua Portuguesa e conferência com a BNCC.

## Como o aluno aprende (fluxo)
1. **Diagnóstico de Português** (adaptativo, até 30 itens, habilidades do ano do aluno e do anterior).
2. **Trilha do ano** (ano pela idade — 6 anos = 1º ano — ou definido pelo responsável): a primeira habilidade ainda não consolidada é a "atual".
3. **Mini-aula** (explicação curta, regra, exemplo, dica) → **"Tente você"** (2 atividades novas) → **prática focada** (8 atividades novas, níveis que sobem).
4. Quando as evidências mostram a habilidade **consolidada**, a trilha avança sozinha. Com o ano todo consolidado, oferece **começar o ano seguinte** (até o 9º).
5. A missão do início alterna aula/prática da trilha, diagnóstico, explicações de erros e reavaliação.

## Atividades que não se esgotam
Cada habilidade tem um **gerador por tabela** (8–10 perguntas cadastradas, do fácil ao difícil). A prática gera **variantes** (`variantOf`, id `habilidade.nível~semente`) com perguntas e alternativas sorteadas; atividades já feitas viram variantes novas. Limite honesto: o conjunto de perguntas por habilidade é finito (8–10); só as combinações variam. Ampliar o banco = acrescentar perguntas em `packages/content-math/src/ptcur/`.

## Trilha por ano (habilidade — bimestre)
| Ano | Habilidades |
|---|---|
| 1º | Letras e sons iniciais (1ºb); Vogais e consoantes (1ºb); Ordem alfabética (1ºb); Sílabas (2ºb); Completar a sílaba (2ºb); Rimas (3ºb); Ler frases curtas (3ºb) |
| 2º | Localizar informação explícita (1ºb); CH, LH e NH (1ºb); Construir frases (2ºb); Singular e plural (2ºb); Masculino e feminino (2ºb); M antes de P e B (3ºb) |
| 3º | Concordância nominal (1ºb); Substantivos (1ºb); Adjetivos (1ºb); Artigos (2ºb); Sílaba tônica (2ºb); Regularidades ortográficas (3ºb); Ordem dos fatos (3ºb); Pontuação (4ºb) |
| 4º | Sentido da palavra no contexto (1ºb); Aumentativo e diminutivo (1ºb); Inferir informação implícita (2ºb); Gêneros textuais (2ºb); Passado, presente e futuro (3ºb); Palavras de ligação (3ºb); Sinônimos e antônimos (4ºb) |
| 5º | Ideia principal (1ºb); Pronomes (1ºb); Acentuação gráfica (2ºb); Palavras parecidas (3ºb) |
| 6º | Sujeito e predicado (1ºb); Concordância do verbo (2ºb); Sentido figurado (2ºb); Elementos da narrativa (3ºb); Prefixos e sufixos (4ºb) |
| 7º | Advérbios (1ºb); Preposições e contrações (1ºb); Fato e opinião (2ºb); Parágrafo e tópico frasal (3ºb); Formal e informal (3ºb) |
| 8º | Complementos do verbo (1ºb); Conjunções (1ºb); Período simples e composto (2ºb); Texto argumentativo (3ºb); Ironia e humor (4ºb) |
| 9º | Regência verbal (1ºb); Crase (1ºb); Vírgula (2ºb); Voz ativa e passiva (2ºb); Coesão textual (3ºb) |

Total: 52 habilidades de Português (40 novas + 12 anteriores), todas com mini-aula; 51 com gerador de variantes (só “Construir frases” usa itens fixos).

## Lacunas conhecidas (não prometer cobertura total)
- **Produção de texto** (escrever redação, resumo, carta) e **oralidade**: sem avaliação automática (exige correção humana ou IA com revisão). Hoje só há reconhecimento e escolha.
- **Literatura e obras** (leitura de livros inteiros, poesia em profundidade), **gêneros digitais**, **semântica avançada**: não cobertos.
- A profundidade por ano é de **4 a 8 habilidades**; um ano letivo real tem mais tópicos e mais exercícios por tópico. É uma base para validar o formato, não o currículo completo.
- Aulas são texto curto: sem vídeo, sem áudio gravado (a leitura em voz alta usa a voz do aparelho).
- "Consolidada" pode vir também de **inferência do diagnóstico** (habilidades abaixo das que o aluno domina), e não só de atividades próprias.

## Aulas v2 (bloco 1º–3º ano — feito)
As 26 habilidades de Português do 1º ao 3º ano seguem o formato novo (para que serve, passo a passo, exemplos resolvidos, erros comuns). 5 habilidades novas no bloco: maiúsculas, tipos de frase, título e assunto, dicionário, fábulas. Aulas do 1º ano têm narração gravada. Blocos 4º–7º e 8º–9º ainda no formato curto (v1).
