import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original game pitch in exactly four lines: Name, Hook, Core loop, Why replay.
// The replay hook is the shuffled pantry — a new menu of ghosts every run.
const pitchLines = [
  "Name: Echo Pantry",
  "Hook: A cozy cooking roguelite where every dish you serve comes back as a ghost customer with a grudge.",
  "Core loop: In the first 30 seconds you grab a haunted ingredient, toss it in the pan, and plate it before the ghost at table three loses patience.",
  "Why replay: Every run shuffles the pantry ghosts, their cravings, and the curses they leave on your recipes, so no two menus ever repeat.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitchLines.join("\n") + "\n", "utf8");
