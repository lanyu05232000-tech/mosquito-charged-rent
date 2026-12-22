// Mosquito at 3 a.m., final version (2026-12-23): names the time
// (3:07), the place in the room (laundry chair) and the bite spot
// (left ankle, twice), in the mosquito's own smug voice.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m., laundry chair: two bites, left ankle, no tip — you snored through the tasting menu.";
if (line.length > 100) throw new Error("over the 100-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/100)`);
