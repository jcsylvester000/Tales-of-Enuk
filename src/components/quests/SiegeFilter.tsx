"use client";

import { useState, type ReactNode } from "react";
import { SIEGE_FAMILIES, SIEGE_FOES, type SiegeFamily } from "@/content/quests";
import styles from "./SiegeFilter.module.css";

/**
 * Batch 17 The siege bestiary's family filter. The cards themselves are server-rendered (children);
 * this only shows one family at a time, by a data attribute and CSS.
 */
export function SiegeFilter({ children }: { children: ReactNode }) {
  const [family, setFamily] = useState<SiegeFamily | "all">("all");
  const count = family === "all" ? SIEGE_FOES.length : SIEGE_FOES.filter((f) => f.family === family).length;
  return (
    <div className={styles.wrap} data-filter={family}>
      <div className={styles.chips} role="group" aria-label="Show a family">
        {[{ id: "all" as const, label: "All" }, ...SIEGE_FAMILIES].map((f) => (
          <button
            key={f.id}
            type="button"
            className={styles.chip}
            aria-pressed={family === f.id}
            onClick={() => setFamily(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className={styles.count} aria-live="polite" data-testid="siege-count">
        Showing {count} of {SIEGE_FOES.length}
      </p>
      {children}
    </div>
  );
}
