var exp_TrackBase;
var n;
var $9Ad_Mgrdefault = require("Ad_Mgr").default;
exports.TrackBase = undefined;
n = function () {
  this._is_new = 0;
};
Object.defineProperty(n.prototype, "is_new", {
  set: function (t) {
    this._is_new = t;
    console.log("[ 设置是否为新手 ] >", t);
  },
  enumerable: false,
  configurable: true
});
n.prototype.setOpenid = function (t) {
  console.warn("[ 设置 openid] >", t);
};
n.prototype.trackEvent = function (t) {
  t = this.prefix(t);
  console.warn("[ 上报： ] >", t);
};
n.prototype.onStart = function (t) {
  console.warn("[ 关卡开始： ] >", t);
  $9Ad_Mgrdefault.Instance.Show_Box();
};
n.prototype.onEnd = function (t, e) {
  console.warn("[ 关卡结束： ] >", t, e);
  $9Ad_Mgrdefault.Instance.Show_Box();
  // $9Ad_Mgrdefault.Instance.Show_My_Ad(false);
};
n.prototype.onRunning = function () {};
n.prototype.prefix = function (t) {
  return (1 == this._is_new ? "new" : "sum") + "_" + t;
};
exp_TrackBase = n;
exports.TrackBase = exp_TrackBase;