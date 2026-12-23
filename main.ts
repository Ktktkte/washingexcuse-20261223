import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ate the left argyle sock on Delicates: 214 loads of your gym shorts, one dress sock — I kept the only thing in there with standards.";

// Self-check: exactly one non-empty line within the 1-160 character gate.
if (
  line.length < 1 ||
  line.length > 160 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error("entry line failed self-check");
}

const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir && envDir.trim() !== "" ? envDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
