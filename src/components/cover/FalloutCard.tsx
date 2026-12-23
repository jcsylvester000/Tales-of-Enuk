"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./FalloutCard.module.css";

const KEY = "enuk.falloutCard.v1";

/**
 * N-09 / AN-41 The subscription card that falls out of the magazine: on the first scroll of a visit
 * it drops from the top of the screen and lands tilted in the bottom-right corner. Once per visit,
 * dismissible, desktop only (on phones it would cover content; the contents strip links to
 * Subscribe instead). Under reduced motion it simply appears.
 */
export function FalloutCard() {
  const [state, setState] = useState<"hidden" | "falling" | "closed">("hidden");

  useEffect(() => {
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* no storage: show it, once for this page view */
    }
    const onScroll = () => {
      if (window.scrollY < 160) return;
      if (document.documentElement.dataset.gate === "show") return;
      setState("falling");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Batch 19: the card stands aside while "Today's page" is on screen, so it never covers something you can play.
  const [aside, setAside] = useState(false);
  useEffect(() => {
    const el = document.getElementById("today");
    if (state !== "falling" || !el) return;
    const io = new IntersectionObserver(([e]) => setAside(e.isIntersecting), { rootMargin: "-25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [state]);

  if (state !== "falling") return null;
  return (
    <aside className={styles.card} data-aside={aside ? "" : undefined} aria-label="Subscribe card">
      <button
        type="button"
        className={styles.close}
        onClick={() => setState("closed")}
        aria-label="Close the subscribe card"
      >
        ×
      </button>
      <p className={styles.kicker}>Business reply card</p>
      <p className={styles.title}>Don&apos;t miss Issue #02!</p>
      <p className={styles.body}>Get word the moment ENUK – Tales of Luna launches.</p>
      <Link
        href="/subscribe"
        className={styles.cta}
        transitionTypes={["page-forward"]}
        onClick={() => setState("closed")}
      >
        Wishlist &amp; subscribe
      </Link>
      <span className={styles.perf} aria-hidden />
    </aside>
  );
}
