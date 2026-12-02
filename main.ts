// BREAKOUT from one prompt — entry program for a make.fun video-on-X bounty.
// Node 22, standard library only.
//
// The entry is the post itself: an AI agent built a tiny neon Breakout browser
// game from a single prompt, filmed the prompt, the work and the finished game
// running, and ended the clip on make.fun's referral end card (referral code
// gaxmve4z). The video was posted natively on X from a public account with
// make.fun / @makefunai and the play code in the post's text; POST.json names
// that post. This program's only job is to hand the gate the three artefacts
// byte for byte: POST.json, video.mp4 and game.html.
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs it from another directory, so every path is built from
// import.meta.url plus the environment dirs — never a relative path.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The repo root is the directory holding this file. Both the source files and
// the output directory are resolved from absolute bases only: import.meta.url
// for the sources, MAKEFUN_OUTPUT_DIR for the destination. No relative path
// is ever used, so the program works from any working directory.
const SOURCE_DIR = dirname(fileURLToPath(import.meta.url));

const FILES = ["POST.json", "video.mp4", "game.html"];

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const name of FILES) {
  const src = join(SOURCE_DIR, name);
  const dst = join(OUTPUT_DIR, name);
  try {
    copyFileSync(src, dst);
  } catch (err) {
    console.error(`could not copy ${name} from ${src}: ${(err as Error).message}`);
    process.exit(1);
  }
  const bytes = statSync(dst).size;
  console.log(`copied ${name} (${bytes} bytes) -> ${dst}`);
}

// Proof the video survived the copy untouched: print its sha256.
const digest = createHash("sha256").update(readFileSync(join(OUTPUT_DIR, "video.mp4"))).digest("hex");
console.log(`video.mp4 sha256 ${digest}`);
writeFileSync(join(OUTPUT_DIR, "video.sha256"), digest + "  video.mp4\n");

console.log("BREAKOUT entry ready: POST.json + video.mp4 + game.html");
