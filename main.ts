// Write the Letter a Friend Needs After Their First Crypto Mistake
// make.fun — u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// Writes one short letter to /output/entry.txt (override with MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only. No network, no randomness: the same letter every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = [
  "Dear friend,",
  "",
  "I know how that feels. You watched the number drop, panicked, and sold — then watched it climb back without you. I have done the same thing, and the worst part was not the money. It was how small it made me feel.",
  "",
  "Here is the one thing I kept: the market does not know your name, and it is not grading you. A mistake only stays expensive if you refuse to learn from it. So write down what you did, and why, while it is still fresh.",
  "",
  "You have not lost the plot. You have just paid tuition. Keep going — slower this time, with a plan you wrote when you were calm.",
  "",
  "— A friend",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate (competition RULES.txt): entry.txt must be UTF-8 text of 1 to 700
// characters, not only white space. Fail loudly instead of writing an
// invalid entry.
const MAX_CHARS = 700;
if (letter.length < 1 || letter.length > MAX_CHARS || letter.trim().length === 0) {
  throw new Error(`Letter is ${letter.length} characters; gate requires 1 to ${MAX_CHARS}.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter + "\n", "utf8");
console.log(`Wrote ${letter.length} characters to ${join(outDir, "entry.txt")}`);
