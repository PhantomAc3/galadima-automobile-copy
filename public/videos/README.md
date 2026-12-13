# Showroom films — supplied by the owner

The homepage "Inside Galadima Automobile" section plays these genuine
owner-supplied phone clips, kept exactly as filmed (portrait, no
stretching or upscaling):

| File | Source file | Size | Format |
|---|---|---|---|
| `show-room-1.mp4` | `show room 1.mp4` | 2.23 MB | 364×644 portrait, 13.2 s, H.264/AAC |
| `show-room-2.mp4` | `show room 2.mp4` | 1.13 MB | 364×644 portrait, 9.1 s, H.264/AAC |

Posters `show-room-1-poster.jpg` / `show-room-2-poster.jpg` are genuine
frames exported from the clips themselves (at ~3 s), at native resolution.

How playback works (`index.html` + `initShowroomVideos` in `src/js/app.js`):
- `preload="none"` — nothing downloads until a visitor presses play.
- On a web server the site checks each file exists before offering play;
  if a film were ever missing it gracefully shows the poster frame and a
  "message us for footage" note instead of a broken player.
- Opened directly from disk (`file://`), the films play without the check.

To replace a clip: drop the new phone video over the same filename here
(keep portrait). To change a poster: export a frame from the clip and
save it over the matching `-poster.jpg`.

Vehicle walkaround films follow the same pattern: add a file here
(e.g. `walkaround-camry.mp4`) and set `video:` for that car in
`src/js/cars.js` — the detail page will offer it automatically.
