var i;
exports.ColorType = exports.PropItemType = exports.GameMode = exports.BundleType = undefined;
(i = exports.BundleType || (exports.BundleType = {})).Resources = "resources";
i.Game = "game";
(function (t) {
  t[t.Course = 1] = "Course";
  t[t.Normal = 2] = "Normal";
  t[t.Endless = 3] = "Endless";
  t[t.Level = 4] = "Level";
})(exports.GameMode || (exports.GameMode = {}));
(function (t) {
  t[t.None = 0] = "None";
  t[t.Refresh = 1] = "Refresh";
  t[t.Tips = 2] = "Tips";
  t[t.Time = 3] = "Time";
  t[t.Bottle = 4] = "Bottle";
  t[t.Lx = 5] = "Lx";
  t[t.Dl = 6] = "Dl";
  t[t.Hb = 7] = "Hb";
  t[t.Kp = 8] = "Kp";
})(exports.PropItemType || (exports.PropItemType = {}));
(function (t) {
  t[t.None = 0] = "None";
  t[t.Red = 1] = "Red";
  t[t.Yellow = 2] = "Yellow";
  t[t.Blue = 3] = "Blue";
  t[t.Green = 4] = "Green";
  t[t.Cyan = 5] = "Cyan";
  t[t.Orange = 6] = "Orange";
  t[t.Purple = 7] = "Purple";
  t[t.White = 8] = "White";
})(exports.ColorType || (exports.ColorType = {}));