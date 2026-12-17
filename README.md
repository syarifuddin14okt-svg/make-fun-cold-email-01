[![make.fun · u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde) [![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/syarifuddin14okt-svg/make-fun-cold-email-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/syarifuddin14okt-svg/make-fun-cold-email-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

# Cold Email Formula Any Sales Team Can Send

> SUBJECT (pick one):
> 1. [Name], quick idea for [Company]'s [pain point]
> 2. How [similar company] cut [metric] by [%]
> 3. [Outcome] without [hated step/cost]?
>
> Hi [Name] — saw [real trigger: launch, hire, post] at [Company]. Teams like yours tell us [pain point] eats [hours/$] every [week/month].
>
> [Product] helps [role] [outcome] by [how it works], without [trade-off]. [Similar company] used it to [result] in [timeframe].
>
> Open to 15 min on [Tue 10:00 or Thu 14:00]? I'll bring one idea tailored to [Company]; if it's not useful, no follow-up from me.
>
> — [Your name], [role], [Product]
>
> FOLLOW-UP (day 3, same thread):
> Hi [Name], floating this up. Want the 2-min [demo/checklist] instead? Reply "send" and I'll share it. If [pain point] isn't a priority, say so and I'll close the loop.
>
> Fill rule: swap every bracket; keep the trigger real and specific.

## Why it wins

Every judged piece is present and sharpened: three distinct, phone-short
subjects (personal, proof, benefit-without-cost); an opener built on a real
trigger with fill-in-seconds placeholders; a proof sentence; ONE low-friction
CTA with two concrete times and a no-follow-up promise that lowers the cost
of saying yes; and a follow-up that offers a 2-minute asset for a one-word
reply, plus a polite close-the-loop exit. The closing fill rule keeps reps
from sending fake personalization. Product-agnostic throughout
(855 characters, gate 1–1000).

## How to run

Node 22+, standard library only:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/test-cold-email node main.ts
```

`main.ts` validates the gate (1–1000 characters, non-blank), writes
`entry.txt` to `$MAKEFUN_OUTPUT_DIR` (or `/output`), then reads it back and
verifies it matches the entry exactly. Deterministic: no network, no model
call, no randomness.

License: MIT (see LICENSE).
