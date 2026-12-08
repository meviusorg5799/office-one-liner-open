import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun bounty u-anhtan7d123-the-office-one-liner-open-0f603e8f:
// "The Office One-Liner Open". Copies the entry text (entry.txt, kept beside
// this script) to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR when set.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
