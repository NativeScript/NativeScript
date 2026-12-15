import { UIColor, UIView } from "ns:native/ios/UIKit";
import { NSURL } from "ns:native/ios/Foundation";
import { CGRectMake } from "ns:native/ios/CoreGraphics";

// A module class and its global are the same value and type.
const fromModule: UIView = globalThis.UIView.alloc().initWithFrame(CGRectMake(0, 0, 1, 1));
const fromGlobal: globalThis.UIView = UIView.new();
fromModule.backgroundColor = UIColor.redColor;

const url = NSURL.URLWithString("https://nativescript.org");

export { fromModule, fromGlobal, url };
