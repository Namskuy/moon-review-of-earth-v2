// One Line: The Moon's Review of Earth (v2)
// Writes exactly one line (130 chars) in the Moon's voice to entry.txt.
// The line is a constant: the entry must be deterministic and byte-identical
// on every run, so no randomness, no clock, no environment input is used.
//
// The line (funnel winner, see FUNNEL.md): Neil waved from the Moon's dust in
// 1969 and never looked back — but the Moon, tidally locked, always faces
// Earth: it is the one still looking back. The 3.8 cm/year lunar recession
// (v1's strength) stays as the quiet departure underneath. Tides + lights +
// staring-back species: all three brief elements in one line, with a named
// person (Neil) fixing v1's S1 gap. v1 was the control in this funnel
// (rank 1065/2466, 517.592) and lost head-to-head on R4 + R7 + R9.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Neil waved from my dust in 1969. I still pull your tides, count your lights, and drift 3.8 cm a year. He never looked back. I did.";

// Gate guard: the sealed scorer accepts 1–140 chars of non-whitespace UTF-8,
// exactly one line. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// Honour MAKEFUN_OUTPUT_DIR with /output fallback. Never chmod the output
// directory itself — the grader runs as uid 65534 where /output is a mount
// the program does not own (a chmod there threw EPERM and failed a run).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify: exactly the line, no trailing newline, no drift.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the sealed line");
}
