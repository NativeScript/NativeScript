// The global spelling of the platform typings, as projects have always written it.
declare const context: android.content.Context;

const button: android.widget.Button = new android.widget.Button(context);
const view: android.view.View = button;
const listener = new android.view.View.OnClickListener({
    onClick(clicked: android.view.View): void {
        clicked.setVisibility(android.view.View.GONE);
    },
});
button.setOnClickListener(listener);

class Clicks extends java.lang.Object implements android.view.View.OnClickListener {
    onClick(clicked: android.view.View): void {}
}
view.setOnClickListener(new Clicks());

const list = new java.util.ArrayList<string>();
list.add("first");
const max: number = java.lang.Integer.MAX_VALUE;
const params: android.view.ViewGroup.LayoutParams = new android.view.ViewGroup.LayoutParams(1, 2);
const items: androidNative.Array<number> = null as unknown as androidNative.Array<number>;
const length: number = items.length;
