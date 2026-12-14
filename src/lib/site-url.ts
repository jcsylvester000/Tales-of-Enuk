/**
 * The site's public origin, for metadata, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL on the host (e.g. https://enuk.example). On Vercel, the production domain is used
 * automatically when that is not set. Local builds fall back to localhost.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
