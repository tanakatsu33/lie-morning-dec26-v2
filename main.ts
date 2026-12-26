import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I tell myself I will get up on the second alarm, the one set for 6:47 because 6:45 felt too official, and that today I will finally stop negotiating with the snooze button like it is a landlord who might let me stay.";

if (text.trim().length === 0 || text.length > 240 || /[\r\n]/.test(text)) {
  throw new Error("Text must be non-empty, at most 240 characters, and contain no newline.");
}

// Keep the fixed payload at the required UTF-8 byte length.
if (Buffer.byteLength(text, "utf8") !== 216) {
  throw new Error("Text must be exactly 216 UTF-8 bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
