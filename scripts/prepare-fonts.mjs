import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const encoded = JSON.parse(readFileSync(join(root, "src/fonts/fonts.b64.json"), "utf8"));
const outputDir = join(root, "src/fonts");

mkdirSync(outputDir, { recursive: true });

for (const [filename, base64] of Object.entries(encoded)) {
  if (!/^[a-z0-9-]+\.woff2$/.test(filename)) {
    throw new Error(`Unsafe font filename: ${filename}`);
  }
  const bytes = Buffer.from(base64, "base64");
  if (bytes.subarray(0, 4).toString("ascii") !== "wOF2") {
    throw new Error(`Invalid WOFF2 font: ${filename}`);
  }
  writeFileSync(join(outputDir, filename), bytes);
}

console.log(`Prepared ${Object.keys(encoded).length} self-hosted fonts.`);
