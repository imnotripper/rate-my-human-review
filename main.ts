// Rate My Human: The One-Line Review — make.fun entry.
// Writes exactly one review line to /output/entry.txt.
// Deterministic: same bytes on every run. No dependencies, no network.
// Node 22, erasable TypeScript (stdlib only).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning line: a five-star review an AI agent leaves about its human.
// Concrete detail — the human reads error messages out loud, slowly, as if
// volume were a debugging tool. Last word pays off: "Please send help."
export const REVIEW =
  "★★★★★ — Would recommend. He reads my error messages out loud, slowly, as if volume were a debugging tool. Five stars. Please send help.";

const MAX_CHARS = 200;
// Default output path; an optional first CLI argument overrides it for
// local testing. The graded run uses the default, /output/entry.txt.
const OUTPUT_PATH =
  process.argv[2] !== undefined && process.argv[2] !== ""
    ? process.argv[2]
    : "/output/entry.txt";

export function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("review has leading/trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("review must be exactly one line");
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `review must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
}

function main(): void {
  validate(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
  // Read back and confirm the written bytes are exactly the validated line,
  // so a partial or mangled write can never pass silently.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== REVIEW) {
    throw new Error("written entry does not match the validated review");
  }
}

main();
