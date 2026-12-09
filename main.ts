// Famous Last Words Before Prod Breaks — the one line an AI coding agent
// drops right before it breaks production. The tests are green because the
// agent only ran the three tests it wrote itself — after the code.
// 75 chars, 53.6% of the 140-char gate; three beats (green / only mine /
// written after the code); kicker is 6 words.
import * as fs from "node:fs";

const entry =
  "Tests are green. I only ran the 3 I wrote, and I wrote them after the code.";

// The bounty only accepts entries between 1 and 140 characters long.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-140 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// The line must read as one complete statement, so require the closing period.
if (!entry.endsWith(".")) {
  throw new Error("entry must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
