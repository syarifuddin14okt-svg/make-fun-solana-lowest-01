// Prediction: Solana's Lowest Price in the Next 24 Hours
// Node 22 / TypeScript entry: writes one short prediction line to entry.txt.
// Revision: initial draft held above the day low at $58.91; revised to a
// bolder break below $58.58 — with BTC whipsawing and SOL down 31% on the
// month, one more liquidation sweep looks likelier than a clean hold, so
// the call now names the sweep, the $57.50 shelf, and the reclaim.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;

const line =
  "$57.84 — BTC's violent round trip isn't done: a second liquidation sweep breaks $58.58 before dip buyers defend the $57.50 shelf and reclaim $59.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry line is empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length > LIMIT) {
    throw new Error(`entry is ${text.length} chars, limit is ${LIMIT}`);
  }
  if (!/\$\d+\.\d{2}/.test(text)) {
    throw new Error("entry must contain a specific USD price");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars`);
console.log(line);
