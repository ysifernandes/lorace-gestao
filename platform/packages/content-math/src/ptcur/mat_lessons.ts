import type { Lesson } from '../types';

/** Ano/bimestre das habilidades de Matemática geradas por cálculo (as novas trazem year/term na própria definição). */
export const MAT_YEAR_TERM: Record<string, [number, number]> = {
  'num.count': [1, 1], 'num.compare': [1, 1], 'num.order': [1, 2], 'geo.shapes': [1, 2], 'pat.seq': [1, 3], 'add.facts': [1, 3], 'sub.facts': [1, 4],
  'add.carry': [2, 2], 'meas.money': [2, 3], 'prob.interpret': [2, 4],
  'sub.borrow': [3, 1], 'mul.facts': [3, 2], 'meas.time': [3, 4],
  'div.facts': [4, 1], 'mul.multi': [4, 1], 'frac.id': [4, 2], 'frac.visual': [4, 3], 'geo.perim': [4, 4], 'prob.multi': [4, 4],
  'factors': [5, 1], 'div.algorithm': [5, 1], 'frac.compare': [5, 2], 'frac.equiv': [5, 2], 'frac.add.same': [5, 3], 'dec.compare': [5, 3], 'geo.area': [5, 4], 'prob.frac': [5, 4],
  'frac.simplify': [6, 1], 'frac.add.diff': [6, 2], 'dec.add': [6, 2], 'perc.of': [6, 3],
  'int.neg': [7, 1], 'perc.change': [7, 2], 'data.mean': [7, 3], 'ratio.prop': [7, 4],
  'alg.eq1': [8, 1], 'fin.interest': [8, 4],
};

const L = (skillId: string, title: string, blocks: Lesson['blocks']): Lesson => ({ skillId, title, blocks });
const T = (...body: string[]) => ({ t: 'text' as const, body });
const R = (title: string, ...body: string[]) => ({ t: 'rule' as const, title, body });
const E = (...body: string[]) => ({ t: 'example' as const, title: 'Exemplo', body });
const D = (...body: string[]) => ({ t: 'tip' as const, title: 'Dica', body });

