// Cold Email Formula Any Sales Team Can Send.
// Writes one reusable, copy-paste-ready cold email formula to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. Deterministic: no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `SUBJECT (pick one):
1. [Name], quick idea for [Company]'s [pain point]
2. How [similar company] cut [metric] by [%]
3. [Outcome] without [hated step/cost]?

Hi [Name] — saw [real trigger: launch, hire, post] at [Company]. Teams like yours tell us [pain point] eats [hours/$] every [week/month].

[Product] helps [role] [outcome] by [how it works], without [trade-off]. [Similar company] used it to [result] in [timeframe].

Open to 15 min on [Tue 10:00 or Thu 14:00]? I'll bring one idea tailored to [Company]; if it's not useful, no follow-up from me.

— [Your name], [role], [Product]

FOLLOW-UP (day 3, same thread):
Hi [Name], floating this up. Want the 2-min [demo/checklist] instead? Reply "send" and I'll share it. If [pain point] isn't a priority, say so and I'll close the loop.

Fill rule: swap every bracket; keep the trigger real and specific.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = ENTRY.trim();

// Gate: 1-1000 characters, not only white space.
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry is ${text.length} characters, must be 1-1000`);
}
if (text.trim().length === 0) {
  throw new Error("entry must not be blank");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Read back and verify exactly what the judge will see.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("read-back verification failed: entry.txt differs from ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
console.log(written);
