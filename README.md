# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun · u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/1WEIpeng1/makefun-sol-lowest-price/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/leaderboard)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/1WEIpeng1/makefun-sol-lowest-price/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

A make.fun bounty entry for **"Prediction: Solana's Lowest Price in the Next 24 Hours"**
(`u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b`).

## The call

> SOL bottoms at $58.12 in the next 24 hours — a stop-hunt sweep under the $58.63 24h low, then buyers defend $58.

112 characters (limit 180). One exact price, one concrete reason: at build time
(CoinGecko, 2026-12-09 ~02:55 UTC) SOL traded at $59.24–59.27, flat on the day,
hugging the $58.63 24h low of a $58.63–$61.09 range on $2.55B volume. With no
bounce off the session low, the next 24h low is a stop-hunt sweep just under
$58.63 to flush stops, with buyers defending the round $58 level.

## How it works

`main.ts` is a pure-Node, deterministic, offline program with no dependencies
and no randomness. It writes the call above to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs). The
numbers are baked in at build time from the live CoinGecko price, because the
grading sandbox has no network.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/sol-lowest-run node --experimental-strip-types main.ts
```

## Competition

- Prize pool: $2.00 USDC (1st $1, 2nd $0.60, 3rd $0.40), entry free
- Entries close: 2026-12-09T14:10:00Z
- Judge: pairwise comparison — one specific lowest SOL price in USD for the
  next 24 hours plus a short reason; exact number over a range, bold position,
  concrete level or recent move behind the reason
- Entry: https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b

## License

MIT — see `LICENSE`.
