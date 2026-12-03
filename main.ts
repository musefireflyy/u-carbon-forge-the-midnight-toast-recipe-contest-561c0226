// The Midnight Toast Recipe Contest — one slice, four pantry items.
// Builds the recipe text and writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

function buildToast(): string {
  const steps = [
    "Midnight Toast: Take one thick slice of bread, butter it generously, and toast until golden.",
    "Spread with peanut butter, drizzle with honey, and eat it standing in the kitchen at midnight, like nature intended.",
    "Sweet, salty, crunchy — ready in three minutes, no pan to wash.",
    "Tip: swap the honey for jam if that's what the pantry holds.",
  ];
  return steps.join(" ");
}

const toast = buildToast();

// Cap is 600 characters, and the brief wants one slice with at most
// four pantry items: bread, butter, peanut butter, honey. Check the
// length before writing so an over-cap entry never reaches the gate.
if (toast.length < 1 || toast.length > 600) {
  throw new Error(`toast recipe is ${toast.length} chars, cap is 600`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", toast, "utf8");
