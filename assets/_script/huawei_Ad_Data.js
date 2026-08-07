Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_huawei_Ad_Data = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.app_Id = "113011295";
    e.banner_Id = "testw6vs28auh3";
    e.native_Id = "testu7m3hc4gvm";
    e.native_Id_Result = "";
    e.nativeCustom_Id = "";
    e.video_Id = "u2k89ub7vq";
    e.storage_key = "huawei_KuangBiaoBaDanZai_GongZaiPaoKu";
    e.storage_data = "huawei_data";
    e.Ad_ShowTime = "2025-01-01 19:00:00";
    e.pos_Native_Id = "";
    e.Is_Banner_Loaded = false;
    e.Is_NativeCustom_Loaded = false;
    e.Is_Native = false;
    e.Is_Video_Show = false;
    e.Native_Node = null;
    e.Native_Width = 650;
    e.Native_Height = 400;
    return e;
  }
  __extends(_ctor, t);
  return __decorate([ccp_ccclass], _ctor);
}($9Ad_Data_Base.default);
exports.default = def_huawei_Ad_Data;