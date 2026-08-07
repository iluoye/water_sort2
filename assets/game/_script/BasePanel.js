var def_BasePanel;
var n;
var a;
var r;
var s;
var c;
var l;
s = require("App");
a = require("BaseUI");
n = (r = cc._decorator).ccclass;
r.property;
c = a.default;
l = function () {
  var t;
  (t = null !== c && c.apply(this, arguments) || this).isInit = false;
  t._viewData = null;
  return t;
};
__extends(l, c);
l.prototype.initUI = function () {};
l.prototype.onOpen = function (t) {
  this._viewData = t;
};
l.prototype.onClose = function () {
  this.clear();
};
l.prototype.playIn = function () {
  this.initEvent();
  return Promise.resolve();
};
l.prototype.playOut = function () {};
l.prototype.initEvent = function () {};
l.prototype.clear = function () {
  c.prototype.clear.call(this);
  s.App.event.targetOff(this);
};
l.prototype.seekChild = function (t, e) {
  if (t) {
    if (t.name === e) {
      return t;
    }
    var o = t.children;
    for (var i = 0; i < o.length; ++i) {
      var n;
      if (n = this.seekChild(o[i], e)) {
        return n;
      }
    }
  }
};
l.prototype.delay = function (t) {
  var e;
  e = this;
  return new Promise(function (o) {
    e.scheduleOnce(function () {
      o();
    }, t);
  });
};
def_BasePanel = __decorate([n], l);
exports.default = def_BasePanel;