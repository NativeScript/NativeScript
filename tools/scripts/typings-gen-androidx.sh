#!/usr/bin/env bash
set -euo pipefail

SCRIPT_NAME=$(basename "$0")
REPO_ROOT=$(cd "$(dirname "$0")/../.." && pwd)
TYPES_DIR="$REPO_ROOT/packages/types-android/src/lib/android"
SDK_ROOT=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}

RUNTIME_VERSION=latest
GENERATOR_JAR=
PLATFORMS=()
NAME=32
GLOBAL_ONLY=false
# The runtime's app template no longer adds legacy-support-v4, but the package has always
# described it (androidx.legacy, androidx.media, android.support.v4, ...).
EXTRA_DEPENDENCIES=(androidx.legacy:legacy-support-v4:1.0.0)

usage() {
	cat <<USAGE
Generates @nativescript/types-android's androidx typings (android/androidx-<name>.d.ts)
from the AndroidX and Material libraries a NativeScript app builds against: the
ns_default_androidx_* dependencies of @nativescript/android's app template, plus
${EXTRA_DEPENDENCIES[*]}, with everything they pull in from the androidx,
com.google.android.material and com.google.guava:listenablefuture groups. Other
transitive jars (Kotlin, annotations) only resolve super classes.

The typings are ns:native modules with global aliases in
android/androidx-<name>.globals.d.ts, like the platform typings
typings-gen-android.sh writes. --global writes the global namespaces alone.

Usage:
  ./$SCRIPT_NAME [options]

Options:
  -r, --runtime <version>   @nativescript/android version to take the dependency
                            versions, Gradle wrapper and dts-generator from
                            (default: $RUNTIME_VERSION).
  -g, --generator <jar>     Use this dts-generator.jar instead of the runtime's.
  -p, --platform <dir>      SDK platform whose android.jar resolves super classes;
                            repeat it for several, newest first (default: every
                            installed platform, so that classes a newer platform
                            dropped, such as android.hardware.fingerprint, still
                            resolve for the merged platform typings).
  -n, --name <name>         Name the files androidx-<name>.d.ts (default: $NAME,
                            the name the package's entry files reference).
      --global              Write global namespaces only.
      --sdk-root <dir>      Android SDK root (default: \$ANDROID_HOME, then
                            \$ANDROID_SDK_ROOT, then ~/Library/Android/sdk).
  -h, --help                Print this message.
USAGE
}

die() {
	printf 'error: %s\n' "$1" >&2
	exit 1
}

while [ $# -gt 0 ]; do
	option=$1
	shift
	case "$option" in
		-h | --help)
			usage
			exit 0
			;;
		--global)
			GLOBAL_ONLY=true
			continue
			;;
	esac
	[ $# -gt 0 ] || die "$option needs a value"
	value=$1
	shift
	case "$option" in
		-r | --runtime) RUNTIME_VERSION=$value ;;
		-g | --generator) GENERATOR_JAR=$(cd "$(dirname "$value")" && pwd)/$(basename "$value") ;;
		-p | --platform) PLATFORMS+=("$value") ;;
		-n | --name) NAME=$value ;;
		--sdk-root) SDK_ROOT=$value ;;
		*) die "unknown option: $option" ;;
	esac
done

