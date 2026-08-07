// TikTok Mini Games 激励视频广告封装
// 用于 App.platform.showVideoAd() 调用
// 支持 TikTok Mini Games SDK (TTMinis.game) 和 旧版字节跳动 SDK (tt)

var def_TTRevardVideoAd;
var n;
var a;
n = require("ArrayUtil");

// ==================== API 环境检测 ====================
var TTAPI = null;
if (typeof TTMinis !== "undefined" && TTMinis.game) {
  TTAPI = TTMinis.game;
  console.info("TTRevardVideoAd: 使用 TikTok Mini Games SDK (TTMinis.game)");
} else if (typeof tt !== "undefined") {
  TTAPI = tt;
  console.info("TTRevardVideoAd: 使用字节跳动 SDK (tt)");
} else {
  console.warn("TTRevardVideoAd: 未检测到 TikTok/字节跳动 SDK 环境!");
}

(a = function (adUnitIds) {
  var _this = this;
  _this._rewardAds = [];
  _this.onSuccessCallBack = null;
  _this.onFailCallback = null;
  _this.onErrorCallback = null;
  _this._adUnitIds = [];
  _this._currAd = null;
  _this._isShow = false;
  _this._cloneAds = [];
  _this._adLoading = false;

  // 广告加载成功回调
  _this.onLoad = function () {
    console.log("TTRevardVideoAd: TikTok 视频广告 onLoad");
    _this._adLoading = false;
    if (_this._currAd && (_this._currAd.isLoad = true, _this._isShow)) {
      _this._isShow = false;
      _this._currAd.customAd.show();
    }
  };

  // 广告错误回调
  _this.videoError = function (err) {
    console.log("TTRevardVideoAd: TikTok 视频广告失败：" + JSON.stringify(err));
    _this._adLoading = false;
    _this.onErrorCallback && _this.onErrorCallback(err);
    if (_this._currAd && _this._currAd.customAd) {
      try {
        _this._currAd.customAd.offError && _this._currAd.customAd.offError(_this.videoError);
        _this._currAd.customAd.offClose && _this._currAd.customAd.offClose(_this.videoClose);
        _this._currAd.customAd.offLoad && _this._currAd.customAd.offLoad(_this.onLoad);
      } catch (e) {
        console.warn("TTRevardVideoAd: 解绑事件失败", e);
      }
    }
    _this._currAd && (_this._currAd.isError = true);
  };

  // 广告关闭回调
  _this.videoClose = function (res) {
    console.log("TTRevardVideoAd: TikTok 视频广告关闭, res:", JSON.stringify(res));
    // isEnded 为 true 表示用户完整观看视频（超过90%），可以下发奖励
    if (res && res.isEnded || res === undefined) {
      console.log("TTRevardVideoAd: 正常播放结束，可以下发游戏奖励");
      _this.onSuccessCallBack && _this.onSuccessCallBack(res);
    } else {
      console.log("TTRevardVideoAd: 播放中途退出，不下发游戏奖励");
      _this.onFailCallback && _this.onFailCallback(res);
    }
    // 清理回调引用
    _this.onSuccessCallBack = null;
    _this.onFailCallback = null;
    _this.onErrorCallback = null;
    // 重新加载广告
    if (_this._currAd && !_this._adLoading) {
      _this._loadAd(_this._currAd);
    }
  };

  // 初始化广告位列表
  _this._adUnitIds = adUnitIds || [];
  var o = 0;
  for (var i = _this._adUnitIds.length; o < i; o++) {
    var adInfo = {
      customAd: null,
      adUnitId: _this._adUnitIds[o],
      isLoad: false,
      isError: false,
      errorCount: 0,
      showCount: 0
    };
    _this._rewardAds.push(adInfo);
  }

  // 创建广告实例
  if (_this._adUnitIds.length > 0) {
    _this.createVideoAd();
  }
}).prototype.createVideoAd = function () {
  var _this = this;
  var t;
  if (this._rewardAds.length > 0 && TTAPI && TTAPI.createRewardedVideoAd) {
    t = this.getAd();
    console.log("TTRevardVideoAd: TikTok 创建视频广告, adUnitId:", t.adUnitId);
    try {
      t.customAd = TTAPI.createRewardedVideoAd({
        adUnitId: t.adUnitId
      });

      this._currAd = t;

      // 绑定事件
      if (t.customAd.onError) {
        t.customAd.onError(function (err) {
          _this.videoError(err);
        });
      }

      if (t.customAd.onClose) {
        t.customAd.onClose(function (res) {
          _this.videoClose(res);
        });
      }

      if (t.customAd.onLoad) {
        t.customAd.onLoad(function () {
          _this.onLoad();
        });
      }

      // 加载广告
      this._loadAd(t);
    } catch (err) {
      console.error("TTRevardVideoAd: TikTok 创建视频广告失败:", err);
    }
  } else {
    console.warn("TTRevardVideoAd: TikTok createRewardedVideoAd API 不可用 或 没有配置广告位");
  }
};

