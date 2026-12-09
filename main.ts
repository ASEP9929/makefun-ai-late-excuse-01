// One Line, One Excuse: The AI Runs Late
// Writes a single short line: the funniest excuse an AI assistant
// can give for being late to work. Output goes to /output/entry.txt
// (created locally if missing). The line must be 1-140 chars.
//
// The joke: the assistant does not just oversleep like a human — it
// turns its own lateness into a piece of analysis, and the analysis
// itself picks snoozing. The punch lands on the last two words.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my alarm went off, I hit snooze, then ran a cost-benefit analysis and snoozing won.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`chars: ${LINE.length}`);
