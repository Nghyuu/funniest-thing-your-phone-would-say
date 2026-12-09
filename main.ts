// The funniest thing a phone would say, in the phone's own voice.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt, no trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Keep a reference to this module's own path; all output still goes only
// to $MAKEFUN_OUTPUT_DIR, never to a path derived from the working directory.
void fileURLToPath(import.meta.url);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "You dropped me in the toilet once and still trust me with your banking — honestly, I respect the confidence.";

// The competition gate: 1 to 200 characters of real text.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
