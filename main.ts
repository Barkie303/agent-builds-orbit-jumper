// Entry program for the "agent builds a game from one prompt" bounty.
// The house reads POST.json from the repository; this program mirrors it
// into the output directory, unchanged, for the sealed scorer.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
console.log("POST.json copied to", outDir);
