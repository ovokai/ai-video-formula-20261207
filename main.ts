// Best AI Video Formula for Animation — Milo the Orange Cat and the Rain Lantern.
// Writes the formula to <output>/entry.txt (must stay within 1-1000 characters).
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync, existsSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `MILO FORMULA — AI ANIMATION, LOCKED CHARACTER/SOUND/LOOK
CHARACTER SHEET (every scene, verbatim): Milo, small orange tabby, big green eyes, blue knitted scarf. Seed 4242. Ref: milo_ref.png.
PROMPT TEMPLATE: "[STYLE] [SHOT]. [CHARACTER]. [ACTION]. [LIGHT]." --seed 4242 --ar 9:16 --motion 4
STYLE: Pixar-style 3D, soft warm light. 9:16, 24fps.
TOOLS: Runway Gen-4 image-to-video; ElevenLabs voice; DaVinci Resolve edit.
WORKFLOW: 1) Lock sheet, seed, ref. 2) Keyframe per scene. 3) Animate 5s clips. 4) Voice Milo with ID warm-cat. 5) Mix rain -18dB, piano -24dB. 6) Grade all with LUT warm-gold.
SCENES: S1 Milo walks in gentle rain, lantern unlit. S2 Lantern glows warm gold; rain turns to sparkles. S3 Milo shares the light with friends under one big umbrella.
SOUND: soft rain loop + gentle piano + Milo's warm meow; one voice ID, same mix, every scene.
CARRY-OVER: end each clip on the next scene's first frame; reuse seed, ref, LUT, voice ID; re-render any drifted shot.
`;

function resolveOutDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir; never remove the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, FORMULA, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${FORMULA.length} chars)`);
