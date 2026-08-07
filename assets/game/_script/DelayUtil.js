var def_DelayUtil;
var n;
(n = function () {}).delay = function (t, e) {
  var o;
  o = this;
  return new Promise(function (i) {
    var n;
    if (o._dic[t]) {
      console.warn("DelayUtil 有相同key", t);
      i();
    } else {
      o._dic[t] = n = {};
      cc.tween(n).delay(e).call(function () {
        delete o._dic[t];
        i();
      }).start();
    }
  });
};
n._dic = {};
def_DelayUtil = n;
exports.default = def_DelayUtil;