"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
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
  useEffect(() => {
    // Hydration: server snapshot is VI; re-sync client components to persisted EN on first load.
    window.dispatchEvent(new Event("kata-lang"));
    if (document.documentElement.dataset.lang === "en") document.title = "KATA Studio | Software, AI & Digital Transformation";
  }, []);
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
  const lang = useLang();
  const [spinning, setSpinning] = useState(false);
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
    window.dispatchEvent(new CustomEvent("kata-cord-pull"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) { setSpinning(true); window.setTimeout(() => setSpinning(false), 1060); }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduced || !doc.startViewTransition) { apply(); return; }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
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
  };
  return (
    <button type="button" className={spinning ? "pref-toggle theme-toggle-btn is-spinning" : "pref-toggle theme-toggle-btn"} onClick={toggle}
      onMouseEnter={() => window.dispatchEvent(new CustomEvent("kata-cord-hover", { detail: true }))}
      onMouseLeave={() => window.dispatchEvent(new CustomEvent("kata-cord-hover", { detail: false }))}
      onFocus={() => window.dispatchEvent(new CustomEvent("kata-cord-hover", { detail: true }))}
      onBlur={() => window.dispatchEvent(new CustomEvent("kata-cord-hover", { detail: false }))}
      aria-label={lang === "en" ? (theme === "dark" ? "Switch to light theme" : "Switch to dark theme") : (theme === "dark" ? "Chuyển giao diện sáng" : "Chuyển giao diện tối")}>
      <span className="pull-fixture" aria-hidden="true"><span className="pull-rosette" />{theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}<span className="pull-eyelet" /></span>
    </button>
  );
}
