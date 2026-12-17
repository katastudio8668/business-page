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
    // sections that need it (Connect = solve the puzzle, Philosophy = one button
    // folds complexity into a solid core); scrolling to one makes the same robo jump there with the
    // sprite jump cycle, land, then play that section's action. Scrolling
    // back reverses the trip. No second guide figure exists in the DOM.
    //
    // Alignment rules (the previous seam-lane version jumped chaotically):
    // - ONE plain parabola in document coordinates, constant size, no
    //   shrink/clip/z-index tricks, so the robo never pops, sinks behind a
    //   section, or changes scale mid-flight.
    // - The path is phase-locked to the sprite: feet stay planted while
    //   the sprite crouches (first ~28%), travel only while it is airborne,
    //   and are planted again for the landing crouch (last ~18%).
    // - Switching sections uses overlap hysteresis, so when both anchors
    //   are on screen at once the target cannot flip back and forth and
    //   re-trigger jumps while the user is still scrolling.
    const guide = document.querySelector<HTMLElement>(".guide-robo");
    const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-guide-anchor]"));
    if (guide && anchors.length) {
      let current: string | null = null;
      let jumping = false;
      let raf = 0;
      let jumpRaf = 0;
      let spriteRaf = 0;
      const layerA = guide.querySelector<HTMLElement>(".guide-robo-sprite-a");
      const layerB = guide.querySelector<HTMLElement>(".guide-robo-sprite-b");
      // Smooth sprite timing: steps() frame cuts read as jerky, so two
      // stacked layers crossfade between adjacent frames. Each frame is
      // held clean for the first part of its interval, then blends into
      // the next with a smoothstep, giving continuous motion at any
      // duration without ghosting through the whole pose.
      const setFrame = (row: number, frame: number) => {
        if (!layerA || !layerB) return;
        const clamped = Math.max(0, Math.min(7, frame));
        const index = Math.min(6, Math.floor(clamped));
        const frac = clamped - index;
        const blendRaw = Math.max(0, Math.min(1, (frac - .45) / .55));
        const blend = blendRaw * blendRaw * (3 - 2 * blendRaw);
        layerA.style.backgroundPosition = `${index / 7 * 100}% ${row * 50}%`;
        layerB.style.backgroundPosition = `${Math.min(7, index + 1) / 7 * 100}% ${row * 50}%`;
        layerB.style.opacity = clamped >= 7 ? "0" : String(blend);
        if (clamped >= 7) layerA.style.backgroundPosition = `100% ${row * 50}%`;
      };
      const playSprite = (row: number, duration: number) => {
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        if (reduced) { setFrame(row, 7); return; }
        let start: number | undefined;
        const tick = (now: number) => {
          start ??= now;
          const t = Math.min(1, (now - start) / duration);
          // Ease frame time slightly so poses settle instead of snapping:
          // continuous frame position, crossfaded by setFrame.
          setFrame(row, t * 7);
          if (t < 1) { spriteRaf = requestAnimationFrame(tick); return; }
          spriteRaf = 0;
          setFrame(row, 7);
        };
        spriteRaf = requestAnimationFrame(tick);
      };
      const place = (rect: DOMRect) => {
        guide.style.width = `${rect.width}px`;
        guide.style.height = `${rect.height}px`;
        guide.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      };
      // How much of each anchor's section overlaps the middle band of the
      // viewport. The robo belongs to whichever section owns the middle.
      const overlaps = () => anchors.map(el => {
        const section = el.closest("section")?.getBoundingClientRect();
        const rect = el.getBoundingClientRect();
        const bandTop = innerHeight * .32;
        const bandBottom = innerHeight * .68;
        const overlap = section
          ? Math.max(0, Math.min(section.bottom, bandBottom) - Math.max(section.top, bandTop))
          : 0;
        return { id: el.dataset.guideAnchor || "", rect, overlap };
      }).filter(({ rect }) => rect.width > 0);
      const playAction = (id: string) => {
        guide.dataset.state = "landed";
        guide.dataset.action = id === "contact" ? "solve" : "core";
        playSprite(id === "contact" ? 1 : 2, 2600);
        // Animation fill holds the solved/core final frame as the idle pose.
      };
      const jumpTo = (id: string, rect: DOMRect) => {
        const wasHidden = current === null;
        const from = guide.getBoundingClientRect();
        current = id;
        if (reduced) { place(rect); playAction(id); return; }
        jumping = true;
        guide.dataset.state = "jumping";
        guide.dataset.action = "jump";
        // Document-space feet points: glued to the page, so scrolling
        // during the jump cannot drag the robo off its landing spot.
        const sx = window.scrollX;
        const sy = window.scrollY;
        const endFeet = { x: rect.left + sx + rect.width / 2, y: rect.bottom + sy };
        // From hidden: hop in place at the anchor (no long flight in from
        // off-screen, which read as coming from nowhere).
        const startFeet = wasHidden
          ? { ...endFeet }
          : { x: from.left + sx + from.width / 2, y: from.bottom + sy };
        const startW = wasHidden ? rect.width : from.width;
        const startH = wasHidden ? rect.height : from.height;
        const dist = Math.hypot(endFeet.x - startFeet.x, endFeet.y - startFeet.y);
        const duration = Math.round(Math.max(720, Math.min(1150, 680 + dist * .45)));
        const peak = Math.max(110, Math.min(190, 90 + dist * .12));
        guide.style.setProperty("--guide-jump-ms", `${duration}ms`);
        playSprite(0, duration);
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        let start: number | undefined;
        const frame = (now: number) => {
          start ??= now;
          const t = Math.min(1, (now - start) / duration);
          // Phase-locked to the sprite: crouch planted, airborne travel,
          // landing planted. Only the airborne window moves the feet.
          const air = Math.max(0, Math.min(1, (t - .28) / .54));
          const eased = air < .5 ? 2 * air * air : 1 - Math.pow(-2 * air + 2, 2) / 2;
          const feetX = lerp(startFeet.x, endFeet.x, eased);
          // sin^1.5: vertical velocity is zero at take-off and landing,
          // so the robo eases off the ground instead of jerking upward.
          const feetY = lerp(startFeet.y, endFeet.y, eased) - Math.pow(Math.sin(air * Math.PI), 1.5) * peak;
          const w = lerp(startW, rect.width, eased);
          const h = lerp(startH, rect.height, eased);
          guide.style.width = `${w}px`;
          guide.style.height = `${h}px`;
          guide.style.transform = `translate3d(${feetX - window.scrollX - w / 2}px, ${feetY - window.scrollY - h}px, 0)`;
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
        if (jumping) return;
        const list = overlaps();
        const ranked = [...list].sort((a, b) => b.overlap - a.overlap);
        const best = ranked[0];
        const mine = list.find(item => item.id === current);
        // Hide only when neither section owns any of the middle band and
        // the landed anchor has scrolled out of view entirely.
        if (!best || best.overlap <= 0) {
          if (current !== null && mine && (mine.rect.bottom < 0 || mine.rect.top > innerHeight)) {
            current = null;
            if (spriteRaf) cancelAnimationFrame(spriteRaf);
            spriteRaf = 0;
            setFrame(0, 0);
            guide.dataset.state = "hidden";
            guide.dataset.action = "idle";
          } else if (current !== null && mine) {
            place(mine.rect);
          }
          return;
        }
        if (best.id !== current) {
          // Hysteresis: a challenger must clearly own more of the middle
          // band than the current section before the robo jumps, so the
          // boundary zone cannot flip the target every scroll frame.
          if (current === null || best.overlap > (mine?.overlap ?? 0) + 90) {
            jumpTo(best.id, best.rect);
          } else if (mine) {
            place(mine.rect);
          }
          return;
        }
        place(best.rect);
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
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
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
