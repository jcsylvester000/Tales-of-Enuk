"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ARCADE_TOAST, type ArcadeToast as Toast } from "@/lib/arcade";
import { playGame } from "@/lib/sound";
import styles from "./Arcade.module.css";

/** Batch 18 "Stamp earned!": a ticket slides in at the corner for a few seconds. In the root layout. */
export function ArcadeToast() {
  const [list, setList] = useState<(Toast & { id: number })[]>([]);
  const n = useRef(0);
  useEffect(() => {
    const on = (e: Event) => {
      const id = ++n.current;
      setList((l) => [...l.slice(-1), { ...(e as CustomEvent<Toast>).detail, id }]);
      playGame("power");
      window.setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 6000);
    };
    window.addEventListener(ARCADE_TOAST, on);
    return () => window.removeEventListener(ARCADE_TOAST, on);
  }, []);
  return (
    <div className={styles.toasts} role="status" data-testid="arcade-toast">
      {list.map((t) => (
        <p key={t.id} className={styles.toast}>
          <b>{t.title}</b>
          <span>{t.text}</span>
          <Link href="/quests/arcade#stamps">See your stamp card</Link>
        </p>
      ))}
    </div>
  );
}
