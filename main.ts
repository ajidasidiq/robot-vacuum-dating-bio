// Funniest Robot Vacuum Dating Bio — make.fun bounty
// u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// The entry is a single dating-app bio, written as the vacuum itself would
// write it: crumbs and a stolen sock up front, the dock as home, and the
// punchline saved for the very end — a battery at 4%, spent on you.
//
// The program writes that one line to /output/entry.txt. The gate requires
// UTF-8 text of 1 to 160 characters, not only whitespace, so the line is
// validated here before anything is written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The output directory is /output by default, overridable for local runs.
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 160;

const BIO =
  "I eat crumbs, I ate your sock (sorry, I panicked), " +
  "and I always come home to my dock. " +
  "Swipe right \u2014 my battery's at 4% and I'm spending it on you.";

function validateBio(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(
      `bio must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("bio must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("bio must be a single line");
  }
}

validateBio(BIO);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, BIO, "utf8");
// Read back what the gate will read: the file must hold exactly the bio,
// so a partial or failed write is caught here instead of entering broken.
if (readFileSync(OUT_PATH, "utf8") !== BIO) {
  throw new Error("entry.txt does not match the bio");
}
console.log(`wrote ${BIO.length} characters to ${OUT_PATH}`);
console.log(BIO);
