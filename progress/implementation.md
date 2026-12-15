# Implementation log — 2026-12-15

## Vi-first business pivot
- [x] Reviewed live production HTML at katastudio.vercel.app: old site was English-first personal portfolio.
- [x] Repositioned as KATA Studio business / digital solutions studio, without unverifiable corporate claims.
- [x] Made Vietnamese the default page language in HTML and translated navigation, CTAs, sections, product descriptions, contact and accessibility labels.
- [x] Added business-focused sections: giới thiệu, giải pháp, hệ sinh thái sản phẩm, quy trình, người sáng lập, liên hệ.
- [x] Updated metadata and structured data to KATA Studio and katastudio.vercel.app.
- [x] Added responsive CSS refinements and updated source regression tests.
- [ ] Verify GitHub Actions lint, typecheck, tests and Next.js build.
- [ ] Re-open deployed site after Vercel redeploy, review responsive display and measure PageSpeed Insights.
- [ ] Ten live QA/fix cycles and Lighthouse 100/100: not yet verified.
- [ ] Stitch design review unavailable with current connection.

## Live audit and follow-up fixes
- Verified current production homepage, social metadata, sitemap, robots.txt and llms.txt; Vietnamese company positioning and four projects are present.
- Confirmed older open Chrome tab snapshot was still showing the previous personal portfolio. Live origin was up to date.
- Adjusted tablet header breakpoint so the desktop navigation does not crowd the brand between 701–920px.
- Added studio favicon and Open Graph image endpoint; updated social metadata to use a large card.
- Added source-level tests for branding and responsive navigation.
- Pending: production screenshot-based verification and Lighthouse measurements after deployment. Do not claim 100/100 without actual audits.

## Live QA + PageSpeed baseline (2026-12-15 evening)
- Browser QA on production desktop: no blocker; all anchors and external product links open. Major findings: Vietnamese serif letter-spacing looked cramped, header disappeared on scroll, anchor landings exposed the previous section, KATA TTS card goes straight to sign-in, no phone channel, sections 05/07 lacked headings, small nav/footer targets.
- PageSpeed Insights baseline before this fix batch (Lighthouse 13.8.0): Mobile and Desktop both Performance 100, Accessibility 100, Best Practices 100, SEO 100. Mobile FCP/LCP 0.9s, TBT 60ms, CLS 0; Desktop FCP/LCP 0.2s, TBT 20ms, CLS 0. No CrUX field data. Non-scored diagnostics: unused JS ~56 KiB, render-blocking CSS ~110ms mobile, legacy polyfills ~14 KiB, missing COOP, llms.txt without markdown links.
- CV received (Tran_Thanh_Tai_CV_EN_2026.md) and cross-checked with the portfolio: Digital Transformation Engineer, 10+ years, Titan Technology team lead (7 engineers), ISOFH hospital command center, KATA Rental/NovelOS/TTS/MCP. No invented metrics, testimonials or client claims added.
- Stitch: still no connector/API key in session; design remains original, not Stitch-reviewed.

## Fix batch after live QA
- Sticky header; mobile menu is now a real button with aria-expanded, closes on navigation and Escape; nav/footer/text links get 44px targets.
- Anchor scroll-padding matches sticky header height; section padding reduced; hero CTAs sit under the intro copy; CSS-only hero orbit fills the empty right side without image weight.
- Vietnamese serif italic letter-spacing relaxed; philosophy and technology sections now use real H2 headings; duplicate footer top link replaced with email.
- Intro stats use verified numbers (10+ years, 7 engineers led, 4 products, 0→1); founder section adds Titan/ISOFH/independent proof and LinkedIn; FAQ section with FAQPage structured data; contact adds phone; KATA TTS card labelled "Đăng nhập để dùng thử".
- 404 and Open Graph image are Vietnamese-first; manifest added; schema adds phone, logo, sameAs, areaServed, knowsAbout; llms.txt uses markdown links.
- Performance/security: experimental inlineCss removes the render-blocking stylesheet request, modern browserslist, COOP/CORP headers, dead CSS removed, package-lock.json committed and CI switched to npm ci with cache.
- Ten review loops performed locally: (1) lint/typecheck/tests/build, (2) heading/landmark/link audit of prerendered HTML, (3) contrast ratios, (4) target-size/focus/reduced-motion CSS audit, (5) responsive breakpoint trace 390/700/768/920/1050px, (6) metadata/schema/robots/sitemap/llms/manifest, (7) performance budget (no images/fonts, HTML/CSS/JS sizes), (8) security headers/external-link rel/secrets scan, (9) content truth against CV and portfolio, (10) git diff and dead-code scan.
- Pending after push to main: confirm Vercel redeploy, browser-review the deployed UI, re-run PageSpeed Insights mobile + desktop and only claim 100/100 for the new build from that report. Mobile/tablet viewport could not be emulated in the browser QA tool, so responsive checks above are CSS-trace based until a device/DevTools pass is done.

## Animation v2, parallax, background, icons (2026-12-15 evening)

- Animation v2 (CodePen-inspired patterns, original implementation): scroll progress, cursor spotlight, magnetic buttons, tilt + spotlight cards, marquee, count-up stats, conic border beam, scroll-driven reveals/quote highlight, smooth FAQ accordion.
- Parallax: CSS `view()` scroll-driven layers (far hero background, near orbit/chips, differential section columns, card artwork counter-motion, horizontal giant words) plus mouse depth parallax in the hero; reduced-motion and mobile guards; no `background-attachment: fixed`.
- Generated hero background image compressed to WebP (32KB desktop / 14KB mobile) under `public/images/`.
- Icon library: installed `lucide-react`; replaced all hand-drawn glyphs (arrows, asterisk, menu) and CSS monograms with Lucide icons for capabilities, process, products, contact and FAQ.
- Gate after this batch: lint, typecheck, 15 tests, production build, `git diff --check` all pass.
- Push blocker unchanged: GitHub App repository selection/write access for `katastudio8668/business-page` (403 on tree creation). Snapshot push also cannot carry binary files, so the two WebP backgrounds need an agreed route (GitHub web upload by the owner, or an embedded-base64 SVG text asset) once access is granted.

## Dynamic layer (2026-12-15 night)
- Push route: snapshot push-files tree creation returns 403 from the integration; files were pushed individually with create_or_update_file on the katastudio8668 account. package-lock.json (212KB) exceeds argument limits and quality.yml needs workflows permission — both pending an owner upload; CI stays on npm install until the lockfile lands.
- Dynamic/interactive content added after owner feedback that the page was too static: project estimator with brief builder (mailto + copy), product explorer tabs, FAQ live search, and a live GitHub activity section fetched server-side with 1h ISR and graceful fallback.
