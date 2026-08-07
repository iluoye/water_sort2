var i;
var def_FriendItem;
var a;
var r;
var s;
var c;
var l;
var p;
i = require("App");
a = require("BaseUI");
r = (c = cc._decorator).ccclass;
s = c.property;
l = a.default;
p = function () {
  var t;
  (t = null !== l && l.apply(this, arguments) || this).nameLab = null;
  t.ipLab = null;
  t.valueLab = null;
  t.head = null;
  t.kg_2 = null;
  t.btnGet = null;
  t.hasGet = null;
  t.defHead = null;
  t._data = null;
  return t;
};
__extends(p, l);
p.prototype.onEnable = function () {
  this.on(this.btnGet, this.onBtnGetClick, this);
};
p.prototype.onDisable = function () {
  this.off(this.btnGet);
};
p.prototype.setData = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    var e;
    var o;
    return __generator(this, function (n) {
      switch (n.label) {
        case 0:
          this._data = t;
          console.log("[ 好友 ] >", this._data, t.nickname, t.avatarurl);
          this.nameLab.string = t.nickname || "游客" + t.uid;
          this.valueLab.string = "第" + t.p_level + "层";
          this.ipLab.string = "IP:" + (t.ip_city || "未知");
          this.head.spriteFrame = null;
          this.updateView();
          if (t.avatarurl) {
            return [4, i.App.res.loadRemote(t.avatarurl, {
              ext: ".png"
            })];
          } else {
            return [3, 2];
          }
        case 1:
          e = n.sent();
          if (t && t.avatarurl == this._data.avatarurl && e) {
            (o = new cc.SpriteFrame()).setTexture(e);
            this.head.spriteFrame = o;
          } else {
            i.App.res.idleAsset(e);
          }
          return [3, 3];
        case 2:
          this.head.spriteFrame = this.defHead;
          n.label = 3;
        case 3:
          return [2];
      }
    });
  });
};
p.prototype.updateView = function () {};
p.prototype.onBtnGetClick = function () {};
__decorate([s(cc.Label)], p.prototype, "nameLab", undefined);
__decorate([s(cc.Label)], p.prototype, "ipLab", undefined);
__decorate([s(cc.Label)], p.prototype, "valueLab", undefined);
__decorate([s(cc.Sprite)], p.prototype, "head", undefined);
__decorate([s(cc.Node)], p.prototype, "kg_2", undefined);
__decorate([s(cc.Node)], p.prototype, "btnGet", undefined);
__decorate([s(cc.Node)], p.prototype, "hasGet", undefined);
__decorate([s(cc.SpriteFrame)], p.prototype, "defHead", undefined);
def_FriendItem = __decorate([r], p);
exports.default = def_FriendItem;