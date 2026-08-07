var def_TipsNode;
var n;
var a;
var r;
var s;
var c;
var l;
s = require("App");
a = (n = cc._decorator).ccclass;
r = n.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).msgLab = null;
  t.layout = null;
  t.tween = null;
  return t;
};
__extends(l, c);
l.prototype.onLoad = function () {
  var t;
  t = this;
  this.tween = cc.tween(this.layout.node).call(function () {
    t.layout.node.opacity = 0;
    t.layout.node.position = cc.v3(0, 0);
  }).delay(.05).call(function () {
    t.layout.updateLayout();
    t.layout.node.opacity = 255;
  }).to(.6400000000000001, {
    position: cc.v3(0, 150)
  }).to(.96, {
    position: cc.v3(0, 250),
    opacity: 0
  }).call(function () {
    s.App.res.putNodeToPool(t.node);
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
__decorate([r(cc.Label)], l.prototype, "msgLab", undefined);
__decorate([r(cc.Layout)], l.prototype, "layout", undefined);
def_TipsNode = __decorate([a], l);
exports.default = def_TipsNode;