"use client";

import { useEffect, useSyncExternalStore } from "react";

const isProduction = process.env.NODE_ENV === "production";

// Aliased so the production removeConsole transform (which strips
// direct console.* calls except error/warn) leaves the DevTools
// probe below intact.
const rawConsole = typeof console !== "undefined" ? console : undefined;

// Short per-session canary in the faint watermark so a leaked
// screenshot can be tied back to the session that took it. Generated
// once on the client via useSyncExternalStore so SSR markup (no code)
// hydrates cleanly and then gains the code.
let cachedSessionCode = "";
function sessionCodeSnapshot(): string {
  if (!cachedSessionCode) {
    const bytes = new Uint8Array(4);
    window.crypto?.getRandomValues?.(bytes);
    cachedSessionCode =
      Array.from(bytes, (byte) => byte.toString(36).padStart(2, "0"))
        .join("")
        .slice(0, 6)
        .toUpperCase() || "KATA";
  }
  return cachedSessionCode;
}
const subscribeNever = () => () => {};
const serverSessionCode = () => "";

/**
 * Production-only clone deterrents, layered (Trần, 2026-12-18):
 *
 * 1. Silent layer — nothing visible ever interrupts a normal
 *    visitor: F12 / console shortcuts / view-source / save / print /
 *    screenshot shortcuts are swallowed, the right-click menu (the
 *    usual route to Inspect) is suppressed outside form fields,
 *    media drag is blocked, long copies gain an attribution line, a
 *    near-invisible session watermark rides along in screenshots,
 *    and print output is a text notice.
 * 2. Debugger loop — if DevTools is opened anyway (docked viewport
 *    shrink, or the console formatting a probe object), a `debugger`
 *    statement runs every second, pausing execution continuously
 *    while breakpoints are enabled.
 * 3. Lockdown — if DevTools is confirmed open but the debugger
 *    statements return instantly three probes in a row (breakpoints
 *    deactivated), the page DOM underneath is unloaded and replaced
 *    by the copyright notice. Closing DevTools and reloading (the
 *    notice button, or automatically once a docked panel closes)
 *    restores the page. This notice is the single exception to the
 *    no-popup rule, and it can only be reached by opening DevTools
 *    and disabling breakpoints.
 *
 * Bots do not need the UI at all: /content.json and /llms.txt carry
 * the full text content for AI/search, with guidance not to
 * screenshot or clone the interface.
 *
 * This is a deterrent layer, not a security boundary: any
 * HTML/CSS/JS/image sent to a browser can ultimately be saved by a
 * determined visitor, undocked DevTools in some browsers evade the
 * console probe, and no web page can stop an OS-level screenshot.
 * Development builds are completely untouched.
 */
