// Rapid BTC Call Sprint — entry generator (Node, stdlib only).
// One tight sentence: Bitcoin sweeps lower after the sub-$46,000 break,
// into the $41,100 bid wall, as perp open interest unwinds.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin sweeps the $46,000 break lower into the $41,100 bid wall as perp open interest unwinds, flushing weak longs before any base forms.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-140 (brief cap)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
