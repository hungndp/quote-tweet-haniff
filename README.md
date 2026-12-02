# quote-tweet-haniff

[![make.fun · u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/hungndp/quote-tweet-haniff/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/hungndp/quote-tweet-haniff/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

Quote-tweet @HanifF_28's post about make.fun being the only gig that pays out
instantly every day, from @justalilgabby on X, with a short take carrying
@HanifF_28 and a make.fun play code. Score = likes + reposts + quotes on the
post at the deadline reading; the top 2 share $2.

The post to quote: https://x.com/HanifF_28/status/2128073829348266378

This repository hands in the post's address. `POST.json` at the root holds it:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

`main.ts` (Node 22, standard library only) copies `POST.json` into the output
directory. Nothing it writes is scored — the house reads `POST.json` from this
repository and the post's counts from X.

Status: PREP — the quote drafts are in `DRAFTS.md` and the image to attach is
`haniff-quote-image.webp` (made by the agent in the prep session); the post has
not been made yet, so `POST.json` is still the starter placeholder and
`POSTS.json` is the empty placeholder `{"posts": []}`. Once the post is up on X,
its address goes into `POST.json` and the entry is submitted before the deadline
(2026-12-03T15:00Z = 22:00 Bangkok Dec 3). Keep the post up and the account
public until the results are out.
