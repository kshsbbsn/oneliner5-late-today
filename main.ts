// One Line: The Funniest Reason You Are Running Late Today
// make.fun entry program.
//
// Craft notes:
// - The excuse must read clearly with zero surrounding context, so it
//   opens with the apology and names the culprit in the same breath.
// - Traffic, oversleeping, and broken alarms are banned by the brief,
//   so the delay comes from a toddler treating kitchen appliances as
//   storage furniture.
// - One small, specific scene carries the whole line: a left shoe,
//   a rice cooker, and a breakfast that turns into fieldwork.
// - The punch word sits at the very end; nothing trails after it.
//
// Output: /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set (local runs only; grading uses the default path).
// Gate: UTF-8, 1-200 characters, a single non-blank line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built from named beats so each piece can be tuned alone:
// apology -> culprit and hiding place -> consequence -> punch.
const APOLOGY = "Sorry I'm late";
const HIDING_PLACE = "my toddler hid my left shoe in the rice cooker";
const CONSEQUENCE = "so breakfast became an archaeological dig";

function assemble(apology: string, hidingPlace: string, consequence: string): string {
  return `${apology}—${hidingPlace}, ${consequence}.`;
}

const ENTRY = assemble(APOLOGY, HIDING_PLACE, CONSEQUENCE);

// Words the brief rules out; the line must never lean on them.
const BANNED_EXCUSES = ["traffic", "overslept", "alarm", "snooze"];

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const lower = line.toLowerCase();
  for (const banned of BANNED_EXCUSES) {
    if (lower.includes(banned)) {
      throw new Error(`entry must not use the banned excuse: ${banned}`);
    }
  }
  if (!lower.startsWith("sorry i'm late")) {
    throw new Error("entry must state the lateness up front");
  }
  if (!line.trimEnd().endsWith("dig.")) {
    throw new Error("entry must land on its final punch word");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
  // Guard added after the first successful run: exactly one sentence,
  // so no second beat can sneak in behind the punch.
  const sentenceEndings = line.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEndings.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentenceEndings.length}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`entry (${ENTRY.length} chars): ${ENTRY}`);
  console.log(`wrote ${outPath}`);
}

main();
