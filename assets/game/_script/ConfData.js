var i;
var n;
var a;
var r;
exports.ConfData = undefined;
n = require("LevelConf");
a = require("SkinConf");
(r = function () {
  this.levelConf = new n.default();
  this.skinConf = new a.default();
}).prototype.parse = function (t) {
  var e;
  this[e = t.name] && this[e].parse(e, t);
};
i = r;
exports.ConfData = new i();