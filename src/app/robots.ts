import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

/** QA-06: crawl everything public; keep the design kit and the printable sheets out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dev/", "/print/"] }],
    sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
