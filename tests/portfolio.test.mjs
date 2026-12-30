import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const read = (file) => readFileSync(new URL("../"+file, import.meta.url), "utf8");

test("Vietnamese-first business sections", () => {
  const page = read("src/app/page.tsx");
  for (const id of ["gioi-thieu", "dich-vu", "san-pham", "quy-trinh", "lien-he"]) {
    assert.ok(page.includes('id="' + id + '"'), "Missing section: " + id);
  }
  assert.match(page, /KATA Studio/);
  assert.match(read("src/app/layout.tsx"), /lang="vi"/);
});
test("fonts are self-hosted without the Turbopack Google loader", () => {
  const layout = read("src/app/layout.tsx");
  const fonts = read("src/app/fonts.css");
  const packageJson = JSON.parse(read("package.json"));
  const encoded = JSON.parse(read("src/fonts/fonts.b64.json"));

  assert.doesNotMatch(layout, /next\/font\/google|Playfair_Display|Be_Vietnam_Pro/);
  assert.match(layout, /import "\.\/fonts\.css";/);
  assert.match(fonts, /font-family: "Playfair Display";[\s\S]*?font-weight: 500 600;/);
  assert.match(fonts, /playfair-display-italic-vietnamese\.woff2/);
  assert.match(fonts, /be-vietnam-pro-900-vietnamese\.woff2/);
  assert.doesNotMatch(fonts, /U\+\?\?/);
  assert.equal(Object.keys(encoded).length, 18);
  assert.doesNotMatch(fonts, /be-vietnam-pro-500-/);
  assert.equal((fonts.match(/font-display: optional;/g) || []).length, 3);
  assert.equal((fonts.match(/font-display: swap;/g) || []).length, 15);
  assert.match(packageJson.scripts.build, /^node scripts\/prepare-fonts\.mjs && next build$/);
  assert.match(read("scripts/prepare-fonts.mjs"), /wOF2/);
});

test("no personal portfolio hero", () => {
  const page = read("src/app/page.tsx");
  assert.doesNotMatch(page, /I turn complex|I'm Tài Trần|SELECTED WORK/);
});
test("external links use safe attributes", () => {
  assert.match(read("src/components/project-card.tsx"), /rel="noopener noreferrer"/);
});
test("SEO and crawler routes exist", () => {
  for (const file of ["src/app/layout.tsx", "src/app/robots.ts", "src/app/sitemap.ts", "public/llms.txt"]) {
    assert.ok(read(file).length > 100);
  }
  assert.match(read("src/config/site.ts"), /katastudio\.vercel\.app/);
});
test("accessible navigation and reduced motion", () => {
  assert.match(read("src/app/globals.css"), /prefers-reduced-motion/);
  assert.match(read("src/app/globals.css"), /focus-visible/);
  assert.match(read("src/app/page.tsx"), /skip-link/);
});

test("KATA product status badges match their current state", () => {
  const products = read("src/data/portfolio.ts");
  assert.match(products, /name: "KATA Rental"[\s\S]*?status: "Đang vận hành", statusEn: "In operation"/);
  assert.match(products, /name: "NovelOS"[\s\S]*?status: "Đang phát triển"[\s\S]*?statusEn: "In development"/);
  assert.match(products, /name: "KATA TTS"[\s\S]*?status: "Đang sử dụng"[\s\S]*?statusEn: "In use"/);
  assert.match(products, /name: "KATA MCP"[\s\S]*?status: "Đang sử dụng", statusEn: "In use"/);
});

test("KATA TTS is listed as a product", () => {
  const products = read("src/data/portfolio.ts");
  const llms = read("public/llms.txt");
  assert.match(products, /name: "KATA TTS"/);
  assert.match(products, /https:\/\/kata-tts\.vercel\.app\//);
  assert.match(llms, /KATA TTS/);
});

test("studio brand assets and social sharing are configured", () => {
  const layout = read("src/app/layout.tsx");
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /opengraph-image/);
  assert.match(read("src/app/icon.svg"), /<svg/);
  assert.match(read("src/app/opengraph-image.tsx"), /ImageResponse/);
});

test("tablet header has an accessible compact navigation", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /max-width: 920px/);
  assert.match(css, /\.mobile-menu/);
  assert.match(read("src/components/site-header.tsx"), /Điều hướng trên di động/);
});

test("founder proof and FAQ come from verified profile data", () => {
  const page = read("src/app/page.tsx");
  const data = read("src/data/portfolio.ts");
  assert.match(page, /id="hoi-dap"/);
  assert.match(page, /FAQPage/);
  assert.match(data, /Titan Technology/);
  assert.match(data, /ISOFH/);
  assert.doesNotMatch(data, /khách hàng hài lòng|testimonial/i);
});

test("mobile menu closes on navigation and Escape", () => {
  const header = read("src/components/site-header.tsx");
  assert.match(header, /aria-expanded=\{open\}/);
  assert.match(header, /event\.key === "Escape"/);
  assert.match(header, /onClick=\{\(\) => setOpen\(false\)\}/);
  assert.doesNotMatch(header, /<details/);
});

test("contact channels and Vietnamese error page", () => {
  assert.match(read("src/config/site.ts"), /tel:\+84972828264/);
  assert.match(read("src/app/page.tsx"), /site\.phoneHref/);
  assert.match(read("src/app/not-found.tsx"), /Không tìm thấy trang/);
  assert.match(read("src/app/opengraph-image.tsx"), /Công nghệ tốt\./);
});

test("reproducible installs and no dead portfolio CSS", () => {
  assert.ok(read("package-lock.json").length > 1000);
  assert.match(read(".github/workflows/quality.yml"), /npm install/);
  const css = read("src/app/globals.css");
  assert.doesNotMatch(css, /timeline-item|art-audit|art-hospital/);
  assert.match(css, /animation-timeline: view\(\)/);
});

test("animation system is rich but motion-safe", () => {
  const css = read("src/app/globals.css");
  const page = read("src/app/page.tsx");
  const interactions = read("src/components/interactions.tsx");
  for (const token of ["kata-marquee", "kata-beam", "kata-word-light", "scroll-progress", "cursor-glow", "interpolate-size"]) {
    assert.match(css, new RegExp(token), "Missing animation: " + token);
  }
  assert.match(css, /prefers-reduced-motion: no-preference/);
  assert.match(page, /marquee-track/);
  assert.match(page, /\[0, 1, 2\]\.map\(copy => <div className="marquee-group"/);
  for (const term of ["Tự động hóa", "Tích hợp API", "Dữ liệu thời gian thực", "Mobile app", "Báo cáo"]) {
    assert.match(page, new RegExp(term), "Missing marquee term: " + term);
  }
  assert.match(css, /translateX\(-33\.333333%\)/);
  assert.match(page, /className="marquee-separator"/);
  assert.doesNotMatch(page, /Asterisk|marquee-icon/);
  assert.match(css, /kata-separator-orbit/);
  assert.match(css, /kata-separator-core/);
  assert.match(page, /data-count="10"/);
  assert.match(interactions, /prefers-reduced-motion: reduce/);
  assert.match(interactions, /pointer: fine/);
  assert.match(interactions, /IntersectionObserver/);
});

test("parallax layers and generated hero background", () => {
  const css = read("src/app/globals.css");
  const page = read("src/app/page.tsx");
  assert.match(css, /kata-parallax-far/);
  assert.match(css, /kata-parallax-near/);
  assert.match(css, /kata-parallax-x/);
  assert.match(css, /hero-bg.svg/);
  assert.match(css, /hero-bg-sm.svg/);
  assert.match(page, /parallax-word/);
  assert.doesNotMatch(css, /background-attachment:\s*fixed/);
});

test("icons come from Lucide, not hand-drawn glyphs", () => {
  const pkg = read("package.json");
  assert.match(pkg, /"lucide-react"/);
  for (const file of ["src/app/page.tsx", "src/components/site-header.tsx", "src/components/project-card.tsx"]) {
    const source = read(file);
    assert.match(source, /from "lucide-react"/, file);
    assert.doesNotMatch(source, /↗|✳|☰/, file);
  }
});

test("TTS and MCP cards use local UI screen assets with hover scroll, never mShots", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /\.art-tts\{[^}]*url\("\/images\/kata-tts-screen\.svg"\)/);
  assert.match(css, /\.art-mcp\{[^}]*url\("\/images\/kata-mcp-screen\.svg"\)/);
  assert.doesNotMatch(css, /mshots\/v1\/https%3A%2F%2Fkata-(?:tts|mcp)\.vercel\.app/);
  assert.match(read("public/images/kata-tts-screen.svg"), /KATA TTS/);
  assert.match(read("public/images/kata-mcp-screen.svg"), /Connect your Custom GPT/);
  assert.match(css, /\.project-card:hover \.art-tts[\s\S]*?kata-thumb-scroll 7s/);
  assert.match(css, /\.project-card:hover \.art-mcp[\s\S]*?kata-thumb-scroll 7s/);
});

