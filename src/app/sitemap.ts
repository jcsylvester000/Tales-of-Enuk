import type { MetadataRoute } from "next";
import { HEROES } from "@/content/heroes";
import { BACK_PAGES, SECTIONS, SUBSCRIBE } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";

/** QA-06: every public page. Hidden easter-egg pages, printables and the design kit stay out (they are noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...SECTIONS.map((s) => s.href),
    ...HEROES.map((h) => `/heroes/${h.slug}`),
    BACK_PAGES.href,
    SUBSCRIBE.href,
  ];
  return paths.map((p) => ({
    url: new URL(p, SITE_URL).toString(),
    changeFrequency: "weekly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
