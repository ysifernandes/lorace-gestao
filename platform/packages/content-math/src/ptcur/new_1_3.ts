import type { PtDef } from './dsl';

const NOL = { title: '', blocks: [] as never[] }; // a aula de cada habilidade nova está em lessons_1_3_*.ts (formato v2)

/** Habilidades NOVAS do bloco 1º–3º ano (Matemática). Rascunho autoral, sem BNCC. */
export const MAT_NEW_1_3: PtDef[] = [
  { subject: 'matematica', id: 'add.make10', year: 1, term: 4, unit: 'Adição e subtração', name: 'Fazer 10 para somar', description: 'Completar 10 para somar mentalmente.', prereqs: ['add.facts'],
    mis: ['make10_slip', 'Não completou o 10', 'Somou sem completar a dezena ou errou quanto falta para 10.', 'Complete a dezena', 'Para somar 9 + 5, pegue 1 do 5 para fazer 10 e sobram 4: 10 + 4 = 14.'],
    q: [
      ['7 + __ = 10', '3', ['2', '4', '17'], '7 e 3 formam 10.'], ['4 + __ = 10', '6', ['5', '7', '14'], '4 e 6 formam 10.'], ['10 + 5 =', '15', ['5', '105', '50'], '10 e mais 5.'],
      ['10 + 8 =', '18', ['80', '108', '8'], '10 e mais 8.'], ['9 + 5: 9 + 1 = 10 e depois mais 4 =', '14', ['13', '15', '95'], '10 + 4.'], ['8 + 6 = 8 + 2 + 4 =', '14', ['16', '12', '86'], '10 + 4.'],
      ['6 + 7 = 6 + 4 + 3 =', '13', ['11', '14', '67'], '10 + 3.'], ['Para somar 8 + 7, completamos 10 com 2. Quanto sobra do 7?', '5', ['2', '7', '9'], '7 − 2 = 5.'], ['5 + 5 + 3 =', '13', ['10', '15', '53'], '5 + 5 = 10; mais 3.'],
    ], lesson: NOL },
  { subject: 'matematica', id: 'meas.calendar', year: 2, term: 1, unit: 'Medidas', name: 'Dias, semanas e meses', description: 'Usar o calendário: dias da semana e meses do ano.', prereqs: ['num.order'],
    mis: ['calendar_order_slip', 'Errou a ordem dos dias ou meses', 'Trocou o dia/mês seguinte pelo anterior.', 'A ordem do calendário', 'Semana: segunda, terça, quarta, quinta, sexta, sábado, domingo. Meses: janeiro, fevereiro, março, abril, maio, junho, julho, agosto, setembro, outubro, novembro, dezembro.'],
    q: [
      ['Quantos dias tem uma semana?', '7', ['5', '6', '10'], 'Segunda a domingo.'], ['Qual dia vem depois da segunda-feira?', 'terça-feira', ['domingo', 'quarta-feira', 'sexta-feira'], 'Segunda, terça…'],
      ['Quantos meses tem um ano?', '12', ['10', '11', '52'], 'De janeiro a dezembro.'], ['Qual é o primeiro mês do ano?', 'janeiro', ['março', 'dezembro', 'fevereiro'], 'O ano começa em janeiro.'],
      ['Qual mês vem depois de março?', 'abril', ['fevereiro', 'maio', 'junho'], 'Janeiro, fevereiro, março, abril…'], ['Hoje é quarta-feira. Amanhã é:', 'quinta-feira', ['terça-feira', 'sexta-feira', 'sábado'], 'Depois da quarta vem a quinta.'],
      ['Hoje é sexta-feira. Ontem foi:', 'quinta-feira', ['sábado', 'quarta-feira', 'domingo'], 'Antes da sexta vem a quinta.'], ['Quantos dias tem fevereiro em um ano comum?', '28', ['30', '31', '29'], 'Fevereiro é o mês mais curto.'],
      ['Aproximadamente, quantas semanas tem um mês?', '4', ['2', '7', '12'], '4 × 7 = 28 dias, perto de 30.'],
    ], lesson: NOL },
  { subject: 'matematica', id: 'meas.clock', year: 2, term: 2, unit: 'Medidas', name: 'Ler as horas no relógio', description: 'Ler horas inteiras e meias horas.', prereqs: ['num.order'],
    mis: ['clock_hands_swap', 'Trocou o ponteiro das horas pelo dos minutos', 'Leu o ponteiro grande como se fosse o das horas.', 'Ponteiro pequeno = horas', 'O ponteiro PEQUENO mostra as horas; o GRANDE mostra os minutos. Grande no 12: hora certa. Grande no 6: meia hora (30 minutos).'],
    q: [
      ['Qual ponteiro mostra as horas?', 'o pequeno', ['o grande', 'os dois', 'nenhum'], 'O pequeno aponta a hora.'], ['Ponteiro pequeno no 3 e grande no 12. São:', '3 horas', ['12 horas', '3 e meia', '6 horas'], 'Grande no 12 = hora certa.'],
      ['Ponteiro pequeno no 7 e grande no 12. São:', '7 horas', ['12 horas', '7 e meia', '1 hora'], 'Hora certa.'], ['Quantos minutos tem 1 hora?', '60', ['100', '30', '12'], '1 h = 60 min.'],
      ['Meia hora tem:', '30 minutos', ['15 minutos', '60 minutos', '12 minutos'], '60 ÷ 2.'], ['Ponteiro grande no 6 e pequeno entre o 4 e o 5. São:', '4 e meia (4h30)', ['6 horas', '5 horas', '4 horas'], 'Grande no 6 = 30 minutos.'],
      ['Às 9h30, o ponteiro grande está no:', '6', ['9', '3', '12'], '30 minutos = número 6.'], ['No relógio digital, 08:15 significa:', '8 horas e 15 minutos', ['15 horas e 8 minutos', '8 e 15 horas', '8h e 5 min'], 'Horas : minutos.'],
      ['Quantas horas tem um dia?', '24', ['12', '60', '7'], 'Um dia inteiro tem 24 horas.'],
    ], lesson: NOL },
  { subject: 'matematica', id: 'mul.groups', year: 2, term: 4, unit: 'Multiplicação e divisão', name: 'Grupos iguais (ideia de multiplicar)', description: 'Entender a multiplicação como grupos iguais.', prereqs: ['add.facts', 'num.evenodd'],
    mis: ['groups_add_not_mult', 'Somou em vez de contar grupos iguais', 'Somou o número de grupos com o de objetos.', 'Grupos iguais', '3 grupos de 2 = 2 + 2 + 2 = 6. Escrevemos 3 × 2 = 6 (“três vezes dois”).'],
    q: [
      ['3 grupos de 2 bolinhas. Quantas bolinhas ao todo?', '6', ['5', '23', '8'], '2 + 2 + 2.'], ['4 grupos de 3 =', '12', ['7', '34', '10'], '3 + 3 + 3 + 3.'], ['2 + 2 + 2 + 2 =', '8', ['6', '22', '4'], '4 grupos de 2.'],
      ['5 × 2 =', '10', ['7', '25', '12'], '5 grupos de 2.'], ['3 vezes 3 =', '9', ['6', '33', '12'], '3 + 3 + 3.'], ['5 + 5 + 5 pode ser escrito como:', '3 × 5', ['5 × 5', '3 + 5', '5 + 3'], '3 grupos de 5.'],
      ['2 pacotes com 5 balas cada. Total de balas:', '10', ['7', '25', '52'], '5 + 5.'], ['Qual conta mostra 4 grupos de 5?', '4 × 5', ['4 + 5', '5 − 4', '4 ÷ 5'], '4 vezes 5.'], ['6 × 1 =', '6', ['1', '7', '61'], '6 grupos de 1.'],
    ], lesson: NOL },
  { subject: 'matematica', id: 'div.share', year: 2, term: 4, unit: 'Multiplicação e divisão', name: 'Repartir igualmente', description: 'Entender a divisão como repartir em partes iguais.', prereqs: ['mul.groups'],
    mis: ['share_wrong_op', 'Usou a operação errada ao repartir', 'Somou ou subtraiu em vez de repartir em partes iguais.', 'Repartir é dividir', 'Repartir 6 balas entre 2 crianças: 6 ÷ 2 = 3 para cada. Conferimos com a multiplicação: 2 × 3 = 6.'],
    q: [
      ['Repartir 6 balas entre 2 crianças igualmente. Cada uma recebe:', '3', ['2', '4', '12'], '6 ÷ 2.'], ['8 ÷ 2 =', '4', ['6', '10', '16'], '2 × 4 = 8.'], ['10 ÷ 5 =', '2', ['5', '15', '50'], '5 × 2 = 10.'],
      ['Reparta 12 em 3 grupos iguais. Cada grupo tem:', '4', ['3', '9', '36'], '12 ÷ 3.'], ['9 ÷ 3 =', '3', ['6', '12', '27'], '3 × 3 = 9.'], ['Quantos grupos de 2 há em 8?', '4', ['6', '16', '10'], '8 ÷ 2.'],
      ['15 ÷ 3 =', '5', ['12', '18', '45'], '3 × 5 = 15.'], ['Se 3 × 4 = 12, então 12 ÷ 3 =', '4', ['9', '15', '36'], 'A divisão desfaz a multiplicação.'], ['Dividir 7 por 2 deixa:', 'resto 1', ['sem resto', 'resto 2', 'resto 3'], '2 × 3 = 6 e sobra 1.'],
    ], lesson: NOL },
  { subject: 'matematica', id: 'frac.half', year: 3, term: 3, unit: 'Frações', name: 'Metade, terça e quarta parte', description: 'Reconhecer metade, um terço e um quarto de quantidades.', prereqs: ['div.share', 'num.compare'],
    mis: ['half_wrong_split', 'Dividiu em partes diferentes de 2, 3 ou 4', 'Trocou metade (÷2), terça (÷3) e quarta parte (÷4).', 'Partes iguais', 'Metade = dividir por 2. Um terço = dividir por 3. Um quarto = dividir por 4. Metade de 10 é 5; um quarto de 8 é 2.'],
    q: [
      ['Metade de 10 é:', '5', ['2', '20', '10'], '10 ÷ 2.'], ['Metade de 8 é:', '4', ['2', '16', '6'], '8 ÷ 2.'], ['A metade pode ser escrita como:', '1/2', ['2/1', '1/4', '1/3'], 'Uma de duas partes.'],
      ['Um terço de 9 é:', '3', ['6', '27', '1'], '9 ÷ 3.'], ['Um quarto de 8 é:', '2', ['4', '32', '1'], '8 ÷ 4.'], ['Dividindo uma pizza em 4 partes iguais, cada parte é:', '1/4', ['1/2', '1/3', '4/1'], 'Uma de quatro.'],
      ['Qual é maior: 1/2 ou 1/4 de uma pizza?', '1/2', ['1/4', 'são iguais', 'não dá para saber'], 'Menos partes, partes maiores.'], ['Metade de 20 é:', '10', ['5', '40', '2'], '20 ÷ 2.'], ['Dois quartos de uma pizza equivalem a:', 'metade (1/2)', ['um quarto', 'três quartos', 'a pizza inteira'], '2/4 = 1/2.'],
    ], lesson: NOL },
  { subject: 'matematica', id: 'geo.symmetry', year: 3, term: 4, unit: 'Geometria', name: 'Simetria', description: 'Reconhecer figuras simétricas e eixos de simetria.', prereqs: ['geo.shapes'],
    mis: ['symmetry_axis_count', 'Errou o número de eixos de simetria', 'Contou eixos a mais ou a menos.', 'Dobre ao meio', 'Uma figura é simétrica se, dobrando-a numa linha (eixo), as duas metades coincidem. Quadrado: 4 eixos. Retângulo: 2. Triângulo equilátero: 3. Círculo: infinitos.'],
    q: [
      ['Uma figura é simétrica quando:', 'uma metade é igual à outra, como no espelho', ['tem muitas cores', 'é grande', 'tem 4 lados'], 'Simetria = metades iguais.'], ['Qual letra é simétrica (dobrando ao meio na vertical)?', 'A', ['F', 'R', 'G'], 'As duas metades do A são iguais.'],
      ['Quantos eixos de simetria tem um quadrado?', '4', ['1', '2', '8'], 'Duas diagonais, uma vertical e uma horizontal.'], ['Quantos eixos de simetria tem um retângulo (que não é quadrado)?', '2', ['4', '1', '0'], 'Vertical e horizontal.'],
      ['Quantos eixos de simetria tem um triângulo equilátero?', '3', ['1', '2', '6'], 'Um por vértice.'], ['O eixo de simetria é:', 'a linha que divide a figura em duas partes iguais', ['o contorno', 'o centro', 'um ângulo'], 'É a “linha da dobra”.'],
      ['Qual palavra é simétrica na vertical?', 'OVO', ['AVE', 'BOLA', 'CASA'], 'O, V e O são simétricos.'], ['Uma borboleta de asas abertas tem simetria:', 'sim, com eixo no meio do corpo', ['não tem', 'só a cabeça', 'só as asas'], 'As asas são iguais.'],
      ['Qual forma tem infinitos eixos de simetria?', 'círculo', ['quadrado', 'triângulo', 'retângulo'], 'Qualquer diâmetro divide o círculo ao meio.'],
    ], lesson: NOL },
];

