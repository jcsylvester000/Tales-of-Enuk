import type { Metadata } from "next";
import { AtThePrinter } from "@/components/chrome/AtThePrinter";
import { SUBSCRIBE } from "@/content/site";

const section = SUBSCRIBE;

export const metadata: Metadata = { title: section.title, description: section.blurb };

export default function Page() {
  return <AtThePrinter section={section} batch={7} />;
}
