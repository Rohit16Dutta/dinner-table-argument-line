// The Dinner Table Argument Line: writes one unpopular food opinion to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Holiday turkey is a dry formality we roast for six hours so the gravy has something to apologize for.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if ([...LINE].length > 180) throw new Error("line is over 180 characters");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${[...LINE].length} chars to ${outDir}/entry.txt`);
