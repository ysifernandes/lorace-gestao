import type { Lesson } from '../types';

/** Ano/bimestre das habilidades de Português criadas antes da trilha anual. */
export const LEGACY_YEAR_TERM: Record<string, [number, number]> = {
  'pt.letter.sound': [1, 1], 'pt.syllable': [1, 2], 'pt.rhyme': [1, 3], 'pt.read.literal': [2, 1], 'pt.write.sentence': [2, 2],
  'pt.gram.agree': [3, 1], 'pt.spell.rules': [3, 3], 'pt.punct': [3, 4], 'pt.vocab.context': [4, 1], 'pt.read.infer': [4, 2], 'pt.verb.tense': [4, 3], 'pt.synonym': [4, 4],
};

const L = (skillId: string, title: string, blocks: Lesson['blocks']): Lesson => ({ skillId, title, blocks });
export const PT_LEGACY_LESSONS: Lesson[] = [
  L('pt.letter.sound', 'Letras e sons', [
    { t: 'text', body: ['Cada letra representa um ou mais sons. Ouvir o primeiro som da palavra ajuda a descobrir com que letra ela começa.'] },
    { t: 'rule', title: 'Sons parecidos', body: ['Alguns sons são parecidos e fáceis de confundir: B e P, D e T, F e V. Fale devagar e sinta a boca e a garganta.'] },
    { t: 'example', title: 'Exemplo', body: ['BOLA começa com o som /b/ (lábios fechados e voz). PATO começa com /p/ (lábios fechados, sem voz).'] },
  ]),
  L('pt.syllable', 'Sílabas', [
    { t: 'text', body: ['Sílabas são os “pedacinhos” da palavra que falamos de uma vez só. Cada sílaba tem uma vogal.'] },
    { t: 'rule', title: 'Bata palmas', body: ['Dê uma palma para cada pedaço: sa-pa-to tem três palmas, então três sílabas.'] },
    { t: 'tip', title: 'Dica', body: ['A quantidade de sílabas não é a quantidade de letras. SOL tem 3 letras e 1 sílaba.'] },
  ]),
  L('pt.rhyme', 'Rimas', [
    { t: 'text', body: ['Rimas são palavras com o final igual na pronúncia.'] },
    { t: 'example', title: 'Exemplos', body: ['gato – pato · bola – cola · botão – coração'] },
    { t: 'tip', title: 'Dica', body: ['Rima olha para o FINAL do som, não para o começo nem para o significado.'] },
  ]),
  L('pt.read.literal', 'Informações no texto', [
    { t: 'text', body: ['Informação explícita é a que está escrita no texto, com todas as letras.'] },
    { t: 'rule', title: 'Como localizar', body: ['Leia a pergunta, procure no texto as palavras-chave dela e leia a frase em volta. A resposta está lá.'] },
    { t: 'tip', title: 'Dica', body: ['Se a resposta que você escolheu não aparece no texto, ela pode ser só um palpite.'] },
  ]),
  L('pt.write.sentence', 'Montar frases', [
    { t: 'text', body: ['Uma frase tem sentido quando diz quem faz o quê. Na ordem mais comum: quem (sujeito) + ação (verbo) + complemento.'] },
    { t: 'example', title: 'Exemplo', body: ['O gato (quem) bebe (ação) leite (o quê).'] },
    { t: 'tip', title: 'Dica', body: ['Leia a frase em voz alta. Se soar estranha, troque a ordem das palavras.'] },
  ]),
  L('pt.gram.agree', 'Concordância nominal', [
    { t: 'text', body: ['As palavras que acompanham o substantivo (artigo, adjetivo) combinam com ele em gênero e número.'] },
    { t: 'example', title: 'Exemplos', body: ['o menino alegre · as meninas alegres · os livros novos'] },
    { t: 'tip', title: 'Dica', body: ['Se o substantivo está no plural, todas as palavras ao redor também ficam no plural.'] },
  ]),
  L('pt.spell.rules', 'SS, Ç e R/RR', [
    { t: 'rule', title: 'SS e S', body: ['Entre vogais, o som de S forte se escreve SS (passeio). Um só S entre vogais soa como Z (casa).'] },
    { t: 'rule', title: 'R e RR', body: ['Entre vogais, o som forte do R se escreve RR (carro). No começo da palavra, um só R já é forte (rato).'] },
    { t: 'rule', title: 'Ç', body: ['O Ç só aparece antes de A, O e U (maçã, moço, açúcar), nunca no começo da palavra.'] },
  ]),
  L('pt.punct', 'Pontuação', [
    { t: 'rule', title: 'Sinais no fim da frase', body: ['Ponto final (.) em afirmações. Interrogação (?) em perguntas. Exclamação (!) em surpresa, emoção ou ordem.'] },
    { t: 'rule', title: 'Vírgula em listas', body: ['Separe os itens com vírgula; antes do “e” final não se usa vírgula: “maçã, pera e uva”.'] },
    { t: 'tip', title: 'Dica', body: ['Leia a frase com a voz: se a voz sobe numa pergunta, use ?.'] },
  ]),
  L('pt.vocab.context', 'Sentido no contexto', [
    { t: 'text', body: ['Uma mesma palavra pode ter sentidos diferentes. O contexto (as outras palavras da frase) mostra qual é.'] },
    { t: 'example', title: 'Exemplo', body: ['“O livro é grosso” (muitas páginas) × “Ele foi grosso comigo” (mal-educado).'] },
    { t: 'tip', title: 'Dica', body: ['Troque a palavra desconhecida por cada opção. Só uma deixa a frase com sentido.'] },
  ]),
  L('pt.read.infer', 'Inferência', [
    { t: 'text', body: ['Inferir é “ler nas entrelinhas”: concluir algo que o texto sugere, sem dizer diretamente.'] },
    { t: 'rule', title: 'Regra de ouro', body: ['Toda inferência precisa de pelo menos uma pista no texto. Sem pista, é só palpite.'] },
    { t: 'example', title: 'Exemplo', body: ['“Céu escuro e vento forte.” Pista → provavelmente vai chover.'] },
  ]),
  L('pt.verb.tense', 'Tempos do verbo', [
    { t: 'text', body: ['O verbo muda para mostrar quando a ação acontece.'] },
    { t: 'rule', title: 'Os três tempos', body: ['Passado: já aconteceu (brinquei). Presente: está acontecendo (brinco). Futuro: ainda vai acontecer (brincarei).'] },
    { t: 'tip', title: 'Dica', body: ['Palavras como ontem, hoje e amanhã ajudam a descobrir o tempo.'] },
  ]),
  L('pt.synonym', 'Sinônimos e antônimos', [
    { t: 'rule', title: 'Sinônimos', body: ['Palavras de sentido parecido: grande – enorme; feliz – alegre.'] },
    { t: 'rule', title: 'Antônimos', body: ['Palavras de sentido contrário: grande – pequeno; feliz – triste.'] },
    { t: 'tip', title: 'Dica', body: ['Leia o que a pergunta pede: parecido (sinônimo) ou contrário (antônimo).'] },
  ]),
];
