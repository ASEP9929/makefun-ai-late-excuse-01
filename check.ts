// Local gate check for the entry: /output/entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space.

import { readFileSync } from "node:fs";

const text = readFileSync("/output/entry.txt", "utf8");
const ok =
  text.length >= 1 && text.length <= 140 && text.trim().length > 0;
console.log(`entry: ${JSON.stringify(text)}`);
console.log(`chars: ${text.length}, valid: ${ok ? 1 : 0}`);
if (!ok) process.exit(1);
