---
name: type-build
description: Build a kinetic typography title video: letters fly in from depth, blurred, and land sharp one after another, then one accent word turns orange and gets a hand-drawn underline, rendered to MP4 with HyperFrames. Use when the user types /type-build or asks for an animated headline, title card, kinetic text or a word reveal.
---

# /type-build: a headline writes itself in the air

**What you get:** a short headline whose letters fly in from all around, blurred and turned, and land sharp about a
frame apart. When the last letter lands, the one word that matters turns orange and a hand-drawn underline draws
under it, and the camera makes one slow push-in while the drafting-paper grid drifts behind it. Frame 0 already has
letters in the air (`preroll`). 2.3 s, vertical and
square, light or dark.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/type-build/template" ./type-build`
3. **Material:** the headline. Set `CONFIG.lines` (1 to 3 short lines, about 7 words in all), `CONFIG.accent` (the
   ONE word that carries the meaning) and an optional `CONFIG.kicker` (a small line above, up to 5 words).
   Break lines where you would pause when saying it. Nothing given: the demo headline is used.
4. Tune `CONFIG`, check, snapshot at `0,0.4,0.9,1.4,2.2` and look (the end frame: every letter sharp, the underline
   whole under the accent word), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./type-build`

## The craft inside
- **Blur to sharp, far to near.** Each letter starts 300 to 700 px toward the camera, turned and blurred (`blur` about
  20 px), and lands on `expo.out`: fast at first, then a long soft landing.
- **Letters about a frame apart** (`stagger` 0.03 to 0.04 s). Fully sequential looks robotic; all at once looks cheap.
- **Opacity arrives in the first third** of the flight and never bounces.
- **One accent word, one accent colour.** It changes colour only after everything has landed, then the underline
  draws on in 0.3 s (`power2.inOut`). Never a whole line in orange.
- **Landed text is dead still.** The motion moves to the world behind: the grid drifts up at constant speed.
- **Hold the end** about 1 s after the underline, and keep it moving: a slow push-in (`push`), never a frozen frame.
- **Fit, don't shrink:** the size is fitted to the widest line once, before any tween. If it gets small, cut words.
- Inter Black at tight letter-spacing (-3.5%), navy on cool light grey; the dark version is white on navy with a
  brighter orange.

## Tuning
| They say | Change |
|---|---|
| two lines or three? | three short lines (2 to 3 words each) build best in 9:16; two longer lines suit the square. The size fits itself to the longest line |
| calmer | `spread` 0.6, `blur` 14, `flight` 0.9 |
| more chaos | `spread` 1.4, `blur` 28 |
| dark version | `colors: { ground: "#0b1020", ink: "#ffffff", accent: "#f96a16" }` |
| brand colours | `colors.accent`, `colors.ink`, `colors.ground` |
