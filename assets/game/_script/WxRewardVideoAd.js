var i;
var n;
var def_WxRewardVideoAd;
var r;
n = require("EventTypes");
i = require("App");
(r = function () {
  var t;
  t = this;
  this._rewardAd = null;
  this.onSuccessCallBack = null;
  this.onFailCallback = null;
  this.onErrorCallback = null;
  this.isInit = false;
  this.videoError = function (e) {
    console.log("视频失败：" + JSON.stringify(e));
    t.onErrorCallback && t.onErrorCallback(e);
    t.destroy();
  };
  this.videoLoad = function () {
    console.log("加载视频完成");
  };
  this.videoClose = function (e) {
    if (e && e.isEnded || undefined === e) {
      console.log("正常播放结束，可以下发游戏奖励");
      t.onSuccessCallBack && t.onSuccessCallBack(e);
    } else {
      console.log("播放中途退出，不下发游戏奖励");
      t.onFailCallback && t.onFailCallback(e);
    }
  };
}).prototype.createVideoAd = function (t) {
  if (!(!wx.createRewardedVideoAd || this._rewardAd || (console.log("创建视频AD", t), this._rewardAd = wx.createRewardedVideoAd({
    adUnitId: t
  }), this.isInit))) {
    this.isInit = true;
    this._rewardAd.onError(this.videoError);
    this._rewardAd.onClose(this.videoClose);
    this._rewardAd.onLoad(this.videoLoad);
  }
};
r.prototype.showVideoAd = function (t) {
  var e;
  e = this;
  this.createVideoAd(t.adUnitId);
  this.onSuccessCallBack = t.success;
  this.onFailCallback = t.fail;
  this.onErrorCallback = t.error;
  this._rewardAd.show().then(function () {
    console.log("激励视频 广告显示");
    i.App.event.emit(n.default.On_Video_Ad_Show);
  }).catch(function () {
    e._rewardAd.load().then(function () {
      e._rewardAd.show().then(function () {
        console.log("激励视频 广告显示");
        i.App.event.emit(n.default.On_Video_Ad_Show);
      });
    }).catch(function () {
      e.onErrorCallback && e.onErrorCallback();
    });
  });
};
r.prototype.destroy = function () {
  if (this._rewardAd) {
    this._rewardAd = null;
    this.onSuccessCallBack = null;
    this.onFailCallback = null;
    this.onErrorCallback = null;
  }
};
def_WxRewardVideoAd = r;
exports.default = def_WxRewardVideoAd;