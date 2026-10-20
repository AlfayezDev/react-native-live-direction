Pod::Spec.new do |s|
  s.name           = 'LiveDirection'
  s.version        = '0.2.0'
  s.summary        = 'Switch the native layout direction at runtime'
  s.description    = 'Re-applies the layout direction to the React surface so Yoga, native headers and controls flip without restarting the app.'
  s.author         = ''
  s.homepage       = 'https://github.com/'
  s.license        = 'MIT'
  s.platforms      = {
    :ios => '15.1',
    :tvos => '15.1'
  }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'
  s.dependency 'React-Core'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
end
