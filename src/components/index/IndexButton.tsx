"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./SiteIndex.module.css";

// The index holds every name in the issue, so it is only downloaded when somebody opens it.
const SiteIndex = dynamic(() => import("./SiteIndex").then((m) => m.SiteIndex), { ssr: false });

/** Batch 19 The Index: every page, hero, place, monster and Tech in one list. Ctrl+K (or Cmd+K) opens it too. */
export function IndexButton() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path; // turning the page closes it
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpenOn(null);
    button.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      if (document.querySelector("dialog[open]") || document.documentElement.dataset.gate === "show") return;
      e.preventDefault();
      setOpenOn(path);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [path]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.open}
        aria-haspopup="dialog"
        title="Index (Ctrl+K)"
        onClick={() => setOpenOn(path)}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden shapeRendering="crispEdges">
          <path
            fill="currentColor"
            d="M5 1h5v2H5zM3 3h2v2H3zM10 3h2v2h-2zM2 5h2v4H2zM11 5h2v4h-2zM3 9h2v2H3zM10 9h2v2h-2zM5 11h5v2H5zM12 11h2v2h-2zM14 13h2v2h-2z"
          />
        </svg>
        <span className={styles.vh}>Index</span>
      </button>
      {open && <SiteIndex onClose={close} />}
    </>
  );
}
