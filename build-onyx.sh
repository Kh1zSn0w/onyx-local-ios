#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export PLUS_STORE_GATE=false E2E_BUILD=false NODE_OPTIONS=--max-old-space-size=8192
printf 'ENABLE_OFFLINE_MODE=true\nENABLE_AUTHENTICATION=false\nENABLE_PALSHUB_INTEGRATION=false\n' > .env
printf '// Onyx local build\n' > ios/Config/Env.xcconfig
yarn install --frozen-lockfile
INIT_CWD="$PWD" node node_modules/react-native-enriched-markdown/postinstall.mjs
(cd ios && pod install)
mkdir -p build/Payload
xcodebuild -workspace ios/PocketPal.xcworkspace -scheme PocketPal -configuration Release -sdk iphoneos -destination 'generic/platform=iOS' -derivedDataPath "$PWD/build/Derived" CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" COMPILER_INDEX_STORE_ENABLE=NO build > build/native.log 2>&1 || {
  grep -E 'error:|fatal:|Error:|failed|No such file' build/native.log | tail -40 || true
  tail -35 build/native.log
  exit 1
}
app=build/Derived/Build/Products/Release-iphoneos/PocketPal.app
test -s "$app/main.jsbundle"
test -s "$app/PocketPal"
test "$(/usr/libexec/PlistBuddy -c 'Print CFBundleIdentifier' "$app/Info.plist")" = local.onyx.chat
if grep -aq PLUS_STORE_GATE_ON "$app/main.jsbundle"; then exit 1; fi
ditto "$app" build/Payload/PocketPal.app
(cd build && ditto -c -k --keepParent Payload Onyx.ipa && unzip -tq Onyx.ipa)
