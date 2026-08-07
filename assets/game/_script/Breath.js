var i;
var n;
var a;
var def_Breath;
var s;
var c;
a = (i = cc._decorator).ccclass;
n = i.property;
s = cc.Component;
c = function () {
  var t;
  (t = null !== s && s.apply(this, arguments) || this).time = 1;
  t.mut = 1.1;
  t.auto = false;
  t._scale = 0;
  t._tween = null;
  return t;
};
__extends(c, s);
c.prototype.onLoad = function () {
  this._scale = this.node.scale;
  this._tween = cc.tween(this.node).repeatForever(cc.tween().to(this.time, {
    scale: this._scale * this.mut
  }).to(this.time, {
    scale: this._scale
  }));
};
c.prototype.onEnable = function () {
  this.auto && this.playEff();
};
c.prototype.playEff = function () {
  var t;
  var e;
  this.node.scale = this._scale;
  null != (t = this._tween) && t.stop();
  null != (e = this._tween) && e.start();
};
c.prototype.stopEff = function () {
  var t;
  this.node.scale = this._scale;
  null != (t = this._tween) && t.stop();
};
__decorate([n], c.prototype, "time", undefined);
__decorate([n], c.prototype, "mut", undefined);
__decorate([n()], c.prototype, "auto", undefined);
def_Breath = __decorate([a], c);
exports.default = def_Breath;