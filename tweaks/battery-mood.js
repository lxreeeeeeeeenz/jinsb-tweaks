// Battery Mood — battery icon color shifts from green to red based on charge
function update() {
    var device = cls("UIDevice").currentDevice();
    device.setBatteryMonitoringEnabled_(true);
    var level = device.batteryLevel();
    var pct = level * 100;

    var r, g, b;
    if (pct > 80)      { r = 0.18; g = 0.85; b = 0.30; }
    else if (pct > 60) { r = 0.55; g = 0.85; b = 0.15; }
    else if (pct > 40) { r = 1.00; g = 0.78; b = 0.00; }
    else if (pct > 20) { r = 1.00; g = 0.40; b = 0.00; }
    else               { r = 1.00; g = 0.10; b = 0.10; }

    var color = cls("UIColor").colorWithRed_green_blue_alpha_(r, g, b, 1.0);

    var batts = views("_UIBatteryView");
    for (var i = 0; i < batts.length; i++) batts[i].setTintColor_(color);
    var stBatts = views("STUIStatusBarStaticBatteryView");
    for (var i = 0; i < stBatts.length; i++) stBatts[i].setTintColor_(color);
}

update();
every(30, update);

onSwitch(function(on) {
    if (!on) {
        var all = views("_UIBatteryView").concat(views("STUIStatusBarStaticBatteryView"));
        for (var i = 0; i < all.length; i++) all[i].setTintColor_(null);
    }
});
