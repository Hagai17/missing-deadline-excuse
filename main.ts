// The Missing Deadline Excuse-Off
// Writes the entry — one sentence, at most 30 words — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I burned all my tokens apologizing to the linter, which accepted the apology, flagged it as a syntax error, and is now billing you for the fix.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, and
// the brief caps the excuse at one sentence of at most 30 words. Refuse to
// write anything that breaks either cap instead of shipping a bad entry.
const words = ENTRY.split(/\s+/).length;
const sentences = (ENTRY.match(/[.!?]/g) ?? []).length;
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (words > 30) {
  throw new Error(`entry is ${words} words, must be at most 30`);
}
if (sentences !== 1) {
  throw new Error(`entry has ${sentences} sentences, must be exactly 1`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words to /output/entry.txt`);
