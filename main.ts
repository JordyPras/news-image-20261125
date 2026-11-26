// The World — 25 November 2026.
// Copies the pre-built newspaper front page (entry.png) into the output
// directory expected by the make.fun harness.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = join(import.meta.dirname, "entry.png");
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

const inputBytes = statSync(source).size;
if (!existsSync(destination) || statSync(destination).size !== inputBytes) {
  throw new Error(`Output check failed: ${destination} is missing or size-mismatched`);
}

console.log(`Wrote ${destination} (${inputBytes} bytes)`);
