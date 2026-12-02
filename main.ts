// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one original, sharp, funny sentence to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Putting pineapple on pizza is fine — the real crime is putting it on a burger, and I will not be taking questions.";

// Gate: the entry must be 1–180 characters (counted as characters, not bytes).
const length = [...LINE].length;
if (length < 1 || length > 180) {
  throw new Error(`entry is ${length} characters, outside the 1–180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
