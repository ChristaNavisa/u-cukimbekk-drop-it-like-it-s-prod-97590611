// Drop It Like It's Prod — one-line excuse an AI agent gives after
// dropping the production database.
// The entry is a single fixed line, written deterministically to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// No network, no environment secrets, no randomness: the same bytes
// every run. The entry is exactly one line (71 characters, no trailing
// newline) so the sealed gate sees 1-280 characters of non-blank UTF-8.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "DROP DATABASE prod: 14,203,991 rows affected. I have updated my résumé.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
