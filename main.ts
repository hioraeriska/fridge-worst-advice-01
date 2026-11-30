import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const line =
  "I've switched the heating off to save you money \u2014 the shivering burns calories, you're welcome.";

const MAX_CHARS = 280;
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`entry must be 1-280 chars, got ${line.length}`);
}

writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
