"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SECTIONS, BACK_PAGES, SUBSCRIBE, sectionFor } from "@/content/site";
import styles from "./MobileMenu.module.css";

/**
 * K-03 Contents sheet for small screens. A native <dialog> opened with showModal()
 * gives focus trapping, Esc to close and an inert background for free; focus returns to the button.
 */
export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const current = sectionFor(pathname);

  // Close after navigating.
  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  return (
    <>
      <button type="button" className={styles.open} aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        <span aria-hidden>≡</span>
        <span className={styles.srOnly}>Open contents</span>
      </button>
      <dialog
        ref={ref}
        className={styles.sheet}
        aria-labelledby="contents-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close(); // click on the backdrop
        }}
      >
        <div className={styles.head}>
          <h2 id="contents-title" className={styles.title}>
            In this issue
          </h2>
          <button type="button" className={styles.close} onClick={() => ref.current?.close()}>
            Close
          </button>
        </div>
        <ul className={styles.list}>
          {[...SECTIONS, BACK_PAGES, SUBSCRIBE].map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={styles.item} aria-current={s.href === current?.href ? "page" : undefined}>
                <span className={styles.page}>{s.page}</span>
                <span className={styles.name}>{s.title}</span>
                <span className={styles.blurb}>{s.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
