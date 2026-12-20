"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import { playStartChime } from "@/lib/sound";
import { Particles } from "@/components/fx/Particles";
import styles from "./TitleGate.module.css";

/**
 * G-01 / G-02 / AN-04 The "Press Start" title screen shown on a visitor's first arrival.
 * Whether it shows is decided before first paint (<html data-gate>), so returning visitors never
 * see it flash. Any key, click or tap continues. Sound is asked for here and never assumed.
 * While the gate is up, the cover's load sequence waits (see Cover.module.css).
 */
export function TitleGate() {
  const { settings, update, ready, reducedMotion } = useSettings();
  const [leaving, setLeaving] = useState(false);
  const startRef = useRef<HTMLButtonElement>(null);
  const bg = asset("title-bg");
  const logo = asset("logo");
  const open = ready && !settings.seenGate;

  const start = useCallback(() => {
    if (leaving) return;
    if (settings.sound) playStartChime();
    if (reducedMotion) {
      update({ seenGate: true });
      return;
    }
    setLeaving(true);
    window.setTimeout(() => update({ seenGate: true }), 650);
  }, [leaving, reducedMotion, settings.sound, update]);

  // Any key continues (except Tab, so keyboard users can reach the sound switch).
  useEffect(() => {
    if (!open) return;
    // Batch 16: while the intro film plays it keeps focus, and hands it here when it ends.
    if (document.documentElement.dataset.intro !== "show") startRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.key === "Shift" || e.altKey || e.ctrlKey || e.metaKey) return;
      if ((e.target as HTMLElement)?.dataset?.gateControl === "sound") return;
      e.preventDefault();
      start();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, start]);

  // Keep the page behind the gate inert while it is up.
  useEffect(() => {
    const main = document.getElementById("main");
    const header = document.querySelector("header");
    const els = [main, header].filter(Boolean) as HTMLElement[];
    els.forEach((el) => (open ? el.setAttribute("inert", "") : el.removeAttribute("inert")));
    return () => els.forEach((el) => el.removeAttribute("inert"));
  }, [open]);

  return (
    <div
      className={`${styles.gate} ${leaving ? styles.leaving : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="ENUK – Tales of Luna title screen"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-gate-control]")) return;
        start();
      }}
    >
      <Image src={bg.src} alt="" fill priority sizes="100vw" className={styles.bg} data-no16 />
      <div className={styles.vignette} aria-hidden />
      <div className={styles.snow} aria-hidden>
        <Particles kind="snow" density={0.2} seed={11} />
        <Particles kind="snow" density={0.3} seed={23} />
        <Particles kind="snow" density={0.5} seed={37} />
      </div>
      <div className={styles.center}>
        <Image
          src={logo.src}
          alt="ENUK – Tales of Luna"
          width={logo.width}
          height={logo.height}
          priority
          sizes="(max-width: 760px) 86vw, 640px" // QA-03: same as the cover logo, so one file serves both
          className={styles.logo}
        />
        <button ref={startRef} type="button" className={styles.press} onClick={start} data-gate-start>
          Press Start
        </button>
        <p className={styles.hint}>Press any key, click or tap</p>
      </div>
      <div className={styles.corner}>
        <button
          type="button"
          data-gate-control="sound"
          className={styles.sound}
          aria-pressed={settings.sound}
          onClick={() => update({ sound: !settings.sound })}
        >
          Sound: {settings.sound ? "ON" : "OFF"}
        </button>
        <p className={styles.copy}>© 2026 The Enuk studio</p>
      </div>
    </div>
  );
}
