// Rainbow Bar — smooth HSB hue cycling across all status bar elements
var hue = 0;
var targetViews = [];

function findViews() {
    targetViews = [];
    var types = [
        "_UIStatusBarStringView",
        "_UIStatusBarWifiSignalView",
        "_UIStatusBarCellularSignalView",
        "_UIBatteryView",
        "STUIStatusBarStaticBatteryView"
    ];
    for (var t = 0; t < types.length; t++) {
        var vs = views(types[t]);
        for (var i = 0; i < vs.length; i++) targetViews.push(vs[i]);
    }
}

findViews();
every(5, findViews);

every(0.05, function() {
    if (targetViews.length === 0) return;
    var speed = pref("speed");
    var sat = pref("saturation") / 100.0;
    hue = (hue + speed) % 360;
    var color = cls("UIColor").colorWithHue_saturation_brightness_alpha_(
        hue / 360.0, sat, 1.0, 1.0);
    for (var i = 0; i < targetViews.length; i++) {
        targetViews[i].setTintColor_(color);
    }
});

onSwitch(function(on) {
    if (!on) {
        for (var i = 0; i < targetViews.length; i++)
            targetViews[i].setTintColor_(null);
        targetViews = [];
    }
});
