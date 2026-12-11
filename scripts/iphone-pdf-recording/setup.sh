#!/usr/bin/env bash
set -euo pipefail
out="$RUNNER_TEMP/iphone-take"
mkdir -p "$out"
xcrun simctl list devices available -j > "$out/devices.json"
device=$(node -e 'const entries = Object.entries(require(process.argv[1]).devices).filter(([runtime]) => runtime.includes("iOS")).sort(([a],[b]) => b.localeCompare(a, undefined, {numeric:true})); const preferred = entries.find(([runtime]) => runtime.includes("iOS-18")) ?? entries[0]; const phone=preferred[1].find(d=>d.name==="iPhone 16 Pro") ?? preferred[1].find(d=>d.name.startsWith("iPhone")); console.log(phone.udid)' "$out/devices.json")
echo "IPHONE_UDID=$device" >> "$GITHUB_ENV"
xcrun simctl boot "$device"
xcrun simctl bootstatus "$device" -b
xcrun simctl status_bar "$device" override --time '9:41' --batteryState charged --batteryLevel 100

# A Files location containing just the two fictional forms, like a reader's
# folder under On My iPhone. Safari still opens the system file picker.
app="$RUNNER_TEMP/Workshop.app"
mkdir -p "$app"
cp scripts/iphone-pdf-recording/Info.plist "$app/Info.plist"
sdk=$(xcrun --sdk iphonesimulator --show-sdk-path)
xcrun --sdk iphonesimulator swiftc -parse-as-library -sdk "$sdk" -target "$(uname -m)-apple-ios17.0-simulator" scripts/iphone-pdf-recording/Workshop.swift -o "$app/Workshop"
codesign --force --sign - "$app"
xcrun simctl install "$device" "$app"
xcrun simctl launch "$device" dev.phcode.qa.workshop
docs="$(xcrun simctl get_app_container "$device" dev.phcode.qa.workshop data)/Documents"
mkdir -p "$docs"
cp scripts/mobile-pdf-recording/photos/*.jpg "$docs/"
xcrun simctl terminate "$device" dev.phcode.qa.workshop
