"use client";

import { useEffect } from "react";
import { IDLE_MS, playFilm } from "@/lib/intro";
import { useSettings } from "@/lib/settings";

const INPUT = ["pointermove", "pointerdown", "keydown", "keyup", "wheel", "touchstart", "scroll"] as const;

/**
 * Batch 20 (replaces the old hero-page attract mode, N-19): leave the cover or the title screen alone for ten seconds
 * and the anime opening plays, full screen, at the intro film's volume. Enter, Esc, a tap or Skip ends it. When it
 * runs to its end it waits for a sign of life before it plays again, so it never loops at an empty chair.
 * Cover only: on the other pages ten quiet seconds usually means somebody is reading.
 * Never under reduced motion, in a hidden tab, with Data Saver on, or over an open dialog.
 */
export function IdleFilm() {
  const { ready, reducedMotion } = useSettings();
  const on = ready && !reducedMotion;
  useEffect(() => {
    const root = document.documentElement;
    if (!on || root.dataset.intro === "off") return;
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let timer = 0;
    let missed = false; // the ten seconds ran out while something else was up
    const arm = () => {
      window.clearTimeout(timer);
      missed = false;
      timer = window.setTimeout(() => {
        if (root.dataset.intro === "show" || document.hidden || document.querySelector("dialog[open]")) missed = true;
        else playFilm("anime");
      }, IDLE_MS);
    };
    // The arrival film ended, the tab came back, or a dialog closed: start counting again.
    const again = () => {
      if (missed && root.dataset.intro !== "show" && !document.hidden) arm();
    };
    const seen = new MutationObserver(again);
    seen.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
    document.addEventListener("visibilitychange", again);
    INPUT.forEach((e) => window.addEventListener(e, arm, { passive: true }));
    arm();
    return () => {
      window.clearTimeout(timer);
      seen.disconnect();
      document.removeEventListener("visibilitychange", again);
      INPUT.forEach((e) => window.removeEventListener(e, arm));
    };
  }, [on]);
  return null;
}
