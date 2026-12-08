// One Bold Line: Crypto and AI Predictions for 2027 — entry program (Node 22, standard library only).
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The prediction commits to a checkable 2027 outcome: an agent wallet out-holding every human.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "In 2027, an AI agent will hold more crypto than any human wallet, and its first purchase will be the compute it runs on — the first machine that pays its own rent.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`line must be a single line of 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
