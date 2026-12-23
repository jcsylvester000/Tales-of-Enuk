"use client";

import { useSyncExternalStore } from "react";
import { STAMPS, type StampId } from "@/content/arcade";

/**
 * Batch 18 The visitor's own save (Memory Card slot 2): stamps, Arcade Tokens, best scores and prizes.
 * One browser, localStorage only; nothing is sent anywhere. Storage can be missing or throw, so reads and writes are
 * wrapped and the page works without it (the save then lasts for this page view).
 */
export interface ArcadeSave {
  tokens: number;
  earned: number; // all-time tokens, for the save slot
  stamps: Partial<Record<StampId, string>>; // id -> ISO date
  best: Record<string, number>; // "smash" = high score; "rally:<cup>" = best time in seconds
  prizes: string[];
}
export const ARCADE_KEY = "enuk.arcade.v1";
const EMPTY: ArcadeSave = { tokens: 0, earned: 0, stamps: {}, best: {}, prizes: [] };

let save: ArcadeSave | null = null;
const subs = new Set<() => void>();

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);

function read(): ArcadeSave {
  if (save) return save;
  save = EMPTY;
  try {
    const raw = JSON.parse(localStorage.getItem(ARCADE_KEY) ?? "null") as Partial<ArcadeSave> | null;
    if (raw && typeof raw === "object") {
      const best: Record<string, number> = {};
      for (const [k, v] of Object.entries(raw.best ?? {})) if (num(v)) best[k] = num(v);
      const stamps: ArcadeSave["stamps"] = {};
      for (const s of STAMPS) {
        const d = raw.stamps?.[s.id];
        if (typeof d === "string") stamps[s.id] = d;
      }
      save = {
        tokens: num(raw.tokens),
        earned: num(raw.earned),
        stamps,
        best,
        prizes: Array.isArray(raw.prizes) ? raw.prizes.filter((p) => typeof p === "string") : [],
      };
    }
  } catch {
    /* no storage, or a damaged save: start fresh */
  }
  return save;
}

function write(next: ArcadeSave) {
  save = next;
  try {
    localStorage.setItem(ARCADE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: the save lasts for this page view only */
  }
  subs.forEach((f) => f());
}

export interface ArcadeToast {
  title: string;
  text: string;
}
export const ARCADE_TOAST = "enuk:arcade-toast";
const toast = (detail: ArcadeToast) => window.dispatchEvent(new CustomEvent(ARCADE_TOAST, { detail }));

/** Tokens a stamp is worth. */
export const STAMP_TOKENS = 5;

export function earnStamp(id: StampId) {
  const s = read();
  if (s.stamps[id]) return;
  const stamps = { ...s.stamps, [id]: new Date().toISOString() };
  write({ ...s, stamps, tokens: s.tokens + STAMP_TOKENS, earned: s.earned + STAMP_TOKENS });
  const def = STAMPS.find((x) => x.id === id);
  toast({ title: `Stamp earned: ${def?.name ?? id}`, text: `+${STAMP_TOKENS} Arcade Tokens` });
}

export function addTokens(n: number) {
  if (n <= 0) return;
  const s = read();
  write({ ...s, tokens: s.tokens + n, earned: s.earned + n });
}

/** Keep the better result. Returns true when it is a new best. */
export function setBest(key: string, value: number, lowerIsBetter = false): boolean {
  const s = read();
  const old = s.best[key];
  if (old !== undefined && (lowerIsBetter ? value >= old : value <= old)) return false;
  write({ ...s, best: { ...s.best, [key]: value } });
  return true;
}

export function buyPrize(id: string, price: number): boolean {
  const s = read();
  if (s.prizes.includes(id) || s.tokens < price) return false;
  write({ ...s, tokens: s.tokens - price, prizes: [...s.prizes, id] });
  return true;
}

export function resetArcade() {
  write(EMPTY);
}

function subscribe(f: () => void) {
  subs.add(f);
  const other = (e: StorageEvent) => {
    if (e.key !== ARCADE_KEY) return;
    save = null; // another tab played
    f();
  };
  window.addEventListener("storage", other);
  return () => {
    subs.delete(f);
    window.removeEventListener("storage", other);
  };
}

export function useArcade(): ArcadeSave {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
