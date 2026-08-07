var i;
var n;
var def_Rotate;
var r;
var s;
var c;
i = (r = cc._decorator).ccclass;
n = r.property;
s = cc.Component;
c = function () {
  var t;
  (t = null !== s && s.apply(this, arguments) || this).body = null;
  t.angle = -1;
  t.play_sec = 0;
  return t;
};
__extends(c, s);
c.prototype.update = function (t) {
  if (0 < this.play_sec && (this.play_sec -= t, this.play_sec <= 0)) {
    this.node.active = false;
  } else {
    this.body.angle += this.angle;
  }
};
__decorate([n(cc.Node)], c.prototype, "body", undefined);
__decorate([n()], c.prototype, "angle", undefined);
def_Rotate = __decorate([i], c);
exports.default = def_Rotate;