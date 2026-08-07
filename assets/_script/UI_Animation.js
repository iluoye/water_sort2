Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Base = require("Scene_Base");
var $9Animation_Mgr = require("Animation_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_UI_Animation = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "UI_Animation";
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {};
  _ctor.prototype.show_Ani = function (t, e, n, a) {
    var i = this;
    undefined === e && (e = 1);
    undefined === n && (n = 0);
    if (1 != e) {
      var _;
      for (var s = 0; s < e; s++) {
        (_ = new cc.Node()).addComponent(dragonBones.ArmatureDisplay);
        this._view.All_Ani.addChild(_);
        _.position = cc.v3(0, 0);
        $9Animation_Mgr.default.Instance.Get_Ani_Dragon(_, t.name);
        $9Animation_Mgr.default.Instance.Play_Ani_Dragon(_, t.ani_name, n, function () {
          _.active = false;
          a && a();
        });
      }
      this.scheduleOnce(this.remove, 1);
    } else {
      $9Animation_Mgr.default.Instance.Get_Ani_Dragon(this._view.Ani, t.name);
      $9Animation_Mgr.default.Instance.Play_Ani_Dragon(this._view.Ani, t.ani_name, n, function () {
        i.remove();
        a && a();
      });
    }
  };
  _ctor.prototype.remove = function () {
    this._view.All_Ani.removeAllChildren();
    this.node.active = false;
    this.dispose();
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_UI_Animation;