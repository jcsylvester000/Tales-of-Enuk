"use client";

import { useRef } from "react";
import { useSettings } from "@/lib/settings";
import { MemoryCard, type MemoryCardHandle } from "./MemoryCard";
import styles from "./SettingsRow.module.css";

/**
 * K-06 Quick switches (sound, CRT) plus the Memory Card button that opens the full settings screen (N-06).
 * `compact` is the nav version; the footer uses the labelled version.
 */
export function SettingsRow({ compact = false }: { compact?: boolean }) {
  const { settings, update, ready } = useSettings();
  const card = useRef<MemoryCardHandle>(null);
  return (
    <div className={compact ? styles.compact : styles.row} role="group" aria-label="Site settings">
      <button
        type="button"
        className={styles.btn}
        aria-pressed={settings.sound}
        disabled={!ready}
        onClick={() => update({ sound: !settings.sound })}
        title={settings.sound ? "Sound on" : "Sound off"}
      >
        <span aria-hidden>{settings.sound ? "♪" : "♪̸"}</span>
        <span className={compact ? styles.sr : undefined}>Sound {settings.sound ? "on" : "off"}</span>
      </button>
      <button
        type="button"
        className={styles.btn}
        aria-pressed={settings.crt}
        disabled={!ready}
        onClick={() => update({ crt: !settings.crt })}
        title={settings.crt ? "CRT effect on" : "CRT effect off"}
      >
        <span aria-hidden className={styles.crt}>
          CRT
        </span>
        <span className={styles.sr}>CRT effect {settings.crt ? "on" : "off"}</span>
      </button>
      <button
        type="button"
        className={`${styles.btn} ${styles.card}`}
        onClick={() => card.current?.open()}
        disabled={!ready}
      >
        <span aria-hidden className={styles.cardIcon} />
        <span className={compact ? styles.sr : undefined}>Memory Card settings</span>
      </button>
      <MemoryCard ref={card} />
    </div>
  );
}
