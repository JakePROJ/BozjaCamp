#!/usr/bin/env bash
# Installs the app on an iPhone simulator and uses it like a new user would.
set -euo pipefail

app="$1"
device=$(xcrun simctl list devices available --json |
  jq -r '[.devices | to_entries[] | select(.key | contains("iOS")) | .value[] | select(.name | startswith("iPhone"))] | last | .udid')

show_device_state() {
  xcrun simctl spawn "$device" log show --last 5m --style compact \
    --predicate 'process == "BozjaCamp" AND messageType >= 16' | tail -80
  maestro --device "$device" hierarchy | grep -E '"(text|accessibilityText)" *: *"[^"]' || true
}
trap show_device_state ERR

xcrun simctl boot "$device"
xcrun simctl bootstatus "$device"
xcrun simctl install "$device" "$app"
maestro --device "$device" test .maestro/first-day.yaml
xcrun simctl ui "$device" appearance dark
xcrun simctl ui "$device" content_size accessibility-large
maestro --device "$device" test .maestro/reopen.yaml
