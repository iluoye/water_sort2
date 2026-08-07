var def_SignInItem;
var n;
var a;
var r;
var s;
var c;
var l;
var p;
c = require("App");
r = require("GameEnums");
n = (a = cc._decorator).ccclass;
s = a.property;
l = cc.Component;
p = function () {
  var t;
  (t = null !== l && l.apply(this, arguments) || this).iconSp = null;
  t.lockNode = null;
  t.infoLabel = null;
  return t;
};
__extends(p, l);
p.prototype.setData = function (t) {
  switch (t.type) {
    case 1:
      c.App.res.setSprite(this.iconSp, "res/ui/panel/dl_icon", r.BundleType.Game);
      this.infoLabel.string = "打乱道具 +" + t.value;
      break;
    case 2:
      c.App.res.setSprite(this.iconSp, "res/ui/panel/ts_icon", r.BundleType.Game);
      this.infoLabel.string = "提示道具 +" + t.value;
      break;
    case 3:
      c.App.res.setSprite(this.iconSp, "res/ui/panel/sj_icon", r.BundleType.Game);
      this.infoLabel.string = "加时道具 +" + t.value;
      break;
    case 4:
      c.App.res.setSprite(this.iconSp, "res/ui/panel/tl_icon", r.BundleType.Game);
      this.infoLabel.string = "体力 +" + t.value;
      break;
    case 5:
      this.infoLabel.string = "";
      break;
    case 6:
      c.App.res.setSprite(this.iconSp, "res/ui/panel/lx_icon", r.BundleType.Game);
      this.infoLabel.string = "连消道具 +" + t.value;
  }
};
p.prototype.setStatus = function (t) {
  this.lockNode.active = 1 == t;
};
__decorate([s(cc.Sprite)], p.prototype, "iconSp", undefined);
__decorate([s(cc.Node)], p.prototype, "lockNode", undefined);
__decorate([s(cc.Label)], p.prototype, "infoLabel", undefined);
def_SignInItem = __decorate([n], p);
exports.default = def_SignInItem;