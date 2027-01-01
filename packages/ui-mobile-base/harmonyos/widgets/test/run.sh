#!/bin/sh
# Checks the layouts against expected.txt on this machine, no HarmonyOS SDK needed.
# After an intended change: UPDATE=1 ./run.sh
set -e
cd "$(dirname "$0")"
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT
"${CXX:-c++}" -std=c++17 -O1 -g -fsanitize=address,undefined -I../include layout-test.cpp ../src/widget.cpp ../src/layouts.cpp ../src/flexbox.cpp ../src/params.cpp -o "$out/layout-test"
node trees.mjs | "$out/layout-test" >"$out/actual.txt"
if [ -n "$UPDATE" ]; then
	cp "$out/actual.txt" expected.txt
fi
diff -u expected.txt "$out/actual.txt"
echo "$(grep -c measures expected.txt) layout passes match"
