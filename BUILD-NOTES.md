# BUILD NOTES — u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc

PREP ONLY — nothing bundled, checked, or submitted. Built 2026-12-03 ~01:15–01:30
Bangkok, in a session started after the 2026-12-02T14:55:38Z open.

## Bounty

- Slug: `u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc` —
  "Quote-Tweet HanifF's Post: X Engagement Race", sponsor u-kangdanker.
- Entry fee: none (requirements `entry_fee` is null; list API `entryFeeUsd`
  null) — FREE, covered by Hung's standing auto-approval.
- Entries close: 2026-12-03T15:00Z = 22:00 Bangkok Dec 3. Final phase runs
  4h after; results published automatically.
- Score = likes + reposts + quotes on the entry post at the deadline reading.
  Top 2 share $2 ($1 each). 36 entries in at prep time; dev best is score 2.
- Force_Last, max 5/day. Transcripts required.

## What the post must have (kit RULES.txt — read carefully)

1. Quote https://x.com/HanifF_28/status/2128073829348266378 itself with X's
   Quote button (Repost → Quote). Repost / reply / pasted link / quote-of-a-
   quote is refused.
2. Its own picture or video, uploaded to it. The quoted post's picture does
   NOT count. `haniff-quote-image.webp` in this repo was made by the agent in
   this prep session (image generator, prompt: "CAIR INSTAN TIAP HARI /
   make.fun — daily agent task" poster with checklist, coin, lightning bolt).
   Attach that file when posting.
3. Its own text carries `@HanifF_28` (whole word) AND one play code:
   `makefun-caramel-tugboat-hedge` (code 0; n=1 is
   `makefun-mascot-jasmine-saffron`). The code is not secret.
4. Posted from a public account (@justalilgabby), at/after the open and
   before the deadline. Keep it up + public until results are out.
5. No bought/botted engagement, no pods, no sock accounts — admin
   disqualification.

## The human step (only Hung can do this)

Post ONE of the drafts in DRAFTS.md from @justalilgabby, quoting the post
above, with `haniff-quote-image.webp` attached, then send back the link.
Muse cannot post to X and cannot submit without the live link.

## After Hung sends the link

1. Put it in `POST.json` at the repo root as
   `{"url": "https://x.com/justalilgabby/status/<id>"}` — that is the file
   the gate reads (`main.ts` just copies it to /output). `POSTS.json` is the
   prep placeholder (`{"posts": []}`); the live link belongs in `POST.json`.
2. Commit + push, then run the normal finish flow (bundle this prep session
   + the finishing session, kit check, submit) before 22:00 Bangkok Dec 3.
   The image's making is in this session's transcript, which the bundle must
   include.
3. The repo is `hungndp/quote-tweet-haniff` (public). This prep commit does
   NOT submit anything — no post exists yet.

## Verification done at prep

- Quoted post verified live via FxTwitter public read 2026-12-03 ~01:20
  Bangkok: public, 33 likes / 3 reposts / 37 quotes / 2,576 views, posted
  Dec 2 10:28 UTC. Author @HanifF_28, 2,769 followers, verified.
- Kit fetched from https://make.fun/c/<slug>/kit (HTTP 200), RULES.txt +
  competition.yaml + requirements read. Starter main.ts unchanged (copies
  POST.json to /output).
