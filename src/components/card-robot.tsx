"use client";
import { useEffect, useRef, useState } from "react";

// Mini card robots have exactly two forms: human and egg. They cycle
// deterministically (human -> curl -> egg -> unroll -> human) so a robot
// can never sit in one pose forever waiting on a random draw, and they
// never fly off to the logo. Hovering/focusing the card holds the egg;
// leaving unrolls back to human and resumes the cycle.
type State = "idle" | "curl" | "egg" | "unroll";

export function CardRobot({ sprite, label, mode = "roll16" }: { sprite: string; label: string; mode?: "roll16" | "transform72" }) {
  const humanFrame = mode === "transform72" ? 47 : 0;
  const eggFrame = mode === "transform72" ? 0 : 15;
  const [state, setState] = useState<State>("idle");
  const [frame, setFrame] = useState(humanFrame);
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);

  // The robot itself is pointer-events:none inside a link card, so hover
  // must be heard on the card; listening on the robot never fires.
  useEffect(() => {
    const card = rootRef.current?.closest(".project-card");
    if (!card) return;
    const on = () => setHeld(true);
    const off = () => setHeld(false);
    card.addEventListener("mouseenter", on);
    card.addEventListener("mouseleave", off);
    card.addEventListener("focusin", on);
    card.addEventListener("focusout", off);
    return () => {
      card.removeEventListener("mouseenter", on);
      card.removeEventListener("mouseleave", off);
      card.removeEventListener("focusin", on);
      card.removeEventListener("focusout", off);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (state === "idle") {
      const timer = window.setTimeout(() => setState("curl"), held ? 120 : 2800);
      return () => window.clearTimeout(timer);
    }
    if (state === "egg") {
      if (held) return;
      const timer = window.setTimeout(() => setState("unroll"), 2200);
      return () => window.clearTimeout(timer);
    }
    // curl: human -> egg, unroll: egg -> human. One interval drives the
    // frames and the phase change, so the two can never drift apart.
    const from = state === "curl" ? humanFrame : eggFrame;
    const to = state === "curl" ? eggFrame : humanFrame;
    const steps = Math.abs(to - from);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setFrame(from + Math.sign(to - from) * Math.min(index, steps));
      if (index >= steps) {
        window.clearInterval(timer);
        setState(state === "curl" ? "egg" : "idle");
      }
    }, mode === "transform72" ? 60 : 55);
    return () => window.clearInterval(timer);
  }, [state, held, mode, humanFrame, eggFrame]);

  const cols = mode === "transform72" ? 8 : 4;
  const col = frame % cols;
  const row = Math.floor(frame / cols);
  return (
    <span ref={rootRef} className={"card-robot card-robot-" + state} aria-hidden="true" title={label}>
      <span className="card-robot-sprite" style={{ backgroundImage: `url("${sprite}")`, backgroundPosition: mode === "transform72" ? `${col * 14.2857}% ${row * 12.5}%` : `${col * 33.333}% ${row * 33.333}%`, backgroundSize: mode === "transform72" ? "800% 900%" : "400% 400%" }} />
    </span>
  );
}
