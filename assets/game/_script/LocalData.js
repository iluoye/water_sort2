var i;
var n;
var a;
var r;
var s;
var c;
var l;
exports.LocalData = undefined;
c = require("App");
n = require("DateUtil");
i = require("MathUtil");
s = require("ObjectUtil");
a = require("NetMgr");
(l = function () {
  this._data = {
    id: 1,
    login: 0,
    loginDay: 1,
    online_sec: 0,
    nick_name: "游客" + i.default.randomRangeInt(1e5, 999999),
    head_url: "",
    music: 1,
    sound: 1,
    vibrate: 1,
    energy: 0,
    energy_time: 0,
    ptLv: 1,
    sxNum: 0,
    tsNum: 0,
    jsNum: 0,
    lxNum: 0,
    ptScore: 0,
    wjScore: 0,
    cgLv: 1,
    cgScore: 0,
    sign_date: 0,
    sign_num: 0,
    day_share: 0,
    favorite: 0,
    inv_num: 0,
    bot_skin: 0,
    theme_skin: 0,
    color_skin: 0,
    bot_list: [],
    theme_list: [],
    color_list: [],
    collects: [],
    skin_videos: {},
    gold: 0,
    dl_first: 0,
    ts_first: 0,
    dlNum: 0,
    hbNum: 0,
    kpNum: 0,
    recordLv: 0,
    recordRealLv: 0
  };
  this.isUpdate = false;
  this.posSec = 0;
}).prototype.initData = function (t) {
  var e;
  if (!(e = c.App.storage.read("zs_spx")) || (null == t ? undefined : t.cgLv) > e.cgLv) {
    e = t;
    console.warn("使用远程数据", t);
  }
  if (e) {
    for (var o in e) {
      if ("lvRecord" != o) {
        if ("object" == s.default.identifyType(e[o]) && this._data[o]) {
          for (var i in e[o]) {
            this._data[o][i] = e[o][i];
          }
        } else {
          this._data[o] = e[o];
        }
      }
    }
    this.udpateNewDay();
  }
  this._data.login = Date.now();
  this.save();
};
l.prototype.setValue = function (t, e) {
  this._data[t] = e;
  this.save();
};
l.prototype.getValue = function (t) {
  return this._data[t];
};
l.prototype.udpateNewDay = function () {
  var t;
  var e;
  if (!((t = Date.now()) <= (e = this._data.login) || n.default.compare(e, t))) {
    this._data.loginDay += 1;
    this._data.online_sec = 0;
    this._data.day_share = 0;
    this._data.favorite = 0;
    this._data.dl_first = 0;
    this._data.ts_first = 0;
  }
};
l.prototype.save = function () {
  c.App.storage.save("zs_spx", this._data);
  this.isUpdate = true;
};
l.prototype.onUpdate = function (t) {
  this.posSec += t;
  120 <= this.posSec && this.postData();
};
l.prototype.postData = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      if (!(!this.isUpdate || this._data.cgLv <= 3)) {
        this.isUpdate = false;
        this.posSec = 0;
        a.NetMgr.setData(this._data);
      }
      return [2];
    });
  });
};
r = l;
exports.LocalData = new r();