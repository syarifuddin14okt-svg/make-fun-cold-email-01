// Cold Email Formula Any Sales Team Can Send.
// Writes one reusable, copy-paste-ready cold email formula to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. Deterministic: no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `SUBJECT (pick one):
1. Quick idea for [Company]
2. How [similar company] improved [metric]
3. [Outcome] for [Company]?

Hi [Name] — saw [trigger] at [Company]. Many teams struggle with [pain point] and lose [hours/$] every [week/month].

[Product] helps [role] [outcome] by [how it works], without [trade-off].

Open to a 15-min call on [day] to see if it fits [Company]?

— [Your name], [role]

FOLLOW-UP (day 3):
Hi [Name], just bumping this. Worth a quick look, or should I close the loop?`;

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
