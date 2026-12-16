#!/usr/bin/env bash
set -euo pipefail

# Installs CocoaPods without sudo or Homebrew (used on runners like Offstage Cloud
# that do not preinstall CocoaPods). No-op when `pod` is already available.
if command -v pod >/dev/null 2>&1; then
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
