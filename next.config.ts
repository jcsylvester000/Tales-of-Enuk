import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Hide the Next.js dev badge (bottom-left in `npm run dev`); errors still pop up when they happen.
  devIndicators: false,
  images: {
    // AVIF first, WebP fallback; sources in public/assets are WebP masters from `npm run assets`.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
    // QA-03: big background art that sits under a shade or scrim ships at 60; everything else at the default 75.
    qualities: [60, 75],
  },
  // The Talen Codex moved into the Language section (2026-12-15); keep old links working.
  async redirects() {
    return [
      { source: "/codex", destination: "/language/talen", permanent: true },
      // Batch 19: the Arcade became a section; the Monster Manual joined the Battle Guide.
      { source: "/quests/arcade", destination: "/arcade", permanent: true },
      { source: "/quests/rally", destination: "/arcade/rally", permanent: true },
      { source: "/quests/smash-and-clash", destination: "/arcade/smash-and-clash", permanent: true },
      { source: "/bestiary", destination: "/battle/bestiary", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
