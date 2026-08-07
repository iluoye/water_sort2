var i;
var n;
var a;
var r;
var s;
var def_GuideView;
var l;
var p;
var u;
n = require("App");
l = require("BasePanel");
s = require("EventTypes");
r = require("GameMgr");
i = (a = cc._decorator).ccclass;
a.property;
p = l.default;
u = function () {
  var t;
  (t = null !== p && p.apply(this, arguments) || this).stepList = [];
  t.step = 0;
  return t;
};
__extends(u, p);
u.prototype.onLoad = function () {
  for (var t = 1; t < 10; t++) {
    var e;
    var o;
    var i;
    if (!(i = this.node.getChildByName("step" + t))) {
      break;
    }
    this.stepList.push(i);
    i.active = false;
    if (e = i.getChildByName("hand")) {
      o = e.children[0];
      cc.tween(o).to(.5, {
        position: cc.v3(-15, 15)
      }).to(.5, {
        position: cc.v3(0, 0)
      }).union().repeatForever().start();
    }
  }
};
u.prototype.onEnable = function () {
  var t;
  t = this;
  this.step = 0;
  n.App.event.on(s.default.On_Bottle_Item_Click, this.onBottleItemClick, this);
  n.App.event.on(s.default.On_Guide_Next_Step, this.onGuideNextStep, this);
  this.scheduleOnce(function () {
    t.stepList[0].active = true;
  }, .2);
};
u.prototype.onDisable = function () {
  n.App.event.targetOff(this);
};
u.prototype.onBottleItemClick = function () {
  0 != this.step && 1 != this.step || this.onGuideNextStep();
};
u.prototype.onGuideNextStep = function () {
  this.stepList[this.step].active = false;
  if (this.step < this.stepList.length - 1) {
    this.step++;
    this.stepList[this.step].active = true;
    r.GameMgr.guideStep = this.step;
  }
};
def_GuideView = __decorate([i], u);
exports.default = def_GuideView;