# Anti-clone / anti-DevTools / AI-reading policy (2026-12-18)

Local implementation, not yet pushed. Production only; development
builds are untouched.

## Layers implemented
1. **Bot JSON channel** — `src/app/content.json/route.ts` serves
   `/content.json`: the full text content (services, process, tech,
   projects, FAQs, founder, contact) generated from the same data
   files that render the page, plus bilingual `aiGuidance` telling
   bots to read this JSON and `/llms.txt` instead of rendering or
   screenshotting the UI. Linked from layout metadata
   (`application/json` alternate), `/llms.txt`, `/ai.txt` and the
   robots comment. No layout/mascot/asset data is included.
2. **Silent blockers** — `src/components/clone-guard.tsx` swallows
   F12, Ctrl/Cmd+Shift+I/J/C/K/M, Cmd+Option+I/J/C/U, Ctrl/Cmd+U
   (view-source), Ctrl/Cmd+S (save), Ctrl/Cmd+P (print), screenshot
   shortcuts and the ContextMenu/Shift+F10 keys; the right-click
   menu (the usual Inspect route) is suppressed everywhere except
   form fields; image/media drag is blocked; long copied passages
   get an attribution line; print output is a text notice pointing
   at /content.json and /llms.txt. Normal visitors never see a
   popup, overlay, blur or watermark — the visible diagonal
   session watermark was removed on Trần's feedback (2026-12-18)
   because it dirtied the design.
3. **Debugger loop** — a 1s watchdog checks whether DevTools is
   open: docked panels shrink the viewport against the outer
   window, and the console formatting a probe element fires its
   `id` getter. When either signal is present a `debugger`
   statement runs, pausing execution continuously while
   breakpoints are enabled.
4. **Lockdown** — if DevTools is confirmed open by the console
   probe yet three consecutive `debugger` statements return
   instantly (breakpoints deactivated), the page DOM underneath is
   unloaded (`document.body.replaceChildren`) and replaced by the
   copyright notice from Trần's screenshot, pointing AI/search to
   /content.json and /llms.txt and instructing: close DevTools
   (F12) and reload. The notice button reloads; if the panel was
   docked, closing it also auto-reloads after ~2s. This notice is
   the single exception to the no-popup rule and is unreachable
   without opening DevTools and disabling breakpoints. A browser
   sidebar alone can never trigger it (lockdown requires the
   console probe, not just viewport shrink).
5. **Headers/build** — `next.config.ts`: no production browser
   source maps, console.* stripped (except error/warn, which
   carries the copyright banner; the probe uses an aliased console
   reference), CSP frame-ancestors/base-uri/object-src/form-action,
   DENY framing, COOP/CORP same-origin, display-capture disabled,
   /images/* served with X-Robots-Tag noindex/noimageindex,
   /content.json + /llms.txt + /ai.txt served as the sanctioned
   machine-readable channels.
6. **AI can still read content** — semantic HTML + JSON-LD +
   /content.json + /llms.txt; robots.txt allows search and AI
   answer/user-fetch agents (OAI-SearchBot, ChatGPT-User,
   Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User,
   Googlebot, Bingbot, Applebot) and asks training/dataset
   crawlers (GPTBot, Google-Extended, Applebot-Extended, CCBot,
   ClaudeBot, Meta-ExternalAgent, Bytespider, …) to stay out.

## Honest limits (trade-offs)
- Nothing sent to a browser can be made un-copyable. View-source
  via browser menu, curl, a headless browser, a phone camera or an
  OS screenshot will still work. This layer stops casual copying
  and makes DevTools use painful; it is not DRM and must not be
  sold as such.
- Undocked DevTools are detected via the console probe, which is
  reliable in Chromium; in browsers where the probe does not fire
  (some Safari/Firefox panel states), the debugger loop still
  pauses execution when docked, but the lockdown may not trigger.
  The console also accumulates one probe entry per second while
  the page is open — visible only inside DevTools itself.
- Right-click/print/save blocking annoys some legitimate
  visitors; form fields keep their menu and short copies (email,
  phone, estimator brief) are untouched to limit the damage.
- Blocking training crawlers may reduce how often models know the
  brand from training data; search/answer agents remain allowed,
  so cited answers still work. Revisit if AI visibility drops.
- No visible watermark: Trần rejected the faint diagonal session
  watermark as ugly, so screenshots are no longer traceable by
  session code. Design cleanliness wins over that deterrent.

## Stronger options if clone risk grows (not implemented)
1. Make the GitHub repo private — a public repo is the easiest
   clone source of all and makes every client-side deterrent moot.
2. Vercel Firewall / bot management + rate limiting; Cloudflare in
   front with hotlink protection and managed challenge for
   scrapers.
3. Serve premium sprites/assets through signed, expiring URLs and
   keep only low-resolution previews public.
4. Server-side per-session watermarking (IP/session rendered into
   asset variants) and canary assets to prove copying.
5. Legal layer: trademark the KATA Studio identity/mascot, keep
   dated design records, DMCA takedown process for clones.
6. Rendering the UI to canvas/WebGL would raise screenshot-clone
   cost further but destroys SEO, accessibility and performance —
   not recommended for a marketing page.
