var def_SkinView;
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
r = require("App");
u = require("BasePanel");
n = require("ConfData");
d = require("SkinData");
l = require("UIHelper");
p = require("EffectMgr");
a = require("SkinPage");
h = (s = cc._decorator).ccclass;
c = s.property;
_ = u.default;
f = function () {
  var t;
  (t = null !== _ && _.apply(this, arguments) || this).panel = null;
  t.skinPages = [];
  t.btnBot = null;
  t.btnTheme = null;
  t.btnClose = null;
  t.btnColor = null;
  t.btnAll = null;
  return t;
};
__extends(f, _);
f.prototype.onLoad = function () {
  this.skinPages[0].setData(n.ConfData.skinConf.getBottleList());
  this.skinPages[1].setData(n.ConfData.skinConf.getThemeList());
  this.skinPages[2].setData(n.ConfData.skinConf.getColorList());
};
f.prototype.playIn = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, p.EffectMgr.viewOpenAnim(this.panel, 1)];
        case 1:
          t.sent();
          _.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
f.prototype.initEvent = function () {
  this.on(this.btnBot, this.onBtnBotClick, this);
  this.on(this.btnTheme, this.onBtnThemeClick, this);
  this.on(this.btnColor, this.onBtnColorClick, this);
  this.on(this.btnClose, this.onBtnCloseClick, this);
  this.on(this.btnAll, this.onBtnAllClick, this);
};
f.prototype.onEnable = function () {
  this.updateView();
};
f.prototype.updateView = function () {
  this.btnAll.active = 101 == window.test;
  if (101 == window.opacity) {
    this.btnAll.opacity = 0;
  } else {
    this.btnAll.opacity = 255;
  }
  this.setPage(1);
};
f.prototype.setPage = function (t) {
  for (var e = 0; e < this.skinPages.length; e++) {
    this.skinPages[e].node.active = e === t;
  }
};
f.prototype.onBtnCloseClick = function () {
  r.App.gui.closeUI(l.UIEnum.SkinView);
};
f.prototype.onBtnBotClick = function () {
  this.setPage(0);
};
f.prototype.onBtnThemeClick = function () {
  this.setPage(1);
};
f.prototype.onBtnColorClick = function () {
  this.setPage(2);
};
f.prototype.onBtnAllClick = function () {
  d.SkinData.unlockAll();
};
__decorate([c(cc.Node)], f.prototype, "panel", undefined);
__decorate([c([a.default])], f.prototype, "skinPages", undefined);
__decorate([c(cc.Node)], f.prototype, "btnBot", undefined);
__decorate([c(cc.Node)], f.prototype, "btnTheme", undefined);
__decorate([c(cc.Node)], f.prototype, "btnClose", undefined);
__decorate([c(cc.Node)], f.prototype, "btnColor", undefined);
__decorate([c(cc.Node)], f.prototype, "btnAll", undefined);
def_SkinView = __decorate([h], f);
exports.default = def_SkinView;