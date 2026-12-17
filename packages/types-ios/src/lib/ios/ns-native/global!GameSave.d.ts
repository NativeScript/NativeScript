/// <reference path="./ns!GameSave.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var GSSyncState: typeof import("ns:native/ios/GameSave").GSSyncState;
type GSSyncState = import("ns:native/ios/GameSave").GSSyncState;
declare namespace GSSyncState { type Ready = import("ns:native/ios/GameSave").GSSyncState.Ready; type Offline = import("ns:native/ios/GameSave").GSSyncState.Offline; type Local = import("ns:native/ios/GameSave").GSSyncState.Local; type Syncing = import("ns:native/ios/GameSave").GSSyncState.Syncing; type Conflicted = import("ns:native/ios/GameSave").GSSyncState.Conflicted; type Error = import("ns:native/ios/GameSave").GSSyncState.Error; type Closed = import("ns:native/ios/GameSave").GSSyncState.Closed; }
declare var GSSyncedDirectory: typeof import("ns:native/ios/GameSave").GSSyncedDirectory;
type GSSyncedDirectory = import("ns:native/ios/GameSave").GSSyncedDirectory;
declare namespace GSSyncedDirectory { type Initializers = import("ns:native/ios/GameSave").GSSyncedDirectory.Initializers; }
declare var GSSyncedDirectoryState: typeof import("ns:native/ios/GameSave").GSSyncedDirectoryState;
type GSSyncedDirectoryState = import("ns:native/ios/GameSave").GSSyncedDirectoryState;
declare namespace GSSyncedDirectoryState { type Initializers = import("ns:native/ios/GameSave").GSSyncedDirectoryState.Initializers; }
declare var GSSyncedDirectoryVersion: typeof import("ns:native/ios/GameSave").GSSyncedDirectoryVersion;
type GSSyncedDirectoryVersion = import("ns:native/ios/GameSave").GSSyncedDirectoryVersion;
declare namespace GSSyncedDirectoryVersion { type Initializers = import("ns:native/ios/GameSave").GSSyncedDirectoryVersion.Initializers; }
declare var GameSaveVersionNumber: typeof import("ns:native/ios/GameSave").GameSaveVersionNumber;
declare var GameSaveVersionString: typeof import("ns:native/ios/GameSave").GameSaveVersionString;
