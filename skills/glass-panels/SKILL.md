---
name: glass-panels
description: Build a frosted-glass UI video - 2 to 4 translucent glass panels rise over a slowly flowing colour gradient, with real background blur, a light sweep and progress bars that fill, rendered to MP4 with HyperFrames. Use when the user types /glass-panels or asks for glassmorphism, frosted glass cards, an iOS-style widget stack or a soft gradient UI reveal.
---

# /glass-panels: frosted glass over a living gradient

**What you get:** a deep, saturated gradient that drifts like slow ink, and over it 2 to 4 frosted-glass panels that
rise one after another and settle. The colours behind show through each panel blurred, a soft light sweeps across
the glass, and bars fill to their values. The panels drift gently against each other by depth. 6 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/glass-panels/template" ./glass-panels`
3. **Material:** what the panels say. Edit the `.panel` blocks in the HTML (2 to 4, top to bottom, any HTML inside):
   short labels, one big number or word per panel, `<div class="bar"><i data-fill="0.87"></i></div>` for a bar that
   fills to 87%, `<span class="pill">` for a tag. Keep each panel to one idea. Nothing given: the demo panels are used.
4. Brand colours in `CONFIG.colors` (3 to 5) and `CONFIG.ground`. Check, snapshot at `0.2,1.5,3,5.8` and look (is every
   panel's text readable on every part of the gradient?), render:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./glass-panels`

## The craft inside
- **Glass needs something behind it.** The gradient is large, saturated blobs on slow Lissajous paths, so the blur
  always has colour to bend. Glass over a flat colour just looks grey.
- **Real background blur plus a white edge.** `backdrop-filter` blur with a 1 px light border and a faint top
  highlight: the edge is what tells the eye "glass".
- **Panels rise on a long ease-out, staggered** (`stagger` about 0.16 s, `settle` about 1.1 s, `expo.out`), each from a
  little lower and softer. Never all at once.
- **One camera move:** a slow parallax drift by depth (`parallax`), nearer panels moving more.
- **Text stays white and bold.** Contrast on glass is the first thing to fail; check the brightest part of the gradient.
- **A fine grain** over everything stops the gradient from banding in the MP4.

## Tuning
| They say | Change |
|---|---|
| calmer | `drift` 0.5, `parallax` 20 |
| text hard to read | darker `ground`, fewer light colours in `colors`, or less text per panel |
| panels too wide / narrow | `panelWidth` |
| slower reveal | `stagger` 0.25, `settle` 1.5 |
