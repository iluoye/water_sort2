Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
cc__decorator.ccclass;
cc__decorator.property;
var def_XiaoMi_Ad_Native_Style = function (t) {
  function _ctor(e, n) {
    var a = t.call(this) || this;
    a._img_size = {
      width: 0,
      height: 0
    };
    a._is_ShowMask = false;
    a._pos = e;
    n && (a._img_size = {
      width: n.x,
      height: n.y
    });
    return a;
  }
  __extends(_ctor, t);
  return _ctor;
}(cc.Component);
exports.default = def_XiaoMi_Ad_Native_Style;