---
name: line-draw
description: Build a hand-drawn reveal - a line illustration or icon draws itself stroke by stroke with a glowing pen tip, fills fade in after, and a caption lands under it, on drifting drafting paper, rendered to MP4 with HyperFrames. Use when the user types /line-draw or asks for a drawing animation, a sketch reveal, a self-drawing icon, logo line art, or a whiteboard-style illustration.
---

# /line-draw: an illustration that draws itself

**What you get:** an SVG line drawing (an icon, a simple illustration, line art of a logo) drawn stroke by stroke,
longer strokes taking longer, with a small glowing pen tip riding the line being drawn. When the drawing is done the
fills fade in, the art breathes once, and an optional caption lands under it. Light drafting-paper ground that drifts
slowly. 4 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/line-draw/template" ./line-draw`
3. **Material:** a line drawing as SVG. Replace the demo `<svg>` inside `#artIn` in `index.html` with theirs (paste
   its markup in). It must be made of strokes: paths, lines, polylines, rects, circles with a `stroke`. Give the
   drawing's key line `class="accent"` (one or two elements) so it draws in the accent colour. With no SVG, the demo
   (a laptop with a rising chart) is used: say so. Set `CONFIG.caption` (at most ~5 words) or `""`.
   - A filled logo with no strokes will not draw: tell the user, and offer a line version (draw it yourself as simple
     strokes in the SVG: a few paths, not a trace of every curve).
   - Elements draw in document order: put the outline first, details after, the accent line last.
4. Check, snapshot at `0.3,1.2,2.2,3.6` and look (the pen tip on the line, every stroke complete at the end, the
   caption under the art and inside the frame), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./line-draw`

## The craft inside
- **Time follows length.** Each stroke's draw time grows with the square root of its length: long lines take longer
  but never drag, short details flick on. Equal times for every stroke look mechanical.
- **Strokes overlap.** The next stroke starts before the last one ends (`overlap` 0.55): it reads as a confident hand,
  not a plotter.
- **The pen leads the eye.** A small glowing dot rides the tip of the stroke being drawn, so the viewer always knows
  where to look.
- **Line first, colour after.** Fills fade in only when the line work is finished: the drawing stays crisp.
- **One settle, then still.** The finished art breathes once (2.5%) and holds; the paper keeps drifting, so the frame
  is never frozen.
- **Frame 0 is already drawing** (`start: 0`): a short video has no time for an empty first frame.

## Tuning
| They say | Change |
|---|---|
| faster | `drawTime` 1.5 |
| more hand-made | `overlap` 0.3 (one stroke after another) |
| no pen dot | `pen: false` |
| dark version | `colors: { ground: "#0b1020", grid: "#1a2240", ink: "#ffffff", accent: "#f96a16" }` and the SVG's stroke to white |
| the art is too small or big | `size` (share of the frame's short side) |
| strokes look too thin on a phone | raise the SVG's `stroke-width` (6 to 8 in a 400 viewBox reads well) |
