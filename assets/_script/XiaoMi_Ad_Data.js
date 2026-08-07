Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9XiaoMi_Ad_Native_Style = require("XiaoMi_Ad_Native_Style");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_XiaoMi_Ad_Data = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.banner_Id = "1d1311c42e59b5557a73f01c9c23a288";
    e.native_Id = "";
    e.nativeCustom_Id = "2fb55be84ff26bd71bdfab059598c20b";
    e.interstitial_Id = "";
    e.video_Id = "7690dd0a2cfb1e3de043059a95e13b20";
    e.storage_key = "xiaomi_WanDeNaMeShui_WoDeZhiLi666";
    e.Ad_ShowTime = "2025-06-25 19:00:00";
    e.Banner_Is_Loaded = false;
    e.Is_NativeCustom_Loaded = false;
    e.isNative = false;
    e.isNative_Icon = false;
    e.Native_Node = null;
    e.Native_Icon_Node = null;
    e.Native_Width = 650;
    e.Native_Height = 400;
    e.Native_Icon_Width = 150;
    e.Native_Icon_Height = 100;
    e.Native_Icon_Style = new $9XiaoMi_Ad_Native_Style.default(cc.v3(230, -260), new cc.Vec2(145, 140));
    e.Main_Native_AD_Style = new $9XiaoMi_Ad_Native_Style.default(cc.v3(50, 50), new cc.Vec2(160, 180));
    return e;
  }
  __extends(_ctor, t);
  return __decorate([ccp_ccclass], _ctor);
}($9Ad_Data_Base.default);
exports.default = def_XiaoMi_Ad_Data;