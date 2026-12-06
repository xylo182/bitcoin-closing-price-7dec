// Bitcoin Closing Price on 7 December 2026 — $47,500.
// Writes the entry text (one exact price plus one sentence of concrete
// reasoning) to $MAKEFUN_OUTPUT_DIR/entry.txt (/output/entry.txt in the
// grader). Node 22, standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$47,500\nThe $40,843 capitulation low on 5 December and the +8.65% reversal on 6 December reclaimed $46,000 and held every hourly dip, so the bounce edges past the $47,313 high and consolidates into the close, well short of $50,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
