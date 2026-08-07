Object.defineProperty(exports, "__esModule", {
  value: true
});
var def_Btn_Mgr = function () {
  function _ctor() {}
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      null == this.instance && (this.instance = new _ctor());
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.AddEventListener = function (t, e, n, a, o) {
    undefined === o && (o = null);
    t.on(e, function (t) {
      o && (t.data = o);
      n(t, a);
    });
  };
  _ctor.prototype.RemoveEventListener = function (t, e, n, a, o) {
    undefined === o && (o = null);
    t.off(e, function (t) {
      t.data = o;
      n(t, a);
    });
  };
  return _ctor;
}();
exports.default = def_Btn_Mgr;