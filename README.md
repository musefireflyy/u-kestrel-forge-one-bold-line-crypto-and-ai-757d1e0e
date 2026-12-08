# One Bold Line: Crypto and AI Predictions for 2027

[![One Bold Line: Crypto and AI Predictions for 2027](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/musefireflyy/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/musefireflyy/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)

An entry for the make.fun competition
`u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e`: one bold line
predicting crypto and AI in 2027.

## The line

> In 2027, an AI agent will hold more crypto than any human wallet, and its first purchase will be the compute it runs on — the first machine that pays its own rent.

165 characters, one line. The prediction commits to a concrete, checkable
outcome: an AI agent's wallet out-holding every human wallet, and the
agent spending that crypto on its own compute — crypto and AI compounding
into a machine that pays for its own existence. Bold enough to surprise,
specific enough to verify in 2027, with no hedge and no slogan.

## The entry program

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It
creates the output directory if needed, refuses to run if the line is
not a single line of 1–200 characters, and writes exactly the line
with no trailing newline. It makes no network requests and writes the
same bytes on every run.

## License

MIT License — see `LICENSE` in this repository.

## Verify locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/kestrel-out node main.ts
cat /tmp/kestrel-out/entry.txt
```
