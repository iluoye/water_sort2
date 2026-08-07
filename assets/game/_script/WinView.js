var def_WinView;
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
var g;
var v;
h = require("App");
m = require("BasePanel");
y = require("GameCtrl");
l = require("GameSetting");
f = require("UserData");
u = require("GameEnums");
c = require("EventTypes");
n = require("UIHelper");
s = require("EffectMgr");
a = require("GameMgr");
p = require("ResUtils");
r = (d = cc._decorator).ccclass;
_ = d.property;
g = m.default;
v = function () {
  var t;
  (t = null !== g && g.apply(this, arguments) || this).panel = null;
  t.title = null;
  t.btnNext = null;
  t.btnShare = null;
  t.btnDouble = null;
  t.doubleLab = null;
  t.goldLab = null;
  t.arrow = null;
  t.cd = null;
  t.light = null;
  t.iconSp = null;
  t.pzSpf = null;
  t.nameLab = null;
  t.isPause = false;
  t.time = 0;
  t.time_max = .6;
  t.dir = 1;
  t.rate = 1;
  t.rateArr = [2, 3, 5, 3, 2];
  return t;
};
__extends(v, g);
v.prototype.onEnable = function () {
  this.updateView();
  h.App.sound.playEffect(p.ResUtils.Audios.win, u.BundleType.Game);
  a.GameMgr.showInterstitialAd();
};
v.prototype.updateView = function () {
  var t;
  var e;
  this.isPause = false;
  this.time = Math.random() * this.time_max;
  this.dir = 1;
  if (y.GameCtrl.mode == u.GameMode.Level && 0 < (t = f.UserData.getNewCollectID())) {
    e = l.GameSetting.collect_conf[t - 1];
    this.nameLab.string = "恭喜获得" + e.name;
    this.nameLab.node.active = true;
    this.iconSp.node.angle = 10;
    f.UserData.addCollect(t);
    h.App.res.setSprite(this.iconSp, "res/collect/" + e.icon, u.BundleType.Game);
  } else {
    this.nameLab.node.active = false;
    this.iconSp.node.angle = 0;
    this.iconSp.spriteFrame = this.pzSpf;
  }
};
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
  this.on(this.btnNext, this.onBtnNextClick, this);
  this.on(this.btnShare, this.onBtnShareClick, this);
  this.on(this.btnDouble, this.onBtnDoubleClick, this);
};
v.prototype.update = function (t) {
  var e;
  --this.light.angle;
  if (!this.isPause) {
    if (this.time >= this.time_max) {
      this.dir = -1;
    } else {
      this.time <= 0 && (this.dir = 1);
    }
    this.time += this.dir * t;
    e = this.time / this.time_max * 640 - 320;
    this.arrow.position = cc.v3(e, 45);
    this.udpateGold();
  }
};
v.prototype.udpateGold = function () {
  var t;
  t = cc.misc.clampf(Math.floor(this.time / this.time_max * this.rateArr.length), 0, this.rateArr.length - 1);
  this.rate = this.rateArr[t];
  this.goldLab.string = l.GameSetting.pass_gold.toString();
  this.doubleLab.string = (l.GameSetting.pass_gold * this.rate).toString();
};
v.prototype.getGold = function () {
  var t;
  var e;
  t = cc.misc.clampf(Math.floor(this.time / this.time_max * this.rateArr.length), 0, this.rateArr.length - 1);
  this.rate = this.rateArr[t];
  e = Math.floor(l.GameSetting.pass_gold * this.rate);
  f.UserData.addGold(e);
};
v.prototype.onBtnNextClick = function () {
  this.isPause = true;
  h.App.gui.isLock(true);
  f.UserData.addGold(l.GameSetting.pass_gold);
  this.scheduleOnce(function () {
    h.App.gui.isLock(false);
    h.App.gui.closeUI(n.UIEnum.WinView);
    h.App.event.emit(c.default.On_Next_Level);
  }, .5);
};
v.prototype.onBtnDoubleClick = function () {
  var t;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          this.isPause = true;
          return [4, a.GameMgr.showVideoAd()];
        case 1:
          if (1 == e.sent()) {
            h.App.gui.isLock(true);
            this.getGold();
            null != (t = h.App.track) && t.trackEvent("cg_gold_vd_" + (f.UserData.cgLv - 1));
            this.scheduleOnce(function () {
              h.App.gui.isLock(false);
              h.App.gui.closeUI(n.UIEnum.WinView);
              h.App.event.emit(c.default.On_Next_Level);
            }, .5);
          } else {
            this.isPause = false;
          }
          return [2];
      }
    });
  });
};
v.prototype.onBtnShareClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      h.App.platform.share({});
      return [2];
    });
  });
};
__decorate([_(cc.Node)], v.prototype, "panel", undefined);
__decorate([_(cc.Node)], v.prototype, "title", undefined);
__decorate([_(cc.Node)], v.prototype, "btnNext", undefined);
__decorate([_(cc.Node)], v.prototype, "btnShare", undefined);
__decorate([_(cc.Node)], v.prototype, "btnDouble", undefined);
__decorate([_(cc.Label)], v.prototype, "doubleLab", undefined);
__decorate([_(cc.Label)], v.prototype, "goldLab", undefined);
__decorate([_(cc.Node)], v.prototype, "arrow", undefined);
__decorate([_(cc.Node)], v.prototype, "cd", undefined);
__decorate([_(cc.Node)], v.prototype, "light", undefined);
__decorate([_(cc.Sprite)], v.prototype, "iconSp", undefined);
__decorate([_(cc.SpriteFrame)], v.prototype, "pzSpf", undefined);
__decorate([_(cc.Label)], v.prototype, "nameLab", undefined);
def_WinView = __decorate([r], v);
exports.default = def_WinView;