// Four Words, One Room: The Line You Said Out Loud
// Writes one line of direct speech — said out loud in a room and
// immediately regretted — to /output/entry.txt. One line, no trailing
// newline, 119 characters, within the 140-character gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "At Dad's birthday dinner, my sister wheeled in the cake. \"Wait — that's not Dad's cake, that's the one for— oh. Oh no.\"";

// Gate guard: the entry must be a single line of 1–140 characters.
if ([...LINE].length > 140 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line fails the 140-character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verify: what landed on disk is exactly the line above.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("read-back mismatch on /output/entry.txt");
}
