import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// One definite call for 21:00 WIB 5 Dec 2026, with the case that fixes it:
// the crash low, the bounce level that held, and the close being reclaimed.
const entry =
  "BTC/USD $45,500 by 21:00 WIB 5 Dec. After the -15.8% crash to $42,000, BTC bounced to $44,049 and held above $43,060; buyers are reclaiming yesterday's $45,500 close into the US session. Void if it loses $43,000.";

// Gate check up front: the sealed scorer only accepts 1-280 characters.
// Fail loudly here instead of shipping an invalid entry file.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry is ${charCount} characters, outside the 1-280 gate`);
}

// Resolve the output directory to an absolute path so a relative
// MAKEFUN_OUTPUT_DIR cannot land the file somewhere unexpected.
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the call above, with no added newline or truncation.
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error(`wrote ${outPath} but its contents do not match the entry`);
}
