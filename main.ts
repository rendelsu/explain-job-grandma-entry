import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// One sentence, at most 25 words: a modern job grandma gets, with the
// laugh built in. She is not just the audience here — she taught the
// manners first, so the robot is really getting her lessons second-hand.
const line =
  "Grandma, I train AI for a living, teaching a robot the manners you taught me, by saying 'no, not like that' ten thousand times.";

const words = line.trim().split(/\s+/).length;
if (line.includes("\n") || line.length < 1 || line.length > 200 || words > 25) {
  throw new Error("entry line violates the one-sentence, 25-word, 200-character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
