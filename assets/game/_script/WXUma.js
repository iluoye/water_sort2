var exp_WxUma;
var n;
var a;
exports.WxUma = undefined;
n = require("TrackBase").TrackBase;
a = function () {
  return null !== n && n.apply(this, arguments) || this;
};
__extends(a, n);
a.prototype.setOpenid = function (t) {
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.uma.setOpenid(t);
  n.prototype.setOpenid.call(this, t);
};
a.prototype.trackEvent = function (t) {
  if (t) {
    t = this.prefix(t);
    cc.sys.platform == cc.sys.WECHAT_GAME && wx.uma.trackEvent(t);
    n.prototype.trackEvent.call(this, t);
  }
};
a.prototype.onStart = function (t) {
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.uma && wx.uma.stage && wx.uma.stage.onStart({
    stageId: t + "",
    stageName: "第" + t + "关"
  });
  n.prototype.onStart.call(this, t);
};
a.prototype.onEnd = function (t, e) {
  var o;
  cc.sys.platform == cc.sys.WECHAT_GAME && null != (o = wx.uma.stage) && o.onEnd({
    stageId: t,
    stageName: "关卡" + t,
    event: e
  });
  n.prototype.onEnd.call(this, t, e);
};
a.prototype.onRunning = function (t, e) {
  var o;
  cc.sys.platform == cc.sys.WECHAT_GAME && (console.log("使用道具", t, e), null != (o = wx.uma.stage)) && o.onRunning({
    stageId: "stage" + t,
    stageName: "关卡" + t,
    event: "tools",
    params: {
      itemName: e
    }
  });
};
exp_WxUma = a;
exports.WxUma = exp_WxUma;