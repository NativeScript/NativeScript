#!/bin/sh
# Builds the HarmonyOS widgets into @nativescript/core's platform files.
# OHOS_NDK_HOME overrides the SDK's native folder, DevEco Studio's by default.
set -e

cd "$(dirname "$0")/harmonyos/widgets"
NDK="${OHOS_NDK_HOME:-/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/native}"
CLANG="$NDK/llvm/bin/clang++"
if [ ! -x "$CLANG" ]; then
	echo "No HarmonyOS native SDK at $NDK, set OHOS_NDK_HOME" >&2
	exit 1
fi

OUT="${1:-../../../core/platforms/harmonyos}"
mkdir -p "$OUT/include"
cp include/nativescript_widgets.h "$OUT/include/"

for ARCH in arm64 x64; do
	case $ARCH in arm64) TRIPLE=aarch64-linux-ohos ;; x64) TRIPLE=x86_64-linux-ohos ;; esac
	mkdir -p "$OUT/lib/$ARCH"
	"$CLANG" --target=$TRIPLE --sysroot="$NDK/sysroot" \
		-std=c++17 -Os -flto -fPIC -fvisibility=hidden -ffunction-sections -fdata-sections -fno-exceptions -fno-rtti \
		-Wall -Wextra -Wno-unused-parameter -Wno-missing-field-initializers \
		-Iinclude src/*.cpp \
		-shared -static-libstdc++ -Wl,-soname,libnativescript_widgets.so -Wl,--gc-sections -Wl,--exclude-libs,ALL -Wl,-z,max-page-size=65536 -s \
		-lace_ndk.z -o "$OUT/lib/$ARCH/libnativescript_widgets.so"
	ls -l "$OUT/lib/$ARCH/libnativescript_widgets.so"
done
