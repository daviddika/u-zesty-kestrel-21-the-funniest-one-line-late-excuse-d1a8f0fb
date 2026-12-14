// The Funniest One-Line Late Excuse — make.fun program/v1 entry.
//
// The whole joke lives in entry.txt, next to this file, so the text can be
// read and judged on its own. This program's only jobs are to check that
// the line still obeys the bounty gate and to copy it, byte for byte, to
// the output folder the grader reads. Nothing here is random, timed, or
// fetched: run it twice and the two outputs are identical, which is what
// the deterministic-run check wants.
//
// Gate, from the kit's competition.yaml: /output/entry.txt must be UTF-8
// text of 1 to 160 characters, not only whitespace. The judge brief adds
// the softer rules the text itself was written to: one sentence, a real
// excuse for being late, a fresh twist instead of a traffic cliche, and a
// punchline that lands once, at the end. Our line earns its lateness by
// following a lookalike for a shortcut, then flips the chase in the final
// clause — he was following the speaker all along, so neither of them
// was ever actually going anywhere, which is the lateness explained.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// entry.txt sits beside main.ts wherever the repo is checked out, so
// resolve it from this module's own URL rather than the working directory,
// which the sandbox does not promise to keep anywhere in particular.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// Read as UTF-8 text; a decode failure here would mean the file is not
// the plain line we committed, and failing loudly beats writing junk.
const text = readFileSync(sourcePath, "utf8");

// Count characters the way a reader would (code points), not UTF-16 code
// units, so an astral character could never sneak past the limit. The
// trailing newline is part of the file, so it counts too — our line is
// short enough that this never comes close to mattering.
const charCount = [...text].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry.txt must be 1-160 characters, got ${charCount}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

// One sentence means one line: reject embedded newlines so the excuse can
// never quietly grow a second sentence or a stray blank paragraph.
const body = text.replace(/\n$/, "");
if (body.includes("\n") || body.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT_DIR lets the same
// program be test-run into a scratch folder without touching /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// A one-line receipt for the run log: where it went and how long it was.
console.log(`wrote ${join(outDir, "entry.txt")} (${charCount} chars)`);
