var i;
var n;
var a;
var def_Cover;
var s;
var c;
n = (a = cc._decorator).ccclass;
i = a.property;
s = cc.Component;
c = function () {
  var t;
  (t = null !== s && s.apply(this, arguments) || this).anim = null;
  return t;
};
__extends(c, s);
c.prototype.playEff = function () {
  var t;
  t = this;
  return new Promise(function (e) {
    t.anim.setCurrentTime(0);
    t.anim.on("finished", function () {
      e();
    }, t);
    t.anim.play("gai1");
  });
};
__decorate([i(cc.Animation)], c.prototype, "anim", undefined);
def_Cover = __decorate([n], c);
exports.default = def_Cover;