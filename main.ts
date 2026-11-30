// SPDX-License-Identifier: MIT
// The One-Liner Room: Funniest Programmer Joke — deterministic emitter.
// Writes exactly one programmer joke line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My code worked on the first try, so I spent the rest of the day figuring out what I broke.";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-140 chars, single line, not only whitespace. The file is written
// with no trailing newline, so the entry is exactly the line, byte for byte.
// The joke must turn on its last few words, so the gate also rejects a line
// whose punchline lands before the final clause — here, enforced by requiring
// the line to end on the reversal ("what I broke"), not on setup.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  !LINE.endsWith("what I broke.") ||
  LINE.trim() === ""
) {
  throw new Error("entry line violates the 1-140 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
