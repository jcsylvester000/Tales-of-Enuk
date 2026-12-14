import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/assets";
import pages from "../../pages.module.css";
import styles from "../quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/quests/hunt");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
  openGraph: {
    images: [
      {
        url: "/assets/og/quests.jpg",
        width: 1200,
        height: 630,
        alt: "A buggy at a dig site above a golden desert vault",
      },
    ],
  },
};

function Pic({ id, alt, sizes }: { id: string; alt: string; sizes: string }) {
  const a = asset(id);
  return <Image src={a.src} alt={alt} width={a.width} height={a.height} sizes={sizes} />;
}

export default function QuestHuntPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.paper} tex-paper`} id="hunt" aria-labelledby="hunt-h">
        <div className={styles.hunt}>
          <div>
            <h2 id="hunt-h" className={pages.h2}>
              The Hunt
            </h2>
            <p className={pages.lede}>
              Ten bounty posters across the Heartlands, each one a legendary beast. Follow the clues into the wild, win
              the fight, and bring back proof.
            </p>
            <ul className={styles.rules}>
              <li>Sell hides and cores to poachers for gold.</li>
              <li>Or take them to a master armourer and craft elemental armour.</li>
            </ul>
            <p>
              <Link href="/world/heartlands" transitionTypes={["page-back"]}>
                See the bounty board on the World map
              </Link>
            </p>
          </div>
          <ul className={styles.trophies}>
            <li>
              <Pic
                id="q-hunt-hide"
                alt="A rolled beast hide tied with rope, with a claw hanging from it."
                sizes="200px"
              />
              <strong>Hide</strong>
            </li>
            <li>
              <Pic id="q-hunt-core" alt="A glowing green beast core set in a thorny gold frame." sizes="200px" />
              <strong>Core</strong>
            </li>
          </ul>
        </div>
      </section>
    </PageTurn>
  );
}
