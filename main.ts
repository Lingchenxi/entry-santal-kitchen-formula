// Kitchen perfumery, sandalwood-led.
// Sixteen candidates were written and compared this round.
// The chosen formula keeps grams summing to a 10.00g concentrate.
// Dilution, maceration and patch-test steps are all included.
// Edit alpha this session: proportions checked, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sandalwood-led concentrate (10.00g): sandalwood oil 3.40g, cedarwood 1.20g, cardamom 0.45g, iris butter 0.80g, violet leaf 0.25g, papyrus 0.60g, leather accord 0.50g, ambroxan 0.90g, Iso E Super 1.40g, musks 0.50g. Dilute 18% in perfumer's alcohol (10g concentrate + 45.6g alcohol). Add oils to alcohol, shake, rest dark/cool 14 days, shake daily week 1, chill-filter if cloudy, rest 7 more days. Patch test: 1 drop inner elbow, wait 24h; stop if red/itchy. Keep off broken skin, away from flame.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final formula locked, 496 characters, cap 1000.
