import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = [
  "2 A.M. CHILI-CRISP PEANUT SPAGHETTI — 1 serving, 12 minutes, no shop trip",
  "Need: 90 g spaghetti; 2 tbsp peanut butter; 1 tbsp soy; 2 tsp vinegar; 1 tsp sugar/honey; 2 tsp chili crisp (or 1/2 tsp flakes + 2 tsp oil); 1/2 tsp garlic powder; salt; peanuts/crumbs if handy.",
  "1. Boil spaghetti in water with 1 tsp salt, 1 minute shy of packet time. Save 120 ml pasta water; drain.",
  "2. Meanwhile whisk peanut butter, soy, vinegar, sugar, chili, garlic powder in your bowl. Stiff, grainy: right.",
  "3. Whisk in 60 ml hot pasta water a splash at a time until glossy and pourable, like warm tahini.",
  "4. Add noodles; toss hard 30 seconds, loosening with pasta water 1 tbsp at a time until strands shine and cling, no puddle below.",
  "5. Rest 60 seconds, top with peanuts/crumbs, eat at once: rich, nutty, vinegar-bright, chili heat blooming last.",
  "Pro tip: warm the bowl with the first splash of pasta water — cold ceramic makes peanut sauce seize into clumps, not coat.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card + "\n", "utf8");
console.log(`wrote ${card.length} characters`);
