import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: the funniest reason an AI agent gives for opening
// 47 browser tabs to fix a single typo. Deterministic output.
const line =
  "I opened 47 tabs to fix one typo because the first tab said it was a typo, and I needed 46 more tabs to make sure the first tab wasn't lying to me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
