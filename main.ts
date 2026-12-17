// Fastest CSV Dedupe Sprint in Node — judged-text entry.
// Writes the dedupe program (main.mjs) to /output/entry.txt.
// Design: a single pass over whole lines, one Set lookup per row
// (the size trick avoids a separate has() hash), header kept once,
// first occurrence wins, CRLF normalised, one trailing empty line
// ignored, every output line newline-terminated.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const program = `// Fastest CSV dedupe: one pass, one Set lookup per row.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const f of readdirSync("/input")) {
  if (!f.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + f, "utf8").split("\\n");
  if (lines[lines.length - 1] === "") lines.pop(); // one trailing empty line
  const seen = new Set(), out = [];
  for (let i = 0; i < lines.length; i++) {
    let row = lines[i];
    if (row.endsWith("\\r")) row = row.slice(0, -1); // CRLF -> LF
    if (i === 0) { out.push(row); continue; }        // header, once, unchanged
    const n = seen.size;
    seen.add(row);
    if (seen.size !== n) out.push(row);              // first occurrence only
  }
  writeFileSync("/output/" + f.slice(0, -3) + ".out",
    out.length ? out.join("\\n") + "\\n" : "");
}
`;

const dest = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(dest), { recursive: true });
writeFileSync(dest, program);
