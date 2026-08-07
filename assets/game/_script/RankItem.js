var def_RankItem;
var n;
var a;
var r;
var s;
var c;
var l;
s = require("App");
n = (r = cc._decorator).ccclass;
a = r.property;
c = cc.Component;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).orderSp = null;
  t.orderLab = null;
  t.nameLab = null;
  t.valueLab = null;
  t.head = null;
  t.orderSpf = [];
  t.defHead = null;
  return t;
};
__extends(l, c);
l.prototype.setData = function (t, e) {
  return __awaiter(this, undefined, undefined, function () {
    var o;
    var i;
    var n;
    return __generator(this, function (a) {
      switch (a.label) {
        case 0:
          if (e) {
            return this.nameLab.string = e.nickname.substring(0, 6), this.valueLab.string = e.val + "分", t < 3 ? (this.orderSp.spriteFrame = this.orderSpf[t], this.orderLab.string = "", this.orderSp.node.active = true) : (this.orderSp.node.active = false, this.orderLab.string = 9999 < t ? Math.floor(t / 1e4) + "w+" : t + 1 + ""), this.head.spriteFrame = null, e.headimgurl ? (o = e.headimgurl, [4, s.App.res.loadRemote(o, {
              ext: ".png"
            })]) : [3, 2];
          } else {
            return [2];
          }
        case 1:
          i = a.sent();
          if (e && e.headimgurl == o && i) {
            (n = new cc.SpriteFrame()).setTexture(i);
            this.head.spriteFrame = n;
          }
          return [3, 3];
        case 2:
          this.head.spriteFrame = this.defHead;
          a.label = 3;
        case 3:
          return [2];
      }
    });
  });
};
__decorate([a(cc.Sprite)], l.prototype, "orderSp", undefined);
__decorate([a(cc.Label)], l.prototype, "orderLab", undefined);
__decorate([a(cc.Label)], l.prototype, "nameLab", undefined);
__decorate([a(cc.Label)], l.prototype, "valueLab", undefined);
__decorate([a(cc.Sprite)], l.prototype, "head", undefined);
__decorate([a([cc.SpriteFrame])], l.prototype, "orderSpf", undefined);
__decorate([a(cc.SpriteFrame)], l.prototype, "defHead", undefined);
def_RankItem = __decorate([n], l);
exports.default = def_RankItem;