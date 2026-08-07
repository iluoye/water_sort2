var i;
var n;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
var def_PropItemView;
var _;
var f;
var m;
var y;
var g;
var v;
m = require("App");
r = require("BasePanel");
c = require("GameCtrl");
l = require("GameSetting");
f = require("UserData");
_ = require("GameEnums");
u = require("TrackEnums");
h = require("EventTypes");
a = require("UIHelper");
p = require("EffectMgr");
n = require("GameMgr");
y = (i = cc._decorator).ccclass;
s = i.property;
g = r.default;
v = function () {
  var t;
  (t = null !== g && g.apply(this, arguments) || this).panel = null;
  t.icons = [];
  t.btnVideo = null;
  t.btnNo = null;
  t.tipsLab3 = null;
  t.is_share = false;
  t.tween = null;
  return t;
};
__extends(v, g);
v.prototype.onLoad = function () {
  this.tween = cc.tween(this.btnVideo).to(.5, {
    scale: .94
  }).to(.5, {
    scale: 1
  }).union().repeatForever().start();
};
v.prototype.playIn = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, p.EffectMgr.viewOpenAnim(this.panel, 1)];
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
  c.GameCtrl.gamePause();
  this.updateView();
};
v.prototype.onDisable = function () {
  c.GameCtrl.gameResume();
};
v.prototype.updateView = function () {
  this.tipsLab3.string = "时间不多了\n增加" + Math.floor(l.GameSetting.prop_time_sec / 60) + "分钟游戏时间";
  for (var t = 0; t < this.icons.length; ++t) {
    this.icons[t].active = this._viewData.propType - 1 == t;
  }
  this.is_share = false;
};
v.prototype.onBtnVideoClick = function () {
  var t;
  var e;
  var o;
  var i;
  var r;
  var s;
  var p;
  var d;
  var y;
  var g;
  return __awaiter(this, undefined, undefined, function () {
    var v;
    var b;
    var w;
    return __generator(this, function (A) {
      switch (A.label) {
        case 0:
          v = false;
          if (this.is_share) {
            return [4, m.App.platform.shareForReward({})];
          } else {
            return [3, 2];
          }
        case 1:
          v = A.sent();
          return [3, 4];
        case 2:
          return [4, n.GameMgr.showVideoAd()];
        case 3:
          b = A.sent();
          v = 1 == b;
          A.label = 4;
        case 4:
          if (v) {
            switch (w = this._viewData.propType) {
              case _.PropItemType.Refresh:
                f.UserData.addProp(w, 1, true);
                c.GameCtrl.mode == _.GameMode.Normal && null != (t = m.App.track) && t.trackEvent(this.is_share ? "shr_refresh_" + f.UserData.ptLv : "vd_refresh_" + f.UserData.ptLv);
                _.GameMode.Endless != c.GameCtrl.mode || null != (e = m.App.track) && e.trackEvent(this.is_share ? u.TrackEnums.ed_shr_refresh : u.TrackEnums.ed_vd_refresh);
                break;
              case _.PropItemType.Tips:
                f.UserData.addProp(w, l.GameSetting.ts_num, true);
                c.GameCtrl.mode == _.GameMode.Normal && null != (o = m.App.track) && o.trackEvent(this.is_share ? "shr_tips_" + f.UserData.ptLv : "vd_tips_" + f.UserData.ptLv);
                _.GameMode.Endless != c.GameCtrl.mode || null != (i = m.App.track) && i.trackEvent(this.is_share ? u.TrackEnums.ed_shr_tips : u.TrackEnums.ed_vd_tips);
                break;
              case _.PropItemType.Time:
                c.GameCtrl.onAddTime(l.GameSetting.prop_time_sec);
                c.GameCtrl.mode == _.GameMode.Level && null != (r = m.App.track) && r.trackEvent("cg_vd_addtime_" + f.UserData.cgLv);
                c.GameCtrl.mode == _.GameMode.Normal && null != (s = m.App.track) && s.trackEvent("vd_delay_" + f.UserData.ptLv);
                _.GameMode.Endless != c.GameCtrl.mode || null != (p = m.App.track) && p.trackEvent(u.TrackEnums.ed_vd_delay);
                break;
              case _.PropItemType.Bottle:
                m.App.event.emit(h.default.On_Game_Unlock_Bot);
            }
            c.GameCtrl.mode == _.GameMode.Normal && null != (d = m.App.track) && d.trackEvent("tz_vd_" + f.UserData.ptLv);
            c.GameCtrl.mode == _.GameMode.Level && null != (y = m.App.track) && y.trackEvent("cg_vd_" + f.UserData.cgLv);
            _.GameMode.Endless == c.GameCtrl.mode && null != (g = m.App.track) && g.trackEvent("wj_vd");
            m.App.gui.closeUI(a.UIEnum.PropItemView);
          }
          return [2];
      }
    });
  });
};
v.prototype.onBtnNoClick = function () {
  m.App.gui.closeUI(a.UIEnum.PropItemView);
};
__decorate([s(cc.Node)], v.prototype, "panel", undefined);
__decorate([s([cc.Node])], v.prototype, "icons", undefined);
__decorate([s(cc.Node)], v.prototype, "btnVideo", undefined);
__decorate([s(cc.Node)], v.prototype, "btnNo", undefined);
__decorate([s(cc.Label)], v.prototype, "tipsLab3", undefined);
def_PropItemView = __decorate([y], v);
exports.default = def_PropItemView;