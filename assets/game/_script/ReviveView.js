var i;
var n;
var a;
var r;
var s;
var c;
var l;
var def_ReviveView;
var u;
var h;
var d;
var _;
var f;
var m;
var y;
var g;
var v;
var K;
m = require("App");
f = require("BasePanel");
r = require("GameCtrl");
i = require("GameSetting");
n = require("UserData");
h = require("GameEnums");
a = require("TrackEnums");
d = require("EventTypes");
y = require("UIHelper");
s = require("EffectMgr");
_ = require("GameMgr");
K = require("GameStrings");
l = (c = cc._decorator).ccclass;
u = c.property;
g = f.default;
v = function () {
  var t;
  (t = null !== g && g.apply(this, arguments) || this).panel = null;
  t.timeNode = null;
  t.stepNode = null;
  t.btnVideo = null;
  t.btnNo = null;
  t.tipsLab5 = null;
  t.tipsLab6 = null;
  return t;
};
__extends(v, g);
v.prototype.playIn = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, s.EffectMgr.viewOpenAnim(this.panel, 1)];
        case 1:
          t.sent();
          g.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
v.prototype.initEvent = function () {
  this.on(this.btnVideo, this.onBtnVideoClick, this);
  this.on(this.btnNo, this.onBtnNoClick, this);
};
v.prototype.onEnable = function () {
  this.updateView();
};
v.prototype.onDisable = function () {
  r.GameCtrl.gameResume();
};
v.prototype.updateView = function () {
  this.timeNode.active = 1 == this._viewData.type;
  this.stepNode.active = 2 == this._viewData.type;
  var minutes = Math.floor(i.GameSetting.revive_sec / 60);
  var steps = i.GameSetting.revive_step;
  this.tipsLab5.string = K.default.get("add_time", { 0: minutes }).replace("\\n", "\n");
  this.tipsLab6.string = K.default.get("add_steps", { 0: steps });
};
v.prototype.onBtnVideoClick = function () {
  var t;
  var e;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, _.GameMgr.showVideoAd()];
        case 1:
          if (1 == o.sent()) {
            r.GameCtrl.mode == h.GameMode.Normal && null != (t = m.App.track) && t.trackEvent(1 == this._viewData.type ? "vd_time_" + n.UserData.ptLv : "vd_step_" + n.UserData.ptLv);
            r.GameCtrl.mode == h.GameMode.Endless && null != (e = m.App.track) && e.trackEvent(1 == this._viewData.type ? a.TrackEnums.ed_vd_time : a.TrackEnums.ed_vd_step);
            m.App.gui.closeUI(y.UIEnum.ReviveView);
            m.App.event.emit(d.default.On_Game_Revive, {
              isRevive: true,
              type: this._viewData.type
            });
          }
          return [2];
      }
    });
  });
};
v.prototype.onBtnNoClick = function () {
  m.App.gui.closeUI(y.UIEnum.ReviveView);
  m.App.event.emit(d.default.On_Game_Revive, {
    isRevive: false
  });
};
__decorate([u(cc.Node)], v.prototype, "panel", undefined);
__decorate([u(cc.Node)], v.prototype, "timeNode", undefined);
__decorate([u(cc.Node)], v.prototype, "stepNode", undefined);
__decorate([u(cc.Node)], v.prototype, "btnVideo", undefined);
__decorate([u(cc.Node)], v.prototype, "btnNo", undefined);
__decorate([u(cc.Label)], v.prototype, "tipsLab5", undefined);
__decorate([u(cc.Label)], v.prototype, "tipsLab6", undefined);
def_ReviveView = __decorate([l], v);
exports.default = def_ReviveView;