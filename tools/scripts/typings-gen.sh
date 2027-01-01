#!/usr/bin/env bash
set -e -o pipefail

REPO_ROOT=$(cd "$(dirname "$0")/../.." && pwd)

usage() {
    printf "Usage:\n"
    printf "./typings-gen.sh [--global] <tns-ios-npm-version> [<objc-metadata-generator-binary>]\n"
    printf "./typings-gen.sh [--global] --from <typings-dir>\n"
    printf "\n"
    printf "Builds a blank app with @nativescript/ios@<version> and moves the typings its\n"
    printf "metadata generator writes into packages/types-ios/src/lib/ios: ns:native modules\n"
    printf "in ns-native/, and an objc-x86_64/objc!<Module>.d.ts for each that exposes the\n"
    printf "module's globals.\n"
    printf "\n"
    printf "  --global        Write the global declarations alone into objc-x86_64, the form\n"
    printf "                  the package shipped before ns:native modules. The only form a\n"
    printf "                  runtime before @nativescript/ios 9.2 can write.\n"
    printf "  --from <dir>    Take the typings an earlier run built (ios-typings-prj/typings)\n"
    printf "                  instead of building the app again.\n"
    printf "\n\nExample:\n"
    printf "./typings-gen.sh rc ~/work/ios-runtime/cmake-build/metadataGenerator/bin/objc-metadata-generator\n\n"
}

GLOBAL_ONLY=false
FROM=
POSITIONAL=()
while [ $# -gt 0 ]; do
    case "$1" in
        --global) GLOBAL_ONLY=true ;;
        --from)
            [ $# -gt 1 ] || { usage; exit 1; }
            FROM=$2
            shift
            ;;
        -h|--help) usage; exit 0 ;;
        -*) echo "error: unknown option: $1"; usage; exit 1 ;;
        *) POSITIONAL+=("$1") ;;
    esac
    shift
done

IOS_RUNTIME_VERSION=${POSITIONAL[0]:-}
METADATA_GENERATOR_PATH=${POSITIONAL[1]:-}

if [ -z "$FROM" ] && [ -z "$IOS_RUNTIME_VERSION" ]
then
    usage
    exit 1
fi

if [ -n "$METADATA_GENERATOR_PATH" ] && [ ! -f "$METADATA_GENERATOR_PATH" ]
then
    echo "error: Specified metadata generator binary \"$METADATA_GENERATOR_PATH\" does not exist!"
    exit 2
fi

if [ -n "$FROM" ]
then
    TYPINGS=$(cd "$FROM" && pwd)
else
    echo "Creating typings project with @nativescript/ios@$IOS_RUNTIME_VERSION..."
    rm -rf ios-typings-prj
    ns create --template @nativescript/template-blank@latest ios-typings-prj
    ns platform add ios@$IOS_RUNTIME_VERSION --path ios-typings-prj/

    # For iOS 26
    echo "FRAMEWORK_SEARCH_PATHS = \$(inherited) \$(SDKDIR)/System/Library/SubFrameworks" >> ios-typings-prj/App_Resources/iOS/build.xcconfig

    # One generator per host architecture; the build runs the one for this machine.
    for bin in ios-typings-prj/platforms/ios/internal/metadata-generator*/bin
    do
        if [ -n "$METADATA_GENERATOR_PATH" ]
        then
            echo "Replacing metadata generator binary in $bin with: $METADATA_GENERATOR_PATH"
            cp "$METADATA_GENERATOR_PATH" "$bin/objc-metadata-generator"
        fi
        if ! $GLOBAL_ONLY
        then
            mv "$bin/objc-metadata-generator" "$bin/objc-metadata-generator.real"
            cp "$REPO_ROOT/tools/scripts/typings-gen-ios-generator.sh" "$bin/objc-metadata-generator"
            chmod +x "$bin/objc-metadata-generator"
        fi
    done

    echo "Building project and generating typings..."
    TYPINGS=$(pwd)/ios-typings-prj/typings
    # The global form makes the build pass -output-typescript, which the wrapper extends with
    # <arch>-modules; runtimes before 9.2 ignore the setting and always pass it.
    NS_TYPESCRIPT_DECLARATIONS_FORMAT=global TNS_TYPESCRIPT_DECLARATIONS_PATH=$TYPINGS ns build ios --debug --path ios-typings-prj/
fi

# A generator that fails to parse the SDK still writes some typings; these catch
# a run that lost most of them.
MIN_MODULES=150
REQUIRED_MODULES="ObjectiveC Foundation CoreFoundation CoreGraphics QuartzCore UIKit Darwin Dispatch"
module_count=$(find "$TYPINGS/x86_64" -name 'objc!*.d.ts' | wc -l | tr -d ' ')
if [ "$module_count" -lt "$MIN_MODULES" ]
then
    echo "error: only $module_count modules were generated in $TYPINGS/x86_64 (expected at least $MIN_MODULES)"
    exit 3
fi
for module in $REQUIRED_MODULES
do
    required="$TYPINGS/x86_64/objc!$module.d.ts"
    if ! $GLOBAL_ONLY
    then
        required="$required $TYPINGS/x86_64-modules/ns!$module.d.ts $TYPINGS/x86_64-modules/global!$module.d.ts"
    fi
    for file in $required
    do
        if [ ! -s "$file" ]
        then
            echo "error: $file was not generated"
            exit 3
        fi
    done
done

# C shims nothing else references. Keep XPC, os_object, os_workgroup and the
# _DarwinFoundation set: framework typings take their types (OS_xpc_object,
# OS_object, FILE, timeval, ...) as parameters. The module form keeps their
# ns!<Module> files, which index.d.ts and other modules reference.
PRUNED="libunwind libxml2 rpc _Builtin_intrinsics _Builtin_stdatomic libkern unwind xlocale"

