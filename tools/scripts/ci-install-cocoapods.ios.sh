#!/usr/bin/env bash
set -euo pipefail

# NativeScript iOS builds require CocoaPods and the `xcodeproj` gem
# (@nativescript/doctor verifies both `pod --version` and `which xcodeproj`,
# and xcconfig merging runs `ruby -e "require 'xcodeproj'"`).
# Installs a relocatable Ruby + CocoaPods without sudo or Homebrew.
if command -v pod >/dev/null 2>&1 && command -v xcodeproj >/dev/null 2>&1; then
  exit 0
fi

RUBY_VERSION="3.3.8"
RUBY_DIR="${RUNNER_TEMP:-/tmp}/portable-ruby"
mkdir -p "$RUBY_DIR"

curl -fsSL "https://github.com/Homebrew/homebrew-portable-ruby/releases/download/${RUBY_VERSION}/portable-ruby-${RUBY_VERSION}.arm64_big_sur.bottle.tar.gz" \
  | tar -xz -C "$RUBY_DIR"

RUBY_BIN="${RUBY_DIR}/portable-ruby/${RUBY_VERSION}/bin"
export PATH="${RUBY_BIN}:${PATH}"

if [ -n "${GITHUB_PATH:-}" ]; then
  echo "$RUBY_BIN" >> "$GITHUB_PATH"
fi

gem install cocoapods --no-document
pod --version
xcodeproj --version
