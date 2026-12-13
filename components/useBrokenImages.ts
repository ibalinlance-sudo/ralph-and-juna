"use client";
import { useEffect, useState } from "react";

/**
 * Loads each photo in the background and reports the ones that fail (deleted file, bad link),
 * so slideshows can skip them instead of showing an empty frame. Also warms the cache, so a
 * slide is ready before it fades in.
 */
export function useBrokenImages(urls: (string | undefined)[]): Set<string> {
  const [broken, setBroken] = useState<Set<string>>(() => new Set());
  const list = [...new Set(urls.filter((u): u is string => !!u))];
  const key = list.join("\n");

  useEffect(() => {
    let alive = true;
    const imgs = list.map((src) => {
      const img = new Image();
      img.decoding = "async";
      img.onerror = () => { if (alive) setBroken((b) => (b.has(src) ? b : new Set(b).add(src))); };
      img.src = src;
      return img;
    });
    return () => { alive = false; imgs.forEach((img) => { img.onerror = null; }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return broken;
}
