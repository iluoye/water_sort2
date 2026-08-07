Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Base = require("Scene_Base");
var $9Audio_Mgr = require("Audio_Mgr");
var $9Scene_Mgr = require("Scene_Mgr");
var $9Scene_Data = require("Scene_Data");
var $9My_Data = require("My_Data");
var $9Game_Mgr = require("Game_Mgr");
var $9UI_Mgr = require("UI_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_UI_Pause = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "UI_Pause";
    e._Arr_Btn_Name = ["btn_Main", "btn_Continue", "btn_PlayAgain", "bg", "mask"];
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
    $9Ad_Mgr.default.Instance.Show_My_Ad(false);
  };
  _ctor.prototype.start = function () {
    this.node.zIndex = 666;
    this.init_Btn();
    this.show();
  };
  _ctor.prototype.show = function () {
    $9UI_Mgr.default.Instance.Node_To_Height(this._view.bg, this._view.Layer_Buttons, function () {
      $9Game_Mgr.default.Instance.pause();
    });
  };
  _ctor.prototype.init_Btn = function () {
    t.prototype.init_Btn.call(this);
  };
  _ctor.prototype.on_Btn_Click = function (t) {
    $9Audio_Mgr.default.Instance.Play_Effect($9My_Data.default.Instance.Sound.Button);
    switch (t.target.name) {
      case "btn_Main":
        this.close();
        $9Scene_Mgr.default.Instance.Show_Scene($9Scene_Data.default.SCENE._Start);
        break;
      case "btn_Continue":
      case "bg":
      case "mask":
      case "btn_PlayAgain":
        this.close();
    }
  };
  _ctor.prototype.close = function () {
    $9Game_Mgr.default.Instance.resume();
    this.dispose();
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_UI_Pause;