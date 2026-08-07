Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9oppo_Ad_Native_Style = require("oppo_Ad_Native_Style");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_oppo_Ad_Data = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.banner_Id = "1953691";
    e.nativeCustom_Id = "1953693";
    e.video_Id = "1953695";
    e.nativeCustom_Id_Result = "";
    e.nativeCustom_Id_30s = "";
    e.video_Id_Box = "";
    e.native_Id = "";
    e.pkg_Name = "com.fxbl.igame.jxscdtz.nearme.gamecenter";
    e.net_Swt_Param = "OPPO1";
    e.storage_key = "oppo_KuangBiaoBaDanZai_JiXianShengCunDaTiaoZhan";
    e.Ad_ShowTime = "2024-12-16 19:00:00";
    e.Ad_Hei_ShowTime = "2024-12-21 19:00:00";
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
    e.Native_Icon_Style = new $9oppo_Ad_Native_Style.default(cc.v3(230, -260), new cc.Vec2(145, 140));
    e.Main_Native_AD_Style = new $9oppo_Ad_Native_Style.default(cc.v3(50, 50), new cc.Vec2(160, 180));
    return e;
  }
  __extends(_ctor, t);
  return __decorate([ccp_ccclass], _ctor);
}($9Ad_Data_Base.default);
exports.default = def_oppo_Ad_Data;