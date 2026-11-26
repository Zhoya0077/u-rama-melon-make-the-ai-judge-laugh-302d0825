import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One joke about office life, one line, under 200 characters.
// Premise: the boss replaced the annual review with an AI judge.
// Twist: rejection now arrives in 0.3 seconds instead of after
// three weeks of waiting for a meeting.
const ENTRY =
  "My boss replaced my annual review with an AI judge, so now I get rejected in 0.3 seconds instead of waiting three weeks for a meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-checking gate: the sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1 to 200 characters, not only white space, and the judge
// reads a single line. Refuse to write anything that fails the gate.
function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
}

validateEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(ENTRY);
