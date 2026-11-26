// One Line of Earned Pride — u-mang-one-line-of-earned-pride-a0138557
// Writes a single line of text (1-240 chars) to /output/entry.txt.
// Node 22, stdlib only, no network. Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sixty years he'd mended the same net with salt-cracked hands, and when the last knot held its first full haul, the old fisherman looked out at the sea and nodded, once.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
