Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Draw_Mgr = function () {
  function _ctor() {}
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this._ins;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.draw_Dotted_Line = function (t, e, n) {
    var a = t.getComponent(cc.Graphics);
    a.clear();
    a.strokeColor = cc.color(255, 0, 0, 255);
    var o = n.sub(e);
    var i = o.mag();
    var _ = o.normalize().mul(20);
    var s = true;
    for (var c = e.clone(); i > 20;) {
      if (s) {
        a.moveTo(c.x, c.y);
        c.addSelf(_);
        a.lineTo(c.x, c.y);
        a.stroke();
      } else {
        c.addSelf(_);
      }
      s = !s;
      i -= 20;
    }
    if (s) {
      a.moveTo(c.x, c.y);
      a.lineTo(n.x, n.y);
      a.stroke();
    }
  };
  _ctor._ins = new e();
  return __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Draw_Mgr;