var i;
var def_SignInView;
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
a = require("App");
r = require("DateUtil");
f = require("BasePanel");
p = require("GameSetting");
l = require("UserData");
d = require("TrackEnums");
c = require("UIHelper");
u = require("EffectMgr");
s = require("GameMgr");
i = require("SignInItem");
h = (m = cc._decorator).ccclass;
_ = m.property;
y = f.default;
g = function () {
  var t;
  (t = null !== y && y.apply(this, arguments) || this).panel = null;
  t.btnOne = null;
  t.btnTwo = null;
  t.btnClose = null;
  t.itemParent = null;
  t._itemList = [];
  t.currVo = null;
  return t;
};
__extends(g, y);
g.prototype.initUI = function () {
  for (var t = 0; t < this.itemParent.childrenCount; t++) {
    var e;
    e = this.itemParent.children[t].getComponent(i.default);
    this._itemList.push(e);
    e.setData(p.GameSetting.signIn_conf[t]);
  }
};
g.prototype.onEnable = function () {
  this.updateView();
};
g.prototype.onDisable = function () {};
g.prototype.updateView = function () {
  var t;
  var e;
  e = r.default.compare(l.UserData.sign_date, Date.now());
  this.btnOne.active = !e;
  this.btnTwo.active = !e;
  t = l.UserData.sign_num % 7;
  e || (this.currVo = p.GameSetting.signIn_conf[t]);
  0 == t && e && (t = 7);
  for (var o = 0; o < 7; o++) {
    this._itemList[o].setStatus(o < t ? 1 : 0);
  }
};
g.prototype.playIn = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, u.EffectMgr.viewOpenAnim(this.panel, 1)];
        case 1:
          t.sent();
          y.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
g.prototype.initEvent = function () {
  this.on(this.btnOne, this.onBtnOneClick, this);
  this.on(this.btnTwo, this.onBtnTwoClick, this);
  this.on(this.btnClose, this.onBtnCloseClick, this);
};
g.prototype.onBtnOneClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      l.UserData.signIn(this.currVo, 1);
      this.updateView();
      return [2];
    });
  });
};
g.prototype.onBtnTwoClick = function () {
  var t;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          return [4, s.GameMgr.showVideoAd()];
        case 1:
          if (1 == e.sent()) {
            null != (t = a.App.track) && t.trackEvent(d.TrackEnums.daily_sign);
            l.UserData.signIn(this.currVo, 2);
            this.updateView();
          }
          return [2];
      }
    });
  });
};
g.prototype.onBtnCloseClick = function () {
  a.App.gui.closeUI(c.UIEnum.SignInView);
};
__decorate([_(cc.Node)], g.prototype, "panel", undefined);
__decorate([_(cc.Node)], g.prototype, "btnOne", undefined);
__decorate([_(cc.Node)], g.prototype, "btnTwo", undefined);
__decorate([_(cc.Node)], g.prototype, "btnClose", undefined);
__decorate([_(cc.Node)], g.prototype, "itemParent", undefined);
def_SignInView = __decorate([h], g);
exports.default = def_SignInView;