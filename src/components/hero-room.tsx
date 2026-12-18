"use client";

import { useTheme } from "@/components/preferences";

/**
 * Hero room plate as a real <picture>: the browser picks the mobile
 * (1024w) or desktop (1600w) file by viewport via <source media>, so a
 * phone never downloads the desktop plate and a desktop never gets the
 * softer mobile one. Theme picks day/night; the pre-paint preload in
 * layout.tsx fetches exactly the same variant this renders, so the LCP
 * image is discovered in <head> and reused, not downloaded twice.
 * Decorative only — the desk scene and headline carry the meaning.
 */
export function HeroRoom() {
  const theme = useTheme();
  const plate = theme === "light" ? "room-day" : "room-night";
  return (
    <picture className="hero-bg">
      <source
        media="(max-width: 700px)"
        srcSet={`/images/${plate}-mobile.svg 1024w`}
        sizes="100vw"
      />
      <source
        media="(min-width: 701px)"
        srcSet={`/images/${plate}.svg 1600w`}
        sizes="100vw"
      />
      <img
        className="hero-bg-img"
        src={`/images/${plate}.svg`}
        srcSet={`/images/${plate}-mobile.svg 1024w, /images/${plate}.svg 1600w`}
        sizes="100vw"
        alt=""
        width={1600}
        height={1200}
        fetchPriority="high"
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}
