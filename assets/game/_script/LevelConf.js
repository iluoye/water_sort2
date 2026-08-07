var def_LevelConf;
var n;
var a;
n = require("MathUtil");
(a = function () {
  this.cg_level_map = new Map();
  this.cg_max_level = 0;
  this.lv_list = [];
}).prototype.parse = function (t, e) {
  for (var o in e.json) {
    var i;
    i = parseInt(o.split("_")[1]);
    this.cg_max_level = Math.max(this.cg_max_level, i);
    this.cg_level_map.set(i, e.json[o]);
  }
  console.log("[ this.cg_level_map ] >", this.cg_level_map);
};
a.prototype.getCgConf = function (t) {
  var e;
  var o;
  if (t <= this.cg_max_level) {
    0 < this.lv_list.length && (t = this.lv_list[t - 1] || t);
    console.log("[ level ] >", t);
    o = this.cg_level_map.get(t);
  } else {
    e = n.default.randomRangeInt(4, this.cg_max_level + 1);
    o = this.cg_level_map.get(e);
  }
  return JSON.parse(JSON.stringify(o));
};
def_LevelConf = a;
exports.default = def_LevelConf;