test("intro stat counts projects participated in, not engineers led", () => {
  const page = read("src/app/page.tsx");
  assert.match(page, /data-count="18">18<\/span><span>\+<\/span>/);
  assert.match(page, /vi="DỰ ÁN" en="PROJECTS"/);
  assert.doesNotMatch(page, /KỸ SƯ TỪNG DẪN DẮT|ENGINEERS LED/);
});

test("dynamic interactive layer: estimator, faq search, live github, no duplicate explorer or remote", () => {
  const interactive = read("src/components/interactive.tsx");
  const page = read("src/app/page.tsx");
  assert.match(interactive, /Estimator/);
  // AI-coding time, not conventional: build is 0.35× the base, then
  // review overhead per scale. Default scope (6 + 1 + 2) lands at
  // 1–2 weeks MVP (super fast), 5–8 production-ready and 8–11 at
  // scale (much longer for careful code review).
  assert.match(interactive, /0\.35 \* scale\.reviewFactor/);
  assert.match(interactive, /id: "mvp"[^}]*reviewFactor: 0\.55/);
  assert.match(interactive, /id: "standard"[^}]*reviewFactor: 2,/);
  assert.match(interactive, /id: "scale"[^}]*reviewFactor: 3,/);
  assert.match(interactive, /code with AI/i);
  assert.match(interactive, /useState<string>\("saas"\)/);
  assert.match(interactive, /useState<string>\("standard"\)/);
  assert.match(interactive, /new Set\(\["auth", "dashboard"\]\)/);
  // Selections survive VI/EN morphing and remounts in the same tab.
  assert.match(interactive, /ESTIMATOR_STORAGE_KEY = "kata-estimator-selection"/);
  assert.match(interactive, /sessionStorage\.getItem\(ESTIMATOR_STORAGE_KEY\)/);
  assert.match(interactive, /sessionStorage\.setItem\(ESTIMATOR_STORAGE_KEY/);
  assert.doesNotMatch(interactive, /ProductExplorer|remote/i);
  assert.match(interactive, /FaqSearch/);
  assert.match(interactive, /aria-live="polite"/);
  // Tag groups are a configurator: measured sliding thumb for
  // single-select, icon tiles with switches for multi-select.
  assert.match(interactive, /segmented-thumb/);
  assert.match(interactive, /ResizeObserver/);
  assert.match(interactive, /feature-tile/);
  assert.match(interactive, /feature-switch/);
  assert.match(page, /api\.github\.com\/users\/katastudio8668\/repos/);
  assert.match(page, /revalidate: 3600/);
});

