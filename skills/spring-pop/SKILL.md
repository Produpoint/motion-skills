---
name: spring-pop
description: Build a video of an interface assembling itself: cards, buttons, charts and icons spring in with overshoot, big pieces first, in a tight stagger, numbers counting up, rendered to MP4 with HyperFrames. Use when the user types /spring-pop or asks for a UI build-up animation, an app or dashboard that builds itself, or a springy product reveal.
---

# /spring-pop: an interface builds itself with springs

**What you get:** an app screen that assembles in about a second and a half. Large cards land first, then the
pieces inside them pop in on real springs (overshoot, then settle), bars grow, numbers count up, and a toast lands as
the payoff once the Ship it button is pressed (a press and a ripple). The whole screen settles from a slight tilt (the
one camera move). Frame 0 already has the first cards landing (`preroll`). 2.1 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/spring-pop/template" ./spring-pop`
3. **Material:** what the interface should be (an app, a dashboard, a product screen) and its words. Write it as plain
   HTML inside `<div id="ui">`, reusing the template's classes (`card`, `stat`, `chart`, `list`, `row`, `cta`, `chip`):
   - Put `data-pop` on every piece that should spring in: the cards and the things inside them. The animator orders them
     itself: by size first, then top to bottom.
   - `data-count="1234"` (with optional `data-prefix`, `data-suffix`, `data-decimals`) makes a number count up.
   - `data-grow="0.7"` on a bar grows it to 70% height on a spring.
   - One element with `data-late` (the toast) lands after everything else: make it the payoff line.
   - Keep the interface real-looking and short: 4 to 6 cards. No lorem ipsum.
   Nothing given: the demo "Launchpad" dashboard is used.
4. Tune `CONFIG`, check, snapshot at `0.1,0.4,0.8,1.3,2.2,4.5` and look, render:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./spring-pop`

## The craft inside
- **A real spring, written as a function of time** (damped harmonic motion: overshoot, then settle), used as a GSAP
  ease. `damping` 0.5 to 0.6 is playful, 0.7 to 0.85 premium. Under 0.4 it wobbles like a cartoon.
- **Scale and position bounce; opacity never does.** Opacity fades in 0.12 s, linear, while the scale springs.
- **Big things first, small things last.** Pieces are sorted by area in coarse buckets, then by position: the eye
  takes in the structure, then the detail lands inside it.
- **Stagger 40 to 60 ms.** Shorter feels like everything at once; longer feels slow and robotic.
- **Small pieces get the bouncier spring**, big cards a calmer one: a big card wobbling looks cheap.
- **Numbers count on `expo.out`** so they land softly on the final value instead of ticking to a stop.
- **One camera move:** the whole interface settles from a slight tilt and scale (`camera`), eased both ways.
- **Payoff last:** one late element (a toast, a badge) lands after a beat, so the build ends on a point.

## Tuning
| They say | Change |
|---|---|
| my own interface | replace the markup inside `#ui` and add CSS freely; mark pieces with `data-pop`, bars with `data-grow`, numbers with `data-count`, the late toast with `data-late`. In a wide frame, `data-span` makes a piece span both columns |
| too bouncy | `damping` 0.75 |
| too slow | `stagger` 0.04, `settle` 0.7 |
| more pop | `fromScale` 0.2, `damping` 0.5 |
| match my brand | `colors.ground`, `colors.ink`, `colors.accent` |
