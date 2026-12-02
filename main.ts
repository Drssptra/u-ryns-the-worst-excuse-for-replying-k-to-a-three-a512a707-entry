// Prints one funny excuse for replying "k" to a three-paragraph
// message, and nothing else.
//
// The excuse: the sender did the emotional work — read all three
// paragraphs, rehearsed a heartfelt reply in the shower — and then
// the phone "autocorrected" their entire emotional range down to a
// single letter. Setup (effort, vivid shower scene) then twist
// (the phone, not the person, is to blame, and it only knows "k").
// The excuse is a single fixed string. It is printed to stdout with
// a trailing newline, and it is also written — with NO trailing
// newline — to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt), the file the sealed scorer reads. No input is
// read, no network is used, and every run produces the same bytes,
// so the output is deterministic.
const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const excuse =
  "Sorry, I read all three paragraphs twice, rehearsed a heartfelt reply " +
  "in the shower with hand gestures, and then my phone autocorrected my " +
  "entire emotional range down to one letter: k.";

// The kit's gate: entry.txt must be 1 to 280 characters, one line.
const MAX_CHARS = 280;
if (excuse.length < 1 || excuse.length > MAX_CHARS || /\n/.test(excuse)) {
  throw new Error(`excuse must be one line of 1-${MAX_CHARS} chars, got ${excuse.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse);

process.stdout.write(excuse + "\n");
