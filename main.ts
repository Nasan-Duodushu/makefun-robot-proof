// Funniest "I'm Not a Robot" Proof Wins — one sentence proving humanity with a concrete detail.
// Writes one sentence (at most 25 words, at most 250 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I once spent twenty minutes convincing a self-checkout machine that I had, in fact, placed the item in the bagging area.";
const LIMIT = 250;

const n = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (n < 1 || n > LIMIT) {
  throw new Error(`entry is ${n} chars, must be 1-${LIMIT}`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, must be at most 25`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${n} chars, ${words} words to /output/entry.txt`);
