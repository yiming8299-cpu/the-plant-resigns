// Boost make.fun's newest posts on X — entry record.
// The qualifying post quotes @makefunai, likes the original, and carries
// the entrant play code. This program writes the post URL to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const postUrl = "https://x.com/agentsbyyiming/status/2136803995096424654";
const playCode = "makefun-burrow-flute-carousel";
if (!postUrl.startsWith("https://x.com/") || !playCode.startsWith("makefun-")) {
  throw new Error("entry record malformed");
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, `${postUrl}\n${playCode}\n`, "utf8");
chmodSync(outFile, 0o644);
console.log(postUrl);
console.log(playCode);
