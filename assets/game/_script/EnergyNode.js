var exp_EnergyNode;
var n;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
var d;
var _;
exports.EnergyNode = undefined;
c = require("App");
h = require("DateUtil");
l = require("BaseUI");
n = require("GameSetting");
u = require("UserData");
s = require("EventTypes");
a = (p = cc._decorator).ccclass;
r = p.property;
d = l.default;
_ = function () {
  var t;
  (t = null !== d && d.apply(this, arguments) || this).numLab = null;
  t.timeLab = null;
  t.btnAdd = null;
  return t;
};
__extends(_, d);
_.prototype.onEnable = function () {
  this.updatView();
  this.initEvent();
  0 == n.GameSetting.is_use_energy && (this.node.parent = null);
};
_.prototype.onDisable = function () {
  c.App.event.targetOff(this);
  this.off(this.node);
};
_.prototype.updatView = function () {
  var t;
  var e;
  t = u.UserData.energy;
  e = u.UserData.energy_time;
  this.numLab.string = t + "";
  this.timeLab && e <= 0 && (this.timeLab.string = "满");
};
_.prototype.initEvent = function () {
  this.on(this.node, this.onBtnAdd, this, {
    scale: 1
  });
  c.App.event.on(s.default.On_Update_Energy_time, this.onTimeUpudate, this);
  c.App.event.on(s.default.On_Engery_Change, this.onValueUpudate, this);
};
_.prototype.onValueUpudate = function () {
  this.updatView();
};
_.prototype.onTimeUpudate = function (t) {
  var e;
  if (this.timeLab) {
    if (t.isEnd) {
      this.timeLab.string = "满";
    } else {
      e = Math.floor(t.ms / 1e3);
      this.timeLab.string = h.default.secondFormat1(e);
    }
  }
};
_.prototype.onBtnAdd = function () {};
__decorate([r(cc.Label)], _.prototype, "numLab", undefined);
__decorate([r(cc.Label)], _.prototype, "timeLab", undefined);
__decorate([r(cc.Node)], _.prototype, "btnAdd", undefined);
exp_EnergyNode = __decorate([a()], _);
exports.EnergyNode = exp_EnergyNode;