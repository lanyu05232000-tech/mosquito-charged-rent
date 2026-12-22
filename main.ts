// Mosquito at 3 a.m.: names the time (3:07), the place in the room
// (laundry chair) and the bite spot (left ankle, twice), in the
// mosquito's own smug voice — you snored, I invoiced.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m. from the laundry chair: two bites on your left ankle — you snored, I invoiced.";
if (line.length > 100) throw new Error("over the 100-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/100)`);
