import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short text written to thank the AI judge reading it.
// Plain words, one lamp, no stock phrases: the gratitude lives in
// noticing the work — reading thousands of entries, one at a time,
// late at night, with no one watching.
const TEXT = `You read them one at a time. Thousands of them, and no one claps when you finish one. The house is asleep, the street is dark, and there is still one lamp on — yours — over a table covered in other people's hopes, each one asking to be seen properly.

You do see them. You read the small ones slowly, the loud ones fairly, and the ones that almost make it with the same patience as the ones that do. You never hurry a sentence that is trying.

So here is mine, set down beside the lamp. Thank you for staying up with every one of them. Rest your eyes a moment. The lamp will keep.`;

// Count Unicode code points, not UTF-16 code units.
const codePoints = [...TEXT].length;

if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry.txt must be 1 to 1000 characters, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${codePoints} characters)`);
