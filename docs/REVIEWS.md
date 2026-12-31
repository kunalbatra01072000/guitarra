# Review log

Every review shared while testing Guitarra, with what was done about it. Newest first.

**Status:** ✅ fixed and checked on a device · 🔧 fixed in code, not yet on the device (waiting for a build) · 🧪 fixed and built, needs a retest on the iPhone · ❌ dropped / won't do · ⏳ open

**On the iPhone:** nothing installed yet. The first install registers `com.kunalbatra.guitarra`, which must never change.

**Built, not yet installed:** v1 from `effa235`: iOS run 52934104213 (build 1) `guitarra-v1-ios-release.ipa`; Android `guitarra-v1-android-release.apk` (arm64), both in the project session's `files\builds` folder. The x86_64 build runs on the emulator.

## 2026-12-31 · Round 0 (Phase 0: bootstrap)

The user asked for "Guitarra - a guitar learning app to practice different strummings, chords, tuning guitar, lets you import music and prepare guitar learning sheets, guitar practice sessions", for Android and iOS, with the same free-Apple-ID limits as musica. They approved the plan: a public repo, permanent IDs `com.kunalbatra.guitarra` / scheme `guitarra`, beginners first, tools plus generated practice (no lesson course), the chord model downloaded once with consent, musica code copied (not shared), and musica interop in Phase 2.

| #    | Review | Status | What changed |
| ---- | ------ | ------ | ------------ |
| R0.1 | Expo skeleton | 🧪 | Expo SDK 58 / React Native 0.88 / Expo Router / TypeScript, the same versions as musica. Tabs: Practice, Songs, Chords, Tuner (placeholders), with a placeholder guitar-pick icon (`scripts/make_icons.py`). |
| R0.2 | Native module | 🧪 | Empty local Expo module `modules/guitarra-audio` (Kotlin + Swift), the future home of musica's decoder, chord analyzer, tuner and playback engine. The Practice tab shows "audio engine v1" when it's linked. |
| R0.3 | CI and build scripts | 🧪 | `ios.yml` (unsigned IPA, `macos-26-intel` by default), `android.yml`, new `ci.yml` (tsc, lint, jest), `scripts/android-local.ps1` and `scripts/shorten-objects.cmake`, adapted from musica `fc570b2`. |
| R0.4 | First tests | 🔧 | Copied musica's pure-JS guitar modules (`chords`, `shapes`, `strum`, `tuner`) and their tests (17) from `fc570b2`, each with an origin header. |
