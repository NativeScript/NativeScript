#!/usr/bin/env bash
set -euo pipefail

# NativeScript iOS builds require the `xcodeproj` gem (both @nativescript/doctor
# and xcconfig merging via `ruby -e "require 'xcodeproj'"`). Installs a relocatable
# Ruby + xcodeproj without sudo or Homebrew (~2s). No-op when already available.
if command -v xcodeproj >/dev/null 2>&1; then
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

gem install xcodeproj --no-document
xcodeproj --version
