var i;
var n;
var def_BaseUI;
var r;
var s;
var c;
i = require("App");
r = (n = cc._decorator).ccclass;
n.property;
s = cc.Component;
c = function () {
  var t;
  (t = null !== s && s.apply(this, arguments) || this)._touchList = {};
  t._grayList = {};
  return t;
};
__extends(c, s);
c.prototype.setGray = function (t, e) {
  var o;
  var i;
  var n;
  var a;
  var r;
  var s;
  s = this;
  i = cc.Material.getBuiltinMaterial(e ? cc.Material.BUILTIN_NAME.GRAY_SPRITE : cc.Material.BUILTIN_NAME.SPRITE);
  if (t instanceof cc.Node) {
    o = t.uuid;
    this._grayList[o] = {
      button: t,
      isGray: e
    };
    (r = t.getComponent(cc.Button)) && (r.interactable = !e);
    (n = t.getComponent(cc.Sprite)) && n.setMaterial(0, i);
    (a = t.getComponent(cc.Label)) && a.setMaterial(0, i);
    t.children.forEach(function (t) {
      s.setGray(t, e);
    });
  }
};
c.prototype.on = function (t, e, o, n) {
  var a;
  var r;
  var s;
  var c;
  var l;
  var p;
  var u;
  var h;
  var d;
  u = this;
  if (t && e) {
    l = (r = n || {}).sound;
    h = undefined === l ? {
      path: "audios/btn_click",
      bundle: "game"
    } : l;
    d = undefined === (p = r.scale) ? 1.1 : p;
    c = t.uuid;
    if (this._touchList[c]) {
      console.warn("重复设置-->", c, t.name);
    } else {
      (a = t.getComponent(cc.Button)) || 1 == d || ((a = t.addComponent(cc.Button)).transition = cc.Button.Transition.SCALE, a.zoomScale = d, a.enableAutoGrayEffect = true), this._grayList[c] && this.setGray(t, this._grayList[c].isGray), s = function (t) {
        u._grayList[c] && u._grayList[c].isGray || t.type == cc.Node.EventType.TOUCH_END && (h && "" != h.path && i.App.sound.playEffect(h.path, h.bundle), e.call(o || u, t), i.App.event.emit("CLICK_END"));
      }, t.on(cc.Node.EventType.TOUCH_END, s), this._touchList[c] = {
        button: t,
        handler: s
      };
    }
  } else {
    cc.error(t ? "handler为空-->" : "button为空");
  }
};
c.prototype.off = function (t) {
  var e;
  var o;
  if (t) {
    this.setGray(t, false);
    e = t.uuid;
    if (this._touchList[e]) {
      o = this._touchList[e].handler, t.off(cc.Node.EventType.TOUCH_END, o), delete this._touchList[e];
    }
  } else {
    cc.error("target 为空");
  }
};
c.prototype.clear = function () {
  for (var t in this._touchList) {
    this.off(this._touchList[t].button);
  }
};
c.prototype.eventOn = function (t, e, o) {
  i.App.event.on(t, e, o);
};
c.prototype.eventOff = function (t, e, o) {
  i.App.event.off(t, e, o);
};
c.prototype.onDestroy = function () {
  this.clear();
};
def_BaseUI = __decorate([r], c);
exports.default = def_BaseUI;