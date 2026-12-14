import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTurn } from "@/components/chrome/PageTurn";
import { RegionPanels } from "@/components/world/RegionPanels";
import { RINGS, type RingId } from "@/content/regions";
import { tabByHref } from "@/content/site";

/** Batch 10 One page per ring: /world/frostfell, /world/heartlands, /world/meridian. */
export function generateStaticParams() {
  return RINGS.map((r) => ({ ring: r.id }));
}

const isRing = (x: string): x is RingId => RINGS.some((r) => r.id === x);

export async function generateMetadata({ params }: PageProps<"/world/[ring]">): Promise<Metadata> {
  const { ring } = await params;
  if (!isRing(ring)) return {};
  const tab = tabByHref(`/world/${ring}`);
  return {
    title: tab.title,
    description: tab.blurb,
    alternates: { canonical: tab.href },
    openGraph: { images: [{ url: "/assets/og/world.jpg", width: 1200, height: 630, alt: "The world of Enuk" }] },
  };
}

export default async function RingPage({ params }: PageProps<"/world/[ring]">) {
  const { ring } = await params;
  if (!isRing(ring)) notFound();
  return (
    <PageTurn>
      <div>
        <RegionPanels only={ring} />
      </div>
    </PageTurn>
  );
}
