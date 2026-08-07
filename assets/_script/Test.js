var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Test = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  __extends(_ctor, t);
  _ctor.prototype.onEnable = function () {
    var t;
    (function (t) {
      t[t.A = 0] = "A";
      t[t.B = 1] = "B";
    })(t || (t = {}));
    console.log("[  ] >", t.A, t.B, t[0]);
  };
  _ctor.prototype.getRenderTexture = function (t, e) {
    if (!cc.isValid(t)) {
      return null;
    }
    e && e instanceof cc.RenderTexture || (e = new cc.RenderTexture());
    var n = Math.floor(t.width);
    var a = Math.floor(t.height);
    e.initWithSize(n, a, cc.RenderTexture.DepthStencilFormat.RB_FMT_D24S8);
    var o = new cc.Node();
    o.parent = t;
    var i = o.addComponent(cc.Camera);
    i.clearFlags = cc.Camera.ClearFlags.COLOR;
    i.backgroundColor = cc.color(0, 0, 0, 0);
    i.zoomRatio = cc.winSize.height / a;
    i.targetTexture = e;
    i.render(t);
    o.destroy();
    return e;
  };
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Test;