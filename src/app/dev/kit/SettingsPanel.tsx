"use client";

import { useSettings } from "@/lib/settings";
import styles from "./kit.module.css";

export function SettingsPanel() {
  const { settings, update, ready } = useSettings();
  const rows: { label: string; on: boolean; toggle: () => void }[] = [
    {
      label: "Full motion",
      on: settings.motion === "full",
      toggle: () => update({ motion: settings.motion === "full" ? "reduced" : "full" }),
    },
    { label: "Sound", on: settings.sound, toggle: () => update({ sound: !settings.sound }) },
    { label: "CRT overlay", on: settings.crt, toggle: () => update({ crt: !settings.crt }) },
    { label: "16-bit mode", on: settings.bit16, toggle: () => update({ bit16: !settings.bit16 }) },
  ];
  return (
    <div className={styles.settings}>
      {rows.map((r) => (
        <button
          key={r.label}
          type="button"
          className={styles.toggle}
          aria-pressed={r.on}
          onClick={r.toggle}
          disabled={!ready}
        >
          <span>{r.label}</span>
          <b>{r.on ? "ON" : "OFF"}</b>
        </button>
      ))}
      <p className={styles.note}>
        Saved in this browser. The CRT overlay and 16-bit mode are built in later batches; their switches are live now.
      </p>
    </div>
  );
}
