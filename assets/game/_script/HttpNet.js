var i;
var exp_HttpNet;
var a;
var r;
exports.HttpNet = undefined;
a = require("App");
i = require("NetBase");
(r = function () {
  this.netBase = new i.default();
  this.version = "1.0.0";
  this.host = "";
  this.channel_id = "";
  this.scene = "";
  this.inviter_id = 0;
  this.share_type = "";
  this.user_cfg = 0;
  this.invit_date = 0;
  this.miniID = "";
  this.appId = "";
  this.parsers = new Map();
  this.reqList = {};
  if (r._instance) {
    console.error("HttpNet 已实例化");
  } else {
    (r._instance = this).netBase.host = this.host;
    this.netBase.version = window.version || this.version;
    this.netBase.appid = window.appid || this.appId;
    this.netBase.miniID = window.miniID || this.miniID;
    this.netBase.isInit = true;
  }
}).prototype.initialize = function (t) {
  var e;
  var o;
  var i;
  for (var n in t) {
    this.hasOwnProperty(n) && (this[n] = t[n]);
  }
  this.netBase.host = this.host;
  console.warn("host", this.host);
  if (e = a.App.platform.getLaunchOptionsSync()) {
    o = e.query && e.query.channel_id || "";
    i = e.referrerInfo && e.referrerInfo.appId || "";
    this.channel_id = o || i;
    this.scene = e.scene || "";
    this.inviter_id = e.query && e.query.inviter_id || 0;
    this.share_type = e.query && e.query.share_type || "";
    this.user_cfg = e.query && e.query.user_cfg || 0;
    this.invit_date = e.query && e.query.date || 0;
  }
};
r.prototype.setOpenId = function (t) {
  this.openid = t;
  this.netBase.openid = t;
  console.log("openid:", t);
  a.App.platform.openid = t;
  a.App.track.setOpenid(t);
};
r.prototype.setUID = function (t) {
  this.uid = t;
  console.log("uid:", t);
};
r.prototype.getUid = function () {
  return this.uid;
};
r.prototype.getOpenId = function () {
  return "1";
};
r.prototype.register = function (t, e) {
  if (this.parsers.has(t)) {
    console.warn("已注册解析器" + t);
  } else {
    this.parsers.set(t, e);
  }
};
r.prototype.send = function (t, e, o, i) {
  var n;
  n = this;
  return new Promise(function (a, r) {
    var s;
    if (n.reqList[t]) {
      console.warn("已在请求：" + t);
      r();
    } else {
      s = n.makeReqBody(t, o, e, i);
      n.netBase.request(s).then(function (e) {
        null != e && e.openid && n.setOpenId(e.openid);
        null != e && e.id && n.setUID(e.id);
        n.parsers.has(t) && n.parsers.get(t).parse(t, e);
        a(e);
      }, function (t) {
        null != t && t.msg && console.warn("err.msg:" + t.msg);
        r(t);
      });
    }
  });
};
r.prototype.makeReqBody = function (t, e, o, i) {
  var n;
  (n = {}).url = t;
  n.method = null != e ? e : "POST";
  i && (n.host = i);
  n.data = {
    openid: this.openid,
    uid: this.uid,
    appid: this.appId,
    channel_id: this.channel_id,
    scene_id: this.scene
  };
  this.inviter_id && (n.data.inviter_id = this.inviter_id);
  this.share_type && (n.data.share_type = this.share_type);
  this.user_cfg && (n.data.user_cfg = this.user_cfg);
  this.invit_date && (n.data.date = this.invit_date);
  if (o) {
    for (var a in o) {
      n.data[a] = o[a];
    }
  }
  console.log("请求数据：", JSON.stringify(n));
  return n;
};
exp_HttpNet = r;
exports.HttpNet = exp_HttpNet;