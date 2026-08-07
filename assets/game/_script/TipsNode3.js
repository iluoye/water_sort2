var i;
var n;
var def_TipsNode3;
var r;
var s;
var c;
var l;
i = require("App");
s = (r = cc._decorator).ccclass;
n = r.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).msgLab = null;
  t.tween = null;
  return t;
};
__extends(l, c);
l.prototype.onLoad = function () {
  var t;
  t = this;
  this.tween = cc.tween(this.msgLab.node).call(function () {
    t.msgLab.node.opacity = 255;
    t.msgLab.node.position = cc.v3(0, -50);
  }).to(.6400000000000001, {
    position: cc.v3(0, 0)
  }).to(.96, {
    position: cc.v3(0, 50),
    opacity: 0
  }).call(function () {
    i.App.res.putNodeToPool(t.node);
  });
};
l.prototype.show = function (t) {
  this.msgLab.string = t;
};
l.prototype.onEnable = function () {
  this.playEff();
};
l.prototype.playEff = function () {
  var t;
  var e;
  null != (t = this.tween) && t.stop();
  null != (e = this.tween) && e.start();
};
__decorate([n(cc.Label)], l.prototype, "msgLab", undefined);
def_TipsNode3 = __decorate([s], l);
exports.default = def_TipsNode3;