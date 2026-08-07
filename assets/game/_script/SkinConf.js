var def_SkinConf;
var n;
(n = function () {
  this._skinMap = new Map();
  this._bottleList = [];
  this._themeList = [];
  this._colorList = [];
}).prototype.parse = function (t, e) {
  for (var o in e) {
    var i;
    i = e[o];
    this._skinMap.set(i.type + "_" + i.id, i);
    if (1 == i.type) {
      this._bottleList.push(i);
    } else if (2 == i.type) {
      this._themeList.push(i);
    } else {
      3 == i.type && this._colorList.push(i);
    }
  }
  console.log("[ SkinConf ] >", this._skinMap, this._bottleList, this._themeList, this._colorList);
};
n.prototype.getBottleList = function () {
  return this._bottleList;
};
n.prototype.getThemeList = function () {
  return this._themeList;
};
n.prototype.getColorList = function () {
  return this._colorList;
};
n.prototype.getSkinVo = function (t, e) {
  return this._skinMap.get(t + "_" + e);
};
def_SkinConf = n;
exports.default = def_SkinConf;