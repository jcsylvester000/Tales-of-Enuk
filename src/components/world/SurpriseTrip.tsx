"use client";

import { earnStamp } from "@/lib/arcade";
import Link from "next/link";
import { useState } from "react";
import styles from "@/app/world/places.module.css";

type Trip = { href: string; name: string; id: string };

/**
 * Batch 12 "Can't decide? Let the travel desk pick": draws a random destination (never the same one twice in a row),
 * names it in a live region and outlines its postcard in the rack below.
 */
export function SurpriseTrip({ trips }: { trips: Trip[] }) {
  const [pick, setPick] = useState<Trip | null>(null);
  function spin() {
    const pool = trips.filter((t) => t.id !== pick?.id);
    const t = pool[Math.floor(Math.random() * pool.length)];
    document.querySelectorAll("[data-picked]").forEach((el) => el.removeAttribute("data-picked"));
    document.querySelector(`[data-dest="${t.id}"]`)?.setAttribute("data-picked", "");
    setPick(t);
    earnStamp("trip");
  }
  return (
    <div className={styles.agent}>
      <p>Can&apos;t decide where to go? Let the travel desk pick for you.</p>
      <button type="button" className={styles.spin} onClick={spin} data-testid="surprise">
        Surprise trip!
      </button>
      <p className={styles.result} aria-live="polite" data-testid="surprise-result">
        {pick && (
          <>
            Pack your bags for <Link href={pick.href}>{pick.name}</Link>!
          </>
        )}
      </p>
    </div>
  );
}
