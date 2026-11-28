// Reprodutor das falas pré-gravadas (ElevenLabs). Decodifica sob demanda e encadeia os clipes com Web Audio.
import { plan, planOption } from './plan';
type Pack = { voice: string; model: string; clips: Record<string, string> };
export interface Part { text: string; option?: boolean; gap?: number }
let packP: Promise<Pack | null> | null = null; let keys: ReadonlySet<string> | null = null;
/** Carrega o pacote de voz (um pedaço separado do app, só quando precisa). */
export function loadPack(): Promise<Pack | null> { return (packP ??= import('./pack.json').then((m) => { const p = ((m as { default?: Pack }).default ?? (m as unknown as Pack)); keys = new Set(Object.keys(p.clips)); return p; }).catch(() => null)); }
export const packKeys = () => keys;

let ctx: AudioContext | null = null; const bufs = new Map<string, Promise<AudioBuffer>>(); let live: AudioBufferSourceNode[] = []; let ticket = 0;
const getCtx = (): AudioContext | null => { try { const AC = (window as any).AudioContext ?? (window as any).webkitAudioContext; if (!AC) return null; ctx = ctx ?? new AC(); return ctx; } catch { return null; } };
/** Chamar dentro de um toque: cria/retoma o contexto de áudio (exigência de iOS e Android). */
export function unlockAudio() { const c = getCtx(); if (!c) return; try { if (c.state === 'suspended') void c.resume(); const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); } catch { /* nada */ } void loadPack(); }
const b64 = (s: string) => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };
const decode = (c: AudioContext, pk: Pack, k: string) => { let p = bufs.get(k); if (!p) { p = new Promise<AudioBuffer>((res, rej) => c.decodeAudioData(b64(pk.clips[k]!), res, rej)); bufs.set(k, p); } return p; };
export function stopClips() { ticket++; for (const s of live) { try { s.stop(); } catch { /* já parou */ } } live = []; }

/** Fala partes de texto em sequência. Devolve false se algo não está no pacote (o chamador usa a voz do aparelho). */
export async function playParts(parts: Part[]): Promise<boolean> {
  const c = getCtx(); if (!c) return false; try { if (c.state === 'suspended') void c.resume(); } catch { /* nada */ }
  const me = ++ticket; const pk = await loadPack(); if (!pk || !keys) return false;
  const seqs = parts.map((p) => (p.option ? planOption(p.text, keys!) : plan(p.text, keys!))); if (seqs.some((s) => !s)) return false;
  const flat = seqs.flat() as string[]; let buffers: AudioBuffer[]; try { buffers = await Promise.all(flat.map((k) => decode(c, pk, k))); } catch { return false; }
  if (me !== ticket) return true; // outra fala começou enquanto decodificava: esta é descartada
  for (const s of live) { try { s.stop(); } catch { /* nada */ } } live = [];
  let t = c.currentTime + 0.03; let i = 0;
  parts.forEach((p, pi) => { for (const _ of seqs[pi]!) { const b = buffers[i++]!; const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(t); live.push(s); t += b.duration + 0.04; } t += p.gap ?? 0.3; });
  (window as any).__aprendixAudio?.push(flat); return true;
}
