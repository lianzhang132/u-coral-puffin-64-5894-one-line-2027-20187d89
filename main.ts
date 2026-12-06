import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One sharp, bold sentence (max 200 chars) predicting Bitcoin, gold or AI
// in 2027. The judge weighs boldness first, then wit, then punchiness:
// bold, specific and repeatable beats hedged, wordy and safe.
// Sharper second draft: same bold $150,000 call, but the wit does the work
// — the crash "flushed every leveraged tourist", and the punchline is that
// the price gets named by "the holders who never check the price".
const ENTRY =
  "Bitcoin hits $150,000 in 2027 because the December 2026 crash to $42,000 flushed every leveraged tourist, leaving only the holders who never check the price.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644); // exact mode, regardless of umask
