This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

Guitarra is an offline guitar-learning app (tuner, chord library, strumming trainer, song import to learning sheets, generated practice sessions) for iOS and Android. It's a sibling of [musica](https://github.com/kunalbatra01072000/musica): guitar code is **copied** from musica, not shared.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json` (SDK 58, React Native 0.88).
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

```bash
npx expo install <package>  # ALWAYS use instead of npm add — resolves SDK-compatible versions
npx expo start              # start the dev server (dev client)
npx tsc --noEmit            # typecheck
npx expo lint               # lint
npx jest                    # unit tests
```

Run typecheck, lint and tests before declaring any task done. CI (`.github/workflows/ci.yml`) runs the same three on every push.

## Permanent IDs — never change them

| What | Value |
| --- | --- |
| iOS bundle ID | `com.kunalbatra.guitarra`, from the `GUITARRA_BUNDLE_ID` repo variable (Sideloadly installs it as `com.kunalbatra.guitarra.<TEAMID>`) |
| Android package | `com.kunalbatra.guitarra` |
| URL scheme | `guitarra` (`guitarra://…`) |
| Display name | Guitarra |

Changing any of them makes a new app: the sideloaded install and its data are lost, and on iOS it uses another of the free Apple ID's app slots (3 active apps, 10 new app IDs per 7 days). The dev client (`APP_VARIANT=development`) uses `<id>.dev` and scheme `guitarra-dev`.

## Free Apple ID

iOS must stay installable with a free Apple ID, sideloaded with Sideloadly:

- **No App Groups, no app extensions** (share, widget, keyboard, notification), **no iCloud, push, Associated Domains or other extra entitlements.**
- Usage strings in Info.plist (microphone, etc.) and `UIBackgroundModes: audio` are fine: they're not entitlements.
- Importing from other apps uses "Open in" (`CFBundleDocumentTypes`) instead of a share extension; links use the custom `guitarra://` scheme instead of universal links.

## Building (no EAS — $0)

Native builds run on GitHub Actions: `ios.yml` → unsigned IPA (default runner `macos-26-intel`; Apple Silicon runners are often unavailable), `android.yml` → APK. Android is normally built locally with `scripts/android-local.ps1`. See `docs/INSTALL.md`.

Native changes (packages with native code, `modules/`, `app.config.ts`) need a new build and reinstall, so prefer JS-only solutions and Expo modules already installed.

## Rules

- `ios/` and `android/` are generated (Continuous Native Generation). Never create or edit them by hand; configure native behaviour in `app.config.ts` and config plugins.
- Routes live in `src/app/` (Expo Router); `_layout.tsx` files define navigators. Keep non-route code outside `src/app/`.
- Native audio lives in the local Expo module `modules/guitarra-audio` (Kotlin + Swift). Require it lazily through `src/native/audio.ts` (`requireOptionalNativeModule`) so JS tests and builds without it degrade instead of crashing.
- Code copied from musica keeps a header comment with its origin commit (`kunalbatra01072000/musica@<sha>:<path>`). Keep copied files byte-identical below the header (don't reformat them) so later fixes can be ported with a plain diff.
- Offline first: no accounts, no cloud, no analytics. The only network use is model downloads (the chord model) that the user explicitly confirms. Imported songs never leave the phone.
- Every review round is logged in `docs/REVIEWS.md` (newest first).

## Git

- Commit only as the personal account, never a work email:
  `git -c user.name=kunalbatra01072000 -c user.email=52542540+kunalbatra01072000@users.noreply.github.com commit …`
  with the trailer `Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>`.
- Push with `GH_TOKEN` removed:
  `Remove-Item Env:GH_TOKEN -EA SilentlyContinue; git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -q origin main`

## Short paths (Windows)

Windows' 260-character path limit breaks React Native's C++ build. Keep the work checkout at `C:\guitarra` and build Android from the clean clone `C:\gv` (refreshed from `C:\guitarra`, never edited). `scripts/android-local.ps1` adds short object names (`scripts/shorten-objects.cmake`). Never put build outputs on the Desktop.
