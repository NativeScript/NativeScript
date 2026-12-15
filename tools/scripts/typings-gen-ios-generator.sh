#!/bin/bash
# Stands in for objc-metadata-generator in the project typings-gen.sh builds.
# Next to the global typings the build asks for in <dir>, the real generator
# (objc-metadata-generator.real) also writes the ns:native modules to
# <dir>-modules.
real="$(dirname "$0")/objc-metadata-generator.real"
args=()
modules=
prev=
for arg in "$@"; do
	# Generator options must come before Xclang; everything after it goes to clang.
	if [ "$arg" = Xclang ] && [ -n "$modules" ]; then
		args+=(-output-typescript-modules "$modules")
		modules=
	fi
	args+=("$arg")
	if [ "$prev" = -output-typescript ]; then
		modules="$arg-modules"
	fi
	prev=$arg
done
exec "$real" "${args[@]}"
