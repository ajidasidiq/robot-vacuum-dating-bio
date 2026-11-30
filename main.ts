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

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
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
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, BIO, "utf8");
console.log(`wrote ${BIO.length} characters to ${OUT_PATH}`);
console.log(BIO);