if [ ${#PLATFORMS[@]} -eq 0 ]; then
	while read -r platform; do
		PLATFORMS+=("$platform")
	done < <(find "$SDK_ROOT/platforms" -mindepth 2 -maxdepth 2 -name android.jar 2>/dev/null |
		sed 's|/android.jar$||; s|.*/||' | sort -rV)
	[ ${#PLATFORMS[@]} -gt 0 ] || die "no platforms are installed under $SDK_ROOT/platforms"
fi
ANDROID_JARS=()
for platform in "${PLATFORMS[@]}"; do
	jar="$SDK_ROOT/platforms/$platform/android.jar"
	[ -f "$jar" ] || die "\"$jar\" does not exist"
	ANDROID_JARS+=("$jar")
done

WORK_DIR=$(mktemp -d)
trap 'chmod -R u+rwX "$WORK_DIR" 2>/dev/null; rm -rf "$WORK_DIR"' EXIT

echo "Extracting @nativescript/android@$RUNTIME_VERSION..."
(cd "$WORK_DIR" && npm pack "@nativescript/android@$RUNTIME_VERSION" --silent > /dev/null && tar -xzf ./*.tgz)
FRAMEWORK="$WORK_DIR/package/framework"
GENERATOR_JAR=${GENERATOR_JAR:-$FRAMEWORK/build-tools/dts-generator.jar}

DEPENDENCIES=("${EXTRA_DEPENDENCIES[@]}")
while read -r property version; do
	case "$property" in
		appcompat) DEPENDENCIES+=("androidx.appcompat:appcompat:$version") ;;
		exifinterface) DEPENDENCIES+=("androidx.exifinterface:exifinterface:$version") ;;
		fragment) DEPENDENCIES+=("androidx.fragment:fragment:$version") ;;
		material) DEPENDENCIES+=("com.google.android.material:material:$version") ;;
		multidex) DEPENDENCIES+=("androidx.multidex:multidex:$version") ;;
		transition) DEPENDENCIES+=("androidx.transition:transition:$version") ;;
		viewpager) DEPENDENCIES+=("androidx.viewpager2:viewpager2:$version") ;;
		*) die "ns_default_androidx_${property}_version in @nativescript/android's gradle.properties maps to no library; add it here" ;;
	esac
done < <(sed -n 's/^ns_default_androidx_\([a-z0-9]*\)_version *= *\([^ ]*\).*/\1 \2/p' "$FRAMEWORK/gradle.properties")
[ ${#DEPENDENCIES[@]} -gt ${#EXTRA_DEPENDENCIES[@]} ] || die "@nativescript/android@$RUNTIME_VERSION declares no ns_default_androidx_* versions"

echo "Resolving:"
printf '  %s\n' "${DEPENDENCIES[@]}"
PROJECT="$WORK_DIR/resolve"
mkdir -p "$PROJECT"
printf "rootProject.name = 'androidx-typings'\n" > "$PROJECT/settings.gradle"
{
	printf 'repositories { google(); mavenCentral() }\n'
	printf 'configurations { androidx { canBeResolved = true; canBeConsumed = false } }\n'
	printf 'dependencies {\n'
	printf '\tandroidx "%s"\n' "${DEPENDENCIES[@]}"
	printf '}\n'
	cat <<'GRADLE'
tasks.register('listArtifacts') {
	def artifacts = configurations.androidx.incoming.artifacts
	doLast {
		artifacts.each { a ->
			def id = a.id.componentIdentifier
			println "ARTIFACT\t${id.group}:${id.module}:${id.version}\t${a.file}"
		}
	}
}
GRADLE
} > "$PROJECT/build.gradle"
"$FRAMEWORK/gradlew" --quiet --project-dir "$PROJECT" listArtifacts > "$WORK_DIR/artifacts.txt"

CLASSES="$WORK_DIR/androidx"
mkdir -p "$CLASSES" "$WORK_DIR/super"
SUPERS=("${ANDROID_JARS[@]}")
INPUTS=()
while IFS=$'\t' read -r tag coordinates file; do
	[ "$tag" = ARTIFACT ] || continue
	case "$coordinates" in
		androidx.* | com.google.android.material:* | com.google.guava:listenablefuture:*) INPUTS+=("$coordinates") ;;
		*)
			SUPERS+=("$file")
			continue
			;;
	esac
	jars=()
	case "$file" in
		# An aar's own classes are classes.jar; libs/ holds what it repackages, such as
		# emoji2's flatbuffer classes.
		*.aar)
			rm -rf "$WORK_DIR/aar"
			unzip -q -o "$file" classes.jar 'libs/*.jar' -d "$WORK_DIR/aar" || [ $? -eq 11 ]
			while IFS= read -r jar; do
				jars+=("$jar")
			done < <(find "$WORK_DIR/aar" -name '*.jar')
			;;
		*) jars=("$file") ;;
	esac
	for jar in ${jars[@]+"${jars[@]}"}; do
		(cd "$CLASSES" && unzip -q -o "$jar" -x 'META-INF/*' || [ $? -eq 11 ])
	done
done < "$WORK_DIR/artifacts.txt"
[ ${#INPUTS[@]} -gt 0 ] || die "Gradle resolved no androidx libraries"
chmod -R u+rwX "$CLASSES"

echo "Generating typings from:"
printf '  %s\n' "${INPUTS[@]}"
echo "with super classes from ${PLATFORMS[*]} and $((${#SUPERS[@]} - ${#ANDROID_JARS[@]})) other jars"
# The class directory is one library, so --per-library names its files after it.
GENERATOR_ARGS=(--input "$CLASSES" --class-mode --super "${SUPERS[@]}" --output "$WORK_DIR/out")
if ! $GLOBAL_ONLY; then GENERATOR_ARGS+=(--ns-native-modules --per-library); fi
(cd "$WORK_DIR" && java ${DTS_JAVA_OPTS:-} -jar "$GENERATOR_JAR" "${GENERATOR_ARGS[@]}")

FILE="$TYPES_DIR/androidx-$NAME.d.ts"
GLOBALS_FILE="$TYPES_DIR/androidx-$NAME.globals.d.ts"
echo "Emitting (android/androidx-$NAME.d.ts)..."
if $GLOBAL_ONLY; then
	node "$REPO_ROOT/tools/scripts/typings-to-literal-types.mjs" "$WORK_DIR/out/android.d.ts" "$FILE"
	rm -f "$GLOBALS_FILE"
else
	[ -f "$WORK_DIR/out/ns!androidx.d.ts" ] && [ -f "$WORK_DIR/out/global!androidx.d.ts" ] ||
		die "the generator did not write one module file for the androidx classes"
	# As with the platform file: a reference to the module file alone keeps the global
	# spelling working, and the package keeps its own android-declarations.d.ts.
	{
		printf '/* eslint-disable */\n// AndroidX typings: androidx-%s\n' "$NAME"
		printf '/// <reference path="./android-declarations.d.ts" />\n'
		printf '/// <reference path="./ns-native-declarations.d.ts" />\n'
		printf '/// <reference path="./androidx-%s.globals.d.ts" />\n' "$NAME"
		grep -v -e '^/\* eslint-disable \*/$' -e '^// androidx$' -e '^/// <reference path="./android-declarations.d.ts" />$' "$WORK_DIR/out/ns!androidx.d.ts"
	} > "$WORK_DIR/androidx.d.ts"
	node "$REPO_ROOT/tools/scripts/typings-to-literal-types.mjs" "$WORK_DIR/androidx.d.ts" "$FILE"
	echo "Emitting (android/androidx-$NAME.globals.d.ts)..."
	sed "s|/// <reference path=\"./ns!androidx.d.ts\" />|/// <reference path=\"./androidx-$NAME.d.ts\" />|" \
		"$WORK_DIR/out/global!androidx.d.ts" > "$GLOBALS_FILE"
fi
