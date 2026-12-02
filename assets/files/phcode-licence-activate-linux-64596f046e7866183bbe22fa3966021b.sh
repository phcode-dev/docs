#!/bin/bash
# Copyright (c) 2026 core.ai. SPDX-License-Identifier: AGPL-3.0-or-later
# Activate an education/volume licence for all users. See the education deployment guide.
set +x
set -euo pipefail
umask 077

# Report a deployment failure without printing credentials or server response bodies.
fail() {
    printf '%s\n' "$1" >&2
    exit 1
}

if [[ "${1:-}" == "--help" ]]; then
    printf 'Usage: %s [--key-file FILE | --remove]\nOr provide PHCODE_LICENCE_KEY in the environment. Run as root.\n' "$0"
    exit 0
fi

remove=false
licence_key="${PHCODE_LICENCE_KEY:-}"
if [[ "$#" -eq 1 && "$1" == "--remove" ]]; then
    remove=true
elif [[ "$#" -eq 2 && "$1" == "--key-file" ]]; then
    licence_key=$(cat -- "$2") || fail "Cannot read the licence key file."
elif [[ "$#" -ne 0 ]]; then
    fail "Use --remove, --key-file FILE, or set PHCODE_LICENCE_KEY. See --help."
fi
[[ "$(id -u)" == "0" ]] || fail "Run this script as root (sudo) to activate for every user."

[[ "$(uname -s)" == "Linux" ]] || fail "This script requires Linux."

licence_dir='/etc/phoenix-code-control'
if [[ "$remove" == true ]]; then
    [[ ! -L "$licence_dir" && ! -L "$licence_dir/device-license" ]] ||
        fail "The licence location must not be a symbolic link."
    rm -f -- "$licence_dir/device-license"
    printf '%s\n' "System-wide activation removed. Restart Phoenix Code to apply it."
    printf '%s\n' "A license activated through the app may also need Help > Manage Licenses > Deactivate for that user."
    exit 0
fi
[[ -n "$licence_key" ]] || fail "No licence key supplied."

for dependency in curl python3 sha256sum; do
    command -v "$dependency" >/dev/null || fail "Required command is missing: $dependency"
done

device_id=$(cat /etc/machine-id) || fail "Cannot read /etc/machine-id."
device_id=$(printf '%s' "$device_id" | tr -d '\r\n')
[[ "$device_id" =~ ^[[:xdigit:]]{32}$ ]] || fail "The machine ID is missing or invalid."
device_hash=$(printf '%s' "$device_id" | sha256sum | awk '{print $1}')

# Encode the key as JSON data, never as shell syntax or a curl command-line argument.
create_request() {
    PHCODE_LICENCE_KEY="$licence_key" PHCODE_DEVICE_HASH="$device_hash" python3 - <<'PY'
import json
import os
import sys

key = os.environ["PHCODE_LICENCE_KEY"].lstrip("\ufeff").strip()
if not key:
    sys.exit("The licence key is empty.")
print(json.dumps({
    "licenseKey": key,
    "deviceLicenseKey": os.environ["PHCODE_DEVICE_HASH"],
    "platform": "linux",
    "deviceLabel": "Phoenix Code - linux"
}))
PY
}

# Accept only the API's boolean success flag, including on HTTP 200 responses.
check_response() {
    python3 - "$1" <<'PY'
import json
import sys

try:
    with open(sys.argv[1], encoding="utf-8") as response_file:
        result = json.load(response_file)
    sys.exit(0 if isinstance(result, dict) and result.get("isSuccess") is True else 1)
except (OSError, ValueError):
    sys.exit(1)
PY
}

# Match login-service.js: SHA-256 of the trimmed OS ID, with no salt or trailing newline.
[[ "$device_hash" =~ ^[0-9a-f]{64}$ ]] || fail "Could not hash the device ID."
request=$(create_request) || fail "Cannot encode the licence key."

# Check the destination before consuming a server activation; stage on the same filesystem.
[[ ! -L "$licence_dir" ]] || fail "The licence directory must not be a symbolic link."
mkdir -p "$licence_dir"
chmod 0755 "$licence_dir"
[[ ! -L "$licence_dir/device-license" ]] || fail "The licence marker must not be a symbolic link."
[[ ! -e "$licence_dir/device-license" || -f "$licence_dir/device-license" ]] ||
    fail "The licence marker is not a regular file."
work_dir=$(mktemp -d "$licence_dir/.activate.XXXXXX")
trap 'rm -rf -- "$work_dir"' EXIT
trap 'exit 1' HUP INT TERM
printf '{}' > "$work_dir/device-license"
chmod 0644 "$work_dir/device-license"

# Disable curlrc, require HTTPS and do not follow redirects or retry registration.
# A lost response can mean the server registered the device; rerun after resolving connectivity.
if ! http_status=$(printf '%s' "$request" | curl -q --silent --show-error \
    --proto '=https' --connect-timeout 15 --max-time 60 \
    --header 'Content-Type: application/json' --data-binary @- \
    --output "$work_dir/response.json" --write-out '%{http_code}' \
    'https://account.phcode.dev/registerDevice'); then
    fail "Registration could not be confirmed. Check connectivity and rerun; the local marker was not changed."
fi
unset licence_key request
[[ "$http_status" == 2[0-9][0-9] ]] ||
    fail "Registration failed (HTTP $http_status). Check the key, expiry and available device quota."
check_response "$work_dir/response.json" ||
    fail "The server did not confirm activation. Check the key, expiry and available device quota."

# The marker contains no key. Phoenix checks the server for the actual device entitlement.
mv -f "$work_dir/device-license" "$licence_dir/device-license"
printf '%s\n' "Licence activated for all users. Restart Phoenix Code to apply it."
