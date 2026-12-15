"use client";
import { useEffect, useState } from "react";

type State = "idle" | "curl" | "egg" | "unroll" | "toLogo" | "hidden" | "fromLogo";
const nextStates: Record<State, State[]> = {
  idle: ["curl", "toLogo", "idle"],
  curl: ["egg"],
  egg: ["unroll"],
  unroll: ["idle"],
  toLogo: ["hidden"],
  hidden: ["fromLogo"],
  fromLogo: ["idle"],
};

export function CardRobot({ sprite, label, mode = "roll16" }: { sprite: string; label: string; mode?: "roll16" | "transform72" }) {
  const [state, setState] = useState<State>("idle");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const wait = 3000 + Math.random() * 7000;
    const timer = window.setTimeout(() => {
      const options = nextStates[state];
      setState(options[Math.floor(Math.random() * options.length)]);
    }, state === "idle" || state === "egg" || state === "hidden" ? wait : mode === "transform72" ? 47 * 220 : 15 * 110);
    return () => window.clearTimeout(timer);
  }, [state, mode]);

  useEffect(() => {
    if (state !== "curl" && state !== "unroll" && state !== "fromLogo" && state !== "toLogo") return;
    let index = 0;
    const total = mode === "transform72" ? 47 : 15;
    const timer = window.setInterval(() => {
      index += 1;
      if (mode === "transform72") setFrame(state === "curl" || state === "toLogo" ? 47 - Math.min(index, 47) : Math.min(index, 47));
      else setFrame(state === "curl" || state === "toLogo" ? Math.min(index, 15) : Math.max(15 - index, 0));
      if (index >= total) window.clearInterval(timer);
    }, mode === "transform72" ? 220 : 110);
    return () => window.clearInterval(timer);
  }, [state, mode]);

  const shownFrame = mode === "transform72" ? (state === "egg" || state === "hidden" ? 0 : state === "curl" || state === "unroll" || state === "fromLogo" || state === "toLogo" ? frame : 47) : (state === "egg" || state === "hidden" ? 15 : state === "curl" || state === "unroll" || state === "fromLogo" || state === "toLogo" ? frame : 0);
  const cols = mode === "transform72" ? 8 : 4;
  const col = shownFrame % cols;
  const row = Math.floor(shownFrame / cols);
  return (
    <span className={"card-robot card-robot-" + state} aria-hidden="true" title={label} onMouseEnter={() => setState("curl")} onMouseLeave={() => setState("unroll")}>
      <span className="card-robot-sprite" style={{ backgroundImage: `url("${sprite}")`, backgroundPosition: mode === "transform72" ? `${col * 14.2857}% ${row * 12.5}%` : `${col * 33.333}% ${row * 33.333}%`, backgroundSize: mode === "transform72" ? "800% 900%" : "400% 400%" }} />
    </span>
  );
}
