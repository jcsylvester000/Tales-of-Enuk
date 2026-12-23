"use client";

/**
 * Tiny Web Audio synth for UI sounds. Everything is generated in the browser, so there are no
 * audio files to license or download. Nothing plays unless the visitor has turned sound on
 * (callers check `settings.sound`), and the AudioContext is only created after a user gesture.
 * Batch 8 (P-01) added cancel and page-turn cues and the section ambience (src/lib/ambient.ts). The game's
 * own SFX are not used: they have no licence entry (A-08).
 */
let ctx: AudioContext | null = null;

/**
 * The one gate for UI cues: SettingsProvider keeps it in step with the visitor's sound setting, so a
 * component can call playBlip() without checking. (Batches 5–6 forgot to check and played cues with
 * sound off; gating here makes that impossible.) Media the visitor starts on purpose (the cassette deck)
 * does not use this gate: pressing Play is the opt-in.
 */
let cuesOn = false;
export function setCuesEnabled(on: boolean) {
  cuesOn = on;
}

export function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    ctx ??= new (
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    )();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + start;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** The "Press Start" chime: a rising arpeggio with a bell-like shimmer. */
export function playStartChime() {
  if (!cuesOn) return;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((f, i) => {
    tone(f, i * 0.09, 0.9 - i * 0.1, "triangle", 0.16);
    tone(f * 2, i * 0.09 + 0.01, 0.35, "sine", 0.04);
  });
}

/** Menu cursor blip. */
export function playBlip() {
  if (!cuesOn) return;
  tone(880, 0, 0.06, "square", 0.05);
}

/** Confirm: two quick rising notes. */
export function playConfirm() {
  if (!cuesOn) return;
  tone(660, 0, 0.08, "square", 0.06);
  tone(990, 0.07, 0.12, "square", 0.06);
}

/** Cancel / back: a short falling pair. */
export function playCancel() {
  if (!cuesOn) return;
  tone(660, 0, 0.07, "square", 0.05);
  tone(440, 0.06, 0.1, "square", 0.05);
}

/** Page turn: a quick filtered noise swish. */
export function playPageTurn() {
  if (!cuesOn) return;
  const a = audio();
  if (!a) return;
  const len = 0.22;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * len), a.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < ch.length; i++) {
    const t = i / ch.length;
    ch[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * 0.9;
  }
  const src = a.createBufferSource();
  src.buffer = buf;
  const bp = a.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(900, a.currentTime);
  bp.frequency.exponentialRampToValueAtTime(3200, a.currentTime + len);
  const g = a.createGain();
  g.gain.value = 0.12;
  src.connect(bp).connect(g).connect(a.destination);
  src.start();
}

/** Batch 18 Arcade effects for the site's own mini games: short synth blips, silent unless sound is on. */
export type GameSfx =
  | "jump"
  | "slash"
  | "hit"
  | "hurt"
  | "block"
  | "pickup"
  | "power"
  | "burst"
  | "boom"
  | "clear"
  | "count"
  | "go"
  | "drift";

function sweep(from: number, to: number, dur: number, type: OscillatorType, gain: number) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playGame(kind: GameSfx) {
  if (!cuesOn) return;
  if (kind === "jump") sweep(280, 620, 0.12, "square", 0.03);
  else if (kind === "slash") sweep(1500, 380, 0.09, "sawtooth", 0.025);
  else if (kind === "hit") sweep(320, 90, 0.09, "square", 0.05);
  else if (kind === "hurt") sweep(260, 70, 0.28, "sawtooth", 0.06);
  else if (kind === "block") sweep(1900, 1300, 0.1, "triangle", 0.09);
  else if (kind === "pickup") {
    tone(988, 0, 0.07, "square", 0.03);
    tone(1319, 0.06, 0.12, "square", 0.03);
  } else if (kind === "power") [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.06, 0.14, "square", 0.04));
  else if (kind === "burst") sweep(120, 1800, 0.45, "sawtooth", 0.06);
  else if (kind === "boom") sweep(150, 32, 0.4, "triangle", 0.18);
  else if (kind === "clear") [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.3, "triangle", 0.12));
  else if (kind === "count") tone(440, 0, 0.15, "square", 0.05);
  else if (kind === "go") tone(880, 0, 0.4, "square", 0.05);
  else if (kind === "drift") sweep(500, 1100, 0.3, "sawtooth", 0.04);
}