export const MAT_LEGACY_LESSONS: Lesson[] = [
  L('num.count', 'Contar objetos', [T('Para contar, toque em cada objeto uma única vez e diga um número para cada toque.'), R('Regra', 'O último número que você falou é a quantidade total.'), D('Conte devagar e sempre na mesma ordem para não pular nem repetir.')]),
  L('num.compare', 'Maior e menor', [T('Comparar números é descobrir qual tem mais ou menos.'), R('Regra', 'Maior é o que tem mais; menor é o que tem menos. Leia o que a pergunta pede.'), E('7 é maior que 4, e 4 é menor que 7.')]),
  L('num.order', 'Antes, depois e entre', [T('Os números seguem uma fila.'), R('Regra', 'Depois é um passo para frente (+1); antes é um passo para trás (−1); entre fica no meio de dois.'), E('Depois do 6 vem o 7; antes do 6 vem o 5; entre 5 e 7 está o 6.')]),
  L('geo.shapes', 'Formas geométricas', [T('As figuras planas se reconhecem pelos lados e cantos.'), R('Formas', 'Círculo: redondo, sem cantos · Triângulo: 3 lados · Quadrado: 4 lados iguais · Retângulo: 4 lados, dois a dois iguais.'), D('Passe o dedo em cada lado para contar sem repetir.')]),
  L('pat.seq', 'Padrões e sequências', [T('Padrão é algo que se repete de forma previsível.'), R('Como descobrir', 'Ache a parte que se repete (ou o “pulo” entre os números) e continue.'), E('2, 4, 6, 8… sobe de 2 em 2, então o próximo é 10.')]),
  L('add.facts', 'Somar pequenos números', [T('Somar é juntar quantidades.'), R('Estratégias', 'Conte a partir do maior número; use os dedos ou desenhos; use “fazer 10”: 8 + 5 = 8 + 2 + 3 = 13.'), D('Somar na ordem que for mais fácil não muda o resultado: 3 + 9 = 9 + 3.')]),
  L('sub.facts', 'Subtrair pequenos números', [T('Subtrair é tirar ou comparar quantidades.'), R('Relação com a soma', 'Se 5 + 3 = 8, então 8 − 3 = 5 e 8 − 5 = 3.'), D('Conte para trás ou pense “quanto falta para chegar”.')]),
  L('add.carry', 'Soma com reagrupamento', [T('Quando a soma de uma casa passa de 9, “levamos” o excedente para a casa seguinte.'), R('Passo a passo', 'Some unidades; se der 10 ou mais, escreva a unidade e leve a dezena. Depois some dezenas, e assim por diante.'), E('27 + 38: 7 + 8 = 15 (escreve 5, leva 1); 2 + 3 + 1 = 6 → 65.')]),
  L('sub.borrow', 'Subtração com reagrupamento', [T('Quando o número de cima é menor que o de baixo numa casa, pedimos 1 dezena emprestada à casa vizinha.'), R('Passo a passo', 'A dezena emprestada vira 10 unidades; a casa vizinha fica com 1 a menos. Depois subtraia.'), E('52 − 27: 12 − 7 = 5; 4 − 2 = 2 → 25.')]),
  L('mul.facts', 'Tabuada', [T('Multiplicar é somar parcelas iguais.'), R('Ideia', '3 × 4 = 4 + 4 + 4 = 12 (três grupos de quatro).'), D('A ordem não muda o produto: 3 × 4 = 4 × 3. Aprenda a tabuada por padrões (o dobro, o triplo).')]),
  L('mul.multi', 'Multiplicar números maiores', [T('Multiplicamos casa por casa, começando pelas unidades.'), R('Passo a passo', 'Multiplique pelas unidades; depois pelas dezenas (deslocando uma casa); some os resultados.'), E('23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92.')]),
  L('div.facts', 'Divisão exata', [T('Dividir é repartir em partes iguais ou ver quantas vezes cabe.'), R('Relação com a multiplicação', 'Se 3 × 4 = 12, então 12 ÷ 3 = 4 e 12 ÷ 4 = 3.'), D('Pense: “que número vezes o divisor dá o dividendo?”.')]),
  L('div.algorithm', 'Divisão com resto', [T('Nem toda divisão é exata: pode sobrar um resto.'), R('Regra', 'Dividendo = divisor × quociente + resto, e o resto é sempre menor que o divisor.'), E('17 ÷ 5 = 3 e sobram 2, pois 5 × 3 + 2 = 17.')]),
  L('factors', 'Divisores e múltiplos', [T('Divisores dividem um número sem deixar resto; múltiplos são os resultados da tabuada dele.'), R('Exemplos', 'Divisores de 12: 1, 2, 3, 4, 6, 12. Múltiplos de 3: 3, 6, 9, 12…'), D('Todo número é múltiplo de si mesmo e de 1 é divisor.')]),
  L('frac.id', 'O que é uma fração', [T('Fração representa partes iguais de um inteiro.'), R('Leitura', 'Denominador (embaixo): em quantas partes iguais o todo foi dividido. Numerador (em cima): quantas partes foram tomadas.'), E('3/4 de uma pizza: dividida em 4 partes iguais, tomamos 3.')]),
  L('frac.visual', 'Frações em figuras', [T('Podemos desenhar frações em barras, círculos e retas.'), R('Como fazer', 'Divida em partes iguais (denominador) e pinte as partes pedidas (numerador).'), D('Partes de tamanhos diferentes não formam uma fração.')]),
  L('frac.compare', 'Comparar frações', [T('Para comparar frações, pense no tamanho das partes.'), R('Regras', 'Mesmo denominador: maior numerador, maior fração. Mesmo numerador: maior denominador, MENOR fração (fatias menores).'), E('1/2 > 1/4, porque meia pizza é mais que um quarto.')]),
  L('frac.equiv', 'Frações equivalentes', [T('Frações diferentes podem representar a mesma quantidade.'), R('Regra', 'Multiplique (ou divida) o numerador e o denominador pelo mesmo número.'), E('1/2 = 2/4 = 3/6.')]),
  L('frac.simplify', 'Simplificar frações', [T('Simplificar é escrever a mesma fração com números menores.'), R('Regra', 'Divida numerador e denominador pelo mesmo divisor comum, até não dar mais.'), E('6/8 ÷ 2 = 3/4.')]),
  L('frac.add.same', 'Somar frações de mesmo denominador', [T('Se as partes têm o mesmo tamanho, basta contar as partes.'), R('Regra', 'Some os numeradores e mantenha o denominador.'), E('1/5 + 2/5 = 3/5 (não 3/10!).')]),
  L('frac.add.diff', 'Somar frações de denominadores diferentes', [T('Partes de tamanhos diferentes não se somam direto.'), R('Passo a passo', '1) Ache um denominador comum (MMC). 2) Converta as frações. 3) Some os numeradores. 4) Simplifique.'), E('1/2 + 1/3 = 3/6 + 2/6 = 5/6.')]),
  L('prob.interpret', 'Interpretar problemas', [T('Antes de calcular, entenda a história.'), R('Passo a passo', 'Leia; sublinhe o que a pergunta pede; escolha a operação: juntar → soma, tirar/comparar → subtração, grupos iguais → multiplicação, repartir → divisão.'), D('Palavras como “a mais” nem sempre pedem soma: desenhe a situação.')]),
  L('prob.multi', 'Problemas de duas etapas', [T('Alguns problemas precisam de duas contas em sequência.'), R('Passo a passo', 'Descubra a primeira informação que falta, calcule, e use o resultado na segunda conta.'), E('3 pacotes de 6 balas e dou 5: 3 × 6 = 18; 18 − 5 = 13.')]),
  L('prob.frac', 'Frações no dia a dia', [T('Fração de uma quantidade: divide pelo denominador e multiplica pelo numerador.'), R('Passo a passo', '1/4 de 20: 20 ÷ 4 = 5. 3/4 de 20: 5 × 3 = 15.'), D('Confira: a parte nunca passa do total se a fração for menor que 1.')]),
  L('meas.time', 'Horas e minutos', [T('O tempo é medido em horas e minutos: 1 hora tem 60 minutos.'), R('Regras', '1 h = 60 min · meia hora = 30 min. Ao somar minutos, se passar de 60, vira 1 hora a mais.'), E('15h40 + 1h30: 40 + 30 = 70 min = 1h10; 15 + 1 + 1 = 17 → 17h10.')]),
  L('meas.money', 'Dinheiro e troco', [T('No dinheiro, calculamos totais e troco.'), R('Regras', 'Total: soma (ou multiplicação, se forem iguais). Troco = valor pago − total.'), E('Pagou R$ 20 por 3 picolés de R$ 4: total 12; troco 8.')]),
  L('dec.compare', 'Comparar decimais', [T('Para comparar decimais, compare casa a casa, da esquerda para a direita.'), R('Regra', 'Compare a parte inteira; se igual, os décimos; depois os centésimos. Mais algarismos não significa maior.'), E('0,5 > 0,47, porque 5 décimos é mais que 4 décimos.')]),
  L('dec.add', 'Somar decimais', [T('Alinhamos as vírgulas para somar décimos com décimos e centésimos com centésimos.'), R('Passo a passo', 'Complete com zeros (2,5 = 2,50) e some coluna a coluna, com vírgula embaixo de vírgula.'), E('2,50 + 1,75 = 4,25.')]),
  L('int.neg', 'Números negativos', [T('Números negativos ficam à esquerda do zero na reta numérica.'), R('Regras', 'Quanto mais à esquerda, menor: −7 < −3. Descer 7 a partir de 4 chega a −3.'), E('Temperatura: 4 °C e cai 7 graus → −3 °C.')]),
  L('geo.perim', 'Perímetro', [T('Perímetro é o comprimento do contorno de uma figura.'), R('Regra', 'Some todos os lados. Retângulo: 2 × (comprimento + largura). Quadrado: 4 × lado.'), E('Retângulo 5 × 3: 5 + 3 + 5 + 3 = 16.')]),
  L('geo.area', 'Área', [T('Área é quanto de superfície uma figura cobre, em quadradinhos.'), R('Fórmulas', 'Retângulo: comprimento × largura. Triângulo: base × altura ÷ 2.'), E('Retângulo 6 × 4 = 24 cm².')]),
  L('perc.of', 'Porcentagem de um valor', [T('Porcentagem é “por cem”: 25% = 25/100.'), R('Atalhos', '10% é o valor ÷ 10 · 50% é a metade · 25% é a metade da metade.'), E('15% de 400: 400 ÷ 100 = 4; 4 × 15 = 60.')]),
  L('perc.change', 'Desconto e acréscimo', [T('Desconto diminui o preço; acréscimo aumenta.'), R('Passo a passo', '1) Calcule p% do preço. 2) Desconto: preço − valor; acréscimo: preço + valor.'), E('R$ 80 com 25% de desconto: 25% = 20; preço final 60.')]),
  L('ratio.prop', 'Razão e proporção', [T('Duas grandezas são proporcionais quando crescem na mesma razão.'), R('Regra de três', 'Ache o valor de 1 unidade e multiplique pela quantidade pedida.'), E('3 canetas por R$ 12 → 1 por R$ 4 → 5 por R$ 20.')]),
  L('alg.eq1', 'Equação do 1º grau', [T('Resolver uma equação é achar o valor da letra que a torna verdadeira.'), R('Passo a passo', 'Faça a mesma operação nos dois lados para isolar x: tire o termo somando/subtraindo, depois divida pelo coeficiente.'), E('3x + 5 = 20 → 3x = 15 → x = 5.')]),
  L('data.mean', 'Média aritmética', [T('A média resume um conjunto de valores em um valor “típico”.'), R('Cálculo', 'Média = soma de todos os valores ÷ quantidade de valores.'), E('Notas 6, 8 e 10: soma 24; 24 ÷ 3 = 8.')]),
  L('fin.interest', 'Juros simples', [T('Juros são o valor cobrado (ou ganho) por usar dinheiro durante um tempo.'), R('Fórmula', 'Juros = capital × taxa × tempo. Montante = capital + juros.'), E('R$ 500 a 2% ao mês por 3 meses: 500 × 0,02 × 3 = R$ 30 de juros.')]),
];