# Matter is left out: it is about a fifth of the typings and few apps use it.
# HomeKit's matterPayload is the only use of its types elsewhere. In the module
# form it reads as MTRSetupPayload once an app adds the Matter module, which
# registers itself in NativeModules, and as NSObject, its base class, until then.
# The global form has nothing to detect Matter by: globalThis omits classes.
MATTER_PAYLOAD_MODULES='(NativeModules extends { "ns:native/ios/Matter": { MTRSetupPayload: { prototype: infer T } } } ? T : NSObject)'
MATTER_PAYLOAD_GLOBAL='NSObject'
drop_matter() {
    local dir=$1 payload=$2
    echo "Removing the Matter typings..."
    rm -f "$dir"/*'!Matter.d.ts'
    PAYLOAD=$payload find "$dir" -name '*!HomeKit.d.ts' -exec \
        perl -pi -e 's{^import \{ MTRSetupPayload \} from "ns:native/ios/Matter";$}{import type { NativeModules } from "ns:native";}; s/^(\s*matterPayload: )MTRSetupPayload\b/$1$ENV{PAYLOAD}/' {} +
    find "$dir" -name '*.d.ts' -exec \
        perl -ni -e 'print unless m{^/// <reference path="\./(?:ns|global)!Matter\.d\.ts" />$}' {} +
    # Consumers' skipLibCheck turns a type left dangling here into any.
    if grep -nE '\bMTR[A-Z]|ns:native/ios/Matter\b|!Matter\.d\.ts' "$dir"/*.d.ts | grep -vF "matterPayload: $payload | null;"
    then
        echo "error: the lines above still reference the Matter typings"
        exit 3
    fi
}

pushd packages/types-ios/src/lib/ios

echo "Deleting old ios typings (ios/objc-x86_64, ios/ns-native)..."
rm -f objc-x86_64/*
rm -rf ns-native

if $GLOBAL_ONLY
then
    echo "Moving generated typings to ios/objc-x86_64..."
    cp "$TYPINGS"/x86_64/*.d.ts objc-x86_64/

    drop_matter objc-x86_64 "$MATTER_PAYLOAD_GLOBAL"

    echo "Pruning C shim typings nothing else references..."
    for module in $PRUNED
    do
        rm -f "objc-x86_64/objc!$module.d.ts"
    done

    # <time.h>'s `extern long timezone` shadows the `struct timezone` handle that
    # Darwin's settimeofday() takes, and nothing references the global.
    perl -0pi -e 's/\ndeclare var timezone: number;\n//' 'objc-x86_64/objc!_DarwinFoundation2.d.ts'
else
    echo "Moving generated modules to ios/ns-native..."
    mkdir ns-native
    cp "$TYPINGS"/x86_64-modules/*.d.ts ns-native/

    drop_matter ns-native "$MATTER_PAYLOAD_MODULES"

    echo "Pruning the globals of C shim typings nothing else references..."
    for module in $PRUNED
    do
        rm -f "ns-native/global!$module.d.ts"
        find ns-native -name '*.d.ts' ! -name 'ns!*' -exec \
            perl -ni -e "print unless m{^/// <reference path=\"\\./global!\\Q$module\\E\\.d\\.ts\" />\$}" {} +
    done

    echo "Emitting ios/objc-x86_64, one file per module's globals..."
    for file in ns-native/global\!*.d.ts
    do
        name=$(basename "$file")
        printf '/// <reference path="../ns-native/%s" />\n' "$name" > "objc-x86_64/objc!${name#global!}"
    done

    # A module that only adds categories to another module's classes (e.g.
    # UIViewNativeScript) has no globals of its own, so no global! file. Its
    # stub points at the module itself so ios.d.ts still carries the members.
    for file in ns-native/ns\!*.d.ts
    do
        name=$(basename "$file")
        module=${name#ns!}
        module=${module%.d.ts}
        case " $PRUNED " in *" $module "*) continue ;; esac
        if [ ! -f "ns-native/global!$module.d.ts" ]
        then
            printf '/// <reference path="../ns-native/%s" />\n' "$name" > "objc-x86_64/objc!$module.d.ts"
        fi
    done
fi

popd

echo "Emitting (ios/ios.d.ts)..."

pushd packages/types-ios/src/lib/ios

rm ios.d.ts
echo '/// <reference path="runtime.d.ts" />' > ios.d.ts

for i in `ls objc-x86_64/*.d.ts`; do
echo "/// <reference path=\"$i\" />" >> ios.d.ts
done

popd

echo "Checking the default reference set (ios/common.d.ts)..."

pushd packages/types-ios/src/lib/ios

# UIKit's declarations use types the iOS 26 SDK moved into UIUtilities (UIAxis,
# UIRectEdge, UICoordinateSpace), so the default set has to carry it next to UIKit.
if [ -f 'objc-x86_64/objc!UIUtilities.d.ts' ] && ! grep -q 'objc!UIUtilities.d.ts' common.d.ts; then
    perl -pi -e 's|^(/// <reference path="objc-x86_64/objc!UIKit.d.ts" />)$|$1\n/// <reference path="objc-x86_64/objc!UIUtilities.d.ts" />|' common.d.ts
fi

# Every file the default set references must exist in this generation.
for ref in $(grep -o 'objc-x86_64/[^"]*' common.d.ts); do
    if [ ! -f "$ref" ]; then
        echo "error: common.d.ts references $ref, which was not generated"
        exit 3
    fi
done

popd
