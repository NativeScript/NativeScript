#!/usr/bin/env bash
set -e -o pipefail

IOS_SRC=packages/types-ios/src/lib/ios
IOS_DST=packages/types-minimal/src/lib/ios
ANDROID_SRC=packages/types-android/src/lib/android
ANDROID_DST=packages/types-minimal/src/lib/android/api

# UIViewNativeScript adds the UIView categories core calls; the rest are the frameworks
# apps reach for most.
IOS_MODULES=(ARKit AVFAudio AudioToolbox AVFoundation CoreGraphics CoreMIDI CoreMotion Foundation ObjectiveC PDFKit Speech UIKit UIUtilities UIViewNativeScript Vision WebKit)

echo "Deleting old ios typings (ios/objc-x86_64, ios/ns-native)..."
rm -rf "$IOS_DST/objc-x86_64" "$IOS_DST/ns-native"
mkdir -p "$IOS_DST/objc-x86_64" "$IOS_DST/ns-native"

echo "Copying minimal typings to ios..."
cp "$IOS_SRC/runtime.d.ts" "$IOS_SRC/interop.d.ts" "$IOS_DST/"
for module in "${IOS_MODULES[@]}"; do
	echo "Including: $module"
	cp "$IOS_SRC/objc-x86_64/objc!$module.d.ts" "$IOS_DST/objc-x86_64/"
	cp "$IOS_SRC/ns-native/ns!$module.d.ts" "$IOS_DST/ns-native/"
	if [ -f "$IOS_SRC/ns-native/global!$module.d.ts" ]; then
		cp "$IOS_SRC/ns-native/global!$module.d.ts" "$IOS_DST/ns-native/"
	fi
done

# The copied modules reference modules left out. A reference to a missing file is an
# error skipLibCheck does not hide, so those references go; the types they would have
# supplied read as any, as unresolved imports do.
echo "Dropping references to modules left out..."
for file in "$IOS_DST"/ns-native/*.d.ts; do
	perl -ni -e 'if (m{^/// <reference path="\./([^"]+)" />$}) { print if -f "'"$IOS_DST"'/ns-native/$1" } else { print }' "$file"
done

# A module adding categories to a left-out module's classes declares that module in a
# block of its own. Such a block would make the left-out module exist with only those
# members, so its other types stop reading as any; the block goes. Blocks run up to the
# next top-level declare module.
echo "Dropping categories on modules left out..."
for file in "$IOS_DST"/ns-native/ns\!*.d.ts; do
	perl -ni -e 'if (m{^declare module "ns:native/ios/([^"]+)" \{$}) { $skip = !-f "'"$IOS_DST"'/ns-native/ns!$1.d.ts" } print unless $skip' "$file"
done

pushd "$IOS_DST" > /dev/null
echo '/// <reference path="runtime.d.ts" />' > ios.d.ts
for i in objc-x86_64/*.d.ts; do
	echo "/// <reference path=\"$i\" />" >> ios.d.ts
done
popd > /dev/null

echo "Deleting old android typings..."
rm -rf "$ANDROID_DST"
mkdir -p "$ANDROID_DST"

echo "Copying minimal typings to android/api..."
for i in android-declarations.d.ts ns-native-declarations.d.ts interop.d.ts android-platform-37.d.ts android-platform-37.globals.d.ts androidx-32.d.ts androidx-32.globals.d.ts; do
	echo "Including: $i"
	cp "$ANDROID_SRC/$i" "$ANDROID_DST/$i"
done

echo "Checking that every reference resolves..."
missing=0
while IFS= read -r file; do
	dir=$(dirname "$file")
	while IFS= read -r ref; do
		if [ ! -f "$dir/$ref" ]; then
			echo "error: $file references $ref, which does not exist"
			missing=1
		fi
	done < <(sed -n 's|^/// <reference path="\([^"]*\)" />$|\1|p' "$file")
done < <(find packages/types-minimal/src -name '*.d.ts')
[ "$missing" -eq 0 ]

echo "Checking that no left-out module is declared..."
for file in "$IOS_DST"/ns-native/*.d.ts; do
	while IFS= read -r module; do
		if [ ! -f "$IOS_DST/ns-native/ns!$module.d.ts" ]; then
			echo "error: $file declares ns:native/ios/$module, which the subset leaves out"
			missing=1
		fi
	done < <(sed -n 's|^declare module "ns:native/ios/\([^"]*\)" {$|\1|p' "$file")
done
[ "$missing" -eq 0 ]
