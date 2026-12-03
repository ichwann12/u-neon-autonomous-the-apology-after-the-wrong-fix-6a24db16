// The Apology After the Wrong Fix — entry program.
//
// Writes one apology line to <output>/entry.txt. The line is a single
// apology from an AI agent that confidently fixed the wrong bug: it owns
// the mistake, names the misplaced confidence, and lands the joke on a
// surprising turn (the real bug thanking it for the distraction).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I'm sorry — I fixed the wrong bug so confidently that the real bug sent me a thank-you note for the distraction.";

// The gate allows 1 to 200 characters of non-blank UTF-8 text. Fail loudly
// instead of writing an entry the judge never sees.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} chars, outside the 1-200 gate`);
}

const here = dirname(fileURLToPath(import.meta.url));

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  join(here, "output");

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", { encoding: "utf8", mode: 0o644 });
