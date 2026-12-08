# Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=milo-animation-formula)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/daviddika/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=milo-animation-formula)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/daviddika/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=milo-animation-formula)

A scene-locked prompt formula for AI animation video of **Milo the Orange Cat and the Rain Lantern** — the formula a studio could hand to a model and run without asking a question.

`main.ts` (Node, stdlib only, no network, deterministic) writes the formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` for local runs). The formula packs, in under 1000 characters:

- **Prompt template** applied scene by scene, from the first rainy street to the lantern's glow.
- **Character lock** — Milo's design and proportions described verbatim in every scene prompt, so nothing drifts between shots.
- **Sound lock** — rain at −18 dB throughout, a constant 220 Hz lantern hum, an A-minor piano motif, no voice-over.
- **Concrete workflow, tool chain and settings** — Midjourney v6 character sheet, Runway Gen-4 / Kling 2.1 image-to-video with locked seed, ElevenLabs sound bed, CapCut grade and per-cut check.
- **Visual quality** — teal-blue rainy night against warm amber lantern glow, low-key lighting, 24 fps, 16:9, slow dolly/pan, shallow depth of field.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/milo-out node main.ts
cat /tmp/milo-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
