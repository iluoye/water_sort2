var i;
var n;
var a;
var r;
var s;
var c;
var l;
var p;
var u;
var h;
var d;
var _;
exports.LaunchMgr = undefined;
c = require("App");
n = require("PromiseUtil");
s = require("ConfData");
i = require("GameSetting");
l = require("LocalData");
h = require("NetData");
d = require("GameEnums");
u = require("TrackEnums");
p = require("EventTypes");
r = require("NetMgr");
(_ = function () {
  this.isLoadRemoteConf = false;
}).prototype.start = function () {
  var t;
  var e;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [4, r.NetMgr.getSetting()];
        case 1:
          o.sent();
          return [4, r.NetMgr.getData()];
        case 2:
          o.sent();
          l.LocalData.initData(h.NetData.gameData);
          1 == l.LocalData.getValue("cgLv") && (c.App.track.is_new = 1);
          null != (t = c.App.track) && t.trackEvent(u.TrackEnums.loading);
          null != (e = c.App.track) && e.trackEvent(u.TrackEnums.register);
          c.App.platform.hideLoading();
          return [4, this.loadRemoteConf()];
        case 3:
          o.sent();
          if (this.isLoadRemoteConf) {
            return [3, 5];
          } else {
            return [4, this.loadLocalConf()];
          }
        case 4:
          o.sent();
          o.label = 5;
        case 5:
          return [4, this.loadRes()];
        case 6:
          o.sent();
          this.onProgress(1);
          return [4, r.NetMgr.getCustoms()];
        case 7:
          o.sent();
          c.App.event.emit(p.default.LAUNCH_LOAD_COMPLETE);
          this.preload();
          return [2];
      }
    });
  });
};
_.prototype.loadRes = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, n.default.awaitTo(this.loadAssets())];
        case 1:
          t.sent();
          return [2];
      }
    });
  });
};
_.prototype.loadLocalConf = function () {
  return __awaiter(this, undefined, undefined, function () {
    var t;
    t = this;
    return __generator(this, function () {
      return [2, new Promise(function (e) {
        return __awaiter(t, undefined, undefined, function () {
          return __generator(this, function (t) {
            switch (t.label) {
              case 0:
                return [4, this.loadBundle()];
              case 1:
                t.sent().load("conf/levelConf", cc.JsonAsset, function (t, o) {
                  s.ConfData.levelConf.parse("", o);
                  e();
                });
                return [2];
            }
          });
        });
      })];
    });
  });
};
_.prototype.loadRemoteConf = function () {
  return __awaiter(this, undefined, undefined, function () {
    var t;
    t = this;
    return __generator(this, function () {
      return [2, new Promise(function (e) {
        return __awaiter(t, undefined, undefined, function () {
          var t;
          t = this;
          return __generator(this, function () {
            cc.resources.load("levelConf", function (o, n) {
              if (!o) {
                t.isLoadRemoteConf = true;
                console.log("远程配置加载完成", 101 == window.test ? i.GameSetting.cg_lv_conf_debug : i.GameSetting.cg_lv_conf_release);
                s.ConfData.levelConf.parse(undefined, n);
              }
              e();
            });
            return [2];
          });
        });
      })];
    });
  });
};
_.prototype.loadBundle = function () {
  return c.App.res.getBundle(d.BundleType.Game);
};
_.prototype.loadAssets = function () {
  return __awaiter(this, undefined, undefined, function () {
    var t;
    return __generator(this, function (e) {
      switch (e.label) {
        case 0:
          t = [{
            url: "views/HomeView",
            type: cc.Prefab,
            bundle: d.BundleType.Game
          }];
          return [4, c.App.res.loadAssets(t)];
        case 1:
          e.sent();
          return [2];
      }
    });
  });
};
_.prototype.preload = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, this.loadBundle()];
        case 1:
          t.sent().preloadDir("res/game/box", cc.SpriteFrame, function (t, e) {
            console.log("预加载完成", e.length);
          });
          return [2];
      }
    });
  });
};
_.prototype.onProgress = function () {};
a = _;
exports.LaunchMgr = new a();