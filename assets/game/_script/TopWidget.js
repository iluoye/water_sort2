var i;
var n;
var a;
var r;
var def_TopWidget;
var c;
var l;
r = require("App");
i = (a = cc._decorator).ccclass;
n = a.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).offsetY = 0;
  return t;
};
__extends(l, c);
l.prototype.start = function () {
  var t;
  var e;
  var o;
  e = 0;
  o = r.App.platform.getMenuButtonBoundingClientRect();
  if (o) {
    e = o.center;
  }
  e += this.offsetY;
  (t = this.node.position).y = (cc.winSize.height >> 1) - e;
  this.node.position = t;
  console.warn("this.topWidget", e, JSON.stringify(o));
};
__decorate([n], l.prototype, "offsetY", undefined);
def_TopWidget = __decorate([i], l);
exports.default = def_TopWidget;