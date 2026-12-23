"use client";

import { audio } from "./sound";

/**
 * P-01 Section ambience, synthesised (no audio files). Three quiet beds:
 * - "wind": filtered noise that swells and falls (the World and the Bestiary: the tundra)
 * - "hearth": a soft three-note pad (the cover, heroes, gallery, codex, back pages, subscribe)
 * - "drum": a slow, low pulse under a muted pad (the Battle Guide)
 * The Media page has none: it has its own tape deck and trailer.
 * Callers start a bed only when the visitor has Sound and Ambience on; see AmbientBed.
 */
export type Bed = "wind" | "hearth" | "drum";

export interface Ambience {
  stop: () => void;
}

const VOLUME = 0.05;

export function startBed(kind: Bed): Ambience | null {
  const a = audio();
  if (!a) return null;
  const out = a.createGain();
  out.gain.setValueAtTime(0.0001, a.currentTime);
  out.gain.exponentialRampToValueAtTime(VOLUME, a.currentTime + 2.5); // fade in
  out.connect(a.destination);
  const nodes: AudioScheduledSourceNode[] = [];
  const timers: number[] = [];

  if (kind === "wind") {
    const buf = a.createBuffer(1, a.sampleRate * 4, a.sampleRate);
    const ch = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < ch.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; // brown-ish noise
      ch[i] = last * 3.5;
    }
    const src = a.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = a.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 700;
    const lfo = a.createOscillator();
    const depth = a.createGain();
    lfo.frequency.value = 0.07;
    depth.gain.value = 380;
    lfo.connect(depth).connect(lp.frequency);
    src.connect(lp).connect(out);
    src.start();
    lfo.start();
    nodes.push(src, lfo);
  } else {
    const chord = kind === "hearth" ? [220, 277.18, 329.63] : [110, 164.81];
    for (const f of chord) {
      const o = a.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = a.createGain();
      g.gain.value = kind === "hearth" ? 0.25 : 0.18;
      const trem = a.createOscillator();
      const tg = a.createGain();
      trem.frequency.value = 0.11 + f / 4000;
      tg.gain.value = 0.12;
      trem.connect(tg).connect(g.gain);
      o.connect(g).connect(out);
      o.start();
      trem.start();
      nodes.push(o, trem);
    }
    if (kind === "drum") {
      const beat = () => {
        const t = a.currentTime;
        const o = a.createOscillator();
        const g = a.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(90, t);
        o.frequency.exponentialRampToValueAtTime(45, t + 0.3);
        g.gain.setValueAtTime(0.9, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        o.connect(g).connect(out);
        o.start(t);
        o.stop(t + 0.5);
      };
      beat();
      timers.push(window.setInterval(beat, 1500));
    }
  }

  return {
    stop: () => {
      timers.forEach((t) => window.clearInterval(t));
      const t = a.currentTime;
      out.gain.cancelScheduledValues(t);
      out.gain.setValueAtTime(Math.max(0.0001, out.gain.value), t);
      out.gain.exponentialRampToValueAtTime(0.0001, t + 0.8); // fade out
      window.setTimeout(() => {
        nodes.forEach((n) => {
          try {
            n.stop();
          } catch {
            /* already stopped */
          }
        });
        out.disconnect();
      }, 900);
    },
  };
}

/** Which bed each section gets (null = silence). */
export function bedFor(pathname: string): Bed | null {
  if (pathname.startsWith("/media") || pathname.startsWith("/print")) return null;
  if (pathname === "/quests/smash-and-clash" || pathname === "/quests/rally") return null; // the games play their own
  if (pathname.startsWith("/world") || pathname.startsWith("/bestiary")) return "wind";
  if (pathname.startsWith("/battle")) return "drum";
  return "hearth";
}
