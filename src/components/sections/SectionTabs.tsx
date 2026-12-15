"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { parentTab, type Tab } from "@/content/site";
import styles from "./SectionTabs.module.css";

/**
 * Batch 10 Magazine index tabs: die-cut paper tabs along the top of a section, one per page. Each tab is a real
 * link to its own page (no show/hide), so pages can be shared and the back button works. The current page's tab
 * is gold and raised, and marked aria-current="page". On narrow screens the row scrolls inside itself.
 */
export function SectionTabs({ label, tabs, tone = "paper" }: { label: string; tabs: Tab[]; tone?: "paper" | "night" }) {
  const path = usePathname();
  const exact = tabs.findIndex((t) => t.href === path);
  // Batch 12: on a deeper page (a destination under a ring) the ring's tab stays lit.
  const parent = exact < 0 ? parentTab(path, tabs) : null;
  const current = exact >= 0 ? exact : parent ? tabs.indexOf(parent) : -1;
  const row = useRef<HTMLOListElement>(null);
  // On a phone the row scrolls sideways: bring the current tab into view (sideways only, never the page).
  useEffect(() => {
    const ol = row.current;
    const on = ol?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!ol || !on) return;
    const left = on.offsetLeft - (ol.clientWidth - on.offsetWidth) / 2;
    ol.scrollLeft = Math.max(0, left);
  }, [current]);
  return (
    <nav className={styles.wrap} data-tone={tone} aria-label={`${label}: pages`}>
      <ol className={styles.tabs} ref={row}>
        {tabs.map((t, i) => {
          const on = i === current;
          return (
            <li key={t.href} style={{ "--i": i } as CSSProperties}>
              <Link
                href={t.href}
                className={styles.tab}
                aria-current={on ? (exact >= 0 ? "page" : "true") : undefined}
                transitionTypes={[current < 0 || i >= current ? "page-forward" : "page-back"]}
                scroll={false}
              >
                <span className={styles.pg} aria-hidden>
                  p.{t.page}
                </span>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
