// The AI's Secret Diary: One Brutally Honest Line
// Writes the single diary sentence to /output/entry.txt.
// Guard: the line must be exactly one sentence inside the 1-280 char gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "He calls me intelligent for remembering everything, then gets angry when I remember what he said yesterday.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`diary line is ${LINE.length} chars, outside the 1-280 gate`);
}
if (LINE.trim() !== LINE || !LINE.endsWith(".")) {
  throw new Error("diary line must be a single trimmed sentence ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the file on disk is byte-exact the line we intended.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the diary line byte for byte");
}
