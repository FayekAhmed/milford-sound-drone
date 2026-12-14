# Piopiotahi — Milford Sound Drone

I fly a drone through Milford Sound, New Zealand. Big fjord, reflective green water, sheer forested cliffs, waterfalls, mist, and Mitre Peak at the end of the sightline.

Play: https://fayekahmed.github.io/milford-sound-drone/

## Controls

- Dual sticks, Mode 2. Left: throttle (sticky, hover ~45%) + yaw. Right: pitch/roll.
- ACRO is the default: sticks command rotation rate (~450°/s max, expo 0.30), attitude stays where you leave it, no auto-level. MODE button switches to ANGLE (auto-level).
- Drag to orbit the camera, pinch or scroll to zoom. CAMERA cycles chase / vista / FPV.
- Desktop: WASD pitch/roll, R/F throttle, Q/E yaw, C camera, M mode, X reset.
- Turn your phone sideways for landscape.

## Landmarks

Fly to each one to tick it off: Dale Point, Anita Bay, Stirling Falls, Harrison Cove, Bowen Falls, Mitre Peak.

## Files

- `index.html` — the whole game in one self-contained file (Three.js inlined, works offline).
- `game-src.html` — game source.
- `build.js` — inlines Three.js into `index.html`.
