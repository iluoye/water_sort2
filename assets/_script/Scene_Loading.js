Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Base = require("Scene_Base");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Scene_Loading = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "Scene_Loading";
    e._N = 0;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {
    this.init_Bar();
    this._N = 100;
    this.show_Bar();
    this.dispose();
    cc.director.loadScene("main");
  };
  _ctor.prototype.init_Bar = function () {
    this._view.bar.getComponent(cc.Sprite).type = cc.Sprite.Type.FILLED;
    this._view.bar.getComponent(cc.Sprite).fillType = cc.Sprite.FillType.HORIZONTAL;
    this._N = 0;
    this.show_Bar();
    this.schedule(this.loading_Bar, .1);
  };
  _ctor.prototype.loading_Bar = function () {
    this._N += 3;
    this._N >= 100 && (this._N = 100);
    this.show_Bar();
  };
  _ctor.prototype.show_Bar = function () {
    this._view.bar.getComponent(cc.Sprite).fillRange = this._N / 100;
  };
  _ctor.prototype.onDestroy = function () {
    this.unscheduleAllCallbacks();
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_Scene_Loading;