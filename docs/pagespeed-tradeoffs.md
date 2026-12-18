# PageSpeed / Lighthouse — fixes applied and trade-offs awaiting approval

Baseline supplied 2026-12-19: mobile Performance 73, Accessibility 93,
Best Practices 100, SEO 100, LCP 6.8s; desktop Performance 90.
No push was made for this pass.

## Non-tradeoff fixes applied locally

- Guide robo sprite (~1.6 MB SVG wrapper, hidden in the hero) no longer
  loads in the critical path. It starts on first scroll, on a deep-link /
  restored scroll position, or in idle time after load, at low priority.
- Mobile hero room uses a same-aspect 1024×768 variant
  (`room-night-mobile.svg` ~80 KB / `room-day-mobile.svg` ~102 KB)
  instead of the 1600×1200 desktop file (~140/185 KB); the preload in
  `layout.tsx` selects the same variant the CSS uses.
- Hero robot sprite preload demoted to low priority so the room/LCP
  image wins bandwidth; header logo also low priority.
- Header/footer logos resized 1080px → 540px wide (still >2× their
  largest display size): ~113 KB → ~42 KB each. Plant sprite resized
  632px → 384px wide (>2× display size).
- `/images/*` gets `Cache-Control: public, max-age=86400,
  stale-while-revalidate=604800` (bounded, because filenames are not
  content-hashed) for repeat visits.
- `dns-prefetch` for the Simple Icons CDN (tech icons are lazy/below fold).
- Font stacks gained generic fallbacks (`system-ui, sans-serif` /
  `Georgia, serif`).

## Accessibility fixes applied locally

- Hero robot button was inside an `aria-hidden="true"` container
  (aria-hidden-focus). The atmosphere container is no longer hidden;
  only the decorative background is.
- FAQ topic chips container gained `role="group"` for its `aria-label`.
- Language buttons' accessible names now include the visible text
  (`VI — Tiếng Việt`, `EN — English`) — label/content match.
- Estimator radio groups: roving tabindex plus Arrow/Home/End keys.
- Intro flow no longer uses `role="img"` over meaningful text nodes.
- Contrast: dark muted text brightened (`#9ca5b2` → `#aeb8c4`), light
  muted darkened, light-theme small accent text (section index, card
  numbers/meta/status, estimator label, active FAQ chips) darkened to
  `#7c5a12`, FAQ placeholder contrast raised in both themes.
- Visible focus ring for button/input/select/textarea; FAQ clear/topic
  targets raised to 40px.

## Trade-offs — NOT applied, need Trần's decision

1. **Guide/hero sprite recompression or downscale.** Guide sheet is
   2304×3300 for a 288×300 display box; hero turn sheet cell is 192×240
   shown up to ~248px wide. Re-encoding at lower quality or 0.75× size
   would cut hundreds of KB but can soften sprite edges/alpha detail.
   Deferred loading (above) already removes it from LCP; this is now a
   total-payload / scroll-time decision.
2. **Hero room quality.** Mobile variant is q85. Going lower (q70–75)
   or 768px wide saves more but risks visible banding/softness in the
   room artwork, especially on high-DPR phones.
3. **Inline CSS (`experimental.inlineCss`).** HTML is ~1.0 MB raw /
   ~187 KB gzip, including ~247 KB raw CSS inlined. External CSS would
   cache across visits and shrink HTML, but adds a render-blocking
   request on first visit and may move LCP either way. Needs a measured
   A/B on the live URL, not a guess.
4. **Client JS splitting.** Estimator, FAQ, card robots, guide
   interactions and preferences ship in the initial bundle (~600 KB raw
   JS chunks). `next/dynamic` / idle hydration would cut TBT and unused
   JS, but controls below the fold could be briefly inert on a fast
   scroll or anchor jump.
5. **Font strategy.** `font-display: swap` keeps brand fonts; switching
   hero weights to `optional` or dropping Playfair/extra Be Vietnam Pro
   weights improves text LCP/CLS on slow networks but can change the
   headline look. Preloading more font subsets trades against image LCP.
6. **Language pill target size.** VI/EN options are 36×36px inside the
   gear pill Trần specified. Enlarging to 44px changes header geometry
   and the gear alignment; needs approval.
7. **Content-visibility sections.** Below-fold sections use
   `content-visibility:auto` with a 900px estimate. Removing it improves
   find-in-page/screen-reader completeness but increases initial layout
   cost; keeping it is the current performance choice.
8. **Immutable image caching.** `max-age=31536000, immutable` would help
   repeat visits most, but same-name asset updates (sprites/logos) would
   stay stale for returning visitors until the URL changes.
9. **Anti-clone guard cost.** CloneGuard + debugger watchdog run on the
   main thread in production. Throttling/removing parts improves TBT
   slightly but weakens the anti-clone behaviour Trần asked for.
10. **Marquee/AOS/guide animation load.** Pausing or simplifying
    continuous animations on mobile saves main-thread/compositor work but
    changes the living-page feel Trần asked for.

## Verification

Local only: lint, typecheck, tests and production build (results in the
handoff). Scores must be re-measured on the deployed URL after push;
local build success is not a PageSpeed result.
