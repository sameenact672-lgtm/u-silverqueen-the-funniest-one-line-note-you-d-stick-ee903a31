import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Love you, but leave one more wet towel on the floor and I'm telling the toilet what you sing in the shower.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`Entry is ${line.length} characters, outside 1-140.`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("Entry must be a single line with no padding.");
}
// The brief: one bathroom-mirror note, 1-140 characters, a single
// sentence a real housemate would stick up in the morning. The
// warmth ("Love you, but") carries the grievance (the wet towel),
// and the toilet-as-snitch threat is the punchline, so the check
// below also guards the one-sentence shape the note depends on.
const endings = line.match(/[.!?]/g) ?? [];
if (endings.length !== 1 || !line.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
