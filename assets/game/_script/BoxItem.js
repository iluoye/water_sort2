var i;
var n;
var a;
var r;
var s;
var def_BoxItem;
var l;
var p;
var u;
var h;
var d;
r = require("App");
n = require("BaseUI");
i = require("GameEnums");
a = require("EventTypes");
u = require("ResUtils");
s = (l = cc._decorator).ccclass;
p = l.property;
h = n.default;
d = function () {
  var t;
  (t = null !== h && h.apply(this, arguments) || this).closeSp = null;
  t.open1Sp = null;
  t.open2Sp = null;
  t.content = null;
  t.shadow = null;
  t.lockSp = null;
  t._isLock = false;
  t.basePos = cc.v3();
  t.shadowPos = cc.v3();
  t.bottle = null;
  t.isReady = false;
  t.isOccupied = false;
  t._color = i.ColorType.None;
  return t;
};
__extends(d, h);
d.prototype.onLoad = function () {
  this.basePos.x = this.node.position.x;
  this.basePos.y = this.node.position.y;
  this.shadowPos.x = this.shadow.position.x;
  this.shadowPos.y = this.shadow.position.y;
};
Object.defineProperty(d.prototype, "isLock", {
  get: function () {
    return this._isLock;
  },
  enumerable: false,
  configurable: true
});
d.prototype.setColor = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          this._color = t;
          this.node.scale = 1;
          this.isOccupied = false;
          this.close();
          return [4, r.App.res.setSprite(this.closeSp, "res/game/box/" + t + "-1", i.BundleType.Game)];
        case 1:
          e.sent();
          return [4, r.App.res.setSprite(this.open1Sp, "res/game/box/" + t + "-2", i.BundleType.Game)];
        case 2:
          e.sent();
          return [4, r.App.res.setSprite(this.open2Sp, "res/game/box/" + t + "-3", i.BundleType.Game)];
        case 3:
          e.sent();
          if (this.bottle) {
            r.App.res.putNodeToPool(this.bottle);
            this.bottle = null;
          }
          return [2];
      }
    });
  });
};
d.prototype.setStatus = function (t) {
  this._isLock = t;
  this.close();
  if (t) {
    this.lockSp.opacity = 255;
    r.App.res.setSprite(this.closeSp, "res/game/box/0-1", i.BundleType.Game);
  } else {
    this.lockSp.opacity = 0;
  }
  0 != this.basePos.x && 0 != this.basePos.y && (this.node.position = this.basePos);
  0 != this.shadowPos.x && 0 != this.shadowPos.y && (this.shadow.position = this.shadowPos);
};
d.prototype.getColor = function () {
  return this._color;
};
d.prototype.onEnable = function () {
  this.close();
  this.on(this.node, this.onBoxClick, this);
};
d.prototype.onDisable = function () {
  this.off(this.node);
};
d.prototype.onBoxClick = function () {
  this.isLock && r.App.event.emit(a.default.On_Box_Click, this);
};
d.prototype.addBottle = function (t) {
  var e;
  e = this;
  return new Promise(function (o) {
    var n;
    var a;
    if (t) {
      e.bottle = t;
      r.App.sound.playEffect(u.ResUtils.Audios.bag, i.BundleType.Game);
      n = t.convertToWorldSpaceAR(cc.v3());
      a = e.content.convertToNodeSpaceAR(n);
      t.position = cc.v3(a.x, a.y);
      t.parent = e.content;
      cc.tween(t).to(.15, {
        position: cc.v3(0, 70)
      }).delay(.2).call(function () {
        o();
      }).start();
    } else {
      o();
    }
  });
};
d.prototype.open = function () {
  this.closeSp.node.opacity = 0;
  this.open1Sp.node.opacity = 255;
  this.open2Sp.node.opacity = 255;
};
d.prototype.close = function () {
  this.closeSp.node.opacity = 255;
  this.open1Sp.node.opacity = 0;
  this.open2Sp.node.opacity = 0;
};
d.prototype.boxOut = function () {
  var t;
  t = this;
  return new Promise(function (e) {
    t.isReady = false;
    cc.tween(t.node).to(.3, {
      position: cc.v3(t.node.position.x, 1060)
    }).call(function () {
      if (t.bottle) {
        r.App.res.putNodeToPool(t.bottle);
        t.bottle = null;
      }
      e();
    }).start();
    cc.tween(t.shadow).to(.3, {
      position: cc.v3(t.shadowPos.x + 837, t.shadowPos.y + 530)
    }).start();
  });
};
d.prototype.boxIn = function () {
  var t;
  t = this;
  return new Promise(function (e) {
    t.shadow.position = cc.v3(t.shadowPos.x + 837, t.shadowPos.y + 530);
    cc.tween(t.node).to(.3, {
      position: cc.v3(t.basePos.x, t.basePos.y)
    }).call(function () {
      t.isReady = true;
      e();
    }).start();
    cc.tween(t.shadow).to(.3, {
      position: cc.v3(t.shadowPos.x, t.shadowPos.y)
    }).start();
  });
};
__decorate([p(cc.Sprite)], d.prototype, "closeSp", undefined);
__decorate([p(cc.Sprite)], d.prototype, "open1Sp", undefined);
__decorate([p(cc.Sprite)], d.prototype, "open2Sp", undefined);
__decorate([p(cc.Node)], d.prototype, "content", undefined);
__decorate([p(cc.Node)], d.prototype, "shadow", undefined);
__decorate([p(cc.Node)], d.prototype, "lockSp", undefined);
def_BoxItem = __decorate([s], d);
exports.default = def_BoxItem;