test("estimator brief collapses to summary chips, full brief only on open", () => {
  const interactive = read("src/components/interactive.tsx");
  const css = read("src/app/globals.css");
  // Summary chips carry type, scale and chosen-feature count in both languages.
  assert.match(interactive, /estimator-brief-chips/);
  assert.match(interactive, /L\(type\.label, type\.labelEn\)/);
  assert.match(interactive, /L\(scale\.label, scale\.labelEn\)/);
  assert.match(interactive, /\$\{chosen\.length\} \$\{L\("tính năng", chosen\.length === 1 \? "feature" : "features"\)\}/);
  // Full brief lives inside a closed-by-default details, opened by its summary.
  assert.match(interactive, /<details className="estimator-brief-details">\s*<summary>[\s\S]*?Xem brief đầy đủ[\s\S]*?View full brief[\s\S]*?<\/summary>\s*<pre className="estimator-brief">\{brief\}<\/pre>\s*<\/details>/);
  assert.doesNotMatch(interactive, /estimator-brief-details" open/);
  assert.doesNotMatch(interactive, /estimator-stack[\s\S]{0,200}<pre className="estimator-brief">/);
  // Send/copy actions keep using the same full brief text.
  assert.match(interactive, /mailto:\$\{site\.email\}/);
  assert.match(interactive, /navigator\.clipboard\.writeText\(brief\)/);
  // Chips wrap without horizontal overflow; open animation respects reduced motion.
  assert.match(css, /\.estimator-brief-chips\{[^}]*flex-wrap:wrap/);
  assert.match(css, /\.estimator-brief-details\[open\] \.estimator-brief\{animation:kata-brief-in/);
  assert.match(css, /Step 5: estimator brief[\s\S]*@media\(prefers-reduced-motion:reduce\)\{\s*\.estimator-brief-details summary svg\{transition:none\}\s*\.estimator-brief-details\[open\] \.estimator-brief\{animation:none\}/);
  assert.match(css, /html\[data-theme="light"\] \.estimator-brief-chips li/);
});

test("whole language pill toggles and stays synced on reload", () => {
  const preferences = read("src/components/preferences.tsx");
  const layout = read("src/app/layout.tsx");
  const css = read("src/app/globals.css");
  assert.match(preferences, /currentLang\(\) === "en" \? "vi" : "en"/);
  assert.match(preferences, /lang-toggle" role="group" aria-busy=\{busy\} onClick=\{choose\}/);
  assert.match(preferences, /aria-pressed=\{lang === "vi"\}/);
  assert.match(preferences, /aria-pressed=\{lang === "en"\}/);
  assert.match(preferences, /document\.documentElement\.lang = next/);
  assert.match(preferences, /document\.title = LANGUAGE_TITLES\[next\]/);
  assert.match(preferences, /addEventListener\("storage"/);
  assert.match(preferences, /addEventListener\("pageshow"/);
  assert.match(layout, /document\.title=l==='en'/);
  assert.match(layout, /addEventListener\('DOMContentLoaded',syncTitle/);
  assert.match(preferences, /requestAnimationFrame\(syncFromStorage\)/);
  assert.match(css, /\.lang-toggle \.lang-option\{[^}]*border:0;[^}]*box-shadow:none/);
  assert.match(css, /\.lang-gear\{[^}]*border:0;[^}]*box-shadow:none/);
  assert.match(css, /html\[data-lang="en"\] \.lang-gear\{transform:translateX\(calc\(100% \+ 6px\)\) rotate\(180deg\)\}/);
  assert.match(preferences, /view-transition-name", "kata-lang-gear"/);
  assert.match(css, /::view-transition-image-pair\(kata-lang-gear\)/);
});

test("Titan cards carry the supplied logo and robot stays above billing during language morph", () => {
  const data = read("src/data/portfolio.ts");
  const card = read("src/components/project-card.tsx");
  const preferences = read("src/components/preferences.tsx");
  const css = read("src/app/globals.css");
  assert.equal((data.match(/companyLogo: "\/images\/titan-logo\.svg"/g) ?? []).length, 3);
  assert.match(card, /project\.companyLogo/);
  assert.match(css, /\.company-logo\{/);
  assert.match(preferences, /view-transition-name", "kata-hero-robot"/);
  assert.match(css, /::view-transition-group\(kata-hero-robot\)\{z-index:3;animation:none\}/);
});

test("back-to-top robot crouches its legs before jumping and logos have no hover effect", () => {
  const page = read("src/app/page.tsx");
  const css = read("src/app/globals.css");
  assert.match(page, /className="to-top-robo" aria-hidden="true" \/>/);
  assert.doesNotMatch(page, /mini-robo-/);
  assert.match(css, /\.to-top-robo\{[^}]*mini-robo-jump-sprite\.svg[^}]*background-size:800% 100%[^}]*background-position:0% 100%/);
  // Crouch frames (14.2857% then deep 28.5714%) play before launch/airborne.
  assert.match(css, /@keyframes kata-mini-robo-jump\{[\s\S]*8\.1%,24%\{background-position:14\.2857%[\s\S]*24\.1%,38%\{background-position:28\.5714%[\s\S]*38\.1%,47%\{background-position:42\.8571%[\s\S]*47\.1%,60%\{background-position:57\.1429%/);
  assert.match(css, /\.to-top:hover \.to-top-robo,[^}]*animation:kata-mini-robo-jump \.92s/);
  assert.doesNotMatch(css, /\.brand:hover \.brand-mark, \.footer-logo:hover \{ transform: rotate/);
  assert.match(css, /\.brand:hover \.brand-mark,[^}]*\.company-logo\{transform:none;transition:none\}/);
});

test("ISOFH card carries supplied logo", () => {
  const data = read("src/data/portfolio.ts");
  const card = read("src/components/project-card.tsx");
  const css = read("src/app/globals.css");
  assert.equal((data.match(/companyLogo: "\/images\/isofh-logo\.svg"/g) ?? []).length, 1);
  assert.match(card, /company-logo-\$\{project\.visual\}/);
  assert.match(css, /\.company-logo-isofh\{/);
});

test("company logos occupy the robot corner and those projects have no robot", () => {
  const card = read("src/components/project-card.tsx");
  const css = read("src/app/globals.css");
  // Logo renders as a card-level corner element, not centred in the art.
  assert.match(card, /project\.companyLogo \? " project-has-company-logo"/);
  assert.ok(card.indexOf("company-logo-${project.visual}") > card.indexOf('visual === "novel"'));
  // Robots remain exclusive to Rental/NovelOS.
  assert.equal((card.match(/<CardRobot/g) ?? []).length, 2);
  assert.match(card, /visual === "rental" && <CardRobot/);
  assert.match(card, /visual === "novel" && <CardRobot/);
  // Same corner footprint as .card-robot, contained at native ratio.
  assert.match(css, /\.company-logo\{left:auto;right:14px;top:auto;bottom:14px;z-index:5;width:92px;aspect-ratio:360\/342;[^}]*background-size:contain;background-position:center;[^}]*background-origin:content-box\}/);
  assert.match(css, /\.company-logo-isofh\{width:92px;aspect-ratio:317\/295;[^}]*background-size:contain/);
  assert.match(css, /\.project-card\.project-has-company-logo \.project-info\{padding-right:118px\}/);
  // Final override: smaller 64px corner logos (56px on mobile).
  assert.match(css, /\.company-logo\{width:64px;padding:7px;border-radius:14px\}/);
  assert.match(css, /\.company-logo-isofh\{width:64px;padding:5px 6px\}/);
  assert.match(css, /@media\(max-width:760px\)\{\.company-logo\{width:56px/);
});

test("scroll performance avoids per-frame layout reads and offscreen rendering", () => {
  const css = read("src/app/globals.css");
  const interactions = read("src/components/interactions.tsx");
  assert.match(css, /main>section:not\(\.hero\)\{content-visibility:auto;contain-intrinsic-size:auto 900px\}/);
  assert.match(css, /\.cursor-glow\{[^}]*mix-blend-mode:normal[^}]*contain:strict\}/);
  assert.match(css, /\.lang-toggle,\.pref-toggle:not\(\.lang-toggle\)\{backdrop-filter:none/);
  assert.match(interactions, /CSS\.supports\("animation-timeline: view\(\)"\)/);
  assert.match(interactions, /if \(!supportsViewTimeline\)/);
  // Fallback measures once; the scroll frame itself is arithmetic only.
  const fallback = interactions.slice(interactions.indexOf("if (!supportsViewTimeline)"));
  const render = fallback.slice(fallback.indexOf("const renderScroll"), fallback.indexOf("const schedule"));
  assert.doesNotMatch(render, /querySelectorAll|getBoundingClientRect/);
});

test("project gallery grid uses named uneven areas without sibling dimming", () => {
  const css = read("src/app/globals.css");
  // NovelOS spans the former TTS+MCP row; TTS/MCP stack in NovelOS's old column.
  assert.match(css, /\.project-grid\{[^}]*grid-auto-flow:dense;[^}]*grid-template-areas:\s*"rental rental rental rental tts tts"\s*"novel novel novel novel mcp mcp"/);
  assert.match(css, /"auvenir auvenir auvenir auvenir deloitte deloitte"/);
  assert.match(css, /\.project-card:nth-child\(2\)\{grid-area:novel\}/);
  assert.match(css, /\.project-card:nth-child\(3\)\{grid-area:tts\}/);
  assert.match(css, /\.project-card:nth-child\(4\)\{grid-area:mcp\}/);
  assert.match(css, /@media\(max-width:1020px\)\{[\s\S]*?"tts tts novel novel"\s*"mcp mcp novel novel"/);
  assert.match(css, /grid-template-areas:"rental" "tts" "mcp" "novel" "isofh" "flymore" "auvenir" "deloitte" "xeleb" "makeup" "seoleo" "fourward" "nixus" "tinhvan"/);
  // Focused-tile clip morph only; neighbours never dim like disabled cards.
  assert.match(css, /\.project-linked:hover \.project-art,[\s\S]*?clip-path:inset\(12px 12px 0 12px round 24px 24px 0 0\)/);
  assert.match(css, /\.project-grid:hover \.project-card:not\(:hover\)\{filter:none !important;opacity:1\}/);
});

test("project cards use flat per-card neon hover without tilt", () => {
  const css = read("src/app/globals.css");
  const interactions = read("src/components/interactions.tsx");
  // Tilt is gone from JS entirely; cards never rotate toward the pointer.
  assert.doesNotMatch(interactions, /rotateX|rotateY|perspective\(950px\)/);
  assert.doesNotMatch(interactions, /const tilt/);
  // Same neon language as buttons: orbit runner + tube glow + underglow.
  assert.match(css, /\.project-card::before\{[^}]*conic-gradient\(from var\(--cta-angle\)[^}]*var\(--card-neon\)/);
  assert.match(css, /\.project-card:hover::before,\.project-linked:focus-visible::before\{opacity:1;animation:cta-orbit 1\.8s linear infinite\}/);
  assert.match(css, /\.project-card::after\{[^}]*radial-gradient\(ellipse at center,color-mix\(in srgb,var\(--card-neon\)/);
  assert.match(css, /\.project-card:hover,\.project-linked:focus-visible\{\s*transform:none;\s*border-color:var\(--card-neon\);/);
  // Every one of the fourteen cards owns a distinct neon colour.
  const colours = [...css.matchAll(/\.project-card:nth-child\((\d+)\)\{(?:grid-area:\w+;)?--card-neon:(#[0-9a-f]{6});/gi)]
    .map(([, , colour]) => colour.toLowerCase());
  assert.equal(colours.length, 14);
  assert.equal(new Set(colours).size, 14);
});

test("philosophy aside is visited by the single guide robo, not copy", () => {
  const page = read("src/app/page.tsx");
  const interactions = read("src/components/interactions.tsx");
  assert.doesNotMatch(page, /DraftingCompass|philosophy-mark|Đủ đơn giản|Simple enough/);
  assert.match(page, /className="philosophy-robo-scene"/);
  assert.match(page, /data-guide-anchor="philosophy"/);
  assert.doesNotMatch(page, /philosophy-robo-figure/);
  // No modular blocks: the old cubes/foundation are gone from markup and
  // CSS; the philosophy action is solving a 2x2 Rubik's cube.
  assert.doesNotMatch(page, /philosophy-block|philosophy-foundation/);
  const css = read("src/app/globals.css");
  assert.doesNotMatch(css, /philosophy-block|philosophy-foundation|kata-philosophy-blocks/);
  assert.match(css, /Philosophy Rubik 2x2/);
  assert.match(interactions, /philosophy: \{ action: "rubik", row: 2, end: 7/);
});

test("remaining sections use compact copy and spacing", () => {
  const page = read("src/app/page.tsx");
  const data = read("src/data/portfolio.ts");
  const css = read("src/app/globals.css");
  assert.match(css, /\.section-pad\{padding:clamp\(144px,15vw,228px\) 0\}/);
  assert.match(css, /\.work-section\{padding-bottom:clamp\(288px,30vw,456px\)\}/);
  assert.match(css, /\.footer-inner\{padding-bottom:calc\(78px \+ env\(safe-area-inset-bottom\)\)\}/);
  assert.match(css, /@media\(max-width:700px\)\{\s*\.work-section\{padding-bottom:252px\}/);
  // 3x in total between sections, not 3x per side stacking to 6x:
  // each side carries half of clamp(288px,30vw,456px) / 252px.
  assert.doesNotMatch(css, /\.section-pad\{padding:clamp\(288px,30vw,456px\) 0\}/);
  assert.doesNotMatch(css, /\.section-pad\{padding:252px 0\}/);
  assert.match(css, /@media\(max-width:700px\)\{\s*\.section-pad\{padding:126px 0\}/);
  // Guide robo anchors track the corrected spacing.
  assert.match(css, /\.guide-robo-anchor-heading\{top:calc\(clamp\(144px,15vw,228px\) - 70px\)\}/);
  assert.match(css, /\.contact-robo\{bottom:calc\(clamp\(144px,15vw,228px\) - 44px\)\}/);
  assert.match(css, /@media\(max-width:700px\)\{\s*\.guide-robo-anchor-heading\{top:56px\}/);
  // Unified section background: one var(--bg), no tone band / edge
  // glow; philosophy gold band is the only exception.
  assert.match(css, /html\[data-theme\] \.intro-section,html\[data-theme\] \.capabilities-section,[\s\S]*?html\[data-theme\] \.marquee,html\[data-theme\] \.footer\{\s*background:var\(--bg\);background-image:none;/);
  assert.doesNotMatch(css, /html\[data-theme\] \.philosophy-section[^}]*background:var\(--bg\)/);
  assert.match(css, /\.section-heading-main\{display:grid;grid-template-columns:minmax\(0,1\.25fr\) minmax\(240px,\.75fr\)/);
  assert.match(css, /\.capabilities-list\{grid-template-columns:repeat\(4,minmax\(0,1fr\)\);gap:18px\}/);
  assert.match(css, /\.tech-wall\{[^}]*grid-template-columns:repeat\(4,minmax\(0,1fr\)\);gap:12px/);
  assert.match(css, /\.faq-item summary\{min-height:54px;padding:13px 4px/);
  assert.doesNotMatch(page, /Hiểu đúng bài toán, thiết kế trải nghiệm/);
  assert.doesNotMatch(page, /Phạm vi rõ, tiến độ minh bạch/);
  assert.doesNotMatch(page, /Chúng tôi tập trung vào việc hiểu đúng nhu cầu kinh doanh/);
  assert.match(data, /Dashboard · báo cáo · phân quyền/);
  assert.doesNotMatch(data, /Chuyển quy trình giấy và thao tác rời rạc/);
});

test("FAQ is a search rail with numbered answer cards", () => {
  const interactive = read("src/components/interactive.tsx");
  const data = read("src/data/portfolio.ts");
  const css = read("src/app/globals.css");
  assert.match(interactive, /className="faq-layout"/);
  assert.match(interactive, /className="faq-panel"/);
  assert.match(interactive, /className="faq-topics"/);
  assert.match(interactive, /className="faq-number"/);
  assert.match(interactive, /className="faq-toggle"/);
  assert.match(interactive, /className="faq-clear"/);
  assert.match(css, /\.faq-layout\{display:grid;grid-template-columns:minmax\(250px,\.72fr\) minmax\(0,1\.65fr\)/);
  assert.match(css, /\.faq-item\[open\]\{[^}]*box-shadow:[^}]*inset 3px 0 0 var\(--accent\)/);
  assert.match(css, /\.faq-item summary\{\s*display:grid;grid-template-columns:42px minmax\(0,1fr\) 38px/);
  assert.match(data, /Bắt đầu dự án thế nào\?/);
  assert.doesNotMatch(data, /Bắt đầu một dự án với KATA Studio như thế nào\?/);
});


test("landing page cards come from the portfolio archive", () => {
  const data = read("src/data/portfolio.ts");
  const css = read("src/app/globals.css");
  for (const name of ["Xeleb Landing", "Kata Makeup", "SEOLEO", "4Ward AI", "Nixus AI"]) {
    assert.match(data, new RegExp(name.replace(" ", "\\s")));
  }
  assert.match(data, /https:\/\/xeleb-landing\.vercel\.app\//);
  assert.match(data, /https:\/\/www\.kata\.makeup\//);
  assert.match(data, /https:\/\/seoleo\.vercel\.app\//);
  assert.match(data, /https:\/\/4wardai\.vercel\.app\//);
  assert.match(data, /https:\/\/nixus\.vercel\.app\//);
  assert.match(css, /"xeleb xeleb xeleb makeup makeup makeup"\s*"seoleo seoleo fourward fourward nixus nixus"/);
  assert.match(css, /\.art-xeleb\{background-image:url\("https:\/\/thanhtai-tran\.vercel\.app\/assets\/xeleb-/);
});

test("FAQ question text never rotates diagonally", () => {
  const css = read("src/app/globals.css");
  // Must outrank the legacy `.faq-item[open] summary span` rotation.
  assert.match(css, /\.faq-item\[open\] summary>\.faq-number,\.faq-item\[open\] summary>\.faq-question\{transform:none;transition:none\}/);
  assert.match(css, /\.faq-item\[open\] summary>\.faq-toggle\{transform:rotate\(45deg\)\}/);
});

test("FAQ number stays inside its badge box", () => {
  const css = read("src/app/globals.css");
  // Legacy summary-span sizing (28px) must not leak into the 38px badge.
  assert.doesNotMatch(css, /\.faq-item summary span \{[^}]*font-size: 28px/);
  assert.doesNotMatch(css, /\.faq-item\[open ?\] summary span/);
  assert.match(css, /\.faq-item summary>\.faq-number\{[^}]*width:38px;height:38px;min-width:0;overflow:hidden;[^}]*font-size:11px;[^}]*line-height:1;letter-spacing:\.08em;text-indent:\.08em;[^}]*white-space:nowrap;/);
  assert.match(css, /\.faq-item summary>\.faq-question\{min-width:0;font-size:inherit/);
});

test("Hospital Command Center uses the supplied dashboard image", () => {
  const css = read("src/app/globals.css");
  const asset = read("public/images/hospital-command-center.svg");
  assert.match(css, /\.art-isofh\{\s*background-image:url\("\/images\/hospital-command-center\.svg"\) !important;\s*background-size:cover !important;\s*background-position:50% 50% !important;/);
  assert.match(asset, /^<svg[^>]+width="1400" height="788"[^>]*><image[^>]+href="data:image\/webp;base64,/);
  assert.ok(asset.length < 300_000, "optimized dashboard image stays under 300KB");
});

test("FlyMore uses the supplied aviation marketplace image", () => {
  const css = read("src/app/globals.css");
  const asset = read("public/images/flymore-marketplace.svg");
  assert.match(css, /\.art-flymore\{\s*background-image:url\("\/images\/flymore-marketplace\.svg"\) !important;\s*background-size:cover !important;\s*background-position:50% 45% !important;/);
  assert.match(asset, /^<svg[^>]+width="1400" height="788"[^>]*><image[^>]+href="data:image\/webp;base64,/);
  assert.ok(asset.length < 300_000, "optimized FlyMore image stays under 300KB");
});

test("banner scales with viewport height and never clips the headline", () => {
  const css = read("src/app/globals.css");
  // Hero grows past 100svh instead of fixed-height clipping under header.
  assert.match(css, /\.hero\{height:auto;min-height:100svh;max-height:none\}/);
  assert.match(css, /\.hero-inner\{height:auto;min-height:100svh\}/);
  assert.match(css, /\.hero h1\{font-size:clamp\(42px,min\(5\.9vw,8\.4svh\),88px\) !important/);
  assert.match(css, /@media\(min-width:901px\) and \(max-height:900px\)/);
  assert.match(css, /@media\(min-width:901px\) and \(max-height:660px\)/);
  assert.match(css, /@media\(max-width:900px\) and \(max-height:700px\)/);
});

test("technology section is an official brand-icon wall, not text cells", () => {
  const page = read("src/app/page.tsx");
  const data = read("src/data/portfolio.ts");
  const component = read("src/components/tech-stack.tsx");
  const css = read("src/app/globals.css");
  assert.match(page, /<TechStack \/>/);
  assert.doesNotMatch(page, /className="stack-tags"/);
  for (const slug of ["typescript", "react", "nextdotjs", "nodedotjs", "nestjs", "postgresql", "supabase", "dotnet"]) {
    assert.match(data, new RegExp(`slug: "${slug}"`));
  }
  assert.match(component, /https:\/\/cdn\.simpleicons\.org\/\$\{item\.slug\}\//);
  assert.match(component, /loading="lazy"/);
  assert.match(component, /CloudUpload/);
  assert.match(css, /\.stack-layout\{display:grid;grid-template-columns:minmax\(240px,\.72fr\) minmax\(0,1\.9fr\)/);
  assert.match(css, /\.tech-tile:hover\{[^}]*var\(--tech-color\)/);
  assert.match(css, /html\[data-theme="light"\] \.tech-brand-next\{filter:invert\(1\)/);
  assert.match(css, /@media\(max-width:620px\)\{[\s\S]*?\.tech-wall\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
});

test("desk scene stays anchored to the room floor on wide screens", () => {
  const css = read("src/app/globals.css");
  // Cover-cropped 4:3 room plate: vertical position near the plate's
  // 86% floor line keeps that line inside the hero at any aspect ratio
  // (the old 54% pushed it below the viewport when maximised).
  assert.match(css, /@media\(min-width:901px\)\{[\s\S]*?\.hero-bg\{background-position:58% 82% !important\}[\s\S]*?\.ws-scene\{right:clamp\(20px,4\.5vw,88px\);bottom:clamp\(10px,2\.2svh,24px\)\}/);
  assert.match(css, /@media\(min-width:901px\) and \(min-aspect-ratio:2\/1\)\{[\s\S]*?background-position:58% 84% !important[\s\S]*?\.ws-scene\{right:clamp\(32px,5vw,120px\);bottom:clamp\(14px,3svh,30px\)/);
  assert.match(css, /@media\(min-width:901px\) and \(min-aspect-ratio:21\/9\)\{[\s\S]*?background-position:58% 85% !important/);
  assert.match(css, /@media\(max-width:900px\) and \(min-aspect-ratio:4\/3\)\{[\s\S]*?background-position:66% 82% !important/);
});

test("Tinh Van Cac mobile app card links to Google Play with screenshot", () => {
  const data = read("src/data/portfolio.ts");
  const css = read("src/app/globals.css");
  assert.match(data, /name: "Tinh Văn Các"/);
  assert.match(data, /ANDROID · 2025/);
  assert.match(data, /https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.vouucac\.tinhvancac/);
  assert.match(data, /visual: "tinhvan"/);
  assert.match(css, /\.art-tinhvan\{background-image:url\("https:\/\/thanhtai-tran\.vercel\.app\/assets\/vouucac-/);
  assert.match(css, /"tinhvan tinhvan tinhvan tinhvan tinhvan tinhvan"/);
  assert.match(css, /"nixus nixus tinhvan tinhvan"/);
});

test("Auvenir and Deloitte use supplied audit workspace images", () => {
  const css = read("src/app/globals.css");
  for (const [visual, file, position] of [
    ["auvenir", "auvenir-audit.svg", "50% 42%"],
    ["deloitte", "deloitte-audit.svg", "50% 45%"],
  ]) {
    const asset = read(`public/images/${file}`);
    assert.match(css, new RegExp(`\\.art-${visual}\\{\\s*background-image:url\\("/images/${file}"\\) !important;\\s*background-size:cover !important;\\s*background-position:${position} !important;`));
    assert.match(asset, /^<svg[^>]+width="1199" height="675"[^>]*><image[^>]+href="data:image\/webp;base64,/);
    assert.ok(asset.length < 200_000, `${file} stays under 200KB`);
  }
});

test("content diet: headings stand alone, cards keep one short line, sections have own effects", () => {
  const page = read("src/app/page.tsx");
  const css = read("src/app/globals.css");
  const interactions = read("src/components/interactions.tsx");
  // No description paragraph repeating each section title.
  assert.doesNotMatch(page, /<SectionHeading[^>]*description=/);
  assert.doesNotMatch(page, /cap-tags/);
  // Card copy is clamped to two lines; tags stay on one row.
  assert.match(css, /\.project-info>p\{display:-webkit-box;-webkit-line-clamp:2/);
  assert.match(css, /\.project-bottom\{flex-wrap:nowrap;overflow:hidden/);
  // Per-section effects: ambient glows, spotlights, process connector.
  assert.match(css, /\.intro-section,\.estimator-section,\.journey-section,\.github-section\{\s*background-image:radial-gradient/);
  assert.match(css, /\.intro-stats>li:hover\{transform:translateY\(-4px\)/);
  assert.match(css, /\.process-grid::before\{content:"";position:absolute;top:38px/);
  assert.match(css, /\.repo-card:hover::before\{opacity:1\}/);
  assert.match(css, /\.faq-item:hover::before\{opacity:1\}/);
  assert.match(interactions, /\.intro-stats > li, \.repo-card, \.tech-tile, \.faq-item, \.estimator-result/);
  // Reduced-motion guard for the new layer.
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{\s*\.intro-stats>li,\.cap-ico,\.process-ico/);
});

test("Connect and Products sections swapped places with matching numbering and nav", () => {
  const page = read("src/app/page.tsx");
  const header = read("src/components/site-header.tsx");
  // Page order: Estimator (04) -> Connect (05) -> Philosophy (06) -> ... ->
  // FAQ (10/09) -> Products last (11/10).
  const at = (marker) => page.indexOf(marker);
  assert.ok(at('id="uoc-luong"') < at('id="lien-he"'));
  assert.ok(at('id="lien-he"') < at('id="philosophy-title"'));
  assert.ok(at('id="hoi-dap"') < at('id="san-pham"'));
  assert.ok(at('id="san-pham"') < at("</main>"));
  assert.match(page, /contact-eyebrow"><span className="live-dot" \/> 05 \/ <T vi="KẾT NỐI"/);
  assert.match(page, /<em><T vi="Liên hệ mình tư vấn\." en="Request a consultation\." \/><\/em>/);
  assert.doesNotMatch(page, /Cùng giải nhé\.|Let’s solve it\./);
  assert.match(page, /<SectionHeading id="products-title" index=\{repos\.length > 0 \? "11" : "10"\}/);
  // Desktop nav lists Products last (after FAQ); Connect stays the CTA.
  const navAt = (href) => header.indexOf(`href: "${href}"`);
  assert.ok(navAt("#dich-vu") < navAt("#quy-trinh"));
  assert.ok(navAt("#hoi-dap") < navAt("#san-pham"));
  assert.match(header, /className="header-cta" href="#lien-he"/);
  // Mobile menu lists Connect inline at its page position, Products last.
  assert.match(header, /const mobileLinks = \[\s*links\[0\],\s*links\[1\],\s*\{ href: "#lien-he", label: "Kết nối", labelEn: "Connect" \},\s*links\[2\],\s*links\[3\],\s*links\[4\],\s*\];/);
  assert.match(header, /mobileLinks\.map/);
});

test("Connect text sits on the right side of the page on desktop", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /@media\(min-width:701px\)\{\s*\.contact-inner\{text-align:right\}\s*\.contact-eyebrow\{justify-content:flex-end\}\s*\.contact-actions,\.contact-direct\{justify-content:flex-end\}\s*\.parallax-word-contact\{right:auto;left:-1%\}/);
});

test("Connect robo slots the final puzzle piece on scroll into view", () => {
  const page = read("src/app/page.tsx");
  const css = read("src/app/globals.css");
  // Scene sits left of the right-aligned Connect copy, decorative only.
  assert.match(page, /<div className="contact-robo" aria-hidden="true">/);
  assert.ok(page.indexOf("contact-robo") < page.indexOf("contact-inner"));
  assert.match(page, /contact-puzzle-final/);
  assert.match(page, /contact-robo-beam/);
  assert.match(css, /\.contact-robo\{position:absolute;left:max\(20px,3\.5vw\);bottom:34px/);
  // No per-section robo figure: the single guide robo jumps to this anchor
  // and plays the solve-the-puzzle sprite row on landing.
  assert.match(page, /data-guide-anchor="contact"/);
  assert.doesNotMatch(page, /contact-robo-figure/);
  assert.match(css, /guide-robo-sprite-b/);
  assert.match(css, /\.contact-puzzle-final\{animation:kata-contact-piece linear both;animation-timeline:view\(\);animation-range:entry 25% entry 85%\}/);
  assert.match(css, /@keyframes kata-contact-piece\{0%\{opacity:0;transform:translate\(-128px,96px\) rotate\(-16deg\)/);
  assert.match(css, /\.contact-robo-beam\{animation:kata-contact-beam linear both;animation-timeline:view\(\)/);
  // Mobile drops the scene; reduced motion keeps the composed final state.
  assert.match(css, /@media\(max-width:860px\)\{\.contact-robo\{display:none\}\}/);
});

test("exactly one guide robo jumps between sections with action sprites", () => {
  const page = read("src/app/page.tsx");
  const css = read("src/app/globals.css");
  const interactions = read("src/components/interactions.tsx");
  assert.equal((page.match(/className="guide-robo"/g) || []).length, 1);
  assert.equal((page.match(/data-guide-anchor=/g) || []).length, 10);
  assert.match(page, /guide-robo-actions-sprite\.svg/);
  assert.match(css, /\.guide-robo-sprite\{[^}]*width:800%;height:1100%/);
  assert.match(interactions, /data-guide-anchor/);
  assert.match(page, /className="guide-ladder"/);
  for (const anchor of ["about", "solutions", "estimator", "contact", "philosophy", "process", "technology", "github", "faq", "products"]) {
    assert.match(page, new RegExp(`data-guide-anchor="${anchor}"`));
  }
  // One dedicated sprite row per section, matched to its content:
  // no action row is shared between two sections.
  const sectionRows = {
    about: ["timeline", 5], solutions: ["gateway", 6], estimator: ["estimate", 7],
    contact: ["solve", 1], philosophy: ["rubik", 2], github: ["branch", 8],
    faq: ["answer", 9], products: ["showcase", 10],
  };
  for (const [section, [action, row]] of Object.entries(sectionRows)) {
    assert.match(interactions, new RegExp(`${section}: \\{ action: "${action}", row: ${row},`));
  }
  assert.equal(new Set(Object.values(sectionRows).map(([, row]) => row)).size, 8);
  // Transition path: one document-space parabola, constant size, no
  // seam lane / shrink / clip (that version jumped chaotically), with
  // overlap hysteresis so the target cannot flip-flop between sections.
  assert.doesNotMatch(interactions, /seamY|laneScale|clipPath/);
  assert.match(interactions, /best\.overlap > \(mine\?\.overlap \?\? 0\) \+ 90/);
  assert.match(interactions, /Math\.pow\(Math\.sin\(air \* Math\.PI\), 1\.5\)/);
  assert.doesNotMatch(css, /\.guide-robo\[data-state="jumping"\]\{z-index:1\}/);
  // Smooth sprite timing: dual-layer crossfade interpolation between
  // frames, never steps() frame cuts.
  assert.equal((page.match(/guide-robo-sprite-[ab]/g) || []).length, 2);
  assert.match(interactions, /const playSprite = \(row: number, duration: number/);
  assert.match(interactions, /smooth\(blendRaw\)/);
  // Frames move by GPU transform on the strip, never background-position
  // repaint + drop-shadow (dropped frames read as frame jumping).
  assert.doesNotMatch(css, /\.guide-robo-sprite\{[^}]*background-image/);
  assert.doesNotMatch(css, /\.guide-robo-sprite\{[^}]*drop-shadow/);
  assert.match(interactions, /translate3d\(\$\{-frame \/ 8 \* 100\}%, \$\{-row \/ 11 \* 100\}%/);
  // Facing follows travel direction, mirrored smoothly through scaleX 0.
  assert.match(interactions, /const facingTarget = dx > 24 \? -1 : 1/);
  // Guide speed matches scroll speed via tracked scroll velocity.
  assert.match(interactions, /scrollVelocity = scrollVelocity \* \.65 \+ \(dy \/ dt\) \* \.35/);
  assert.match(interactions, /const speedFactor = Math\.max\(\.68, Math\.min\(2\.2, \.68 \+ scrollVelocity \* \.62\)\)/);
  assert.match(interactions, /progress = Math\.min\(1, progress \+ dt \/ duration \* speedFactor\)/);
  // Process companion card: robo climbs down aligned to the top border
  // (no parabola), sits with legs inside, climbs back up to leave.
  assert.match(page, /process-card-companion/);
  assert.match(page, /data-guide-anchor="process"/);
  assert.match(css, /\.guide-robo-anchor-process\{right:8px;top:-97px;width:160px;height:167px\}/);
  assert.match(page, /data-guide-anchor="technology"/);
  assert.match(css, /\.guide-robo-anchor-technology\{right:18px;top:-97px;width:160px;height:167px\}/);
  assert.match(css, /\.guide-ladder\{position:fixed;left:0;top:0;z-index:54/);
  assert.match(interactions, /const ladderIds = new Set\(\["process", "technology"\]\)/);
  assert.match(interactions, /Drop the ladder down to the seat border/);
  assert.match(interactions, /Climb down the ladder into the seat/);
  assert.match(interactions, /Store the ladder, morphing into the seated greeting pose/);
  assert.match(interactions, /Set the ladder again while still seated/);
  assert.match(interactions, /Climb up the ladder, rung by rung/);
  assert.match(interactions, /renderPose\(4, raw \* 7\)/);
  assert.match(interactions, /renderPose\(4, 7 - raw \* 7\)/);
  assert.match(interactions, /guide\.dataset\.action = id === "process" \? "sit" : id/);
  // Seated greeting happens once, then the wave pose is held still:
  // climb stops on the seated smile (frame 4), one wave to frame 5,
  // finite rAF, and no idle oscillation back through the wave frame.
  assert.match(interactions, /let greetedId: string \| null = null/);
  assert.match(interactions, /if \(reduced \|\| greetedId === id\)/);
  assert.match(interactions, /setFrame\(3, finalFrame\)/);
  assert.doesNotMatch(interactions, /const swing = 4 \+ Math\.sin/);
  assert.doesNotMatch(css, /leg-swing idle/);
  assert.doesNotMatch(css, /steps\(7,jump-none\)/);
  assert.match(css, /\.guide-robo\{[^}]*z-index:55[^}]*transform-origin:50% 100%\}/);
  assert.match(css, /\.guide-robo-anchor-philosophy\{left:38px;bottom:18px;width:288px;height:300px\}/);
  assert.doesNotMatch(css, /data-facing/);
});

test("mini card robots only cycle human and egg, never fly to the logo or stick", () => {
  const robot = read("src/components/card-robot.tsx");
  const css = read("src/app/globals.css");
  // Exactly two forms: no logo trip, no hidden state.
  assert.match(robot, /type State = "idle" \| "curl" \| "egg" \| "unroll";/);
  assert.doesNotMatch(robot, /toLogo|fromLogo|"hidden"/);
  assert.doesNotMatch(css, /\.card-robot-(toLogo|fromLogo|hidden)/);
  assert.doesNotMatch(css, /kata-card-robot-out/);
  // Deterministic cycle with bounded holds: idle always curls and egg
  // always unrolls (no random self-loop that can park it in one pose).
  assert.doesNotMatch(robot, /Math\.random/);
  assert.match(robot, /setTimeout\(\(\) => setState\("curl"\), held \? 120 : 2800\)/);
  assert.match(robot, /setTimeout\(\(\) => setState\("unroll"\), 2200\)/);
  assert.match(robot, /setState\(state === "curl" \? "egg" : "idle"\)/);
  // Hover is heard on the card (the robot is pointer-events:none, so
  // handlers on the robot itself never fired and it looked stuck).
  assert.match(robot, /closest\("\.project-card"\)/);
  assert.match(robot, /card\.addEventListener\("mouseenter", on\)/);
  assert.match(robot, /card\.addEventListener\("mouseleave", off\)/);
  assert.doesNotMatch(robot, /onMouseEnter|onMouseLeave/);
  // Reduced motion: static human form, no bob.
  assert.match(robot, /prefers-reduced-motion: reduce/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{ \.card-robot-sprite \{ animation: none; \} \}/);
});

test("visual-first density pass keeps visible copy short", () => {
  const page = read("src/app/page.tsx");
  const data = read("src/data/portfolio.ts");
  const interactive = read("src/components/interactive.tsx");
  const card = read("src/components/project-card.tsx");
  const css = read("src/app/globals.css");
  assert.match(page, /className="intro-flow"/);
  assert.match(page, /<SolutionVisual index=\{index\} \/>/);
  assert.match(read("src/components/solution-visual.tsx"), /cap-visual cap-visual-/);
  assert.match(page, /className="process-track"/);
  assert.doesNotMatch(page, /10\+ năm kinh nghiệm|Liên kết mở trong tab mới|Xem sản phẩm/);
  assert.doesNotMatch(interactive, /estimator-stack|Bạn đang băn khoăn|What do you need to know/);
  assert.match(card, /project\.stack\.slice\(0, 2\)/);
  assert.match(css, /\.intro-flow\{display:grid/);
  assert.match(css, /\.cap-visual\{position:relative/);
  assert.match(css, /\.process-track\{position:relative/);
  assert.match(css, /\.section-pad\{padding:clamp\(144px,15vw,228px\) 0\}/);
  assert.match(css, /\.section-heading\{margin-bottom:clamp\(40px,4\.8vw,64px\)\}/);
  for (const project of data.split("export const capabilities")[0].matchAll(/description: "([^"]+)"/g)) {
    assert.ok(project[1].split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length <= 8, project[1]);
  }
});

test("anchor nav measures real heights, hero sentence has a verb, estimator text keeps spaces", () => {
  const page = read("src/app/page.tsx");
  const interactive = read("src/components/interactive.tsx");
  const interactions = read("src/components/interactions.tsx");
  const css = read("src/app/globals.css");
  // content-visibility estimates must not decide where a nav jump lands.
  assert.match(interactions, /classList\.add\("anchor-nav"\)/);
  assert.match(interactions, /void document\.body\.offsetHeight/);
  assert.match(interactions, /target\.scrollIntoView\(\{ behavior: reduced \? "auto" : "smooth", block: "start" \}\)/);
  assert.match(css, /html\.anchor-nav main>section:not\(\.hero\)\{content-visibility:visible\}/);
  assert.match(page, /vi="xây phần mềm · số hóa · AI ứng dụng\." en="builds software · digitization · applied AI\."/);
  assert.match(interactive, /\$\{low\}–\$\{high\} /);
});

test("production clone guard deters copying while AI content stays readable", () => {
  const guard = read("src/components/clone-guard.tsx");
  const layout = read("src/app/layout.tsx");
  const css = read("src/app/globals.css");
  const config = read("next.config.ts");
  const robots = read("src/app/robots.ts");
  const llms = read("public/llms.txt");
  const ai = read("public/ai.txt");
  const contentJson = read("src/app/content.json/route.ts");
  // Production only: development is never obstructed.
  assert.match(guard, /process\.env\.NODE_ENV === "production"/);
  assert.match(layout, /<CloneGuard \/>/);
  assert.match(layout, /data-clone-guard=\{process\.env\.NODE_ENV === "production"/);
  // DevTools / view-source / save / print / screenshot deterrents.
  for (const token of ["F12", "PrintScreen", "contextmenu", "dragstart"]) {
    assert.ok(guard.includes(token) || css.includes(token), token);
  }
  // Right-click Inspect route closed outside form fields.
  assert.match(guard, /closest\("input, textarea, select/);
  assert.ok(!guard.includes("data-allow-context"));
  // Silent for normal visitors: no popup/overlay/blur/watermark.
  // The single exception is the lockdown notice, reachable only
  // after DevTools was opened AND breakpoints deactivated
  // (debugger loop bypassed).
  for (const banned of ["clone-shield", "alertdialog", "cloneBlur", "data-clone-blur", "clone-watermark"]) {
    assert.ok(!guard.includes(banned) && !css.includes(banned), banned);
  }
  assert.match(guard, /^\s*debugger;/m);
  assert.match(guard, /setInterval\(watchdog, 1000\)/);
  assert.match(guard, /instantProbes >= 3/);
  assert.match(guard, /document\.body\.replaceChildren\(notice\)/);
  assert.match(guard, /clone-lockdown-notice/);
  assert.match(guard, /đóng DevTools \(F12\) rồi tải lại/);
  assert.match(css, /\.clone-lockdown-card\{/);
  assert.match(css, /@media print/);
  // No source maps, no console noise, framing/hotlink hardening.
  assert.match(config, /productionBrowserSourceMaps: false/);
  assert.match(config, /removeConsole/);
  assert.match(config, /frame-ancestors 'none'/);
  assert.match(config, /noindex, noimageindex/);
  // AI/search may read text; training crawlers are asked to stay out.
  for (const bot of ["OAI-SearchBot", "ChatGPT-User", "Claude-User", "PerplexityBot"]) {
    assert.ok(robots.includes(bot), bot);
  }
  for (const bot of ["GPTBot", "Google-Extended", "CCBot", "ClaudeBot"]) {
    assert.ok(robots.includes(bot), bot);
  }
  assert.match(llms, /AI reading policy/);
  assert.match(llms, /không cần chụp màn hình giao diện/);
  assert.match(ai, /NOT ALLOWED/);
  assert.match(layout, /\/llms\.txt/);
  // Bots get structured JSON content instead of the UI.
  assert.match(layout, /"application\/json": \[\{ url: "\/content\.json"/);
  assert.match(contentJson, /aiGuidance/);
  assert.match(contentJson, /thay vì chụp màn hình hoặc dựng lại giao diện/);
  assert.match(contentJson, /projects: projects\.map/);
  assert.match(llms, /content\.json/);
  assert.match(ai, /content\.json/);
  assert.match(config, /source: "\/content\.json"/);
});

test("solution cards use polished miniature UI scenes and icon medallions", () => {
  const page = read("src/app/page.tsx");
  const data = read("src/data/portfolio.ts");
  const visual = read("src/components/solution-visual.tsx");
  const css = read("src/app/globals.css");
  assert.match(page, /<SolutionVisual index=\{index\} \/>/);
  assert.match(page, /cap-ico cap-ico-\$\{index \+ 1\}/);
  for (const scene of ["sv-window", "sv-dashboard", "sv-ai", "sv-arch"]) {
    assert.ok(visual.includes(scene), scene);
  }
  for (const icon of ["Rocket", "BarChart3", "Bot", "KeyRound", "CreditCard", "Boxes", "Database"]) {
    assert.ok(visual.includes(icon), icon);
  }
  // Architecture names modular feature blocks and the separately
  // split Auth / Payment Center microservices.
  assert.match(data, /Modular theo khối tính năng · microservice tách Auth, Payment Center/);
  assert.match(data, /Modular feature blocks · microservices split Auth and Payment Center/);
  for (const label of ["GATEWAY", "AUTH", "PAYMENT", "CORE", "DATA"]) {
    assert.ok(visual.includes(`<em>${label}</em>`), label);
  }
  assert.match(css, /\.capability:nth-child\(2\)\{--cap-accent:#5eead4\}/);
  assert.match(css, /\.sv-services\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /\.sv-shine\{/);
  assert.match(css, /kata-sv-grow/);
  // The crude bar-only placeholder markup is gone from the page.
  assert.doesNotMatch(page, /cap-visual cap-visual-\$\{index \+ 1\}[^>]*><i \/>/);
});

test("AOS-style entrances are native CSS only, with no AOS package or script", () => {
  const css = read("src/app/globals.css");
  const pkg = JSON.parse(read("package.json"));
  const sources = [
    read("src/app/page.tsx"),
    read("src/components/section-heading.tsx"),
    read("src/components/project-card.tsx"),
    read("src/components/tech-stack.tsx"),
    read("src/components/interactive.tsx"),
  ].join("\n");
  const interactions = read("src/components/interactions.tsx");

  assert.equal(pkg.dependencies.aos, undefined);
  assert.equal(pkg.devDependencies.aos, undefined);
  assert.doesNotMatch(sources + css, /unpkg\.com\/aos|from ["']aos["']|AOS\.init/);
  // Trigger: one-shot IntersectionObserver in Interactions, initial
  // poses only under html classes it adds (no-JS/reduced-motion see
  // final content), already-passed elements settle immediately.
  assert.match(interactions, /querySelectorAll<HTMLElement>\("\[data-kata-aos\]"\)/);
  assert.match(interactions, /kata-aos-init/);
  assert.match(interactions, /kata-aos-ready/);
  assert.match(interactions, /entry\.isIntersecting \|\| entry\.boundingClientRect\.bottom < 0/);
  assert.match(interactions, /classList\.add\("kata-aos-in"\);\s*io\.unobserve\(el\)/);
  const aosBlock = css.slice(css.indexOf("/* AOS-style scroll entrances"));
  assert.match(aosBlock, /html\.kata-aos-ready \[data-kata-aos\]\{[\s\S]*?transition:opacity \.9s/);
  assert.match(aosBlock, /html\.kata-aos-ready \[data-kata-aos\]\.kata-aos-in\{opacity:1;translate:0 0;scale:1;rotate:y 0deg\}/);
  // The old scroll-scrubbed view() entrances were barely visible.
  assert.doesNotMatch(aosBlock, /animation-timeline:view\(\)|animation-range:entry/);
  for (const variant of [
    "fade-up", "fade-down", "fade-right", "fade-left",
    "fade-up-right", "fade-up-left", "fade-down-right", "fade-down-left",
    "flip-left", "flip-right", "flip-up", "flip-down",
    "zoom-in", "zoom-in-up", "zoom-in-down", "zoom-in-right", "zoom-in-left",
    "zoom-out", "zoom-out-up", "zoom-out-down", "zoom-out-right", "zoom-out-left",
  ]) {
    assert.match(aosBlock, new RegExp(`html\\.kata-aos-ready \\[data-kata-aos="${variant}"\\]`), variant);
  }
  for (const used of ["fade-right", "fade-left", "flip-left", "flip-up", "zoom-in", "zoom-in-up", "zoom-out-up"]) {
    assert.match(sources, new RegExp(used), "unused entrance: " + used);
  }
  assert.doesNotMatch(aosBlock, /will-change|filter:|box-shadow:|backdrop-filter/);
  assert.match(aosBlock, /@media\(prefers-reduced-motion:reduce\)\{\s*html\.kata-aos-init \[data-kata-aos\]/);
  assert.match(aosBlock, /@media\(max-width:700px\)\{\s*\[data-kata-aos\]\{--kata-aos-distance:26px;--kata-aos-flip:52deg/);
  // Large product cards: no stagger and a brighter starting opacity, so
  // an on-screen card (Hospital Command Center) never reads as a dark
  // overlay while its entrance runs.
  assert.match(aosBlock, /\.project-card\[data-kata-aos\]\{--kata-aos-delay:0ms;--kata-aos-opacity:\.8\}/);
  // Contrast floor: pre-entry opacity must stay AA when axe blends
  // below-fold text by opacity (philosophy/products headings failed
  // at .38); never drop back to a deep fade.
  assert.match(aosBlock, /--kata-aos-opacity:\.8;/);
  assert.match(aosBlock, /\.section-heading\[data-kata-aos\][^{]*\{--kata-aos-opacity:\.92\}/);
  assert.doesNotMatch(aosBlock, /--kata-aos-opacity:\.(14|38|52)\b/);
  assert.doesNotMatch(aosBlock, /\.project-card\[data-kata-aos\]:nth-child/);
});

test("PageSpeed pass: guide sprite deferred, mobile room, aria and contrast fixes", () => {
  const page = read("src/app/page.tsx");
  const layout = read("src/app/layout.tsx");
  const css = read("src/app/globals.css");
  const interactions = read("src/components/interactions.tsx");
  const interactive = read("src/components/interactive.tsx");
  const preferences = read("src/components/preferences.tsx");
  const config = read("next.config.ts");

  // Hidden guide sheet stays out of the LCP critical path.
  assert.match(page, /guide-robo-sprite-a" data-src="\/images\/guide-robo-actions-sprite\.svg"/);
  assert.doesNotMatch(page, /guide-robo-sprite-[ab]" src=/);
  assert.match(interactions, /ensureGuideSprite/);
  assert.match(interactions, /requestIdleCallback/);
  // Mobile room variant + priority discipline: a real <picture> picks
  // the 1024w mobile plate or 1600w desktop plate by viewport, the
  // pre-paint preload fetches the same variant, and the legacy CSS
  // background layer is neutralised so nothing downloads twice.
  const heroRoom = read("src/components/hero-room.tsx");
  assert.match(page, /<HeroRoom \/>/);
  assert.match(heroRoom, /<picture className="hero-bg"/);
  assert.match(heroRoom, /media="\(max-width: 700px\)"[\s\S]*?-mobile\.svg 1024w/);
  assert.match(heroRoom, /media="\(min-width: 701px\)"[\s\S]*?\.svg 1600w/);
  assert.match(heroRoom, /srcSet=\{`\/images\/\$\{plate\}-mobile\.svg 1024w, \/images\/\$\{plate\}\.svg 1600w`\}/);
  assert.match(heroRoom, /fetchPriority="high"/);
  assert.match(preferences, /export function useTheme/);
  assert.match(layout, /room-night-mobile\.svg/);
  assert.match(layout, /robot-anime-turn-sprite\.svg" fetchPriority="low"/);
  assert.match(css, /\.hero-bg\{display:block;background-image:none !important\}/);
  assert.match(css, /\.hero-bg-img\{[^}]*object-fit:cover;object-position:58% 54%\}/);
  assert.match(css, /@media\(min-width:901px\)\{\s*\.hero-bg-img\{object-position:58% 82%\}/);
  assert.match(config, /stale-while-revalidate=604800/);
  // Accessibility: no focusable inside aria-hidden, named group,
  // label/content match, radio keyboard support, contrast overrides.
  assert.doesNotMatch(page, /hero-atmosphere" aria-hidden="true"/);
  assert.match(interactive, /className="faq-topics" role="group"/);
  assert.match(interactive, /ArrowRight/);
  assert.match(preferences, /VI — Tiếng Việt/);
  assert.match(preferences, /EN — English/);
  assert.match(css, /--muted:#aeb8c4/);
  assert.match(css, /html\[data-theme\] \.philosophy-section \.section-index\{color:#26331b\}/);
  assert.match(css, /button:focus-visible,input:focus-visible/);
  assert.match(read("docs/pagespeed-tradeoffs.md"), /Các đánh đổi — CHƯA áp dụng/);
});
