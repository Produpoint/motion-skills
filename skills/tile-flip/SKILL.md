---
name: tile-flip
description: Build a tile-flip reveal - a grid of tiles turns over in a diagonal wave, each lifting as it flips, and lands as the user's picture (or flips from a before picture to an after one), with a glare sweep and a slow push, rendered to MP4 with HyperFrames. Use when the user types /tile-flip or asks for a mosaic reveal, a flip transition, a before/after reveal, or a dramatic way to show a screenshot, poster or photo.
---

# /tile-flip: a wave of tiles turns over into your picture

**What you get:** your picture (an app screen, a poster, a photo) starts as a grid of accent-coloured tiles with small
gaps. A wave travels across from a corner: each tile lifts toward the camera, turns over and lands as its piece of the
picture, and the gaps close with a little spring. When the last tile lands the picture is sealed into one, a glare
sweeps across it and a shadow settles under it, all on one slow push-in. Optionally the tiles start as a "before"
picture. 3.2 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/tile-flip/template" ./tile-flip`
3. **Material:** one picture. Copy it into `./tile-flip/assets/` and set `CONFIG.image`. It keeps its own shape and
   fits the frame: a phone screen fills a vertical frame best, a website screen a square one. With none, the bundled
   demo app screen (made up) is used: say so. For a before/after, put the before picture in `CONFIG.from` (it should
   have the same shape). Optional `CONFIG.title`, at most ~5 words.
4. Check, snapshot at `0,0.7,1.3,3.1` and look (the wave mid-way, the finished picture whole with rounded corners and
   no seams, nothing outside the frame), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./tile-flip`

## The craft inside
- **A wave, not a random scatter.** Each tile waits by its distance from the start corner, so the eye follows one
  front travelling across the picture.
- **Lift while turning.** A tile rises toward the camera at the middle of its flip and settles back: real 3D, with a
  hint of a wobble (neighbours tilt opposite ways).
- **Gaps close on a spring.** Tiles start at 90% size and grow to touch on `back.out`: the picture snaps together.
- **Seal it.** The moment every tile has landed, one whole copy of the picture covers the tiles: no hairline seams,
  and the outer corners round off.
- **Reward the landing.** A single glare sweep and the shadow arriving tell the viewer it is done.
- **Frame 0 is already a designed grid,** never an empty frame.

## Tuning
| They say | Change |
|---|---|
| bigger, chunkier tiles | `tiles` 5 |
| finer mosaic | `tiles` 11 (more tiles take longer to render) |
| faster | `wave` 0.8, `flip` 0.55 |
| start from the middle | `from_corner: "center"` |
| match my brand | `colors.accent` (the tiles), `colors.bg1`/`bg2` (the ground) |
| a before/after | `from: "assets/before.jpg"` |
