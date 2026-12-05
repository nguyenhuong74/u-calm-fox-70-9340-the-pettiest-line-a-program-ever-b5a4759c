import { mkdirSync, writeFileSync } from "node:fs";

// Tightened: keep the 4mm detail, cut every word that does not sting.
const line =
  "My phone moved its flashlight button 4mm overnight, so now I take screenshots of my lock screen in the dark.";

if (
  line.trim().length < 1 ||
  line.length > 140 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
