var i;
var def_WxBannerAd;
var a;
(a = function (t) {
  var e;
  var o;
  var n;
  n = this;
  this._ads = [];
  this._index = 0;
  this._banner = null;
  this._bannerState = i.LOADING;
  this.bannerRatio = -1;
  this.readHight = 104;
  this.onBannerError = function () {
    n._bannerState = i.ERROE;
    n.destroy();
  };
  this.onBanneronLoad = function () {
    if (n._bannerState != i.HIDE && n._bannerState != i.DESTROY) {
      n._banner.show();
      n._bannerState = i.SHOW;
      console.warn("banner", n._banner.style);
    } else {
      n._bannerState = i.READY;
    }
  };
  this.onBannerResize = function (t) {
    console.warn("banner reszie", t.width, t.height);
    n.readHight = Math.max(n.readHight, t.height);
  };
  this._ads = t;
  o = cc.view.getFrameSize();
  e = cc.winSize;
  this.bannerRatio = o.width / e.width;
}).prototype.createAd = function (t) {
  var e;
  var o;
  var n;
  if (wx.createBannerAd && 0 != this._ads.length) {
    if (this._banner) {
      return this._banner.style = t, this._bannerState, i.READY, this._banner;
    } else {
      return e = this._ads[this._index % this._ads.length], (o = {}).adUnitId = e, o.style = t, this._bannerState = i.LOADING, (n = wx.createBannerAd(o)).onError(this.onBannerError), n.onLoad(this.onBanneronLoad), n.onResize(this.onBannerResize), n;
    }
  }
};
a.prototype.show = function (t) {
  var e;
  var o;
  var n;
  var a;
  var r;
  var s;
  var c;
  e = cc.winSize;
  r = cc.view.getFrameSize();
  o = undefined === (c = t.top) ? e.height - 300 : c;
  a = undefined === (s = t.width) ? e.width * this.bannerRatio : s;
  n = .5 * (r.width - a);
  if (!((o *= this.bannerRatio) + this.readHight > r.height)) {
    this._banner = this.createAd({
      top: o,
      width: a,
      left: n
    });
    if (this._banner && this._bannerState == i.READY) {
      this._banner.show(), this._bannerState = i.SHOW;
    }
  }
};
a.prototype.hide = function () {
  if (this._banner) {
    this._banner.hide();
    cc.log("广告隐藏");
  }
  this._bannerState = i.HIDE;
};
a.prototype.destroy = function () {
  if (this._banner && this._bannerState != i.LOADING && this._bannerState != i.READY) {
    this._banner.offError(this.onBannerError);
    this._banner.offLoad(this.onBanneronLoad);
    this._banner.offResize(this.onBannerResize);
    this._banner.destroy();
    this._banner = null;
    cc.log("广告销毁");
  }
  this._bannerState = i.DESTROY;
};
def_WxBannerAd = a;
exports.default = def_WxBannerAd;
(function (t) {
  t[t.LOADING = 0] = "LOADING";
  t[t.READY = 1] = "READY";
  t[t.SHOW = 2] = "SHOW";
  t[t.HIDE = 3] = "HIDE";
  t[t.ERROE = 4] = "ERROE";
  t[t.DESTROY = 5] = "DESTROY";
})(i = i || {});