// Flip Time — rotate clock text 180 degrees (upside down)
var flip = [-1, 0, 0, -1, 0, 0];
var identity = [1, 0, 0, 1, 0, 0];

function apply() {
    var clocks = views("_UIStatusBarStringView");
    for (var i = 0; i < clocks.length; i++)
        clocks[i].setTransform_(flip);
}

apply();
every(3, apply);

onSwitch(function(on) {
    if (!on) {
        var clocks = views("_UIStatusBarStringView");
        for (var i = 0; i < clocks.length; i++)
            clocks[i].setTransform_(identity);
    }
});
