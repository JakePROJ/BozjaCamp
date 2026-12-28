#!/usr/bin/env bash
# Installs the APK on the running emulator and uses it like a new user would.
set -euo pipefail

show_device_state() {
  adb logcat -d -s ReactNativeJS:V ReactNative:V AndroidRuntime:E DEBUG:F SoLoader:E | tail -150
  maestro hierarchy | grep -E '"(text|accessibilityText)" *: *"[^"]' || true
}
trap show_device_state ERR

# The emulator's own launcher sometimes freezes, and its pop-up then covers the app.
adb shell settings put global hide_error_dialogs 1
adb install BozjaCamp.apk
maestro test .maestro/first-day.yaml
adb shell cmd uimode night yes
adb shell settings put system font_scale 1.5
maestro test .maestro/reopen.yaml
