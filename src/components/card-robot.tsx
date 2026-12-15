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

export function CardRobot({ sprite, label }: { sprite: string; label: string }) {
  const [state, setState] = useState<State>("idle");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const wait = 3000 + Math.random() * 7000;
    const timer = window.setTimeout(() => {
      const options = nextStates[state];
      setState(options[Math.floor(Math.random() * options.length)]);
    }, state === "idle" || state === "egg" || state === "hidden" ? wait : 1300);
    return () => window.clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    if (state !== "curl" && state !== "unroll") return;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setFrame(state === "curl" ? Math.min(index, 15) : Math.max(15 - index, 0));
      if (index >= 15) window.clearInterval(timer);
    }, 83);
    return () => window.clearInterval(timer);
  }, [state]);

  const shownFrame = state === "egg" ? 15 : state === "curl" || state === "unroll" ? frame : 0;
  const col = shownFrame % 4;
  const row = Math.floor(shownFrame / 4);
  return (
    <span className={"card-robot card-robot-" + state} aria-hidden="true" title={label}>
      <span className="card-robot-sprite" style={{ backgroundImage: `url("${sprite}")`, backgroundPosition: `${col * 33.333}% ${row * 33.333}%` }} />
    </span>
  );
}
