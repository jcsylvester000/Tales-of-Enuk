"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HEROES } from "@/content/heroes";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import styles from "./AttractMode.module.css";

const IDLE_MS = 30_000;
const SLIDE_MS = 3200;
const STOP_EVENTS = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;

/**
 * N-19 / AN-43 Attract mode: after 30 s with no input on the cover, the magazine "plays itself" like an
 * arcade cabinet: hero pages flip past one by one under a blinking PRESS START. Any input stops it at once.
 * Desktop only (wide screen with a mouse), never under reduced motion, never while the title gate is up.
 * It is decorative: hidden from assistive technology and it never moves focus.
 */
export function AttractMode() {
  const { settings, ready, reducedMotion } = useSettings();
  const [active, setActive] = useState(false);
  const [i, setI] = useState(0);
  const allowed = ready && settings.seenGate && !reducedMotion;

  useEffect(() => {
    if (!allowed || !window.matchMedia("(min-width: 1100px) and (pointer: fine)").matches) return;
    let idle = window.setTimeout(() => setActive(true), IDLE_MS);
    const poke = () => {
      setActive(false);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setActive(true), IDLE_MS);
    };
    STOP_EVENTS.forEach((ev) => window.addEventListener(ev, poke, { passive: true }));
    return () => {
      window.clearTimeout(idle);
      STOP_EVENTS.forEach((ev) => window.removeEventListener(ev, poke));
    };
  }, [allowed]);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % HEROES.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [active]);

  if (!active) return null;
  const h = HEROES[i];
  const full = asset(`${h.slug}-full`);
  return (
    <div className={styles.attract} aria-hidden data-testid="attract">
      <span className={styles.demo}>DEMO</span>
      <div key={h.slug} className={styles.page} style={{ ["--c" as string]: `var(${h.colourVar})` }}>
        <Image src={full.src} alt="" width={full.width} height={full.height} sizes="40vw" className={styles.art} />
        <div className={styles.text}>
          <span className={styles.name}>{h.name}</span>
          <span className={styles.title}>{h.title}</span>
          <span className={styles.quote}>&ldquo;{h.quote}&rdquo;</span>
        </div>
      </div>
      <span className={styles.press}>PRESS START</span>
    </div>
  );
}
