var i;
var exp_UIMgr;
var a;
var r;
var s;
var c;
var l;
var $9Ad_Mgrdefault = require("Ad_Mgr").default;
exports.UIMgr = exports.LayerEnum = undefined;
i = require("EventTypes");
s = require("App");
a = require("BasePanel");
(l = r = exports.LayerEnum || (exports.LayerEnum = {}))[l.GAME_LAYER = 0] = "GAME_LAYER";
l[l.VIEW_LAYER = 1] = "VIEW_LAYER";
l[l.TOP_LAYER = 2] = "TOP_LAYER";
l[l.TIPS_LAYER = 3] = "TIPS_LAYER";
l[l.LOCK_LAYER = 4] = "LOCK_LAYER";
l[l.MAX_LAYER = 5] = "MAX_LAYER";
(c = function () {
  this.canvas = null;
  this.layers = new Map();
  this.viewList = {};
  this.uiList = {};
  this.loadingUI = {};
  if (c._instance) {
    console.error("UIMgr 已实例化");
  } else {
    (c._instance = this).setup();
  }
}).prototype.setup = function () {
  this.canvas = cc.find("Canvas");
  var t = r.MAX_LAYER;
  for (var e = 0; e < t; ++e) {
    var o;
    var i;
    (i = new cc.Node()).width = this.canvas.width;
    i.height = this.canvas.height;
    (o = i.addComponent(cc.Widget)).isAlignBottom = true;
    o.isAlignTop = true;
    o.isAlignLeft = true;
    o.isAlignRight = true;
    o.left = 0;
    o.right = 0;
    o.top = 0;
    o.bottom = 0;
    i.parent = this.canvas;
    o.updateAlignment();
    if (e == r.LOCK_LAYER) {
      i.addComponent(cc.BlockInputEvents);
      i.active = false;
    }
    this.layers.set(e, i);
  }
  cc.log("canvas:" + this.canvas.childrenCount);
};
c.prototype.register = function (t) {
  var e;
  var o;
  var i;
  var n;
  var a;
  a = t.id;
  n = t.url;
  o = t.bundle;
  e = t.layer;
  i = t.destroy;
  if (!this.viewList[a] && n) {
    this.viewList[a] = {
      url: n,
      layer: undefined === e ? 0 : e,
      destroy: undefined === i || i,
      bundle: undefined === o ? "" : o
    };
  } else {
    console.warn(this.viewList[a] ? "ui已注册:" + a : " 注册url为空:" + a);
  }
};
c.prototype.find = function (t) {
  return this.viewList[t] || null;
};
c.prototype.openUI = function (t, e, o) {
  return __awaiter(this, undefined, undefined, function () {
    var n;
    return __generator(this, function (a) {
      switch (a.label) {
        case 0:
          // $9Ad_Mgrdefault.Instance.Show_My_Ad();
          console.warn("展示UI" + t);
          if (this.loadingUI[t] || this.uiList[t]) {
            return console.warn(this.loadingUI[t] ? "ui加载中:" + t : " ui已在显示列表:" + t), [2];
          } else {
            return this.loadingUI[t] = 1, [4, this.getNode(t)];
          }
        case 1:
          if (n = a.sent()) {
            return this.isLock(true), o = o || this.viewList[t].layer, [4, this.showUI(t, n, e, o)];
          } else {
            return [3, 3];
          }
        case 2:
          a.sent();
          s.App.event.emit(i.default.VIEW_OPEN, t);
          this.isLock(false);
          a.label = 3;
        case 3:
          return [2];
      }
    });
  });
};
c.prototype.closeUI = function (t) {
  var e;
  var o;
  var n;
  if (o = this.uiList[t]) {
    (n = o.getComponent(a.default)) && n.onClose();
    (e = this.viewList[t]) && s.App.res.putNodeToPool(o, e.destroy);
    delete this.uiList[t];
    s.App.event.emit(i.default.VIEW_CLOSE, t);
  }
};
c.prototype.hasUI = function (t) {
  return null != this.uiList[t];
};
c.prototype.getUI = function (t) {
  return this.uiList[t];
};
c.prototype.getNode = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    var e;
    var o;
    var i;
    var n;
    return __generator(this, function (a) {
      switch (a.label) {
        case 0:
          e = this.viewList[t];
          o = null;
          if (e && (i = e.url, n = e.bundle, i)) {
            return [4, s.App.res.getNodeFromPool(i, n)];
          } else {
            return [3, 2];
          }
        case 1:
          o = a.sent();
          a.label = 2;
        case 2:
          return [2, o];
      }
    });
  });
};
c.prototype.showUI = function (t, e, o, i) {
  undefined === o && (o = null);
  return __awaiter(this, undefined, undefined, function () {
    var n;
    var r;
    return __generator(this, function (s) {
      switch (s.label) {
        case 0:
          if (n = e.getComponent(a.default)) {
            return n.isInit || (n.initUI(), n.isInit = true), n.onOpen(o), r = this.getLayer(i), e.parent = r, [4, n.playIn()];
          } else {
            return [3, 2];
          }
        case 1:
          s.sent();
          s.label = 2;
        case 2:
          this.uiList[t] = e;
          delete this.loadingUI[t];
          return [2];
      }
    });
  });
};
c.prototype.isLock = function (t) {
  var e;
  e = this.getLayer(r.LOCK_LAYER);
  if (e) {
    e.active = t;
  }
};
c.prototype.getLastNode = function (t) {
  var e;
  e = this.layers.get(t);
  if (t && 0 != e.childrenCount) {
    return e.children[e.childrenCount - 1];
  } else {
    return null;
  }
};
c.prototype.getLayer = function (t) {
  return this.layers.get(t) || this.canvas;
};
exp_UIMgr = c;
exports.UIMgr = exp_UIMgr;