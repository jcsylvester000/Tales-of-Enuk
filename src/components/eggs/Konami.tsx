"use client";

import { earnStamp } from "@/lib/arcade";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PixelSprite } from "@/components/fx/PixelSprite";
import { playConfirm } from "@/lib/sound";
import styles from "./Konami.module.css";

const CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
const KEY = "enuk.konami.v1";

/** True when the key press belongs to a text field, so typing never triggers the egg. */
function typing(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  if (!el) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

/**
 * P-02 / AN-37 The Konami code (↑ ↑ ↓ ↓ ← → ← → B A). It turns on "debug mode" for the visit: a troop of
 * pixel Malakors marches along the bottom of every page, the screen shakes once (not under reduced motion),
 * and a toast points to a secret fan page. Entering the code again turns it off. Ignored while typing.
 */
export function Konami() {
  const [on, setOn] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOn(sessionStorage.getItem(KEY) === "on");
    } catch {
      /* no storage */
    }
  }, []);

  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      if (typing(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = k === CODE[pos] ? pos + 1 : k === CODE[0] ? 1 : 0;
      if (pos < CODE.length) return;
      pos = 0;
      setOn((was) => {
        const next = !was;
        try {
          sessionStorage.setItem(KEY, next ? "on" : "off");
        } catch {
          /* fine */
        }
        if (next) {
          document.documentElement.classList.add(styles.shake);
          window.setTimeout(() => document.documentElement.classList.remove(styles.shake), 500);
          playConfirm();
          window.setTimeout(() => earnStamp("secret"), 0); // not inside the state updater
          setToast(true);
          window.setTimeout(() => setToast(false), 9000);
        }
        return next;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {on && (
        <div className={styles.troop} aria-hidden data-testid="konami-troop">
          {[0, 1, 2].map((i) => (
            <span key={i} className={styles.walker} style={{ animationDelay: `${-i * 4}s` }}>
              <PixelSprite id="malakor-cn-nav" row={3} scale={1} fps={15} />
            </span>
          ))}
        </div>
      )}
      {toast && (
        <div className={styles.toast} role="status">
          <b>Cheat activated!</b> Debug mode is on.{" "}
          <Link href="/fan/frostfell-shrine" onClick={() => setToast(false)}>
            Visit the secret fan page
          </Link>
        </div>
      )}
    </>
  );
}
