---
name: liquid-morph
description: Build a glossy liquid shape-morph video - a gummy 3D-looking blob melts from one shape into the next (circle, squircle, star, ring, heart, plus...) with squash and stretch, a rotating colour sweep and a studio highlight, drawn in a WebGL shader and rendered to MP4 with HyperFrames. Use when the user types /liquid-morph or asks for morphing shapes, a liquid or blob animation, a gooey logo-ish intro or an abstract loop.
---

# /liquid-morph: one glossy liquid melting through shapes

**What you get:** a thick, glossy liquid shape in the middle of the frame. It rests, wobbles a little, then melts into
the next shape, stretching tall and thin halfway through like a real drop. Three colours sweep slowly around it, a
soft studio light slides over its rounded rim, and a contact shadow sits under it. 6 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/liquid-morph/template" ./liquid-morph`
3. **Material (optional):** the order of shapes (`CONFIG.shapes`, from circle, squircle, star, blob, ring, heart,
   triangle, plus), the brand's three colours (`CONFIG.colors`) and, if wanted, one word under each shape
   (`CONFIG.labels`, same order, e.g. a process: idea, plan, build, ship). Nothing given: the demo order is used.
4. Tune `CONFIG`, check, snapshot at a rest and a mid-melt (with the defaults: `0.2,0.75,1.5,3,5.8`) and look,
   then render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./liquid-morph`

## The craft inside
- **Shapes are signed distance fields, mixed, not swapped.** Each shape is a distance function; the melt blends the
  two functions with an ease that is slow at both ends, so every frame in between is a real, closed shape.
- **Squash and stretch sells the liquid.** Mid-melt the shape gets about 12% taller and 10% thinner, then settles: the
  oldest animation principle, and the difference between "morph" and "liquid".
- **A thick rim, a calm middle.** The light only shapes a rounded band near the edge (`band` in the shader); the middle
  is a flat pool, so there is no crease along the shape's spine.
- **One soft light, one rim glow.** A single studio strip highlight and a thin fresnel rim. More highlights read as
  plastic.
- **Hold long enough to read.** `hold` 0.3 to 0.6 s per shape; shorter and nobody sees the shapes, longer and it stalls.
- **The colour turns, the camera doesn't.** The gradient rotates slowly (`spin`); the shape stays centred. One
  movement idea at a time.
- **No crease at the centre.** The surface wobble is faded out near the middle, where its angle term would pinch.

## Tuning
| They say | Change |
|---|---|
| too fast | `morph` 1.1, `hold` 0.6, fewer `shapes` |
| more gooey | `morph` 1.0 and a blob between other shapes |
| match my brand | `colors` (three), `ground` |
| too shiny / too flat | `gloss` 0.6 / 1.3 |
| words under the shapes | `labels`, same order as `shapes` |
