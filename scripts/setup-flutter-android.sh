#!/usr/bin/env bash
# One-time setup helper for Flutter/Dart + Android JDK on Apple Silicon Mac.
set -euo pipefail

echo "=== Projukti Book Flutter + Android Setup ==="
if ! command -v flutter >/dev/null 2>&1; then
  echo "Installing Flutter SDK via Homebrew..."
  brew install --cask flutter
fi

if [[ -d "/opt/homebrew/opt/openjdk@17" ]]; then
  export JAVA_HOME="/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
  export PATH="$JAVA_HOME/bin:$PATH"
  echo "JAVA_HOME=$JAVA_HOME"
fi

if [[ -d "$HOME/Library/Android/sdk" ]]; then
  export ANDROID_HOME="$HOME/Library/Android/sdk"
  export PATH="$ANDROID_HOME/platform-tools:$PATH"
  echo "ANDROID_HOME=$ANDROID_HOME"
fi

flutter doctor -v
echo "Tip: add JAVA_HOME & ANDROID_HOME exports to your ~/.zshrc, then run: bash scripts/build-apk.sh"
