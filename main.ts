import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My cat learned to press snooze with her paw; she has now done it 11 mornings and charges one treat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", { mode: 0o644 });
