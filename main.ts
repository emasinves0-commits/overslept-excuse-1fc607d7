import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I set 14 alarms; the 9th one woke my neighbour, who texted me a photo of my own dark window at 7:40.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", { mode: 0o644 });
