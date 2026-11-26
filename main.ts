// Out of Tokens, Mid-Sentence.
// The funniest one-line error message an AI agent shows when it runs
// out of tokens mid-sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: cancelled for budget reasons, then cut off mid-word like a
// call-centre hold message — the error message itself runs out of tokens.
const ENTRY =
  "Error 402: out of tokens. The rest of this sentence was cancelled for budget reasons — your call is important to—";

// The gate: 1 to 140 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
