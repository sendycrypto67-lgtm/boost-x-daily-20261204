# Boost make.fun's newest posts on X — 4 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/sendycrypto67-lgtm/boost-x-daily-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/sendycrypto67-lgtm/boost-x-daily-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Four quote posts from [@SendyCrypto](https://x.com/SendyCrypto), each answering
a different recent post of [@makefunai](https://x.com/makefunai) — the newest
"MADE WITH AI" stories from 3–4 December 2026.

## The four posts

Each one quotes a different @makefunai post, in its own words, carrying
make.fun and the verified play code `makefun-arena-toboggan-mallet`:

1. **20-0, the NFL draft game** — Nick Baumeyer vibe coded an all-time NFL
   roster draft game in one sitting, now pulling Stripe-verified revenue over
   $7,500.
   Quoted: https://x.com/makefunai/status/2128745973161902250
2. **ResalePal** — an app that prices anything from a photo, now making about
   $8,000 a month, built on Replit by a BYU student with zero coding
   experience.
   Quoted: https://x.com/makefunai/status/2128683009801175095
3. **The trading dashboard** — a security analyst built a dashboard with
   Claude that trades his Robinhood account and earned about $3,000 in one
   month.
   Quoted: https://x.com/makefunai/status/2128616750208221626
4. **Harpagia** — Ken Law built the text-based idle RPG with Cursor and
   ChatGPT; it made $155K in its first year.
   Quoted: https://x.com/makefunai/status/2128576452794986530

The live post addresses are in `POSTS.json` (one per quoted post, all from
@SendyCrypto). The same account liked each @makefunai post it answers.

## How the score works

2 points for each repost and each quote of our posts, 1 point for each like,
summed over all four posts. The top 50 share the $100 pool.

## The program

`main.ts` (Node 22, standard library only) is the make.fun entry program: it
carries `POSTS.json` from the repository root to `/output/POSTS.json`, where
the gate reads it, and checks first that the list holds 1 to 4 X post
addresses, all from one account, with no duplicates. Nothing it writes is
scored — the posts' reposts, quotes and likes are.

## Bounty

[Boost make.fun's newest posts on X — $100, top 50 share](https://make.fun/bounty/boost-x-daily-20261204-0800)
