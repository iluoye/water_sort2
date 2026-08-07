var def_WxInterstitialAd;
var n;
(n = function () {
  this.interstitialAd = null;
  this.isReady = false;
  this.showSec = -1;
  this.adUnitId = "";
  this.delayMs = 0;
  this._id = 0;
}).prototype.create = function (t, e) {
  var o;
  var i;
  i = this;
  undefined === e && (e = 3e4);
  this.adUnitId = t;
  this.delayMs = e;
  o = wx.createInterstitialAd({
    adUnitId: t
  });
  console.log("创建插屏广告", t, e);
  o.onLoad(function () {
    console.log("插屏 广告加载成功");
    i.isReady = true;
  });
  o.onError(function (t) {
    console.log("插屏 广告错误", t);
    i.isReady = false;
    i.interstitialAd.destroy();
    i.interstitialAd = null;
    i.dealyCreate(e);
  });
  o.onClose(function () {
    i.interstitialAd.destroy();
    i.interstitialAd = null;
    i.showSec = Date.now();
    i.isReady = false;
    console.log("插屏 广告关闭");
    i.dealyCreate(e);
  });
  this.interstitialAd = o;
  this.showSec = Date.now();
};
n.prototype.dealyCreate = function (t) {
  var e;
  e = this;
  undefined === t && (t = 3e4);
  clearTimeout(this._id);
  this._id = setTimeout(function () {
    e.create(e.adUnitId, e.delayMs);
  }, t);
};
n.prototype.show = function () {
  var t;
  var e;
  t = this;
  this.isReady && (this.isReady = false, console.log("展示插屏广告"), null != (e = this.interstitialAd)) && e.show().catch(function (e) {
    console.log("插屏广告展示失败", e);
    t.interstitialAd.destroy();
    t.interstitialAd = null;
    t.dealyCreate(t.delayMs);
  });
};
def_WxInterstitialAd = n;
exports.default = def_WxInterstitialAd;