var def_WxAPI;
var n;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
n = require("EventTypes");
r = require("App");
c = require("ApiBase");
a = require("WxBannerAd");
p = require("WxInterstitialAd");
s = require("WxRewardVideoAd");
l = require("WxShare");
u = c.default;
h = function () {
  var t;
  var e;
  var o;
  (o = u.call(this) || this).phoneRatio = 1;
  o.remote_url = "";
  o.host_url = "";
  o.log_url = "";
  o._isLoading = false;
  o._failFunc = null;
  o._bannerAd = null;
  o._interstitialAd = null;
  o._videoAd = new s.default();
  o.clubButton = null;
  o.openCustomerService = function (t) {
    cc.sys.platform == cc.sys.WECHAT_GAME && wx.openCustomerServiceConversation && wx.openCustomerServiceConversation(t || {});
  };
  o.btnAuthorize = null;
  o._canVibrate = true;
  o.postMessage = function (t) {
    if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.getOpenDataContext) {
      console.log("postMessage", JSON.stringify(t));
      wx.getOpenDataContext().postMessage(t);
    }
  };
  o.wxShare = new l.default();
  o.onShow();
  t = cc.view.getFrameSize();
  e = cc.winSize;
  o.phoneRatio = e.width / t.width;
  console.log("WxAPI api", o.phoneRatio, t, e);
  return o;
};
__extends(h, u);
h.prototype.login = function () {
  var t;
  var e;
  e = this;
  this.setKeepScreenOn(true);
  (t = Object.create({})).success = function (t) {
    r.App.event.emit(n.default.GET_LOGIN_CODE, {
      code: t.code
    });
  };
  t.fail = function (t) {
    console.log("login fail", t);
    e.login();
  };
  wx.login(t);
};
h.prototype.onShow = function () {
  var t;
  var e;
  var o;
  var i;
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.onShow && (wx.onShow(function (t) {
    r.App.event.emit(n.default.USER_SHARE);
    r.App.sound.resumeMusic();
    console.log("wx onShow ____", t);
    if (t) {
      t.query;
      t.referrerInfo;
      t.scene;
    }
    r.App.event.emit(n.default.ON_SHOW);
  }), wx.showShareMenu && wx.showShareMenu({
    withShareTicket: true,
    menus: ["shareAppMessage", "shareTimeline"]
  }), t = wx.getLaunchOptionsSync())) {
    t.scene;
    e = t.query;
    i = undefined === (o = t.referrerInfo) ? null : o;
    console.log("launchOption", JSON.stringify(e), i);
  }
};
h.prototype.getLaunchOptionsSync = function () {
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.getLaunchOptionsSync) {
    return wx.getLaunchOptionsSync();
  } else {
    return null;
  }
};
h.prototype.getSystemInfoSync = function () {
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.getSystemInfoSync) {
    return wx.getSystemInfoSync();
  } else {
    return null;
  }
};
h.prototype.showLoading = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  e = this;
  undefined === t && (t = {});
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.showLoading && !this._isLoading && (this._isLoading = true, n = t.title, o = undefined === (a = t.delay) ? 0 : a, i = t.mask, wx.showLoading({
    title: undefined === n ? "加载中" : n,
    mask: undefined !== i && i
  }), 0 < o) && setTimeout(function () {
    e.hideLoading();
  }, o);
};
h.prototype.hideLoading = function () {
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.hideLoading) {
    this._isLoading = false;
    wx.hideLoading();
  }
};
h.prototype.initBanerAd = function (t) {
  this._bannerAd || (this._bannerAd = new a.default(t));
};
h.prototype.showBanner = function (t) {
  this.isBannerShow && this._bannerAd && this._bannerAd.show(t);
};
h.prototype.hideBanner = function () {
  this._bannerAd && this._bannerAd.hide();
};
h.prototype.destroyBanner = function () {
  this._bannerAd && this._bannerAd.destroy();
};
Object.defineProperty(h.prototype, "isBannerShow", {
  get: function () {
    return true;
  },
  enumerable: false,
  configurable: true
});
h.prototype.initInterstitialAd = function (t, e) {
  undefined === e && (e = 31e3);
  this._interstitialAd = new p.default();
  this._interstitialAd.create(t, e);
};
h.prototype.showInterstitialAd = function () {
  this._interstitialAd && this._interstitialAd.show();
};
h.prototype.showVideoAd = function (t, e, o, i) {
  if (cc.sys.platform == cc.sys.WECHAT_GAME) {
    console.log("[ 视频ID ] >", t);
    this._videoAd.showVideoAd({
      adUnitId: t,
      success: e,
      fail: o,
      error: i
    });
  } else {
    e && e();
  }
};
h.prototype.showClubButton = function (t, e) {
  var o;
  var i;
  var a;
  var s;
  var c;
  var l;
  var p;
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.createGameClubButton) {
    if (this.clubButton) {
      o = t.convertToWorldSpaceAR(cc.v2()), i = cc.winSize, a = t.width / this.phoneRatio, s = t.height / this.phoneRatio, c = o.x / this.phoneRatio - (a >> 1), l = (i.height - o.y) / this.phoneRatio - (s >> 1) - 2, this.clubButton.style.left = c, this.clubButton.style.top = l;
    } else {
      t.getBoundingBoxToWorld(), o = t.convertToWorldSpaceAR(cc.v2()), cc.view.getFrameSize(), i = cc.winSize, a = t.width / this.phoneRatio, s = t.height / this.phoneRatio, c = o.x / this.phoneRatio - (a >> 1), l = (i.height - o.y) / this.phoneRatio - (s >> 1) - 2, (p = Object.create({})).style = {
        left: c,
        top: l,
        width: a,
        height: s,
        backgroundColor: "",
        borderRadius: 10
      }, p.type = "image", e.openlink && (p.openlink = e.openlink), e.hasRedDot && (p.hasRedDot = e.hasRedDot), e.image && (p.image = e.image), console.log("[ createGameClubButton ] >", p), this.clubButton = wx.createGameClubButton(p), this.clubButton.onTap(function () {
        console.log("点击朋友圈");
        r.App.event.emit(n.default.CLUB_BUTTON_CLICK);
      });
    }
    console.log("[ this.clubButto ] >", this.clubButton);
    this.clubButton.show();
  }
};
h.prototype.hideClubButton = function () {
  cc.sys.platform == cc.sys.WECHAT_GAME && this.clubButton && this.clubButton.hide();
};
h.prototype.onShareMessageToFriend = function (t) {
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.onShareMessageToFriend && wx.onShareMessageToFriend(t);
};
h.prototype.navigateToMiniProgram = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    var e;
    var o;
    var i;
    return __generator(this, function () {
      if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.navigateToMiniProgram) {
        e = t.appId;
        o = t.path;
        i = t.extraData;
        wx.navigateToMiniProgram({
          appId: e,
          path: o,
          extraData: i,
          success: function () {
            console.log("[ 跳转成功 ] >", t.appId);
          },
          fail: function () {}
        });
      }
      return [2];
    });
  });
};
h.prototype.previewImage = function (t) {
  var e;
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.previewImage) {
    e = {
      urls: [t],
      current: t
    };
    console.log("previewImage", t);
    wx.previewImage(e);
  }
};
h.prototype.triggerGC = function () {
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.triggerGC && wx.triggerGC();
};
h.prototype.createAuthorizeBtn = function (t, e, o) {
  var i;
  var n;
  var a;
  var r;
  var s;
  var c;
  var l;
  var p;
  undefined === e && (e = 0);
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.createUserInfoButton && t) {
    this._failFunc = o;
    i = t.getBoundingBoxToWorld();
    n = cc.view.getFrameSize();
    a = cc.winSize;
    console.log(i, n, a);
    r = i.x / this.phoneRatio;
    s = (a.height - i.y - i.height) / this.phoneRatio;
    c = i.width / this.phoneRatio;
    l = i.height / this.phoneRatio;
    Object.create({});
    p = {
      type: "text",
      text: "",
      style: {
        left: r - e / 2,
        top: s - e / 2,
        width: c + e,
        height: l + e,
        lineHeight: 0,
        backgroundColor: "",
        textAlign: "center",
        fontSize: 16,
        borderRadius: 4
      }
    };
    if (this.btnAuthorize) {
      this.btnAuthorize.style.left = r, this.btnAuthorize.style.top = s, this.btnAuthorize.show();
    } else {
      this.btnAuthorize = wx.createUserInfoButton(p), this.btnAuthorize.show(), this.btnAuthorize.onTap(this.onTap.bind(this));
    }
  }
};
h.prototype.removeAuthBtn = function () {
  this.btnAuthorize && this.btnAuthorize.hide();
};
h.prototype.onTap = function (t) {
  console.log("onTap res: ", t);
  if (t.userInfo) {
    r.App.event.emit(n.default.USER_AUTH, t.userInfo);
    this.removeAuthBtn();
    this.btnAuthorize.destroy();
    this.btnAuthorize = null;
  } else {
    this._failFunc && this._failFunc();
  }
  this._failFunc = null;
};
h.prototype.setKeepScreenOn = function (t) {
  undefined === t && (t = true);
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.setKeepScreenOn && wx.setKeepScreenOn({
    keepScreenOn: t
  });
};
h.prototype.requestSubscribeMessage = function (t) {
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.requestSubscribeMessage && 0 != t.tmplIds.length) {
    console.log("请求订阅");
    wx.requestSubscribeMessage(t);
  }
};
h.prototype.setVibrateSetting = function (t) {
  this._canVibrate = t;
};
h.prototype.vibrateShort = function () {
  this._canVibrate && cc.sys.platform == cc.sys.WECHAT_GAME && wx.vibrateShort && wx.vibrateShort({
    success: function () {},
    fail: function () {},
    complete: function () {}
  });
};
h.prototype.vibrateLong = function () {
  this._canVibrate && cc.sys.platform == cc.sys.WECHAT_GAME && wx.vibrateLong && wx.vibrateLong({
    success: function () {},
    fail: function () {},
    complete: function () {}
  });
};
h.prototype.showToast = function (t) {
  console.log("提示：", t.title);
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.showToast && wx.showToast(t);
};
h.prototype.hideToast = function (t) {
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.hideToast && wx.hideToast(t);
};
h.prototype.showModal = function (t) {
  console.log("提示：", t.title);
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.showModal && wx.showModal(t);
};
h.prototype.getWindowInfo = function () {
  if (wx.getWindowInfo) {
    return wx.getWindowInfo();
  } else {
    return null;
  }
};
h.prototype.getMenuButtonBoundingClientRect = function () {
  var t;
  var e;
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.getMenuButtonBoundingClientRect) {
    return t = wx.getMenuButtonBoundingClientRect(), console.log("rect", t, this.phoneRatio), t.top || (t = {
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
h.prototype.exitMiniProgram = function () {
  return !(cc.sys.platform !== cc.sys.WECHAT_GAME || !wx.exitMiniProgram || (wx.exitMiniProgram(), 0));
};
h.prototype.canShare = function () {
  return true;
};
h.prototype.initShare = function (t, e) {
  this.wxShare.initShare(t, e);
};
h.prototype.share = function (t) {
  this.canShare() && this.wxShare.share(t);
};
h.prototype.shareForReward = function (t) {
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
def_WxAPI = h;
exports.default = def_WxAPI;