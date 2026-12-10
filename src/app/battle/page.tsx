import type { Metadata } from "next";
import { AtThePrinter } from "@/components/chrome/AtThePrinter";
import { SECTIONS } from "@/content/site";

const section = SECTIONS[3];

export const metadata: Metadata = { title: section.title, description: section.blurb };

export default function Page() {
  return <AtThePrinter section={section} batch={6} />;
}
