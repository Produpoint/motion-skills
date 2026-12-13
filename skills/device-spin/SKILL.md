---
name: device-spin
description: Build an app hero shot - a 3D phone with real thickness spins in from its back and settles at a three-quarter angle showing the user's app screenshot, with a moving glare, a soft glow and a slow drift, rendered to MP4 with HyperFrames. Use when the user types /device-spin or asks for a phone mockup animation, an app reveal, a 3D device shot, or a product hero for a mobile app.
---

# /device-spin: a phone spins in and shows your app

**What you get:** a phone built in 3D (a body with real depth, a camera bump on the back, a bezel, an island and a
glass glare) spins in from showing its back, lands at a three-quarter angle with your app screenshot on the screen,
then keeps drifting and floating slowly so the shot never freezes. The glare slides across the glass as it turns. An
optional title lands under the phone. 5 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/device-spin/template" ./device-spin`
3. **Material:** one phone screenshot (a real phone capture, about 9:19.5, e.g. 1170x2532). Copy it into
   `./device-spin/assets/` and set `CONFIG.screen`. With none, the bundled demo app (`assets/app.jpg`, a made-up
   dashboard) is used: say so. A desktop screenshot will be cropped hard: ask for a phone one, or use `/depth-tilt`.
   Set `CONFIG.title` (at most ~5 words, `<em>` on the accent word) or leave it `""`.
4. Check, snapshot at `0.2,0.8,1.8,4.8` and look (the back of the phone early, the screen sharp and whole at rest,
   the phone inside the frame), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./device-spin`

## The craft inside
- **Thickness sells the 3D.** The body is a stack of thin slices, so the edge shows as it turns. A flat card spinning
  reads as paper.
- **Start from the back.** The spin begins showing the back (`fromAngle` -200) and turns toward the viewer: the
  screen arrives as a reveal, not a slide-in.
- **One fast move, a long landing.** `expo.out` over 1.8 s: most of the turn happens in the first half second, then it
  eases in softly.
- **Rest at three-quarters, not straight on.** -20 degrees with a 7 degree top-down tilt shows the side and the screen
  together. Straight on looks like a flat screenshot.
- **The light moves with the phone.** The glare's position follows the rotation, which is what makes glass read as
  glass.
- **Never frozen.** After landing it keeps turning slowly (`drift`) and floats (`bobPx`).

## Tuning
| They say | Change |
|---|---|
| more drama | `fromAngle` -380 (a full extra turn), `spinTime` 2.2 |
| calmer | `fromAngle` -120, `drift` 5 |
| show the screen straighter | `restAngle` -10 |
| bigger phone | `height` 0.7 (it still fits the width) |
| match my brand | `colors.glow` (the halo behind), `colors.bg1`/`bg2` (the ground), `colors.body` (the phone) |
| a light phone | `colors.body: "#d9dbe0"` |
