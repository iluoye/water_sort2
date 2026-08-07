var i;
var n;
var def_SubContextView;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
exports.SubRankType = undefined;
u = require("UserData");
n = require("BaseUI");
l = cc._decorator;
i = l.ccclass;
s = l.property;
c = l.menu;
p = l.requireComponent;
(h = r = exports.SubRankType || (exports.SubRankType = {}))[h.pass = 0] = "pass";
h[h.friend = 1] = "friend";
h[h.over = 2] = "over";
h[h.orient = 3] = "orient";
def_SubContextView = function (t) {
  var e;
  var o;
  e = function () {
    var e;
    (e = null !== t && t.apply(this, arguments) || this).type = r.orient;
    e.strongRender = false;
    return e;
  };
  __extends(e, t);
  (o = e).prototype.onLoad = function () {
    if (cc.sys.platform == cc.sys.WECHAT_GAME) {
      this.openDataContext = wx.getOpenDataContext();
      this.texture = new cc.Texture2D();
      this.sprite = this.node.getComponent(cc.Sprite);
      this.sprite.spriteFrame = new cc.SpriteFrame(this.texture);
      o.SubComponentArr.push(this);
      this.strongRender = true;
    }
  };
  e.prototype.onEnable = function () {
    var t;
    t = this;
    if (cc.sys.platform == cc.sys.WECHAT_GAME) {
      for (var e = o.SubComponentArr.length - 1; 0 <= e; e--) {
        var i;
        if ((i = o.SubComponentArr[e]).type !== this.type) {
          i.unscheduleAllCallbacks();
          if (cc.isValid(i.node)) {
            i.enabled = false;
          } else {
            o.SubComponentArr.splice(e, 1);
          }
        }
      }
      this.updateSubContextViewport();
      this.postMessage({
        key: "show"
      });
      this.postMessage({
        key: "update",
        value: u.UserData.ptScore + ""
      });
      console.log("[ SubContextView ] >");
      this.weakRender();
      this.on(this.node, function (e) {
        cc.sys.platform == cc.sys.WECHAT_GAME && t.openDataContext.postMessage({
          key: "touch",
          value: t.node.convertToNodeSpaceAR(e.getLocation())
        });
      }, this);
    }
  };
  e.prototype.postMessage = function (t) {
    if (cc.sys.platform == cc.sys.WECHAT_GAME) {
      this.openDataContext.postMessage(t);
      this.weakRender();
    }
  };
  e.prototype.onDisable = function () {
    this.clear();
    cc.sys.platform == cc.sys.WECHAT_GAME && this.openDataContext.postMessage({
      event: "hide"
    });
  };
  e.prototype.onDestroy = function () {
    for (var t = o.SubComponentArr.length - 1; 0 <= t; t--) {
      if (o.SubComponentArr[t] == this) {
        o.SubComponentArr.splice(t, 1);
        break;
      }
    }
  };
  e.prototype.updateSubContextViewport = function () {
    var t;
    var e;
    var o;
    this.openDataContext.canvas.width = this.node.width;
    this.openDataContext.canvas.height = this.node.height;
    t = this.node.getBoundingBoxToWorld();
    e = cc.view.getScaleX();
    o = cc.view.getScaleY();
    this.openDataContext.postMessage({
      key: "viewport",
      value: {
        x: t.x * e + cc.view.getViewportRect().x,
        y: t.y * o + cc.view.getViewportRect().y,
        width: t.width * e,
        height: t.height * o
      }
    });
  };
  e.prototype.weakRender = function () {
    var t;
    t = this;
    this.unscheduleAllCallbacks();
    this.schedule(function () {
      t.render();
    }, .05, 20);
  };
  e.prototype.render = function () {
    this.texture.initWithElement(this.openDataContext.canvas);
    this.sprite.spriteFrame.setTexture(this.texture);
  };
  e.prototype.update = function () {
    cc.sys.platform == cc.sys.WECHAT_GAME && this.strongRender && this.render();
  };
  e.SubComponentArr = [];
  __decorate([s({
    type: cc.Enum(r)
  })], e.prototype, "type", undefined);
  return o = __decorate([i, p(cc.Sprite), c("子域组件")], e);
}(n.default);
exports.default = def_SubContextView;