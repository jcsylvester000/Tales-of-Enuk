import localFont from "next/font/local";

/*
 * Self-hosted fonts (SIL Open Font License; see docs/CREDITS.md). No requests to Google at build or run time.
 * Roles follow the Brand Guide: serifs carry the soul, the sans carries the signal.
 */
export const bungee = localFont({
  src: "../fonts/bungee-latin-400-normal.woff2",
  variable: "--font-bungee",
  display: "swap",
  fallback: ["Arial Black", "sans-serif"],
});

export const cinzel = localFont({
  src: [
    { path: "../fonts/cinzel-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/cinzel-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-cinzel",
  display: "swap",
  preload: false, // QA-03: only the small ENUK wordmark uses it; don't let it compete with the first image
  fallback: ["Georgia", "serif"],
});

export const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const nunito = localFont({
  src: [
    { path: "../fonts/nunito-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/nunito-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/nunito-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-nunito",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

export const pressStart = localFont({
  src: "../fonts/press-start-2p-latin-400-normal.woff2",
  variable: "--font-press-start",
  display: "swap",
  fallback: ["Courier New", "monospace"],
});

/**
 * Talri, the alphabet of Enukar (the studio's own font, DEC-137; source 7 - Documentation/Enuk/Lore/Enukar/Talri.ttf).
 * Typing Latin letters gives Talri letters; th, sh and ch join by ligature. Only the Language pages use it, so it
 * does not preload; "block" keeps readers from seeing Latin letters flash in its place.
 */
export const talri = localFont({
  src: "../fonts/talri-400-normal.woff2",
  variable: "--font-talri",
  display: "block",
  preload: false,
});

export const fontVariables = [bungee, cinzel, cormorant, nunito, pressStart, talri].map((f) => f.variable).join(" ");
