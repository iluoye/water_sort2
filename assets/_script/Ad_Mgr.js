Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Orientation_TYPE = exports.YUNYING = undefined;
var a;
var o;
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9oppo_Ad = require("oppo_Ad");
var $9jsToOc = require("jsToOc");
var $9vivo_Ad = require("vivo_Ad");
var $9Game_Mgr = require("Game_Mgr");
var $9huawei_Ad = require("huawei_Ad");
var $9XiaoMi_Ad = require("XiaoMi_Ad");
var $9honor_Ad = require("honor_Ad");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
(function (t) {
  t[t.WanBan = 0] = "WanBan";
  t[t.ZhiDianTianXia = 1] = "ZhiDianTianXia";
  t[t.XiaMen = 2] = "XiaMen";
  t[t.BoHeng = 3] = "BoHeng";
  t[t.ChenZhiQing = 4] = "ChenZhiQing";
  t[t.BingTian = 5] = "BingTian";
  t[t.ShenZhenYeZi = 6] = "ShenZhenYeZi";
  t[t.ShenZhenLuZong = 7] = "ShenZhenLuZong";
  t[t.WanBianTi = 8] = "WanBianTi";
  t[t.Other = 100] = "Other";
})(a = exports.YUNYING || (exports.YUNYING = {}));
(function (t) {
  t[t.Landscape = 0] = "Landscape";
  t[t.Portrait = 1] = "Portrait";
})(o = exports.Orientation_TYPE || (exports.Orientation_TYPE = {}));
var def_Ad_Mgr = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;

    // ============ 选择广告平台 ============
    // 可选值：
    //   AD_PLATFORM.OPPO_RPK      - OPPO 小游戏
    //   AD_PLATFORM.VIVO_RPK      - vivo 小游戏
    //   AD_PLATFORM.HUAWEI_RPK    - 华为小游戏
    //   AD_PLATFORM.XIAOMI_RPK    - 小米小游戏
    //   AD_PLATFORM.HONOR_RPK     - 荣耀小游戏
    //   AD_PLATFORM.TT_RPK        - TikTok 小游戏 (H5)
    //   AD_PLATFORM.TT_APK        - TikTok 原生 APK
    // 请替换为你需要接入的平台
    e.Ad_Platform = $9Ad_Data_Base.AD_PLATFORM.TT_RPK;  // <--- 修改这里启用 TikTok
    // =====================================

    // ============ 浏览器测试模式 ============
    // 如果在浏览器中运行，自动启用模拟模式，直接返回广告成功
    // 检测逻辑：cc.sys.isBrowser 存在且为 true
    e._isBrowserTest = typeof cc !== 'undefined' && cc.sys && cc.sys.isBrowser;
    if (e._isBrowserTest) {
      console.info("========================================");
      console.info("浏览器测试模式: 广告将自动模拟成功");
      console.info("平台:", e.Ad_Platform);
      console.info("========================================");
    }
    // =====================================

    e.YunYing = a.WanBan;
    e.Orientation_Type = o.Portrait;
    e.isShow_Ad = true;
    e.is_First = true;
    e._Time_Game_Run = 0;
    e.is_Show_Custom_Interval = true;
    e._Show_Ad_Time = 0;
    e._Box_Type = 1;
    e._Is_Show_Box = false;
    e._Is_Can_Show_Box = false;
    e._Box_Duration = 120;
    e._Is_Show_Box_3 = false;
    e._Is_Can_Show_Box_3 = false;
    e._Box_3_Duration = 45;
    e._Area_CN_Code = "中国";
    e._Area_Data = {
      country: "中国",
      province: "福建",
      city: "厦门",
      ticks: 0
    };
    e._Is_WanBan_Hei = false;
    e._ZhiDianTianXia_Type = 1;
    e._Is_Show_Box_ShenZhenLuZong = false;
    e._Is_Show_Hei_ShenZhenLuZong = false;
    e._Is_Level_Open_ShenZhenLuZong = false;
    e._Map_Holiday = new Map();
    e._Holiday = {
      data: [{
        holiday: true,
        name: "元旦",
        date: "2024-01-01"
      }, {
        holiday: false,
        name: "春节前补班",
        date: "2024-02-04"
      }, {
        holiday: true,
        name: "初一",
        date: "2024-02-10"
      }, {
        holiday: true,
        name: "初二",
        date: "2024-02-11"
      }, {
        holiday: true,
        name: "初三",
        date: "2024-02-12"
      }, {
        holiday: true,
        name: "初四",
        date: "2024-02-13"
      }, {
        holiday: true,
        name: "初五",
        date: "2024-02-14"
      }, {
        holiday: true,
        name: "初六",
        date: "2024-02-15"
      }, {
        holiday: true,
        name: "初七",
        date: "2024-02-16"
      }, {
        holiday: true,
        name: "初八",
        date: "2024-02-17"
      }, {
        holiday: false,
        name: "春节后补班",
        date: "2024-02-18"
      }, {
        holiday: true,
        name: "清明节",
        date: "2024-04-04"
      }, {
        holiday: true,
        name: "清明节",
        date: "2024-04-05"
      }, {
        holiday: true,
        name: "清明节",
        date: "2024-04-06"
      }, {
        holiday: false,
        name: "清明节后补班",
        date: "2024-04-07"
      }, {
        holiday: false,
        name: "劳动节前补班",
        date: "2024-04-28"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2024-05-01"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2024-05-02"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2024-05-03"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2024-05-04"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2024-05-05"
      }, {
        holiday: false,
        name: "劳动节后补班",
        date: "2024-05-11"
      }, {
        holiday: true,
        name: "端午节",
        date: "2024-06-08"
      }, {
        holiday: true,
        name: "端午节",
        date: "2024-06-09"
      }, {
        holiday: true,
        name: "端午节",
        date: "2024-06-10"
      }, {
        holiday: false,
        name: "中秋节前补班",
        date: "2024-09-14"
      }, {
        holiday: true,
        name: "中秋节",
        date: "2024-09-15"
      }, {
        holiday: true,
        name: "中秋节",
        date: "2024-09-16"
      }, {
        holiday: true,
        name: "中秋节",
        date: "2024-09-17"
      }, {
        holiday: false,
        name: "国庆节前补班",
        date: "2024-09-29"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-01"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-02"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-03"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-04"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-05"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-06"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2024-10-07"
      }, {
        holiday: false,
        name: "国庆节后补班",
        date: "2024-10-12"
      }, {
        holiday: true,
        name: "元旦",
        date: "2025-01-01"
      }, {
        holiday: false,
        name: "春节前补班",
        date: "2025-01-26"
      }, {
        holiday: true,
        name: "除夕",
        date: "2025-01-28"
      }, {
        holiday: true,
        name: "初一",
        date: "2025-01-29"
      }, {
        holiday: true,
        name: "初二",
        date: "2025-01-30"
      }, {
        holiday: true,
        name: "初三",
        date: "2025-01-31"
      }, {
        holiday: true,
        name: "初四",
        date: "2025-02-01"
      }, {
        holiday: true,
        name: "初五",
        date: "2025-02-02"
      }, {
        holiday: true,
        name: "初六",
        date: "2025-02-03"
      }, {
        holiday: true,
        name: "初七",
        date: "2025-02-04"
      }, {
        holiday: true,
        name: "清明节",
        date: "2025-04-04"
      }, {
        holiday: true,
        name: "清明节",
        date: "2025-04-05"
      }, {
        holiday: true,
        name: "清明节",
        date: "2025-04-06"
      }, {
        holiday: false,
        name: "劳动节前补班",
        date: "2025-04-27"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2025-05-01"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2025-05-02"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2025-05-03"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2025-05-04"
      }, {
        holiday: true,
        name: "劳动节",
        date: "2025-05-05"
      }, {
        holiday: true,
        name: "端午节",
        date: "2025-05-31"
      }, {
        holiday: true,
        name: "端午节",
        date: "2025-06-01"
      }, {
        holiday: true,
        name: "端午节",
        date: "2025-06-02"
      }, {
        holiday: false,
        name: "国庆节前补班",
        date: "2025-09-28"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-01"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-02"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-03"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-04"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-05"
      }, {
        holiday: true,
        name: "中秋节",
        date: "2025-10-06"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-07"
      }, {
        holiday: true,
        name: "国庆节",
        date: "2025-10-08"
      }, {
        holiday: false,
        name: "国庆节后补班",
        date: "2025-10-11"
      }]
    };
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
    console.info("Ad_Mgr ---> init_Ad");
    n.Instance.is_Show_Custom_Interval = true;
    switch (this.Ad_Platform) {
      case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
        this.AD = $9oppo_Ad.default.Instance;
        break;
      case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
        this.AD = $9vivo_Ad.default.Instance;
        break;
      case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK:
        this.AD = $9huawei_Ad.default.Instance;
        break;
      case $9Ad_Data_Base.AD_PLATFORM.XIAOMI_RPK:
        this.AD = $9XiaoMi_Ad.default.Instance;
        break;
      case $9Ad_Data_Base.AD_PLATFORM.HONOR_RPK:
        this.AD = $9honor_Ad.default.Instance;
        break;
      case $9Ad_Data_Base.AD_PLATFORM.TT_APK:
      case $9Ad_Data_Base.AD_PLATFORM.TT_RPK:
        {
          var $9TT_Ad = require("TT_Ad");
          this.AD = $9TT_Ad.default.Instance;
        }
        break;
    }
    this._Prefab_PrivacyPolicy = this._Main.Prefab_PrivacyPolicy;
    this._Prefab_Box = this._Main.Prefab_Box;
    n.Instance._Ad_Buttons = n.Instance._Main.Ad_Buttons;
    if (this.Is_RPK && (this._Is_Can_Show_Box = true, n.Instance.AD.init_Ad(), this.init_Holiday(), this.refresh_Show_Box_Time(), this.Show_CreateShortButton_UI(null, true), this.YunYing == a.ShenZhenYeZi)) {
      switch (this.Ad_Platform) {
        case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
          n.Instance.Check_Time && this.schedule(function () {
            $9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") || t.Create_ShortButton();
          }, 30);
          break;
        case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
          n.Instance.Check_Hei_Time && this.schedule(function () {
            $9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") || t.Create_ShortButton();
          }, 30);
      }
    }
  };
  Object.defineProperty(_ctor.prototype, "Is_RPK", {
    get: function () {
      return this.Ad_Platform.toString().indexOf("RPK") >= 0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Is_TT", {
    get: function () {
      return this.Ad_Platform.toString().indexOf("TT_") >= 0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Is_APK", {
    get: function () {
      return this.Ad_Platform.toString().indexOf("APK") >= 0;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Show_Ad = function (t, e, n) {
    var a = [];
    for (var o = 3; o < arguments.length; o++) {
      a[o - 3] = arguments[o];
    }

    // ============ 浏览器测试模式 ============
    // 检查是否是浏览器测试且广告未初始化
    if (this._isBrowserTest && (!this.AD || !this.AD.Show_Video)) {
      console.info("[浏览器测试] 模拟广告调用, type:", t);

      // 模拟广告类型
      var adTypeName = "Unknown";
      switch (t) {
        case $9Ad_Data_Base.AD_TYPE.Video: adTypeName = "Video(激励视频)"; break;
        case $9Ad_Data_Base.AD_TYPE.Video_First: adTypeName = "Video_First"; break;
        case $9Ad_Data_Base.AD_TYPE.Video_Box: adTypeName = "Video_Box"; break;
        case $9Ad_Data_Base.AD_TYPE.Banner: adTypeName = "Banner"; break;
        case $9Ad_Data_Base.AD_TYPE.Interstitial: adTypeName = "Interstitial"; break;
        case $9Ad_Data_Base.AD_TYPE.Native: adTypeName = "Native"; break;
        default: adTypeName = "type=" + t;
      }
      console.info("[浏览器测试] 广告类型:", adTypeName);

      // 延迟一下，模拟广告观看
      setTimeout(function() {
        console.info("[浏览器测试] 广告观看完成，触发奖励...");
        // n 就是 success 回调
        if (typeof n === 'function') {
          console.info("[浏览器测试] 调用成功回调 n()");
          n();
        } else {
          console.warn("[浏览器测试] n 不是函数:", typeof n, n);
        }
      }, 500);
      return;
    }
    // =====================================

    switch (t) {
      case $9Ad_Data_Base.AD_TYPE.Banner:
        this.AD.Show_Banner();
        break;
      case $9Ad_Data_Base.AD_TYPE.Native:
      case $9Ad_Data_Base.AD_TYPE.Native_Result:
        if (this.Is_RPK) {
          this.AD.Show_Native(t);
        } else {
          $9jsToOc.mymimiBuy(99);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.Native_Icon:
        if (this.Is_TT) {
          this.AD.Show_Native_Icon();
        } else {
          this.AD.Show_Native_Icon();
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.Native_Custom:
        this.AD.Show_Native_Custom();
        break;
      case $9Ad_Data_Base.AD_TYPE.Native_Custom_Result:
        console.info("Show_Ad    Native_Custom_Result");
        this.AD.Show_Native_Custom(t);
        break;
      case $9Ad_Data_Base.AD_TYPE.Native_Custom_30s:
        console.info("Show_Ad    Native_Custom_30s");
        this.AD.Show_Native_Custom(t);
        break;
      case $9Ad_Data_Base.AD_TYPE.Interstitial:
        this.AD.Show_Interstitial();
        break;
      case $9Ad_Data_Base.AD_TYPE.Video:
        if (this.Is_RPK || this.Is_TT) {
          this.AD.Show_Video(t, n, a);
        } else {
          $9jsToOc.mymimiBuy(110, e);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.Video_First:
        if (!(this.Is_RPK || this.Is_TT)) {
          $9jsToOc.mymimiBuy(1e3, e);
        } else {
          this.AD.Show_Video($9Ad_Data_Base.AD_TYPE.Video, null, []);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.Video_Box:
        if (this.Is_RPK || this.Is_TT) {
          this.AD.Show_Video(t, n, a);
        } else {
          $9jsToOc.mymimiBuy(1e3, e);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.YinSi:
        if (this.Is_RPK || this.Is_TT) {
          this.Show_PrivacyPolicy(n);
        } else {
          $9jsToOc.mymimiBuy(500);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.KeFu:
        if (this.Is_TT) {
          this.AD.Show_KeFu && this.AD.Show_KeFu();
        } else if (!this.Is_RPK) {
          $9jsToOc.mymimiBuy(10086);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.GengDuo:
        if (!this.Is_RPK && !this.Is_TT) {
          $9jsToOc.mymimiBuy(300);
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.CreateShortButton:
        if ((this.Is_RPK || this.Is_TT) && this.Create_ShortButton) {
          this.Create_ShortButton();
        }
        break;
      case $9Ad_Data_Base.AD_TYPE.Logout:
        if (this.Is_RPK || this.Is_TT) {
          if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK) {
            this.AD.Show_Logout && this.AD.Show_Logout();
          }
        } else {
          $9jsToOc.mymimiBuy(600);
        }
        break;
      default:
        this.AD.Show_Native_Custom();
    }
  };
  _ctor.prototype.Hide_Ad = function (t) {
    switch (t) {
      case $9Ad_Data_Base.AD_TYPE.Banner:
        this.AD.Hide_Banner();
        break;
      case $9Ad_Data_Base.AD_TYPE.Native:
        this.AD.Hide_Native();
        break;
      case $9Ad_Data_Base.AD_TYPE.Native_Custom:
        this.AD.Hide_Native_Custom();
        break;
      case $9Ad_Data_Base.AD_TYPE.Native_Icon:
        this.AD.Hide_Native_Icon();
        break;
      case $9Ad_Data_Base.AD_TYPE.Video:
        this.AD.Hide_Video();
        break;
      default:
        this.AD.Hide_Native_Custom();
    }
  };
  _ctor.prototype.Show_My_Ad = function (t, e, o) {
    var _ = this;
    undefined === t && (t = true);
    undefined === e && (e = $9Ad_Data_Base.AD_TYPE.Native_Custom);
    undefined === o && (o = 1);
    if (n.Instance.Is_RPK && t) {
      if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
        switch (n.Instance.YunYing) {
          case a.WanBan:
            if (!n.Instance.Check_Time || !n.Instance._Is_WanBan_Hei) {
              return;
            }
            break;
          case a.ZhiDianTianXia:
            if (!(n.Instance.Check_Time && n.Instance._ZhiDianTianXia_Type >= 2)) {
              return;
            }
            break;
          case a.ShenZhenLuZong:
            break;
          case a.ShenZhenYeZi:
            if (!n.Instance.Check_Time) {
              return;
            }
            break;
          default:
            if (!n.Instance.Check_Time || !n.Instance.Is_Area) {
              return;
            }
        }
      } else if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK) {
        switch (n.Instance.YunYing) {
          case a.ZhiDianTianXia:
            if (!(n.Instance.Check_Time && n.Instance._ZhiDianTianXia_Type >= 2)) {
              return;
            }
            break;
          case a.ShenZhenLuZong:
            break;
          case a.ShenZhenYeZi:
            if (!n.Instance.Check_Time) {
              return;
            }
            break;
          case a.WanBan:
            console.log("Is_Holiday ========================= ", n.Instance.Is_Holiday);
            if (!n.Instance.Check_Time) {
              return;
            }
            break;
          case a.BingTian:
            if (!n.Instance.Check_Hei_Time) {
              return;
            }
            break;
          default:
            if (!n.Instance.Check_Hei_Time || !n.Instance.Is_Area) {
              return;
            }
        }
      } else if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK) {
        e = $9Ad_Data_Base.AD_TYPE.Native;
        switch (n.Instance.YunYing) {
          case a.ShenZhenLuZong:
          case a.BingTian:
            break;
          case a.XiaMen:
            if (!n.Instance.Is_Area) {
              return;
            }
            break;
          case a.WanBan:
            break;
          default:
            if (!n.Instance.Check_Time) {
              return;
            }
        }
      }
    }
    if (!t) {
      if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
        switch (n.Instance.YunYing) {
          case a.ShenZhenLuZong:
            e = $9Ad_Data_Base.AD_TYPE.Native_Custom_Result;
        }
      } else if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK) {
        switch (n.Instance.YunYing) {
          case a.ShenZhenLuZong:
            e = $9Ad_Data_Base.AD_TYPE.Native_Result;
            break;
          default:
            e = $9Ad_Data_Base.AD_TYPE.Native;
        }
      }
    }
    // if (this.Ad_Platform != $9Ad_Data_Base.AD_PLATFORM.XIAOMI_RPK || n.Instance.Check_Time) {
    //   var c = function () {
    //     if ((n.Instance.Now_Time - n.Instance._Show_Ad_Time) / 1e3 >= 1) {
    //       n.Instance._Show_Ad_Time = n.Instance.Now_Time;
    //       console.info("---------------------------------------------------- 11111111111111111111");
    //       switch (_.Ad_Platform) {
    //         case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
    //         case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
    //         case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK:
    //           n.Instance.Show_Ad(e);
    //           break;
    //         case $9Ad_Data_Base.AD_PLATFORM.XIAOMI_RPK:
    //           n.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Native_Custom);
    //           break;
    //         case $9Ad_Data_Base.AD_PLATFORM.HONOR_RPK:
    //           if (t) {
    //             n.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Interstitial);
    //           } else {
    //             n.Instance.Show_Ad(e);
    //           }
    //           break;
    //         case $9Ad_Data_Base.AD_PLATFORM.VIVO_APK:
    //         case $9Ad_Data_Base.AD_PLATFORM.OPPO_APK:
    //         case $9Ad_Data_Base.AD_PLATFORM.HONOR_APK:
    //         case $9Ad_Data_Base.AD_PLATFORM.XIAOMI_APK:
    //         case $9Ad_Data_Base.AD_PLATFORM.TT_APK:
    //         case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_APK:
    //           if (t) {
    //             $9jsToOc.mymimiBuy(111);
    //           } else {
    //             n.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Native);
    //           }
    //       }
    //     }
    //   };
      // if (0 == o) {
      //   c();
      // } else {
        this.scheduleOnce(c, o);
      // }
    // }
  };
  _ctor.prototype.Show_Result_Ad = function (t, e, a) {
    var o = this;
    undefined === t && (t = true);
    undefined === e && (e = $9Ad_Data_Base.AD_TYPE.Native_Custom_Result);
    undefined === a && (a = 1);
    var _ = function () {
      if ((n.Instance.Now_Time - n.Instance._Show_Ad_Time) / 1e3 >= 1) {
        n.Instance._Show_Ad_Time = n.Instance.Now_Time;
        console.info("---------------------------------------------------- 11111111111111111111");
        switch (o.Ad_Platform) {
          case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
          case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
            n.Instance.Show_Ad(e);
            break;
          case $9Ad_Data_Base.AD_PLATFORM.VIVO_APK:
          case $9Ad_Data_Base.AD_PLATFORM.OPPO_APK:
          case $9Ad_Data_Base.AD_PLATFORM.HONOR_APK:
          case $9Ad_Data_Base.AD_PLATFORM.XIAOMI_APK:
          case $9Ad_Data_Base.AD_PLATFORM.TT_APK:
          case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_APK:
          case $9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK:
            o.Show_Ad($9Ad_Data_Base.AD_TYPE.Native);
        }
      }
    };
    if (0 == a) {
      _();
    } else {
      this.scheduleOnce(_, a);
    }
  };
  _ctor.prototype.Show_Native_Icon_Ad = function (t, e, a) {
    undefined === t && (t = true);
    undefined === e && (e = $9Ad_Data_Base.AD_TYPE.Native_Icon);
    undefined === a && (a = 1);
    switch (this.Ad_Platform) {
      case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
        n.Instance.Show_Ad(e);
    }
  };
  _ctor.prototype.Show_Banner = function (t) {
    undefined === t && (t = false);
    switch (this.Ad_Platform) {
      case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
      case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
        this.Show_Ad($9Ad_Data_Base.AD_TYPE.Banner);
    }
  };
  _ctor.prototype.Show_PrivacyPolicy = function (t) {
    undefined === t && (t = true);
    this._PrivacyPolicy_Node = cc.instantiate(this._Prefab_PrivacyPolicy);
    this._PrivacyPolicy_Node.getComponent("PrivacyPolicy").init_Btn(t);
    if (this._Top_Node) {
      this._Top_Node.addChild(this._PrivacyPolicy_Node);
    } else {
      this._Cur_Node.addChild(this._PrivacyPolicy_Node);
    }
    this._PrivacyPolicy_Node.zIndex = 999;
  };
  _ctor.prototype.Hide_PrivacyPolicy = function () {
    cc.isValid(this._PrivacyPolicy_Node) && this._PrivacyPolicy_Node.destroy();
  };
  _ctor.prototype.Add_Ad_Buttons = function (t) {
    this._Ad_Buttons_Node && this._Ad_Buttons_Node.destroy();
    var e = cc.instantiate(this._Ad_Buttons);
    null == t && (t = this._Top_Node);
    t.addChild(e);
    e.zIndex = 999;
    this._Ad_Buttons_Node = e;
  };
  _ctor.prototype.Show_Ad_Buttons = function (t) {
    undefined === t && (t = true);
    n.Instance._Ad_Buttons_Node && (n.Instance._Ad_Buttons_Node.active = t);
  };
  _ctor.prototype.Show_Box = function (t, e) {
    var o = this;
    undefined === e && (e = false);
    if (this.Is_APK) {
      $9jsToOc.mymimiBuy(2e3);
    } else {
      this._Box_Type = 1;
      switch (n.Instance.YunYing) {
        case a.ShenZhenYeZi:
        case a.ShenZhenLuZong:
          if (n.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK) {
            return;
          }
          break;
        case a.BingTian:
          if (n.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
            return;
          }
          break;
        case a.BoHeng:
          return;
        case a.ChenZhiQing:
          n.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK && (this._Box_Type = 2);
      }
      var _ = function () {
        console.info("显示宝箱 this._Is_Can_Show_Box ======================================= ", o._Is_Can_Show_Box);
        console.info("显示宝箱 this._Is_Show_Box ======================================= ", o._Is_Show_Box);
        if (o._Is_Can_Show_Box && !o._Is_Show_Box) {
          o._Is_Show_Box = true;
          o._Is_Can_Show_Box = false;
          var e = cc.instantiate(o._Prefab_Box);
          null == t && (t = o._Top_Node ? o._Top_Node : o._Cur_Node);
          t.addChild(e);
          e.zIndex = 9999;
          if (o.YunYing != a.ChenZhiQing || o.Ad_Platform != $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
            o.scheduleOnce(function () {
              o._Is_Can_Show_Box = true;
            }, 120);
          } else {
            o.schedule(function () {
              o._Is_Can_Show_Box = true;
              o.Show_Box();
            }, 120);
          }
        }
      };
      if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
        switch (n.Instance.YunYing) {
          case a.WanBan:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._Is_WanBan_Hei && _();
            break;
          case a.ZhiDianTianXia:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._ZhiDianTianXia_Type >= 3 && _();
            break;
          case a.ShenZhenLuZong:
            n.Instance.Is_RPK && n.Instance.Is_Show_Box_ShenZhenLuZong && _();
            break;
          case a.ShenZhenYeZi:
            n.Instance.Is_RPK && n.Instance.Is_Holiday && _();
            break;
          case a.ChenZhiQing:
            n.Instance.Is_RPK && _();
            break;
          default:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance.Is_Area && _();
        }
      } else if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK) {
        switch (n.Instance.YunYing) {
          case a.ZhiDianTianXia:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._ZhiDianTianXia_Type >= 3 && _();
            break;
          case a.ShenZhenLuZong:
            break;
          case a.WanBan:
          case a.BingTian:
            n.Instance.Is_RPK && n.Instance.Check_Hei_Time && _();
            break;
          default:
            n.Instance.Is_RPK && n.Instance.Check_Hei_Time && n.Instance.Is_Area && _();
        }
      }
    }
  };
  _ctor.prototype.refresh_Show_Box_Time = function (t, e) {
    var o = this;
    undefined === t && (t = 180);
    undefined === e && (e = true);
    this.YunYing == a.ChenZhiQing && this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK && e && this.scheduleOnce(function () {
      o._Is_Can_Show_Box = true;
      n.Instance.Show_Box();
    }, t);
  };
  _ctor.prototype.Show_First_Video = function () {
    var t = this;
    if (n.Instance.Is_APK) {
      n.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Video_First, this, function () {});
    } else {
      var e = function () {
        n.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Video, t, function () {}, function () {}, function () {});
      };
      if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK) {
        n.Instance.Is_RPK && n.Instance.Check_Hei_Time && n.Instance.Is_Area && e();
      } else {
        n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance.Is_Area && e();
      }
    }
  };
  _ctor.prototype.Show_Create_ShortButton = function () {
    switch (n.Instance.Ad_Platform) {
      case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
        switch (n.Instance.YunYing) {
          case a.WanBan:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._Is_WanBan_Hei && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
            break;
          case a.ZhiDianTianXia:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._ZhiDianTianXia_Type >= 3 && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
            break;
          case a.ShenZhenLuZong:
            n.Instance.Is_RPK && n.Instance.Is_Show_Box_ShenZhenLuZong && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
            break;
          case a.ShenZhenYeZi:
            break;
          default:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance.Is_Area && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
        }
        break;
      default:
        switch (n.Instance.YunYing) {
          case a.ZhiDianTianXia:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._ZhiDianTianXia_Type >= 3 && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
            break;
          case a.ShenZhenLuZong:
            n.Instance.Is_RPK && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
            break;
          case a.WanBan:
            n.Instance.Is_RPK && n.Instance.Is_Holiday && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
            break;
          case a.ShenZhenYeZi:
            break;
          default:
            n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance.Is_Area && !$9Game_Mgr.default.Instance.get_Item("is_CreateShortButton") && n.Instance.Create_ShortButton();
        }
    }
  };
  _ctor.prototype.Create_ShortButton = function () {
    n.Instance.isShow_Ad && this.AD.create_ShortcutButton();
  };
  _ctor.prototype.Show_CreateShortButton_UI = function (t, e) {
    var o = this;
    undefined === e && (e = false);
    switch (n.Instance.YunYing) {
      case a.WanBan:
        this._Box_Type = 3;
    }
    var _ = function () {
      console.info("显示添加到桌面 this._Is_Can_Show_Box_3 ======================================= ", o._Is_Can_Show_Box_3);
      console.info("显示添加到桌面 this._Is_Show_Box_3 ======================================= ", o._Is_Show_Box_3);
      if (o._Is_Can_Show_Box_3 && !o._Is_Show_Box_3) {
        switch (o.Ad_Platform) {
          case $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK:
            if (!(n.Instance.Is_RPK && n.Instance.Check_Time && n.Instance._Is_WanBan_Hei) || $9Game_Mgr.default.Instance.get_Item("is_CreateShortButton")) {
              return;
            }
            break;
          case $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK:
            if (!n.Instance.Is_RPK || !n.Instance.Check_Hei_Time || $9Game_Mgr.default.Instance.get_Item("is_CreateShortButton")) {
              return;
            }
        }
        o._Is_Show_Box_3 = true;
        o._Is_Can_Show_Box_3 = false;
        o._Box_Type = 3;
        var e = cc.instantiate(o._Prefab_Box);
        null == t && (t = o._Top_Node ? o._Top_Node : o._Cur_Node);
        t.addChild(e);
        e.zIndex = 9999;
        o.scheduleOnce(function () {
          o._Is_Can_Show_Box_3 = true;
          o.Show_CreateShortButton_UI();
        }, o._Box_3_Duration);
      }
    };
    var s = function () {
      if (e) {
        o.scheduleOnce(function () {
          o._Is_Can_Show_Box_3 = true;
          _();
        }, o._Box_3_Duration);
      } else {
        _();
      }
    };
    if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK) {
      switch (n.Instance.YunYing) {
        case a.WanBan:
          s();
      }
    } else if (this.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK) {
      switch (n.Instance.YunYing) {
        case a.WanBan:
          s();
      }
    }
  };
  Object.defineProperty(_ctor.prototype, "Check_Time", {
    get: function () {
      var t = new Date(Date.parse(this.AD.ad_Data.Ad_ShowTime));
      return this.Now_Time >= t.getTime();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Check_Hei_Time", {
    get: function () {
      var t = new Date(Date.parse(this.AD.ad_Data.Ad_Hei_ShowTime));
      return this.Now_Time >= t.getTime();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Now_Time", {
    get: function () {
      return new Date().getTime();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Is_Area", {
    get: function () {
      var t = true;
      var e = this.Convert_Unicode_To_Str(n.Instance._Area_Data.country);
      if (this.Convert_Unicode_To_Str(n.Instance._Area_CN_Code) != e) {
        return false;
      }
      console.log("nei lu");
      var a = ["香港", "澳门", "台湾", "南京", "杭州", "长沙", "武汉", "成都", "北京", "上海", "重庆", "广州", "深圳", "东莞", "厦门"];
      var o = "";
      var i = "";
      for (var _ = 0; _ < a.length; _++) {
        o = a[_];
        i = this.Convert_Unicode_To_Str(o);
        if (n.Instance._Area_Data.province.indexOf(o) >= 0 || n.Instance._Area_Data.city.indexOf(o) >= 0 || n.Instance._Area_Data.province.indexOf(i) >= 0 || n.Instance._Area_Data.city.indexOf(i) >= 0) {
          t = false;
          break;
        }
      }
      return t;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.get_Area = function () {};
  _ctor.prototype.get_Area_Adr_Ip = function () {
    return this.Convert_Asc_To_Str([104, 116, 116, 112, 115, 58, 47, 47, 121, 120, 97, 112, 105, 46, 116, 111, 109, 97, 116, 111, 106, 111, 121, 46, 99, 110, 47, 103, 101, 116, 73, 112]);
  };
  Object.defineProperty(_ctor.prototype, "Is_WanBan_Hei", {
    get: function () {
      return n.Instance._Is_WanBan_Hei;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "ZhiDianTianXia_Type", {
    get: function () {
      return n.Instance._ZhiDianTianXia_Type;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Is_Show_Box_ShenZhenLuZong", {
    get: function () {
      return n.Instance._Is_Show_Box_ShenZhenLuZong;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Is_Show_Hei_ShenZhenLuZong", {
    get: function () {
      return n.Instance._Is_Show_Hei_ShenZhenLuZong;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Is_Level_Open_ShenZhenLuZong", {
    get: function () {
      return n.Instance._Is_Level_Open_ShenZhenLuZong;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.get_WanBan_Hei_Adr_Ip = function () {
    return this.Convert_Asc_To_Str([104, 116, 116, 112, 58, 47, 47, 109, 102, 55, 55, 55, 46, 116, 111, 112, 47, 97, 112, 105, 47, 109, 102, 48, 50, 48, 50]);
  };
  _ctor.prototype.get_ZhiDianTianXia_Hei_Adr_Ip = function () {
    return this.Convert_Asc_To_Str([104, 116, 116, 112, 58, 47, 47, 100, 97, 116, 97, 99, 101, 110, 116, 101, 114, 46, 122, 121, 119, 120, 103, 97, 109, 101, 115, 46, 99, 111, 109, 58, 49, 53, 56, 53, 53, 47, 97, 112, 105, 47, 105, 110, 100, 101, 120, 47, 112, 97, 114, 97, 109, 115]);
  };
  _ctor.prototype.Convert_Str_To_Asc = function (t) {
    var e = [];
    for (var n = 0; n < t.length; n++) {
      e.push(t.charCodeAt(n));
    }
    return e;
  };
  _ctor.prototype.Convert_Asc_To_Str = function (t) {
    var e = "";
    for (var n = 0; n < t.length; n++) {
      e += String.fromCharCode(t[n]);
    }
    return e;
  };
  _ctor.prototype.Convert_Unicode_To_Str = function (t) {
    return t.replace(/\\u[\dA-F]{4}/gi, function (t) {
      return String.fromCharCode(parseInt(t.replace(/\\u/g, ""), 16));
    });
  };
  _ctor.prototype.get_time = function (t) {
    undefined === t && (t = null);
    var e = null == t ? new Date() : t;
    return {
      Year: e.getFullYear(),
      Month: e.getMonth() + 1,
      Day: e.getDate(),
      Week: e.getDay(),
      Hour: e.getHours(),
      Minute: e.getMinutes(),
      Second: e.getSeconds(),
      Timestap: e.getTime()
    };
  };
  _ctor.prototype.init_Holiday = function () {
    var t = this;
    this._Holiday.data.forEach(function (e) {
      t._Map_Holiday.set(e.date, e);
    });
  };
  Object.defineProperty(_ctor.prototype, "Is_Holiday", {
    get: function () {
      var t = this.get_time();
      var e = t.Year + "-" + (t.Month < 10 ? "0" : "") + t.Month + "-" + (t.Day < 10 ? "0" : "") + t.Day;
      var n = t.Week;
      var a = t.Hour;
      console.info("今天日期：", e);
      var o = function () {
        return a >= 8 && a < 19;
      };
      var i = true;
      var _ = false;
      var s = false;
      if (this._Map_Holiday.has(e)) {
        s = true;
        _ = this._Map_Holiday.get(e).holiday;
      }
      if (_) {
        i = true;
      } else if (0 == n || 6 == n) {
        !_ && s && (i = !o());
      } else {
        i = !o();
      }
      return i;
    },
    enumerable: false,
    configurable: true
  });
  _ctor._ins = new n();
  return n = __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Ad_Mgr;