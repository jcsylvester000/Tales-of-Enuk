"use client";

import { useSyncExternalStore } from "react";
import { STAMPS, type StampId } from "@/content/arcade";
import { allPages } from "@/content/site";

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
  /** Batch 19: pages of the issue already opened, and the last one (for "pick up where you left off"). */
  read: string[];
  last?: string;
  /** Batch 19: the creature of the day. `day` is a local day number, `pick` the enemy id that was guessed. */
  daily?: { day: number; pick: string; streak: number };
  /** Batch 19: the hero the quiz matched, by slug. */
  hero?: string;
}
export const ARCADE_KEY = "enuk.arcade.v1";
const EMPTY: ArcadeSave = { tokens: 0, earned: 0, stamps: {}, best: {}, prizes: [], read: [] };

const PAGES = allPages().map((p) => p.href);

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
        read: Array.isArray(raw.read) ? PAGES.filter((h) => raw.read!.includes(h)) : [],
        last: PAGES.find((h) => h === raw.last),
        daily:
          raw.daily && num(raw.daily.day) && typeof raw.daily.pick === "string"
            ? { day: raw.daily.day, pick: raw.daily.pick, streak: Math.max(1, num(raw.daily.streak)) }
            : undefined,
        hero: typeof raw.hero === "string" ? raw.hero : undefined,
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

/** Batch 19 Remember that a page of the issue was opened. Reading all of them earns a stamp. */
export function markRead(href: string) {
  if (!PAGES.includes(href)) return;
  const s = read();
  const fresh = !s.read.includes(href);
  const last = href === "/" ? s.last : href;
  if (!fresh && last === s.last) return;
  write({ ...s, last, read: fresh ? [...s.read, href] : s.read });
  if (read().read.length === PAGES.length) earnStamp("reader");
}

/** Today as a local day number, so the daily page turns over at the visitor's own midnight. */
export function today(): number {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}

export const DAILY_RIGHT = 3;
export const DAILY_WRONG = 1;

/** One guess a day. Coming back the next day keeps the streak, right or wrong. */
export function guessDaily(day: number, pick: string, right: boolean) {
  const s = read();
  if (s.daily?.day === day) return;
  const streak = s.daily?.day === day - 1 ? s.daily.streak + 1 : 1;
  const n = right ? DAILY_RIGHT : DAILY_WRONG;
  write({ ...s, daily: { day, pick, streak }, tokens: s.tokens + n, earned: s.earned + n });
  if (right) earnStamp("daily");
}

export function setHero(slug: string) {
  write({ ...read(), hero: slug });
  earnStamp("hero");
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
