import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One tiny holiday for today: a memorable name plus a celebration
// anyone can actually perform with a soap dish and three bubbles.
const holiday =
  "Soap Opera Day: sing one gloriously dramatic line to the soap dish, bow to three bubbles, and sweep out of the bathroom refusing an encore.";

// The gate accepts 1 to 140 characters; fail loudly rather than
// ever writing an entry that cannot be judged.
const maxCharacters = 140;
if (holiday.length === 0 || holiday.length > maxCharacters) {
  throw new Error(
    `Holiday must be 1-${maxCharacters} characters, got ${holiday.length}.`,
  );
}

// Write only inside the output directory the harness provides,
// falling back to /output when no directory is named.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, holiday, "utf8");
