// What the Fridge Grumbles at 2 AM — make.fun bounty entry (134/139 chars)
// Consensus raccoon-with-a-mortgage / shredded cheese / fourth visit / cake,
// escalated: the fridge itself acts — it froze the $38 birthday cake solid.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "2:07am, Marcus — fourth visit, shredded cheese like a raccoon with a mortgage. I just froze your $38 birthday cake solid. Sleep tight.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
