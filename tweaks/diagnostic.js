// Diagnostic — logs what views() finds for each class
var targets = [
    "_UIStatusBarStringView",
    "_UIStatusBarWifiSignalView",
    "_UIStatusBarCellularSignalView",
    "_UIBatteryView",
    "STUIStatusBarStaticBatteryView",
    "SBFloatingDockPlatterView",
    "SBIconView",
    "SBIconListPageControl",
    "SBStatusBarWindow",
    "UIStatusBarWindow",
    "_UIStatusBarWindow",
    "UIWindow"
];

for (var i = 0; i < targets.length; i++) {
    var vs = views(targets[i]);
    log(targets[i] + ": " + vs.length + " found");
    if (vs.length > 0 && vs.length <= 3) {
        for (var j = 0; j < vs.length; j++) {
            var desc = String(vs[j]);
            log("  [" + j + "] " + desc.substring(0, 120));
        }
    }
}

// Also check how many windows UIApplication has
var app = cls("UIApplication").sharedApplication();
var wins = app.windows();
var wcount = wins.count();
log("UIApplication.windows count: " + wcount);
for (var w = 0; w < Math.min(wcount, 10); w++) {
    var win = wins.objectAtIndex_(w);
    log("  win[" + w + "]: " + String(win).substring(0, 120));
}

// Check connectedScenes
var scenes = app.connectedScenes();
var scount = scenes.count();
log("connectedScenes count: " + scount);

log("--- diagnostic complete ---");
