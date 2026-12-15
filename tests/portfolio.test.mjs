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

test("product listing excludes KATA TTS", () => {
  const products = read("src/data/portfolio.ts");
  const llms = read("public/llms.txt");
  assert.doesNotMatch(products, /KATA TTS|kata-tts\.vercel\.app/);
  assert.doesNotMatch(llms, /KATA TTS|kata-tts\.vercel\.app/);
  assert.match(products, /number: "03", name: "KATA MCP"/);
});
