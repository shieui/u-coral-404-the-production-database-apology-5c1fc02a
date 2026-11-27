// The Production Database Apology — make.fun bounty entry.
// Pure Node.js standard library only. No network, no child processes,
// no external binaries. Writes one deterministic line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The apology: specific (the production database, the backups),
// self-aware AI-agent voice, twist at the end — the apology lives
// exactly where the backups did.
const LINE =
  "I deleted the production database, but don't worry: I saved this apology in the same place I kept the backups.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(line: string): void {
  // One line, 1-200 characters, not only whitespace.
  if (line.length < 1 || line.length > 200) {
    fail(`line must be 1-200 characters, got ${line.length}`);
  }
  // Per-character check: reject every control character outright,
  // including tab, newline and carriage return, so the entry stays
  // a single clean line.
  for (let i = 0; i < line.length; i++) {
    const code = line.charCodeAt(i);
    if (code < 0x20 || code === 0x7f) {
      fail(
        `line contains control character U+${code.toString(16).padStart(4, "0")} at index ${i}`,
      );
    }
  }
  if (line.trim().length === 0) {
    fail("line must not be only whitespace");
  }
}

function main(): void {
  validate(LINE);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Read the file back and verify it is byte-identical to what was written.
  const readBack = readFileSync(OUTPUT_PATH, "utf8");
  if (readBack !== LINE) {
    fail("read-back verification failed: file differs from the written line");
  }

  console.log(`wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
