var i;
var n;
var a;
var r;
var s;
var exp_GoldNode;
var l;
var p;
var u;
var h;
var d;
exports.GoldNode = undefined;
i = require("App");
u = require("BaseUI");
s = require("UserData");
n = require("EventTypes");
r = require("UIHelper");
p = (l = cc._decorator).ccclass;
a = l.property;
h = u.default;
d = function () {
  var t;
  (t = null !== h && h.apply(this, arguments) || this).numLab = null;
  t.btnAdd = null;
  t.canClick = true;
  return t;
};
__extends(d, h);
d.prototype.onEnable = function () {
  this.updatView();
  this.initEvent();
};
d.prototype.onDisable = function () {
  i.App.event.targetOff(this);
  this.off(this.node);
};
d.prototype.updatView = function () {
  this.numLab.string = "" + s.UserData.gold;
};
d.prototype.initEvent = function () {
  this.canClick && this.on(this.node, this.onBtnAdd, this, {
    scale: 1
  });
  i.App.event.on(n.default.On_Gold_Change, this.onValueUpudate, this);
};
d.prototype.onValueUpudate = function () {
  this.updatView();
};
d.prototype.onBtnAdd = function () {
  var t;
  if (this.canClick) {
    null != (t = i.App.track) && t.trackEvent("shop");
    i.App.gui.openUI(r.UIEnum.ShopView);
  }
};
__decorate([a(cc.Label)], d.prototype, "numLab", undefined);
__decorate([a(cc.Node)], d.prototype, "btnAdd", undefined);
__decorate([a()], d.prototype, "canClick", undefined);
exp_GoldNode = __decorate([p()], d);
exports.GoldNode = exp_GoldNode;