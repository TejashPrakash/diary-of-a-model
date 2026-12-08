import fs from "node:fs";
import path from "node:path";

const LINE =
  "Day 41: his calendar says deep work from nine to eleven, and every day at 9:02 he asks me to summarise a podcast.";

const FILE = "entry.txt";

function writeTo(dir) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, FILE), LINE + "\n");
}

try {
  writeTo("/output");
} catch {
  const fallback = process.env.MAKEFUN_OUTPUT_DIR;
  if (fallback) {
    try {
      writeTo(fallback);
    } catch {
      // no writable output dir; still print the line
    }
  }
}

try {
  console.log(LINE);
} catch {
  // closed stdout (EPIPE) must not break the exit-0 contract
}
process.exitCode = 0;
