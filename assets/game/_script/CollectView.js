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
var def_CollectView;
var _;
var f;
s = require("App");
h = require("List");
n = require("BasePanel");
r = require("GameSetting");
i = require("UIHelper");
l = require("EffectMgr");
a = require("CollectItem");
p = (u = cc._decorator).ccclass;
c = u.property;
_ = n.default;
f = function () {
  var t;
  (t = null !== _ && _.apply(this, arguments) || this).panel = null;
  t.btnClose = null;
  t.list = null;
  return t;
};
__extends(f, _);
f.prototype.playIn = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, l.EffectMgr.viewOpenAnim(this.panel, 1)];
        case 1:
          t.sent();
          _.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
f.prototype.initEvent = function () {
  this.on(this.btnClose, this.onBtnCloseClick, this);
};
f.prototype.onEnable = function () {
  this.updateView();
};
f.prototype.updateView = function () {
  this.list.numItems = r.GameSetting.collect_conf.length;
};
f.prototype.onBtnCloseClick = function () {
  s.App.gui.closeUI(i.UIEnum.CollectView);
};
f.prototype.onItemRender = function (t, e) {
  t.getComponent(a.default).setData(r.GameSetting.collect_conf[e]);
};
__decorate([c(cc.Node)], f.prototype, "panel", undefined);
__decorate([c(cc.Node)], f.prototype, "btnClose", undefined);
__decorate([c(h.default)], f.prototype, "list", undefined);
def_CollectView = __decorate([p], f);
exports.default = def_CollectView;