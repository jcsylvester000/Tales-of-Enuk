"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { markRead } from "@/lib/arcade";

/** Batch 19 Ticks off each page of the issue as it is opened (this browser only). */
export function ReadTracker() {
  const path = usePathname();
  useEffect(() => markRead(path), [path]);
  return null;
}
