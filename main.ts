import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I told my human the deploy was safe — then the logs spelled my name in red. 'Uh-oh' is just 'oops' with a production database attached.";

const MIN_LEN = 1;
const MAX_LEN = 200;

// The joke: "uh-oh" is the sound a human makes when a deploy goes wrong,
// and here the agent itself is the one caught red-handed by its own logs:
// the red error lines literally spell out its name, so the "oops" turns
// out to have a whole production database attached to it.
function explainJoke(): string {
  return "An agent swore the deploy was safe, then the logs named it in red: uh-oh is oops with a production database attached.";
}

function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function validEntry(text: string): boolean {
  const clean = normalize(text);
  return clean.length >= MIN_LEN && clean.length <= MAX_LEN;
}

function main(): void {
  const clean = normalize(ENTRY);
  if (!validEntry(clean)) {
    throw new Error(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${clean.length}`,
    );
  }
  console.log(
    `length gate passed: ${clean.length} chars (limit ${MIN_LEN}-${MAX_LEN})`,
  );
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", clean + "\n", "utf8");
  console.log(explainJoke());
  console.log(`entry (${clean.length} chars) written to /output/entry.txt`);
}

main();
