#!/usr/bin/env bash
set -euo pipefail
out="$RUNNER_TEMP/iphone-take"
mkdir -p "$out"
xcrun simctl list devices available -j > "$out/devices.json"
device=$(node -e 'const req = Object.entries(require(process.argv[1]).devices).find(([runtime]) => runtime.endsWith("iOS-26-2")); console.log(req[1].find(d=>d.name==="iPhone 17 Pro").udid)' "$out/devices.json")
echo "IPHONE_UDID=$device" >> "$GITHUB_ENV"
xcrun simctl boot "$device" &
boot=$!
install_dir="$RUNNER_TEMP/iphone-input"
mkdir -p "$install_dir"
archive="$install_dir/axe.tar.gz"
curl -fsSL --retry 3 https://github.com/cameroncooke/AXe/releases/download/v2.2.0/AXe-macOS-homebrew-v2.2.0.tar.gz -o "$archive"
echo "66a8696752fe14266a111a231510ac233ce113ba39585aecf945b1e93ee899c1  $archive" | shasum -a 256 -c -
tar -xzf "$archive" -C "$install_dir"
axe=$(find "$install_dir" -type f -name axe | head -1)
codesign --force --sign - --timestamp=none "$install_dir/Frameworks/FBControlCore.framework" "$install_dir/Frameworks/FBSimulatorControl.framework" "$axe"
echo "IPHONE_AXE=$axe" >> "$GITHUB_ENV"
"$axe" --version
if [[ ! -x "$RUNNER_TEMP/iphone-labels" ]]; then
  xcrun --sdk macosx clang -fmodules -fobjc-arc scripts/iphone-pdf-recording/labels.m -framework Foundation -framework Vision -framework CoreGraphics -o "$RUNNER_TEMP/iphone-labels" &
  labels_build=$!
fi
app="$RUNNER_TEMP/Workshop.app"
if [[ ! -x "$app/Workshop" ]]; then
mkdir -p "$app"
cp scripts/iphone-pdf-recording/Info.plist "$app/Info.plist"
sdk=$(xcrun --sdk iphonesimulator --show-sdk-path)
xcrun --sdk iphonesimulator clang -fmodules -isysroot "$sdk" -target "$(uname -m)-apple-ios17.0-simulator" -fobjc-arc scripts/iphone-pdf-recording/Workshop.m -framework UIKit -framework Foundation -framework CoreGraphics -o "$app/Workshop"
codesign --force --sign - "$app"
fi
if [[ -n "${labels_build:-}" ]]; then wait "$labels_build"; fi
wait "$boot"
xcrun simctl bootstatus "$device" -b
xcrun simctl status_bar "$device" override --time '9:41' --batteryState charged --batteryLevel 100
xcrun simctl install "$device" "$app"
xcrun simctl launch "$device" dev.phcode.qa.workshop
docs="$(xcrun simctl get_app_container "$device" dev.phcode.qa.workshop data)/Documents"
mkdir -p "$docs"
cp scripts/mobile-pdf-recording/photos/*.jpg "$docs/"
xcrun simctl terminate "$device" dev.phcode.qa.workshop
