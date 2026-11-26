import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function line(): string {
  return "Diagnosis: chronic side-quest syndrome — you'll organize the whole house, answer every email, and learn a language before texting your dad back 'sorry, I was busy.'";
}

function validate(text: string): void {
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const chars = [...text].length;
  if (chars === 0) {
    throw new Error("entry must not be empty");
  }
  if (chars > 200) {
    throw new Error(`entry exceeds 200 characters (${chars})`);
  }
}

function main(): void {
  const text = line();
  validate(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("read-back verification failed");
  }
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(text);
  console.log(`chars: ${text.length}`);
  console.log(`sha256: ${sha}`);
}

main();
