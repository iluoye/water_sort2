var i;
var n;
var a;
var r;
var s;
var c;
var l;
var def_ListItem;
var u;
n = cc._decorator;
l = n.ccclass;
c = n.property;
i = n.disallowMultiple;
a = n.menu;
s = n.executionOrder;
(u = r = r || {})[u.NONE = 0] = "NONE";
u[u.TOGGLE = 1] = "TOGGLE";
u[u.SWITCH = 2] = "SWITCH";
def_ListItem = function (t) {
  var e;
  e = function () {
    var e;
    (e = null !== t && t.apply(this, arguments) || this).icon = null;
    e.title = null;
    e.selectedMode = r.NONE;
    e.selectedFlag = null;
    e.selectedSpriteFrame = null;
    e._unselectedSpriteFrame = null;
    e.adaptiveSize = false;
    e._selected = false;
    e._eventReg = false;
    return e;
  };
  __extends(e, t);
  Object.defineProperty(e.prototype, "selected", {
    get: function () {
      return this._selected;
    },
    set: function (t) {
      this._selected = t;
      if (this.selectedFlag) {
        switch (this.selectedMode) {
          case r.TOGGLE:
            this.selectedFlag.active = t;
            break;
          case r.SWITCH:
            var e = this.selectedFlag.getComponent(cc.Sprite);
            e && (e.spriteFrame = t ? this.selectedSpriteFrame : this._unselectedSpriteFrame);
        }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "btnCom", {
    get: function () {
      this._btnCom || (this._btnCom = this.node.getComponent(cc.Button));
      return this._btnCom;
    },
    enumerable: false,
    configurable: true
  });
  e.prototype.onLoad = function () {
    var t;
    if (this.selectedMode == r.SWITCH) {
      t = this.selectedFlag.getComponent(cc.Sprite);
      this._unselectedSpriteFrame = t.spriteFrame;
    }
  };
  e.prototype.onDestroy = function () {
    this.node.off(cc.Node.EventType.SIZE_CHANGED, this._onSizeChange, this);
  };
  e.prototype._registerEvent = function () {
    if (!this._eventReg) {
      this.btnCom && 0 < this.list.selectedMode && this.btnCom.clickEvents.unshift(this.createEvt(this, "onClickThis"));
      this.adaptiveSize && this.node.on(cc.Node.EventType.SIZE_CHANGED, this._onSizeChange, this);
      this._eventReg = true;
    }
  };
  e.prototype._onSizeChange = function () {
    this.list._onItemAdaptive(this.node);
  };
  e.prototype.createEvt = function (t, e, o) {
    var i;
    undefined === o && (o = null);
    if (t.isValid) {
      t.comName = t.comName || t.name.match(/\<(.*?)\>/g).pop().replace(/\<|>/g, "");
      (i = new cc.Component.EventHandler()).target = o || t.node;
      i.component = t.comName;
      i.handler = e;
      return i;
    }
  };
  e.prototype.showAni = function (t, e, o) {
    var i;
    var n;
    n = this;
    switch (t) {
      case 0:
        i = cc.tween(n.node).to(.2, {
          scale: .7
        }).by(.3, {
          y: 2 * n.node.height
        });
        break;
      case 1:
        i = cc.tween(n.node).to(.2, {
          scale: .7
        }).by(.3, {
          x: 2 * n.node.width
        });
        break;
      case 2:
        i = cc.tween(n.node).to(.2, {
          scale: .7
        }).by(.3, {
          y: -2 * n.node.height
        });
        break;
      case 3:
        i = cc.tween(n.node).to(.2, {
          scale: .7
        }).by(.3, {
          x: -2 * n.node.width
        });
        break;
      default:
        i = cc.tween(n.node).to(.3, {
          scale: .1
        });
    }
    (e || o) && i.call(function () {
      if (o) {
        n.list._delSingleItem(n.node);
        for (var t = n.list.displayData.length - 1; 0 <= t; t--) {
          if (n.list.displayData[t].id == n.listId) {
            n.list.displayData.splice(t, 1);
            break;
          }
        }
      }
      e();
    });
    i.start();
  };
  e.prototype.onClickThis = function () {
    this.list.selectedId = this.listId;
  };
  __decorate([c({
    type: cc.Sprite
  })], e.prototype, "icon", undefined);
  __decorate([c({
    type: cc.Node
  })], e.prototype, "title", undefined);
  __decorate([c({
    type: cc.Enum(r)
  })], e.prototype, "selectedMode", undefined);
  __decorate([c({
    type: cc.Node,
    visible: function () {
      return this.selectedMode > r.NONE;
    }
  })], e.prototype, "selectedFlag", undefined);
  __decorate([c({
    type: cc.SpriteFrame,
    visible: function () {
      return this.selectedMode == r.SWITCH;
    }
  })], e.prototype, "selectedSpriteFrame", undefined);
  __decorate([c({})], e.prototype, "adaptiveSize", undefined);
  return __decorate([l, i(), a("自定义组件/List Item"), s(-5001)], e);
}(cc.Component);
exports.default = def_ListItem;