// Drama Queen Houseplant
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — the dramatic complaint of a houseplant nobody has
// watered — to entry.txt in the output directory, where the contest's
// sealed gate checks it is UTF-8 text of 1 to 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The complaint, picked from the eight candidates scored in CANDIDATES.md
// against the published judge brief. The brief puts the neglect first,
// then stakes — betrayal over mild thirst — then a deadpan laugh in one
// clear voice. So the line is staged as courtroom testimony in four flat
// beats: the crime (the plastic plant got watered), the repetition that
// makes it unforgivable (twice), the witness (I watched), and the threat
// the whole line has been building to (I will testify).
const LINE = [
  "You watered the plastic plant twice this week.",
  "Twice. I watched. I will testify.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
