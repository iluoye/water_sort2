Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Move_Mgr = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e._fun_Touch_Start = null;
    e._fun_Touch_Move = null;
    e._fun_Touch_End = null;
    e._fun_Touch_Cancel = null;
    return e;
  }
  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this._ins;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.On = function (t, e, n, a, o, i) {
    n && t.on(cc.Node.EventType.TOUCH_START, n, e);
    a && t.on(cc.Node.EventType.TOUCH_MOVE, a, e);
    o && t.on(cc.Node.EventType.TOUCH_END, o, e);
    n && t.on(cc.Node.EventType.TOUCH_CANCEL, i, e);
  };
  _ctor.prototype.Off = function (t, e, n, a, o, i) {
    n && t.off(cc.Node.EventType.TOUCH_START, n, e);
    a && t.off(cc.Node.EventType.TOUCH_MOVE, a, e);
    o && t.off(cc.Node.EventType.TOUCH_END, o, e);
    n && t.off(cc.Node.EventType.TOUCH_CANCEL, i, e);
  };
  _ctor.prototype.Off_Touch_EventType = function (t, e, n, a) {
    undefined === n && (n = cc.Node.EventType.TOUCH_START);
    a && t.off(n, a, e);
  };
  _ctor.prototype.Is_Intersect = function (t, e) {
    return cc.Intersection.polygonPolygon(t.getComponent(cc.BoxCollider).world.points, e.getComponent(cc.BoxCollider).world.points);
  };
  _ctor._ins = new n();
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Move_Mgr;