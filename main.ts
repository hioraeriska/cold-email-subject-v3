import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const halves = [
  "Formula: [Name], [number] buyers, $0 collected \u2014 your [page] died at [time], still down. Want the timestamps?",
  "Example: Omar, 214 buyers, $0 collected \u2014 your payment page died at 9:14 a.m., still down. Want the timestamps?",
];
const entry = halves.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
