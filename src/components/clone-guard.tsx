"use client";

import { useEffect, useSyncExternalStore } from "react";

const isProduction = process.env.NODE_ENV === "production";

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
 * Production-only clone deterrents — silent by design.
 *
 * Trần's rule (2026-12-18): no popup, no overlay, no blur, nothing
 * visible ever interrupts the visitor. Every blocker works
 * underneath: shortcut/context-menu/drag events are swallowed, long
 * copies gain an attribution line, a near-invisible session watermark
 * rides along in screenshots, and print output is a text notice.
 *
 * This is a deterrent layer, not a security boundary: any
 * HTML/CSS/JS/image sent to a browser can ultimately be saved by a
 * determined visitor, and no web page can stop an OS-level
 * screenshot. Content stays readable as semantic HTML, JSON-LD and
 * /llms.txt for search and AI answer engines. Development builds are
 * completely untouched.
 */
export function CloneGuard() {
  const sessionCode = useSyncExternalStore(subscribeNever, sessionCodeSnapshot, serverSessionCode);

  useEffect(() => {
    if (!isProduction) return;
    document.documentElement.dataset.cloneGuard = "production";

    console.warn(
      "%cKATA Studio%c\nGiao diện, mascot và asset của trang này thuộc về KATA Studio. " +
        "AI/search có thể đọc nội dung tại /llms.txt — vui lòng không sao chép UI/source.",
      "font-size:20px;font-weight:800;color:#e3c078",
      "font-size:13px",
    );

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const mod = event.ctrlKey || event.metaKey;
      const blocked =
        event.key === "PrintScreen" ||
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

    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("copy", onCopy);

    return () => {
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
          Nội dung trang: https://katastudio.vercel.app/ · Bản text cho AI/search:
          https://katastudio.vercel.app/llms.txt · Liên hệ: thanhtai.itwork@gmail.com
        </p>
      </div>
    </>
  );
}
