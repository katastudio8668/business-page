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
    // Shell fragments fly far across the whole page; theme infects outward from each fragment.
    const points = Array.from({ length: 8 }, (_, i) => ({
      px: (0.06 + 0.88 * ((i * 0.618) % 1)) * innerWidth,
      py: (0.08 + 0.84 * ((i * 0.381 + 0.17) % 1)) * innerHeight,
    }));
    points.forEach((pt, i) => {
      const frag = document.createElement("div");
      frag.className = "shell-fragment";
      frag.style.left = `${x}px`; frag.style.top = `${y}px`;
      document.body.append(frag);
      const spiral = Array.from({ length: 9 }, (_, k) => {
        const t = k / 8;
        const ang = t * Math.PI * 3.2 + i * 1.7;
        const rad = Math.sin(t * Math.PI) * 90;
        const cx = x + (pt.px - x) * t + Math.cos(ang) * rad;
        const cy = y + (pt.py - y) * t + Math.sin(ang) * rad * 0.62;
        return { transform: `translate(${cx - x}px, ${cy - y}px) translate(-50%,-50%) scale(${0.3 + t * 3.4}) rotate(${t * 720 + i * 47}deg)`, opacity: t === 0 ? 0 : 1, offset: t * 0.78 };
      });
      spiral.push({ transform: `translate(${pt.px - x}px, ${pt.py - y}px) translate(-50%,-50%) scale(3.7) rotate(${720 + i * 47}deg)`, opacity: 1, offset: 0.86 });
      spiral.push({ transform: "translate(-50%,-50%) scale(.12) rotate(1080deg)", opacity: 0, offset: 1 });
      frag.animate(spiral, { duration: 2300, delay: i * 45, easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => frag.remove();
      const ring = document.createElement("div");
      ring.className = "theme-wave";
      ring.style.left = `${pt.px}px`; ring.style.top = `${pt.py}px`;
      document.body.append(ring);
      ring.animate([
        { width: "10px", height: "10px", opacity: 0 },
        { opacity: .9, offset: .2 },
        { width: "78vmax", height: "78vmax", opacity: 1 },
      ], { duration: 1250, delay: 520 + i * 45, fill: "forwards", easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => ring.remove();
    });
    points.forEach((pt, i) => {
      document.documentElement.style.setProperty(`--frag-${i}-x`, `${pt.px}px`);
      document.documentElement.style.setProperty(`--frag-${i}-y`, `${pt.py}px`);
    });
    window.setTimeout(() => {
      const transition = doc.startViewTransition(apply);
      void transition.ready.then(() => {
        document.documentElement.animate(
          { maskSize: ["0px 0px", "170vmax 170vmax"], WebkitMaskSize: ["0px 0px", "170vmax 170vmax"] } as unknown as Keyframe[],
          { duration: 1250, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
      document.querySelectorAll(".theme-wave").forEach(el => window.setTimeout(() => el.remove(), 1400));
    }, 520);
  };
  return (
    <button type="button" className="pref-toggle" onClick={toggle}
      aria-label={theme === "dark" ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}>
      {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}
