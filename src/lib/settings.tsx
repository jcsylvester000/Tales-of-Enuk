"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { setCuesEnabled } from "./sound";

/**
 * Visitor settings (S-08): motion, sound, CRT overlay, 16-bit mode, and whether the title gate was seen.
 * Stored per browser in localStorage. Storage can be missing or throw (private mode, blocked storage),
 * so every read and write is wrapped; the site works the same without it.
 */
export type MotionPref = "full" | "reduced";
export interface Settings {
  motion: MotionPref;
  sound: boolean;
  ambience: boolean; // section background sound; only ever plays while `sound` is on
  crt: boolean;
  bit16: boolean;
  seenGate: boolean;
}

export const SETTINGS_KEY = "enuk.settings.v1";

export const DEFAULT_SETTINGS: Settings = {
  motion: "full",
  sound: false, // never play audio before the visitor opts in
  ambience: true,
  crt: true,
  bit16: false,
  seenGate: false,
};

function systemPrefersReduced(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function readSettings(): Settings {
  const base: Settings = { ...DEFAULT_SETTINGS, motion: systemPrefersReduced() ? "reduced" : "full" };
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw) as Partial<Settings>;
    return {
      motion: saved.motion === "reduced" || saved.motion === "full" ? saved.motion : base.motion,
      sound: typeof saved.sound === "boolean" ? saved.sound : base.sound,
      ambience: typeof saved.ambience === "boolean" ? saved.ambience : base.ambience,
      crt: typeof saved.crt === "boolean" ? saved.crt : base.crt,
      bit16: typeof saved.bit16 === "boolean" ? saved.bit16 : base.bit16,
      seenGate: typeof saved.seenGate === "boolean" ? saved.seenGate : base.seenGate,
    };
  } catch {
    return base;
  }
}

function writeSettings(s: Settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: settings last for this page view only */
  }
}

/** Mirror settings onto <html> so CSS can react without re-rendering React trees. */
function applyToDocument(s: Settings) {
  const el = document.documentElement;
  el.dataset.motion = s.motion;
  el.dataset.crt = s.crt ? "on" : "off";
  el.dataset.bit16 = s.bit16 ? "on" : "off";
  el.dataset.gate = s.seenGate ? "seen" : "show";
}

/**
 * Runs before first paint (inlined in <head>) so reduced-motion and CRT choices never flash.
 * Keep it dependency-free and tiny.
 */
export const SETTINGS_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,r=false;try{r=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}var s={};try{s=JSON.parse(localStorage.getItem('${SETTINGS_KEY}')||'{}')||{}}catch(e){}d.dataset.motion=(s.motion==='full'||s.motion==='reduced')?s.motion:(r?'reduced':'full');d.dataset.crt=s.crt===false?'off':'on';d.dataset.bit16=s.bit16===true?'on':'off';d.dataset.gate=s.seenGate===true?'seen':'show'}catch(e){}})();`;

interface SettingsContextValue {
  settings: Settings;
  ready: boolean; // false until localStorage has been read on the client
  update: (patch: Partial<Settings>) => void;
  reducedMotion: boolean;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Reading storage must happen after mount; doing it during render would break hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(readSettings());
    setReady(true);
  }, []);

  useEffect(() => {
    setCuesEnabled(ready && settings.sound);
  }, [ready, settings.sound]);

  useEffect(() => {
    if (!ready) return;
    applyToDocument(settings);
    writeSettings(settings);
  }, [settings, ready]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const value = useMemo(
    () => ({ settings, ready, update, reducedMotion: settings.motion === "reduced" }),
    [settings, ready, update],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}
