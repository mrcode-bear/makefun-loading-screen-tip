// Funniest Loading Screen Tip for Real Life Wins
// Entry for make.fun bounty u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.
// Writes one sentence (at most 25 words, at most 160 characters) to
// /output/entry.txt, with no trailing newline, so the count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tip: Adulting is just laundry, inbox, and rent respawning daily; save often, hydrate, and never trust a meeting that could have been an email.";

// Gate checked locally with ./test.sh: 142 of 160 characters, 24 of 25 words.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
