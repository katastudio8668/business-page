"use client";

import { useEffect, useSyncExternalStore } from "react";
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

export function ThemeToggle() {
  const lang = useLang();
  useEffect(() => { window.dispatchEvent(new Event("kata-theme")); }, []);
  useSyncExternalStore(
    callback => { window.addEventListener("kata-theme", callback); return () => window.removeEventListener("kata-theme", callback); },
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as "dark" | "light",
    () => "dark" as const,
  );
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next; document.documentElement.style.colorScheme = next;
      try { localStorage.setItem("kata-theme", next); } catch { /* private mode */ }
      window.dispatchEvent(new Event("kata-theme"));
    };
    window.dispatchEvent(new CustomEvent("kata-remote-press"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduced) { apply(); return; }
    // Choreography: robot turns/raises the remote and presses it first;
    // the theme wave starts as the signal fires (~600ms), not instantly.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    window.setTimeout(() => {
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
    }, 600);
  };
  return (
    <button type="button" className="pref-toggle theme-toggle-btn" onClick={toggle}
      onMouseEnter={() => window.dispatchEvent(new CustomEvent("kata-remote-hover", { detail: true }))}
      onMouseLeave={() => window.dispatchEvent(new CustomEvent("kata-remote-hover", { detail: false }))}
      onFocus={() => window.dispatchEvent(new CustomEvent("kata-remote-hover", { detail: true }))}
      onBlur={() => window.dispatchEvent(new CustomEvent("kata-remote-hover", { detail: false }))}
      aria-label={lang === "en" ? "Toggle light / dark theme" : "Đổi giao diện sáng / tối"}>
      <Sun className="theme-icon-sun" size={18} aria-hidden="true" /><Moon className="theme-icon-moon" size={18} aria-hidden="true" />
    </button>
  );
}
