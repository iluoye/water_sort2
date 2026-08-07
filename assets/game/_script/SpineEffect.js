var i;
var n;
var a;
var def_SpineEffect;
var s;
var c;
var l;
i = require("App");
s = (n = cc._decorator).ccclass;
a = n.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).body = null;
  t.isAuto = false;
  t.isRemove = false;
  t.animName = "";
  return t;
};
__extends(l, c);
l.prototype.onEnable = function () {
  var t;
  t = this;
  this.isAuto && this.playEff({
    act: this.animName,
    isLoop: !this.isRemove,
    complete: function () {
      t.isRemove && i.App.res.putNodeToPool(t.node);
    }
  });
};
l.prototype.playEff = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  var r;
  var s;
  var c;
  var l;
  var p;
  e = this;
  i = undefined === (c = (p = t || {}).act) ? "" : c;
  n = undefined === (a = p.isLoop) || a;
  s = p.complete;
  o = undefined === s ? null : s;
  l = undefined === (r = p.timeScale) ? 1 : r;
  this.body.setCompleteListener(null);
  n || this.body.setCompleteListener(function () {
    e.body.setCompleteListener(null);
    o && o();
  });
  this.body.timeScale = l = i ? l : 0;
  this.body.setAnimation(0, i, n);
};
__decorate([a(sp.Skeleton)], l.prototype, "body", undefined);
__decorate([a()], l.prototype, "isAuto", undefined);
__decorate([a({
  visible: function () {
    return this.isAuto;
  }
})], l.prototype, "isRemove", undefined);
__decorate([a({
  visible: function () {
    return this.isAuto;
  }
})], l.prototype, "animName", undefined);
def_SpineEffect = __decorate([s], l);
exports.default = def_SpineEffect;