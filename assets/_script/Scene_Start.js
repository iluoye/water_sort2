Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Ad_Mgr = require("Ad_Mgr");
var $9Scene_Base = require("Scene_Base");
var $9Audio_Mgr = require("Audio_Mgr");
var $9My_Data = require("My_Data");
var $9Game_Mgr = require("Game_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Scene_Start = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "Scene_Start";
    e._Arr_Btn_Name = ["btn_Mode_1", "btn_Mode_2", "btn_Mode_3"];
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
    t.prototype.init_Btn.call(this);
  };
  _ctor.prototype.start = function () {
    this.node.zIndex = 666;
    $9Ad_Mgr.default.Instance.Show_My_Ad();
  };
  _ctor.prototype.on_Btn_Click = function (t) {
    $9Audio_Mgr.default.Instance.Play_Effect($9My_Data.default.Instance.Sound.Button);
    t.target.name;
  };
  _ctor.prototype.close = function () {
    $9Game_Mgr.default.Instance.resume();
    this.dispose();
  };
  _ctor.prototype.play_Ani = function () {
    var t = this._view.Ani.getComponent(dragonBones.ArmatureDisplay).armature().animation;
    var e = t.fadeIn("run", 0, 0, 0, "UPPER_BODY_GROUP", dragonBones.AnimationFadeOutMode.SameGroup);
    var n = t.fadeIn("attack", 0, 0, 0, "LOWER_BODY_GROUP", dragonBones.AnimationFadeOutMode.SameGroup);
    e.addBoneMask("身体");
    n.addBoneMask("wuqi15");
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_Scene_Start;