import { NextResponse, type NextRequest } from "next/server";
import { HEROES } from "@/content/heroes";
import { RINGS } from "@/content/regions";

const KNOWN: Record<string, Set<string>> = {
  heroes: new Set([...HEROES.map((h) => h.slug), "which-hero-are-you", "first-heroes"]),
  world: new Set([...RINGS.map((r) => r.id), "guide", "destinations"]), // Batch 10: /world/<ring> and /world/guide
};

/** Batch 12: destination pages /world/<ring>/<place>; only a place that belongs to that ring exists. */
const PLACES = new Set(RINGS.flatMap((r) => r.places.map((p) => `${r.id}/${p.id}`)));

/**
 * Real 404s for unknown hero and ring pages. With Cache Components the prerendered shell starts a 200 response
 * before the page's notFound() can run, so a wrong slug used to come back "200 + not-found UI" (a soft 404) under
 * load. Checking here runs before rendering (node_modules/next/dist/docs/app/guides/streaming.md, "The HTTP
 * contract"). Unknown slugs are rewritten to a path no route matches, which Next answers with its not-found page
 * and a 404.
 */
export function proxy(request: NextRequest) {
  const [, section = "", slug = "", sub] = request.nextUrl.pathname.replace(/\/$/, "").split("/");
  const ok = sub === undefined ? KNOWN[section]?.has(slug) : section === "world" && PLACES.has(`${slug}/${sub}`);
  if (!ok) {
    return NextResponse.rewrite(new URL("/__no-such-page", request.url));
  }
}

export const config = {
  matcher: ["/heroes/:slug", "/world/:slug", "/world/:slug/:place"],
};
