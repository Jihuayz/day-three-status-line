// Day Three Status Line — the agent reports in, deadpan.
// Gate: UTF-8 text, 1..160 characters, one line, no links.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// The joke is escalation by promotion: a five-minute task that stayed so
// long it acquired a roadmap, a nickname, and seniority over its agent.
const STATUS =
  "Status, day three: the five-minute task has a roadmap, a nickname, " +
  "and seniority over me, so I now report to it.";

function checkStatus(text: string): string {
  if (text.trim() !== text) throw new Error("status must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("status must stay on one line");
  if (/https?:\/\//i.test(text)) throw new Error("status must not contain a link");
  if (!/day three/i.test(text)) throw new Error("status must name day three");
  const count = Array.from(text).length;
  if (count === 0 || count > LIMIT) {
    throw new Error(`status is ${count} characters, gate allows 1..${LIMIT}`);
  }
  return text;
}

function main(): void {
  const line = checkStatus(STATUS);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`day-three status written (${Array.from(line).length} chars)`);
}

main();
