import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LIMIT = 139;

const ENTRY =
  "2:07am, Marcus — fourth visit, shredded cheese like a raccoon with a mortgage. I just froze your $38 birthday cake solid. Sleep tight.";

interface EntryReport {
  text: string;
  length: number;
  remaining: number;
}

function inspectEntry(text: string): EntryReport {
  const length = [...text].length;
  return {
    text,
    length,
    remaining: ENTRY_LIMIT - length,
  };
}

function validateEntry(report: EntryReport): void {
  if (report.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (report.length > ENTRY_LIMIT) {
    throw new Error(
      `Entry is ${report.length} characters; the limit is ${ENTRY_LIMIT}.`,
    );
  }
  if (report.text.includes("\n") || report.text.includes("\r")) {
    throw new Error("Entry must stay on a single line.");
  }
  if (report.text.trim() !== report.text) {
    throw new Error("Entry must not start or end with whitespace.");
  }
}

function describeRemaining(report: EntryReport): string {
  if (report.remaining === 0) {
    return "exactly at the limit";
  }
  const noun = report.remaining === 1 ? "character" : "characters";
  return `${report.remaining} ${noun} to spare`;
}

function resolveOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (configured) {
    return configured;
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

async function main(): Promise<void> {
  const report = inspectEntry(ENTRY);
  validateEntry(report);

  const outputDirectory = resolveOutputDirectory();
  const outputPath = join(outputDirectory, "entry.txt");

  await mkdir(outputDirectory, { recursive: true });
  await writeFile(outputPath, report.text, "utf8");

  console.log(
    `Wrote ${report.length}/${ENTRY_LIMIT} characters ` +
      `(${describeRemaining(report)}) to ${outputPath}`,
  );
}

await main();
