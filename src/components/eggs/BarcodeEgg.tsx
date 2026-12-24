"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { playConfirm } from "@/lib/sound";
import styles from "./BarcodeEgg.module.css";

/**
 * P-02 The barcode egg: click the cover's barcode seven times and the studio credits roll in a dialog,
 * with the only link to the editor's secret desk (P-03).
 */
export function BarcodeEgg({ children, className }: { children: ReactNode; className?: string }) {
  const clicks = useRef(0);
  const timer = useRef<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const click = () => {
    clicks.current += 1;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => (clicks.current = 0), 1500);
    if (clicks.current >= 7) {
      clicks.current = 0;
      playConfirm();
      dialog.current?.showModal();
    }
  };

  return (
    <>
      <div className={className} onClick={click} data-testid="barcode" aria-hidden>
        {children}
      </div>
      <dialog ref={dialog} className={styles.credits} aria-labelledby="credits-h">
        <div className={styles.roll}>
          <h2 id="credits-h">Staff Credits</h2>
          <dl>
            <dt>ENUK – Tales of Luna</dt>
            <dd>A game by Sly · Slyderverse</dd>
            <dt>Story, world and art direction</dt>
            <dd>Sly</dd>
            <dt>Slyderverse Monthly #02</dt>
            <dd>The Christmas Edition, written and built with cold hands</dd>
            <dt>Special thanks</dt>
            <dd>Everyone who reads the small print on a barcode</dd>
          </dl>
          <p className={styles.secret}>
            Psst. The editor left something on the desk:{" "}
            <Link href="/editors-desk" onClick={() => dialog.current?.close()}>
              go and look
            </Link>
            .
          </p>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
