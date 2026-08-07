var i;
var def_DiffAct;
var a;
var r;
var s;
var c;
var l;
a = require("App");
i = (r = cc._decorator).ccclass;
s = r.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).body = null;
  t.tween = null;
  return t;
};
__extends(l, c);
l.prototype.onLoad = function () {
  var t;
  t = this;
  this.tween = cc.tween(this.body).call(function () {
    t.body.position = cc.v3(-650, 0);
  }).to(.5, {
    position: cc.v3(0, 0)
  }).delay(1).to(.5, {
    position: cc.v3(650, 0)
  }).call(function () {
    a.App.res.putNodeToPool(t.node);
  });
};
l.prototype.onEnable = function () {
  var t;
  var e;
  null != (t = this.tween) && t.stop();
  null != (e = this.tween) && e.start();
};
__decorate([s(cc.Node)], l.prototype, "body", undefined);
def_DiffAct = __decorate([i], l);
exports.default = def_DiffAct;