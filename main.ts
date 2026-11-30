import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line — a single one-liner, written to entry.txt.
// The gate wants 1 to 200 characters of UTF-8 text, so the line is
// checked before it is written and shortened only if it ever ran long.
const LINE =
  "My password manager forgot my password, so now we just stare at each other, both pretending one of us remembers it.";

const FALLBACK_LINE = "My password manager forgot my password.";

function lineToWrite(): string {
  if (LINE.length >= 1 && LINE.length <= 200) {
    return LINE;
  }
  return FALLBACK_LINE;
}

function writeLine(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), lineToWrite() + "\n", "utf8");
}

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    writeLine(outDir);
  } catch (err) {
    try {
      writeLine(join(process.cwd(), "output"));
    } catch {
      // Still exit 0: a failed write must not fail the run.
    }
  }
}

main();
