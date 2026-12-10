"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./GameOver.module.css";

/**
 * M-09 / AN-34 The 404 page as a Game Over screen: "Continue?" counts down from 9 and then returns to the
 * cover. "Yes" goes at once, and "Stay here" stops the countdown (nobody is moved on a timer they can't stop).
 */
export function GameOver() {
  const router = useRouter();
  const [n, setN] = useState(9);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held) return;
    if (n <= 0) {
      router.push("/");
      return;
    }
    const id = window.setTimeout(() => setN((x) => x - 1), 1000);
    return () => window.clearTimeout(id);
  }, [n, held, router]);

  return (
    <main id="main" className={styles.screen}>
      <p className={styles.code}>Error 404 · Page not found</p>
      <h1 className={styles.title}>Game Over</h1>
      <p className={styles.text}>This page fell into the Glacial Fissure. It isn&apos;t coming back.</p>
      <div className={styles.continue}>
        <span className={styles.heart} aria-hidden />
        <span className={styles.q}>Continue?</span>
        <span className={styles.count} aria-live="off" data-testid="countdown">
          {held ? "–" : n}
        </span>
      </div>
      <div className={styles.actions}>
        <Link href="/" className={styles.yes} transitionTypes={["page-back"]}>
          Yes: back to the cover
        </Link>
        {!held && (
          <button type="button" className={styles.no} onClick={() => setHeld(true)}>
            Stay here
          </button>
        )}
      </div>
      <p className={styles.small}>
        {held ? "Countdown stopped. Take your time." : `Returning to the cover in ${n} second${n === 1 ? "" : "s"}.`}
      </p>
    </main>
  );
}
