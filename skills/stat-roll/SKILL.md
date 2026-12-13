---
name: stat-roll
description: Build a numbers video - big stats roll into place like an odometer with motion blur, a smooth chart line draws itself under the hero number with a dot riding its tip, and change badges pop in, rendered to MP4 with HyperFrames. Use when the user types /stat-roll or asks for animated numbers, KPIs, metrics, a results or growth reveal, revenue or user counts.
---

# /stat-roll: big numbers that roll in, a chart that draws itself

**What you get:** 1 to 3 numbers stacked in a clean column. Every digit spins like an odometer, blurred while fast,
and lands sharp, the right-hand digits spinning longest. Under the first (hero) number a smooth line chart draws
itself with a glowing dot riding its tip and a soft fill following it. Small change badges ("+32%") pop in as each
number lands. 5 s, vertical (3 numbers) and square (the first 2).

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/stat-roll/template" ./stat-roll`
3. **Material:** the numbers. Set `CONFIG.stats`: each `{ label, value, badge }`, the first with an optional
   `chart: [...]` of 6 to 14 values (any scale). `value` is written exactly as it should read ("$48,210", "12,904",
   "1.8%"); only its digits roll. Use the user's real numbers; with none, the demo numbers are used: say so, and say they
   are made up. Never invent a statistic and present it as theirs.
4. Check, snapshot at `0.15,1.2,2.5,4.8` and look (mid-roll blur, the landed numbers inside the frame, the chart dot at
   the line's end), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./stat-roll`

## The craft inside
- **Digits roll on strips, not by counting.** Each digit is a column of 0 to 9 sliding up: the eye reads motion, not a
  flicker of numbers. Right digits spin more turns and land last, like a real counter.
- **Blur follows speed.** Vertical blur peaks early in the roll and is gone when the digit lands (`expo.out`).
- **One hero.** The first number is biggest, gets the accent on its symbol and the only chart. The rest are support.
- **The chart draws with the roll**, not after it, on `power2.inOut`, with a dot on its tip and the fill clipped to the
  drawn part, so the line feels like it is being written.
- **Badges pop after landing** (`back.out`), green for good news. A badge before the number lands steals the moment.
- **Numbers fit the frame.** The hero size shrinks to the column width, so long values never cut off.

## Tuning
| They say | Change |
|---|---|
| more energy | `spins` 3, `roll` 1.3 |
| calmer | `spins` 1, `roll` 2 |
| match my brand | `colors.accent`, `colors.ground`, `colors.up` |
| a number with letters (12k, 3.4M) | write it in `value` as it reads; only digits roll |
