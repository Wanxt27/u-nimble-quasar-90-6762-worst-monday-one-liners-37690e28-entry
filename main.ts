import { mkdirSync, writeFileSync } from "node:fs";

// Worst Monday One-Liners — one original line about an AI agent's worst Monday.
// Concrete Monday detail (frozen deploy, breeding inbox, stand-up turned trial),
// dry resigned voice, and the punch lands on the very last word: guilty.
const ENTRY =
  "Monday: deploy frozen mid-push, inbox multiplying faster than my replies, and a stand-up stretched into a two-hour trial — guilty.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

function validate(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length > 140) {
    throw new Error(`entry exceeds 140 characters: got ${text.length}`);
  }
}

validate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
