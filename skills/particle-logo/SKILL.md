---
name: particle-logo
description: Build a particle logo reveal video: thousands of glowing dots swirl in a curl-noise flow, gather into your logo (and optional wordmark), hold, then break apart, rendered to MP4 with HyperFrames. Use when the user types /particle-logo or asks for a logo reveal, logo animation, particles forming a logo or text made of dots.
---

# /particle-logo: dots swirl into your logo and break apart

**What you get:** 6,000 to 12,000 glowing dots flowing in a smooth swirl. They ease into the shape of your logo (the
outer dots land a little later), the logo holds with every dot shimmering a hair around its place, then the dots break
away along the same flow. Where the dots crowd together on the way in, the light is held back so it never blows out to
white. A slow push-in on a dark ground. 4.2 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/particle-logo/template" ./particle-logo`
3. **Material:** the user's logo as SVG (best) or a PNG with a transparent background, copied to
   `particle-logo/assets/` and set as `CONFIG.logo`. Their brand name can be added under it with `CONFIG.wordmark`
   (parts with their own colours). No logo given: the demo mark in `assets/logo.svg` is used.
   - An SVG that uses `currentColor` or a mask still works, but give it a real fill colour (edit the copy in `assets/`,
     for example `fill="#ff6b1a"`), or set `CONFIG.logoColor`.
   - A thin, detailed logo needs more dots: `particles` 12000 and `dotPx` 2.
4. Tune `CONFIG`, check, snapshot at `0,1.2,2.6,3.6,4.1` (2.6 is the hold) and look (the logo must read clearly at the hold), render:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./particle-logo`

## The craft inside
- **Curl noise, not random jitter.** The flow is the curl of a smooth noise field, so the dots stream in swirls and
  never clump or cross like static. A gentle vortex keeps the cloud together.
- **Simulate once, render by lookup.** Every dot's path is computed at load (60 steps a second) and each frame reads
  it from time, so a render is identical every time and frames can render out of order.
- **Ease into the shape** (`power3.inOut`) and **stagger by distance**: the dots nearest the centre land first, the
  edge last, so the logo forms from the inside out instead of snapping.
- **The hold reads, but it lives.** Between `gatherEnd` and `breakStart` the logo keeps its shape exactly while every
  dot shimmers a hair around its place and the camera pushes in: the eye reads the logo, and the frame never freezes.
- **The break accelerates** (ease-in): it starts slowly and leaves fast, along the same flow it came from.
- **Glow lives on a dark ground.** Dots are drawn additively, then a blurred half-size copy is added back (bloom) at
  two radii. Bloom eats detail, so keep `glow` at or under 1 and a share of white-hot `sparkle` dots for life.
- **Motion streaks:** each dot is drawn from where it was 1/60 s earlier, so fast dots smear and resting ones are
  points.
- **One camera move:** a slow push-in (`push` about 0.08), eased both ways.

## Tuning
| They say | Change |
|---|---|
| the wordmark is too far from / close to the mark | `wordGap` (0.6 = 60% of the letters' height). The logo file's empty margin is trimmed for you |
| the file is big | normal: thousands of moving dots compress poorly (20 to 30 MB for 6 s). `--quality draft` for drafts |
| the logo isn't clear | `particles` up, `dotPx` 2, `logoWidth` 0.7, hold longer (`breakStart` later) |
| more drama | `swirl` 1.4, `glow` 1.1, `sparkle` 0.2 |
| calmer | `swirl` 0.7, `gatherEnd` later |
| one brand colour | `logoColor: "#yourhex"` |
