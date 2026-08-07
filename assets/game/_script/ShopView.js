var i;
var n;
var a;
var r;
var def_ShopView;
var c;
var l;
var p;
var u;
var h;
var d;
var _;
a = require("App");
n = require("BasePanel");
p = require("GameSetting");
u = require("UserData");
i = require("UIHelper");
r = require("GameMgr");
c = (l = cc._decorator).ccclass;
h = l.property;
d = n.default;
_ = function () {
  var t;
  (t = null !== d && d.apply(this, arguments) || this).btnGet = null;
  t.btnClose = null;
  t.goldLab = null;
  return t;
};
__extends(_, d);
_.prototype.onEnable = function () {
  this.goldLab.string = p.GameSetting.shop_gold + "金币";
};
_.prototype.initEvent = function () {
  this.on(this.btnGet, this.onBtnGetClick, this);
  this.on(this.btnClose, this.onBtnCloseClick, this);
};
_.prototype.onBtnGetClick = function () {
  var t;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          return [4, r.GameMgr.showVideoAd()];
        case 1:
          if (1 == e.sent()) {
            u.UserData.addGold(p.GameSetting.shop_gold);
            null != (t = a.App.track) && t.trackEvent("shop_gold");
          }
          return [2];
      }
    });
  });
};
_.prototype.onBtnCloseClick = function () {
  a.App.gui.closeUI(i.UIEnum.ShopView);
};
__decorate([h(cc.Node)], _.prototype, "btnGet", undefined);
__decorate([h(cc.Node)], _.prototype, "btnClose", undefined);
__decorate([h(cc.Label)], _.prototype, "goldLab", undefined);
def_ShopView = __decorate([c], _);
exports.default = def_ShopView;