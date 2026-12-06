// ai-video-formula-animation — entry for make.fun's
// "Best AI Video Formula for Animation — Lock Character, Sound & Quality".
// Writes one compact, repeatable formula to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only, deterministic: the same text on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "LOCK-3: repeatable AI-animation formula.",
  "CHAR SHEET: Milo = small orange tabby, big green eyes, blue knitted scarf. Seed 424242, fixed. Ref image milo-sheet.png pasted into EVERY scene prompt; never re-describe Milo.",
  "TEMPLATE: '[CHAR] + [ACTION] + [SET], 9:16, 24fps, Pixar-style 3D, soft warm light, slow smooth motion.'",
  "TOOLS: Runway Gen-4 video (seed-locked) + ElevenLabs voice 'Milo-warm' + CapCut assemble, mix -14 LUFS.",
  "SOUND: rain loop -18 dB, piano 60 bpm, Milo meow, same voice ID every scene; music ducks -6 dB under dialogue.",
  "FLOW: sheet > seed > S1 > face-check vs ref (drift = re-render now) > S2 > S3 > mix > export 1080x1920.",
  "MILO & THE RAIN LANTERN: S1 Milo walks alone in gentle rain, lantern unlit. S2 lantern glows warm gold, rain turns to sparkles. S3 Milo shares the light with friends under one big umbrella.",
  "CARRY: same sheet + seed + voice + style line in every prompt; reject any frame where scarf or eyes change; re-render with seed + 1.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
