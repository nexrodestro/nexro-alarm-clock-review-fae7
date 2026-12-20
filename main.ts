// Funniest One-Line Alarm Clock Review — make.fun entry.
// One line, written as a verified-owner product review: the joke is
// specific to this clock's snooze button, not a generic morning gag.
// Measured: 92 chars / 102 UTF-8 bytes; entry.txt + newline sha256
// 27d71cfaff96f40aaba6c1e7355b102646480af52b5819a4bd14c95c94ed6898.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "★☆☆☆☆ Snooze is 4mm from OFF. My half-awake thumb has failed that exam 214 mornings running.";

if ([...line].length !== 92) {
  throw new Error(`entry must be exactly 92 characters, got ${[...line].length}`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
