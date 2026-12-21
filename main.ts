// One Image: A Snowman Waiting in Line for Hot Coffee — make.fun entry.
// The program writes the entry picture to /output/entry.png. The picture
// itself (image.jpg, beside this file) was generated for this contest:
// a snowman next in line at a cafe counter, clutching an oversized empty
// mug, leaning back from the steam yet determined to stay, a small melt
// puddle already forming under him. The gate accepts a whole PNG or JPEG
// in entry.png, so the picture ships as a quality-92 JPEG: the same
// 1024x1024 picture as a PNG would be over the 1 MiB cap, and quantizing
// it to fit would band the painterly shading. Deterministic: every run
// writes the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = fileURLToPath(new URL("./image.jpg", import.meta.url));
const MAX_BYTES = 1_048_576; // the gate's 1 MiB cap
const SIDE = 1024;

// The gate wants a whole PNG or JPEG of exactly 1024x1024 and at most
// 1 MiB. Check the shipped bytes here and fail loudly rather than hand
// the gate a picture it would refuse. Dimensions come from the JPEG
// start-of-frame segment (or the PNG IHDR, if the picture is ever
// swapped for a PNG).
function checkPicture(bytes: Buffer): void {
  if (bytes.length === 0 || bytes.length > MAX_BYTES) {
    throw new Error(`picture is ${bytes.length} bytes, cap is ${MAX_BYTES}`);
  }
  let width = 0;
  let height = 0;
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    // JPEG: walk segments to a start-of-frame marker (C0-CF except
    // C4, C8, CC), whose payload is precision, height, width.
    let at = 2;
    while (at + 4 <= bytes.length) {
      if (bytes[at] !== 0xff) break;
      const marker = bytes[at + 1];
      const length = bytes.readUInt16BE(at + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 &&
          marker !== 0xc8 && marker !== 0xcc) {
        height = bytes.readUInt16BE(at + 5);
        width = bytes.readUInt16BE(at + 7);
        break;
      }
      at += 2 + length;
    }
  } else if (bytes.subarray(1, 4).toString("latin1") === "PNG") {
    width = bytes.readUInt32BE(16);
    height = bytes.readUInt32BE(20);
  } else {
    throw new Error("picture is neither JPEG nor PNG");
  }
  if (width !== SIDE || height !== SIDE) {
    throw new Error(`picture is ${width}x${height}, gate wants ${SIDE}x${SIDE}`);
  }
}

// The grader reads /output/entry.png. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output so the entry can be tested
// locally without touching the real output directory.
function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.png");
}

function main(): void {
  const bytes = readFileSync(SOURCE);
  checkPicture(bytes);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  copyFileSync(SOURCE, path);
  console.log(`wrote ${bytes.length} bytes to ${path}`);
}

main();
