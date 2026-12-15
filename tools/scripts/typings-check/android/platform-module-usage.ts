// The ns:native modules of the platform typings, mixed with the global spelling: both name the
// same classes.
import { Button } from "ns:native/android/android.widget";
import { View } from "ns:native/android/android.view";
import { ArrayList } from "ns:native/android/java.util";
import type { NativeModules } from "ns:native";

declare const context: android.content.Context;

const button = new Button(context);
const global: android.widget.Button = button;
const back: Button = global;
const view: View = button;
view.setVisibility(View.GONE);

class Clicks extends java.lang.Object implements View.OnClickListener {
    onClick(clicked: View): void {}
}
button.setOnClickListener(new Clicks());

const list = new ArrayList<string>();
list.add("first");

type Widgets = NativeModules["ns:native/android/android.widget"];
const buttonClass: Widgets["Button"] = Button;
