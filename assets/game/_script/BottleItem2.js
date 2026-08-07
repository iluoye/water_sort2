var i;
var def_BottleItem2;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
r = require("ArrayUtil");
l = require("BaseUI");
a = require("GameCtrl");
i = require("GameEnums");
c = (s = cc._decorator).ccclass;
p = s.property;
u = l.default;
h = function () {
  var t;
  (t = null !== u && u.apply(this, arguments) || this).waters = [];
  t.colorList = [];
  t.gai = null;
  t.isReady = false;
  return t;
};
__extends(h, u);
h.prototype.getColors = function () {
  return this.colorList;
};
h.prototype.onEnable = function () {
  this.gai && (this.gai.active = a.GameCtrl.mode == i.GameMode.Level);
};
h.prototype.clear = function () {
  u.prototype.clear.call(this);
  this.colorList.length = 0;
  this.showWaterItems();
};
h.prototype.setData = function (t) {
  r.default.clone(t, this.colorList);
  this.initWaterColor();
  this.isReady = true;
};
h.prototype.initWaterColor = function () {
  var t = this;
  for (var e = 0; e < this.colorList.length; e++) {
    !function (e) {
      var o;
      o = a.GameCtrl.getColor(t.colorList[e]);
      t.waters[e].children.forEach(function (t) {
        if ("top" != t.name) {
          t.color = o[0];
        } else {
          t.color = o[1];
        }
      });
    }(e);
  }
  this.showWaterItems();
};
h.prototype.moveTo = function (t, e) {
  var o;
  o = this;
  return new Promise(function (i) {
    var n;
    o.isReady = false;
    if (!e) {
      n = t.sub(o.node.position).mag();
      e = n / 1500;
    }
    cc.tween(o.node).to(e, {
      position: t
    }).call(function () {
      i();
      o.isReady = true;
    }).start();
  });
};
h.prototype.showWaterItems = function () {
  for (var t = 0; t < 4; t++) {
    this.waters[t].active = t < this.colorList.length;
  }
};
__decorate([p([cc.Node])], h.prototype, "waters", undefined);
__decorate([p(cc.Node)], h.prototype, "gai", undefined);
def_BottleItem2 = __decorate([c], h);
exports.default = def_BottleItem2;