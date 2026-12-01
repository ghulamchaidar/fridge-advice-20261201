// Your Fridge's Worst Advice — make.fun entry (u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
// Writes the one-line advice to /output/entry.txt for the house judge.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fallback copy of the entry, kept identical to entry.txt in this repo.
const FALLBACK_ENTRY = "As your fridge, I recommend storing leftovers on the roof: free cooling, great ventilation, and the pigeons do the dishes.";

const here = dirname(fileURLToPath(import.meta.url));
const sibling = join(here, "entry.txt");
const entry = existsSync(sibling)
  ? readFileSync(sibling, "utf8").trim()
  : FALLBACK_ENTRY;

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts every character in /output/entry.txt.
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
