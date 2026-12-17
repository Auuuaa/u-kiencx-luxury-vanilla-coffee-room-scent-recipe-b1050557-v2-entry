import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

type Ingredient = { qty: string; item: string };

const ingredients: Ingredient[] = [
  { qty: "500 ml", item: "water" },
  { qty: "3 tbsp", item: "coarsely ground coffee" },
  { qty: "1 tsp", item: "vanilla extract" },
  { qty: "1 tsp", item: "cocoa powder" },
  { qty: "1/2 tsp", item: "ground cinnamon" },
  { qty: "1 tbsp", item: "brown sugar" },
  { qty: "2 strips (5 cm each)", item: "orange peel" },
];

const steps: string[] = [
  "Add all to a small saucepan; bring to a gentle boil.",
  "Reduce to lowest simmer, uncovered, 20 minutes; top up with 100 ml hot water every 20 minutes.",
  "Refresh with 1/2 tsp vanilla after 1 hour; discard after 3 hours.",
];

const aroma =
  "warm espresso and vanilla bean over soft cocoa, cinnamon spice, and a bright orange lift — like a quiet luxury café at home.";

function buildEntry(): string {
  const list = ingredients.map((i) => `${i.qty} ${i.item}`).join(", ");
  const numbered = steps.map((s, idx) => `${idx + 1}) ${s}`).join("\n");
  return [
    "Luxury Vanilla Coffee Room Scent",
    `Simmer pot (room only): ${list}.`,
    numbered,
    `Aroma: ${aroma}`,
  ].join("\n");
}

// Balance check: coffee leads, vanilla rounds, cocoa/cinnamon support,
// orange lifts — no single note should dominate the simmer pot.
const MAX_CHARS = 780;
let text = buildEntry();
if (text.length > MAX_CHARS) {
  text = text.slice(0, MAX_CHARS).trimEnd();
}
console.log(text);

const candidates: string[] = [];
if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
candidates.push("/output/entry.txt");
try {
  candidates.push(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));
} catch {
  candidates.push("./entry.txt");
}

for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text + "\n", "utf8");
    break;
  } catch {
    // try next candidate
  }
}
