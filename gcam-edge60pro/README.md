# GCam config for Moto Edge 60 Pro (BSG MGC 8.9)

A tuned config for **MGC_8.9.097_A11_V25** (BSG GCam 8.9) on the
**Motorola Edge 60 Pro** — MediaTek Dimensity 8350 Extreme.

> Why a config and not a modified APK? Google Camera is closed-source.
> Nobody outside Google has its source code, and BSG's port is a modified
> binary of Google's app. Rebuilding its UI or "enhancing its code" and
> redistributing it is not something that can be done legitimately or
> reliably. What the whole GCam community actually tunes per phone is the
> **config XML** — lens behaviour, HDR+ merge, Sabre, portrait depth,
> noise model, white balance and UI options such as Monet colours.
> That is what this project does, specifically for this phone.

## Your phone's cameras (researched)

| Lens | Sensor | Spec |
|---|---|---|
| Main 1x | Sony LYT-700C 50 MP | 24 mm, f/1.8, 1/1.56", OIS, all-pixel PDAF |
| Ultrawide 0.5x | Samsung S5KJNS 50 MP | 120° FOV, f/2.0, PDAF, macro |
| Telephoto 3x | 10 MP | 73 mm, f/2.0, OIS |
| Front | Samsung S5KJNS 50 MP | f/2.0 |

Chipset: MediaTek Dimensity 8350 Extreme. MediaTek is the hard case for
GCam: ports are tuned for Snapdragon/Tensor first, and viewfinder lag,
auxiliary-lens switching and portrait depth are the usual failure points.

## What this config changes

**Recommended daily driver: v4 Pixel 5 (`redfin`) profile.**
After wider testing on 2026-12-27/28 (mirror selfies, speaker close-ups),
Aditya found the Pixel 5 profile is the most stable with the least noise.
Pixel 7 (`panther`) and Pixel 8 Pro (`husky`) profiles do not crash and can
look sharper in some shots, but they produce visibly more grain/noise on
this MediaTek phone, and a pink/purple reflection/fringing appears on shiny
logos in all three profiles (worst on 7/8). Tensor-era profiles expect
Tensor processing; on Dimensity they over-sharpen and under-denoise.
v5 (Pixel 8 Pro) is kept as an experiment, not the recommendation.

**v4 (tested on device): `Edge60Pro-MGC8.9-Aditya-v4-pixel5-experimental.xml`**
— v3 with the device profile changed from Pixel 3 (`blueline`) to
Pixel 5 (`redfin`) on all modules. Tested by Aditya on 2026-12-27: no crash,
and in a side-by-side of the same scene the Pixel 5 profile retained visibly
more fine detail (wood grain, wall texture) with a larger file size
(596 KB vs 490 KB at the same resolution).

**v3:** `Edge60Pro-MGC8.9-Aditya-v3.xml`** — v2 with Monet
(`mn_enabled`) turned OFF. The crash log from the device showed
`InflateException ... countdown_slider_layout: Resource ID ... is not valid`
in `Resources.getColor` — the known BSG 8.9 Monet crash. Monet colours are
not usable on this build/phone combination.

**v2: `Edge60Pro-MGC8.9-Aditya-v2.xml`** — built on Aditya's own
working config exported from his Edge 60 Pro, with only safe additions
(Sabre, portrait depth paths, Monet UI, 0.5x ultrawide ratio, astro,
video stabilisation). No module remapping, no noise-model or AWB changes.

**v1 crashed on the device** — it was based on a community Motorola Edge 40
config, and module order differs on the Edge 60 Pro (e.g. back camera module
3, not 0), so its per-module settings landed on the wrong lenses. Lesson
recorded: always start from a config exported on the target phone.

- **All lenses**: ultrawide zoom ratio corrected to **0.5x** (12 mm / 24 mm),
  physical RAW streams enabled so auxiliary lenses get real RAW data.
- **Portrait (the big non-Pixel problem)**: every depth path BSG exposes is
  switched on — `gouda.stdepth`, `gouda.depthdata`, `ddepth_rear`,
  dynamic depth, PD (phase-detection) depth, OpenCL depth, face detection
  on all modules, and Google AWB for portrait on both cameras. Portrait
  blur on non-Pixels depends on the depth map the HAL provides; this gives
  it the best chance. It still will not match a Pixel's dedicated depth
  pipeline, and objects (non-human subjects) are the hardest case.
- **Sabre** merge allowed, including unzoomed telephoto Sabre.
- **MediaTek stability**: HDR+ merge frame counts kept moderate
  (Kepler 12, PSL 20, burst 9) to reduce processing stalls and viewfinder
  lag that MediaTek GCam ports are known for.
- **UI**: Monet (Material You) colours enabled (`mn_enabled`) — the UI
  change BSG itself offers. Deeper UI changes would require modifying
  Google's closed-source app.
- **Video**: 1080p + stabilisation/OIS by default for reliability,
  4K30 available in settings. For serious video the stock Moto camera
  is still better.
- **Night Sight / astrophotography** enabled.

## Install

1. Install **MGC_8.9.097_A11_V25_MGC.apk** (BSG GCam 8.9).
2. Copy `Edge60Pro-MGC8.9-Aditya-v4-pixel5-experimental.xml` to your phone's **Download** folder.
3. Open GCam, **double-tap the black area beside the shutter button**,
   choose the config file, and restart the app.
4. If anything misbehaves: Settings → Apps → GCam → Clear data, then
   reload the config. Clearing data always returns you to a working app.

## Test checklist (please report back)

- [ ] 0.5x ultrawide switches and saves a photo
- [ ] 1x main photo + HDR+ processing completes
- [ ] 3x telephoto switches and saves a photo
- [ ] Front camera photo
- [ ] Portrait: person (rear), person (front), and an object
- [ ] Night Sight in low light
- [ ] Video 1080p and 4K30
- [ ] Any crash: which lens/mode, and what you tapped

With those results the config can be tuned further — module order and
noise models differ per device, so real-device feedback is how every
community config gets good.

## Sources

- Celso Azevedo GCam hub, BSG 8.9 configs (Motorola Edge 40 / Edge 50 Pro / Moto G54)
- Motorola Edge 60 Pro specifications (Dimensity 8350 Extreme, LYT-700C main,
  50 MP ultrawide, 10 MP 3x telephoto, 50 MP front)
- Community reports on MediaTek GCam viewfinder lag and portrait depth limits

Built for Aditya Yadav's Moto Edge 60 Pro.
