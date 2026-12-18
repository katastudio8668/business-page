"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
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

const LANGUAGE_TITLES: Record<Lang, string> = {
  vi: "KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số",
  en: "KATA Studio | Software, AI & Digital Transformation",
};

function currentLang(): Lang {
  return document.documentElement.dataset.lang === "en" ? "en" : "vi";
}

function storedLang(): Lang {
  try {
    return localStorage.getItem("kata-lang") === "en" ? "en" : "vi";
  } catch {
    return currentLang();
  }
}

/** Keep every language surface in agreement: CSS state, the document's
 *  declared language, the browser-tab title, persistence and React state. */
function syncLanguage(next: Lang, options: { persist?: boolean; flush?: boolean } = {}) {
  document.documentElement.dataset.lang = next;
  document.documentElement.lang = next;
  document.title = LANGUAGE_TITLES[next];
  if (options.persist) {
    try { localStorage.setItem("kata-lang", next); } catch { /* private mode */ }
  }
  const notify = () => window.dispatchEvent(new Event("kata-lang"));
  if (options.flush) flushSync(notify);
  else notify();
}

export function useLang(): Lang {
  return useSyncExternalStore(
    callback => { window.addEventListener("kata-lang", callback); return () => window.removeEventListener("kata-lang", callback); },
    currentLang,
    () => "vi",
  );
}

export type Theme = "dark" | "light";

/** Active theme, kept in sync with the pre-paint script and toggleTheme. */
export function useTheme(): Theme {
  return useSyncExternalStore(
    callback => { window.addEventListener("kata-theme", callback); return () => window.removeEventListener("kata-theme", callback); },
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as Theme,
    () => "dark" as const,
  );
}

/** Visible leaf text blocks, so a language switch can morph the words
 *  themselves instead of flashing the whole page to the other language. */
const LANG_TEXT_SELECTOR = [
  "h1", "h2", "h3", "h4", "p", "li", "a", "button", "summary", "label", "pre",
  ".eyebrow", ".contact-eyebrow", ".section-index", ".hero-bottom-bar",
  ".project-meta", ".tag", ".status-tag", ".cap-tags span", ".repo-desc", ".repo-meta",
  ".estimator-controls > span", ".complexity-head", ".footer-inner > span",
  ".screen-billing", ".screen-billing-v",
].join(",");

function visibleTextBlocks(): HTMLElement[] {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(LANG_TEXT_SELECTOR));
  const visible = candidates.filter(el => {
    if (el.closest(".sr-only, .skip-link, .marquee, .pref-toggle, .robot-button, .to-top")) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0
      && rect.bottom > 0 && rect.top < window.innerHeight
      && rect.right > 0 && rect.left < window.innerWidth
      && (el.textContent?.trim().length ?? 0) > 0;
  });
  // Keep leaf blocks only: a container holding another candidate would
  // double-morph its children. Billing screens morph as one tiny UI.
  return visible.filter(el =>
    el.classList.contains("screen-billing") || el.classList.contains("screen-billing-v")
    || !visible.some(other => other !== el && el.contains(other)));
}

