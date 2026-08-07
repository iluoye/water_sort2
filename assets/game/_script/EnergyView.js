var def_EnergyView;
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
var f;
var m;
var y;
a = require("App");
c = require("BasePanel");
n = require("GameCtrl");
h = require("GameSetting");
r = require("UserData");
p = require("TrackEnums");
f = require("UIHelper");
_ = require("EffectMgr");
s = require("GameMgr");
l = (u = cc._decorator).ccclass;
d = u.property;
m = c.default;
y = function () {
  var t;
  (t = null !== m && m.apply(this, arguments) || this).panel = null;
  t.btnVideo = null;
  t.btnGold = null;
  t.btnNo = null;
  t.goldLab = null;
  return t;
};
__extends(y, m);
y.prototype.playIn = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, _.EffectMgr.viewOpenAnim(this.panel, 1)];
        case 1:
          t.sent();
          m.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
y.prototype.initEvent = function () {
  this.on(this.btnVideo, this.onBtnVideoClick, this);
  this.on(this.btnNo, this.onBtnNoClick, this);
  this.on(this.btnGold, this.onBtnGoldClick, this);
};
y.prototype.onEnable = function () {
  var t;
  var e;
  n.GameCtrl.gamePause();
  e = h.GameSetting.energy_conf.default_value - r.UserData.energy;
  t = h.GameSetting.energy_conf.use_gold * e;
  this.goldLab.string = t.toString();
};
y.prototype.onDisable = function () {
  n.GameCtrl.gameResume();
};
y.prototype.onBtnGoldClick = function () {
  var t;
  var e;
  var o;
  o = h.GameSetting.energy_conf.default_value - r.UserData.energy;
  t = h.GameSetting.energy_conf.use_gold * o;
  if (r.UserData.useGold(t)) {
    r.UserData.addEnergy(o);
    a.App.gui.closeUI(f.UIEnum.EnergyView);
    null != (e = this._viewData) && e.callback && this._viewData.callback(true);
  } else {
    a.App.gui.openUI(f.UIEnum.ShopView);
  }
};
y.prototype.onBtnVideoClick = function () {
  var t;
  var e;
  var o;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (i) {
      switch (i.label) {
        case 0:
          return [4, s.GameMgr.showVideoAd()];
        case 1:
          1 == i.sent() && (null != (t = a.App.track) && t.trackEvent(p.TrackEnums.recovery), r.UserData.addEnergy(h.GameSetting.energy_conf.default_value - r.UserData.energy), a.App.gui.closeUI(f.UIEnum.EnergyView), null != (e = a.App.track) && e.trackEvent("recovery"), null != (o = this._viewData)) && o.callback && this._viewData.callback(true);
          return [2];
      }
    });
  });
};
y.prototype.onBtnNoClick = function () {
  var t;
  a.App.gui.closeUI(f.UIEnum.EnergyView);
  null != (t = this._viewData) && t.callback && this._viewData.callback(false);
};
__decorate([d(cc.Node)], y.prototype, "panel", undefined);
__decorate([d(cc.Node)], y.prototype, "btnVideo", undefined);
__decorate([d(cc.Node)], y.prototype, "btnGold", undefined);
__decorate([d(cc.Node)], y.prototype, "btnNo", undefined);
__decorate([d(cc.Label)], y.prototype, "goldLab", undefined);
def_EnergyView = __decorate([l], y);
exports.default = def_EnergyView;