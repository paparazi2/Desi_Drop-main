# Still — Minimalist Launcher

A distraction-free Android launcher in the spirit of Minimalist Phone.
Pure black background, white text, no icons, no widgets, no badges, no wallpaper.

## Features

- **Text-only home screen** — clock, date and at most four pinned apps, nothing else
- **Swipe sideways** for the full alphabetical app list with instant search
- **Swipe down** for Still's own minimalist notification shade — plain-text
  notifications with text toggles (Torch, Wi-Fi, Bluetooth, Do Not Disturb).
  Android does not let a launcher replace the system shade, so swiping from
  the very top edge still opens the system one; swipe down anywhere else on
  the home screen for Still's shade. Grant notification access when asked.
- **Pin / unpin** favourites with a long-press (maximum four on the home screen)
- Works on any Android phone running **Android 8.0 (API 26) or newer**
- Tiny APK, no permissions, no internet access, no tracking

## Install

1. Download `still-launcher.apk` and install it (allow "install from unknown sources" if asked).
2. Press the Home button and choose **Still** as your default launcher
   (or go to Settings → Apps → Default apps → Home app → Still).
3. Long-press any app name to pin it to the home screen.

To go back, switch the default Home app to your previous launcher in Settings.

## Build from source

Requires a JDK 17 and the Android SDK (platform 34, build-tools 34).

```sh
./build.sh
```

This compiles the app with `aapt2`, `javac` and `d8`, then signs it with a
locally generated debug key, producing `still-launcher.apk`.
No Gradle needed — the whole app is one Java file.

## Design principles

- Black is the only background. White is the only colour.
- If it does not help you open an app or tell the time, it is not on screen.
- Your phone should be a tool, not a slot machine.

Built by Aditya Yadav.