// 加载广告
a.prototype._loadAd = function (adInfo) {
  var _this = this;
  if (adInfo && adInfo.customAd && !_this._adLoading && adInfo.customAd.load) {
    _this._adLoading = true;
    adInfo.customAd.load().then(function () {
      console.log("TTRevardVideoAd: TikTok 广告加载成功");
      adInfo.isLoad = true;
      adInfo.isError = false;
      _this._adLoading = false;
    }).catch(function (err) {
      console.error("TTRevardVideoAd: TikTok 广告加载失败:", JSON.stringify(err));
      adInfo.isLoad = false;
      adInfo.isError = true;
      adInfo.errorCount++;
      _this._adLoading = false;
      // 延迟重试
      setTimeout(function () {
        _this._loadAd(adInfo);
      }, 3000);
    });
  }
};

// 获取一个广告实例（轮询）
a.prototype.getAd = function () {
  var t;
  if (this._cloneAds.length === 0) {
    this._cloneAds = n.default.clone(this._rewardAds);
    n.default.shuffle(this._cloneAds);
  }
  t = this._cloneAds.pop();
  t.isLoad = false;
  t.isError = false;
  t.customAd = null;
  return t;
};

// 显示广告
a.prototype.showVideoAd = function (callbacks) {
  var _this = this;
  this.onSuccessCallBack = callbacks.success;
  this.onFailCallback = callbacks.fail;
  this.onErrorCallback = callbacks.error;

  console.log("TTRevardVideoAd: showVideoAd 被调用");

  if (!this._currAd) {
    console.warn("TTRevardVideoAd: TikTok 广告未初始化，重新创建...");
    this.createVideoAd();
    // 延迟显示
    setTimeout(function () {
      _this._tryShow();
    }, 1500);
    return;
  }

  this._tryShow();
};

a.prototype._tryShow = function () {
  var _this = this;
  if (this._currAd) {
    if (this._currAd.isError || !this._currAd.isLoad) {
      console.log("TTRevardVideoAd: TikTok 广告未就绪，重新创建...");
      this._isShow = true;
      this.createVideoAd();
      setTimeout(function () {
        _this._tryShow();
      }, 1500);
    } else {
      this._currAd.customAd.show().then(function () {
        console.log("TTRevardVideoAd: TikTok 广告显示成功");
      }).catch(function (err) {
        console.error("TTRevardVideoAd: TikTok 广告显示失败:", JSON.stringify(err));
        // 显示失败时重新加载
        if (_this._currAd) {
          _this._loadAd(_this._currAd);
        }
        if (_this.onErrorCallback) {
          _this.onErrorCallback(err);
        }
      });
    }
  }
};

// 检查广告是否已加载
a.prototype.isAdReady = function () {
  return this._currAd && this._currAd.isLoad && !this._currAd.isError;
};

// 销毁广告
a.prototype.destroy = function () {
  if (this._currAd && this._currAd.customAd) {
    try {
      this._currAd.customAd.offError && this._currAd.customAd.offError();
      this._currAd.customAd.offClose && this._currAd.customAd.offClose();
      this._currAd.customAd.offLoad && this._currAd.customAd.offLoad();
    } catch (e) {
      console.warn("TTRevardVideoAd: 解绑事件失败", e);
    }
    this._currAd.customAd = null;
  }
  this._currAd = null;
  this._rewardAds = [];
  this._cloneAds = [];
  this.onSuccessCallBack = null;
  this.onFailCallback = null;
  this.onErrorCallback = null;
};

def_TTRevardVideoAd = a;
exports.default = def_TTRevardVideoAd;