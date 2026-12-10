"use client";

import { audio } from "./sound";

/**
 * A very small chiptune sequencer for the cassette sampler (M-06). The tunes are original, written for
 * the site and played by Web Audio oscillators, so there are no audio files to license or download.
 * (The game's soundtrack has no licence entry yet; see the Media page note.)
 *
 * Notation: one token per eighth note. "C5" plays a note, "-" holds the previous note, "." is a rest.
 */
export interface Song {
  id: string;
  title: string;
  bpm: number;
  lead: string;
  bass: string;
  leadWave: OscillatorType;
  hats?: boolean;
}

const NOTE: Record<string, number> = {
  C: 0,
  "C#": 1,
  D: 2,
  "D#": 3,
  E: 4,
  F: 5,
  "F#": 6,
  G: 7,
  "G#": 8,
  A: 9,
  "A#": 10,
  B: 11,
};
function freq(tok: string): number {
  const m = /^([A-G]#?)(\d)$/.exec(tok);
  if (!m) return 0;
  const midi = 12 * (Number(m[2]) + 1) + NOTE[m[1]];
  return 440 * 2 ** ((midi - 69) / 12);
}

interface Ev {
  f: number;
  len: number; // eighths
}
function parse(line: string): (Ev | null)[] {
  const toks = line.trim().split(/\s+/);
  const out: (Ev | null)[] = toks.map(() => null);
  toks.forEach((t, i) => {
    if (t === "-" || t === ".") return;
    let len = 1;
    while (toks[i + len] === "-") len++;
    out[i] = { f: freq(t), len };
  });
  return out;
}

export const SONGS: Song[] = [
  {
    id: "frostfell",
    title: "Side A · Frostfell Lullaby",
    bpm: 92,
    leadWave: "triangle",
    lead: `A4 - C5 E5 - D5 C5 - B4 - G4 - A4 - - . E4 - A4 C5 - B4 A4 - G4 - E4 - D4 - - .
           A4 - C5 E5 - D5 C5 - B4 - D5 - E5 - - . F5 - E5 D5 - C5 B4 - C5 - A4 - A4 - - .`,
    bass: `A2 - - - - - - - F2 - - - - - - - C3 - - - - - - - G2 - - - - - - -
           A2 - - - - - - - F2 - - - - - - - G2 - - - - - - - A2 - - - - - - -`,
  },
  {
    id: "turnclock",
    title: "Side A · Turn Clock Shuffle",
    bpm: 144,
    leadWave: "square",
    hats: true,
    lead: `E5 . E5 G5 - B5 A5 G5 F#5 - D5 - E5 - . . E5 . E5 G5 - B5 A5 G5 B5 - D6 - B5 - . .
           C6 - B5 A5 - G5 F#5 - G5 - E5 - F#5 - D5 - E5 - G5 F#5 - E5 D5 - E5 - - - . . . .`,
    bass: `E3 E3 . E3 E3 . E3 . D3 D3 . D3 D3 . D3 . E3 E3 . E3 E3 . E3 . G3 G3 . G3 B2 . B2 .
           C3 C3 . C3 C3 . C3 . D3 D3 . D3 D3 . D3 . E3 E3 . E3 B2 . B2 . E3 E3 . E3 E3 . E3 .`,
  },
  {
    id: "neondome",
    title: "Side B · Neon Dome Nights",
    bpm: 112,
    leadWave: "sawtooth",
    hats: true,
    lead: `D5 - F5 - A5 - G5 F5 E5 - C5 - D5 - - . D5 - F5 - A5 - C6 A5 G5 - E5 - F5 - - .
           A5 - G5 - F5 - E5 D5 C5 - E5 - D5 - - . F5 - E5 - D5 - C5 A4 C5 - E5 - D5 - - .`,
    bass: `D3 . D3 D4 . D3 C3 . D3 . D3 D4 . A2 C3 . D3 . D3 D4 . D3 C3 . G2 . G2 G3 . G2 A2 .
           D3 . D3 D4 . D3 C3 . A2 . A2 A3 . A2 C3 . D3 . D3 D4 . D3 C3 . D3 . D3 A2 . C3 D3 .`,
  },
];

export interface Player {
  stop: () => void;
}

/** Start a song looping. Returns a handle to stop it. Scheduling runs a little ahead of the clock. */
export function playSong(song: Song, onBeat?: (step: number) => void): Player | null {
  const a = audio();
  if (!a) return null;
  const master = a.createGain();
  master.gain.value = 0.16;
  master.connect(a.destination);
  const lead = parse(song.lead);
  const bass = parse(song.bass);
  const steps = Math.max(lead.length, bass.length);
  const eighth = 60 / song.bpm / 2;
  let step = 0;
  let next = a.currentTime + 0.08;
  let stopped = false;

  const voice = (f: number, t: number, len: number, type: OscillatorType, vol: number) => {
    if (!f) return;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.setValueAtTime(vol, t + len * 0.85);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + len + 0.02);
  };
  const hat = (t: number) => {
    const n = a.createBufferSource();
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * 0.03), a.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
    n.buffer = buf;
    const g = a.createGain();
    g.gain.value = 0.18;
    const hp = a.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 6000;
    n.connect(hp).connect(g).connect(master);
    n.start(t);
  };

  const tick = () => {
    if (stopped) return;
    while (next < a.currentTime + 0.2) {
      const i = step % steps;
      const l = lead[i];
      const b = bass[i];
      if (l) voice(l.f, next, l.len * eighth, song.leadWave, song.leadWave === "sawtooth" ? 0.12 : 0.22);
      if (b) voice(b.f, next, b.len * eighth, "square", 0.12);
      if (song.hats && i % 2 === 1) hat(next);
      const at = step;
      const delay = Math.max(0, (next - a.currentTime) * 1000);
      if (onBeat) window.setTimeout(() => !stopped && onBeat(at), delay);
      next += eighth;
      step++;
    }
  };
  const id = window.setInterval(tick, 50);
  tick();
  return {
    stop: () => {
      stopped = true;
      window.clearInterval(id);
      master.gain.setTargetAtTime(0.0001, a.currentTime, 0.03);
      window.setTimeout(() => master.disconnect(), 300);
    },
  };
}
