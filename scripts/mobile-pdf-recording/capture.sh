#!/usr/bin/env bash
set -eu
out="$1"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
diagnostics() {
  adb exec-out screencap -p > "$out/failure.png" || true
  adb shell dumpsys activity activities | grep -m1 topResumedActivity || true
  adb shell content query --uri content://media/external_primary/images/media --projection _id:_display_name:_size:mime_type:relative_path:is_pending:datetaken || true
  adb shell uiautomator dump /sdcard/recording-window.xml >/dev/null && adb pull /sdcard/recording-window.xml "$out/window.xml" || true
}
trap diagnostics ERR
node scripts/mobile-pdf-recording/prepare.mjs
node scripts/mobile-pdf-recording/record.mjs "$out"
