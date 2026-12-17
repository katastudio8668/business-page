"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

export type Lang = "vi" | "en";

/** Renders both languages; CSS shows the active one (html[data-lang]). */
export function T({ vi, en }: { vi: string; en: string }) {
  return (
    <>
      <span className="lang-vi">{vi}</span>{" "}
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
  useEffect(() => {
    // Hydration: server snapshot is VI; re-sync client components to persisted EN on first load.
    window.dispatchEvent(new Event("kata-lang"));
    document.title = document.documentElement.dataset.lang === "en" ? "KATA Studio | Software, AI & Digital Transformation" : "KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số";
  }, []);
  const toggle = () => {
    const next: Lang = document.documentElement.dataset.lang === "en" ? "vi" : "en";
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    document.title = next === "en" ? "KATA Studio | Software, AI & Digital Transformation" : "KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số";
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

/** Toggle the theme with a wave spreading from the header button. */
export function toggleTheme(origin?: { x: number; y: number }) {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next; document.documentElement.style.colorScheme = next;
      try { localStorage.setItem("kata-theme", next); } catch { /* private mode */ }
      window.dispatchEvent(new Event("kata-theme"));
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduced) { apply(); return; }
    const x = origin?.x ?? window.innerWidth - 48;
    const y = origin?.y ?? 48;
    if (!doc.startViewTransition) { apply(); return; }
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const ring = document.createElement("div");
    ring.className = "theme-wave";
    ring.style.left = `${x}px`; ring.style.top = `${y}px`;
    document.body.append(ring);
    ring.animate([
      { width: "24px", height: "24px", opacity: 0 },
      { opacity: 1, offset: .2 },
      { width: `${radius * 2}px`, height: `${radius * 2}px`, opacity: 0 },
    ], { duration: 980, easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => ring.remove();
    const transition = doc.startViewTransition(apply);
    void transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
}

export function ThemeToggle() {
  const lang = useLang();
  const [gearTurns, setGearTurns] = useState(0);
  useEffect(() => { window.dispatchEvent(new Event("kata-theme")); }, []);
  useSyncExternalStore(
    callback => { window.addEventListener("kata-theme", callback); return () => window.removeEventListener("kata-theme", callback); },
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as "dark" | "light",
    () => "dark" as const,
  );
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setGearTurns(turns => turns + 1);
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };
  return (
    <button type="button" className="pref-toggle theme-toggle-btn theme-gear-btn" onClick={toggle}
      aria-label={lang === "en" ? "Toggle light / dark theme" : "Đổi giao diện sáng / tối"}>
      <svg className="theme-gear" viewBox="0 0 48 48" aria-hidden="true" focusable="false"
        style={{ transform: `rotate(${gearTurns * 180}deg)` }}>
        <defs>
          <radialGradient id="theme-gear-face" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#f6d98c" />
            <stop offset="45%" stopColor="#c9a45c" />
            <stop offset="100%" stopColor="#7a5a1e" />
          </radialGradient>
        </defs>
        <polygon className="theme-gear-teeth" fill="url(#theme-gear-face)"
          points="42.20,24.00 42.00,26.66 46.01,28.68 45.32,31.18 40.85,30.88 39.76,33.10 38.26,35.30 40.72,39.06 38.88,40.88 35.15,38.38 33.10,39.76 30.70,40.92 30.95,45.40 28.45,46.06 26.47,42.03 24.00,42.20 21.34,42.00 19.32,46.01 16.82,45.32 17.12,40.85 14.90,39.76 12.70,38.26 8.94,40.72 7.12,38.88 9.62,35.15 8.24,33.10 7.08,30.70 2.60,30.95 1.94,28.45 5.97,26.47 5.80,24.00 6.00,21.34 1.99,19.32 2.68,16.82 7.15,17.12 8.24,14.90 9.74,12.70 7.28,8.94 9.12,7.12 12.85,9.62 14.90,8.24 17.30,7.08 17.05,2.60 19.55,1.94 21.53,5.97 24.00,5.80 26.66,6.00 28.68,1.99 31.18,2.68 30.88,7.15 33.10,8.24 35.30,9.74 39.06,7.28 40.88,9.12 38.38,12.85 39.76,14.90 40.92,17.30 45.40,17.05 46.06,19.55 42.03,21.53" />
        <circle className="theme-gear-ring" cx="24" cy="24" r="15.6" />
        <circle className="theme-gear-hub" cx="24" cy="24" r="11.4" />
      </svg>
      <Sun className="theme-icon-sun" size={17} aria-hidden="true" /><Moon className="theme-icon-moon" size={17} aria-hidden="true" />
    </button>
  );
}
