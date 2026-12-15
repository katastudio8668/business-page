import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const read = (file) => readFileSync(new URL("../"+file,import.meta.url),"utf8");
test("critical sections",()=>{const page=read("src/app/page.tsx");for(const id of ["about","work","expertise","journey","contact"])assert.ok(page.includes('id="'+id+'"'));});
test("external link security",()=>{assert.ok(read("src/components/project-card.tsx").includes('rel="noopener noreferrer"'));});
test("SEO routes",()=>{for(const file of ["src/app/layout.tsx","src/app/robots.ts","src/app/sitemap.ts","public/llms.txt"])assert.ok(read(file).length>100);});
test("accessibility",()=>{assert.ok(read("src/app/globals.css").includes("prefers-reduced-motion"));assert.ok(read("src/app/globals.css").includes("focus-visible"));assert.ok(read("src/app/page.tsx").includes("skip-link"));});
