# Áudio e voz

**Situação:** fala dos jogos 5–7 e do botão "Ouvir" nas atividades vem de **clipes pré-gravados com ElevenLabs** (voz "Carla – narradora infantil", pt-BR, modelo `eleven_multilingual_v2`). A voz do aparelho (Web Speech API) é só reserva para textos fora do pacote.

## Como funciona
- `apps/web/src/audio/plan.ts`: converte um texto em uma sequência de clipes (frase-modelo mais longa primeiro, depois palavras, números por extenso e nomes de letras). Se algo não existe no pacote devolve `null` → fallback.
- `apps/web/src/audio/library.ts`: define o **universo falável** (jogos áudio-primeiro: `AUDIO_POOL=16` variações × 3 níveis; itens do banco das habilidades 5–7; falas do mascote) e as frases-modelo.
- `apps/web/src/audio/pack.json`: clipes em base64 (≈ 0,7 MB, MP3 mono 22 kHz, silêncio cortado com ffmpeg). Carregado sob demanda (pedaço separado do app).
- `apps/web/src/audio/player.ts`: decodifica e encadeia com Web Audio; `unlockAudio()` roda dentro do primeiro toque (exigência de iOS/Android).
- `pnpm audio:build` mostra o que falta e o custo em caracteres; `pnpm audio:build --generate` gera só os clipes que faltam (incremental). A chave da ElevenLabs **não está no código**: a chamada passa pelo proxy autenticado do ambiente.

## Custos e limites
- Gerado até agora: 156 clipes (137 de jogos e atividades + 19 narrações de aula do 1º ano, frases inteiras) ≈ 2.600 caracteres. Plano atual (Starter): 30.504 caracteres/mês — acompanhar o saldo antes de ampliar o conteúdo falado.
- Conteúdo novo que mude o universo (outro jogo, outras palavras) exige rodar `audio:build --generate`; o teste `audio.test.ts` falha se algum texto possível não estiver coberto.
- **Pendente/atenção:** (1) licença comercial da voz — a voz é da biblioteca compartilhada da ElevenLabs; confirmar no plano contratado que o uso comercial/em produto infantil é permitido; (2) revisão auditiva por pessoa (não consegui ouvir os clipes; só validei formato, duração e que tocam sem erro); (3) frases longas (dicas, justificativas, explicações do tutor) **não** são faladas por clipes.