export function CloneGuard() {
  const sessionCode = useSyncExternalStore(subscribeNever, sessionCodeSnapshot, serverSessionCode);

  useEffect(() => {
    if (!isProduction) return;
    document.documentElement.dataset.cloneGuard = "production";

    console.warn(
      "%cKATA Studio%c\nGiao diện, mascot và asset của trang này thuộc về KATA Studio. " +
        "AI/search hãy đọc nội dung tại /content.json và /llms.txt — vui lòng không chụp/sao chép UI/source.",
      "font-size:20px;font-weight:800;color:#e3c078",
      "font-size:13px",
    );

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const mod = event.ctrlKey || event.metaKey;
      const blocked =
        event.key === "PrintScreen" ||
        event.key === "ContextMenu" ||
        (event.shiftKey && event.key === "F10") ||
        (event.metaKey && event.shiftKey && ["3", "4", "5", "s"].includes(key)) ||
        (event.ctrlKey && event.shiftKey && key === "s") ||
        event.key === "F12" ||
        (mod && event.shiftKey && ["i", "j", "c", "k", "m"].includes(key)) ||
        (event.metaKey && event.altKey && ["i", "j", "c", "u"].includes(key)) ||
        (mod && ["u", "s", "p"].includes(key)); // view-source / save / print
      if (blocked) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const onContextMenu = (event: MouseEvent) => {
      const target = event.target as Element | null;
      // The menu stays only where it is genuinely needed for input;
      // everywhere else (including links) it is the Inspect route.
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
    };

    const onDragStart = (event: DragEvent) => {
      const target = event.target as Element | null;
      if (target?.closest("img, video, svg, canvas, picture")) event.preventDefault();
    };

    // Long copied passages carry attribution; short copies (email,
    // phone, estimator brief) are untouched.
    const onCopy = (event: ClipboardEvent) => {
      const selection = window.getSelection()?.toString() ?? "";
      const target = event.target as Element | null;
      if (selection.length < 160 || target?.closest("input, textarea, [data-allow-copy]")) return;
      event.preventDefault();
      event.clipboardData?.setData(
        "text/plain",
        `${selection}\n\n— Nguồn: KATA Studio (${window.location.origin}/)`,
      );
    };

    // --- DevTools debugger loop + lockdown -------------------------
    // Docked DevTools shrinks the viewport against the outer window.
    // On its own that is only suspicion (a browser sidebar does the
    // same), so lockdown additionally requires the console probe:
    // when DevTools formats the logged probe element it reads its
    // `id`, firing the getter. A sidebar alone can therefore never
    // unload the page — the debugger statements are harmless no-ops
    // while DevTools is closed.
    const docked = () =>
      window.outerWidth - window.innerWidth > 170 ||
      window.outerHeight - window.innerHeight > 170;

    let lastConsoleProbeAt = 0;
    const probe = new Image();
    Object.defineProperty(probe, "id", {
      get() {
        lastConsoleProbeAt = Date.now();
        return "kata-studio";
      },
    });

    let locked = false;
    let wasDockedAtLock = false;
    let closedChecks = 0;
    let instantProbes = 0;

    const lockdown = () => {
      if (locked) return;
      locked = true;
      wasDockedAtLock = docked();
      document.getAnimations?.().forEach((animation) => animation.cancel());
      const notice = document.createElement("main");
      notice.className = "clone-lockdown-notice";
      notice.setAttribute("role", "alert");
      notice.innerHTML =
        '<div class="clone-lockdown-card">' +
        "<strong>KATA Studio</strong>" +
        "<p>Giao diện, mascot và asset của trang được bảo vệ bản quyền. " +
        "AI và công cụ tìm kiếm có thể đọc nội dung tại " +
        '<a href="/content.json">/content.json</a> và <a href="/llms.txt">/llms.txt</a> ' +
        "thay vì chụp giao diện.</p>" +
        "<p>This UI, mascot and its assets are copyrighted. AI and search tools can read " +
        'the content at <a href="/content.json">/content.json</a> and ' +
        '<a href="/llms.txt">/llms.txt</a> instead of screenshotting the interface.</p>' +
        "<p>Hãy đóng DevTools (F12) rồi tải lại trang để tiếp tục.<br />" +
        "Close DevTools (F12) and reload the page to continue.</p>" +
        '<button type="button" class="clone-lockdown-reload">' +
        "Đã đóng DevTools — tải lại / Reload</button>" +
        "</div>";
      notice
        .querySelector(".clone-lockdown-reload")
        ?.addEventListener("click", () => window.location.reload());
      // Unload the whole page DOM underneath; only the notice stays.
      document.body.replaceChildren(notice);
      document.title = "KATA Studio";
    };

    const watchdog = () => {
      if (locked) {
        // Tắt F12 thì reload lại: once a docked panel that was open
        // at lockdown has closed, restore the page automatically.
        if (wasDockedAtLock && !docked()) {
          closedChecks += 1;
          if (closedChecks >= 2) window.location.reload();
        } else {
          closedChecks = 0;
        }
        return;
      }
      rawConsole?.log("%c", probe);
      const confirmedOpen = Date.now() - lastConsoleProbeAt < 3000;
      if (!docked() && !confirmedOpen) {
        instantProbes = 0;
        return;
      }
      const startedAt = performance.now();
      // Intentional anti-DevTools loop, production only.
      debugger;
      const elapsed = performance.now() - startedAt;
      if (elapsed > 120) {
        // Execution paused: DevTools open, breakpoints enabled.
        // The next watchdog tick pauses again — continuous loop.
        instantProbes = 0;
        return;
      }
      if (confirmedOpen) {
        // DevTools confirmed open yet debugger returned instantly:
        // breakpoints have been deactivated. Three in a row locks.
        instantProbes += 1;
        if (instantProbes >= 3) lockdown();
      } else {
        instantProbes = 0;
      }
    };
    const watchdogTimer = window.setInterval(watchdog, 1000);

    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("copy", onCopy);

    return () => {
      window.clearInterval(watchdogTimer);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("copy", onCopy);
    };
  }, []);

  if (!isProduction) return null;

  const watermark = `KATA STUDIO ©${sessionCode ? ` · ${sessionCode}` : ""}`;
  return (
    <>
      <div className="clone-watermark" aria-hidden="true">
        <div className="clone-watermark-grid">
          {Array.from({ length: 24 }, (_, index) => (
            <span key={index}>{watermark}</span>
          ))}
        </div>
      </div>
      <div className="clone-print-notice" aria-hidden="true">
        <strong>KATA Studio</strong>
        <p>
          Nội dung trang: https://katastudio.vercel.app/ · JSON cho AI/search:
          https://katastudio.vercel.app/content.json · Bản text:
          https://katastudio.vercel.app/llms.txt · Liên hệ: thanhtai.itwork@gmail.com
        </p>
      </div>
    </>
  );
}
