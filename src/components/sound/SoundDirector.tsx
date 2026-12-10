"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { bedFor, startBed, type Ambience } from "@/lib/ambient";
import { audio, playPageTurn } from "@/lib/sound";
import { useSettings } from "@/lib/settings";

/**
 * P-01 Plays the page-turn cue on every route change and keeps the right ambience bed running for the
 * current section. Nothing sounds unless Sound is on (and Ambience, for the bed); everything stops when the
 * tab is hidden and when either setting is switched off.
 */
export function SoundDirector() {
  const pathname = usePathname();
  const { settings, ready } = useSettings();
  const first = useRef(true);
  const bed = useRef<{ kind: string; player: Ambience | null } | null>(null);

  // page-turn cue (not on the very first page view)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    playPageTurn();
  }, [pathname]);

  // ambience
  useEffect(() => {
    const want = ready && settings.sound && settings.ambience ? bedFor(pathname) : null;
    const apply = () => {
      const target = document.visibilityState === "visible" ? want : null;
      if (bed.current?.kind === target) return;
      bed.current?.player?.stop();
      bed.current = target ? { kind: target, player: startBed(target) } : null;
    };
    apply();
    document.addEventListener("visibilitychange", apply);
    return () => document.removeEventListener("visibilitychange", apply);
  }, [pathname, ready, settings.sound, settings.ambience]);

  // Browsers keep audio suspended until the visitor interacts; wake it on the first gesture.
  useEffect(() => {
    const wake = () => {
      if (settings.sound) audio();
    };
    window.addEventListener("pointerdown", wake, { once: true });
    window.addEventListener("keydown", wake, { once: true });
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [settings.sound]);

  useEffect(
    () => () => {
      bed.current?.player?.stop();
    },
    [],
  );

  return null;
}
