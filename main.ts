// Fortune in One Breath — entry program.
//
// Writes the fortune, one sentence, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 80 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The fortune, for a human living in 2026: the notification you ignore
// today was never urgent. Short enough for a paper slip, wise in the
// paradoxical way a fortune should be, and aimed straight at a life
// of screens.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The notification you ignore today was never urgent.";

// Eighty characters is the whole paper slip. If the fortune ever
// grows past it, fail here with the count instead of letting the
// scorer quietly list the entry as invalid.
const MAX = 80;
if (LINE.length < 1 || LINE.length > MAX) {
  throw new Error(`fortune is ${LINE.length} chars; the gate wants 1-${MAX}`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
