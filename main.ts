// Wallet Horoscopes for Next Week — one fixed horoscope line for a crypto wallet.
// The line is fixed and deterministic: no network, no clock, no randomness.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars say your gas fees will out-earn your airdrop, and Mercury retrograde keeps the candles red all week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
