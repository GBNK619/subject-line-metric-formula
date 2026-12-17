// subject-line-metric-formula — writes one reusable cold-email subject-line
// formula with a filled example to entry.txt in MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ENTRY =
  "Formula: [metric] in [timeframe] for [team], no [pain]. Example: “14 fewer tickets a week for Maya's support team, no new dashboard”";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace only.");
  }
  const characterCount = [...text].length;
  if (characterCount > 280) {
    throw new Error(
      `Entry text is ${characterCount} characters, exceeding the limit of 280 characters.`,
    );
  }
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount >= 40) {
    throw new Error(
      `Entry text is ${wordCount} words, reaching or exceeding the limit of under 40 words.`,
    );
  }
  if (!/\[[^\]]+\]/.test(text)) {
    throw new Error("Entry text is missing a bracketed placeholder such as [metric].");
  }
  if (!text.includes("Example:")) {
    throw new Error('Entry text is missing the "Example:" label for the filled example.');
  }
}

function main(): void {
  validateEntry(ENTRY);
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(destination, { recursive: true });
  writeFileSync(join(destination, "entry.txt"), ENTRY, { encoding: "utf8" });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
