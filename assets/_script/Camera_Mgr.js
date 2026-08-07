Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CAMERA_TYPE = undefined;
var a;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
(function (t) {
  t.MAIN = "Main";
  t.UI = "UI";
  t.GAME = "Game";
  t.PRODUCT = "Product";
})(a = exports.CAMERA_TYPE || (exports.CAMERA_TYPE = {}));
var def_Camera_Mgr = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Camera", {
    get: function () {
      return {
        Main_Camera: this._Main_Camera,
        UI_Camera: this._UI_Camera,
        Game_Camera: this._Game_Camera,
        Product_Camera: this._Product_Camera
      };
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.init = function () {
    n.Instance.set_Camera_ZoomRatio(a.GAME, 1);
    n.Instance.set_Camera_ZoomRatio(a.MAIN, 1);
    n.Instance.set_Camera_ZoomRatio(a.UI, 1);
    n.Instance.set_Camera_ZoomRatio(a.PRODUCT, 1);
    n.Instance.set_Camera_Position(a.GAME);
    n.Instance.set_Camera_Position(a.MAIN);
    n.Instance.set_Camera_Position(a.UI);
    n.Instance.set_Camera_Position(a.PRODUCT);
  };
  _ctor.prototype.get_Camera = function (t) {
    undefined === t && (t = a.MAIN);
    return this["_" + t + "_Camera"];
  };
  _ctor.prototype.get_Camera_Position = function (t) {
    undefined === t && (t = a.MAIN);
    return this.get_Camera(t).node.position;
  };
  _ctor.prototype.get_Camera_ZoomRatio = function (t) {
    undefined === t && (t = a.MAIN);
    return this.get_Camera(t).zoomRatio;
  };
  _ctor.prototype.set_Camera_Position = function (t, e) {
    undefined === t && (t = a.MAIN);
    undefined === e && (e = cc.v3(0, 0));
    this.get_Camera(t).node.position = e;
  };
  _ctor.prototype.set_Camera_ZoomRatio = function (t, e) {
    undefined === t && (t = a.MAIN);
    undefined === e && (e = 1);
    this.get_Camera(t).zoomRatio = e;
  };
  _ctor.prototype.ConvertScreenToWorldPoint = function (t, e) {
    undefined === t && (t = a.MAIN);
    this.get_Camera(t).getScreenToWorldPoint(e, e);
  };
  _ctor.prototype.ConvertWorldToScreenPoint = function (t, e) {
    undefined === t && (t = a.MAIN);
    this.get_Camera(t).getWorldToScreenPoint(e, e);
  };
  _ctor.instance = new n();
  return n = __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Camera_Mgr;