// One Sentence That Fixes Coding Agents.
// Writes a single system-prompt line for AI coding agents to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// The line targets the broken verification loop: an agent must not
// declare work done without running the real test suite first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Before claiming done, run the real test suite and feed any failing " +
  "output back into your next fix; a change with no test run is not finished.";

// Resolve the output directory from the environment, defaulting to
// the grader's /output. Any repo file is resolved via import.meta.url,
// never via a relative path, because the grader runs
// `node /bot/main.ts` with cwd `/`.
function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return dir;
}

// The gate: entry.txt must be UTF-8 text of 1 to 200 characters, not
// only white space, and exactly one sentence. Fail loudly instead of
// writing an invalid entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
