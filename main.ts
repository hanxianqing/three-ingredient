import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3-Ingredient Home Recipe That Tastes Expensive: at most 160 characters.
// Exactly three ingredients up front (chicken thighs, lemons, butter), then
// the trick in exact numbers: 9 untouched minutes skin-down, a 1-minute
// flip, 40 seconds basting in foaming lemon butter, priced like a bistro.
const LINE =
  "Chicken thighs, lemons, butter: sear skin-down 9 untouched minutes, flip for 1, baste in foaming lemon butter 40 seconds; tastes like a $38 bistro plate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-160 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
