// SPDX-License-Identifier: MIT
// Scene-Locked: The Milo Animation Formula
// Entry program: writes the formula text to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). Node stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO — SCENE-LOCKED ANIMATION FORMULA
CHARACTER LOCK — use verbatim every scene: "Milo, a small orange tabby cat, round head, big amber eyes, pink nose, white chest patch, short tail, dark-orange rings; 2D storybook, soft cel shading, same proportions every shot."
SOUND LOCK — rain -18 dB throughout; lantern hum, 220 Hz sine, constant; piano motif, A minor; no voice-over; soft meows, purrs only.
VISUAL LOCK — teal-blue rainy night, warm amber lantern glow, low-key light, 24 fps, 16:9, dolly/pan, shallow depth of field.
WORKFLOW — 1) Midjourney v6, --ar 16:9 --style raw: character sheet + frame 1. 2) Runway Gen-4/Kling 2.1 image-to-video, motion 5, dolly-in, locked seed, 5s/scene. 3) ElevenLabs: rain + hum bed, piano -12 dB. 4) CapCut: teal-amber grade, rain overlay, cat-vs-sheet check each cut.
SCENES — S1 rainy street: Milo under an awning, lantern flickers on. S2 alley: Milo follows the glow. S3 doorway: lantern lights the door; Milo curls beside it, rain fades, hum holds.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
