package expo.modules.guitarraaudio

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Guitarra's native audio engine. Empty in Phase 0; the decoder, chord analyzer, tuner and
 * playback engine are copied here from musica in Phase 1. See src/native/audio.ts.
 */
class GuitarraAudioModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("GuitarraAudio")

    Function("version") { 1 }
  }
}
