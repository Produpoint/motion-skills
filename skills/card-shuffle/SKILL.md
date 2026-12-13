---
name: card-shuffle
description: Build a deck-of-screens video - 3 to 6 screenshots stacked as a deck on a table angle, the top card tossed off to the side and slid back under while the rest spring forward, one after another, with a caption, rendered to MP4 with HyperFrames. Use when the user types /card-shuffle or asks to show several screens, pages or designs one after another, a portfolio flip, a deck or stack animation, or "everything we built".
---

# /card-shuffle: a deck of your screens, tossed one by one

**What you get:** your screenshots as a stack of cards leaning back like cards on a table, each card behind peeking
out above the one in front. Every 0.8 s the top card lifts, gets tossed out to the side (alternating sides), and
slides back in under the stack while the others spring forward one place. A caption sits under the deck. Light
ground with a soft accent glow. 3.8 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/card-shuffle/template" ./card-shuffle`
3. **Material:** 3 to 6 screenshots of the same shape (all website captures, or all phone screens). Copy them into
   `./card-shuffle/assets/` and set `CONFIG.images`, the one to show first at the top. Set `cardAspect` to their
   width / height (read the real size first: `sips -g pixelWidth -g pixelHeight <file>` or `identify`). With none, the
   four bundled demo screens (made-up apps) are used: say so. Set `CONFIG.caption` (at most ~5 words, `<em>` on the
   accent part) or `""`.
4. Check, snapshot at `0.1,0.55,1.6,3.6` and look (the front card whole and sharp, the tossed card leaving the frame
   cleanly, the caption on one or two lines inside the frame), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./card-shuffle`

## The craft inside
- **Anticipation, then the throw.** Each toss starts with a small lift (the card grows 3.5% and rises) before it flies
  out on `power3.in`: the eye gets a beat to see it coming.
- **The rest spring forward,** on `back.out`, a few hundredths of a second apart: the stack has weight, not a slide.
- **Alternate sides.** Tosses go right, then left: a rhythm, not a conveyor belt.
- **Depth without blur.** Cards behind are smaller, higher and a little darker, so the stack reads at a glance on a
  phone.
- **The table moves.** The whole deck settles from a steep lean to its table angle and turns slowly the whole time, so
  no frame is frozen even between tosses.
- **Frame 0 is the full deck,** already settling: no empty start.

## Tuning
| They say | Change |
|---|---|
| faster | `every` 0.6 |
| calmer | `every` 1.1, and `duration` up so every card still gets its turn |
| phone screens | `cardAspect` 0.46; `tall: { cardWidth: 0.6, peek: 0.06, shrink: 0.06 }` |
| more of a stack | `peek` 0.12 |
| dark version | `colors: { ground: "#0d1222", ink: "#ffffff", accent: "#ff6b1a" }` |
| flatter, no table angle | `tilt` 0 |
