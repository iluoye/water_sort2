var i;
var def_YoYo;
var a;
var r;
var s;
var c;
var l;
i = require("MathUtil");
r = (a = cc._decorator).ccclass;
s = a.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).body = null;
  return t;
};
__extends(l, c);
l.prototype.onLoad = function () {
  var t;
  t = cc.v3();
  i.default.v3Copy(this.body.position, t);
  cc.tween(this.body).sequence(cc.tween().to(.3, {
    position: cc.v3(t.x + 15, t.y - 15)
  }), cc.tween().to(.3, {
    position: cc.v3(t.x, t.y)
  })).repeatForever().start();
};
__decorate([s(cc.Node)], l.prototype, "body", undefined);
def_YoYo = __decorate([r], l);
exports.default = def_YoYo;