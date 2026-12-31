import type { ConfigContext, ExpoConfig } from 'expo/config';

// Permanent IDs (see AGENTS.md): never change them, or sideloaded installs and their data are lost.
// APP_VARIANT=development builds the dev client with its own bundle ID so it can be installed next
// to the release build (a second free-Apple-ID sideload slot).
const IS_DEV = process.env.APP_VARIANT === 'development';
// `||` (not `??`): CI passes an empty string when the repo variable isn't set.
const BASE_ID = process.env.GUITARRA_BUNDLE_ID || 'com.kunalbatra.guitarra';
const BUNDLE_ID = IS_DEV ? `${BASE_ID}.dev` : BASE_ID;

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: IS_DEV ? 'Guitarra dev' : 'Guitarra',
  slug: 'guitarra',
  version: '0.1.0',
  platforms: ['ios', 'android'],
  scheme: IS_DEV ? 'guitarra-dev' : 'guitarra',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  backgroundColor: '#14100C',
  ios: {
    bundleIdentifier: BUNDLE_ID,
    // CI passes its run number, so every build installs as a newer version.
    buildNumber: process.env.GUITARRA_BUILD_NUMBER || '1',
    supportsTablet: false,
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    package: BUNDLE_ID,
    adaptiveIcon: {
      backgroundColor: '#14100C',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
    blockedPermissions: [
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
    ],
  },
  // Memoizes components and hooks automatically (JS only; `npx expo lint` checks its rules).
  experiments: { reactCompiler: true },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',
        imageWidth: 160,
        resizeMode: 'contain',
        backgroundColor: '#FBF7F2',
        dark: { backgroundColor: '#14100C' },
      },
    ],
    'expo-font',
  ],
});
