//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Native_POS = exports.AD_TYPE = exports.AD_PLATFORM = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
(function (t) {
  t.HUAWEI_APK = "HUAWEI_APK";
  t.VIVO_APK = "VIVO_APK";
  t.OPPO_APK = "OPPO_APK";
  t.TT_APK = "TT_APK";
  t.HONOR_APK = "HONOR_APK";
  t.XIAOMI_APK = "XIAOMI_APK";
  t.HUAWEI_RPK = "HUAWEI_RPK";
  t.VIVO_RPK = "VIVO_RPK";
  t.OPPO_RPK = "OPPO_RPK";
  t.TT_RPK = "TT_RPK";
  t.XIAOMI_RPK = "XIAOMI_RPK";
  t.HONOR_RPK = "HONOR_RPK";
})(exports.AD_PLATFORM || (exports.AD_PLATFORM = {}));
(function (t) {
  t[t.Banner = 0] = "Banner";
  t[t.Native = 1] = "Native";
  t[t.Native_Icon = 2] = "Native_Icon";
  t[t.Native_Box = 3] = "Native_Box";
  t[t.Native_Result = 4] = "Native_Result";
  t[t.Native_Custom = 5] = "Native_Custom";
  t[t.Video = 6] = "Video";
  t[t.Video_First = 7] = "Video_First";
  t[t.Interstitial = 8] = "Interstitial";
  t[t.YinSi = 9] = "YinSi";
  t[t.KeFu = 10] = "KeFu";
  t[t.GengDuo = 11] = "GengDuo";
  t[t.CreateShortButton = 12] = "CreateShortButton";
  t[t.Logout = 13] = "Logout";
  t[t.Native_Custom_Result = 14] = "Native_Custom_Result";
  t[t.Native_Custom_30s = 15] = "Native_Custom_30s";
  t[t.Video_Box = 16] = "Video_Box";
})(exports.AD_TYPE || (exports.AD_TYPE = {}));
(function (t) {
  t[t.LEFT = 0] = "LEFT";
  t[t.CENTER = 1] = "CENTER";
  t[t.RIGHT = 2] = "RIGHT";
  t[t.BOTTOM = 3] = "BOTTOM";
  t[t.TOP = 4] = "TOP";
})(exports.Native_POS || (exports.Native_POS = {}));
var def_Ad_Data_Base = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.pkg_Name = "";
    e.app_Id = "";
    e.banner_Id = "";
    e.native_Id = "";
    e.native_Id_Icon = "";
    e.native_Id_Box = "";
    e.nativeCustom_Id = "";
    e.nativeCustom_Id_Result = "";
    e.nativeCustom_Id_30s = "";
    e.video_Id = "";
    e.video_Id_Box = "";
    e.interstitial_Id = "";
    e.Ad_ShowTime = "2024-01-01 00:00:00";
    e.Ad_Hei_ShowTime = "2024-01-01 00:00:00";
    e.storage_key = "";
    e._Banner_Ad = null;
    e._Native_Ad = null;
    e._Native_Custom_Ad = null;
    e._Native_Icon_Ad = null;
    e._Video_Ad = null;
    e._Instertitial_Ad = null;
    e._Video = null;
    e.Video_Ad_Obj = {};
    return e;
  }
  __extends(_ctor, t);
  Object.defineProperty(_ctor.prototype, "Banner_Ad", {
    get: function () {
      return this._Banner_Ad;
    },
    set: function (t) {
      this._Banner_Ad = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Native_Ad", {
    get: function () {
      return this._Native_Ad;
    },
    set: function (t) {
      this._Native_Ad = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Native_Custom_Ad", {
    get: function () {
      return this._Native_Custom_Ad;
    },
    set: function (t) {
      this._Native_Custom_Ad = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Native_Icon_Ad", {
    get: function () {
      return this._Native_Icon_Ad;
    },
    set: function (t) {
      this._Native_Icon_Ad = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Video_Ad", {
    get: function () {
      return this._Video_Ad;
    },
    set: function (t) {
      this._Video_Ad = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Interstitial_Ad", {
    get: function () {
      return this._Instertitial_Ad;
    },
    set: function (t) {
      this._Instertitial_Ad = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Video", {
    get: function () {
      return this._Video;
    },
    set: function (t) {
      this._Video = t;
    },
    enumerable: false,
    configurable: true
  });
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Ad_Data_Base;