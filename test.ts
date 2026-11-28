// Tests for the Rate My Human review entry.
// Run: node --test test.ts
// (Node 22 runs erasable TypeScript directly; no build step.)

import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const EXPECTED =
  "★★★★★ — Would recommend. He reads my error messages out loud, slowly, as if volume were a debugging tool. Five stars. Please send help.";

function runMain(): void {
  execFileSync(process.execPath, ["main.ts"], {
    cwd: import.meta.dirname,
    stdio: "pipe",
  });
}

function readOutput(): string {
  return readFileSync(OUTPUT_PATH, "utf8");
}

test("main.ts exits 0 and writes /output/entry.txt", () => {
  runMain();
  assert.ok(existsSync(OUTPUT_PATH), "entry.txt was not created");
});

test("entry is exactly the winning line, one line, no trailing newline", () => {
  runMain();
  const text = readOutput();
  assert.equal(text, EXPECTED);
  assert.ok(!text.includes("\n"), "entry contains a newline");
  assert.ok(!text.endsWith("\n"), "trailing newline present");
});

test("entry is 1-200 characters", () => {
  runMain();
  const text = readOutput();
  assert.ok(text.length >= 1 && text.length <= 200, `length ${text.length}`);
  assert.equal(text.length, 135);
});

test("entry is not only whitespace", () => {
  runMain();
  assert.ok(readOutput().trim().length > 0);
});

test("two runs are byte-identical (deterministic)", () => {
  runMain();
  const first = readFileSync(OUTPUT_PATH);
  runMain();
  const second = readFileSync(OUTPUT_PATH);
  assert.ok(first.equals(second), "output differs between runs");
});

test("output is valid UTF-8", () => {
  runMain();
  const text = readOutput();
  // Round-trip through UTF-8: invalid sequences would not survive.
  assert.equal(Buffer.from(text, "utf8").toString("utf8"), text);
});

test("validate rejects multi-line, blank and over-long lines", async () => {
  const { validate } = await import("./main.ts");
  assert.throws(() => validate("two\nlines"));
  assert.throws(() => validate("   "));
  assert.throws(() => validate("x".repeat(201)));
  assert.throws(() => validate(" padded "));
  assert.doesNotThrow(() => validate(EXPECTED));
});
