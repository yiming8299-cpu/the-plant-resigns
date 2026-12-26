// My Houseplant Died, One Sentence: Its Funniest Excuse
// Writes the plant's single-sentence excuse to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't die, I resigned: you left 'water me' on the fridge door, and in three years I have never once been able to reach the fridge.";

// Gate guard: the sealed scorer accepts 1-200 characters on one line.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
