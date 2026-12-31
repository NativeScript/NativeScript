import { initializer } from "ns:interop";

const frame: CGRect = CGRectMake(0, 0, 100, 40);
const view: UIView = UIView.alloc().initWithFrame(frame);
view.backgroundColor = UIColor.redColor;

const label = UILabel.new();
label.text = "typings";
view.addSubview(label);

const url: NSURL = NSURL.URLWithString("https://nativescript.org");
const style: UIBarStyle = UIBarStyle.Default;
const items = NSMutableArray.alloc<string>().init();
items.addObject("one");

class AppDelegate extends UIResponder implements UIApplicationDelegate {
  window: UIWindow | null = null;

  applicationDidFinishLaunchingWithOptions(_application: UIApplication, _options: NSDictionary<string, any> | null): boolean {
    return true;
  }
}

const initializers: UIView.Initializers = { frame };
const viaInitializer = new UIView({ [initializer.args]: initializers });

// @ts-expect-error interop.Args resolves, so the constructor rejects a number.
const notArgs: ConstructorParameters<typeof UIView>[0] = 42;

const setupRequest = HMAccessorySetupRequest.new();
const matterPayload: NSObject | null = setupRequest.matterPayload;
// @ts-expect-error matterPayload resolves, so it is not assignable to string.
const notPayload: string | null = setupRequest.matterPayload;

export { url, style, items, AppDelegate, viaInitializer, notArgs, matterPayload, notPayload };
