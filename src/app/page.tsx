import { PageTurn } from "@/components/chrome/PageTurn";
import { TitleGate } from "@/components/cover/TitleGate";
import { Cover } from "@/components/cover/Cover";
import { Daily } from "@/components/daily/Daily";
import { ContentsStrip } from "@/components/cover/ContentsStrip";
import { FalloutCard } from "@/components/cover/FalloutCard";
import { AttractMode } from "@/components/cover/AttractMode";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * QA-06 structured data. Only facts already public on the site: single-player (DEC-022), RPG, the studio as
 * author. No platforms, price or release date until they are announced.
 */
const VIDEO_GAME_LD = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "ENUK – Tales of Luna",
  url: SITE_URL,
  image: new URL("/assets/og/default.jpg", SITE_URL).toString(),
  description:
    "A single-player HD-2D fantasy RPG: seven heroes, three rings of a living world, and a secret turning beneath it all.",
  genre: ["Role-playing", "Fantasy"],
  playMode: "SinglePlayer",
  numberOfPlayers: { "@type": "QuantitativeValue", value: 1 },
  author: { "@type": "Organization", name: "The Enuk studio" },
};

/** Page 01: the title gate (first visit only), the cover, and the table of contents. */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify of our own constant; "<" is escaped so the payload can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(VIDEO_GAME_LD).replace(/</g, "\\u003c") }}
      />
      <TitleGate />
      <PageTurn>
        <main id="main">
          <Cover />
          <ContentsStrip />
          <Daily quiz />
        </main>
      </PageTurn>
      <FalloutCard />
      <AttractMode />
    </>
  );
}
