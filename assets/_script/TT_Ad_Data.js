// TikTok Mini Games 广告数据配置
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;

var def_TT_Ad_Data = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;

    // ============ 在这里配置你的 TikTok 广告位 ID ============
    // 请替换为你自己在 TikTok 开发者平台申请的广告位 ID
    e.app_Id = "YOUR_TIKTOK_APP_ID";                    // TikTok 应用 ID
    e.banner_Id = "YOUR_BANNER_AD_UNIT_ID";             // 横幅广告 ID
    e.interstitial_Id = "YOUR_INTERSTITIAL_AD_UNIT_ID"; // 插屏广告 ID
    e.video_Id = "YOUR_REWARDED_VIDEO_AD_UNIT_ID";     // 激励视频广告 ID (必需)
    e.video_Id_Box = "YOUR_BOX_VIDEO_AD_UNIT_ID";       // 宝箱视频广告 ID

    // 原生广告 ID
    e.native_Id = "YOUR_NATIVE_AD_UNIT_ID";
    e.native_Id_Icon = "YOUR_NATIVE_ICON_AD_UNIT_ID";
    e.native_Id_Box = "YOUR_NATIVE_BOX_AD_UNIT_ID";
    e.nativeCustom_Id = "YOUR_NATIVE_CUSTOM_AD_UNIT_ID";
    e.nativeCustom_Id_Result = "YOUR_NATIVE_RESULT_AD_UNIT_ID";
    e.nativeCustom_Id_30s = "YOUR_NATIVE_30S_AD_UNIT_ID";

    e.pkg_Name = "com.yourcompany.yourgame";            // 包名
    e.storage_key = "tiktok_game_data";
    e.Ad_ShowTime = "2024-01-01 00:00:00";             // 广告显示开始时间
    e.Ad_Hei_ShowTime = "2024-01-01 00:00:00";         // 黑广告显示时间
    // ========================================================

    e.Banner_Is_Loaded = false;
    e.Is_NativeCustom_Loaded = false;
    e.isNative = false;
    e.isNative_Icon = false;
    e.Is_Native = false;
    e.Is_Video_Show = false;
    e.Native_Node = null;
    e.Native_Icon_Node = null;
    return e;
  }

  __extends(_ctor, t);
  return __decorate([ccp_ccclass], _ctor);
}($9Ad_Data_Base.default);

exports.default = def_TT_Ad_Data;
