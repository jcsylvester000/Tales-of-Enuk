import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { GuideSpread } from "@/components/world/GuideSpread";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/world/guide");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
  openGraph: { images: [{ url: "/assets/og/world.jpg", width: 1200, height: 630, alt: "The world of Enuk" }] },
};

export default function WorldGuidePage() {
  return (
    <PageTurn>
      <div>
        <GuideSpread />
      </div>
    </PageTurn>
  );
}
