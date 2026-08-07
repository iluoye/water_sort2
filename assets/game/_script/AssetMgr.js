var exp_IDHelper;
var n;
var a;
exports.AssetMgr = exports.IDHelper = undefined;
(a = function () {}).getID = function () {
  return ++this._id;
};
a._id = 0;
exp_IDHelper = a;
exports.IDHelper = exp_IDHelper;
n = function () {
  var t;
  (t = function () {
    this.assetMap = new Map();
    this.remoteMap = new Map();
    this.idleMap = new Map();
  }).prototype.getAsset = function (t) {
    var e;
    e = this;
    return new Promise(function (o, i) {
      return __awaiter(e, undefined, undefined, function () {
        var e;
        var n;
        var a;
        var r;
        var s;
        var c;
        var l;
        var p;
        e = this;
        return __generator(this, function (u) {
          switch (u.label) {
            case 0:
              r = t.url;
              a = t.type;
              s = t.bundle;
              l = undefined === s ? "resources" : s;
              if (p = this._getAsset(r, a, l)) {
                return this.activeAsset(p.asset.assetID), o(p.asset), [2];
              } else {
                if ("resources" == l) {
                  return [3, 2];
                } else {
                  return [4, this.getBundle(l)];
                }
              }
            case 1:
              c = u.sent();
              return [3, 3];
            case 2:
              c = cc.resources;
              u.label = 3;
            case 3:
              if (n = c) {
                n.load(r, a, function (t, n) {
                  if (t) {
                    cc.error("获取资源失败：" + r + " bundle:" + l);
                    i();
                  } else {
                    e.saveAsset(r, a, n, l);
                    o(n);
                  }
                });
              } else {
                i();
              }
              return [2];
          }
        });
      });
    });
  };
  t.prototype.getRemote = function (t, e) {
    return __awaiter(this, undefined, Promise, function () {
      var o;
      o = this;
      return __generator(this, function () {
        return [2, new Promise(function (n) {
          var a;
          var r;
          if (r = o.findRemoteRes(t)) {
            n(r.asset);
          } else {
            a = function (e, a) {
              if (a) {
                a.assetID = exp_IDHelper.getID();
                o.remoteMap.set(a.assetID, {
                  url: t,
                  bundle: "remote",
                  asset: a
                });
                n(a);
              } else {
                console.log("[ 远程加载失败 ] >", t);
              }
            };
            if (e) {
              cc.assetManager.loadRemote(t, e, a);
            } else {
              cc.assetManager.loadRemote(t, a);
            }
          }
        })];
      });
    });
  };
  t.prototype.findRemoteRes = function (t) {
    var e = null;
    var o = 0;
    for (var i = Array.from(this.remoteMap.values()); o < i.length; o++) {
      var n;
      if ((n = i[o]).url == t) {
        e = n;
        break;
      }
    }
    return e;
  };
  t.prototype._getAsset = function (t, e, o) {
    undefined === o && (o = "resources");
    var i = null;
    var n = 0;
    for (var a = Array.from(this.assetMap.values()); n < a.length; n++) {
      var r;
      if ((r = a[n]).url == t && r.type == e && r.bundle == o) {
        i = r;
        break;
      }
    }
    return i;
  };
  t.prototype.releaseAsset = function (t) {
    var e;
    if (e = this.assetMap.get(t)) {
      this.assetMap.delete(t);
      e.asset.decRef();
      e.asset = null;
    }
    if (e = this.remoteMap.get(t)) {
      this.remoteMap.delete(t);
      e.asset.decRef();
      e.asset = null;
    }
  };
  t.prototype.idleAsset = function (t) {
    t && this.idleMap.set(t, Date.now());
  };
  t.prototype.destroyAsset = function (t, e) {
    var o;
    var i;
    i = this;
    o = [];
    this.idleMap.forEach(function (e, i) {
      Date.now() - e > t && o.push(i);
    });
    e(o);
    o.forEach(function (t) {
      i.idleMap.delete(t);
      i.releaseAsset(t);
    });
  };
  t.prototype.getBundle = function (t) {
    return new Promise(function (e, o) {
      var i;
      if (i = cc.assetManager.getBundle(t)) {
        e(i);
      } else {
        cc.assetManager.loadBundle(t, function (t, i) {
          if (t) {
            cc.error("加载bundle:" + i + "失败" + t);
            o();
          } else {
            e(i);
          }
        });
      }
    });
  };
  t.prototype.saveAsset = function (t, e, o, n) {
    var a;
    if (t && o && null == this._getAsset(t, e, n)) {
      a = exp_IDHelper.getID();
      o.assetID = a;
      this.assetMap.set(a, {
        url: t,
        type: e,
        bundle: n,
        asset: o
      });
      this.activeAsset(a);
    }
  };
  t.prototype.activeAsset = function (t) {
    this.idleMap.delete(t);
  };
  return t;
}();
exports.AssetMgr = new n();