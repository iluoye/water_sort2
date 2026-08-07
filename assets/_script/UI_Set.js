Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Base = require("Scene_Base");
var $9Common_Data = require("Common_Data");
var $9Audio_Mgr = require("Audio_Mgr");
var $9My_Data = require("My_Data");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_UI_Set = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "UI_Set";
    e._Arr_Btn_Name = ["bg", "mask", "btn_Sound", "btn_BGM", "btn_YinSi", "btn_KeFu", "btn_GengDuo"];
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {
    this.node.zIndex = 666;
    this.init_Btn();
    $9Ad_Mgr.default.Instance.Show_My_Ad();
  };
  _ctor.prototype.init_Btn = function () {
    this._view.btn_KeFu.active = $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_APK || $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_APK;
    this._view.btn_GengDuo.active = $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_APK;
    this._view.btn_Sound.children[1].active = $9Audio_Mgr.default.Instance._Sound_Switch == $9Common_Data.SWITCH.OFF;
    this._view.btn_BGM.children[1].active = $9Audio_Mgr.default.Instance._BGM_Switch == $9Common_Data.SWITCH.OFF;
    t.prototype.init_Btn.call(this);
  };
  _ctor.prototype.on_Btn_Click = function (t) {
    $9Audio_Mgr.default.Instance.Play_Effect($9My_Data.default.Instance.Sound.Button);
    switch (t.target.name) {
      case "btn_Sound":
        if ($9Audio_Mgr.default.Instance._Sound_Switch == $9Common_Data.SWITCH.OFF) {
          $9Audio_Mgr.default.Instance._Sound_Switch = $9Common_Data.SWITCH.ON;
        } else {
          $9Audio_Mgr.default.Instance._Sound_Switch = $9Common_Data.SWITCH.OFF;
        }
        this._view.btn_Sound.children[1].active = $9Audio_Mgr.default.Instance._Sound_Switch == $9Common_Data.SWITCH.OFF;
        if ($9Audio_Mgr.default.Instance._Sound_Switch == $9Common_Data.SWITCH.OFF) {
          $9Audio_Mgr.default.Instance.Pause_Effect();
        } else {
          $9Audio_Mgr.default.Instance.Resume_Effect();
        }
        break;
      case "btn_BGM":
        if ($9Audio_Mgr.default.Instance._BGM_Switch == $9Common_Data.SWITCH.OFF) {
          $9Audio_Mgr.default.Instance._BGM_Switch = $9Common_Data.SWITCH.ON;
        } else {
          $9Audio_Mgr.default.Instance._BGM_Switch = $9Common_Data.SWITCH.OFF;
        }
        this._view.btn_BGM.children[1].active = $9Audio_Mgr.default.Instance._BGM_Switch == $9Common_Data.SWITCH.OFF;
        if ($9Audio_Mgr.default.Instance._BGM_Switch == $9Common_Data.SWITCH.OFF) {
          $9Audio_Mgr.default.Instance.Pause_Music();
        } else {
          $9Audio_Mgr.default.Instance.Resume_Music();
        }
        break;
      case "btn_YinSi":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.YinSi, this, false);
        break;
      case "btn_KeFu":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.KeFu);
        break;
      case "btn_GengDuo":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.GengDuo);
        break;
      case "bg":
      case "mask":
        this.dispose();
    }
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_UI_Set;