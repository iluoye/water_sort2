Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Data_Base = require("Ad_Data_Base");
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Base = require("Scene_Base");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Ad_Buttons = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "Ad_Buttons";
    e._Arr_Btn_Name = [];
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {
    this.init_Btn();
    this.init_Ad_Button();
    this.init_Show();
  };
  _ctor.prototype.init_Show = function () {};
  _ctor.prototype.init_Ad_Button = function () {
    this._view.yinsi.active = true;
    this._view.kefu.active = $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_APK || $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_APK;
    this._view.gengduo.active = $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_APK;
    this._view.age.active = false;
    this._view.addIcon.active = $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.VIVO_RPK || $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.OPPO_RPK || $9Ad_Mgr.default.Instance.Ad_Platform == $9Ad_Data_Base.AD_PLATFORM.HONOR_RPK;
    this._view.zhuxiao.active = [$9Ad_Data_Base.AD_PLATFORM.HUAWEI_RPK, $9Ad_Data_Base.AD_PLATFORM.HUAWEI_APK].indexOf($9Ad_Mgr.default.Instance.Ad_Platform) >= 0;
    this._view.yinsi.on(cc.Node.EventType.TOUCH_END, this.on_Ad_Btn_Click, this);
    this._view.kefu.on(cc.Node.EventType.TOUCH_END, this.on_Ad_Btn_Click, this);
    this._view.gengduo.on(cc.Node.EventType.TOUCH_END, this.on_Ad_Btn_Click, this);
    this._view.addIcon.on(cc.Node.EventType.TOUCH_END, this.on_Ad_Btn_Click, this);
    this._view.zhuxiao.on(cc.Node.EventType.TOUCH_END, this.on_Ad_Btn_Click, this);
  };
  _ctor.prototype.on_Ad_Btn_Click = function (t) {
    switch (t.target.name) {
      case "yinsi":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.YinSi, this, false);
        break;
      case "kefu":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.KeFu);
        break;
      case "gengduo":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.GengDuo);
        break;
      case "addIcon":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.CreateShortButton);
        break;
      case "zhuxiao":
        $9Ad_Mgr.default.Instance.Show_Ad($9Ad_Data_Base.AD_TYPE.Logout);
    }
  };
  _ctor.prototype.init_Btn = function () {};
  _ctor.prototype.on_Btn_Click = function () {};
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_Ad_Buttons;