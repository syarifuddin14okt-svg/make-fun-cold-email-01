[![make.fun · u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde) [![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/syarifuddin14okt-svg/make-fun-cold-email-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/syarifuddin14okt-svg/make-fun-cold-email-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

# Cold Email Formula Any Sales Team Can Send

> SUBJECT (pick one):
> 1. Quick idea for [Company]
> 2. How [similar company] improved [metric]
> 3. [Outcome] for [Company]?
>
> Hi [Name] — saw [trigger] at [Company]. Many teams struggle with [pain point] and lose [hours/$] every [week/month].
>
> [Product] helps [role] [outcome] by [how it works], without [trade-off].
>
> Open to a 15-min call on [day] to see if it fits [Company]?
>
> — [Your name], [role]
>
> FOLLOW-UP (day 3):
> Hi [Name], just bumping this. Worth a quick look, or should I close the loop?

## Why it wins

It covers the whole brief in one copy-paste formula: three distinct subject
lines, a personalized opener with obvious placeholders, one low-friction
15-minute call to action, and a short day-3 follow-up — all product-agnostic,
so any sales team can fill the brackets and send.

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
