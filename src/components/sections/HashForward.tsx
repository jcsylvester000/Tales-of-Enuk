"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Batch 10: before the split, sections were one long page with #anchors (e.g. /world#ring-heartlands). Links people
 * saved still arrive here with that hash, so forward them to the page that now holds that part.
 */
export function HashForward({ map }: { map: Record<string, string> }) {
  const router = useRouter();
  useEffect(() => {
    const to = map[window.location.hash.slice(1)];
    if (to) router.replace(to);
  }, [map, router]);
  return null;
}
