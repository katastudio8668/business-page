# Anti-clone / anti-DevTools / AI-reading policy (2026-12-18)

Local implementation, not yet pushed. Production only; development
builds are untouched.

## What is implemented
- `src/components/clone-guard.tsx`: blocks F12, Ctrl/Cmd+Shift+I/J/C/K/M,
  Cmd+Option+I/J/C/U, Ctrl/Cmd+U (view-source), Ctrl/Cmd+S (save),
  Ctrl/Cmd+P (print); right-click menu suppressed except on links and
  form fields; image/media drag suppressed; long copied passages get
  an attribution line appended; docked DevTools detected by viewport
  gap and covered with a blur shield (dismissible for 5 minutes to
  avoid false positives from browser sidebars); window blur /
  tab-hidden blurs the UI so external snipping tools capture a blurred
  page; PrintScreen and OS screenshot shortcuts trigger a short blur
  shield; a faint diagonal watermark with a per-session code is baked
  into every screenshot for traceability; print output is replaced by
  a text notice with the canonical URL and /llms.txt.
- `next.config.ts`: no production browser source maps, console.*
  stripped (except error/warn, which carries the copyright banner),
  CSP frame-ancestors/base-uri/object-src/form-action, DENY framing,
  COOP/CORP same-origin, display-capture disabled, /images/* served
  with X-Robots-Tag noindex/noimageindex.
- AI can still read content: semantic HTML + JSON-LD + /llms.txt
  (linked via metadata alternate), robots.txt allows search and
  AI answer/user-fetch agents (OAI-SearchBot, ChatGPT-User,
  Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User,
  Googlebot, Bingbot, Applebot) and asks training/dataset crawlers
  (GPTBot, Google-Extended, Applebot-Extended, CCBot, ClaudeBot,
  Meta-ExternalAgent, Bytespider, …) to stay out. /llms.txt and
  /ai.txt state the policy in Vietnamese and English: read/summarize/
  quote text with attribution; do not clone UI/mascot/assets or train
  on them.

## Honest limits (trade-offs)
- Nothing sent to a browser can be made un-copyable. View-source via
  browser menu, curl, a headless browser, an undocked DevTools, a
  phone camera or an OS screenshot taken before the blur lands will
  still work. This layer stops casual copying and makes screenshots
  traceable; it is not DRM and must not be sold as such.
- Right-click/print/save blocking annoys some legitimate visitors;
  links and form fields keep their menu, and short copies (email,
  phone, estimator brief) are untouched to limit the damage.
- Blur-on-focus-loss can look like a bug when the page sits on a
  second monitor; it clears instantly on focus. If Trần finds it too
  aggressive, drop the blur handler and keep watermark + shortcuts.
- Blocking training crawlers may reduce how often models know the
  brand from training data; search/answer agents remain allowed, so
  cited answers still work. Revisit if AI visibility drops.
- Watermark opacity is a balance: stronger deters more but visibly
  dirties the design; current 5–7% is barely visible to humans and
  still present in screenshots.

## Stronger options if clone risk grows (not implemented)
1. Make the GitHub repo private — a public repo is the easiest clone
   source of all and makes every client-side deterrent moot.
2. Vercel Firewall / bot management + rate limiting; Cloudflare in
   front with hotlink protection and managed challenge for scrapers.
3. Serve premium sprites/assets through signed, expiring URLs and
   keep only low-resolution previews public.
4. Server-side per-session watermarking (IP/session rendered into
   asset variants) and canary assets to prove copying.
5. Legal layer: trademark the KATA Studio identity/mascot, keep
   dated design records, DMCA takedown process for clones.
6. Rendering the UI to canvas/WebGL would raise screenshot-clone
   cost further but destroys SEO, accessibility and performance —
   not recommended for a marketing page.
