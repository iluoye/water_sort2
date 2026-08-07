// TikTok Mini Games 广告实现
// 支持 TikTok Mini Games SDK (TTMinis.game) 和 旧版字节跳动 SDK (tt)
Object.defineProperty(exports, "__esModule", {
  value: true
});

var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Base = require("Ad_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9TT_Ad_Data = require("TT_Ad_Data");

var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;

// ==================== API 环境检测 ====================
// TikTok Mini Games 新版 SDK: TTMinis.game
// 旧版字节跳动 SDK: tt
var TTAPI = null;
if (typeof TTMinis !== "undefined" && TTMinis.game) {
  TTAPI = TTMinis.game;
  console.info("使用 TikTok Mini Games SDK (TTMinis.game)");
} else if (typeof tt !== "undefined") {
  TTAPI = tt;
  console.info("使用字节跳动 SDK (tt)");
} else {
  console.warn("未检测到 TikTok/字节跳动 SDK 环境!");
}

var def_TT_Ad = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.ad_Data = new $9TT_Ad_Data.default();
    e.isFirst = true;
    e.is_InGame = false;
    e._curScene = "";
    e._rewardedVideoAd = null;
    e._onVideoSuccess = null;
    e._onVideoFail = null;
    e._onVideoError = null;
    e._bannerAd = null;
    e._interstitialAd = null;
    e._nativeAd = null;
    return e;
  }

  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this._ins;
    },
    enumerable: false,
    configurable: true
  });

  // ==================== 初始化 ====================
  _ctor.prototype.init_Ad = function () {
    var self = this;
    console.info("------> TikTok 广告 初始化 init_Ad");

    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      // 预加载激励视频广告
      this.create_RewardedVideo($9Ad_Data_Base.AD_TYPE.Video);

      // 监听切后台事件
      if (TTAPI && TTAPI.onHide) {
        TTAPI.onHide(function () {
          console.info("TikTok 切入后台");
          self.Hide_Banner();
        });
      }

      // 监听切前台事件
      if (TTAPI && TTAPI.onShow) {
        TTAPI.onShow(function () {
          console.info("TikTok 切前台");
        });
      }
    }
  };

  // ==================== 激励视频广告 ====================
  _ctor.prototype.create_RewardedVideo = function (adType) {
    var self = this;
    var videoId = adType === $9Ad_Data_Base.AD_TYPE.Video_Box
      ? this.ad_Data.video_Id_Box
      : this.ad_Data.video_Id;

    if (!videoId || videoId === "YOUR_REWARDED_VIDEO_AD_UNIT_ID") {
      console.warn("TikTok 激励视频广告 ID 未配置!");
      return;
    }

    if (!TTAPI || !TTAPI.createRewardedVideoAd) {
      console.warn("TikTok createRewardedVideoAd API 不可用!");
      return;
    }

    console.info("------> TikTok 创建激励视频广告, ID:", videoId);

    try {
      // 销毁旧的广告实例
      if (this._rewardedVideoAd) {
        this._rewardedVideoAd.offLoad && this._rewardedVideoAd.offLoad(this._onVideoLoad);
        this._rewardedVideoAd.offError && this._rewardedVideoAd.offError(this._onVideoErrorHandler);
        this._onVideoClose && this._rewardedVideoAd.offClose && this._rewardedVideoAd.offClose(this._onVideoClose);
        this._rewardedVideoAd = null;
      }

      // 创建新的激励视频广告
      this._rewardedVideoAd = TTAPI.createRewardedVideoAd({
        adUnitId: videoId
      });

      // 广告加载成功
      this._onVideoLoad = function () {
        console.info("TikTok 激励视频广告加载成功");
        self.ad_Data.Is_Video_Show = true;
      };

      // 广告加载失败
      this._onVideoErrorHandler = function (err) {
        console.error("TikTok 激励视频广告加载失败:", JSON.stringify(err));
        self.ad_Data.Is_Video_Show = false;
        if (self._onVideoError) {
          self._onVideoError(err);
          self._onVideoError = null;
        }
      };

      // 广告关闭回调
      this._onVideoClose = function (res) {
        console.info("TikTok 激励视频广告关闭, res:", JSON.stringify(res));
        // isEnded 为 true 表示用户完整观看视频（超过90%），可以下发奖励
        if (res && res.isEnded) {
          console.info("用户完整观看，下发奖励");
          if (self._onVideoSuccess) {
            self._onVideoSuccess(res);
          }
        } else {
          console.info("用户未完整观看，不下发奖励");
          if (self._onVideoFail) {
            self._onVideoFail(res);
          }
        }
        self._onVideoSuccess = null;
        self._onVideoFail = null;
        self._onVideoError = null;

        // 重新加载广告
        self._loadRewardedVideo();
      };

      // 绑定事件
      if (this._rewardedVideoAd.onLoad) {
        this._rewardedVideoAd.onLoad(this._onVideoLoad);
      }
      if (this._rewardedVideoAd.onError) {
        this._rewardedVideoAd.onError(this._onVideoErrorHandler);
      }
      if (this._rewardedVideoAd.onClose) {
        this._rewardedVideoAd.onClose(this._onVideoClose);
      }

      // 首次加载
      this._loadRewardedVideo();
    } catch (err) {
      console.error("TikTok 激励视频广告创建失败:", err);
    }
  };

  _ctor.prototype._loadRewardedVideo = function () {
    var self = this;
    if (this._rewardedVideoAd && this._rewardedVideoAd.load) {
      this._rewardedVideoAd.load().then(function () {
        console.info("TikTok 激励视频广告加载完成");
      }).catch(function (err) {
        console.error("TikTok 激励视频广告加载失败:", JSON.stringify(err));
      });
    }
  };

  _ctor.prototype.Show_Video = function (adType, callback, params) {
    var self = this;
    console.info("------> TikTok 显示激励视频广告");

    // 保存回调
    this._onVideoSuccess = callback;
    this._onVideoFail = params && params[0];
    this._onVideoError = params && params[1];

    if (!this._rewardedVideoAd) {
      console.warn("TikTok 激励视频广告未初始化，尝试重新创建");
      this.create_RewardedVideo(adType);
      // 延迟显示
      setTimeout(function () {
        self._tryShowVideo(callback, params);
      }, 1000);
      return;
    }

    this._tryShowVideo(callback, params);
  };

  _ctor.prototype._tryShowVideo = function (callback, params) {
    var self = this;
    if (this._rewardedVideoAd && this.ad_Data.Is_Video_Show) {
      this._rewardedVideoAd.show().then(function () {
        console.info("TikTok 激励视频广告显示成功");
      }).catch(function (err) {
        console.error("TikTok 激励视频广告显示失败:", JSON.stringify(err));
        // 显示失败时尝试重新加载
        self._loadRewardedVideo();
        // 通知调用者
        if (params && params[1]) {
          params[1](err);
        }
      });
    } else {
      console.warn("TikTok 激励视频广告未准备好，尝试重新加载...");
      this._loadRewardedVideo();
      // 通知调用者广告未准备好
      if (params && params[1]) {
        params[1]({ errMsg: "ad not ready" });
      }
    }
  };

  _ctor.prototype.Hide_Video = function () {
    console.info("TikTok 激励视频广告 Hide_Video (无需操作)");
  };

  // ==================== 横幅广告 ====================
  _ctor.prototype.Show_Banner = function () {
    var self = this;
    var bannerId = this.ad_Data.banner_Id;

    if (!bannerId || bannerId === "YOUR_BANNER_AD_UNIT_ID") {
      console.warn("TikTok 横幅广告 ID 未配置!");
      return;
    }

    if (!TTAPI || !TTAPI.createBannerAd) {
      console.warn("TikTok createBannerAd API 不可用!");
      return;
    }

    if (this._bannerAd) {
      console.info("TikTok 横幅广告已存在，直接显示");
      this._bannerAd.show && this._bannerAd.show().catch(function (err) {
        console.error("TikTok 横幅广告显示失败:", err);
      });
      return;
    }

    try {
      console.info("------> TikTok 创建横幅广告, ID:", bannerId);

      this._bannerAd = TTAPI.createBannerAd({
        adUnitId: bannerId,
        style: {
          left: 0,
          top: 0,
          width: 300,
          height: 150
        }
      });

      if (this._bannerAd) {
        if (this._bannerAd.onLoad) {
          this._bannerAd.onLoad(function () {
            console.info("TikTok 横幅广告加载成功");
            self.ad_Data.Banner_Is_Loaded = true;
          });
        }

        if (this._bannerAd.onError) {
          this._bannerAd.onError(function (err) {
            console.error("TikTok 横幅广告加载失败:", JSON.stringify(err));
          });
        }

        if (this._bannerAd.onResize) {
          this._bannerAd.onResize(function (res) {
            console.info("TikTok 横幅广告尺寸调整:", res.width, res.height);
            // 居中显示
            if (self._bannerAd.style && TTAPI.getSystemInfoSync) {
              var sysInfo = TTAPI.getSystemInfoSync();
              self._bannerAd.style.left = (sysInfo.screenWidth - res.width) / 2;
              self._bannerAd.style.top = 100;
            }
          });
        }

        this._bannerAd.show && this._bannerAd.show().then(function () {
          console.info("TikTok 横幅广告显示成功");
        }).catch(function (err) {
          console.error("TikTok 横幅广告显示失败:", JSON.stringify(err));
        });
      }
    } catch (err) {
      console.error("TikTok 横幅广告创建失败:", err);
    }
  };

  _ctor.prototype.Hide_Banner = function () {
    console.info("------> TikTok 隐藏横幅广告");
    if (this._bannerAd && this._bannerAd.hide) {
      this._bannerAd.hide().catch(function (err) {
        console.error("TikTok 横幅广告隐藏失败:", err);
      });
    }
  };

  // ==================== 插屏广告 ====================
  _ctor.prototype.Show_Interstitial = function () {
    var self = this;
    var interstitialId = this.ad_Data.interstitial_Id;

    if (!interstitialId || interstitialId === "YOUR_INTERSTITIAL_AD_UNIT_ID") {
      console.warn("TikTok 插屏广告 ID 未配置!");
      return;
    }

    if (!TTAPI || !TTAPI.createInterstitialAd) {
      console.warn("TikTok createInterstitialAd API 不可用!");
      return;
    }

    if (this._interstitialAd) {
      this._interstitialAd.offLoad && this._interstitialAd.offLoad();
      this._interstitialAd.offError && this._interstitialAd.offError();
      this._interstitialAd.offClose && this._interstitialAd.offClose();
      this._interstitialAd = null;
    }

    try {
      console.info("------> TikTok 创建插屏广告, ID:", interstitialId);

      this._interstitialAd = TTAPI.createInterstitialAd({
        adUnitId: interstitialId
      });

      if (this._interstitialAd) {
        if (this._interstitialAd.onLoad) {
          this._interstitialAd.onLoad(function () {
            console.info("TikTok 插屏广告加载成功");
            self._interstitialAd.show && self._interstitialAd.show().catch(function (err) {
              console.error("TikTok 插屏广告显示失败:", err);
            });
          });
        }

        if (this._interstitialAd.onError) {
          this._interstitialAd.onError(function (err) {
            console.error("TikTok 插屏广告加载失败:", JSON.stringify(err));
          });
        }

        if (this._interstitialAd.onClose) {
          this._interstitialAd.onClose(function () {
            console.info("TikTok 插屏广告关闭");
          });
        }

        // 加载插屏广告
        this._interstitialAd.load && this._interstitialAd.load();
      }
    } catch (err) {
      console.error("TikTok 插屏广告创建失败:", err);
    }
  };

  _ctor.prototype.Hide_Interstitial = function () {
    console.info("TikTok 插屏广告 Hide_Interstitial (无需操作)");
  };

  // ==================== 原生广告 ====================
  _ctor.prototype.Show_Native = function (adType) {
    console.info("------> TikTok 原生广告 (暂未实现)");
  };

  _ctor.prototype.Hide_Native = function () {
    console.info("TikTok 原生广告 Hide_Native");
  };

  _ctor.prototype.Show_Native_Custom = function () {
    console.info("------> TikTok 原生自定义广告 (暂未实现)");
  };

  _ctor.prototype.Hide_Native_Custom = function () {
    console.info("TikTok 原生自定义广告 Hide_Native_Custom");
  };

  _ctor.prototype.Show_Native_Icon = function () {
    console.info("------> TikTok 原生图标广告 (暂未实现)");
  };

  _ctor.prototype.Hide_Native_Icon = function () {
    console.info("TikTok 原生图标广告 Hide_Native_Icon");
  };

  // ==================== 桌面快捷方式 ====================
  _ctor.prototype.create_ShortcutButton = function () {
    console.info("------> TikTok 创建桌面快捷方式");

    if (TTAPI && TTAPI.createShortcut) {
      TTAPI.createShortcut({
        success: function () {
          console.info("TikTok 快捷方式创建成功");
        },
        fail: function (err) {
          console.error("TikTok 快捷方式创建失败:", JSON.stringify(err));
        }
      });
    } else {
      console.warn("TikTok 不支持 createShortcut API");
    }
  };

  // ==================== 客服 ====================
  _ctor.prototype.Show_KeFu = function () {
    console.info("------> TikTok 客服");
    if (TTAPI && TTAPI.openCustomerServiceConversation) {
      TTAPI.openCustomerServiceConversation({
        success: function () {
          console.info("TikTok 客服会话打开成功");
        },
        fail: function (err) {
          console.error("TikTok 客服会话打开失败:", JSON.stringify(err));
        }
      });
    }
  };

  // ==================== 其他方法 ====================
  _ctor.prototype.get_SysInfo = function () {
    if (TTAPI && TTAPI.getSystemInfoSync) {
      return TTAPI.getSystemInfoSync();
    }
    return null;
  };

  _ctor.prototype.show_Toast = function (msg) {
    if (TTAPI && TTAPI.showToast) {
      TTAPI.showToast({
        title: msg,
        duration: 2000
      });
    }
  };

  _ctor.prototype.get_Area = function () {
    return new Promise(function (resolve) {
      if (TTAPI && TTAPI.getSystemInfoSync) {
        var info = TTAPI.getSystemInfoSync();
        resolve({
          country: info.country || "unknown"
        });
      } else {
        resolve({ country: "unknown" });
      }
    });
  };

  _ctor.prototype.get_Net_Swt = function () {
    return this.ad_Data.net_Swt_Param;
  };

  _ctor.prototype.Login = function () {
    var self = this;
    return new Promise(function (resolve, reject) {
      if (TTAPI && TTAPI.login) {
        TTAPI.login({
          success: function (res) {
            console.info("TikTok 登录成功:", JSON.stringify(res));
            resolve(res);
          },
          fail: function (err) {
            console.error("TikTok 登录失败:", JSON.stringify(err));
            reject(err);
          }
        });
      } else {
        console.warn("TikTok login API 不可用");
        resolve({ code: "mock_code_" + Date.now() });
      }
    });
  };

  _ctor.prototype.Exit_Application = function () {
    console.info("TikTok 退出应用 (小游戏不支持)");
  };

  // 单例模式
  _ctor._ins = new _ctor();
  return __decorate([ccp_ccclass], _ctor);
}($9Ad_Base.default);

exports.default = def_TT_Ad;
