import type { MetadataRoute } from "next";
import { HEROES } from "@/content/heroes";
import { allPages } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";

/** QA-06: every public page (Batch 10: every tab of every section). Easter-egg pages, printables and the kit stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...allPages().map((p) => p.href), ...HEROES.map((h) => `/heroes/${h.slug}`)];
  return paths.map((p) => ({
    url: new URL(p, SITE_URL).toString(),
    changeFrequency: "weekly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
