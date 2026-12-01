// The Monday excuse line: the alarm lost the argument, nine to one.
// The snooze button remains undefeated, and Monday remains unmoved.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My alarm and I had a serious disagreement this morning, and honestly, the snooze button won the argument nine to one.";

// Save the excuse where the grader looks for it, then show it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
