// Post Your Agent's Desk on X — entry program (Node 22, standard library only).
//
// This program does exactly one thing: it copies POST.json from this
// repository into the output directory, where the house reads it. The
// entry itself is the X post: a short video of the setup where Luna the
// AI agent works, posted natively on X from @budipetirr with
// #AgentWorkspace and one of the account's make.fun play codes in the
// post's own text. The house reads the post's counts itself through
// FxTwitter; nothing this program writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// The two runs must write the same bytes: a plain byte copy is
// deterministic by construction.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository from this script's own location, never from the
// current working directory, so the copy works from any cwd.
const repoDir = dirname(fileURLToPath(import.meta.url));

const botDir = process.env.MAKEFUN_BOT_DIR ?? repoDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The harness provides the output directory; only ensure it exists.
// Never delete it: the grader mounts it and expects it to stay.
mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
} catch (err) {
  console.error(`Failed to copy POST.json out of the source directory ${botDir} into the destination directory ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}
