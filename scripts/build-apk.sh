#!/usr/bin/env bash
# Exports verified offline book packs via Rust `pbs`, then builds the Flutter Android APK.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$ROOT_DIR/apps/mobile-dart"

if [[ -d "/opt/homebrew/opt/openjdk@17" ]]; then
  export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
  export PATH="$JAVA_HOME/bin:$PATH"
fi
if [[ -d "$HOME/Library/Android/sdk" ]]; then
  export ANDROID_HOME="$HOME/Library/Android/sdk"
  export PATH="$ANDROID_HOME/platform-tools:$PATH"
fi

bash "$ROOT_DIR/scripts/pbs.sh" pack

if ! command -v flutter >/dev/null 2>&1; then
  echo "[ERROR] Flutter SDK not installed yet. Run: bash scripts/setup-flutter-android.sh"
  exit 1
fi

cd "$APP_DIR"
if [[ ! -f "android/gradlew" ]]; then
  echo "[INFO] Bootstrapping native Android Gradle wrapper via flutter create --platforms=android ."
  flutter create --platforms=android --org com.projuktilabs --project-name projukti_book_mobile .
fi

flutter pub get
flutter test
flutter build apk --release
echo "[OK] Android APK ready: $APP_DIR/build/app/outputs/flutter-apk/app-release.apk"
