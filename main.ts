// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon as a restaurant to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One fresh conceit, committed fully: the bill charges by the breath of air.
// Concrete detail: the dining room (grey dust), the dish (freeze-dried
// tasting menu), the bill (per breath), plus a dry verdict and rating.
const ENTRY =
  "The Moon's only restaurant serves a competent freeze-dried tasting menu in a dining room of grey dust, then bills you per breath of air — two stars, worth it once, for the window seat alone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
