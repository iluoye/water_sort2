Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Event_Mgr = function (t) {
  function _ctor() {
    return t.call(this) || this;
  }
  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instacne", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.emit = function (t, e) {
    var a = new cc.Event.EventCustom(t, true);
    a.setUserData(e);
    n.Instacne._dispatchEvent(a);
  };
  _ctor.on = function (t, e, a, o) {
    n.Instacne._on(t, e, a, o);
  };
  _ctor.prototype._on = function (e, n, a, o) {
    t.prototype.on.call(this, e, n, a, o);
  };
  _ctor.off = function (t, e, a) {
    n.Instacne.off(t, e, a);
  };
  _ctor.prototype._dispatchEvent = function (e) {
    t.prototype.dispatchEvent.call(this, e);
  };
  _ctor.instance = new n();
  return n = __decorate([ccp_ccclass], _ctor);
}(cc.EventTarget);
exports.default = def_Event_Mgr;