var i;
var n;
var a;
var def_ApiBase;
var s;
a = require("EventTypes");
i = require("App");
n = require("MathUtil");
(s = function () {
  this.remote_url = "";
  this.host_url = "";
  this.openid = "player1";
  this.openCustomerService = function () {};
}).prototype.login = function () {
  var t;
  if (!(null != (t = i.App.storage.read("loginCode")) && "" != t)) {
    t = n.default.randomString(24);
    i.App.storage.save("loginCode", t);
  }
  i.App.event.emit(a.default.GET_LOGIN_CODE, {
    code: t
  });
};
s.prototype.getLaunchOptionsSync = function () {
  return {
    scene: 1089
  };
};
s.prototype.getSystemInfoSync = function () {
  return null;
};
s.prototype.onShow = function () {};
s.prototype.onHide = function () {};
s.prototype.checkScene = function () {
  return Promise.resolve(false);
};
s.prototype.showLoading = function () {};
s.prototype.hideLoading = function () {};
s.prototype.showToast = function () {};
s.prototype.hideToast = function () {};
s.prototype.showModal = function (t) {
  t.success && t.success({
    confirm: true
  });
};
s.prototype.showClubButton = function () {};
s.prototype.hideClubButton = function () {};
s.prototype.destroyClubButton = function () {};
s.prototype.onShareMessageToFriend = function () {};
s.prototype.navigateToMiniProgram = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
s.prototype.triggerGC = function () {};
s.prototype.setEnableDebug = function () {};
s.prototype.createAuthorizeBtn = function () {};
s.prototype.removeAuthBtn = function () {};
s.prototype.setKeepScreenOn = function () {};
s.prototype.requestSubscribeMessage = function () {};
s.prototype.setVibrateSetting = function () {};
s.prototype.vibrateShort = function () {};
s.prototype.vibrateLong = function () {};
s.prototype.getWindowInfo = function () {};
s.prototype.getMenuButtonBoundingClientRect = function () {
  return {
    center: 70,
    top: 10
  };
};
s.prototype.postMessage = function () {};
s.prototype.initBanerAd = function () {};
s.prototype.showBanner = function () {};
s.prototype.hideBanner = function () {};
s.prototype.destroyBanner = function () {};
s.prototype.createNativeAd = function () {};
s.prototype.getNativeAdData = function () {
  return null;
};
s.prototype.reportAdShow = function () {};
s.prototype.reportAdClick = function () {};
s.prototype.initInterstitialAd = function () {};
s.prototype.showInterstitialAd = function () {};
s.prototype.showVideoAd = function () {};
s.prototype.installShortcut = function () {};
s.prototype.loadZip = function () {
  return Promise.resolve();
};
s.prototype.exitMiniProgram = function () {
  return false;
};
s.prototype.setLoadingProgress = function () {};
s.prototype.canPay = function () {
  return false;
};
s.prototype.pay = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
s.prototype.canShare = function () {
  return false;
};
s.prototype.initShare = function () {};
s.prototype.share = function () {};
s.prototype.shareForReward = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function () {
      return [2, Promise.resolve(true)];
    });
  });
};
def_ApiBase = s;
exports.default = def_ApiBase;