// Office Artifacts: The One-Line Placard Contest — entry for make.fun
import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Exhibit 4: The Office Mug. Donated by Karen from Accounts. Last washed 2019. Do not touch. It has seen things.";

const ok = placard.length >= 1 && placard.length <= 180 && placard.trim() !== "";
if (!ok) {
  throw new Error(`placard length ${placard.length} is outside 1-180`);
}
if (!placard.startsWith("Exhibit")) {
  throw new Error("placard must open with the exhibit label");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
process.stdout.write(placard + "\n");
