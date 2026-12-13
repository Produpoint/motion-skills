---
name: type-wall
description: Build a kinetic-typography wall - giant words in rows that scroll in alternating directions on a tilted wall, outlined and filled rows taking turns, then everything dims and one accent word lights up, rendered to MP4 with HyperFrames. Use when the user types /type-wall or asks for kinetic typography, a big-words background, a slogan or manifesto animation, an opener, or a bold text-only intro.
---

# /type-wall: a wall of giant words, one lights up

**What you get:** a tilted wall of huge bold words that fills the frame edge to edge. Rows scroll at a steady speed,
each one the opposite way to the row above, with outlined and solid rows taking turns. The camera starts close and
steep and pulls back to the final lean. On the beat, everything dims and one word (yours) fills with the accent
colour and pops once. 4 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/type-wall/template" ./type-wall`
3. **Material:** 1 to 4 short phrases (two or three words each, in capitals) in `CONFIG.lines`, and the ONE word that
   should light up in `CONFIG.accent` (it must appear in the phrases). With nothing given, the demo text is used.
   Short, punchy words work: long words make the rows dense, not bolder.
4. Check, snapshot at `0,1.0,1.6,3.9` and look (rows fill the frame with no bare corner, the accent word visible
   somewhere in the frame after the beat), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./type-wall`

## The craft inside
- **Sized from the diagonal.** The wall leans, so rows are sized to cover the frame's diagonal, not its height: no
  empty corner ever shows.
- **Opposite directions.** Each row scrolls against the one above at a constant speed (`ease: "none"`), which creates
  motion even on frame 0 and a moiré of movement without any 3D.
- **Outline and fill take turns.** Outlined rows sit back, solid rows come forward: depth from type alone. Outlined
  letters keep normal spacing so their outlines never cross.
- **One camera move.** Close and steep, pulling back on `power3.out`. Rows scroll; the camera breathes.
- **One beat.** At `accentAt` everything else dims to about 40% and the accent word fills with colour and pops once.
  Light that word alone, and you have the message.

## Tuning
| They say | Change |
|---|---|
| more energy | `speed` 0.5, `pullBack` 0.4 |
| calmer | `speed` 0.2, `tilt` -5 |
| bigger words | `rows` 7 |
| more words on screen | `rows` 12 |
| light version | `colors: { ground: "#eef0f4", ink: "#16213b", accent: "#e25505" }` |
| the beat earlier or later | `accentAt` |
