import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, original, single-sentence excuse for arriving late:
// a twist on the classic good deed — the old man was crossing the
// road to get away from the helper. Plausible, specific, and the
// surprise lands in the second half of the sentence.
const EXCUSE =
  "Sorry I'm late — I helped an old man cross the road, then realised halfway across he was crossing it to get away from me.";

// Enforce the spec's gate before writing: 1–140 characters,
// not only whitespace, a single sentence.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse fails the gate: ${chars} characters`);
}
if ((EXCUSE.match(/\./g) ?? []).length !== 1) {
  throw new Error("Excuse must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
