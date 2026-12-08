// Deterministic system-prompt line for fixing coding-agent failures, verified locally.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Never invent an API: search the codebase or docs first, and if the symbol is not found, stop and say so instead of guessing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
