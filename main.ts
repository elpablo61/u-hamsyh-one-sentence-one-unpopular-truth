import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one unpopular truth — fixed text, byte-identical on every run.
// Written with no abbreviation periods, so the line carries exactly one
// sentence-terminating period: the one at the very end.
const ENTRY =
  "At 2:14 in the morning, you are not awake because the day was too short; you are awake because the quiet is the only hour nobody wants anything from you.";

// Self-check against the gate before writing: 1-200 chars, not whitespace-only,
// exactly one sentence (a single terminal period, nothing else that ends one).
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  (ENTRY.match(/\./g) ?? []).length !== 1 ||
  !ENTRY.endsWith(".")
) {
  throw new Error("entry fails the gate: must be one sentence of 1-200 chars");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
