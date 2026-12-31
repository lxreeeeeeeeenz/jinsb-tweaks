// Pulse Clock — breathing/pulsing opacity on status bar text
var phase = 0;

every(0.03, function() {
    var floor = pref("floor") / 100.0;
    var speed = pref("speed") / 100.0;
    phase += speed;
    var wave = (Math.sin(phase) + 1) / 2;
    var alpha = floor + wave * (1 - floor);

    var labels = views("_UIStatusBarStringView");
    for (var i = 0; i < labels.length; i++) labels[i].setAlpha_(alpha);
});

onSwitch(function(on) {
    if (!on) {
        var labels = views("_UIStatusBarStringView");
        for (var i = 0; i < labels.length; i++) labels[i].setAlpha_(1.0);
    }
});
