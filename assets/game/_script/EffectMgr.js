var i;
var n;
var a;
var r;
var s;
var c;
exports.EffectMgr = undefined;
r = require("App");
s = require("DelayUtil");
a = require("GameEnums");
n = require("ResUtils");
(c = function () {
  this._layer = null;
}).prototype.initLayer = function (t) {
  this._layer = t;
};
c.prototype.showTips = function (t, e) {
  return __awaiter(this, undefined, undefined, function () {
    var o;
    return __generator(this, function (i) {
      switch (i.label) {
        case 0:
          return [4, r.App.res.getNodeFromPool(n.ResUtils.prefabs.Tips, a.BundleType.Game)];
        case 1:
          if (o = i.sent()) {
            o.position = e || cc.v3();
            o.getComponent("TipsNode").show(t);
            o.parent = this._layer;
          }
          return [2];
      }
    });
  });
};
c.prototype.showTips2 = function (t, e, o) {
  return __awaiter(this, undefined, undefined, function () {
    var i;
    return __generator(this, function (s) {
      switch (s.label) {
        case 0:
          return [4, r.App.res.getNodeFromPool(n.ResUtils.prefabs.Tips2, a.BundleType.Game)];
        case 1:
          if (i = s.sent()) {
            i.position = o || cc.v3();
            i.getComponent("TipsNode2").show(t, e);
            i.parent = this._layer;
          }
          return [2];
      }
    });
  });
};
c.prototype.showTips3 = function (t, e) {
  return __awaiter(this, undefined, undefined, function () {
    var o;
    return __generator(this, function (i) {
      switch (i.label) {
        case 0:
          return [4, r.App.res.getNodeFromPool(n.ResUtils.prefabs.Tips3, a.BundleType.Game)];
        case 1:
          if (o = i.sent()) {
            o.position = e || cc.v3();
            o.getComponent("TipsNode3").show(t);
            o.parent = this._layer;
          }
          return [2];
      }
    });
  });
};
c.prototype.viewOpenAnim = function (t, e) {
  undefined === e && (e = 1.1);
  return new Promise(function (o) {
    cc.Tween.stopAllByTarget(t);
    cc.tween(t).call(function () {
      t.scale = 0;
    }).to(.2, {
      scale: e
    }, {
      easing: "backOut"
    }).call(function () {
      o();
    }).start();
  });
};
c.prototype.playDiffAct = function () {
  return __awaiter(this, undefined, undefined, function () {
    var t;
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          return [4, r.App.res.getNodeFromPool(n.ResUtils.prefabs.diff, a.BundleType.Game)];
        case 1:
          (t = e.sent()).position = cc.v3();
          t.parent = this._layer;
          return [4, s.default.delay("diff", 2)];
        case 2:
          e.sent();
          return [2];
      }
    });
  });
};
i = c;
exports.EffectMgr = new i();