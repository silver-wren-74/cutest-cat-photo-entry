// Cutest Cat Photo Contest — entry program (program/v1).
// Reads the chosen cat photo (cat.jpg, shipped in this repo) and writes its
// bytes verbatim to /output/entry.png. The gate accepts a whole JPEG at that
// path, at most 1 MiB and 1024x1024 pixels; the shipped photo is a 1024x1024
// JPEG of 182,706 bytes. Deterministic: same input, same output, exit 0.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "cat.jpg");
const outDir = "/output";
const outPath = join(outDir, "entry.png");

const bytes = readFileSync(inputPath);

// Parse JPEG dimensions from the first Start-Of-Frame marker (0xFFC0/0xFFC2).
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  let i = 2; // skip SOI (FFD8)
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) throw new Error("not a JPEG stream at offset " + i);
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      return { width, height };
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  throw new Error("no SOF marker found");
}

const { width, height } = jpegDimensions(bytes);

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);

console.log(`input: ${inputPath} (${bytes.length} bytes, ${width}x${height})`);
console.log(`wrote: ${outPath} (${bytes.length} bytes, ${width}x${height})`);
