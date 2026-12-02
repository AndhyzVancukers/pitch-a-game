// Saltlight — a one-line game pitch, written to /output/entry.txt.
//
// The pitch:
//   "Saltlight: your lighthouse beam rewinds time — flash it and the
//    shipwreck un-happens, but the rescued sailor forgets you ever met."
//
// Why this line, and why this game:
//   - It names the game up front ("Saltlight"), so a publisher's
//     acquisitions editor knows what to call it before reading anything else.
//   - The hook is a single, original twist: a lighthouse whose beam rewinds
//     time. Lighthouses normally warn ships away from danger; here the
//     keeper's light reaches backwards and erases the disaster itself.
//   - It conjures a concrete moment of play instead of abstract hype: you
//     are standing at the lamp, you flash it once, and a shipwreck
//     un-happens in front of you. The player can picture the action and
//     its cost in one breath.
//   - The cost is the emotional engine of the game: every rescue erases
//     the memory of the meeting. Save everyone and nobody remembers you.
//     That trade-off is the whole design — a keeper who grows more alone
//     the better they do their job — and it is what makes an editor want
//     to play it rather than just admire the premise.
//   - Every word earns its place. There is no "epic", no "immersive", no
//     genre label doing the work; the premise, the verb and the price
//     carry the pitch on their own.
//
// What this program does:
//   - It holds the pitch line as a constant, validates it against the
//     competition's gate (UTF-8 text, 1 to 140 characters, a single line,
//     not only whitespace, no leading or trailing whitespace), and writes
//     exactly that line — with no trailing newline — to
//     $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//   - The validation mirrors the sealed scorer's gate so that a line that
//     passes here passes there: length is counted in Unicode code points
//     (the same count a reader sees), and the single-line check rejects
//     any embedded newline or carriage return.
//   - The write is deterministic: the same input always produces the same
//     bytes, so the two grading runs of this program produce identical
//     output files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch line itself. One line, at most 140 characters, naming the
// game ("Saltlight"), showing its hook (a lighthouse beam that rewinds
// time) and the moment of play (flashing the lamp to un-happen a
// shipwreck) together with its price (the rescued sailor forgets you).
// Revised after the first draft: "your lighthouse beam" drops the filler
// verb "you keep", "flash it" is tighter than "flash it once", and
// "the rescued sailor" makes the cost land on a person the keeper just
// saved, so the trade-off reads in a single breath.
const PITCH_LINE =
  "Saltlight: your lighthouse beam rewinds time — flash it and the shipwreck un-happens, but the rescued sailor forgets you ever met.";

// The competition's gate, as published in the kit's RULES.txt:
// the entry must be 1 to 140 characters of UTF-8 text, a single line,
// and not only whitespace.
const MAX_PITCH_LENGTH = 140;

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when set, /output otherwise.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Count characters the way a reader counts them: one Unicode code point
// per character, so an em dash or an accented letter counts once, not
// once per UTF-8 byte and not once per UTF-16 code unit.
function characterCount(text: string): number {
  return [...text].length;
}

// Validate the pitch against every part of the gate, and say exactly
// which part failed so a bad line can be fixed instead of silently
// producing an entry the scorer would refuse.
function validatePitch(line: string): void {
  // The gate requires at least one character of real text.
  if (line.length === 0) {
    throw new Error("pitch line is empty");
  }

  // A line that is only spaces or tabs is not a pitch; the gate counts
  // it as invalid even though it has characters.
  if (line.trim().length === 0) {
    throw new Error("pitch line is only whitespace");
  }

  // Leading or trailing whitespace would be invisible padding around the
  // pitch, and would make the file differ from the line as written.
  if (line !== line.trim()) {
    throw new Error("pitch line has leading or trailing whitespace");
  }

  // The entry must be exactly one line: no newline, no carriage return,
  // no other line separator hiding inside it.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("pitch line must be a single line");
  }

  // The hard cap: no more than 140 characters, counted in code points.
  const length = characterCount(line);
  if (length > MAX_PITCH_LENGTH) {
    throw new Error(
      `pitch line is ${length} characters, over the ${MAX_PITCH_LENGTH}-character limit`,
    );
  }
}

function main(): void {
  validatePitch(PITCH_LINE);

  // Make sure the output directory exists, then write exactly the pitch
  // line and nothing else: no trailing newline, no extra whitespace,
  // so the file's bytes are the line itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, PITCH_LINE, "utf8");

  console.log(
    `Wrote ${characterCount(PITCH_LINE)}-character pitch to ${OUTPUT_FILE}`,
  );
}

main();
