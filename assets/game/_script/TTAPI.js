var i;
var def_TTAPI;
var a;
var r;
var s;
var c;
var l;
var p;
r = require("EventTypes");
s = require("App");
i = require("ApiBase");
a = require("WxShare");
c = require("TTRevardVideoAd");
l = i.default;
p = function () {
  var t;
  var e;
  var o;
  (t = l.call(this) || this).phoneRatio = 1;
  t.remote_url = "";
  t.host_url = "";
  t.log_url = "";
  t._isLoading = false;
  t._failFunc = null;
  t._videoAd = null;
  t.clubButton = null;
  t.openCustomerService = function (t) {
    tt.openCustomerServiceConversation && tt.openCustomerServiceConversation(t || {});
  };
  t.btnAuthorize = null;
  t._canVibrate = true;
  t.postMessage = function (t) {
    if (tt.getOpenDataContext) {
      console.log("postMessage", JSON.stringify(t));
      tt.getOpenDataContext().postMessage(t);
    }
  };
  t.wxShare = new a.default();
  t.onShow();
  o = cc.view.getFrameSize();
  e = cc.winSize;
  t.phoneRatio = e.width / o.width;
  console.log("WxAPI api", t.phoneRatio, o, e);
  return t;
};
__extends(p, l);
p.prototype.login = function () {
  var t;
  this.setKeepScreenOn(true);
  (t = Object.create({})).success = function (t) {
    s.App.event.emit(r.default.GET_LOGIN_CODE, {
      code: t.code
    });
  };
  tt.login(t);
};
p.prototype.onShow = function () {
  tt.onShow && tt.onShow(function (t) {
    s.App.event.emit(r.default.USER_SHARE);
    s.App.sound.resumeMusic();
    console.log("tt onShow ____", t);
    if (t) {
      t.query;
      t.referrerInfo;
      t.scene;
    }
    s.App.event.emit(r.default.ON_SHOW);
  });
};
p.prototype.getLaunchOptionsSync = function () {
  if (tt.getLaunchOptionsSync) {
    return tt.getLaunchOptionsSync();
  } else {
    return null;
  }
};
p.prototype.getSystemInfoSync = function () {
  if (tt.getSystemInfoSync) {
    return tt.getSystemInfoSync();
  } else {
    return null;
  }
};
p.prototype.showLoading = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  n = this;
  undefined === t && (t = {});
  tt.showLoading && !this._isLoading && (this._isLoading = true, a = t.title, o = undefined === (i = t.delay) ? 0 : i, e = t.mask, tt.showLoading({
    title: undefined === a ? "加载中" : a,
    mask: undefined !== e && e
  }), 0 < o) && setTimeout(function () {
    n.hideLoading();
  }, o);
};
p.prototype.hideLoading = function () {
  if (tt.hideLoading) {
    this._isLoading = false;
    tt.hideLoading();
  }
};
p.prototype.initBanerAd = function () {};
p.prototype.showBanner = function () {};
p.prototype.hideBanner = function () {};
p.prototype.destroyBanner = function () {};
Object.defineProperty(p.prototype, "isBannerShow", {
  get: function () {
    return true;
  },
  enumerable: false,
  configurable: true
});
p.prototype.showVideoAd = function (t, e, o, i) {
  this._videoAd || (this._videoAd = new c.default([t]));
  console.log("[ 视频ID ] >", t);
  this._videoAd.showVideoAd({
    success: e,
    fail: o,
    error: i
  });
};
p.prototype.showClubButton = function () {};
p.prototype.hideClubButton = function () {};
p.prototype.onShareMessageToFriend = function (t) {
  tt.onShareMessageToFriend && tt.onShareMessageToFriend(t);
};
p.prototype.navigateToMiniProgram = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
p.prototype.previewImage = function () {};
p.prototype.triggerGC = function () {
  tt.triggerGC && tt.triggerGC();
};
p.prototype.createAuthorizeBtn = function () {};
p.prototype.removeAuthBtn = function () {
  this.btnAuthorize && this.btnAuthorize.hide();
};
p.prototype.onTap = function (t) {
  console.log("onTap res: ", t);
  if (t.userInfo) {
    s.App.event.emit(r.default.USER_AUTH, t.userInfo);
    this.removeAuthBtn();
    this.btnAuthorize.destroy();
    this.btnAuthorize = null;
  } else {
    this._failFunc && this._failFunc();
  }
  this._failFunc = null;
};
p.prototype.setKeepScreenOn = function (t) {
  undefined === t && (t = true);
  tt.setKeepScreenOn && tt.setKeepScreenOn({
    keepScreenOn: t
  });
};
p.prototype.requestSubscribeMessage = function (t) {
  if (tt.requestSubscribeMessage && 0 != t.tmplIds.length) {
    console.log("请求订阅");
    tt.requestSubscribeMessage(t);
  }
};
p.prototype.setVibrateSetting = function (t) {
  this._canVibrate = t;
};
p.prototype.vibrateShort = function () {
  this._canVibrate && tt.vibrateShort && tt.vibrateShort({
    success: function () {},
    fail: function () {},
    complete: function () {}
  });
};
p.prototype.vibrateLong = function () {
  this._canVibrate && tt.vibrateLong && tt.vibrateLong({
    success: function () {},
    fail: function () {},
    complete: function () {}
  });
};
p.prototype.showToast = function (t) {
  console.log("提示：", t.title);
  tt.showToast && tt.showToast(t);
};
p.prototype.hideToast = function (t) {
  tt.hideToast && tt.hideToast(t);
};
p.prototype.showModal = function (t) {
  console.log("提示：", t.title);
  tt.showModal && tt.showModal(t);
};
p.prototype.getWindowInfo = function () {
  if (tt.getWindowInfo) {
    return tt.getWindowInfo();
  } else {
    return null;
  }
};
p.prototype.getMenuButtonBoundingClientRect = function () {
  var t;
  var e;
  if (tt.getMenuButtonBoundingClientRect) {
    return t = tt.getMenuButtonBoundingClientRect(), console.log("rect", t, this.phoneRatio), t.top || (t = {
      width: 87,
      height: 32,
      top: 60,
      bottom: 42,
      left: 278,
      right: 365
    }), e = {
      center: this.phoneRatio * (t.top + .5 * t.height),
      top: t.top * this.phoneRatio
    }, console.log("胶囊位置：", JSON.stringify(e)), e;
  } else {
    return {
      center: 60,
      top: 10
    };
  }
};
p.prototype.exitMiniProgram = function () {
  return !(cc.sys.platform !== cc.sys.WECHAT_GAME || !tt.exitMiniProgram || (tt.exitMiniProgram(), 0));
};
p.prototype.checkScene = function () {
  return new Promise(function (t) {
    t(true);
    return true;
  });
};
p.prototype.canShare = function () {
  return true;
};
p.prototype.initShare = function (t, e) {
  this.wxShare.initShare(t, e);
};
p.prototype.share = function (t) {
  this.canShare() && this.wxShare.share(t);
};
p.prototype.shareForReward = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          return [4, this.wxShare.shareForReward(t)];
        case 1:
          return [2, e.sent()];
      }
    });
  });
};
def_TTAPI = p;
exports.default = def_TTAPI;