"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

export type Lang = "vi" | "en";

/** Renders both languages; CSS shows the active one (html[data-lang]). */
export function T({ vi, en }: { vi: string; en: string }) {
  return (
    <>
      <span className="lang-vi">{vi}</span>
      <span className="lang-en">{en}</span>
    </>
  );
}

export function useLang(): Lang {
  return useSyncExternalStore(
    callback => { window.addEventListener("kata-lang", callback); return () => window.removeEventListener("kata-lang", callback); },
    () => (document.documentElement.dataset.lang === "en" ? "en" : "vi"),
    () => "vi",
  );
}

export function LangToggle() {
  const lang = useLang();
  const toggle = () => {
    const next: Lang = lang === "vi" ? "en" : "vi";
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    try { localStorage.setItem("kata-lang", next); } catch { /* private mode */ }
    window.dispatchEvent(new Event("kata-lang"));
  };
  return (
    <button type="button" className="pref-toggle lang-toggle" onClick={toggle}
      aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}>
      <span className={lang === "vi" ? "is-on" : ""}>VI</span>
      <span className={lang === "en" ? "is-on" : ""}>EN</span>
    </button>
  );
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    callback => { window.addEventListener("kata-theme", callback); return () => window.removeEventListener("kata-theme", callback); },
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as "dark" | "light",
    () => "dark" as const,
  );
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("kata-theme", next); } catch { /* private mode */ }
      window.dispatchEvent(new Event("kata-theme"));
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduced || !doc.startViewTransition) { apply(); return; }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    // Mini robo pops at the button, curls into a ball, gold ring expands.
    const robo = document.createElement("div");
    robo.className = "theme-robo theme-robo-sprite";
    robo.style.left = `${x}px`;
    robo.style.top = `${y}px`;
    const ring = document.createElement("div");
    ring.className = `theme-ring theme-ring-${next}`;
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    document.body.append(ring, robo);
    const curlFrames = [19, 20, 21, 22, 23];
    let curlIndex = 0;
    const curlTimer = window.setInterval(() => {
      curlIndex = Math.min(curlIndex + 1, curlFrames.length - 1);
      const f = curlFrames[curlIndex];
      robo.style.backgroundPosition = `${(f % 6) * 20}% ${Math.floor(f / 6) * 33.333}%`;
    }, 130);
    robo.animate([
      { transform: "translate(-50%,-50%) scale(.2) rotate(-14deg)", opacity: 0 },
      { transform: "translate(-50%,-62%) scale(1.12) rotate(4deg)", opacity: 1, offset: .38 },
      { transform: "translate(-50%,-50%) scale(.32) rotate(160deg)", opacity: .95, offset: .78 },
      { transform: "translate(-50%,-50%) scale(.12) rotate(320deg)", opacity: 0 },
    ], { duration: 980, easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => { window.clearInterval(curlTimer); robo.remove(); };
    ring.animate([
      { width: "24px", height: "24px", opacity: 0 },
      { opacity: 1, offset: .25 },
      { width: `${radius * 2}px`, height: `${radius * 2}px`, opacity: 0 },
    ], { duration: 980, easing: "cubic-bezier(.22,1,.36,1)", delay: 240 }).onfinish = () => ring.remove();
    const transition = doc.startViewTransition(apply);
    void transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 760, easing: "cubic-bezier(.22,1,.36,1)", delay: 240, pseudoElement: "::view-transition-new(root)" },
      );
    });
  };
  return (
    <button type="button" className="pref-toggle" onClick={toggle}
      aria-label={theme === "dark" ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}>
      {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}
