import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC/USD $45,500 by 21:00 WIB 5 Dec. After the -15.8% crash to $42,000, BTC bounced to $44,049 and held above $43,060; buyers are reclaiming yesterday's $45,500 close into the US session. Void if it loses $43,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
