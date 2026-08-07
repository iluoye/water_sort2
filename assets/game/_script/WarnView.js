var def_WarnView;
var n;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
l = require("App");
c = require("BasePanel");
s = require("UIHelper");
n = (a = cc._decorator).ccclass;
r = a.property;
p = c.default;
u = function () {
  var t;
  (t = null !== p && p.apply(this, arguments) || this).btnOk = null;
  t.btnNo = null;
  return t;
};
__extends(u, p);
u.prototype.initEvent = function () {
  this.on(this.btnOk, this.onBtnOkClick, this);
  this.on(this.btnNo, this.onBtnCloseClick, this);
};
u.prototype.onBtnOkClick = function () {
  var t;
  null != (t = this._viewData) && t.callback({
    confirm: true
  });
  this.close();
};
u.prototype.onBtnCloseClick = function () {
  this.close();
};
u.prototype.close = function () {
  l.App.gui.closeUI(s.UIEnum.WarnView);
};
__decorate([r(cc.Node)], u.prototype, "btnOk", undefined);
__decorate([r(cc.Node)], u.prototype, "btnNo", undefined);
def_WarnView = __decorate([n], u);
exports.default = def_WarnView;