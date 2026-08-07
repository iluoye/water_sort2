var i;
var n;
exports.ExptData = undefined;
n = function () {
  this.exptInfo = null;
  this.expt_key = "expt_1731482533";
};
Object.defineProperty(n.prototype, "isGuide", {
  get: function () {
    return !!this.exptInfo && 1 == this.exptInfo[this.expt_key];
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(n.prototype, "isHard", {
  get: function () {
    return !!this.exptInfo && 2 == this.exptInfo[this.expt_key];
  },
  enumerable: false,
  configurable: true
});
n.prototype.init = function () {
  var t;
  this.exptInfo = ((t = {})[this.expt_key] = 1, t);
  console.log("[ 实验数据： ] >", this.exptInfo);
};
n.prototype.setType = function (t) {
  var e;
  this.exptInfo = ((e = {})[this.expt_key] = t, e);
  console.log("[ 实验数据： ] >", this.exptInfo);
};
i = n;
exports.ExptData = new i();