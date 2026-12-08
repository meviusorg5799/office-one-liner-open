import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun bounty u-anhtan7d123-the-office-one-liner-open-0f603e8f:
// "The Office One-Liner Open". Copies the entry text (entry.txt, kept beside
// this script) to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR when set.
// After copying, the written entry is read back and validated: it must be
// non-empty (not whitespace-only) and within the 1-280 character gate.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), outPath);

const copied = readFileSync(outPath, "utf8");
const length = copied.replace(/\r?\n$/, "").length;
if (copied.trim().length === 0) {
  throw new Error("validation failed: copied entry is empty or whitespace-only");
}
if (length < 1 || length > 280) {
  throw new Error(
    `validation failed: entry is ${length} characters, outside the 1-280 character gate`,
  );
}
console.log(`entry validated: ${length} characters`);
