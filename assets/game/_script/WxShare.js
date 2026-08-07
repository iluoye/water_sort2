var def_WxShare;
var n;
var a;
var r;
var s;
r = require("EventTypes");
a = require("App");
n = require("MathUtil");
(s = function () {
  this.shareObj = {};
  this.share_info = [];
  this.share_time = 3;
  this.uid = 0;
}).prototype.initShare = function (t, e) {
  this.share_info = t;
  this.share_time = e;
  this.onShareAppMessage();
  this.uid = a.App.http.getUid();
};
s.prototype.share = function (t) {
  var e;
  if (cc.sys.platform === cc.sys.WECHAT_GAME && 0 < this.share_info.length) {
    var o;
    var i;
    var n;
    var a;
    var r;
    var s;
    var c;
    wx.updateShareMenu && wx.updateShareMenu({
      withShareTicket: true
    });
    c = (o = this.getShareTiltleThumb()).title;
    a = o.imageUrl;
    o.id;
    s = "";
    t.inviter_id || (s = "inviter_id=" + this.uid);
    for (r in t) {
      "" != s && (s += "&");
      s += r + "=" + t[r];
    }
    console.log("[ 分享query ] >", s);
    (i = Object.create({})).title = c;
    i.imageUrl = a;
    i.query = s;
    console.log("[ 分享数据 ] >", JSON.stringify(i));
    if (null != (e = wx.uma) && e.trackShare) {
      n = wx.uma.trackShare(i);
      wx.shareAppMessage(n);
    } else {
      wx.shareAppMessage(i);
    }
  }
};
s.prototype.shareForReward = function (t) {
  var e;
  e = this;
  cc.log("发起邀请");
  return new Promise(function (o, i) {
    var n;
    if (cc.sys.platform == cc.sys.WECHAT_GAME && 0 != e.share_info.length) {
      n = Date.now();
      a.App.event.targetOff(e.shareObj);
      a.App.event.on(r.default.USER_SHARE, function () {
        cc.log("分享返回时间：" + (Date.now() - n));
        if (Date.now() - n >= e.share_time) {
          o(true);
        } else {
          o(false);
        }
        a.App.event.targetOff(e.shareObj);
      }, e.shareObj);
      e.share(t);
    } else {
      i();
    }
  });
};
s.prototype.onShareAppMessage = function () {
  var t;
  var e;
  var o;
  var i;
  if (cc.sys.platform == cc.sys.WECHAT_GAME && 0 != this.share_info.length) {
    t = this.getShareTiltleThumb();
    e = t.title;
    o = t.imageUrl;
    i = "inviter_id=" + this.uid;
    wx.onShareAppMessage(function () {
      return {
        title: e,
        imageUrl: o,
        query: i
      };
    });
  }
};
s.prototype.getShareTiltleThumb = function () {
  var t;
  var e;
  var o;
  var i;
  var a;
  e = "";
  a = "";
  i = 0;
  if (0 < (t = this.share_info).length) {
    e = (o = t[n.default.randomRangeInt(0, t.length)]).title;
    a = o.images;
    i = o.id;
  }
  return {
    title: e,
    imageUrl: a,
    id: i
  };
};
s.prototype.getLostShareMsg = function () {
  return ["本次分享无效，请分享到其他群", "分享失败，请重试", "请分享到不同的群"][Math.floor(3 * Math.random())];
};
def_WxShare = s;
exports.default = def_WxShare;