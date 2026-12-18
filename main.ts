import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cold-email subject formula: counted buyers, zero collected, a page
// that died at an exact time and is still down, timestamps as proof.
const dash = "\u2014";
const ask = "Want the timestamps?";
const formula =
  "Formula: [Name], [number] buyers, $0 collected " +
  dash +
  " your [page] died at [time], still down. " +
  ask;
const example =
  "Example: Omar, 214 buyers, $0 collected " +
  dash +
  " your payment page died at 9:14 a.m., still down. " +
  ask;
const entry = formula + " " + example;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
