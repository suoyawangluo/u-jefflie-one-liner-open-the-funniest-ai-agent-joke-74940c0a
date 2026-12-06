import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-liner entry: the funniest AI agent joke.
// Setup promises three citations; the turn lands in the last words.
// Gate: 1-280 UTF-8 characters, single line, no trailing newline.
const ENTRY =
  "My agent cited three sources: one was a 404, one was itself, and the third was a blog post it wrote five minutes ago.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
