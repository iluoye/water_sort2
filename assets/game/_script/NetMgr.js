var i;
var n;
var a;
var r;
var s;
var c;
var l;
exports.NetMgr = undefined;
s = require("App");
require("LocalData");
i = require("NetData");
a = require("EventTypes");
n = require("NetHelper");
c = require("LaunchMgr");
(l = function () {
  this.code = "";
}).prototype.login = function () {
  var t;
  t = this;
  s.App.event.once(a.default.GET_LOGIN_CODE, function (e) {
    return __awaiter(t, undefined, undefined, function () {
      return __generator(this, function () {
        console.warn("登陆code:", JSON.stringify(e));
        this.code = e.code;
        c.LaunchMgr.start();
        return [2];
      });
    });
  }, this);
  s.App.platform.login();
};
l.prototype.getSetting = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [2];
        case 1:
          t.sent();
          return [4, s.App.http.send(n.default.config)];
        case 2:
          t.sent();
          return [2];
      }
    });
  });
};
l.prototype.getInviterInfo = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [2];
        case 1:
          t.sent();
          return [2];
      }
    });
  });
};
l.prototype.setUserInfo = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
l.prototype.setData = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
l.prototype.getData = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [2];
        case 1:
          t.sent();
          return [2];
      }
    });
  });
};
l.prototype.addRankList = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
l.prototype.getRankList = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    var e;
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          return [2];
        case 1:
          e = o.sent();
          i.NetData.setRankData(t, e);
          return [2];
      }
    });
  });
};
l.prototype.getAssistList = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
l.prototype.getCustoms = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
l.prototype.upCustoms = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      return [2];
    });
  });
};
l.prototype.uploadDau = function () {
  var t;
  var e;
  var o;
  var i;
  t = s.App.platform.getSystemInfoSync();
  o = (i = s.App.platform.getLaunchOptionsSync()).query;
  e = {
    share_id: 1036 == i.scene ? i.referrerInfo.appId : "",
    inviter_id: "",
    sdk_version: "1.0.0",
    network_type: t.wifiSignal ? "wifi" : "cell",
    system: t.system,
    client: t.model,
    user_tag: 1,
    query: o,
    wx_version: t.version
  };
  s.App.http.send(n.default.dau, e, "POST", "https://log.328vip.com/");
};
r = l;
exports.NetMgr = new r();