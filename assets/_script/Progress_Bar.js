Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Base = require("Scene_Base");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Progress_Bar = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._sceneName = "Progress_Bar";
    e._Max = 100;
    e._V = 0;
    e._Add_Value = .1;
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    t.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {
    this.init();
  };
  _ctor.prototype.init = function () {
    this._V = 0;
    this._Bar = this._view.Bar;
    this._Slider = this._view.Slider;
    this.init_Pos();
  };
  _ctor.prototype.init_Pos = function () {
    this._Slider.x = .5 * this._Bar.width * -1;
  };
  _ctor.prototype.start_Progress = function (t) {
    undefined === t && (t = .1);
    this.schedule(this.progress_Run, t);
  };
  _ctor.prototype.progress_Run = function () {
    this._V += this._Add_Value;
    this._V >= this._Max && (this._V = this._Max);
    this._Slider.x += this._Add_Value / this._Max * this._Bar.width;
    this._Bar.getComponent(cc.Sprite).fillRange = this._V / this._Max;
    this._V == this._Max && this.unscheduleAllCallbacks();
  };
  _ctor.prototype.reset = function () {
    this.unscheduleAllCallbacks();
    this.init_Pos();
  };
  return __decorate([ccp_ccclass], _ctor);
}($9Scene_Base.default);
exports.default = def_Progress_Bar;