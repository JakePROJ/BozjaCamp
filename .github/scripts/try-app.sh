#!/usr/bin/env bash
# Installs the APK on the running emulator and uses it like a new user would.
set -euo pipefail

adb install BozjaCamp.apk
maestro test .maestro/first-day.yaml
adb shell cmd uimode night yes
adb shell settings put system font_scale 1.5
maestro test .maestro/reopen.yaml
