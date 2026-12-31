// Ghost Bar — selectively hide status bar elements
function apply() {
    var map = [
        { key: "hideWifi",    cls: "_UIStatusBarWifiSignalView" },
        { key: "hideSignal",  cls: "_UIStatusBarCellularSignalView" },
        { key: "hideBattery", cls: "_UIBatteryView" },
        { key: "hideBattery", cls: "STUIStatusBarStaticBatteryView" },
        { key: "hideClock",   cls: "_UIStatusBarStringView" }
    ];
    for (var m = 0; m < map.length; m++) {
        var hide = pref(map[m].key);
        var vs = views(map[m].cls);
        for (var i = 0; i < vs.length; i++)
            vs[i].setAlpha_(hide ? 0 : 1);
    }
}

apply();
every(3, apply);
onPrefs(apply);

onSwitch(function(on) {
    if (!on) {
        var types = ["_UIStatusBarWifiSignalView", "_UIStatusBarCellularSignalView",
                     "_UIBatteryView", "STUIStatusBarStaticBatteryView",
                     "_UIStatusBarStringView"];
        for (var t = 0; t < types.length; t++) {
            var vs = views(types[t]);
            for (var i = 0; i < vs.length; i++) vs[i].setAlpha_(1.0);
        }
    }
});
