Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Base = require("Ad_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9vivo_Ad_Data = require("vivo_Ad_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_vivo_Ad = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.ad_Data = new $9vivo_Ad_Data.default();
    e.isFirst = true;
    e.Native_Custom_Failed_Count = 0;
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
  _ctor.prototype.init_Ad = function () {
    var t = this;
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      this.create_Banner(function () {});
      $9Ad_Mgr.default.Instance.YunYing == $9Ad_Mgr.YUNYING.ShenZhenLuZong && "" != this.ad_Data.native_Id_Box && this.create_Native_Ad($9Ad_Data_Base.AD_TYPE.Native_Box);
      this.create_RewardedVideo($9Ad_Data_Base.AD_TYPE.Video);
      "" != this.ad_Data.video_Id_Box && this.scheduleOnce(function () {
        t.create_RewardedVideo($9Ad_Data_Base.AD_TYPE.Video_Box);
      }, 1);
      window.qg.onHide(function () {
        t.Hide_Native_Custom();
        t.Hide_Banner();
      });
      this.schedule(function () {
        switch ($9Ad_Mgr.default.Instance.YunYing) {
          case $9Ad_Mgr.YUNYING.ShenZhenLuZong:
            $9Ad_Mgr.default.Instance.Show_My_Ad();
            break;
          default:
            if ("" != $9Ad_Mgr.default.Instance.AD.ad_Data.nativeCustom_Id_30s) {
              $9Ad_Mgr.default.Instance.Show_My_Ad(true, $9Ad_Data_Base.AD_TYPE.Native_Custom_30s);
            } else {
              $9Ad_Mgr.default.Instance.Show_My_Ad();
            }
        }
      }, 45);
    }
  };
  _ctor.prototype.get_SysInfo = function () {
    return window.qg.getSystemInfoSync();
  };
  _ctor.prototype.create_Banner = function (t) {
    var e = this;
    if ("" != this.ad_Data.banner_Id) {
      window.qg.getSystemInfoSync().safeArea.height;
      this.ad_Data.Is_Banner_Loaded = false;
      if (!(this.ad_Data.create_Banner_Time && $9Ad_Mgr.default.Instance.Now_Time - this.ad_Data.create_Banner_Time < 3e3)) {
        this.Hide_Banner(), this.ad_Data.Banner_Ad = window.qg.createBannerAd({
          posId: this.ad_Data.banner_Id
        }), this.ad_Data.create_Banner_Time = $9Ad_Mgr.default.Instance.Now_Time, this.ad_Data.Banner_Ad.onLoad(function () {
          e.ad_Data.Is_Banner_Loaded = true;
          if (e.ad_Data.Banner_Ad) {
            e.ad_Data.Banner_Ad.offLoad(function () {});
            if (t) {
              t();
            } else {
              e.ad_Data.Banner_Ad.show();
            }
          }
        }), this.ad_Data.Banner_Ad.onError(function () {}), this.ad_Data.Banner_Ad.onClose(function () {
          e.ad_Data.Banner_Ad = null;
        });
      }
    }
  };
  _ctor.prototype.Show_Banner = function () {
    if ("" != this.ad_Data.banner_Id && $9Ad_Mgr.default.Instance.isShow_Ad && $9Ad_Mgr.default.Instance.Check_Time) {
      switch ($9Ad_Mgr.default.Instance.YunYing) {
        case $9Ad_Mgr.YUNYING.ZhiDianTianXia:
          break;
        case $9Ad_Mgr.YUNYING.WanBan:
          if (!$9Ad_Mgr.default.Instance.Is_WanBan_Hei) {
            return;
          }
          break;
        case $9Ad_Mgr.YUNYING.ShenZhenLuZong:
        case $9Ad_Mgr.YUNYING.ShenZhenYeZi:
          break;
        default:
          if (!$9Ad_Mgr.default.Instance.Is_Area) {
            return;
          }
      }
      this.create_Banner();
    }
  };
  _ctor.prototype.Hide_Banner = function () {
    if ("" != this.ad_Data.banner_Id && this.ad_Data.Banner_Ad) {
      this.ad_Data.Banner_Ad.hide();
      this.ad_Data.Banner_Ad = null;
    }
  };
  _ctor.prototype.create_NativeCustom_Ad = function (t, e, n) {
    var o = this;
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native_Custom);
    undefined === e && (e = null);
    undefined === n && (n = $9Ad_Data_Base.Native_POS.CENTER);
    console.info("create_NativeCustom_Ad ==================== ", t);
    if (window.qg.createCustomAd) {
      if (this.ad_Data.create_NativeCustom_Ad_Time && $9Ad_Mgr.default.Instance.Now_Time - this.ad_Data.create_NativeCustom_Ad_Time < 1e3) {
        console.info("原生模板广告创建间隔不得少于1s!");
      } else {
        var _ = window.qg.getSystemInfoSync();
        this.ad_Data.Is_NativeCustom_Loaded = false;
        var s = $9Ad_Mgr.default.Instance.Orientation_Type == $9Ad_Mgr.Orientation_TYPE.Landscape ? 100 : .3 * _.screenHeight;
        var c = .5 * (_.screenWidth - 1080);
        n == $9Ad_Data_Base.Native_POS.BOTTOM && (s = .5 * (_.screenHeight - 720) + 220);
        n == $9Ad_Data_Base.Native_POS.TOP && (s = 66);
        n == $9Ad_Data_Base.Native_POS.LEFT && (c = 66);
        var r = $9Ad_Mgr.default.Instance.AD.ad_Data.nativeCustom_Id;
        switch (t) {
          case $9Ad_Data_Base.AD_TYPE.Native_Custom_Result:
            r = $9Ad_Mgr.default.Instance.AD.ad_Data.nativeCustom_Id_Result;
            break;
          case $9Ad_Data_Base.AD_TYPE.Native_Custom_30s:
            r = $9Ad_Mgr.default.Instance.AD.ad_Data.nativeCustom_Id_30s;
            break;
          default:
            r = $9Ad_Mgr.default.Instance.AD.ad_Data.nativeCustom_Id;
        }
        if ("" == r) {
          console.info("window['qg'].createCustomAd        posId == '' ");
          r = $9Ad_Mgr.default.Instance.AD.ad_Data.nativeCustom_Id;
        }
        this.ad_Data.create_NativeCustom_Ad_Time = $9Ad_Mgr.default.Instance.Now_Time;
        console.info("VIVO ============================== create_NativeCustom_Ad : ", r);
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad = window.qg.createCustomAd({
          posId: r,
          style: {
            top: s,
            left: c
          }
        });
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.onLoad(function () {
          console.log("原生模板 onload --------> 成功");
          o.ad_Data.Is_NativeCustom_Loaded = true;
          e && e();
          $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad && $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.offLoad();
          o.Native_Custom_Failed_Count = 0;
        });
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.onError(function (t, e) {
          console.log("原生模板 onError ---------> errMsg: " + JSON.stringify(t) + "  errCode:" + e);
          var n = t.errCode;
          $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad && $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.offError();
          console.info("err_Code : ", n);
        });
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.onClose(function () {
          $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad = null;
        });
      }
    } else {
      this.ad_Data.Is_NativeCustom_Loaded = false;
    }
  };
  _ctor.prototype.Show_Native_Custom = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native_Custom);
    undefined === e && (e = $9Ad_Data_Base.Native_POS.CENTER);
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      $9Ad_Mgr.default.Instance.AD.Show_Banner();
      this.Hide_Native_Custom();
      this.create_NativeCustom_Ad(t, function () {
        if ($9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad) {
          try {
            $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.show();
          } catch (t) {
            console.warn("NativeCustom show error:" + JSON.stringify(t));
          }
        }
      }, e);
    }
  };
  _ctor.prototype.Hide_Native_Custom = function () {
    if (this.ad_Data.Native_Custom_Ad) {
      this.ad_Data.Native_Custom_Ad.hide();
      this.ad_Data.Native_Custom_Ad = null;
    }
  };
  _ctor.prototype.create_Native_Ad = function (t, e, n) {
    var o = this;
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native);
    undefined === e && (e = null);
    undefined === n && (n = $9Ad_Data_Base.Native_POS.CENTER);
    console.info("create_Native_Ad 原生自渲染2.0广告 ==================== ", t);
    if (window.qg.createNewNativeAd) {
      var _ = window.qg.getSystemInfoSync();
      console.info("on\xA0getSystemInfoSync:\xA0success\xA0=" + JSON.stringify(_));
      this.ad_Data.Is_Native_Loaded = false;
      var s = $9Ad_Mgr.default.Instance.Orientation_Type == $9Ad_Mgr.Orientation_TYPE.Landscape ? 100 : .3 * _.screenHeight;
      var c = .5 * (_.screenWidth - 780);
      switch (t) {
        case $9Ad_Data_Base.AD_TYPE.Native_Icon:
          s = .6 * _.screenHeight;
          c = .5 * (_.screenWidth - 180);
      }
      n == $9Ad_Data_Base.Native_POS.BOTTOM && (s = .5 * (_.screenHeight - 720) + 220);
      n == $9Ad_Data_Base.Native_POS.TOP && (s = 66);
      n == $9Ad_Data_Base.Native_POS.LEFT && (c = 66);
      var r = $9Ad_Mgr.default.Instance.AD.ad_Data.native_Id;
      switch (t) {
        case $9Ad_Data_Base.AD_TYPE.Native_Icon:
          r = $9Ad_Mgr.default.Instance.AD.ad_Data.native_Id_Icon;
          break;
        case $9Ad_Data_Base.AD_TYPE.Native_Box:
          r = $9Ad_Mgr.default.Instance.AD.ad_Data.native_Id_Box;
          break;
        default:
          r = $9Ad_Mgr.default.Instance.AD.ad_Data.native_Id;
      }
      if ("" == r) {
        console.info("window['qg'].create_Native_Ad        posId == '' ");
        r = $9Ad_Mgr.default.Instance.AD.ad_Data.native_Id;
      }
      this.ad_Data.create_Native_Ad_Time = $9Ad_Mgr.default.Instance.Now_Time;
      console.info("VIVO ============================== create_Native_Ad : ", r);
      var d = window.qg.createNewNativeAd({
        posId: r
      });
      console.info("Ad_Mgr.Instance.AD.ad_Data.Native_Ad  : ", d);
      switch (t) {
        case $9Ad_Data_Base.AD_TYPE.Native_Icon:
          $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Icon_Ad = d;
          break;
        default:
          $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad = d;
      }
      d.onLoad(function (n) {
        console.info("原生自渲染2.0广告加载完成-onload触发", JSON.stringify(n));
        o.ad_Data.Is_Native_Loaded = true;
        if (n && n.adList) {
          var _ = n.adList[0].formType;
          var r = _[0];
          _.length > 0 && _.indexOf(2) >= 0 && (r = 2);
          console.info("原生自渲染广告2.0   left:" + c + "   top:" + s);
          var l = {
            adId: n.adList[0].adId,
            formType: r,
            style: {
              top: s,
              left: c
            }
          };
          e && e(l);
        }
        d && d.offLoad();
        o.Native_Custom_Failed_Count = 0;
        if ($9Ad_Mgr.default.Instance.YunYing == $9Ad_Mgr.YUNYING.ShenZhenLuZong) {
          switch (t) {
            case $9Ad_Data_Base.AD_TYPE.Native_Box:
              $9Ad_Mgr.default.Instance._Is_Show_Box_ShenZhenLuZong = true;
              console.info("shenzhenluzong   box : ", $9Ad_Mgr.default.Instance.Is_Show_Box_ShenZhenLuZong);
          }
        }
      });
      d.onError(function (e) {
        console.log("原生自渲染2.0广告加载失败 onError ---------> errMsg: " + JSON.stringify(e));
        var n = e.errCode;
        console.info("err_Code : ", n);
        if ($9Ad_Mgr.default.Instance.YunYing == $9Ad_Mgr.YUNYING.ShenZhenLuZong) {
          switch (t) {
            case $9Ad_Data_Base.AD_TYPE.Native_Box:
              switch (n) {
                case 4012:
                case 40216:
                  $9Ad_Mgr.default.Instance._Is_Show_Box_ShenZhenLuZong = false;
                  break;
                default:
                  $9Ad_Mgr.default.Instance._Is_Show_Box_ShenZhenLuZong = true;
              }
              console.info("shenzhenluzong   box : ", $9Ad_Mgr.default.Instance.Is_Show_Box_ShenZhenLuZong);
          }
        }
        d && d.offError();
      });
      d.onClose(function () {
        console.info("原生自渲染2.0广告关闭");
        d = null;
      });
    } else {
      this.ad_Data.Is_Native_Loaded = false;
    }
  };
  _ctor.prototype.Show_Native = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native);
    undefined === e && (e = $9Ad_Data_Base.Native_POS.CENTER);
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      $9Ad_Mgr.default.Instance.AD.Show_Banner();
      this.Hide_Native();
      this.create_Native_Ad(t, function (t) {
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad && $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Ad.show(t).then(function () {
          console.info("原生自渲染2.0广告展示完成");
        }).catch(function (t) {
          console.warn("Native_Ad show error:" + JSON.stringify(t));
        });
      }, e);
    }
  };
  _ctor.prototype.Hide_Native = function () {
    if (this.ad_Data.Native_Ad) {
      this.ad_Data.Native_Ad.hide();
      this.ad_Data.Native_Ad.destroy();
      this.ad_Data.Native_Ad = null;
    }
  };
  _ctor.prototype.Show_Native_Icon = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native_Icon);
    undefined === e && (e = $9Ad_Data_Base.Native_POS.CENTER);
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      this.Hide_Native_Icon();
      this.create_Native_Ad(t, function (t) {
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Icon_Ad && $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Icon_Ad.show(t).then(function () {
          console.info("原生自渲染2.0广告 Icon 展示完成");
        }).catch(function (t) {
          console.warn("Native_Ad Icon show error:" + JSON.stringify(t));
        });
      }, e);
    }
  };
  _ctor.prototype.Hide_Native_Icon = function () {
    if (this.ad_Data.Native_Icon_Ad) {
      this.ad_Data.Native_Icon_Ad.hide();
      this.ad_Data.Native_Icon_Ad.destroy();
      this.ad_Data.Native_Icon_Ad = null;
    }
  };
  _ctor.prototype.Show_Video = function (t, e) {
    var n = this;
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    var o = [];
    for (var _ = 2; _ < arguments.length; _++) {
      o[_ - 2] = arguments[_];
    }
    console.log("param : ", o, " ------ ", o.length);
    var s = null;
    var c = null;
    if (o && o[0].length >= 1) {
      s = o[0][0];
      o[0].length >= 2 && (c = o[0][1]);
    }
    this.Show_RewardedVideo(t, function (t) {
      cc.director.resume();
      cc.game.resume();
      if ("success" === t) {
        console.info("播放激励视频完成");
        e && e();
      } else if ("fail" === t) {
        n.show_Toast("暂无广告资源~");
        s && s();
      } else if ("cancel" === t) {
        c && c(), $9Ad_Mgr.default.Instance.Show_My_Ad();
      }
    });
  };
  _ctor.prototype.create_RewardedVideo = function (t) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    var e = t == $9Ad_Data_Base.AD_TYPE.Video ? this.ad_Data.video_Id : this.ad_Data.video_Id_Box;
    if ("" != e) {
      this.ad_Data.Video_Ad_Obj[t] = window.qg.createRewardedVideoAd({
        posId: e
      });
      this.ad_Data.Video_Ad_Obj[t].onLoad(function (t) {
        console.log("激励视频广告加载完成 onload  pos_Id : ", e, "   ", JSON.stringify(t));
      });
      this.ad_Data.Video_Ad_Obj[t].onError(function (t) {
        console.log("激励视频广告加载失败 onError pos_Id : ", e, "    ", JSON.stringify(t));
      });
    } else {
      console.warn("create_RewardedVideoAd ===================== _pos_Id = '' ");
    }
  };
  _ctor.prototype.Show_RewardedVideo = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    console.log("vivo 显示激励视频-----------------");
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      console.info("VIVO 显示激励视频 ========================= ", JSON.stringify(this.ad_Data.Video_Ad_Obj[t]));
      this.ad_Data.Video_Ad_Obj[t].onLoad(function () {});
      this.ad_Data.Video_Ad_Obj[t].onError(function () {
        e("fail");
      });
      $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].onClose(function (n) {
        if (n && n.isEnded) {
          console.log("正常播放结束，可以下发游戏奖励");
          e("success");
        } else {
          e("cancel");
        }
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].load();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offClose();
      });
      $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].show();
    } else {
      e("success");
    }
  };
  _ctor.prototype.create_Interstitial_Ad = function () {
    var t = this;
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      var e = window.qg.getSystemInfoSync();
      e.safeArea.height;
      this.ad_Data.Interstitial_Ad = window.qg.createInterstitialAd({
        posId: this.ad_Data.interstitial_Id,
        style: {
          top: .5 * (e.screenHeight - 720),
          left: .5 * (e.safeArea.width - 1080)
        }
      });
      this.ad_Data.Interstitial_Ad.onError(function () {
        t.ad_Data.Interstitial_Ad.offError();
      });
      this.ad_Data.Interstitial_Ad.onLoad(function () {
        t.ad_Data.Interstitial_Ad.offLoad();
        t.ad_Data.Interstitial_Ad.offError();
      });
      this.ad_Data.Interstitial_Ad.onClose(function () {
        t.ad_Data.Interstitial_Ad.offClose();
      });
      this.ad_Data.Interstitial_Ad.show();
    }
  };
  _ctor.prototype.Hide_Interstitial_Ad = function () {
    this.ad_Data.Interstitial_Ad && (this.ad_Data.Interstitial_Ad = null);
  };
  _ctor.prototype.create_ShortcutButton = function (t) {
    window.qg.hasShortcutInstalled({
      success: function (e) {
        if (e) {
          $9Ad_Mgr.default.Instance.AD.show_Toast("图标已创建~");
        } else {
          window.qg.installShortcut({
            success: function () {
              cc.sys.localStorage.setItem("is_CreateShortButton", JSON.stringify(true));
              $9Ad_Mgr.default.Instance.AD.show_Toast("创建成功~");
              t && t("1");
            },
            fail: function () {
              $9Ad_Mgr.default.Instance.AD.show_Toast("创建失败~");
            },
            complete: function () {}
          });
        }
      },
      fail: function () {
        $9Ad_Mgr.default.Instance.AD.show_Toast("获取桌面图标是否创建失败~");
      }
    });
  };
  _ctor.prototype.show_Toast = function (t) {
    window.qg.showToast({
      message: t,
      duration: 2
    });
  };
  _ctor.prototype.on_Accelerometer = function (t) {
    window.qg.subscribeAccelerometer({
      callback: function (e) {
        t && t(e);
      }
    });
  };
  _ctor.prototype.off_Accelerometer = function () {
    window.qg.unsubscribeAccelerometer();
  };
  _ctor.prototype.on_Compass = function (t) {
    window.qg.subscribeCompass({
      callback: function (e) {
        t && t(e);
      }
    });
  };
  _ctor.prototype.off_Compass = function () {
    window.qg.unsubscribeCompass();
  };
  _ctor.prototype.get_Area = function () {
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      return new Promise(function (t, e) {
        var n = $9Ad_Mgr.default.Instance.get_Area_Adr_Ip();
        cc.assetManager.loadRemote(n, function (n, a) {
          if (n) {
            return e(new Error("loadRemote adr error"));
          }
          var o = JSON.parse(a._$nativeAsset).data;
          var _ = o.country;
          var s = o.province;
          var c = o.city;
          var r = o.server_time;
          $9Ad_Mgr.default.Instance._Area_Data = {
            country: _,
            province: s,
            city: c,
            ticks: r
          };
          t(1);
        });
      });
    } else {
      return new Promise(function () {});
    }
  };
  _ctor.prototype.get_Net_Swt = function () {
    switch ($9Ad_Mgr.default.Instance.YunYing) {
      case $9Ad_Mgr.YUNYING.WanBan:
        this.get_Net_Swt_WanBan();
        break;
      case $9Ad_Mgr.YUNYING.ZhiDianTianXia:
        this.get_Net_Swt_ZhiDianTianXia();
    }
  };
  _ctor.prototype.get_Net_Swt_WanBan = function () {
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      $9Ad_Mgr.default.Instance._Is_WanBan_Hei = false;
      var t = new XMLHttpRequest();
      var e = $9Ad_Mgr.default.Instance.get_WanBan_Hei_Adr_Ip();
      t.open("POST", e, true);
      t.setRequestHeader("Content-Type", "application/json");
      t.onreadystatechange = function () {
        if (4 == t.readyState && t.status >= 200 && t.status < 400) {
          var e = JSON.parse(t.responseText);
          console.info("wanban : " + e.ifopen);
          if ("1" == e.ifopen) {
            $9Ad_Mgr.default.Instance._Is_WanBan_Hei = true;
          } else {
            $9Ad_Mgr.default.Instance._Is_WanBan_Hei = false;
          }
        }
      };
      var n = JSON.stringify({
        product_id: "10578417",
        channel_id: "22",
        belonging_province: ""
      });
      t.send(n);
    }
  };
  _ctor.prototype.get_Net_Swt_ZhiDianTianXia = function () {
    var t = new XMLHttpRequest();
    var e = $9Ad_Mgr.default.Instance.get_ZhiDianTianXia_Hei_Adr_Ip();
    e += "?pkm=" + this.ad_Data.pkg_Name + "&canshu=" + this.ad_Data.net_Swt_Param;
    t.open("GET", e, true);
    t.setRequestHeader("Content-Type", "application/json");
    t.onreadystatechange = function () {
      if (4 == t.readyState && t.status >= 200 && t.status < 400) {
        var e = t.responseText;
        console.info("zhidiantianxia oppo: " + e);
        var n = e.split("&");
        var a = n[0];
        var o = 0;
        n.length > 1 && (o = parseInt(n[1]));
        var _ = a.split("#")[o];
        var s = _.indexOf("GG");
        if (-1 != s) {
          var c = parseInt(_.substring(s + 2, s + 3));
          $9Ad_Mgr.default.Instance._ZhiDianTianXia_Type = c;
          console.info("getGGType:" + $9Ad_Mgr.default.Instance._ZhiDianTianXia_Type);
        }
      }
    };
    t.send();
  };
  _ctor._ins = new n();
  return __decorate([ccp_ccclass], _ctor);
}($9Ad_Base.default);
exports.default = def_vivo_Ad;