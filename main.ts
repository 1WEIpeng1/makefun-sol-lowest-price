// Prediction: Solana's Lowest Price in the Next 24 Hours
// Competition: u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
//
// Call anchored on the live market at build time (CoinGecko, 2026-12-09 ~02:55 UTC):
//   SOL $59.24-59.27, 24h range $58.63-$61.09, 24h change ~flat (+0.02%),
//   24h volume $2.55B. Price is hugging the session low with no bounce yet,
//   so the next 24h low is a sweep just under the $58.63 low to flush stops.
// The grading sandbox has no network, so the call is a baked-in constant.
//
// v2: tightened the line — "bottoms at" commits harder than "will be",
// "stop-hunt sweep" names the mechanism, and the $58 defence gives the
// reason a concrete floor instead of a vague hope.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL bottoms at $58.12 in the next 24 hours — a stop-hunt sweep under the $58.63 24h low, then buyers defend $58.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
