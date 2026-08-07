var i;
var n;
var a;
var r;
var def_SkinPage;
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
d = require("App");
l = require("BaseUI");
_ = require("SkinData");
n = require("UserData");
f = require("EventTypes");
r = require("UIHelper");
a = require("EffectMgr");
i = require("GameMgr");
u = require("SkinItem");
p = (h = cc._decorator).ccclass;
c = h.property;
m = l.default;
y = function () {
  var t;
  (t = null !== m && m.apply(this, arguments) || this).list = null;
  t.itemPre = null;
  t.btnGet = null;
  t.btnUse = null;
  t.btnGold = null;
  t.using = null;
  t.lockLab = null;
  t.nameLab = null;
  t.goldLab = null;
  t._data = null;
  t.items = [];
  t.curr_item = null;
  return t;
};
__extends(y, m);
y.prototype.setData = function (t) {
  this._data = t;
};
y.prototype.onEnable = function () {
  0 == this.items.length && this.initItems();
  this.updateItems();
  d.App.event.on(f.default.On_Item_Selected, this.onSelected, this);
  d.App.event.on(f.default.On_Change_Skin, this.updateItems, this);
  this.on(this.btnGet, this.onBtnGetClick, this);
  this.on(this.btnUse, this.onBtnUseClick, this);
  this.on(this.btnGold, this.onBtnGoldClick, this);
  this.list.scrollToTop(0);
};
y.prototype.onDisable = function () {
  var t;
  d.App.event.targetOff(this);
  null != (t = this.curr_item) && t.onSelected(false);
  this.curr_item = null;
  this.clear();
};
y.prototype.updateItems = function () {
  for (var t = 0; t < this.items.length; t++) {
    var e;
    var o;
    (e = this.items[t]).updateView();
    !this.curr_item && (1 == (o = e.getData()).type && o.id == _.SkinData.bot_skin || 2 == o.type && o.id == _.SkinData.theme_skin || 3 == o.type && o.id == _.SkinData.color_skin) && this.onSelected(e);
  }
};
y.prototype.initItems = function () {
  var t;
  for (var e = 0; e < this._data.length; e++) {
    if (0 == e) {
      this.onItemRender(this.itemPre, e);
    } else {
      t = cc.instantiate(this.itemPre);
      this.onItemRender(t, e);
      t.parent = this.list.content;
    }
  }
};
y.prototype.onItemRender = function (t, e) {
  var o;
  var i;
  i = this._data[e];
  (o = t.getComponent(u.default)).setData(i);
  this.items.push(o);
  o.onSelected(false);
  (1 == i.type && i.id == _.SkinData.bot_skin || 2 == i.type && i.id == _.SkinData.theme_skin || 3 == i.type && i.id == _.SkinData.color_skin) && this.onSelected(o);
};
y.prototype.onBtnGoldClick = function () {
  var t;
  t = this.curr_item.getData();
  if (n.UserData.useGold(t.gold_num)) {
    a.EffectMgr.showTips("购买成功");
    _.SkinData.unlockSkin(t.type, t.id);
    this.updateItems();
    this.onSelected(this.curr_item);
  } else {
    a.EffectMgr.showTips("金币不足");
    d.App.gui.openUI(r.UIEnum.ShopView);
  }
};
y.prototype.onBtnGetClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    var t;
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          return [4, i.GameMgr.showVideoAd()];
        case 1:
          if (1 == e.sent()) {
            t = this.curr_item.getData();
            n.UserData.addSkinVideoNum(t.type, t.id);
            if (n.UserData.getSkinVideoNum(t.type, t.id) >= t.video_num) {
              _.SkinData.unlockSkin(t.type, t.id), this.updateItems();
            }
            this.onSelected(this.curr_item);
          }
          return [2];
      }
    });
  });
};
y.prototype.onBtnUseClick = function () {
  var t;
  t = this.curr_item.getData();
  _.SkinData.usingSkin(t.type, t.id);
  this.updateItems();
  this.onSelected(this.curr_item);
};
y.prototype.onSelected = function (t) {
  var e;
  var o;
  var i;
  var a;
  this.curr_item && this.curr_item.onSelected(false);
  this.curr_item = t;
  this.curr_item.onSelected(true);
  i = t.getData();
  this.nameLab.string = i.name;
  this.goldLab.string = i.gold_num.toString();
  e = n.UserData.getSkinVideoNum(i.type, i.id);
  this.lockLab.string = "(" + e + "/" + i.video_num + ")";
  o = 0;
  a = null;
  switch (i.type) {
    case 1:
      o = _.SkinData.bot_skin;
      a = _.SkinData.bot_list;
      break;
    case 2:
      o = _.SkinData.theme_skin;
      a = _.SkinData.theme_list;
      break;
    case 3:
      o = _.SkinData.color_skin;
      a = _.SkinData.color_list;
  }
  this.btnUse.active = i.id != o && -1 != a.indexOf(i.id);
  this.btnGet.active = i.id != o && -1 == a.indexOf(i.id) && 0 < i.video_num;
  this.btnGold.active = i.id != o && -1 == a.indexOf(i.id) && 0 == i.video_num && 0 < i.gold_num;
  this.using.active = i.id == o;
};
__decorate([c(cc.ScrollView)], y.prototype, "list", undefined);
__decorate([c(cc.Node)], y.prototype, "itemPre", undefined);
__decorate([c(cc.Node)], y.prototype, "btnGet", undefined);
__decorate([c(cc.Node)], y.prototype, "btnUse", undefined);
__decorate([c(cc.Node)], y.prototype, "btnGold", undefined);
__decorate([c(cc.Node)], y.prototype, "using", undefined);
__decorate([c(cc.Label)], y.prototype, "lockLab", undefined);
__decorate([c(cc.Label)], y.prototype, "nameLab", undefined);
__decorate([c(cc.Label)], y.prototype, "goldLab", undefined);
def_SkinPage = __decorate([p], y);
exports.default = def_SkinPage;