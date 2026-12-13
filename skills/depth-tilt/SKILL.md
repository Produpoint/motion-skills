---
name: depth-tilt
description: Turn one flat screenshot into a 3D parallax video: the screenshot splits into 3 to 5 lifted layers (cards, headline, buttons) with soft shadows while the camera makes one tilt move, rendered to MP4 with HyperFrames. Use when the user types /depth-tilt or asks for a 3D or parallax version of a screenshot, website, landing page or app screen.
---

# /depth-tilt: a flat screenshot becomes 3D layers

**What you get:** frame 0 is the plain screenshot. Then its pieces lift off the page, back to front, each on its own
depth with a soft shadow beneath, while the camera tilts to a three-quarter view in one continuous move. The parallax
between the layers is what sells the depth. The camera moves fast at first and never quite stops (`cameraEase: "drift"`),
so there is no frozen tail. Warm ground by default. 3.2 s, vertical and square.

## Steps
Follow `${CLAUDE_PLUGIN_ROOT}/references/workflow.md` (in the plugin's root folder, two levels above this file, not next to it). For this skill:
1. Setup: `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup.mjs"`.
2. `cp -R "${CLAUDE_PLUGIN_ROOT}/skills/depth-tilt/template" ./depth-tilt`
3. **Material (required):** one screenshot (a website, landing page, app or dashboard). Copy it to
   `depth-tilt/assets/` and set `CONFIG.image`. No screenshot given: take one of the user's own page if they named a
   URL or a local HTML file; with none at all, the demo screen in `assets/screen.jpg` (a made-up "Acme" page) is used
   with its matching layers, so say so in one line.
   Read the image's real pixel size first (`sips -g pixelWidth -g pixelHeight` on macOS, `identify` elsewhere): the
   rects are shares of the real size.
4. **Choose the layers by looking at the screenshot** (open it with your image-reading tool). Pick 3 to 5 whole UI
   pieces: a nav bar, a headline block, a card, a button row, a panel. For each, write `rect: [x, y, w, h]` as shares
   of the image width and height, with a little margin around the piece, and a `lift`:
   - order them back to front; the most important piece (the hero card, the call to action) gets the highest lift;
   - lifts 40 to 220 px; a lifted layer moves UP the screen as the camera tilts, so a layer that sits LOWER on the page
     than its neighbour gets the smaller lift, or it slides up over that neighbour;
   - never cut through text or a card: snapshot at `0.1` with `--zoom` if unsure, and adjust.
5. **Point the busy side up:** `camera.rotateZ` > 0 raises the left side of the image, < 0 the right. Turn it so the
   side with the most content goes up and toward the middle.
6. Check, snapshot at `0,1.5,3,5.8` and look (frame 0 must look exactly like the flat screenshot; at the end nothing
   important is cut off), render: `node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" ./depth-tilt`

## The craft inside
- **Parallax by depth:** each layer sits at its own height above the page, so as the camera turns, near layers slide
  more than far ones. That relative slide, not the tilt itself, is what reads as 3D.
- **One camera move, no shake:** from straight-on to the final angle, `power2.inOut`, across the whole shot. Moderate
  angles (rotateX 30 to 40, rotateZ 15 to 25) keep the screenshot readable.
- **Layers rise back to front** on `expo.out` with a 0.1 to 0.15 s stagger: a long, soft landing.
- **Soft shadows sell height:** each layer drops a blurred shadow onto the page, offset and blurred more the higher it
  lifts.
- **The hole it leaves is darkened**, so the page reads as a base the piece came out of, not as two copies.
- **A thin light edge and a faint top-left sheen** appear as a layer lifts, the way light catches the edge of a card.
  They are off at frame 0, which must be the clean flat screenshot.

## Tuning
| They say | Change |
|---|---|
| more 3D | `camera.rotateX` 42, lifts up 30% |
| it's cut off | `camera.scale` 0.95, `edgeRoom` 0.85 (in a 9:16 frame: the same keys inside `tall`) |
| the vertical is small / empty | a wide screenshot on its corner fills the width of a 9:16 frame but only the middle of its height: that is geometry. For more height, cut layers from the middle of the screenshot only (the scene fits the layers, not the whole page), or `camera.rotateZ` 45 inside `tall` |
| it sits too high / low | `camera.y`: negative moves it up, as a share of the frame height |
| layers overlap | a lifted layer moves UP the screen as the camera tilts, so a layer lower on the page needs LESS lift than the one above it (the demo: headline 140, buttons below it 70). Fewer, larger layers (3 or 4) read best |
| slower | `duration` 5, `liftTime` 2, `cameraEase` "power2.inOut" |
