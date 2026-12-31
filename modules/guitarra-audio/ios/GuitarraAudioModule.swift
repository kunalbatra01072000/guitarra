import ExpoModulesCore

/// Guitarra's native audio engine. Empty in Phase 0; the decoder, chord analyzer, tuner and
/// playback engine are copied here from musica in Phase 1. See src/native/audio.ts.
public class GuitarraAudioModule: Module {
  public func definition() -> ModuleDefinition {
    Name("GuitarraAudio")

    Function("version") { () -> Int in
      1
    }
  }
}
