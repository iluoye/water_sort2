var i;
var n;
var def_FailView;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
var d;
var _;
var f;
var m;
var y;
r = require("App");
s = require("BasePanel");
p = require("GameCtrl");
f = require("GameEnums");
l = require("EventTypes");
h = require("UIHelper");
_ = require("EffectMgr");
i = require("GameMgr");
c = require("ResUtils");
n = (d = cc._decorator).ccclass;
u = d.property;
m = s.default;
y = function () {
  var t;
  (t = null !== m && m.apply(this, arguments) || this).panel = null;
  t.btnAgain = null;
  t.btnHome = null;
  t.light = null;
  return t;
};
__extends(y, m);
y.prototype.onEnable = function () {
  r.App.sound.playEffect(c.ResUtils.Audios.fail, f.BundleType.Game);
  i.GameMgr.showInterstitialAd();
};
y.prototype.initEvent = function () {
  this.on(this.btnAgain, this.onBtnAgainClick, this);
  this.on(this.btnHome, this.onBtnHomeClick, this);
};
y.prototype.playIn = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, _.EffectMgr.viewOpenAnim(this.panel, 1.7)];
        case 1:
          t.sent();
          m.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
y.prototype.update = function () {
  this.light.active && --this.light.angle;
};
y.prototype.onBtnAgainClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      r.App.gui.closeUI(h.UIEnum.FailView);
      r.App.event.emit(l.default.On_Game_Replay);
      return [2];
    });
  });
};
y.prototype.onBtnHomeClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, r.App.gui.openUI(h.UIEnum.HomeView)];
        case 1:
          t.sent();
          p.GameCtrl.removeGame();
          r.App.gui.closeUI(h.UIEnum.FailView);
          return [2];
      }
    });
  });
};
__decorate([u(cc.Node)], y.prototype, "panel", undefined);
__decorate([u(cc.Node)], y.prototype, "btnAgain", undefined);
__decorate([u(cc.Node)], y.prototype, "btnHome", undefined);
__decorate([u(cc.Node)], y.prototype, "light", undefined);
def_FailView = __decorate([n], y);
exports.default = def_FailView;