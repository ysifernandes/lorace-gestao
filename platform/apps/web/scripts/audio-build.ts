// Gera os clipes de voz (ElevenLabs) que faltam e grava apps/web/src/audio/pack.json (base64). Uso:
//   pnpm audio:build            → só mostra o que falta e o custo em caracteres (não chama a API)
//   pnpm audio:build --generate → gera o que falta (incremental: clipes já existentes não são regerados)
// A chave NÃO fica no código: a requisição passa pelo proxy autenticado do ambiente.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { libraryKeys } from '../src/audio/library';
import { sayFor } from '../src/audio/plan';

const PACK = new URL('../src/audio/pack.json', import.meta.url).pathname; const VOICE = process.env.AUDIO_VOICE_ID ?? 'oJebhZNaPllxk6W0LSBA'; const MODEL = 'eleven_multilingual_v2';
const pack: { voice: string; model: string; clips: Record<string, string> } = existsSync(PACK) ? JSON.parse(readFileSync(PACK, 'utf8')) : { voice: 'Carla (ElevenLabs, narradora infantil pt-BR)', model: MODEL, clips: {} };
const keys = libraryKeys(); const say = (k: string) => (keys.get(k) && !/^[\d]+$/.test(k) && !k.startsWith('letra:') && k !== 'lacuna' ? keys.get(k)! : sayFor(k));
const missing = [...keys.keys()].filter((k) => !pack.clips[k]); const chars = missing.reduce((s, k) => s + say(k).length, 0);
console.log(`biblioteca: ${keys.size} clipes · já gravados: ${keys.size - missing.length} · faltam: ${missing.length} (${chars} caracteres)`);
if (!process.argv.includes('--generate')) { if (missing.length) console.log('exemplos:', missing.slice(0, 12).map((k) => `${k} → "${say(k)}"`).join(' | ')); process.exit(0); }
const dir = mkdtempSync(join(tmpdir(), 'aprendix-audio-')); let done = 0;
for (const k of missing) {
  const raw = join(dir, 'raw.mp3'), out = join(dir, 'out.mp3');
  const body = JSON.stringify({ text: say(k), model_id: MODEL, voice_settings: { stability: 0.55, similarity_boost: 0.75, style: 0.15, speed: 0.92 } });
  const code = execFileSync('curl', ['-s', '-m', '60', '-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_22050_32`, '-H', 'Content-Type: application/json', '-d', body, '-o', raw, '-w', '%{http_code}'], { encoding: 'utf8' });
  if (code !== '200') { console.error(`falha em "${k}": HTTP ${code} ${readFileSync(raw, 'utf8').slice(0, 200)}`); break; }
  // corta silêncio do começo/fim para as emendas ficarem naturais
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse', '-ac', '1', '-ar', '22050', '-b:a', '32k', out]);
  pack.clips[k] = readFileSync(out).toString('base64'); done++; if (done % 20 === 0) { writeFileSync(PACK, JSON.stringify(pack)); console.log(`  ${done}/${missing.length}`); }
}
pack.clips = Object.fromEntries(Object.entries(pack.clips).sort(([a], [b]) => a.localeCompare(b))); writeFileSync(PACK, JSON.stringify(pack));
console.log(`gerados ${done} · total ${Object.keys(pack.clips).length} · ${(JSON.stringify(pack).length / 1024).toFixed(0)} KB`);
