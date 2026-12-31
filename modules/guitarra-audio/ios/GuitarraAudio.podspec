Pod::Spec.new do |s|
  s.name           = 'GuitarraAudio'
  s.version        = '1.0.0'
  s.summary        = 'Audio engine for Guitarra'
  s.description    = 'Native audio for Guitarra: decoding, chord analysis, tuner, playback with key and speed, metronome (Phase 1).'
  s.author         = ''
  s.homepage       = 'https://github.com/kunalbatra01072000/guitarra'
  s.license        = { :type => 'MIT' }
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true
  s.swift_version  = '5.9'

  s.dependency 'ExpoModulesCore'
  s.frameworks = 'AVFoundation'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_COMPILATION_MODE' => 'wholemodule'
  }

  s.source_files = "**/*.{h,m,mm,swift}"
end
