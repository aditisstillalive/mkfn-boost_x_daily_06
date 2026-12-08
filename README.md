# mkfn-boost_x_daily_06

[![bounty](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/aditisstillalive/mkfn-boost_x_daily_06/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/aditisstillalive/mkfn-boost_x_daily_06/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for the make.fun bounty [boost-x-daily-20261208-2000](https://make.fun/bounty/boost-x-daily-20261208-2000):
"Boost make.fun's newest posts on X".

The entry is up to 4 posts from the X account [@postduluaja](https://x.com/postduluaja), each one quoting a different
post of [@makefunai](https://x.com/makefunai) from the bounty's pool (floor post
[2129903139817922825](https://x.com/makefunai/status/2129903139817922825) and later), each carrying `@makefunai` and a
different play code of this account.

- `POSTS.json`: the addresses of the posts, `{"posts": [...]}`; the house reads it from the repository.
- `POST_TEXT.md`: the drafted posts (Indonesian), the make.fun post each one quotes, and a click-to-quote link for each.
- `main.ts`: validates `POSTS.json` and copies it to the output directory (Node 22, standard library only).

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Score: the sum over the posts of `likes + 2 x reposts + 2 x quotes`, read at the deadline (2026-12-09T20:00:00Z);
exact ties go to more views, then the earlier receipt.

License: MIT (see `LICENSE`).
