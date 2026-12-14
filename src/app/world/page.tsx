import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { HashForward } from "@/components/sections/HashForward";
import { Atlas } from "@/components/world/Atlas";
import { RINGS } from "@/content/regions";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/world");

export const metadata: Metadata = {
  alternates: { canonical: tab.href },
  title: tab.title,
  description: tab.blurb,
  openGraph: { images: [{ url: "/assets/og/world.jpg", width: 1200, height: 630, alt: "The world of Enuk" }] },
};

/** Old one-page anchors (/world#ring-heartlands, /world#guide, /world#<place>) → their new pages. */
const LEGACY: Record<string, string> = {
  guide: "/world/guide",
  ...Object.fromEntries(RINGS.map((r) => [`ring-${r.id}`, `/world/${r.id}`])),
  ...Object.fromEntries(RINGS.flatMap((r) => r.places.map((p) => [p.id, `/world/${r.id}#${p.id}`]))),
};

export default function WorldMapPage() {
  return (
    <PageTurn>
      <div>
        <HashForward map={LEGACY} />
        <Atlas />
      </div>
    </PageTurn>
  );
}
