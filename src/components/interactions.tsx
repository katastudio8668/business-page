"use client";

import { useEffect } from "react";

/**
 * Pointer and counter micro-interactions inspired by common CodePen patterns
 * (magnetic buttons, cursor spotlight, count-up stats),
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


    // One guide robo for the whole page. Invisible anchors mark the two
    // sections that need it (Connect = solve the puzzle, Philosophy = push
    // the module); scrolling to one makes the same robo jump there with the
    // sprite jump cycle, land, then play that section's action. Scrolling
    // back reverses the trip. No second guide figure exists in the DOM.
    // The trip follows the seam between the two sections in document
    // coordinates (so it moves with the page while scrolling instead of
    // drifting over copy in viewport coordinates): hop to the boundary
    // lane, traverse it shrunk with feet on the seam, then settle into the
    // anchor. While jumping the robo sits behind section copy (CSS
    // z-index) and is clipped at the boundary, so it never covers text;
    // only the landed action pose rises above the scene.
    const guide = document.querySelector<HTMLElement>(".guide-robo");
    const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-guide-anchor]"));
    if (guide && anchors.length) {
      let current: string | null = null;
      let jumping = false;
      let raf = 0;
      let jumpRaf = 0;
      const place = (rect: DOMRect) => {
        guide.style.width = `${rect.width}px`;
        guide.style.height = `${rect.height}px`;
        guide.style.clipPath = "";
        guide.style.opacity = "";
        guide.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      };
      const visibleAnchors = () => anchors
        .map(el => ({ id: el.dataset.guideAnchor || "", rect: el.getBoundingClientRect() }))
        .filter(({ rect }) => rect.width > 0 && rect.bottom > 70 && rect.top < innerHeight - 70);
      const playAction = (id: string) => {
        guide.dataset.state = "landed";
        guide.dataset.action = id === "contact" ? "solve" : "push";
        // Animation fill holds the solved/pushed final frame as the idle pose.
      };
      const jumpTo = (id: string, rect: DOMRect) => {
        const from = guide.getBoundingClientRect();
        const wasHidden = current === null;
        current = id;
        guide.dataset.state = "jumping";
        guide.dataset.action = "jump";
        if (reduced) { place(rect); playAction(id); return; }
        jumping = true;
        // Document-space feet points: the path is glued to the page, so
        // continued scrolling cannot drag the robo across the copy and the
        // landing needs no corrective snap.
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;
        const targetFeet = { x: rect.left + scrollX + rect.width / 2, y: rect.bottom + scrollY };
        const targetEl = anchors.find(el => el.dataset.guideAnchor === id);
        const section = targetEl?.closest("section")?.getBoundingClientRect();
        // The shared Connect/Philosophy boundary: Connect's bottom edge is
        // Philosophy's top edge, whichever side the robo is heading to.
        const seamY = section
          ? (id === "contact" ? section.bottom : section.top) + scrollY
          : targetFeet.y;
        const laneScale = .58;
        const startFeet = wasHidden
          ? { x: targetFeet.x - 190, y: seamY }
          : { x: from.left + scrollX + from.width / 2, y: from.bottom + scrollY };
        const startScale = wasHidden ? laneScale : from.width / rect.width;
        guide.style.width = `${rect.width}px`;
        guide.style.height = `${rect.height}px`;
        const easeInOut = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        const duration = 980;
        let start: number | undefined;
        const frame = (now: number) => {
          start ??= now;
          const t = Math.min(1, (now - start) / duration);
          // Three clear phases: hop onto the seam lane, traverse it with
          // two small hops (feet returning to the boundary line), settle.
          let feetX: number;
          let feetY: number;
          let scale: number;
          if (t < .18) {
            const p = easeInOut(t / .18);
            feetX = startFeet.x;
            feetY = lerp(startFeet.y, seamY, p) - Math.sin(p * Math.PI) * 54;
            scale = lerp(startScale, laneScale, p);
          } else if (t < .75) {
            const p = easeInOut((t - .18) / .57);
            feetX = lerp(startFeet.x, targetFeet.x, p);
            feetY = seamY - Math.abs(Math.sin(p * Math.PI * 2)) * 22;
            scale = laneScale;
          } else {
            const p = easeInOut((t - .75) / .25);
            feetX = targetFeet.x;
            feetY = lerp(seamY, targetFeet.y, p) - Math.sin(p * Math.PI) * 64;
            scale = lerp(laneScale, 1, p);
          }
          const viewFeetX = feetX - window.scrollX;
          const viewFeetY = feetY - window.scrollY;
          // transform-origin is the feet (50% 100%), so scaling shrinks the
          // robo onto the seam instead of floating it off the boundary.
          guide.style.transform = `translate3d(${viewFeetX - rect.width / 2}px, ${viewFeetY - rect.height}px, 0) scale(${scale})`;
          guide.style.opacity = wasHidden ? String(Math.min(1, t / .15)) : "1";
          // Boundary clip: heading down into Philosophy, nothing of the
          // robo (shadow included) spills below the seam while travelling;
          // it sinks behind the boundary and reappears landed in the scene.
          // Heading up, the Philosophy section itself (z-index above the
          // jumping robo) clips the part still below the seam.
          const seamViewY = seamY - window.scrollY;
          guide.style.clipPath = id === "philosophy"
            ? `inset(0 0 ${Math.max(0, viewFeetY - seamViewY)}px 0)`
            : "";
          if (t < 1) { jumpRaf = requestAnimationFrame(frame); return; }
          jumpRaf = 0;
          jumping = false;
          const target = anchors.find(el => el.dataset.guideAnchor === current);
          if (target) place(target.getBoundingClientRect());
          playAction(id);
          schedule();
        };
        jumpRaf = requestAnimationFrame(frame);
      };
      const update = () => {
        raf = 0;
        const candidates = visibleAnchors();
        if (!candidates.length) {
          if (current !== null && !jumping) {
            current = null;
            guide.dataset.state = "hidden";
            guide.dataset.action = "idle";
            guide.style.clipPath = "";
            guide.style.opacity = "";
          }
          return;
        }
        const centre = innerHeight / 2;
        candidates.sort((a, b) => Math.abs(a.rect.top + a.rect.height / 2 - centre) - Math.abs(b.rect.top + b.rect.height / 2 - centre));
        const next = candidates[0];
        if (next.id !== current) { if (!jumping) jumpTo(next.id, next.rect); return; }
        if (!jumping) place(next.rect);
      };
      const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        if (raf) cancelAnimationFrame(raf);
        if (jumpRaf) cancelAnimationFrame(jumpRaf);
      });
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

    // Spotlight position for rows/cards. Cards stay flat on hover: their
    // feedback is the neon border/glow in CSS, never a 3D tilt.
    document.querySelectorAll<HTMLElement>(".process-card, .capability, .founder-proof article, .intro-stats > li, .repo-card, .tech-tile, .faq-item, .estimator-result").forEach(el => {
      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      };
      const onLeave = () => {};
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
