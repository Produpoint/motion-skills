---
name: wave-field
description: Build an atmospheric dot-landscape video - thousands of dots form a rolling wave terrain that glides toward the camera, near dots big and far ones specks fading into a glowing horizon, with an optional title in the sky, drawn on canvas and rendered to MP4 with HyperFrames. Use when the user types /wave-field or asks for a tech or data background, a particle landscape, a synthwave or sound-wave terrain, or a moody backdrop for a title.
---

# /wave-field: a landscape of dots rolling toward you

**What you get:** a field of about 23,000 dots shaped by three summed waves, seen from above and gliding slowly
forward. Peaks glow warm, valleys cool, near dots are round and large, far ones fade into a soft light at the horizon.
An optional title lands in the sky. 6 s, vertical and square. Works as a background under other text too.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/wave-field/template" ./wave-field`
3. **Material (optional):** a title (`CONFIG.title`, a few words, `<em>` around the accent word) and the brand's two
   colours (`colorLow` for valleys, `colorHigh` for peaks). Nothing given: no title, the demo colours.
4. Check, snapshot at `0.2,3,5.8` and look (dots visible on a phone, the title clear of the terrain), render:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./wave-field`

## The craft inside
- **True perspective.** Dot size and spacing come from one projection, so the field reads as a surface, not a
  pattern. Near dots are round; far ones are specks.
- **Three summed waves at different angles and speeds** make terrain that never visibly repeats. One wave looks like
  corrugated metal.
- **Colour by height, not by position:** peaks warm, valleys cool. It makes the waves legible at a glance.
- **Fog and a horizon glow** carry the depth; without them the far field is noise.
- **One camera move:** a slow glide forward, eased both ways. No turning, no shake.
- **Simulate nothing, compute everything.** Every dot is a pure function of time, so any frame renders on its own.

## Tuning
| They say | Change |
|---|---|
| calmer | `amp` 45, slower `waves` speeds (third number), `glide` 200 |
| more dramatic | `amp` 100, `camHeight` 200 |
| dots too faint / too big | `dot` 3.2 / 2 |
| match my brand | `colorLow`, `colorHigh`, `accent`, `sky` |
| a background only | `title: ""` |
