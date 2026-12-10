import type { Metadata } from "next";
import { GameOver } from "@/components/gameover/GameOver";

export const metadata: Metadata = { title: "Game Over (page not found)", robots: { index: false } };

export default function NotFound() {
  return <GameOver />;
}
