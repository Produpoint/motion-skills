---
name: terminal-type
description: Build a video of a command being typed letter by letter in a terminal window, with a slash-command menu that filters as you type, the Enter press and the first output lines, rendered to MP4 (or transparent ProRes) with HyperFrames. Use when the user types /terminal-type or asks for a typing animation, a terminal or CLI demo clip, or a "type this command" shot for a tutorial or reel.
---

# /terminal-type: a command typed in a terminal

**What you get:** a clean terminal window. The cursor blinks, then the command is typed at a human rhythm, a slash
menu appears and narrows with every key, Enter is pressed, the command moves into the transcript and the first output
line arrives, its glyph spinning like Claude Code's own (`spinner`). Typing starts on frame 0. 2.7 s, vertical and square; with `transparent: true` and `--prores`, just the window over alpha, to lay
over other footage.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/terminal-type/template" ./terminal-type` (one folder per command:
   `./terminal-type-<name>` when making several).
3. **Material:** the command to type (`CONFIG.command`), the menu rows if it is a slash command (`CONFIG.menu`: the
   command itself first with a one-line description, then 1 to 3 neighbours), and 0 to 2 output lines
   (`CONFIG.output`). Keep the command short: up to about 22 characters stays one line at the default size.
4. Tune `CONFIG`, check, snapshot at `0.1,0.7,1.3,2.2,3.0` and look (the typed text is never cut off; the window does
   not move when the menu appears), render:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./terminal-type` (add `--prores` for a transparent window).

## The craft inside
- **Human rhythm, seeded:** 12 to 18 characters a second with about 35% variation per key and a longer beat after
  the `/`. A perfectly even rate reads as fake; random timing that changes per render is worse.
- **The cursor blinks only when idle** (530 ms on, 530 off) and stays solid while keys are coming, the way real
  terminals behave.
- **Frame 0 already shows the window** with a blinking cursor: no fade from black.
- **The menu narrows with each key**, so the viewer sees the command being found, not just spelled.
- **The window never moves** when the menu or the output appears: its height is reserved.
- **A press you can feel:** the input border brightens for two frames on Enter.
- Type size at least 6% of the frame width, so the command reads on a phone.

## Tuning
| They say | Change |
|---|---|
| the menu descriptions are cut with "…" | `stackedMenu: true`: each row shows the name over its wrapped description |
| faster typing | `cps` 20 |
| bigger text | `fontSize` 0.075, `winWidth` 0.94 |
| only the window | `transparent: true`, render with `--prores` |
| different look | the colours in `:root` (`--bg`, `--win`, `--accent`) |
