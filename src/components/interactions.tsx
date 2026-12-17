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
      // Facing: the jump sprite's raised/leading arm is on the viewer's
      // left, so native scaleX(1) faces left. Travelling right mirrors
      // to -1 so the robo faces where it is going, never backwards; the
      // mirror is animated through scaleX 0 (a turn in the air), never
      // snapped, and eases back to 1 on landing so the solve/core props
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
      let processWaved = false;
      const puzzleScene = document.querySelector<HTMLElement>(".contact-robo");
      const layerA = guide.querySelector<HTMLElement>(".guide-robo-sprite-a");
      const layerB = guide.querySelector<HTMLElement>(".guide-robo-sprite-b");
      const smooth = (t: number) => t * t * (3 - 2 * t);
      // One pose on one strip layer, moved by transform only. Percent
      // translates are relative to the strip itself (8 frames x 3 rows).
      const setLayer = (layer: HTMLElement | null, row: number, frame: number) => {
        if (!layer) return;
        layer.style.transform = `translate3d(${-frame / 8 * 100}%, ${-row / 4 * 100}%, 0)`;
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
      const playSprite = (row: number, duration: number, from?: { row: number; frame: number }, onDone?: () => void) => {
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        spriteRaf = 0;
        if (reduced) { facing = 1; setFrame(row, 7); onDone?.(); return; }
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
            renderPose(row, t * 7, from, k);
          } else {
            facing = 1;
            renderPose(row, t * 7);
          }
          if (t < 1) { spriteRaf = requestAnimationFrame(tick); return; }
          spriteRaf = 0;
          facing = 1;
          setFrame(row, 7);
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
          : el.closest("section")?.getBoundingClientRect();
        const raw = box
          ? Math.max(0, Math.min(box.bottom, bandBottom) - Math.max(box.top, bandTop))
          : 0;
        return { id, rect, overlap: id === "process" ? raw * 1.8 : raw };
      }).filter(({ rect }) => rect.width > 0);
      const playAction = (id: string) => {
        guide.dataset.state = "landed";
        const token = ++actionToken;
        if (actionTimer) window.clearTimeout(actionTimer);
        actionTimer = 0;
        actionDone = false;
        if (id === "process") {
          // Arrived by climbing down into the seat (the climb stops on
          // the seated smile, frame 4). Wave exactly once — raise to
          // frame 5, one small dip, back to frame 5 — then hold the
          // wave pose still. No idle loop: the old leg-swing oscillated
          // through the wave frame forever, so the robo kept greeting.
          // Re-entering the band while still seated does not re-wave;
          // processWaved resets only when the robo leaves Process.
          guide.dataset.action = "sit";
          landedPose = { row: 3, frame: 5 };
          facing = 1;
          if (reduced || processWaved) {
            processWaved = true;
            actionDone = true;
            setFrame(3, 5);
            return;
          }
          processWaved = true;
          if (spriteRaf) cancelAnimationFrame(spriteRaf);
          let start: number | undefined;
          const tick = (now: number) => {
            if (token !== actionToken || current !== id) { spriteRaf = 0; return; }
            start ??= now;
            const elapsed = now - start;
            facing = 1;
            if (elapsed < 220) renderPose(3, 4);
            else if (elapsed < 620) renderPose(3, 4 + smooth((elapsed - 220) / 400));
            else if (elapsed < 900) renderPose(3, 5 - .45 * smooth((elapsed - 620) / 280));
            else if (elapsed < 1250) renderPose(3, 4.55 + .45 * smooth((elapsed - 900) / 350));
            else {
              spriteRaf = 0;
              actionDone = true;
              setFrame(3, 5);
              return;
            }
            spriteRaf = requestAnimationFrame(tick);
          };
          spriteRaf = requestAnimationFrame(tick);
          return;
        }
        guide.dataset.action = id === "contact" ? "solve" : "core";
        const row = id === "contact" ? 1 : 2;
        // The DOM puzzle piece is driven by the landing, not only by
        // its scroll-timeline: stopping the scroll before entry 85%
        // left the slots empty forever while the robo held the piece.
        // Restart its 2.6s slot-in with the sprite row, then hold the
        // completed puzzle. Reflow restarts the CSS animation on
        // every landing, including scroll up/down re-entry.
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
        // Morph from the jump's final standing pose and turn back to
        // face the content while the action starts: no row snap.
        playSprite(row, 2600, { row: 0, frame: 7 }, finish);
        landedPose = { row, frame: 7 };
        // Safety net: if rAF stalls (heavy frame drops), still settle
        // on the final pose instead of holding a mid-action frame.
        if (!reduced) {
          actionTimer = window.setTimeout(() => {
            if (token !== actionToken || current !== id || jumping) return;
            facing = 1;
            setFrame(row, 7);
            finish();
          }, 2850);
        }
      };
      const jumpTo = (id: string, rect: DOMRect) => {
        const wasHidden = current === null;
        const prevId = current;
        const from = guide.getBoundingClientRect();
        const prevPose = wasHidden ? undefined : landedPose ?? undefined;
        current = id;
        landedPose = null;
        leftBand = false;
        if (id !== "process") processWaved = false;
        actionToken++;
        if (actionTimer) window.clearTimeout(actionTimer);
        actionTimer = 0;
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        spriteRaf = 0;
        if (reduced) { facing = 1; lean = 0; place(rect); playAction(id); return; }
        jumping = true;
        guide.dataset.state = "jumping";
        guide.dataset.action = id === "process" || prevId === "process" ? "climb" : "jump";
        // Document-space feet points: glued to the page, so scrolling
        // during the trip cannot drag the robo off its landing spot.
        const sx = window.scrollX;
        const sy = window.scrollY;
        const endFeet = { x: rect.left + sx + rect.width / 2, y: rect.bottom + sy };
        // Start from the previous anchor's document position, not the
        // fixed guide's current screen box: after an instant scroll
        // (anchor link, scrollbar drag) that box is stale and the
        // jump would start floating over the new section's copy.
        const prevRect = prevId
          ? anchors.find(el => el.dataset.guideAnchor === prevId)?.getBoundingClientRect()
          : undefined;
        const startFeet = wasHidden || !prevRect
          ? { ...endFeet }
          : { x: prevRect.left + sx + prevRect.width / 2, y: prevRect.bottom + sy };
        const startScale = wasHidden || !prevRect ? rect.width / 288 : prevRect.width / 288;
        const endScale = rect.width / 288;
        const dx = endFeet.x - startFeet.x;
        const dist = Math.hypot(dx, endFeet.y - startFeet.y);
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
        // Seat line of the companion card top border (58% of the cell).
        const endSeatY = rect.top + sy + rect.height * .58;
        const startSeatY = (prevRect ?? from).top + sy + (prevRect ?? from).height * .58;
        // Process arrival is a climb, not a jump: travel to a point
        // aligned vertically above the seat, then climb straight down
        // the border line into the sitting pose, legs inside the card.
        // Leaving Process climbs straight up that same line first.
        const climbDown = id === "process";
        const climbUp = prevId === "process" && !climbDown;
        const duration = climbDown || climbUp
          ? 1500
          : Math.round(Math.max(720, Math.min(1150, 680 + dist * .45)));
        // Peak is capped by the headroom under the sticky header: the
        // arc tops out at the midpoint of the two anchor tops, and
        // that point must stay below the header so the antenna/hat
        // is not cut by it at jump start. The 44px floor keeps the
        // crouch -> launch -> tuck -> land read even when an anchor
        // already sits partly under the header.
        const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 83;
        const midTop = ((wasHidden || !prevRect ? rect.top : prevRect.top) + rect.top) / 2;
        const peak = Math.max(44, Math.min(
          Math.max(110, Math.min(190, 90 + dist * .12)),
          midTop - headerBottom - 10,
        ));
        // Horizontal travel is phase-shifted against the arc so the
        // transit passes below the Connect email/button instead of
        // across them: travelling right (down-page) the robo rises
        // first and crosses on the descent; travelling left
        // (up-page) it crosses low first, then rises at the anchor.
        // Same single parabola, anchors and scale; composing with
        // the ease-in-out keeps soft take-off and landing velocity.
        const travelX = (eased: number) => dx > 24
          ? Math.pow(eased, 2.4)
          : dx < -24
            ? 1 - Math.pow(1 - eased, 2.4)
            : eased;
        guide.style.setProperty("--guide-jump-ms", `${duration}ms`);
        // Face the travel direction: rightward travel mirrors the
        // left-leading sprite; leftward/in-place keeps it native.
        const facingTarget = dx > 24 ? -1 : 1;
        const turnFrom = Math.acos(Math.max(-1, Math.min(1, facing)));
        const turnTo = Math.acos(facingTarget);
        // Place at the start feet immediately: one stale frame at the
        // old screen box could cover the new section's copy.
        lean = 0;
        applyTransform(startFeet.x - sx - 144, startFeet.y - sy - 300, startScale);
        let start: number | undefined;
        const frame = (now: number) => {
          start ??= now;
          const elapsed = now - start;
          const t = Math.min(1, elapsed / duration);
          let feetX = endFeet.x;
          let feetY = endFeet.y;
          let scale = endScale;
          if (climbDown) {
            // Phase A: glide/climb across to above the seat, aligned.
            // Phase B: straight vertical climb down the border line.
            const hoverFeetY = endSeatY - 185;
            const travelFrom = wasHidden
              ? { x: endFeet.x, y: hoverFeetY }
              : startFeet;
            const a = smooth(clamp01(t / .48));
            const b = smooth(clamp01((t - .48) / .52));
            feetX = lerp(travelFrom.x, endFeet.x, travelX(a));
            feetY = t < .48
              ? lerp(travelFrom.y, hoverFeetY, a)
              : lerp(hoverFeetY, endFeet.y, b);
            scale = lerp(startScale, endScale, a);
            // Sitting row through the seated smile (frame 4) only:
            // legs kick while climbing down, morphing in from the
            // previous landed pose first. Frames 5-7 (wave / neutral /
            // thumbs-up) belong to the seated greeting, not the climb,
            // so the wave is not spent mid-descent.
            const climbFrame = Math.min(4, t / .82 * 4);
            if (prevPose && elapsed < 340) renderPose(3, climbFrame, prevPose, elapsed / 340);
            else renderPose(3, climbFrame);
            // Face travel while crossing, turn to face the viewer/card
            // during the aligned descent.
            facing = t < .48
              ? Math.cos(lerp(turnFrom, turnTo, a))
              : Math.cos(lerp(turnTo, 0, b));
            lean = t < .48
              ? (facingTarget < 0 ? -1 : 1) * Math.sign(dx) * Math.sin(a * Math.PI) * 3
              : 0;
          } else if (climbUp) {
            // Phase A: climb straight up the border line, sitting row
            // in reverse. Phase B: jump on to the next section.
            const hoverFeetY = startSeatY - 185;
            const a = smooth(clamp01(t / .42));
            const jumpT = clamp01((t - .42) / .58);
            const air = clamp01((jumpT - .28) / .54);
            const eased = air < .5 ? 2 * air * air : 1 - Math.pow(-2 * air + 2, 2) / 2;
            if (t < .42) {
              feetX = startFeet.x;
              feetY = lerp(startFeet.y, hoverFeetY, a);
              scale = startScale;
              facing = 1;
              lean = 0;
              // Leave from the held wave pose (frame 5), tucking the
              // legs back to the climb pose — no snap to thumbs-up.
              renderPose(3, 5 - a * 3);
            } else {
              feetX = lerp(startFeet.x, endFeet.x, travelX(eased));
              feetY = lerp(hoverFeetY, endFeet.y, eased)
                - Math.pow(Math.sin(air * Math.PI), 1.5) * peak;
              scale = lerp(startScale, endScale, eased);
              facing = Math.cos(lerp(0, turnTo, smooth(air)));
              lean = (facingTarget < 0 ? -1 : 1) * Math.sign(dx) * Math.sin(air * Math.PI) * 3;
              renderPose(0, jumpT * 7, { row: 3, frame: 2 }, clamp01((elapsed - duration * .42) / 300));
            }
          } else {
            // Sprite and path share this one clock (separate rAF loops
            // started a frame apart and drifted out of phase). First
            // 340ms morphs from the previous landed pose into the jump.
            if (prevPose && elapsed < 340) renderPose(0, t * 7, prevPose, elapsed / 340);
            else renderPose(0, t * 7);
            // Phase-locked: crouch planted, airborne travel, landing
            // planted. Only the airborne window moves the feet.
            const air = clamp01((t - .28) / .54);
            const eased = air < .5 ? 2 * air * air : 1 - Math.pow(-2 * air + 2, 2) / 2;
            feetX = lerp(startFeet.x, endFeet.x, travelX(eased));
            // sin^1.5: vertical velocity is zero at take-off and
            // landing, so the robo eases off the ground.
            feetY = lerp(startFeet.y, endFeet.y, eased)
              - Math.pow(Math.sin(air * Math.PI), 1.5) * peak;
            scale = lerp(startScale, endScale, eased);
            // Turn to face travel during the airborne window, lean
            // into the direction of travel, straighten before landing.
            facing = Math.cos(lerp(turnFrom, turnTo, smooth(air)));
            lean = (facingTarget < 0 ? -1 : 1) * Math.sign(dx) * Math.sin(air * Math.PI) * 3;
          }
          applyTransform(feetX - window.scrollX - 144, feetY - window.scrollY - 300, scale);
          if (t < 1) { jumpRaf = requestAnimationFrame(frame); return; }
          jumpRaf = 0;
          jumping = false;
          lean = 0;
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
            processWaved = false;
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
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        if (raf) cancelAnimationFrame(raf);
        if (jumpRaf) cancelAnimationFrame(jumpRaf);
        if (spriteRaf) cancelAnimationFrame(spriteRaf);
        if (actionTimer) window.clearTimeout(actionTimer);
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
