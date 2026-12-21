import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/assets";
import pages from "../../pages.module.css";
import styles from "../quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import { SIEGE_FOES } from "@/content/quests";
import { DangerMeter } from "@/components/world/DangerMeter";
import { SiegeFilter } from "@/components/quests/SiegeFilter";

const tab = tabByHref("/quests/sieges");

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

/** Batch 12 The four Chapter III fort sites from the Locations and Levels storyboard. */
const FORTS = [
  {
    id: "lv-fortress-01",
    name: "Timberline Keep",
    note: "where the forest meets the snow",
    alt: "Storyboard: a stone keep among pines on the snow line, with an army marching up the road towards it.",
  },
  {
    id: "lv-fortress-02",
    name: "Mistveil Bastion",
    note: "a castle above a river gorge, wrapped in mist",
    alt: "Storyboard: a walled castle over a misty river gorge with waterfalls and bridges, enemies closing in.",
  },
  {
    id: "lv-fortress-03",
    name: "Sunken Watch",
    note: "a fort between glowing chasms",
    alt: "Storyboard: a fort on a rock island between canyons of glowing blue water, troops crossing the bridges.",
  },
  {
    id: "lv-fortress-04",
    name: "Canopy Citadel",
    note: "a gold-domed citadel high in the trees",
    alt: "Storyboard: a gold-domed citadel on a cliff of giant trees, with an army climbing the switchback road.",
  },
];

export default function QuestSiegesPage() {
  return (
    <PageTurn>
      <section className={pages.block} id="sieges" aria-labelledby="sieges-h">
        <div className={styles.siege}>
          <figure>
            <Pic
              id="sb-c3-s02-d"
              alt="Storyboard: heroes on the walls of a fortress as enemies swarm the gate."
              sizes="(max-width: 900px) 90vw, 560px"
            />
            <figcaption>Storyboard concept. The finished battle will look different.</figcaption>
          </figure>
          <div>
            <h2 id="sieges-h" className={pages.h2}>
              Fortification Battles
            </h2>
            <p className={pages.lede}>
              Some towns need more than a hero. Plan the walls, place the turrets and traps, then hold the line.
            </p>
            <ul className={styles.rules}>
              <li>Attacks come in rounds, each one tougher than the last.</li>
              <li>Between rounds you get a moment to repair and build.</li>
              <li>Turrets and traps take their own turns, right alongside your heroes.</li>
            </ul>
          </div>
        </div>
        <div>
          <h3 className={`${pages.h2} ${pages.stripHead}`} id="forts-h">
            Four forts on the frontier
          </h3>
          <p className={pages.lede}>
            In the Heartlands the walls you defend are real places on the map. Here are four of them, armies already on
            the road.
          </p>
          <ul className={pages.strip} aria-labelledby="forts-h" data-testid="forts">
            {FORTS.map((f) => (
              <li key={f.id}>
                <figure className={pages.figure}>
                  <Pic id={f.id} alt={f.alt} sizes="(max-width: 900px) 90vw, 560px" />
                  <figcaption>
                    <strong>{f.name}</strong> · {f.note}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={`${pages.h2} ${pages.stripHead}`} id="foes-h">
            Know your siege foes
          </h3>
          <p className={pages.lede}>
            Cut out and keep on the battlements. The whole siege bestiary so far: {SIEGE_FOES.length} of the things that
            come over the hill when the drums start, sorted by family, with our advice on each.
          </p>
          <SiegeFilter>
            <ul className={styles.foes} aria-labelledby="foes-h" data-testid="siege-foes">
              {SIEGE_FOES.map((f) => (
                <li key={f.id} className={styles.foe} data-family={f.family}>
                  <div className={styles.foeArt}>
                    <Pic id={f.id} alt={f.alt} sizes="(max-width: 700px) 70vw, 280px" />
                  </div>
                  <h4 className={styles.foeName}>{f.name}</h4>
                  <dl className={styles.foeFacts}>
                    <dt>Spot it</dt>
                    <dd>{f.spot}</dd>
                    <dt>What it does</dt>
                    <dd>{f.job}</dd>
                    <dt>Our tip</dt>
                    <dd>{f.tip}</dd>
                    <dt>Threat</dt>
                    <dd>
                      <DangerMeter level={f.threat} label="Threat" />
                    </dd>
                  </dl>
                </li>
              ))}
            </ul>
          </SiegeFilter>
          <p className={pages.note}>Concept art: the finished enemies will look different.</p>
        </div>
      </section>
    </PageTurn>
  );
}
