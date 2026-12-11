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
for attempt in 1 2 3; do
  if node scripts/mobile-pdf-recording/record.mjs "$out"; then exit 0; fi
  diagnostics
  if [[ "$attempt" == 3 ]]; then exit 1; fi
  echo "Restarting this take after the Android capture failed (attempt $attempt)."
  # Give the cold emulator a fresh Chrome task with the same published tool.
  # Software canvas avoids intermittent host-GPU readbacks on CI's virtual GPU.
  adb shell am force-stop com.android.chrome
  adb shell "echo 'chrome --disable-fre --no-first-run --no-default-browser-check --force-renderer-accessibility --disable-accelerated-2d-canvas --disable-accelerated-jpeg-decoding --remote-debugging-socket-name=chrome_devtools_remote' > /data/local/tmp/chrome-command-line"
  adb shell am start -W -f 0x10008000 -a android.intent.action.VIEW -d https://phcode.dev/tools/jpg-to-pdf.html -p com.android.chrome
  sleep 4
done
