# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/hiepbui91/boost-x-daily-20261209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/hiepbui91/boost-x-daily-20261209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for the make.fun bounty
[`boost-x-daily-20261209-2000`](https://make.fun/bounty/boost-x-daily-20261209-2000)
— up to 4 posts of our own on X, each quoting or replying directly to a
different recent post of [@makefunai](https://x.com/makefunai), handed in as
a list. The top 50 entries share $100 in USDC. The bounty opened
2026-12-09T20:00Z and closes 2026-12-10T20:00Z (05:00 JST 11/12).

## The posts

Each of our X posts, all from one public account, is a quote or a direct
reply to a different @makefunai post from the bounty pool (every @makefunai
post at or above the floor post
[2130102330930467037](https://x.com/makefunai/status/2130102330930467037)).
Every post's own words carry "make.fun" or "@makefunai" and one of our four
make.fun play codes, one code per post:

- `makefun-zephyr-lion-orange`
- `makefun-palm-mandarin-north`
- `makefun-kayak-scone-bantam`
- `makefun-bongo-board-embers`

The four pool posts we answer (verified live via FxTwitter before posting):

- [MADE WITH AI: Chris Raroque built Amy, an iOS calorie tracker, ~$3.4K MRR](https://x.com/makefunai/status/2130477149844885549) — 9 Dec 2026, 01:38 UTC
- [MADE WITH AI: Daniel Yakobian built Cloud Media Shrinker, $4,630 in 29 days](https://x.com/makefunai/status/2130517402744131860) — 9 Dec 2026, 04:18 UTC
- [MADE WITH AI: Aaron Francis built Solo with AI coding agents, ~$11K in sales](https://x.com/makefunai/status/2130578511681470745) — 9 Dec 2026, 08:21 UTC
- [MADE WITH AI: Robby Houston, not a programmer, built Heyron, $327,837 Stripe-verified](https://x.com/makefunai/status/2130624450911736060) — 9 Dec 2026, 11:23 UTC

Each pool post is liked from the same X account before submitting, and the
likes stay up until the results are out.

## How it works

`main.ts` reads `POSTS.json` from the bot directory, refuses an empty list
(exit 1), and copies the list to `$MAKEFUN_OUTPUT_DIR/POSTS.json`. The
program writes nothing scored — the house reads `POSTS.json` from this
repository and the posts themselves from X.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