export function LangToggle() {
  const lang = useLang();
  const switching = useRef(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    // Hydration starts from the VI server snapshot. Reconcile React, aria
    // state, <html lang> and the tab title with storage on first load, on
    // bfcache restore, and when another tab changes the preference.
    const syncFromStorage = () => syncLanguage(storedLang());
    const onStorage = (event: StorageEvent) => {
      if (event.key === "kata-lang" || event.key === null) syncFromStorage();
    };
    syncFromStorage();
    // Next can reconcile its server-rendered <title> after the pre-paint
    // script, and hydration starts from the VI snapshot. Re-sync on the
    // next frame so EN reloads keep the English title and aria-pressed.
    const frame = window.requestAnimationFrame(syncFromStorage);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", syncFromStorage);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", syncFromStorage);
    };
  }, []);
  const choose = (event: React.MouseEvent<HTMLElement>) => {
    // The whole pill is one toggle: clicking either label, the gear, or
    // the padding switches to the other language.
    if (switching.current) return;
    const next: Lang = currentLang() === "en" ? "vi" : "en";
    const toggleEl = event.currentTarget.closest<HTMLElement>(".lang-toggle");
    if (!toggleEl) return;
    const gearEl = toggleEl.querySelector<HTMLElement>(".lang-gear");
    const robotEl = document.querySelector<HTMLElement>(".hero-robot");
    const apply = () => {
      // Flush client-rendered text (estimator, FAQ, hero billing) in the
      // same frame, so the new snapshot already holds the new language.
      syncLanguage(next, { persist: true, flush: true });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(); return; }
    const blocks = visibleTextBlocks();
    if (!blocks.length) { apply(); return; }
    switching.current = true;
    setBusy(true);
    const root = document.documentElement;
    const cleanup = () => {
      blocks.forEach(el => {
        el.classList.remove("lang-anim");
        el.style.removeProperty("--lang-delay");
        el.style.removeProperty("view-transition-name");
      });
      root.classList.remove("lang-transitioning", "lang-leaving", "lang-entering", "lang-to-en", "lang-to-vi");
      toggleEl.style.removeProperty("view-transition-name");
      gearEl?.style.removeProperty("view-transition-name");
      robotEl?.style.removeProperty("view-transition-name");
      switching.current = false;
      setBusy(false);
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (doc.startViewTransition) {
      // Each visible text block gets its own snapshot: old words blur and
      // drift out while new words blur in, morphing position and size.
      // The root snapshot stays still, so imagery never flashes.
      blocks.forEach((el, i) => el.style.setProperty("view-transition-name", `kata-lang-${i}`));
      // The toggle morphs too. The gear gets a separate snapshot so its
      // group can slide to the other side while the image pair rotates.
      toggleEl.style.setProperty("view-transition-name", "kata-lang-toggle");
      gearEl?.style.setProperty("view-transition-name", "kata-lang-gear");
      // Billing screens get their own morph snapshots, which would paint
      // above the root layer (and the robot's head). Capture the robot as
      // a still layer above them so the scene stacking never inverts.
      robotEl?.style.setProperty("view-transition-name", "kata-hero-robot");
      root.classList.add("lang-transitioning", next === "en" ? "lang-to-en" : "lang-to-vi");
      try {
        const transition = doc.startViewTransition(apply);
        transition.finished.then(cleanup, cleanup);
      } catch {
        cleanup();
        apply();
      }
      return;
    }
    // Fallback: words dissolve out top-to-bottom, swap at zero opacity,
    // then the new words settle in with the same stagger. No flash.
    blocks.forEach(el => {
      el.classList.add("lang-anim");
      const delay = Math.min(140, Math.max(0, (el.getBoundingClientRect().top / window.innerHeight) * 140));
      el.style.setProperty("--lang-delay", `${delay}ms`);
    });
    root.classList.add("lang-leaving");
    window.setTimeout(() => {
      root.classList.remove("lang-leaving");
      apply();
      root.classList.add("lang-entering");
      window.setTimeout(cleanup, 660);
    }, 380);
  };
  return (
    <div className="pref-toggle lang-toggle" role="group" aria-busy={busy} onClick={choose}
      aria-label={lang === "en" ? "Language" : "Ngôn ngữ"}
      title={lang === "en" ? "Language" : "Ngôn ngữ"}>
      <span className="lang-gear" aria-hidden="true" />
      <button type="button" lang="vi"
        className={`lang-option${lang === "vi" ? " is-on" : ""}`}
        aria-pressed={lang === "vi"}
        aria-label={lang === "en" ? "VI — Vietnamese" : "VI — Tiếng Việt"}
        title={lang === "vi" ? "Chuyển sang tiếng Anh" : "Switch to Vietnamese"}>
        VI
      </button>
      <button type="button" lang="en"
        className={`lang-option${lang === "en" ? " is-on" : ""}`}
        aria-pressed={lang === "en"}
        aria-label={lang === "en" ? "EN — English" : "EN — Tiếng Anh"}
        title={lang === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"}>
        EN
      </button>
    </div>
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
