var exp_TTUma;
var n;
var a;
exports.TTUma = undefined;
n = require("TrackBase").TrackBase;
a = function () {
  return null !== n && n.apply(this, arguments) || this;
};
__extends(a, n);
a.prototype.setOpenid = function (t) {
  tt.uma && tt.uma.setOpenid(t);
  n.prototype.setOpenid.call(this, t);
};
a.prototype.trackEvent = function (t) {
  if (t) {
    t = this.prefix(t);
    tt.uma && tt.uma.trackEvent(t);
    n.prototype.trackEvent.call(this, t);
  }
};
a.prototype.onStart = function (t) {
  tt.uma && tt.uma && tt.uma.stage && tt.uma.stage.onStart({
    stageId: t + "",
    stageName: "第" + t + "关"
  });
  n.prototype.onStart.call(this, t);
};
a.prototype.onEnd = function (t, e) {
  tt.uma.stage.onEnd({
    stageId: t,
    stageName: "关卡" + t,
    event: e
  });
  n.prototype.onEnd.call(this, t, e);
};
exp_TTUma = a;
exports.TTUma = exp_TTUma;