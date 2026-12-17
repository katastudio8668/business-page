"use client";

import { useEffect } from "react";

/**
 * Pointer and counter micro-interactions inspired by common CodePen patterns
 * (magnetic buttons, cursor spotlight, tilt cards, count-up stats),
 * reimplemented with transform/opacity only and full reduced-motion guards.
 */
export function Interactions() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    // Count-up stats: final value is already in the markup for no-JS/SEO.
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const target = Number(el.dataset.count || "0");
          const duration = 1400;
          let start: number | undefined;
          const tick = (now: number) => {
            start ??= now;
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      }, { threshold: 0.5 });
      counters.forEach(el => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    if (reduced || !finePointer) return () => cleanups.forEach(fn => fn());

    // Cursor spotlight glow following the pointer (rAF-throttled).
    const glow = document.querySelector<HTMLElement>(".cursor-glow");
    if (glow) {
      let raf = 0;
      let x = -400;
      let y = -400;
      const render = () => {
        raf = 0;
        glow.style.transform = `translate3d(${x - 210}px, ${y - 210}px, 0)`;
        glow.style.opacity = "1";
      };
      const onMove = (event: PointerEvent) => {
        x = event.clientX;
        y = event.clientY;
        if (!raf) raf = requestAnimationFrame(render);
      };
      const onLeave = () => { glow.style.opacity = "0"; };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        if (raf) cancelAnimationFrame(raf);
      });
    }

    // Mouse parallax: hero depth layers drift proportionally to data-depth.
    const hero = document.querySelector<HTMLElement>(".hero");
    const depthLayers = document.querySelectorAll<HTMLElement>("[data-depth]");
    if (hero && depthLayers.length) {
      let raf = 0;
      let nx = 0;
      let ny = 0;
      const render = () => {
        raf = 0;
        depthLayers.forEach(el => {
          const depth = Number(el.dataset.depth || "0");
          el.style.transform = `translate3d(${nx * depth * 520}px, ${ny * depth * 380}px, 0)`;
        });
      };
      const onMove = (event: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        nx = (event.clientX - rect.left) / rect.width - 0.5;
        ny = (event.clientY - rect.top) / rect.height - 0.5;
        if (!raf) raf = requestAnimationFrame(render);
      };
      const onLeave = () => {
        nx = 0;
        ny = 0;
        if (!raf) raf = requestAnimationFrame(render);
      };
      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
        if (raf) cancelAnimationFrame(raf);
      });
    }

    // Scroll parallax is CSS scroll/view-timeline driven where supported.
    // The JS fallback caches elements and document-space centres once, then
    // does arithmetic only per frame: no querySelector/getBoundingClientRect
    // layout reads while scrolling, and offscreen layers are skipped.
    const supportsViewTimeline = typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
    if (!supportsViewTimeline) {
      const specs: Array<[string, number]> = [[".parallax-word", 0.18], [".quote", -0.06], ["main > section .project-card", -0.035], ["main > section .capability, main > section .intro-statement, main > section .intro-stats", -0.04], ["main > section .section-heading-main", -0.04]];
      const layers = specs.flatMap(([sel, speed]) =>
        Array.from(document.querySelectorAll<HTMLElement>(sel), el => ({ el, speed, centre: 0, height: 0, last: Number.NaN })),
      );
      let raf = 0;
      const measure = () => {
        const y = window.scrollY;
        for (const layer of layers) {
          const rect = layer.el.getBoundingClientRect();
          layer.centre = rect.top + y + rect.height / 2;
          layer.height = rect.height;
          layer.last = Number.NaN;
        }
      };
      const renderScroll = () => {
        raf = 0;
        const viewportCentre = window.scrollY + innerHeight / 2;
        for (const layer of layers) {
          const distance = layer.centre - viewportCentre;
          if (Math.abs(distance) > innerHeight / 2 + layer.height / 2 + 80) continue;
          const offset = Math.round(Math.max(-56, Math.min(56, distance * layer.speed)) * 2) / 2;
          if (offset === layer.last) continue;
          layer.last = offset;
          layer.el.style.translate = `0 ${offset}px`;
        }
      };
      const schedule = () => { if (!raf) raf = requestAnimationFrame(renderScroll); };
      const onResize = () => { measure(); schedule(); };
      measure();
      renderScroll();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", onResize);
        if (raf) cancelAnimationFrame(raf);
      });
    }

    // Magnetic buttons: lean toward the pointer, spring back on leave.
    document.querySelectorAll<HTMLElement>(".button, .header-cta").forEach(el => {
      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        // Same gentle pull as the header consultation CTA for every
        // neon-hover button, so the glow reads instead of a strong jitter.
        const pullX = 0.045;
        const pullY = 0.07;
        const limit = 3;
        const x = Math.max(-limit, Math.min(limit, dx * pullX));
        const y = Math.max(-limit, Math.min(limit, dy * pullY));
        el.style.transform = `translate(${x}px, ${y}px)`;
      };
      const onLeave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    });

    // Tilt + spotlight position for cards and rows.
    document.querySelectorAll<HTMLElement>(".project-card, .process-card, .capability, .founder-proof article").forEach(el => {
      const tilt = el.classList.contains("project-card") || el.classList.contains("process-card");
      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        if (tilt) {
          const rotateX = (0.5 - py) * 5;
          const rotateY = (px - 0.5) * 6;
          el.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        }
      };
      const onLeave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    });

    return () => cleanups.forEach(fn => fn());
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}
