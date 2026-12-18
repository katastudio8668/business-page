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

    // Anchor navigation must measure real section heights. Below-fold
    // sections use content-visibility with a 900px intrinsic estimate, so
    // a native jump from the top can land a whole section past the target
    // (FAQ -> Products) once the skipped sections render at full height.
    // Render every section first, force layout, then scroll; the class is
    // removed after the smooth scroll settles so the performance skip
    // resumes for ordinary scrolling.
    let anchorTimer = 0;
    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      document.documentElement.classList.add("anchor-nav");
      void document.body.offsetHeight;
      history.pushState(null, "", link.hash);
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      window.clearTimeout(anchorTimer);
      anchorTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("anchor-nav");
      }, reduced ? 50 : 1600);
    };
    document.addEventListener("click", onAnchorClick);
    cleanups.push(() => {
      document.removeEventListener("click", onAnchorClick);
      window.clearTimeout(anchorTimer);
      document.documentElement.classList.remove("anchor-nav");
    });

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


    // AOS-style entrances: the scroll-scrubbed view() timeline version
    // was barely visible (progress tied to scroll position, and large
    // cards inside content-visibility sections could sit dimmed), so
    // entrances are now time-based transitions triggered once by an
    // IntersectionObserver, like AOS itself. Initial poses only apply
    // under html.kata-aos-init/.kata-aos-ready, which this effect adds,
    // so no-JS and reduced-motion visitors always see final content.
    const aosEls = Array.from(document.querySelectorAll<HTMLElement>("[data-kata-aos]"));
    if (!reduced && aosEls.length) {
      const root = document.documentElement;
      root.classList.add("kata-aos-init");
      // Paint the initial poses without a transition, then enable the
      // transition and start observing on the next frame.
      const raf = requestAnimationFrame(() => {
        root.classList.replace("kata-aos-init", "kata-aos-ready");
        if (!("IntersectionObserver" in window)) {
          aosEls.forEach(el => el.classList.add("kata-aos-in"));
          return;
        }
        const io = new IntersectionObserver(entries => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            // Trigger on entry, and also settle anything already above
            // the viewport (anchor jump / fast scroll past it) so no
            // card can stay dimmed behind the reader.
            if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
              el.classList.add("kata-aos-in");
              io.unobserve(el);
            }
          }
        }, { threshold: 0.08, rootMargin: "120px 0px -8% 0px" });
        aosEls.forEach(el => io.observe(el));
        cleanups.push(() => io.disconnect());
      });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        root.classList.remove("kata-aos-init", "kata-aos-ready");
      });
    }

    // One guide robo for the whole page. Invisible anchors mark the
    // sections that need it (Connect = solve the puzzle, Philosophy =
    // solve a 2x2 Rubik's cube); scrolling to one makes the same robo jump there with the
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
      // Facing: the jump sprite's raised/leading arm is on the viewer's
      // left, so native scaleX(1) faces left. Travelling right mirrors
      // to -1 so the robo faces where it is going, never backwards; the
      // mirror is animated through scaleX 0 (a turn in the air), never
      // snapped, and eases back to 1 on landing so the solve/Rubik props
      // end up on the content side again.
      let facing = 1;
      let lean = 0;
      let landedPose: { row: number; frame: number } | null = null;
      // Action completion bookkeeping: a token invalidates stale
      // completion timers when a new jump/action supersedes them, and
      // leftBand remembers the section lost the middle band while its
      // anchor stayed on screen, so returning replays the action
      // instead of only re-placing the robo on the final pose.
      let actionToken = 0;
      let actionTimer = 0;
      let actionDone = true;
      let leftBand = false;
      let greetedId: string | null = null;
      let scrollVelocity = 0;
      let lastScrollY = window.scrollY;
      let lastScrollTime = performance.now();
      const puzzleScene = document.querySelector<HTMLElement>(".contact-robo");
      const ladder = document.querySelector<HTMLElement>(".guide-ladder");
      const layerA = guide.querySelector<HTMLImageElement>(".guide-robo-sprite-a");
      const layerB = guide.querySelector<HTMLImageElement>(".guide-robo-sprite-b");
      // The 11-row guide sheet is ~1.6 MB in its SVG wrapper and is not
      // visible in the hero. Keep it out of the LCP/network critical path:
      // start it on first scroll (well before the first guide section),
      // on a deep-link/restored scroll position, or during idle time.
      let guideSpriteRequested = false;
      const ensureGuideSprite = () => {
        if (guideSpriteRequested) return;
        guideSpriteRequested = true;
        for (const layer of [layerA, layerB]) {
          const src = layer?.dataset.src;
          if (layer && src && !layer.getAttribute("src")) layer.src = src;
        }
      };
      let guideIdleTimer = 0;
      let guideIdleCallback = 0;
      const scheduleGuideSprite = () => {
        const idle = window as Window & {
          requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
          cancelIdleCallback?: (id: number) => void;
        };
        if (idle.requestIdleCallback) {
          guideIdleCallback = idle.requestIdleCallback(ensureGuideSprite, { timeout: 5000 });
        } else {
          guideIdleTimer = window.setTimeout(ensureGuideSprite, 5000);
        }
      };
      if (window.scrollY > 40 || window.location.hash.length > 1) ensureGuideSprite();
      else if (document.readyState === "complete") scheduleGuideSprite();
      else window.addEventListener("load", scheduleGuideSprite, { once: true });
      const smooth = (t: number) => t * t * (3 - 2 * t);
      // One pose on one strip layer, moved by transform only. Percent
      // translates are relative to the strip itself (8 frames x 11 rows).
      const setLayer = (layer: HTMLElement | null, row: number, frame: number) => {
        if (!layer) return;
        layer.style.transform = `translate3d(${-frame / 8 * 100}%, ${-row / 11 * 100}%, 0)`;
      };
      // Continuous pose at fractional frame position. The blend window
      // is short (last 35% of each interval): holding two different AI
      // poses semi-transparent for most of the interval read as ghosting
      // / frame jumping, so each pose stays clean, then morphs quickly.
      const renderPose = (row: number, frame: number, from?: { row: number; frame: number }, fromBlend = 0) => {
        if (!layerA || !layerB) return;
        const clamped = Math.max(0, Math.min(7, frame));
        if (from && fromBlend < 1) {
          // Scene change (landed action -> jump, jump -> action): morph
          // from the previous final pose instead of snapping rows.
          setLayer(layerA, from.row, from.frame);
          const index = Math.min(7, Math.round(clamped));
          setLayer(layerB, row, index);
          layerB.style.opacity = String(smooth(Math.max(0, Math.min(1, fromBlend))));
          return;
        }
        const index = Math.min(6, Math.floor(clamped));
        const frac = clamped - index;
        const blendRaw = Math.max(0, Math.min(1, (frac - .65) / .35));
        setLayer(layerA, row, index);
        setLayer(layerB, row, Math.min(7, index + 1));
        layerB.style.opacity = clamped >= 7 ? "0" : String(smooth(blendRaw));
        if (clamped >= 7) setLayer(layerA, row, 7);
      };
      const setFrame = (row: number, frame: number) => renderPose(row, frame);
      // Play a row; optionally morph in from a previous pose and turn
      // facing back to 1 over the same blend-in window.
      const playSprite = (row: number, duration: number, from?: { row: number; frame: number }, onDone?: () => void, endFrame = 7) => {
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        spriteRaf = 0;
        if (reduced) { facing = 1; setFrame(row, endFrame); onDone?.(); return; }
        duration = duration / Math.max(.82, Math.min(1.65, .82 + scrollVelocity * .32));
        const blendMs = from ? 340 : 0;
        const facingFrom = facing;
        let start: number | undefined;
        const tick = (now: number) => {
          start ??= now;
          const elapsed = now - start;
          const t = Math.min(1, elapsed / duration);
          if (from && elapsed < blendMs) {
            const k = elapsed / blendMs;
            facing = Math.cos(Math.acos(Math.max(-1, Math.min(1, facingFrom))) * (1 - smooth(k)));
            renderPose(row, t * endFrame, from, k);
          } else {
            facing = 1;
            renderPose(row, t * endFrame);
          }
          if (t < 1) { spriteRaf = requestAnimationFrame(tick); return; }
          spriteRaf = 0;
          facing = 1;
          setFrame(row, endFrame);
          onDone?.();
        };
        spriteRaf = requestAnimationFrame(tick);
      };
      // Fixed 288x300 box, scaled by transform: resizing width/height
      // every frame forced layout + sprite rescale and dropped frames.
      const applyTransform = (left: number, top: number, scale: number) => {
        guide.style.transform = `translate3d(${Math.round(left * 2) / 2}px, ${Math.round(top * 2) / 2}px, 0) scale(${facing * scale}, ${scale}) rotate(${lean}deg)`;
      };
      const place = (rect: DOMRect) => {
        const scale = rect.width / 288;
        // Anchor bottom = feet; transform-origin is 50% 100%, so the
        // scaled box bottom stays on the anchor bottom.
        applyTransform(rect.left + rect.width / 2 - 144, rect.bottom - 300, scale);
      };
      // How much of each anchor's section overlaps the middle band of the
      // viewport. The robo belongs to whichever section owns the middle.
      const overlaps = () => anchors.map(el => {
        const id = el.dataset.guideAnchor || "";
        const rect = el.getBoundingClientRect();
        const bandTop = innerHeight * .32;
        const bandBottom = innerHeight * .68;
        // Process triggers off the companion card itself, not the whole
        // section, so the climb down happens while the card is on
        // screen instead of below the fold. Scaled to stay comparable
        // with section overlaps for the hysteresis check.
        const box = id === "process"
          ? el.closest(".process-card")?.getBoundingClientRect()
          : id === "technology"
            ? el.closest(".tech-wall-wrap")?.getBoundingClientRect()
            : el.closest("section")?.getBoundingClientRect();
        const raw = box
          ? Math.max(0, Math.min(box.bottom, bandBottom) - Math.max(box.top, bandTop))
          : 0;
        return { id, rect, overlap: id === "process" || id === "technology" ? raw * 1.8 : raw };
      }).filter(({ rect }) => rect.width > 0);
      const hideLadder = () => {
        if (!ladder) return;
        ladder.style.opacity = "0";
        ladder.style.visibility = "hidden";
      };
      const playAction = (id: string) => {
        guide.dataset.state = "landed";
        hideLadder();
        const token = ++actionToken;
        if (actionTimer) window.clearTimeout(actionTimer);
        actionTimer = 0;
        actionDone = false;
        // Seated greetings: Process waves exactly once and holds the
        // wave; Technology gives one thumbs-up and holds it. Re-entering
        // the band while still seated never repeats either greeting.
        if (id === "process" || id === "technology") {
          const finalFrame = id === "technology" ? 7 : 5;
          const startFrame = id === "technology" ? 6 : 4;
          guide.dataset.action = id === "process" ? "sit" : id;
          landedPose = { row: 3, frame: finalFrame };
          facing = 1;
          if (reduced || greetedId === id) {
            greetedId = id;
            actionDone = true;
            setFrame(3, finalFrame);
            return;
          }
          greetedId = id;
          if (spriteRaf) cancelAnimationFrame(spriteRaf);
          const duration = 1250 / Math.max(.82, Math.min(1.65, .82 + scrollVelocity * .32));
          let start: number | undefined;
          const tick = (now: number) => {
            if (token !== actionToken || current !== id) { spriteRaf = 0; return; }
            start ??= now;
            const t = Math.min(1, (now - start) / duration);
            facing = 1;
            if (id === "technology") {
              renderPose(3, startFrame + smooth(t) * (finalFrame - startFrame));
            } else if (t < .18) renderPose(3, startFrame); else if (t < .5) renderPose(3, startFrame + smooth((t - .18) / .32));
            else if (t < .72) renderPose(3, finalFrame - .45 * smooth((t - .5) / .22));
            else if (t < 1) renderPose(3, finalFrame - .45 + .45 * smooth((t - .72) / .28));
            if (t < 1) { spriteRaf = requestAnimationFrame(tick); return; }
            spriteRaf = 0;
            actionDone = true;
            setFrame(3, finalFrame);
          };
          spriteRaf = requestAnimationFrame(tick);
          return;
        }
        // Every section gets its own dedicated sprite row, matched to
        // its content, so no action repeats across sections: About
        // unfurls the journey timeline, Solutions assembles four modules
        // into a gateway, Estimator works the abacus/calendar into a
        // schedule bar, Connect solves the puzzle, Philosophy solves a
        // 2x2 Rubik's cube, GitHub pushes commits through a branch merge and
        // plants a flag, FAQ sorts question bubbles into a checked
        // answer, Products opens the showcase case and presents it.
        // (Process/Technology above share only the ladder climb the
        // user asked for; their seated finales differ: wave vs thumbs-up.)
        const actions: Record<string, { action: string; row: number; end: number; duration: number }> = {
          about: { action: "timeline", row: 5, end: 7, duration: 2600 },
          solutions: { action: "gateway", row: 6, end: 7, duration: 2600 },
          estimator: { action: "estimate", row: 7, end: 7, duration: 2600 },
          contact: { action: "solve", row: 1, end: 7, duration: 2600 },
          philosophy: { action: "rubik", row: 2, end: 7, duration: 2600 },
          github: { action: "branch", row: 8, end: 7, duration: 2600 },
          faq: { action: "answer", row: 9, end: 7, duration: 2600 },
          products: { action: "showcase", row: 10, end: 7, duration: 2600 },
        };
        const spec = actions[id] ?? actions.about;
        guide.dataset.action = spec.action;
        if (id === "contact" && puzzleScene) {
          delete puzzleScene.dataset.puzzle;
          void puzzleScene.offsetWidth;
          puzzleScene.dataset.puzzle = "solving";
        }
        const finish = () => {
          if (token !== actionToken || current !== id) return;
          actionDone = true;
          if (id === "contact" && puzzleScene) puzzleScene.dataset.puzzle = "solved";
        };
        playSprite(spec.row, spec.duration, { row: 0, frame: 7 }, finish, spec.end);
        landedPose = { row: spec.row, frame: spec.end };
        if (!reduced) {
          actionTimer = window.setTimeout(() => {
            if (token !== actionToken || current !== id || jumping) return;
            facing = 1;
            setFrame(spec.row, spec.end);
            finish();
          }, spec.duration + 300);
        }
      };
      const jumpTo = (id: string, rect: DOMRect) => {
        const wasHidden = current === null;
        const prevId = current;
        const prevPose = wasHidden ? undefined : landedPose ?? undefined;
        const ladderIds = new Set(["process", "technology"]);
        const fromLadder = !!prevId && ladderIds.has(prevId);
        const toLadder = ladderIds.has(id);
        current = id;
        landedPose = null;
        leftBand = false;
        if (prevId && prevId !== id) greetedId = null;
        actionToken++;
        if (actionTimer) window.clearTimeout(actionTimer);
        actionTimer = 0;
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        spriteRaf = 0;
        hideLadder();
        if (reduced) { facing = 1; lean = 0; place(rect); playAction(id); return; }
        jumping = true;
        guide.dataset.state = "jumping";
        guide.dataset.action = fromLadder || toLadder ? "ladder" : "jump";
        const sx = window.scrollX;
        const sy = window.scrollY;
        const endFeet = { x: rect.left + sx + rect.width / 2, y: rect.bottom + sy };
        const prevRect = prevId
          ? anchors.find(el => el.dataset.guideAnchor === prevId)?.getBoundingClientRect()
          : undefined;
        const startFeet = wasHidden || !prevRect
          ? { ...endFeet }
          : { x: prevRect.left + sx + prevRect.width / 2, y: prevRect.bottom + sy };
        const startScale = wasHidden || !prevRect ? rect.width / 288 : prevRect.width / 288;
        const endScale = rect.width / 288;
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
        const segment = (t: number, a: number, b: number) => smooth(clamp01((t - a) / (b - a)));
        const stepped = (raw: number, steps = 6) => {
          if (raw >= 1) return 1;
          const x = raw * steps;
          return (Math.floor(x) + smooth(x - Math.floor(x))) / steps;
        };
        // Ladder geometry: rails align with the gripping hands in the
        // ladder sprite row; the ladder hangs from above the seat to
        // the card/wall top border, and the robo climbs it rung by rung
        // into the seated pose (butt on the border, legs inside).
        const endSeatY = rect.top + sy + rect.height * .58;
        const startSeatY = prevRect ? prevRect.top + sy + prevRect.height * .58 : endSeatY;
        const endHover = { x: endFeet.x, y: endSeatY - 333 * endScale };
        const startHover = { x: startFeet.x, y: startSeatY - 333 * startScale };
        const renderLadder = (centerX: number, seatY: number, scale: number, deploy: number) => {
          if (!ladder) return;
          if (deploy <= .001) { hideLadder(); return; }
          const width = 170 * scale;
          const height = 612 * scale;
          ladder.style.visibility = "visible";
          ladder.style.opacity = String(Math.min(1, deploy * 3));
          ladder.style.transform = `translate3d(${centerX - 50 - window.scrollX}px, ${seatY - height - window.scrollY}px, 0) scale(${width / 100}, ${height / 360 * deploy})`;
        };
        const dropDeploy = (raw: number) => Math.min(1.04, smooth(raw) + Math.sin(raw * Math.PI) * .035 * (1 - raw));
        const dist = Math.hypot(endFeet.x - startFeet.x, endFeet.y - startFeet.y);
        const duration = fromLadder && toLadder ? 3200
          : fromLadder || toLadder ? 2400
          : Math.round(Math.max(720, Math.min(1150, 680 + dist * .45)));
        const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 83;
        const midTop = ((wasHidden || !prevRect ? rect.top : prevRect.top) + rect.top) / 2;
        const peak = Math.max(44, Math.min(
          Math.max(110, Math.min(190, 90 + dist * .12)),
          midTop - headerBottom - 10,
        ));
        guide.style.setProperty("--guide-jump-ms", `${duration}ms`);
        // Phase boundaries. Ladder arrival: travel above the seat ->
        // drop the ladder -> climb down -> store the ladder -> greet.
        // Ladder departure: set the ladder again -> climb up -> store
        // it -> travel on. Both ladder sections do the full sequence.
        const phases = fromLadder && toLadder
          ? { set: .10, up: .34, storeUp: .42, travel: .58, drop: .68, down: .90 }
          : toLadder
            ? { set: 0, up: 0, storeUp: 0, travel: .26, drop: .40, down: .80 }
            : fromLadder
              ? { set: .14, up: .48, storeUp: .60, travel: 1, drop: 1, down: 1 }
              : { set: 0, up: 0, storeUp: 0, travel: 1, drop: 1, down: 1 };
        lean = 0;
        applyTransform(startFeet.x - sx - 144, startFeet.y - sy - 300, startScale);
        let progress = 0;
        const facingFrom = facing;
        let lastNow: number | undefined;
        const frame = (now: number) => {
          const dt = lastNow === undefined ? 16 : Math.min(64, now - lastNow);
          lastNow = now;
          // Guide speed matches scroll speed: fast scrolling hurries
          // the robo along, slow scrolling lets it take its time, and
          // stopping still completes the trip at a gentle pace.
          scrollVelocity *= Math.exp(-dt / 220);
          const speedFactor = Math.max(.68, Math.min(2.2, .68 + scrollVelocity * .62));
          progress = Math.min(1, progress + dt / duration * speedFactor);
          const t = progress;
          let feetX = endFeet.x;
          let feetY = endFeet.y;
          let scale = endScale;
          const travel = (raw: number, from: { x: number; y: number }, to: { x: number; y: number }, fromScale: number, toScale: number, fromPose?: { row: number; frame: number }) => {
            const dx = to.x - from.x;
            const air = clamp01((raw - .18) / .64);
            const eased = air < .5 ? 2 * air * air : 1 - Math.pow(-2 * air + 2, 2) / 2;
            const travelX = dx > 24 ? Math.pow(eased, 2.4) : dx < -24 ? 1 - Math.pow(1 - eased, 2.4) : eased;
            feetX = lerp(from.x, to.x, travelX);
            feetY = lerp(from.y, to.y, eased) - Math.pow(Math.sin(air * Math.PI), 1.5) * peak * .8;
            scale = lerp(fromScale, toScale, eased);
            const facingTarget = dx > 24 ? -1 : 1;
            facing = air > .85
              ? Math.cos(lerp(Math.acos(facingTarget), 0, smooth((air - .85) / .15)))
              : Math.cos(lerp(Math.acos(Math.max(-1, Math.min(1, facingFrom))), Math.acos(facingTarget), smooth(clamp01(air / .45))));
            lean = (facingTarget < 0 ? -1 : 1) * Math.sign(dx) * Math.sin(air * Math.PI) * 3;
            if (fromPose && raw < .3) renderPose(0, raw * 7, fromPose, raw / .3);
            else renderPose(0, raw * 7);
          };
          if (fromLadder && t < phases.set) {
            // Set the ladder again while still seated.
            const raw = segment(t, 0, phases.set);
            feetX = startFeet.x; feetY = startFeet.y; scale = startScale; facing = 1; lean = 0;
            renderPose(4, 7, prevPose ?? { row: 3, frame: 5 }, raw);
            renderLadder(startFeet.x, startSeatY, startScale, dropDeploy(raw));
          } else if (fromLadder && t < phases.up) {
            // Climb up the ladder, rung by rung, facing the rails.
            const raw = clamp01((t - phases.set) / (phases.up - phases.set));
            feetX = startFeet.x + Math.sin(raw * Math.PI * 6) * 2.2 * raw;
            feetY = lerp(startFeet.y, startHover.y, stepped(raw));
            scale = startScale; facing = 1;
            lean = Math.sin(raw * Math.PI * 6) * 1.1;
            renderPose(4, 7 - raw * 7);
            renderLadder(startFeet.x, startSeatY, startScale, 1);
          } else if (fromLadder && t < phases.storeUp) {
            // Store the ladder (retract upward) before travelling on.
            const raw = segment(t, phases.up, phases.storeUp);
            feetX = startHover.x; feetY = startHover.y; scale = startScale; facing = 1; lean = 0;
            renderPose(0, 0, { row: 4, frame: 0 }, raw);
            renderLadder(startFeet.x, startSeatY, startScale, 1 - raw);
          } else if (t < phases.travel) {
            hideLadder();
            const travelStart = fromLadder && toLadder ? phases.storeUp : 0;
            const raw = clamp01((t - travelStart) / Math.max(.001, phases.travel - travelStart));
            if (wasHidden && toLadder) {
              feetX = endHover.x; feetY = endHover.y; scale = endScale; facing = 1; lean = 0;
              renderPose(4, 0);
            } else {
              travel(
                raw,
                fromLadder ? startHover : startFeet,
                toLadder ? endHover : endFeet,
                startScale,
                endScale,
                fromLadder ? { row: 4, frame: 0 } : prevPose,
              );
            }
          } else if (toLadder && t < phases.drop) {
            // Drop the ladder down to the seat border.
            const raw = segment(t, phases.travel, phases.drop);
            feetX = endHover.x; feetY = endHover.y; scale = endScale; facing = 1; lean = 0;
            renderPose(4, 0, wasHidden ? undefined : { row: 0, frame: 7 }, raw);
            renderLadder(endFeet.x, endSeatY, endScale, dropDeploy(raw));
          } else if (toLadder && t < phases.down) {
            // Climb down the ladder into the seat.
            const raw = clamp01((t - phases.drop) / (phases.down - phases.drop));
            feetX = endFeet.x + Math.sin(raw * Math.PI * 6) * 2.2 * (1 - raw);
            feetY = lerp(endHover.y, endFeet.y, stepped(raw));
            scale = endScale; facing = 1;
            lean = Math.sin(raw * Math.PI * 6) * 1.1 * (1 - raw);
            renderPose(4, raw * 7);
            renderLadder(endFeet.x, endSeatY, endScale, 1);
          } else if (toLadder) {
            // Store the ladder, morphing into the seated greeting pose.
            const raw = segment(t, phases.down, 1);
            feetX = endFeet.x; feetY = endFeet.y; scale = endScale; facing = 1; lean = 0;
            renderPose(3, id === "technology" ? 6 : 4, { row: 4, frame: 7 }, clamp01(raw / .55));
            renderLadder(endFeet.x, endSeatY, endScale, 1 - clamp01(raw / .72));
          }
          applyTransform(feetX - window.scrollX - 144, feetY - window.scrollY - 300, scale);
          if (t < 1) { jumpRaf = requestAnimationFrame(frame); return; }
          jumpRaf = 0;
          jumping = false;
          lean = 0;
          hideLadder();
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
            landedPose = null;
            leftBand = false;
            greetedId = null;
            hideLadder();
            actionToken++;
            if (actionTimer) window.clearTimeout(actionTimer);
            actionTimer = 0;
            if (spriteRaf) cancelAnimationFrame(spriteRaf);
            spriteRaf = 0;
            // Keep the final pose while fading out; resetting to the
            // jump row here snapped the figure mid-fade.
            guide.dataset.state = "hidden";
            guide.dataset.action = "idle";
          } else if (current !== null && mine) {
            // Left the middle band but the anchor is still on screen:
            // remember it, so coming back replays the action.
            leftBand = true;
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
        // Re-entry after leaving the band (anchor never left the
        // viewport, so no jump was triggered): replay the section
        // action in place once the previous run has finished.
        if (leftBand) {
          leftBand = false;
          if (actionDone && current) playAction(current);
        }
      };
      const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
      const onScroll = () => {
        ensureGuideSprite();
        const now = performance.now();
        const dy = Math.abs(window.scrollY - lastScrollY);
        const dt = Math.max(16, now - lastScrollTime);
        scrollVelocity = scrollVelocity * .65 + (dy / dt) * .35;
        lastScrollY = window.scrollY;
        lastScrollTime = now;
        schedule();
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", schedule);
        if (raf) cancelAnimationFrame(raf);
        if (jumpRaf) cancelAnimationFrame(jumpRaf);
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        if (actionTimer) window.clearTimeout(actionTimer);
        window.removeEventListener("load", scheduleGuideSprite);
        if (guideIdleTimer) window.clearTimeout(guideIdleTimer);
        const idle = window as Window & { cancelIdleCallback?: (id: number) => void };
        if (guideIdleCallback) idle.cancelIdleCallback?.(guideIdleCallback);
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
