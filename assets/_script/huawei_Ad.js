Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Data = require("Scene_Data");
var $9Date_Mgr = require("Date_Mgr");
var $9Scene_Mgr = require("Scene_Mgr");
var $9Ad_Base = require("Ad_Base");
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9huawei_Ad_Data = require("huawei_Ad_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_huawei_Ad = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.ad_Data = new $9huawei_Ad_Data.default();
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
    this.ad_Data.Login_Prefab = $9Ad_Mgr.default.Instance._Main.Huawei_Login_Prefab;
    this.ad_Data.Logout_Prefab = $9Ad_Mgr.default.Instance._Main.Huawei_Logout_Prefab;
    this.ad_Data.Native_Prefab = $9Ad_Mgr.default.Instance._Main.Huawei_Native_Prefab;
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      this.create_Banner();
      this.create_RewardedVideo();
      window.qg.onHide(function () {
        console.info("huawei  切入后台-----------------------------");
        if (t.ad_Data.Is_Native) {
          $9Ad_Mgr.default.Instance.AD.Hide_Native();
          $9Ad_Mgr.default.Instance.AD.Show_Native();
        }
      });
      this.schedule(function () {
        switch ($9Ad_Mgr.default.Instance.YunYing) {
          case $9Ad_Mgr.YUNYING.BingTian:
            $9Ad_Mgr.default.Instance.Is_Area && $9Ad_Mgr.default.Instance.Show_My_Ad();
            break;
          default:
            $9Ad_Mgr.default.Instance.Show_My_Ad();
        }
      }, 30);
    }
  };
  _ctor.prototype.create_Banner = function () {
    var t = this;
    if ("" != this.ad_Data.banner_Id) {
      var e = window.qg.getSystemInfoSync().safeArea.height;
      console.info("------> huawei 创建Banner");
      this.ad_Data.Is_Banner_Loaded = false;
      this.Hide_Banner();
      console.info("------> huawei 创建Banner       0000000000000");
      this.ad_Data.Banner_Ad = window.qg.createBannerAd({
        adUnitId: this.ad_Data.banner_Id,
        style: {
          top: e - 57,
          left: 0,
          height: 57,
          width: 360
        },
        adIntervals: 60
      });
      console.info("------> huawei 创建Banner       11111111111111");
      this.ad_Data.Banner_Ad.onLoad(function () {
        console.info("Banner onload --------> 成功");
        t.ad_Data.Is_Banner_Loaded = true;
        if (t.ad_Data.Banner_Ad) {
          t.ad_Data.Banner_Ad.offLoad(function () {});
          console.info("Banner 移除广告加载事件");
        }
      });
      console.info("------> huawei 创建Banner       222222222222222");
      this.ad_Data.Banner_Ad.onError(function (t, e) {
        console.info("Banner onError ---------> errMsg: " + JSON.stringify(t) + "  errCode:" + e);
      });
      this.ad_Data.Banner_Ad.onClose(function () {
        console.info("Banner onClose");
      });
    }
  };
  _ctor.prototype.Show_Banner = function () {
    console.info("显示 Banner");
    if ($9Ad_Mgr.default.Instance.isShow_Ad && "" != this.ad_Data.banner_Id) {
      switch ($9Ad_Mgr.default.Instance.YunYing) {
        case $9Ad_Mgr.YUNYING.BingTian:
        case $9Ad_Mgr.YUNYING.XiaMen:
          if (!$9Ad_Mgr.default.Instance.Is_Area) {
            return;
          }
          break;
        case $9Ad_Mgr.YUNYING.WanBan:
          break;
        default:
          if (!$9Ad_Mgr.default.Instance.Check_Time) {
            return;
          }
      }
      this.ad_Data.create_Banner_Time && $9Date_Mgr.default.Instance.Now_Time - this.ad_Data.create_Banner_Time < 3e4 || this.ad_Data.Banner_Ad && (this.ad_Data.Banner_Ad.show(), this.ad_Data.create_Banner_Time = $9Date_Mgr.default.Instance.Now_Time);
    }
  };
  _ctor.prototype.Hide_Banner = function () {
    if (this.ad_Data.Banner_Ad) {
      console.info("Hide_Banner ----------> 隐藏Banner");
      this.ad_Data.Banner_Ad.hide();
    }
  };
  _ctor.prototype.Show_Native = function (t) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Native);
    console.info("显示 原生自渲染广告");
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      console.info("Native_Ad -----> " + this.ad_Data.Native_Ad);
      switch (t) {
        case $9Ad_Data_Base.AD_TYPE.Native_Result:
          n.Instance.ad_Data.pos_Native_Id = n.Instance.ad_Data.native_Id_Result;
          break;
        default:
          n.Instance.ad_Data.pos_Native_Id = n.Instance.ad_Data.native_Id;
      }
      "" == n.Instance.ad_Data.pos_Native_Id && (n.Instance.ad_Data.pos_Native_Id = n.Instance.ad_Data.native_Id);
      this.ad_Data.Native_Parent_Node = $9Ad_Mgr.default.Instance._Top_Node ? $9Ad_Mgr.default.Instance._Top_Node : $9Ad_Mgr.default.Instance._Cur_Node;
      $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Banner);
      this.ad_Data.Native_Ad && this.Hide_Native();
      if (!this.ad_Data.Native_Ad) {
        try {
          console.info("原生 ------> 显示");
          console.info("this.ad_Data.Native_Parent_Node ================ ", null == this.ad_Data.Native_Parent_Node ? "true" : "false");
          var e = cc.instantiate(this.ad_Data.Native_Prefab);
          this.ad_Data.Native_Parent_Node.addChild(e);
          e.zIndex = 9999;
          e.scale = 1;
        } catch (a) {
          this.Hide_Native();
          console.warn("Native show error:" + JSON.stringify(a));
        }
      }
    }
  };
  _ctor.prototype.Hide_Native = function () {
    if (!$9Ad_Mgr.default.Instance.isShow_Ad) {
      console.info("Hide_Native_Ad  ---> 隐藏 原生自渲染广告");
      n.Instance.ad_Data.Native_Handler && n.Instance.ad_Data.Native_Handler.off_Native();
      n.Instance.ad_Data.Native_Handler = null;
      cc.isValid(this.ad_Data.Native_Node) && this.ad_Data.Native_Node.destroy();
      this.ad_Data.Native_Ad = null;
      this.ad_Data.Native_Node = null;
      return void (this.ad_Data.Is_Native = false);
    }
    if (this.ad_Data.Native_Ad) {
      console.info("Hide_Native_Ad ----------> 隐藏原生广告");
      n.Instance.ad_Data.Native_Handler && n.Instance.ad_Data.Native_Handler.off_Native();
      n.Instance.ad_Data.Native_Handler = null;
      try {
        cc.isValid(this.ad_Data.Native_Node) && this.ad_Data.Native_Node.destroy();
        this.ad_Data.Is_Native = false;
        this.ad_Data.Native_Node = null;
        this.ad_Data.Native_Ad = null;
      } catch (t) {
        console.error("Hide_Native_Ad -> ", t);
      }
    }
  };
  _ctor.prototype.Show_Video = function (t, e) {
    undefined === t && (t = $9Ad_Data_Base.AD_TYPE.Video);
    var n = [];
    for (var a = 2; a < arguments.length; a++) {
      n[a - 2] = arguments[a];
    }
    console.info("param : ", n, " ------ ", n.length);
    var o = null;
    var i = null;
    if (n && n[0].length >= 1) {
      o = n[0][0];
      n[0].length >= 2 && (i = n[0][1]);
    }
    this.Show_RewardedVideo(function (t) {
      cc.director.resume();
      cc.game.resume();
      if ("success" === t) {
        console.info("播放激励视频完成");
        e && e();
      } else if ("fail" === t) {
        console.info("播放视频失败，请稍后再试");
        $9Ad_Mgr.default.Instance.AD.show_Toast("暂无广告资源~");
        o && o();
      } else if ("cancel" === t) {
        console.info("中途取消视频，无法获得奖励"), i && i(), $9Ad_Mgr.default.Instance.Show_My_Ad();
      }
    });
  };
  _ctor.prototype.create_RewardedVideo = function () {
    var t = this;
    console.info("创建激励视频 -> create_RewardedVideo ");
    this.ad_Data.Video_Ad = window.qg.createRewardedVideoAd({
      adUnitId: $9Ad_Mgr.default.Instance.AD.ad_Data.video_Id,
      success: function () {
        console.info("创建激励视频广告组件 -> success");
      },
      fail: function (t, e) {
        console.info("创建激励视频广告组件 -> fail: " + t + "," + e);
      },
      complete: function () {
        console.info("创建激励视频广告组件 -> complete");
      }
    });
    this.ad_Data.Video_Ad.onLoad(function (t) {
      console.info("激励视频广告加载完成 onload ====> ", JSON.stringify(t));
    });
    this.ad_Data.Video_Ad.onError(function (e) {
      console.info("激励视频广告加载失败 onError ====> ", JSON.stringify(e));
      t.ad_Data.Is_Video_Show = false;
      t.ad_Data.Video_Ad.offError();
    });
    this.ad_Data.Video_Ad.load();
  };
  _ctor.prototype.Show_RewardedVideo = function (t) {
    var e = this;
    console.info("显示激励视频-----------------");
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      if (this.ad_Data.Is_Video_Show) {
        console.info("Huawei 激励视频广告正在显示-------------------");
        $9Ad_Mgr.default.Instance.AD.show_Toast("暂无广告资源~");
        return void this.scheduleOnce(function () {
          e.ad_Data.Is_Video_Show = false;
        }, .3);
      }
      this.ad_Data.Video_Ad.onError(function (n) {
        console.info("激励视频广告显示失败 onError ====> ", JSON.stringify(n));
        e.ad_Data.Is_Video_Show = false;
        t("fail");
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad.offError();
      });
      this.ad_Data.Video_Ad.onClose(function (n) {
        console.info("视频广告关闭回调");
        e.ad_Data.Is_Video_Show = false;
        if (n && n.isEnded) {
          console.info("正常播放结束，可以下发游戏奖励");
          t("success");
        } else {
          console.info("播放中途退出，不下发游戏奖励");
          t("cancel");
        }
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad.load();
        $9Ad_Mgr.default.Instance.AD.ad_Data.Video_Ad.offClose();
      });
      this.ad_Data.Is_Video_Show = true;
      this.ad_Data.Video_Ad.show();
    } else {
      t("success");
    }
  };
  _ctor.prototype.create_Interstitial_Ad = function () {
    var t = this;
    if ($9Ad_Mgr.default.Instance.Show_Ad) {
      var e = window.qg.getSystemInfoSync();
      console.info("on\xA0getSystemInfoSync:\xA0success\xA0=" + JSON.stringify(e));
      this.ad_Data.Interstitial_Ad = window.qg.createInterstitialAd({
        adUnitId: $9Ad_Mgr.default.Instance.AD.ad_Data.interstitial_Id,
        style: {
          top: .5 * (e.screenHeight - 720),
          left: .5 * (e.safeArea.width - 1080)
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
  _ctor.prototype.Hide_Interstitial_Ad = function () {
    if (this.ad_Data.Interstitial_Ad) {
      console.info("Hide_Interstitial_Ad ----------> 隐藏插屏广告");
      this.ad_Data.Interstitial_Ad = null;
    }
  };
  _ctor.prototype.Show_Login = function () {
    console.info("显示登录");
    if (null != this.ad_Data.Login_Node) {
      this.ad_Data.Login_Node.destroy();
      this.ad_Data.Login_Node = null;
    }
    this.ad_Data.Login_Node = cc.instantiate(this.ad_Data.Login_Prefab);
    console.info("ad_Data.Login_Node : ", null == this.ad_Data.Login_Node ? "true" : "false");
    $9Scene_Mgr.default.Instance.Scene_Handler($9Scene_Data.default.SCENE._PrivacyPolicy_Health).node.addChild(this.ad_Data.Login_Node);
    this.ad_Data.Login_Node.position = cc.v3(0, 0);
    this.ad_Data.Login_Node.zIndex = 999;
  };
  _ctor.prototype.Hide_Login = function () {
    if (null != this.ad_Data.Login_Node) {
      cc.isValid(this.ad_Data.Login_Node) && this.ad_Data.Login_Node.destroy();
      this.ad_Data.Login_Node = null;
    }
  };
  _ctor.prototype.Show_Logout = function () {
    console.info("显示注销帐号");
    if (null != this.ad_Data.Logout_Node) {
      cc.isValid(this.ad_Data.Logout_Node) && this.ad_Data.Logout_Node.destroy();
      this.ad_Data.Logout_Node = null;
    }
    this.ad_Data.Logout_Node = cc.instantiate(this.ad_Data.Logout_Prefab);
    ($9Ad_Mgr.default.Instance._Top_Node ? $9Ad_Mgr.default.Instance._Top_Node : $9Ad_Mgr.default.Instance._Cur_Node).addChild(this.ad_Data.Logout_Node);
    this.ad_Data.Logout_Node.zIndex = 9999;
  };
  _ctor.prototype.Hide_Logout = function () {
    if (null != this.ad_Data.Logout_Node) {
      cc.isValid(this.ad_Data.Logout_Node) && this.ad_Data.Logout_Node.destroy();
      this.ad_Data.Logout_Node = null;
    }
  };
  _ctor.prototype.Read_File = function (t, e) {
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      window.qg.getFileSystemManager().readFile({
        filePath: window.qg.env.USER_DATA_PATH + "/play",
        encoding: "utf8",
        success: function (e) {
          console.info("Huawei ---- 读取文件  -> 成功");
          t && t(e);
        },
        fail: function () {
          console.info("Huawei ---- 读取文件  -> 失败");
          e && e();
        },
        complete: function () {}
      });
    } else {
      t && t();
    }
  };
  _ctor.prototype.Write_File = function (t) {
    $9Ad_Mgr.default.Instance.isShow_Ad && window.qg.getFileSystemManager().writeFile({
      filePath: window.qg.env.USER_DATA_PATH + "/play",
      data: JSON.stringify(t),
      encoding: "utf8",
      success: function () {
        console.info("writeFile success");
        console.info(window.qg.env.USER_DATA_PATH + "/play");
      },
      fail: function (t) {
        console.info("writeFile fail " + JSON.stringify(t));
      },
      complete: function () {
        console.info("writeFile complete");
      }
    });
  };
  _ctor.prototype.Login = function (t, e) {
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      window.qg.gameLoginWithReal({
        forceLogin: 1,
        appid: $9Ad_Mgr.default.Instance.AD.ad_Data.app_Id,
        success: function () {
          t && t();
        },
        fail: function (t, n) {
          console.info("huawei 登录失败: " + t + "," + n);
          e && e();
        },
        complete: function () {
          console.info("huawei : complete");
        }
      });
    } else {
      t && t();
    }
  };
  _ctor.prototype.Logout = function () {
    var t = this;
    if ($9Ad_Mgr.default.Instance.isShow_Ad) {
      window.qg.gameLoginWithReal({
        forceLogin: -1,
        appid: this.ad_Data.app_Id,
        success: function () {
          console.info("LogoutPop : 登录成功！");
        },
        fail: function (t, e) {
          console.info("LogoutPop : 登录失败: " + t + "," + e);
        },
        complete: function () {
          console.info("LogoutPop : on:完成");
        }
      });
      this.Exit_Application(function () {
        cc.sys.localStorage.removeItem(t.ad_Data.storage_key);
        cc.sys.localStorage.clear();
        console.info("清空缓存数据 ---> ", cc.sys.localStorage.getItem(t.ad_Data.storage_key));
      });
    }
  };
  _ctor.prototype.Exit_Application = function (t) {
    window.qg.exitApplication({
      success: function () {
        console.info("退出游戏  --> success");
        t && t();
      },
      fail: function () {
        console.info("退出游戏  --> fail");
      },
      complete: function () {
        console.info("退出游戏  --> complete");
      }
    });
  };
  _ctor.prototype.show_Toast = function (t) {
    window.qg.showToast({
      title: t,
      icon: "none",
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
              var i = a.province;
              var _ = a.city;
              var s = a.server_time;
              $9Ad_Mgr.default.Instance._Area_Data = {
                country: o,
                province: i,
                city: _,
                ticks: s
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
  _ctor._ins = new n();
  return n = __decorate([ccp_ccclass], _ctor);
}($9Ad_Base.default);
exports.default = def_huawei_Ad;