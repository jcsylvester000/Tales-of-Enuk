import { NextResponse, type NextRequest } from "next/server";
import { HEROES } from "@/content/heroes";

const SLUGS = new Set(HEROES.map((h) => h.slug));

/**
 * Real 404s for unknown hero pages. With Cache Components the prerendered shell starts a 200 response before
 * the page's notFound() can run, so a wrong slug used to come back "200 + not-found UI" (a soft 404) under load.
 * Checking here runs before rendering (node_modules/next/dist/docs/app/guides/streaming.md, "The HTTP contract").
 * Unknown slugs are rewritten to a path no route matches, which Next answers with its not-found page and a 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!SLUGS.has(slug as (typeof HEROES)[number]["slug"])) {
    return NextResponse.rewrite(new URL("/__no-such-page", request.url));
  }
}

export const config = {
  matcher: "/heroes/:slug",
};
