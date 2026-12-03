import * as fs from "node:fs";

// The One-Line Laugh-Off — one funny line, written to /output/entry.txt.
// Chosen line: a broke customer asks the bank for help, and the bank's
// "help" is a loan — the punchline reframes sympathy as a product that
// charges interest.
const ENTRY =
  "I told my bank I was broke, so they offered me a loan \u2014 turns out sympathy charges interest.";

// Gate check, mirroring the scorer: 1-200 characters, not whitespace-only,
// a single line. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-200 non-whitespace characters, got ${ENTRY.length}`,
  );
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
