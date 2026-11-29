# Currículo de Matemática — 1º ao 9º ano (RASCUNHO)

**Status:** implementado e testado tecnicamente; **conteúdo em rascunho autoral, sem revisão pedagógica profissional e SEM códigos BNCC** (`bnccCode: null`). Não é currículo oficial. Mesmo fluxo do Português (ver CURRICULO_PORTUGUES.md): diagnóstico → trilha do ano → mini-aula → "tente você" → prática focada com variantes novas → avanço automático.

## Como funciona
- Cada habilidade tem **ano (1–9) e bimestre**, mini-aula (explicação, regra, exemplo/dica) e gerador de atividades (variantes novas a cada prática).
- As habilidades antigas (cálculo gerado por código) ganharam ano/bimestre e aula; **29 habilidades novas** (tabelas de perguntas) cobrem lacunas: valor posicional, medidas, geometria, estatística, probabilidade, álgebra.
- **Diagnóstico**: mira as habilidades do **ano do aluno e do anterior** (o que está abaixo é inferido pelos pré-requisitos; o que está acima vem pela trilha). Teto de 30 itens por matéria. Limitação: lacunas em anos mais antigos só aparecem se uma habilidade da janela depender delas ou se o aluno praticar a trilha daquele ano (o responsável pode escolher o ano).

## Trilha por ano (habilidade — bimestre)
| Ano | Habilidades |
|---|---|
| 1º | Contar objetos (1ºb); Comparar quantidades (maior/menor) (1ºb); Posição e direção (1ºb); Antes, depois e entre (2ºb); Formas geométricas planas (2ºb); Dezenas e unidades (2ºb); Adição: fatos básicos (3ºb); Padrões e sequências (3ºb); Comparar tamanhos (3ºb); Subtração: fatos básicos (4ºb) |
| 2º | Centenas, dezenas e unidades (1ºb); Adição com reagrupamento (2ºb); Dinheiro e troco (3ºb); Par e ímpar (3ºb); Interpretar problemas (4ºb); Sólidos geométricos (4ºb) |
| 3º | Subtração com reagrupamento (1ºb); Multiplicação: tabuada (2ºb); Ler tabelas e gráficos (2ºb); Comprimento: metro e quilômetro (3ºb); Tempo: horas e minutos (4ºb); Massa: grama e quilograma (4ºb) |
| 4º | Multiplicação com vários algarismos (1ºb); Divisão exata (1ºb); Números até 100 000 (1ºb); Identificar fração (2ºb); Representar fração visualmente (3ºb); Ângulos (3ºb); Problemas de duas etapas (4ºb); Perímetro (4ºb); Chance e acaso (4ºb) |
| 5º | Divisão com resto (1ºb); Divisores e múltiplos (1ºb); Ordem das operações (1ºb); Comparar frações (2ºb); Frações equivalentes (2ºb); Adição de frações (mesmo denominador) (3ºb); Comparar decimais (3ºb); Décimos e centésimos (3ºb); Frações em situações reais (4ºb); Área (4ºb); Capacidade: litro e mililitro (4ºb) |
| 6º | Simplificar frações (1ºb); MMC e MDC (1ºb); Adição de frações (denominadores diferentes) (2ºb); Adicionar decimais (2ºb); Potências (2ºb); Porcentagem de um valor (3ºb); Triângulos e ângulos (3ºb) |
| 7º | Números negativos (1ºb); Expressões algébricas (1ºb); Desconto e acréscimo (2ºb); Média aritmética (3ºb); Probabilidade simples (3ºb); Razão e proporção (4ºb); Círculo e circunferência (4ºb) |
| 8º | Equação do 1º grau (1ºb); Propriedade distributiva (1ºb); Raiz quadrada (2ºb); Volume de prismas (3ºb); Juros simples (4ºb) |
| 9º | Teorema de Pitágoras (1ºb); Equação do 2º grau (2ºb); Função do 1º grau (3ºb); Semelhança de figuras (4ºb); Notação científica (4ºb) |

Total: 66 habilidades de Matemática, todas com mini-aula e gerador.

## Lacunas conhecidas
- Profundidade de **5 a 11 habilidades por ano**, com 8–10 perguntas cadastradas nas novas (as antigas geram números aleatórios, com 6 níveis). Um ano letivo real tem mais tópicos e mais exercícios.
- Sem demonstrações, gráficos desenhados (as tabelas/gráficos são descritos em texto), geometria dinâmica nem problemas abertos com resposta escrita.
- Álgebra e funções do 8º–9º ano estão no básico (sem sistemas, fatoração, trigonometria, estatística avançada).
- Aulas são texto curto, sem vídeo e sem áudio gravado.

## Aulas v2 (bloco 1º–3º ano — feito)
As 29 habilidades de Matemática do 1º ao 3º ano seguem o formato novo: *Para que serve* → explicação (com figura quando faz sentido) → regra ou passo a passo → *exemplos resolvidos* → *erros comuns* (equívoco e jeito certo) → dica → "tente você". Aulas do 1º ano têm narração gravada. Blocos 4º–7º e 8º–9º ainda estão no formato curto (v1).
