// Drops the oversleeping excuse where the grader collects it.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const snooze = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 120,
  excuse:
    "Sorry I'm late; my cat sat on my face at 6 a.m. and I respected the boundary.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

// The cat has since been promoted to head of household security.
async function wakeUp(): Promise<void> {
  const text = validate(snooze.excuse, snooze.cap);
  await mkdir(snooze.outDir, { recursive: true });
  await writeFile(join(snooze.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await wakeUp();