/** Habilidades NOVAS do bloco 1º–3º ano (Português). */
export const PT_NEW_1_3: PtDef[] = [
  { id: 'pt.case', year: 1, term: 3, unit: 'Ortografia', name: 'Letra maiúscula e minúscula', description: 'Usar maiúsculas em nomes e no início das frases.', prereqs: ['pt.alpha.order'],
    mis: ['pt_case_confuse', 'Errou maiúscula ou minúscula', 'Usou letra minúscula em nome próprio ou início de frase (ou maiúscula no meio da palavra).', 'Quando usar maiúscula', 'Usamos letra maiúscula no começo da frase e nos nomes de pessoas, lugares e animais de estimação: Ana, Brasil, Rex.'],
    q: [
      ['Nome de pessoa começa com letra:', 'maiúscula', ['minúscula', 'vermelha', 'pequena'], 'Ana, Pedro, Maria.'], ['O começo de uma frase se escreve com letra:', 'maiúscula', ['minúscula', 'pequena', 'colorida'], 'Toda frase começa com maiúscula.'],
      ['Qual frase está certa?', 'Ana comeu pão.', ['ana comeu pão.', 'Ana Comeu Pão.', 'ana COMEU pão.'], 'Maiúscula só em Ana e no começo.'], ['Qual nome está escrito certo?', 'Pedro', ['pedro', 'pEdro', 'pedRo'], 'Só a primeira letra é maiúscula.'],
      ['Qual é a letra minúscula de “B”?', 'b', ['d', 'p', 'B'], 'B maiúsculo = b minúsculo.'], ['Qual é a letra maiúscula de “m”?', 'M', ['N', 'm', 'W'], 'm minúsculo = M maiúsculo.'],
      ['Nomes de cidades começam com letra:', 'maiúscula', ['minúscula', 'pequena', 'sublinhada'], 'Recife, Manaus, Belém.'], ['Qual frase está certa?', 'O Brasil é grande.', ['o brasil é grande.', 'O brasil é grande.', 'o Brasil é grande.'], 'Começo da frase e nome do país.'],
      ['Depois de um ponto final, a nova frase começa com letra:', 'maiúscula', ['minúscula', 'pequena', 'colorida'], 'Cada frase nova começa com maiúscula.'],
    ], lesson: NOL },
  { id: 'pt.sentence.type', year: 2, term: 3, unit: 'Gramática', name: 'Tipos de frase', description: 'Distinguir afirmação, pergunta, exclamação e ordem.', prereqs: ['pt.write.sentence'],
    mis: ['pt_sentence_type_confuse', 'Confundiu o tipo de frase', 'Trocou pergunta, afirmação, exclamação e ordem.', 'Cada frase tem uma intenção', 'Afirmação conta algo (.). Pergunta quer saber (?). Exclamação mostra emoção (!). Ordem pede que alguém faça algo (. ou !).'],
    q: [
      ['Qual frase é uma PERGUNTA?', 'Onde está o gato?', ['O gato dorme.', 'Que gato lindo!', 'Venha aqui.'], 'Quer saber algo.'], ['Qual é uma AFIRMAÇÃO?', 'Eu gosto de bolo.', ['Você gosta de bolo?', 'Que bolo gostoso!', 'Compre um bolo.'], 'Conta uma informação.'],
      ['Qual frase mostra surpresa ou admiração?', 'Que dia lindo!', ['Que dia é hoje?', 'O dia está lindo.', 'Abra a janela.'], 'Emoção: exclamação.'], ['Qual frase é uma ORDEM?', 'Feche a porta.', ['A porta está fechada.', 'Quem fechou a porta?', 'Que porta bonita!'], 'Pede que alguém faça algo.'],
      ['No fim de uma pergunta usamos:', '?', ['.', '!', ','], 'Ponto de interrogação.'], ['No fim de uma afirmação usamos:', '.', ['?', '!', ':'], 'Ponto final.'], ['Qual sinal mostra emoção?', '!', ['.', '?', ','], 'Ponto de exclamação.'],
      ['Qual frase tem o sinal certo?', 'Como você se chama?', ['Como você se chama.', 'Como você se chama!', 'Como você se chama,'], 'É uma pergunta.'], ['A frase “Quem fez isso?” é:', 'interrogativa', ['afirmativa', 'exclamativa', 'imperativa'], 'Faz uma pergunta.'],
    ], lesson: NOL },
  { id: 'pt.title.theme', year: 2, term: 4, unit: 'Leitura', name: 'Título e assunto', description: 'Escolher o título e identificar o assunto de um texto curto.', prereqs: ['pt.read.sentence', 'pt.read.literal'],
    mis: ['pt_title_mismatch', 'Escolheu título que não combina com o texto', 'Pegou uma palavra solta do texto em vez da ideia do texto todo.', 'O título resume o texto', 'O título dá uma ideia do que o texto todo conta. Leia o texto e pergunte: de quem ou de quê ele fala do começo ao fim?'],
    q: [
      ['Qual é o melhor título?', 'O cachorro brincalhão', ['A chuva forte', 'Receita de bolo', 'A viagem de avião'], 'O texto fala do cachorro.', undefined, 'O cachorro corre no parque. Ele pula e brinca com a bola.'],
      ['Qual é o assunto?', 'Como fazer um bolo', ['Um passeio ao parque', 'Animais da fazenda', 'A lua cheia'], 'Fala de ingredientes de bolo.', undefined, 'Para fazer um bolo, misture os ovos, o açúcar e a farinha.'],
      ['Qual é o melhor título?', 'A lua', ['O sol', 'O mar', 'A escola'], 'Todo o texto fala da lua.', undefined, 'A lua aparece à noite. Ela muda de forma ao longo do mês.'],
      ['Sobre quem o texto fala?', 'Lia', ['O livro', 'A escola', 'Todos os dias'], 'A personagem é a Lia.', undefined, 'Lia gosta de ler. Todos os dias ela lê um livro novo.'],
      ['Qual é o melhor título?', 'A abelha faz mel', ['O cachorro dorme', 'A chuva cai', 'O peixe nada'], 'O texto conta isso.', undefined, 'A abelha faz mel. Ela voa de flor em flor.'],
      ['Qual é o melhor título?', 'O gato dorme', ['O cão corre', 'O sofá novo', 'A hora do lanche'], 'O texto conta que o gato dorme.', undefined, 'O gato dorme no sofá. Ele ronca baixinho.'],
      ['Qual é o melhor título?', 'Dia de praia', ['Inverno frio', 'A escola nova', 'Receita de sopa'], 'Verão, calor e praia.', undefined, 'No verão faz calor. As crianças vão à praia.'],
      ['Um título deve:', 'dar uma ideia do texto', ['ser bem longo', 'repetir o texto todo', 'não ter relação com o texto'], 'Ele resume o assunto.'],
      ['O título costuma ficar:', 'antes do texto', ['no meio do texto', 'depois do texto', 'escondido'], 'É a primeira coisa que lemos.'],
    ], lesson: NOL },
  { id: 'pt.dictionary', year: 3, term: 2, unit: 'Léxico', name: 'Usar o dicionário', description: 'Procurar palavras e entender como o dicionário se organiza.', prereqs: ['pt.alpha.order'],
    mis: ['pt_dictionary_order', 'Errou a ordem do dicionário', 'Olhou só a primeira letra ou ordenou pelo tamanho da palavra.', 'Ordem alfabética completa', 'No dicionário, as palavras seguem a ordem alfabética. Se a primeira letra é igual, compare a segunda; depois a terceira. As palavras do dicionário se chamam verbetes.'],
    q: [
      ['Em um dicionário, as palavras estão em ordem:', 'alfabética', ['de tamanho', 'de cor', 'de importância'], 'A, B, C…'], ['Qual palavra aparece primeiro no dicionário?', 'abelha', ['bola', 'casa', 'dado'], 'A vem antes de B, C e D.'],
      ['Qual palavra aparece primeiro?', 'camelo', ['casa', 'cavalo', 'cobra'], 'Todas começam com C; segunda letra A; terceira: M vem antes de S e V.'], ['Qual vem DEPOIS de “gato” no dicionário?', 'girafa', ['galo', 'garfo', 'gaiola'], 'GA vem antes de GI.'],
      ['Para saber o significado de uma palavra procuramos no:', 'dicionário', ['mapa', 'calendário', 'caderno de desenho'], 'O dicionário explica as palavras.'], ['As palavras de um dicionário são chamadas de:', 'verbetes', ['capítulos', 'parágrafos', 'versos'], 'Cada palavra é um verbete.'],
      ['Para achar “mesa”, usamos a página da letra:', 'M', ['A', 'S', 'E'], 'A primeira letra define a seção.'], ['Qual lista está em ordem alfabética?', 'banana, laranja, uva', ['uva, banana, laranja', 'laranja, banana, uva', 'banana, uva, laranja'], 'B, L, U.'],
      ['Qual vem primeiro: “pato” ou “pão”?', 'pão', ['pato', 'empatam', 'não dá para saber'], 'PA igual; depois O vem antes de T.'],
    ], lesson: NOL },
  { id: 'pt.fable', year: 3, term: 4, unit: 'Leitura', name: 'Fábulas e moral da história', description: 'Entender personagens, fatos e a moral de uma fábula.', prereqs: ['pt.story.order'],
    mis: ['pt_fable_moral', 'Confundiu o fato com a moral da história', 'Respondeu o que aconteceu em vez do ensinamento.', 'Moral é o ensinamento', 'Fábula é uma história curta, geralmente com animais que agem como pessoas. A moral é o ensinamento que ela deixa (“Devagar e sempre se chega longe”).'],
    q: [
      ['Quem é a personagem principal?', 'a raposa', ['o cachorro', 'a galinha', 'o menino'], 'A história é sobre a raposa.', undefined, 'A raposa viu um cacho de uvas bem alto. Pulou, pulou e não alcançou. Foi embora dizendo: “Essas uvas estão verdes mesmo!”'],
      ['Por que a raposa foi embora?', 'Porque não alcançou as uvas', ['Porque as uvas eram azedas de verdade', 'Porque o dono chegou', 'Porque estava com sono'], 'Ela pulou e não conseguiu.', undefined, 'A raposa viu um cacho de uvas bem alto. Pulou, pulou e não alcançou. Foi embora dizendo: “Essas uvas estão verdes mesmo!”'],
      ['O que a raposa disse para esconder que não conseguiu?', 'Que as uvas estavam verdes', ['Pediu ajuda', 'Chorou', 'Comeu outra fruta'], 'Foi a desculpa dela.', undefined, 'A raposa viu um cacho de uvas bem alto. Pulou, pulou e não alcançou. Foi embora dizendo: “Essas uvas estão verdes mesmo!”'],
      ['Quem ganhou a corrida?', 'a tartaruga', ['a lebre', 'as duas', 'ninguém'], 'A tartaruga seguiu e ganhou.', undefined, 'A tartaruga e a lebre fizeram uma corrida. A lebre correu e foi dormir. A tartaruga seguiu devagar e ganhou.'],
      ['Por que a lebre perdeu?', 'Porque parou para dormir', ['Porque era lenta', 'Porque caiu', 'Porque não sabia correr'], 'Ela dormiu na corrida.', undefined, 'A tartaruga e a lebre fizeram uma corrida. A lebre correu e foi dormir. A tartaruga seguiu devagar e ganhou.'],
      ['Qual é a moral dessa história?', 'Devagar e sempre se chega longe', ['Dormir é bom', 'Lebres correm mais', 'Corridas são ruins'], 'O ensinamento é persistir.', undefined, 'A tartaruga e a lebre fizeram uma corrida. A lebre correu e foi dormir. A tartaruga seguiu devagar e ganhou.'],
      ['Qual é a moral da história?', 'É preciso se preparar para o futuro', ['Cantar é errado', 'Formigas são cruéis', 'O inverno é ruim'], 'A formiga se preparou; a cigarra não.', undefined, 'A cigarra cantou o verão inteiro. A formiga guardou comida. No inverno, a cigarra passou fome.'],
      ['Uma fábula costuma ter animais que:', 'agem como pessoas', ['não falam', 'são só desenhos', 'vivem na água'], 'Eles falam e pensam como gente.'],
      ['A “moral” de uma fábula é:', 'o ensinamento da história', ['o nome do autor', 'o final feliz', 'o título'], 'É a lição.'],
    ], lesson: NOL },
];
