Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Base = require("Ad_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9oppo_Ad_Data = require("oppo_Ad_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_oppo_Ad = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.ad_Data = new $9oppo_Ad_Data.default();
    e.isFirst = true;
    e.is_InGame = false;
    e._curScene = "";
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
    console.info("------> oppo 广告 初始化init_Ad");
    this.ad_Data.Native_Prefab = $9Ad_Mgr.default.Instance._Main.Native_Prefab;
    this.ad_Data.Native_Icon_Prefab = $9Ad_Mgr.default.Instance._Main.Native_Icon_Prefab;
    this.ad_Data.Native_Parent_Node = $9Ad_Mgr.default.Instance._Main.node;
    this.ad_Data.Native_Icon_Parent_Node = $9Ad_Mgr.default.Instance._Main.node;
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      this.create_RewardedVideo($9Ad_Data_Base.AD_TYPE.Video);
      if ($9Ad_Mgr.default.Instance.YunYing == $9Ad_Mgr.YUNYING.ShenZhenLuZong) {
        "" != this.ad_Data.nativeCustom_Id_30s && this.create_NativeCustom_Ad($9Ad_Data_Base.AD_TYPE.Native_Custom_30s), "" != this.ad_Data.nativeCustom_Id_Result && this.scheduleOnce(function () {
          t.create_NativeCustom_Ad($9Ad_Data_Base.AD_TYPE.Native_Custom_Result);
        }, 2);
      }
      window.qg.onHide(function () {
        console.info("oppo  切入后台-----------------------------");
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
  _ctor.prototype.loop_Show = function () {
    var t = this;
    clearInterval(this.numBannerTimer);
    this.numBannerTimer = setInterval(function () {
      console.info("是否在游戏中 InGame ---> ", t.is_InGame);
      if (t.is_InGame) {
        t.Show_Banner();
      } else {
        t.Hide_Banner();
      }
    }, 3e4);
  };
  _ctor.prototype.loop_Show_Native_Icon = function () {
    var t = this;
    clearInterval(this.num_Native_Icon_Timer);
    this.num_Native_Icon_Timer = setInterval(function () {
      console.info("是否在游戏中 InGame ---> ", t.is_InGame);
      if (t.is_InGame) {
        t.Show_Native_Icon(t.ad_Data.Native_Icon_Style);
      } else {
        t.Hide_Native_Icon();
      }
    }, 3e4);
  };
  _ctor.prototype.get_SysInfo = function () {
    return window.qg.getSystemInfoSync();
  };
  _ctor.prototype.create_Banner = function (t) {
    var e = this;
    if ("" != this.ad_Data.banner_Id) {
      window.qg.getSystemInfoSync();
      console.info("------> oppo 创建Banner");
      this.ad_Data.Banner_Is_Loaded = false;
      this.Hide_Banner();
      this.ad_Data.Banner_Ad = window.qg.createBannerAd({
        adUnitId: this.ad_Data.banner_Id
      });
      this.ad_Data.Banner_Ad.onLoad(function () {
        console.info("Banner onload --------> 成功");
        e.ad_Data.Banner_Is_Loaded = true;
        if (e.ad_Data.Banner_Ad) {
          $9Ad_Mgr.default.Instance.AD.ad_Data.Banner_Ad.offLoad(function () {});
          t && t();
        }
      });
      this.ad_Data.Banner_Ad.onError(function (t, e) {
        console.info("Banner onError ---------> errMsg: " + JSON.stringify(t) + "  errCode:" + e);
      });
      this.ad_Data.Banner_Ad.onHide(function () {
        console.info("Banner onHide");
      });
      this.ad_Data.Banner_Ad.show();
    }
  };
  _ctor.prototype.Show_Banner = function () {
    if ("" != this.ad_Data.banner_Id && (console.info("显示 Banner"), $9Ad_Mgr.default.Instance.isShow_Ad && $9Ad_Mgr.default.Instance.Check_Time)) {
      switch ($9Ad_Mgr.default.Instance.YunYing) {
        case $9Ad_Mgr.YUNYING.ZhiDianTianXia:
        case $9Ad_Mgr.YUNYING.ShenZhenLuZong:
        case $9Ad_Mgr.YUNYING.ShenZhenYeZi:
        case $9Ad_Mgr.YUNYING.WanBan:
        case $9Ad_Mgr.YUNYING.BingTian:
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
      console.info("Hide_Banner ----------> 隐藏Banner");
      this.ad_Data.Banner_Ad.hide();
      this.ad_Data.Banner_Ad.destroy();
      this.ad_Data.Banner_Ad = null;
    }
  };
  _ctor.prototype.Show_Video = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    var n = [];
    for (var o = 2; o < arguments.length; o++) {
      n[o - 2] = arguments[o];
    }
    console.info("param : ", n, " ------ ", n.length);
    var _ = null;
    var s = null;
    if (n && n[0].length >= 1) {
      _ = n[0][0];
      n[0].length >= 2 && (s = n[0][1]);
    }
    this.Show_RewardedVideo(t, function (t) {
      cc.director.resume();
      cc.game.resume();
      if ("success" === t) {
        console.info("播放激励视频完成");
        e && e();
      } else if ("fail" === t) {
        console.info("播放视频失败，请稍后再试");
        $9Ad_Mgr.default.Instance.AD.show_Toast("暂无广告资源~");
        _ && _();
      } else if ("cancel" === t) {
        console.info("中途取消视频，无法获得奖励"), s && s(), $9Ad_Mgr.default.Instance.Show_My_Ad();
      }
    });
  };
  _ctor.prototype.create_RewardedVideo = function (t) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    console.info("oppo  创建激励视频 -> create_RewardedVideo ");
    var e = t == $9Ad_Data_Base.AD_TYPE.Video ? this.ad_Data.video_Id : this.ad_Data.video_Id_Box;
    if ("" != e) {
      this.ad_Data.Video_Ad_Obj[t] = window.qg.createRewardedVideoAd({
        adUnitId: e
      });
      this.ad_Data.Video_Ad_Obj[t].onLoad(function (n) {
        console.info("oppo 激励视频广告加载完成 onload  pos_Id : ", e, "   ", JSON.stringify(n));
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offLoad();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offError();
      });
      this.ad_Data.Video_Ad_Obj[t].onError(function (n) {
        console.info("oppo 激励视频广告加载失败 onError pos_Id : ", e, "    ", JSON.stringify(n));
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offLoad();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offError();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offClose();
      });
      $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].load();
    } else {
      console.warn("create_RewardedVideoAd ===================== _pos_Id = '' ");
    }
  };
  _ctor.prototype.Show_RewardedVideo = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    console.info("显示激励视频-----------------");
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      this.ad_Data.Video_Ad_Obj[t].onLoad(function (e) {
        console.info("激励视频广告加载完成-onload触发", JSON.stringify(e));
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offLoad();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offError();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offClose();
      });
      this.ad_Data.Video_Ad_Obj[t].onError(function (n) {
        console.info("oppo 激励视频广告播放失败 ", JSON.stringify(n));
        e("fail");
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offLoad();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offError();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].offClose();
      });
      $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].onClose(function (n) {
        console.info("视频广告关闭回调");
        if (n && n.isEnded) {
          console.info("正常播放结束，可以下发游戏奖励");
          e("success");
        } else {
          console.info("播放中途退出，不下发游戏奖励");
          e("cancel");
        }
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].load();
      });
      $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad_Obj[t].show();
    } else {
      e("success");
    }
  };
  _ctor.prototype.create_NativeCustom_Ad = function (t, e, n) {
    var o = this;
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native_Custom);
    undefined === n && (n = $9Ad_Data_Base.Native_POS.CENTER);
    console.info("创建原生模板广告 -> create_NativeCustom_Ad");
    if ($9Ad_Mgr.default.Instance.Check_Time) {
      var _ = window.qg.getSystemInfoSync();
      this.ad_Data.Is_NativeCustom_Loaded = false;
      console.info("原生模板广告 pos ---> ", n);
      var s = e;
      var c = $9Ad_Mgr.default.Instance.Orientation_Type == $9Ad_Mgr.Orientation_TYPE.Landscape ? 100 : .6 * _.screenHeight;
      _.screenWidth;
      n == $9Ad_Data_Base.Native_POS.BOTTOM && (c = .5 * (_.screenHeight - 720) + 220);
      n == $9Ad_Data_Base.Native_POS.TOP && (c = 66);
      $9Ad_Data_Base.Native_POS.LEFT;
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
      console.info("OPPO create_NativeCustom_Ad ============================= pos_Id = ", r);
      this.ad_Data.Native_Custom_Ad = window.qg.createCustomAd({
        adUnitId: r,
        style: {
          top: c
        }
      });
      this.ad_Data.Native_Custom_Ad.onLoad(function () {
        console.info("原生模板 onload --------> 成功");
        o.ad_Data.Is_NativeCustom_Loaded = true;
        if ($9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad) {
          $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.offLoad();
          console.info("原生模板 移除广告加载事件");
        }
      });
      this.ad_Data.Native_Custom_Ad.onError(function (t, e) {
        console.info("原生模板 onError ---------> errMsg: " + JSON.stringify(t) + "  errCode:" + e);
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.offError();
        var n = t.errCode;
        $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.offError();
        console.info("err_Code : ", n);
      });
      console.info("_cb == null", null == s);
      s && s();
    }
  };
  _ctor.prototype.Show_Native_Custom = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native_Custom);
    undefined === e && (e = $9Ad_Data_Base.Native_POS.CENTER);
    if ($9Ad_Mgr.default.Instance.Check_Time) {
      if ($9Ad_Mgr.default.Instance.isShow_Ad) {
        $9Ad_Mgr.default.Instance.AD.Show_Banner(), $9Ad_Mgr.default.Instance.AD.Hide_Native_Custom(), this.create_NativeCustom_Ad(t, function () {
          if ($9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad) {
            try {
              $9Ad_Mgr.default.Instance.AD.ad_Data.Native_Custom_Ad.show();
            } catch (t) {
              console.warn("NativeCustom show error:" + JSON.stringify(t));
            }
          }
        }, e);
      }
    } else {
      console.info("nativecustom time is not yet");
    }
  };
  _ctor.prototype.Hide_Native_Custom = function () {
    if (this.ad_Data.Native_Custom_Ad) {
      this.ad_Data.Native_Custom_Ad.hide();
      this.ad_Data.Native_Custom_Ad = null;
    }
  };
  _ctor.prototype.Show_Native = function (t) {
    console.info("显示 原生自渲染广告");
    console.info("Native_Ad -----> " + this.ad_Data.Native_Ad);
    $9Ad_Mgr.default.Instance.AD.Show_Banner();
    $9Ad_Mgr.default.Instance.isShow_Ad || this.Hide_Native();
    this.ad_Data.Native_Ad && this.Hide_Native();
    if (!this.ad_Data.Native_Ad) {
      try {
        console.info("原生 ------> 显示");
        var e = cc.instantiate(this.ad_Data.Native_Prefab);
        this.ad_Data.Native_Parent_Node.addChild(e);
        e.getComponent("oppo_Ad_Native").init_Ad_Style(t);
        e.scale = 1;
      } catch (n) {
        console.warn("Native show error:" + JSON.stringify(n));
      }
    }
  };
  _ctor.prototype.Hide_Native = function () {
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      console.info("Hide_Native_Ad  ---> 隐藏 原生自渲染广告");
      this.ad_Data.Native_Node && this.ad_Data.Native_Node.destroy();
      this.ad_Data.Native_Node = null;
      this.ad_Data.isNative = false;
    }
    if (this.ad_Data.Native_Ad) {
      console.info("Hide_Native_Ad ----------> 隐藏原生广告");
      try {
        this.ad_Data.Native_Ad = null;
        this.ad_Data.Native_Node && this.ad_Data.Native_Node.destroy();
        this.ad_Data.Native_Node = null;
        this.ad_Data.isNative = false;
      } catch (t) {
        console.error("Hide_Native_Ad -> ", t);
      }
    }
  };
  _ctor.prototype.Show_Native_Icon = function (t) {
    var e = this;
    console.info("显示 原生Icon");
    $9Ad_Mgr.default.Instance.isShow_Ad || this.Hide_Native_Icon();
    console.info("Native_Icon_Ad -----> " + this.ad_Data.Native_Icon_Ad);
    this.ad_Data.Native_Icon_Ad && this.Hide_Native_Icon();
    if (!this.ad_Data.Native_Icon_Ad) {
      try {
        console.info("原生Icon ------> 显示");
        console.info("延迟1s 显示原生Icon");
        clearTimeout(this.num_Native_Icon_Delay_Timer);
        this.num_Native_Icon_Delay_Timer = setTimeout(function () {
          var n = cc.instantiate(e.ad_Data.Native_Icon_Prefab);
          e.ad_Data.Native_Icon_Parent_Node.addChild(n);
          n.getComponent("oppo_Ad_Native_Icon").init_Ad_Style(t);
          n.scale = 1;
        }, 1);
      } catch (n) {
        console.warn("Native show error:" + JSON.stringify(n));
      }
    }
  };
  _ctor.prototype.Hide_Native_Icon = function () {
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      this.ad_Data.Native_Icon_Node && this.ad_Data.Native_Icon_Node.destroy();
      this.ad_Data.Native_Icon_Node = null;
      this.ad_Data.isNative_Icon = false;
    }
    if (this.ad_Data.Native_Icon_Ad) {
      console.info("Hide_Native_Icon ----------> 隐藏原生Icon");
      try {
        this.ad_Data.Native_Icon_Ad = null;
        this.ad_Data.Native_Icon_Node && this.ad_Data.Native_Icon_Node.destroy();
        this.ad_Data.Native_Icon_Node = null;
        this.ad_Data.isNative_Icon = false;
      } catch (t) {
        console.error("Hide_Native_Icon -> ", t);
      }
    }
  };
  _ctor.prototype.create_Interstitial_Ad = function () {
    var t = this;
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      var e = window.qg.getSystemInfoSync();
      console.info("on\xA0getSystemInfoSync:\xA0success\xA0=" + JSON.stringify(e));
      e.safeArea.height;
      this.ad_Data.Interstitial_Ad = window.qg.createInterstitialAd({
        posId: this.ad_Data.interstitial_Id,
        style: {
          top: .5 * (e.screenHeight - 720),
          left: .5 * (e.screenWidth - 1080)
        }
      });
      this.ad_Data.Interstitial_Ad.onError(function (e) {
        console.info("插屏广告加载失败", e);
        t.ad_Data.Interstitial_Ad.offError();
      });
      this.ad_Data.Interstitial_Ad.onLoad(function () {
        console.info("插屏广告加载成功");
        t.ad_Data.Interstitial_Ad.offLoad();
        t.ad_Data.Interstitial_Ad.offError();
      });
      this.ad_Data.Interstitial_Ad.onClose(function () {
        console.info("插屏广告关闭");
        t.ad_Data.Interstitial_Ad.offClose();
      });
      this.ad_Data.Interstitial_Ad.show();
    }
  };
  _ctor.prototype.Hide_Interstitial = function () {
    if (this.ad_Data.Interstitial_Ad) {
      console.info("Hide_Interstitial_Ad ----------> 隐藏插屏广告");
      this.ad_Data.Interstitial_Ad = null;
    }
  };
  _ctor.prototype.create_ShortcutButton = function (t) {
    window.qg.hasShortcutInstalled({
      success: function (e) {
        if (e) {
          console.info("已创建");
          $9Ad_Mgr.default.Instance.AD.show_Toast("图标已创建~");
        } else {
          window.qg.installShortcut({
            success: function () {
              console.info("创建桌面图标成功！");
              cc.sys.localStorage.setItem("is_CreateShortButton", JSON.stringify(true));
              $9Ad_Mgr.default.Instance.AD.show_Toast("创建成功~");
              t && t("1");
            },
            fail: function () {
              console.info("创建桌面图标失败！");
            },
            complete: function () {
              console.info("create_ShortcutButton ------------> complete");
            }
          });
        }
      },
      fail: function () {
        $9Ad_Mgr.default.Instance.AD.show_Toast("获取桌面图标是否创建失败~~");
      }
    });
  };
  _ctor.prototype.show_Toast = function (t) {
    window.qg.showToast({
      title: t,
      duration: 2e3
    });
  };
  _ctor.prototype.get_Area = function () {
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      return new Promise(function (t, e) {
        var n = new XMLHttpRequest();
        var a = $9Ad_Mgr.default.Instance.get_Area_Adr_Ip();
        n.open("GET", a, true);
        n.setRequestHeader("Content-Type", "application/json");
        n.onreadystatechange = function () {
          if (4 == n.readyState) {
            if (n.status >= 200 && n.status < 400) {
              var a = JSON.parse(n.responseText).data;
              var o = a.country;
              var _ = a.province;
              var s = a.city;
              var c = a.server_time;
              $9Ad_Mgr.default.Instance._Area_Data = {
                country: o,
                province: _,
                city: s,
                ticks: c
              };
              t(1);
            } else {
              e(new Error("xhr  error !"));
            }
          } else {
            e(new Error("xhr readyState != 4"));
          }
        };
        n.send();
      });
    } else {
      return new Promise(function () {});
    }
  };
  _ctor.prototype.get_Net_Swt = function () {
    switch ($9Ad_Mgr.default.Instance.YunYing) {
      case $9Ad_Mgr.YUNYING.ZhiDianTianXia:
        this.get_Net_Swt_ZhiDianTianXia();
    }
  };
  _ctor.prototype.get_Net_Swt_ZhiDianTianXia = function () {
    var t = new XMLHttpRequest();
    var e = $9Ad_Mgr.default.Instance.get_ZhiDianTianXia_Hei_Adr_Ip();
    e += "?pkm=" + this.ad_Data.pkg_Name + "&canshu=" + this.ad_Data.net_Swt_Param + "&url=new&yys=yd";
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
exports.default = def_oppo_Ad;