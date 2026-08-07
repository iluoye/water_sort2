Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Ad_Base = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  _ctor.prototype.init_Ad = function () {};
  _ctor.prototype.Show_Banner = function () {};
  _ctor.prototype.Hide_Banner = function () {};
  _ctor.prototype.Show_Native = function () {};
  _ctor.prototype.Hide_Native = function () {};
  _ctor.prototype.Show_Native_Custom = function () {};
  _ctor.prototype.Hide_Native_Custom = function () {};
  _ctor.prototype.Show_Native_Icon = function () {};
  _ctor.prototype.Hide_Native_Icon = function () {};
  _ctor.prototype.Show_Interstitial = function () {};
  _ctor.prototype.Hide_Interstitial = function () {};
  _ctor.prototype.create_RewardedVideo = function () {};
  _ctor.prototype.Show_Video = function (t, e) {
    var n = [];
    for (var a = 2; a < arguments.length; a++) {
      n[a - 2] = arguments[a];
    }
  };
  _ctor.prototype.Hide_Video = function () {};
  _ctor.prototype.create_ShortcutButton = function () {};
  _ctor.prototype.show_Toast = function () {};
  _ctor.prototype.on_Accelerometer = function () {};
  _ctor.prototype.off_Accelerometer = function () {};
  _ctor.prototype.on_Compass = function () {};
  _ctor.prototype.off_Compass = function () {};
  _ctor.prototype.get_SysInfo = function () {};
  _ctor.prototype.get_Area = function () {
    return new Promise(function () {});
  };
  _ctor.prototype.get_Net_Swt = function () {};
  _ctor.prototype.create_Video = function () {};
  _ctor.prototype.Login = function () {};
  _ctor.prototype.Exit_Application = function () {};
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Ad_Base;