# Installing Guitarra on your phones ($0)

No Apple Developer account, no EAS, no paid services. Builds run on **GitHub Actions** (free for this public repo), and the iPhone app is signed with your **free Apple ID** using **Sideloadly** on Windows.

There are two app variants. They can be installed side by side.

| Variant       | Bundle ID                     | What it is                                                                    |
| ------------- | ----------------------------- | ----------------------------------------------------------------------------- |
| `development` | `com.kunalbatra.guitarra.dev` | Dev client. It loads JS from Metro on your PC, so UI changes need no rebuild. |
| `release`     | `com.kunalbatra.guitarra`     | Standalone app with the JS bundled in. Use it day to day.                     |

---

## 1. One-time setup

1. **Bundle ID variable.** In the repo, **Settings → Secrets and variables → Actions → Variables** has
   `GUITARRA_BUNDLE_ID = com.kunalbatra.guitarra`. Never change it (see `AGENTS.md`).
2. **Windows tools (iPhone only):**
   - [Sideloadly](https://sideloadly.io)
   - iTunes and iCloud for Windows, the **non-Microsoft-Store** versions from apple.com (Sideloadly needs their drivers)
3. **iPhone:** iOS 16.4 or later, with **Settings → Privacy & Security → Developer Mode → On**.
4. **Android:** allow **Install unknown apps** for your browser or file manager.

## 2. Build

Go to **GitHub → Actions**, pick a workflow, then **Run workflow**:

- **iOS (unsigned IPA)** produces the artifact `guitarra-ios-<variant>` (`.ipa`). Pick **release** to use the app on its own. The default runner is `macos-26-intel` (about 45 minutes), because Apple Silicon runners are often unavailable.
  ```powershell
  gh workflow run ios.yml -R kunalbatra01072000/guitarra -f variant=release -f runner=macos-26-intel
  ```
- **Android (APK)** produces the artifact `guitarra-android-<variant>` (`.apk`, arm64). Usually Android is built locally instead (section 5).
- **CI** runs typecheck, lint and unit tests on every push to `main`.

Download with `gh run download <id> -R kunalbatra01072000/guitarra -D <dir>`. Keep builds out of the Desktop.

## 3. Install

### iPhone (Sideloadly, USB)

1. Plug in the iPhone, unlock it, and tap **Trust This Computer**.
2. Open Sideloadly, drag in the `.ipa`, enter your Apple ID, and click **Start**. Keep **automatic refresh** on.
3. On the iPhone, go to **Settings → General → VPN & Device Management**, tap your Apple ID, then **Trust**.

**Free Apple ID limits**

- Apps stop launching after **7 days**; Sideloadly's automatic refresh (or a re-sideload of the same `.ipa`) renews it. Data stays because the bundle ID is the same.
- At most **3** sideloaded apps at once (musica and Guitarra use 2) and **10 new app IDs per 7 days**.
- No extensions, so there's no share-sheet entry: use **Files → Share → Open in Guitarra**, or import from inside the app.

### Android

Open the `.apk` on the phone and tap **Install**. Updates install over the top.

## 4. Daily development loop

1. Install the **development** build once.
2. On your PC: `cd C:\guitarra; npm start` (expo start --dev-client).
3. Put the phone on the same Wi-Fi, open **Guitarra dev** and pick the server.

You only need a new native build when you add a package with native code, change `modules/guitarra-audio`, or change `app.config.ts`.

## 5. Test on your PC (Android emulator)

Tools (user level, no admin): JDK 17 and the Android SDK with `platform-tools`, `emulator`, `platforms;android-37.0`, `build-tools;37.0.0`, `ndk;27.1.12297006`, `cmake;4.4.5` and an x86_64 system image.

Build from the clean clone `C:\gv`, so paths stay short (Windows' 260-character limit):

```powershell
if (-not (Test-Path C:\gv)) { git clone -q C:\guitarra C:\gv }
cd C:\gv; git fetch -q C:\guitarra main; git checkout -q -f --detach FETCH_HEAD; npm ci
powershell -ExecutionPolicy Bypass -File scripts\android-local.ps1          # x86_64, installs and launches
powershell -ExecutionPolicy Bypass -File scripts\android-local.ps1 -Abi arm64-v8a -NoInstall   # for phones
```

`C:\gv` builds whatever is committed on `C:\guitarra` `main`, so commit first. The script regenerates `android/`, gives object files short names (`scripts/shorten-objects.cmake`) and builds a release APK at `android\app\build\outputs\apk\release\app-release.apk`.

Screenshots: `adb shell screencap -p /sdcard/x.png; adb pull /sdcard/x.png <file>`.

## Troubleshooting

- **"Unable to verify app" / app won't open (iOS):** the 7-day signature expired. Re-sideload it.
- **iOS run cancelled after 15 minutes without starting:** no runner was free; run it again (on `macos-26-intel`).
- **Dev client can't find Metro:** run `npx expo start --dev-client --tunnel`, or allow Node through the Windows firewall on private networks.
