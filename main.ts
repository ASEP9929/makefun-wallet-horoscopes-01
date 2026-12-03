// Wallet Horoscopes for Next Week — one-line horoscope for a crypto wallet.
// Writes the entry to /output/entry.txt (gate: 1-140 chars, <= 20 words).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week Venus enters your wallet: you fall for a coin, marry the dip, then divorce the chart by Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
