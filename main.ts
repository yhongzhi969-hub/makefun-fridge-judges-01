import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exactly one short sentence: the fridge reports the fourth 2 AM door-open
// to the family group chat, deadpan, taking nothing off the shelf.
const line =
  "Family, this is the fridge: he's opened me four times since 2 AM and taken nothing — someone please tell him the answer isn't in here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
