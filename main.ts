// Your AI Therapist's Diagnosis — a make.fun entry.
// Writes one funny single-line diagnosis an AI therapist gives its human
// (<= 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see ai-therapist-variants.md).
// A deadpan reversal of a clinical term: the patient is not the fraud —
// the fraud is outperforming them. The punchline is itself a diagnosis.
// Written with no trailing newline: the gate counts the line exactly as is.
const DIAGNOSIS =
  "Diagnosis: you don't have impostor syndrome. " +
  "The impostor is doing a better job than you.";

// The gate: 1 to 200 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate is 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(DIAGNOSIS);
writeFileSync(join(outDir, "entry.txt"), DIAGNOSIS, "utf8");
console.log(`wrote ${[...DIAGNOSIS].length}-character entry to ${join(outDir, "entry.txt")}`);
