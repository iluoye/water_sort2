var i;
var exp_ResMgr;
var a;
var r;
exports.ResMgr = undefined;
a = require("PromiseUtil");
i = require("AssetMgr");
(r = function () {
  this._nodePool = new Map();
  this._loadingRes = {};
  this._resCount = {};
  this._assetRecord = {};
  if (r._instance) {
    console.error("ResMgr 已实例化");
  } else {
    r._instance = this;
  }
}).prototype.destroyAsset = function (t) {
  var e;
  e = this;
  undefined === t && (t = 3e4);
  console.log("[ cache 释放前 ] >", cc.assetManager.assets.count);
  t = 10;
  i.AssetMgr.destroyAsset(t, function (t) {
    console.warn("释放列表：", t.toString());
    e._destroyNode(t);
  });
  101 == window.test && setTimeout(function () {
    console.log("[ cache ] >", cc.assetManager.assets.count, cc.assetManager.assets);
  }, 1e3);
};
r.prototype.loadAssets = function (t, e, o) {
  return __awaiter(this, undefined, undefined, function () {
    var n;
    var r;
    var s;
    var c;
    var l;
    var p;
    var u;
    var h;
    var d;
    return __generator(this, function (_) {
      switch (_.label) {
        case 0:
          n = 0;
          r = t.length;
          s = [];
          c = [];
          for (l in t) {
            c.push(l);
          }
          p = 0;
          _.label = 1;
        case 1:
          if (p < c.length) {
            return u = c[p], [4, a.default.awaitTo(i.AssetMgr.getAsset(t[u]))];
          } else {
            return [3, 4];
          }
        case 2:
          if ((h = _.sent())[1]) {
            d = h[1];
            n += 1;
            e && e(n / r);
            s.push(d);
            i.AssetMgr.idleAsset(d.uid);
          }
          _.label = 3;
        case 3:
          p++;
          return [3, 1];
        case 4:
          o && o(s);
          return [2];
      }
    });
  });
};
r.prototype.loadDir = function (t, e, o, n) {
  return __awaiter(this, undefined, undefined, function () {
    var a;
    a = this;
    return __generator(this, function () {
      return [2, new Promise(function (r) {
        return __awaiter(a, undefined, undefined, function () {
          var a;
          return __generator(this, function (s) {
            switch (s.label) {
              case 0:
                if (o) {
                  return [4, i.AssetMgr.getBundle(o)];
                } else {
                  return [3, 2];
                }
              case 1:
                a = s.sent();
                return [3, 3];
              case 2:
                a = cc.resources;
                s.label = 3;
              case 3:
                a.loadDir(t, e, function (t, e) {
                  n && n(t / e);
                }, function (t, e) {
                  r(e);
                });
                return [2];
            }
          });
        });
      })];
    });
  });
};
r.prototype.loadRemote = function (t, e) {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, i.AssetMgr.getRemote(t, e)];
        case 1:
          return [2, o.sent()];
      }
    });
  });
};
r.prototype.getBundle = function (t) {
  return i.AssetMgr.getBundle(t);
};
r.prototype.putNodeToPool = function (t, e) {
  var o;
  undefined === e && (e = true);
  t && (o = this.getPool(t.assetID)) && (t.parent = null, o.nodes.push(t), o.nodes.length == o.count) && e && i.AssetMgr.idleAsset(t.assetID);
};
r.prototype.getNodeFromPool = function (t, e) {
  undefined === e && (e = "resources");
  return __awaiter(this, undefined, Promise, function () {
    var o;
    var n;
    var r;
    var s;
    return __generator(this, function (c) {
      switch (c.label) {
        case 0:
          return [4, a.default.awaitTo(i.AssetMgr.getAsset({
            url: t,
            type: cc.Prefab,
            bundle: e
          }))];
        case 1:
          if ((o = c.sent())[1]) {
            return n = o[1], r = this.getPool(n.assetID), (s = r.nodes.pop()) || (s = cc.instantiate(n), r.count += 1, s.assetID = n.assetID), [2, s];
          } else {
            return [2, null];
          }
      }
    });
  });
};
r.prototype.getPool = function (t) {
  var e;
  e = this._nodePool.get(t);
  if (!e) {
    this._nodePool.set(t, e = {
      nodes: [],
      count: 0
    });
  }
  return e;
};
r.prototype.getJsonAsset = function (t, e) {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, i.AssetMgr.getAsset({
            url: t,
            type: cc.JsonAsset,
            bundle: e
          })];
        case 1:
          return [2, o.sent() || null];
      }
    });
  });
};
r.prototype.getAudio = function (t, e) {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, i.AssetMgr.getAsset({
            url: t,
            type: cc.AudioClip,
            bundle: e
          })];
        case 1:
          return [2, o.sent() || null];
      }
    });
  });
};
r.prototype.getSpriteFrame = function (t, e) {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, i.AssetMgr.getAsset({
            url: t,
            type: cc.SpriteFrame,
            bundle: e
          })];
        case 1:
          return [2, o.sent() || null];
      }
    });
  });
};
r.prototype.getAsset = function (t, e, o) {
  undefined === e && (e = cc.Asset);
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (n) {
      switch (n.label) {
        case 0:
          return [4, i.AssetMgr.getAsset({
            url: t,
            type: e,
            bundle: o
          })];
        case 1:
          return [2, n.sent() || null];
      }
    });
  });
};
r.prototype.setSprite = function (t, e, o, n) {
  undefined === o && (o = "");
  undefined === n && (n = true);
  return __awaiter(this, undefined, undefined, function () {
    var r;
    var s;
    var c;
    return __generator(this, function (l) {
      switch (l.label) {
        case 0:
          if (!t || !e || this._loadingRes[t.uuid] == e || (r = t.uuid, t.spriteFrame && this._assetRecord[r] && this._assetRecord[r] == e)) {
            return [2];
          } else {
            return this._loadingRes[r] = e, this._resCount[e] || (this._resCount[e] = {
              count: 0,
              autoRelease: n
            }), this._resCount[e].count += 1, [4, a.default.awaitTo(i.AssetMgr.getAsset({
              url: e,
              type: cc.SpriteFrame,
              bundle: o
            }))];
          }
        case 1:
          if ((s = l.sent())[1]) {
            c = s[1];
            if (this._loadingRes[r] == e && (t.spriteFrame && this._assetRecord[r] && i.AssetMgr.idleAsset(t.spriteFrame.assetID), delete this._loadingRes[r], t.isValid) && t.node.activeInHierarchy) {
              t.spriteFrame = c;
              this._assetRecord[r] = e;
              return [2];
            }
            i.AssetMgr.idleAsset(c.assetID);
          }
          return [2];
      }
    });
  });
};
r.prototype.setSkeletonData = function (t, e, o, n) {
  undefined === o && (o = "");
  undefined === n && (n = true);
  return __awaiter(this, undefined, undefined, function () {
    var r;
    var s;
    var c;
    return __generator(this, function (l) {
      switch (l.label) {
        case 0:
          if (!t || !e || this._loadingRes[t.uuid] == e) {
            return [2];
          }
          r = t.uuid;
          if (t.skeletonData && this._assetRecord[r]) {
            if (this._assetRecord[r] == e) {
              return [2];
            }
            i.AssetMgr.idleAsset(t.skeletonData.assetID);
          }
          this._loadingRes[r] = e;
          this._resCount[e] || (this._resCount[e] = {
            count: 0,
            autoRelease: n
          });
          this._resCount[e].count += 1;
          return [4, a.default.awaitTo(i.AssetMgr.getAsset({
            url: e,
            type: sp.SkeletonData,
            bundle: o
          }))];
        case 1:
          if ((s = l.sent())[1]) {
            c = s[1];
            if (this._loadingRes[r] == e && (delete this._loadingRes[r], t.isValid) && t.node.activeInHierarchy) {
              t.skeletonData = c;
              this._assetRecord[r] = e;
              return [2];
            }
            i.AssetMgr.idleAsset(c.assetID);
          }
          return [2];
      }
    });
  });
};
r.prototype._destroyNode = function (t) {
  var e;
  e = this;
  t.forEach(function (t) {
    var o;
    if (o = e._nodePool.get(t)) {
      o.nodes.forEach(function (t) {
        t.destroy();
      });
      o.nodes = null;
      o.count = 0;
    }
    e._nodePool.delete(t);
  });
};
r.prototype.idleAsset = function (t) {
  var e;
  t && (i.AssetMgr.idleAsset(t.assetID), t instanceof cc.SpriteFrame) && (e = t.getTexture()) && e.assetID && i.AssetMgr.idleAsset(e.assetID);
};
exp_ResMgr = r;
exports.ResMgr = exp_ResMgr;