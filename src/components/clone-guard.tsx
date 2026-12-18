"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Shield = "devtools" | "capture" | null;

const isProduction = process.env.NODE_ENV === "production";

// Short per-session canary shown in the watermark so a leaked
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
 * Production-only clone deterrents.
 *
 * This is deliberately a deterrent layer, not a security boundary: any
 * HTML/CSS/JS/image sent to a browser can ultimately be saved by a
 * determined visitor, and no web page can stop an OS-level screenshot.
 * The goal is to raise the cost of casual copying (F12 / view-source /
 * right-click / drag / print / screenshot shortcuts), blur the UI when
 * DevTools is docked or the window loses focus, and leave a faint
 * session watermark in screenshots — while the actual content stays
 * readable as semantic HTML, JSON-LD and /llms.txt for search and AI
 * answer engines. Development builds are completely untouched.
 */
export function CloneGuard() {
  const [shield, setShield] = useState<Shield>(null);
  const sessionCode = useSyncExternalStore(subscribeNever, sessionCodeSnapshot, serverSessionCode);
  const captureTimer = useRef(0);
  const dismissedUntil = useRef(0);

  useEffect(() => {
    if (!isProduction) return;
    const root = document.documentElement;
    root.dataset.cloneGuard = "production";

    console.warn(
      "%cKATA Studio%c\nGiao diện, mascot và asset của trang này thuộc về KATA Studio. " +
        "AI/search có thể đọc nội dung tại /llms.txt — vui lòng không sao chép UI/source.",
      "font-size:20px;font-weight:800;color:#e3c078",
      "font-size:13px",
    );

    const showCaptureShield = () => {
      setShield("capture");
      window.clearTimeout(captureTimer.current);
      captureTimer.current = window.setTimeout(() => setShield(null), 1600);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const mod = event.ctrlKey || event.metaKey;

      // Screenshot shortcuts: the OS may still capture first, but the
      // blur lands immediately after and covers snipping-tool flows.
      if (
        event.key === "PrintScreen" ||
        (event.metaKey && event.shiftKey && ["3", "4", "5", "s"].includes(key)) ||
        (event.ctrlKey && event.shiftKey && key === "s")
      ) {
        event.preventDefault();
        showCaptureShield();
        return;
      }

      const devToolsShortcut =
        event.key === "F12" ||
        (mod && event.shiftKey && ["i", "j", "c", "k", "m"].includes(key)) ||
        (event.metaKey && event.altKey && ["i", "j", "c", "u"].includes(key)) ||
        (mod && ["u", "s", "p"].includes(key)); // view-source / save / print
      if (devToolsShortcut) {
        event.preventDefault();
        event.stopPropagation();
        showCaptureShield();
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === "PrintScreen") showCaptureShield();
    };

    const onContextMenu = (event: MouseEvent) => {
      const target = event.target as Element | null;
      // Keep the menu where it is genuinely useful: links (copy email /
      // phone / URL), form fields and explicitly allowed regions.
      if (target?.closest("a, input, textarea, select, [contenteditable='true'], [data-allow-context]")) return;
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

    // Docked DevTools shrinks the viewport relative to the window.
    // Undocked DevTools cannot be detected this way; the focus blur
    // below still covers clicking into it. A dismiss button guards
    // against false positives (browser sidebars, unusual chrome).
    const checkDevTools = () => {
      if (Date.now() < dismissedUntil.current) return;
      const widthGap = window.outerWidth - window.innerWidth;
      const heightGap = window.outerHeight - window.innerHeight;
      const docked = widthGap > 170 || heightGap > 190;
      setShield((current) => {
        if (docked) return "devtools";
        return current === "devtools" ? null : current;
      });
    };
    const devToolsTimer = window.setInterval(checkDevTools, 900);
    window.addEventListener("resize", checkDevTools);

    // Losing focus (snipping tool, DevTools window, another app)
    // blurs the UI so a capture taken from outside shows a blurred
    // page; returning focus restores it immediately.
    const onBlur = () => {
      root.dataset.cloneBlur = "true";
    };
    const onFocus = () => {
      delete root.dataset.cloneBlur;
    };
    const onVisibility = () => {
      if (document.hidden) root.dataset.cloneBlur = "true";
      else delete root.dataset.cloneBlur;
    };
    const onBeforePrint = () => showCaptureShield();

    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("keyup", onKeyUp, true);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("copy", onCopy);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeprint", onBeforePrint);

    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("keyup", onKeyUp, true);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("copy", onCopy);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeprint", onBeforePrint);
      window.removeEventListener("resize", checkDevTools);
      window.clearInterval(devToolsTimer);
      window.clearTimeout(captureTimer.current);
      delete root.dataset.cloneBlur;
      delete root.dataset.cloneShield;
    };
  }, []);

  useEffect(() => {
    if (!isProduction) return;
    if (shield) document.documentElement.dataset.cloneShield = shield;
    else delete document.documentElement.dataset.cloneShield;
  }, [shield]);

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
          Nội dung trang: https://katastudio.vercel.app/ · Bản text cho AI/search:
          https://katastudio.vercel.app/llms.txt · Liên hệ: thanhtai.itwork@gmail.com
        </p>
      </div>
      {shield ? (
        <div className="clone-shield" role="alertdialog" aria-live="polite" aria-label="KATA Studio">
          <div className="clone-shield-card">
            <strong>KATA Studio</strong>
            <p>
              Giao diện, mascot và asset của trang được bảo vệ bản quyền. AI và công cụ tìm kiếm
              có thể đọc nội dung tại <a href="/llms.txt">/llms.txt</a> thay vì chụp giao diện.
            </p>
            <p lang="en">
              This UI, mascot and its assets are copyrighted. AI and search tools can read the
              content at <a href="/llms.txt">/llms.txt</a> instead of screenshotting the interface.
            </p>
            {shield === "devtools" ? (
              <button
                type="button"
                onClick={() => {
                  dismissedUntil.current = Date.now() + 5 * 60 * 1000;
                  setShield(null);
                }}
              >
                Tôi không mở DevTools — tiếp tục / Continue
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
