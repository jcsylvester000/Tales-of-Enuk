import type { Metadata } from "next";
import { AdPage } from "@/components/backpages/AdPage";
import { ContestCard } from "@/components/backpages/ContestCard";
import { adById } from "@/content/ads";
import { CONTEST } from "@/content/backpages";
import pages from "../../pages.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/back-pages/contest");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BackPagesContestPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.paper}`} aria-label="Contest and advertisement">
        <div className={pages.ads}>
          <ContestCard contest={CONTEST} />
          <AdPage ad={adById("marta")} />
        </div>
      </section>
    </PageTurn>
  );
}
