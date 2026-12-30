#!/usr/bin/env bash
# Builds a minimal-size, signed universal Android release APK (Capacitor + WebView)
# supporting all Android phones (Android 8.0+ / API 26+, pure Java/WebView with zero native .so bloat).
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEB_DIR="$ROOT_DIR/apps/web-mobile"
ANDROID_DIR="$WEB_DIR/android"
ASSETS_DIR="$ANDROID_DIR/app/src/main/assets/public"

# Use keg-only Node 24 for Capacitor CLI v9 without touching global Node 22
if [[ -d "/opt/homebrew/opt/node@24/bin" ]]; then
  export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
fi

# Use Homebrew OpenJDK 21 (compatible with AGP / Gradle / Capacitor 9)
if [[ -d "/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home" ]]; then
  export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
  export PATH="$JAVA_HOME/bin:$PATH"
fi

if [[ -d "$HOME/Library/Android/sdk" ]]; then
  export ANDROID_HOME="$HOME/Library/Android/sdk"
  export ANDROID_SDK_ROOT="$ANDROID_HOME"
  export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/36.0.0:$PATH"
fi

echo "=== 1/5 Build Capacitor Web Bundle (SW disabled) ==="
cd "$ROOT_DIR"
pnpm --filter @bd-pdf/web-mobile build:capacitor

echo "=== 2/5 Sync Android Project & Optimize Packaged Web Assets ==="
cd "$WEB_DIR"
./node_modules/.bin/cap sync android

# Apply tracked minimal-size Gradle, ProGuard, adaptive vector icon & teal splash overlay
cp android-config/app/build.gradle android/app/build.gradle
cp android-config/app/proguard-rules.pro android/app/proguard-rules.pro
cp -r android-config/res/* android/app/src/main/res/

# Remove Service Worker (never used inside native Capacitor shell)
rm -f "$ASSETS_DIR/sw.js"

# Strip redundant legacy KaTeX .woff / .ttf formats (Android 8.0+ WebView natively supports .woff2!)
# Keep KaTeX_Size3-Regular .woff because KaTeX ships no .woff2 for Size3.
find "$ASSETS_DIR/assets" -type f \( -name 'KaTeX_*.ttf' -o \( -name 'KaTeX_*.woff' ! -name 'KaTeX_Size3-Regular*' \) \) -delete

# Remove bulky default Capacitor splash PNGs (replaced by vector teal splash theme)
rm -rf "$ANDROID_DIR/app/src/main/res/drawable-land-"* "$ANDROID_DIR/app/src/main/res/drawable-port-"*

echo "=== 3/5 Build Minimal Signed Universal Release APK ==="
cd "$ANDROID_DIR"
./gradlew --no-daemon clean assembleRelease

APK_OUT="$ANDROID_DIR/app/build/outputs/flutter-apk"
RAW_APK="$ANDROID_DIR/app/build/outputs/apk/release/app-release.apk"
FINAL_DIR="$ROOT_DIR/dist/release"
FINAL_APK="$FINAL_DIR/projukti-book-v1.0.0-universal.apk"
mkdir -p "$FINAL_DIR"
cp "$RAW_APK" "$FINAL_APK"

echo "=== 4/5 Verify APK Signature (v1/v2/v3) & Checksum ==="
APKSIGNER="$ANDROID_HOME/build-tools/36.0.0/apksigner"
"$APKSIGNER" verify --verbose --print-certs "$FINAL_APK"
shasum -a 256 "$FINAL_APK" | tee "$FINAL_APK.sha256"

echo "=== 5/5 Final APK Size Report ==="
ls -lh "$FINAL_APK"
echo "Bytes: $(stat -f%z "$FINAL_APK")"
