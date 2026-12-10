"use client";

import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { playCancel } from "@/lib/sound";
import { useSettings, type Settings } from "@/lib/settings";
import styles from "./MemoryCard.module.css";

export interface MemoryCardHandle {
  open: () => void;
}

type Phase = "edit" | "saving" | "saved";

const ROWS: {
  key: keyof Pick<Settings, "motion" | "sound" | "ambience" | "crt" | "bit16">;
  label: string;
  help: string;
}[] = [
  { key: "motion", label: "Animation", help: "Full motion, or reduced for a calmer page." },
  { key: "sound", label: "Sound", help: "Menu blips and music. Off until you turn it on." },
  { key: "ambience", label: "Ambience", help: "Quiet background sound for each section (needs Sound on)." },
  { key: "crt", label: "CRT screen", help: "Scanlines and a curved-glass glow over the page." },
  { key: "bit16", label: "16-bit mode", help: "Re-draws the art with a limited, dithered palette." },
];

/**
 * N-06 / AN-44 Memory Card settings screen. Edit the slot, then Save: a progress bar fills
 * ("Saving. Do not remove the Memory Card."), the card is written, a check appears and the screen closes.
 * Cancel or Esc discards changes. Under reduced motion the save is instant.
 */
export function MemoryCard({ ref }: { ref?: Ref<MemoryCardHandle> }) {
  const { settings, update, reducedMotion } = useSettings();
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Settings>(settings);
  const [phase, setPhase] = useState<Phase>("edit");

  useImperativeHandle(ref, () => ({
    open() {
      setDraft(settings);
      setPhase("edit");
      dialog.current?.showModal();
    },
  }));

  const valueText = (k: (typeof ROWS)[number]["key"]) =>
    k === "motion" ? (draft.motion === "full" ? "FULL" : "REDUCED") : draft[k] ? "ON" : "OFF";

  const toggle = (k: (typeof ROWS)[number]["key"]) =>
    setDraft((d) =>
      k === "motion" ? { ...d, motion: d.motion === "full" ? "reduced" : "full" } : { ...d, [k]: !d[k] },
    );

  const save = () => {
    const commit = () =>
      update({
        motion: draft.motion,
        sound: draft.sound,
        ambience: draft.ambience,
        crt: draft.crt,
        bit16: draft.bit16,
      });
    if (reducedMotion || draft.motion === "reduced") {
      commit();
      dialog.current?.close();
      return;
    }
    setPhase("saving");
    window.setTimeout(() => {
      commit();
      setPhase("saved");
      window.setTimeout(() => dialog.current?.close(), 700);
    }, 1300);
  };

  return (
    <dialog ref={dialog} className={styles.screen} aria-labelledby="mc-title" onCancel={() => setPhase("edit")}>
      <div className={styles.frame}>
        <header className={styles.head}>
          <h2 id="mc-title" className={styles.title}>
            Memory Card
          </h2>
          <p className={styles.sub}>Settings are saved on this device only.</p>
        </header>

        <div className={styles.slots}>
          <section className={`${styles.slot} ${styles.active}`} aria-label="Slot 1, Slyderverse Monthly settings">
            <div className={styles.slotHead}>
              <span className={styles.chip} aria-hidden />
              <b>SLOT 1</b>
              <span>ENUK · SETTINGS</span>
            </div>
            <ul className={styles.rows}>
              {ROWS.map((r) => (
                <li key={r.key}>
                  <button
                    type="button"
                    className={styles.opt}
                    onClick={() => toggle(r.key)}
                    disabled={phase !== "edit"}
                    aria-describedby={`mc-${r.key}`}
                  >
                    <span>{r.label}</span>
                    <b data-on={valueText(r.key) === "OFF" || valueText(r.key) === "REDUCED" ? "false" : "true"}>
                      ◀ {valueText(r.key)} ▶
                    </b>
                  </button>
                  <p id={`mc-${r.key}`} className={styles.help}>
                    {r.help}
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <section className={`${styles.slot} ${styles.empty}`} aria-label="Slot 2, empty">
            <div className={styles.slotHead}>
              <span className={styles.chip} aria-hidden />
              <b>SLOT 2</b>
            </div>
            <p className={styles.noData}>NO DATA</p>
          </section>
        </div>

        <div className={styles.status} aria-live="polite">
          {phase === "saving" && (
            <>
              <p>Saving. Do not remove the Memory Card.</p>
              <div className={styles.bar}>
                <i />
              </div>
            </>
          )}
          {phase === "saved" && <p className={styles.ok}>✔ Saved to Slot 1</p>}
        </div>

        <footer className={styles.actions}>
          <button
            type="button"
            className={styles.cancel}
            onClick={() => {
              playCancel();
              dialog.current?.close();
            }}
            disabled={phase === "saving"}
          >
            Cancel
          </button>
          <button type="button" className={styles.save} onClick={save} disabled={phase !== "edit"}>
            Save
          </button>
        </footer>
      </div>
    </dialog>
  );
}
