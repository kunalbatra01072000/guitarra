import { type NativeModule, requireOptionalNativeModule } from 'expo';

declare class GuitarraAudioModule extends NativeModule {
  /** Native API version; bumped when functions are added. */
  version(): number;
}

/**
 * The local `guitarra-audio` module (modules/guitarra-audio). Required lazily so JS tests and
 * builds without it degrade gracefully instead of crashing at import time.
 */
export const GuitarraAudio = requireOptionalNativeModule<GuitarraAudioModule>('GuitarraAudio');

/** The native module's API version, or 0 when it isn't in this build. */
export function nativeAudioVersion(): number {
  return GuitarraAudio?.version() ?? 0;
}
