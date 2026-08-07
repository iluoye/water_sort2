var i;
var def_SkinItem;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
var d;
l = require("App");
r = require("BaseUI");
s = require("SkinData");
c = require("GameEnums");
i = require("EventTypes");
u = (p = cc._decorator).ccclass;
a = p.property;
h = r.default;
d = function () {
  var t;
  (t = null !== h && h.apply(this, arguments) || this).iconSp = null;
  t.lock = null;
  t.selectNode = null;
  t._data = null;
  return t;
};
__extends(d, h);
d.prototype.setData = function (t) {
  this.name = "item_" + t.id;
  this._data = t;
};
d.prototype.getData = function () {
  return this._data;
};
d.prototype.onEnable = function () {
  this.on(this.node, this.onClick, this);
  this.setSprite();
};
d.prototype.onDisable = function () {
  this.off(this.node);
};
d.prototype.updateView = function () {
  var t;
  t = null;
  switch (this._data.type) {
    case 1:
      t = s.SkinData.bot_list;
      break;
    case 2:
      t = s.SkinData.theme_list;
      break;
    case 3:
      t = s.SkinData.color_list;
  }
  this.lock.active = !t.includes(this._data.id);
};
d.prototype.setSprite = function () {
  l.App.res.setSprite(this.iconSp, "res/skin/" + this._data.icon, c.BundleType.Game);
};
d.prototype.onClick = function () {
  l.App.event.emit(i.default.On_Item_Selected, this);
};
d.prototype.onSelected = function (t) {
  this.selectNode.active = t;
};
__decorate([a(cc.Sprite)], d.prototype, "iconSp", undefined);
__decorate([a(cc.Node)], d.prototype, "lock", undefined);
__decorate([a(cc.Node)], d.prototype, "selectNode", undefined);
def_SkinItem = __decorate([u], d);
exports.default = def_SkinItem;