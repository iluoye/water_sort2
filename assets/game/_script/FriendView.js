var i;
var n;
var a;
var r;
var s;
var def_FriendView;
var l;
var p;
var u;
var h;
var d;
var _;
var f;
var m;
s = require("App");
n = require("List");
i = require("BasePanel");
u = require("NetData");
h = require("EventTypes");
_ = require("UIHelper");
d = require("EffectMgr");
p = require("FriendItem");
r = (a = cc._decorator).ccclass;
l = a.property;
f = i.default;
m = function () {
  var t;
  (t = null !== f && f.apply(this, arguments) || this).panel = null;
  t.btnClose = null;
  t.btnShare = null;
  t.tipsNode = null;
  t.btnTest = null;
  t.listView = null;
  return t;
};
__extends(m, f);
m.prototype.playIn = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, d.EffectMgr.viewOpenAnim(this.panel, 1)];
        case 1:
          t.sent();
          f.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
m.prototype.initEvent = function () {
  this.on(this.btnClose, this.onBtnCloseClick, this);
  this.on(this.btnShare, this.onBtnShareClick, this);
  this.on(this.btnTest, this.onBtnTestClick, this);
  s.App.event.on(h.default.On_Get_Friend_Reward, this.onGetReward, this);
};
m.prototype.onEnable = function () {
  this.updateView();
};
m.prototype.updateView = function () {
  this.btnTest.active = 101 == window.test;
  if (101 == window.opacity) {
    this.btnTest.opacity = 0;
  } else {
    this.btnTest.opacity = 255;
  }
  this.listView.node.active = 0 < u.NetData.inviteList.length;
  this.tipsNode.active = 0 == u.NetData.inviteList.length;
  this.listView.numItems = u.NetData.inviteList.length;
};
m.prototype.onGetReward = function () {};
m.prototype.onItemRender = function (t, e) {
  t.getComponent(p.default).setData(u.NetData.inviteList[e]);
};
m.prototype.onBtnCloseClick = function () {
  s.App.gui.closeUI(_.UIEnum.FriendView);
};
m.prototype.onBtnShareClick = function () {
  s.App.platform.share({});
};
m.prototype.onBtnTestClick = function () {
  u.NetData.initData();
  this.updateView();
};
__decorate([l(cc.Node)], m.prototype, "panel", undefined);
__decorate([l(cc.Node)], m.prototype, "btnClose", undefined);
__decorate([l(cc.Node)], m.prototype, "btnShare", undefined);
__decorate([l(cc.Node)], m.prototype, "tipsNode", undefined);
__decorate([l(cc.Node)], m.prototype, "btnTest", undefined);
__decorate([l(n.default)], m.prototype, "listView", undefined);
def_FriendView = __decorate([r], m);
exports.default = def_FriendView;