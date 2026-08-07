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
exports.UserData = undefined;
c = require("App");
s = require("GameCtrl");
i = require("GameEnums");
n = require("TrackEnums");
p = require("EventTypes");
d = require("EffectMgr");
l = require("NetMgr");
r = require("GameSetting");
h = require("LocalData");
a = require("SkinData");
_ = function () {
  this._energy = 0;
  this._energy_time = 0;
  this._ptLv = 0;
  this._ptScore = 0;
  this._wjScore = 0;
  this._cgLv = 0;
  this._cgScore = 0;
  this._sxNum = 0;
  this._tsNum = 0;
  this._jsNum = 0;
  this._lxNum = 0;
  this._dlNum = 0;
  this._hbNum = 0;
  this._kpNum = 0;
  this._sign_date = 0;
  this._sign_num = 0;
  this._day_share = 0;
  this._favorite = 0;
  this._inv_num = 0;
  this._dl_first = 0;
  this._ts_first = 0;
  this._collects = null;
  this._gold = 0;
  this._recordLv = 0;
  this._recordRealLv = 0;
  this._skin_videos = null;
};
Object.defineProperty(_.prototype, "energy", {
  get: function () {
    return this._energy;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "energy_time", {
  get: function () {
    return this._energy_time;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "ptLv", {
  get: function () {
    return this._ptLv;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "cgLv", {
  get: function () {
    return this._cgLv;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "cgScore", {
  get: function () {
    return this._cgScore;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "ptScore", {
  get: function () {
    return this._ptScore;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "wjScore", {
  get: function () {
    return this._wjScore;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "sxNum", {
  get: function () {
    return this._sxNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "tsNum", {
  get: function () {
    return this._tsNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "jsNum", {
  get: function () {
    return this._jsNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "lxNum", {
  get: function () {
    return this._lxNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "sign_date", {
  get: function () {
    return this._sign_date;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "sign_num", {
  get: function () {
    return this._sign_num;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "day_share", {
  get: function () {
    return this._day_share;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "favorite", {
  get: function () {
    return this._favorite;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "inv_num", {
  get: function () {
    return this._inv_num;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "dl_first", {
  get: function () {
    return this._dl_first;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "ts_first", {
  get: function () {
    return this._ts_first;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "gold", {
  get: function () {
    return this._gold;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "dlNum", {
  get: function () {
    return this._dlNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "hbNum", {
  get: function () {
    return this._hbNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "kpNum", {
  get: function () {
    return this._kpNum;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "recordLv", {
  get: function () {
    return this._recordLv;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(_.prototype, "recordRealLv", {
  get: function () {
    return this._recordRealLv;
  },
  enumerable: false,
  configurable: true
});
_.prototype.initData = function () {
  this._ptLv = h.LocalData.getValue("ptLv");
  this._ptScore = h.LocalData.getValue("ptScore");
  this._wjScore = h.LocalData.getValue("wjScore");
  this._cgLv = h.LocalData.getValue("cgLv");
  this._cgScore = h.LocalData.getValue("cgScore");
  this._sxNum = h.LocalData.getValue("sxNum");
  this._tsNum = h.LocalData.getValue("tsNum");
  this._jsNum = h.LocalData.getValue("jsNum");
  this._lxNum = h.LocalData.getValue("lxNum");
  this._dlNum = h.LocalData.getValue("dlNum");
  this._hbNum = h.LocalData.getValue("hbNum");
  this._kpNum = h.LocalData.getValue("kpNum");
  this._sign_date = h.LocalData.getValue("sign_date");
  this._sign_num = h.LocalData.getValue("sign_num");
  this._day_share = h.LocalData.getValue("day_share");
  this._favorite = h.LocalData.getValue("favorite");
  this._inv_num = h.LocalData.getValue("inv_num");
  this._dl_first = h.LocalData.getValue("dl_first");
  this._ts_first = h.LocalData.getValue("ts_first");
  this._skin_videos = h.LocalData.getValue("skin_videos") || {};
  this._recordLv = h.LocalData.getValue("recordLv");
  this._recordRealLv = h.LocalData.getValue("recordRealLv");
  this._collects = h.LocalData.getValue("collects") || [];
  this._gold = h.LocalData.getValue("gold");
  this._energy = h.LocalData.getValue("energy");
  this._energy_time = h.LocalData.getValue("energy_time");
  if (0 == this._energy && 0 == this._energy_time) {
    this._energy = r.GameSetting.energy_conf.default_value;
    h.LocalData.setValue("energy", this._energy);
  } else {
    0 < this._energy_time && this.recoveryEnergy();
  }
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.setUserCloudStorage) {
    wx.setUserCloudStorage({
      KVDataList: [{
        key: "pt_score",
        value: this._cgScore + ""
      }]
    });
    wx.setUserCloudStorage({
      KVDataList: [{
        key: "wj_score",
        value: this._wjScore + ""
      }]
    });
  }
};
_.prototype.setLvRecord = function (t, e) {
  this._recordLv = t;
  this._recordRealLv = e;
  h.LocalData.setValue("recordLv", this._recordLv);
  h.LocalData.setValue("recordRealLv", this._recordRealLv);
};
_.prototype.addRank = function (t) {
  if (!(exports.UserData.cgLv <= 3)) {
    console.log("排行上报", t);
    switch (t) {
      case 1:
        l.NetMgr.addRankList(1, this._ptScore);
        break;
      case 3:
        l.NetMgr.addRankList(3, this._wjScore);
        break;
      case 4:
        l.NetMgr.addRankList(4, this._cgScore + this._ptScore + this._wjScore);
    }
  }
};
_.prototype.addCollect = function (t) {
  if (this._collects.indexOf(t) < 0) {
    this._collects.push(t);
    h.LocalData.setValue("collects", this._collects);
  }
};
_.prototype.getNewCollectID = function () {
  var t = -1;
  for (var e = 0; e < r.GameSetting.collect_conf.length; e++) {
    var o;
    o = r.GameSetting.collect_conf[e].id;
    if (!this.isCollect(o)) {
      t = o;
      break;
    }
  }
  return t;
};
_.prototype.isCollect = function (t) {
  return 0 <= this._collects.indexOf(t);
};
_.prototype.addGold = function (t) {
  if (null != t) {
    this._gold += t;
    h.LocalData.setValue("gold", this._gold);
    c.App.event.emit(p.default.On_Gold_Change);
  }
};
_.prototype.useGold = function (t) {
  return !(null == t || this._gold < t || (this._gold -= t, h.LocalData.setValue("gold", this._gold), c.App.event.emit(p.default.On_Gold_Change), 0));
};
_.prototype.recoveryEnergy = function () {
  if (0 != this._energy_time) {
    if (this._energy >= r.GameSetting.energy_conf.default_value) {
      return this._energy_time = 0, void h.LocalData.setValue("energy_time", this._energy_time);
    } else {
      return void (Date.now() - this._energy_time < r.GameSetting.energy_conf.recovery_mil_sec || (this._energy_time += r.GameSetting.energy_conf.recovery_mil_sec, this._energy += 1, h.LocalData.setValue("energy_time", this._energy_time), h.LocalData.setValue("energy", this._energy), c.App.event.emit(p.default.On_Engery_Change), this.recoveryEnergy()));
    }
  }
};
_.prototype.getSkinVideoNum = function (t, e) {
  return this._skin_videos[t + "_" + e] || 0;
};
_.prototype.addSkinVideoNum = function (t, e) {
  var o;
  var i;
  i = t + "_" + e;
  o = this._skin_videos[i] || 0;
  this._skin_videos[i] = o += 1;
  h.LocalData.setValue("skin_videos", this._skin_videos);
};
_.prototype.useEnergy = function (t) {
  return 0 == r.GameSetting.is_use_energy || (t = t || r.GameSetting.energy_conf.use_value, !(this._energy < t || (this._energy -= t, h.LocalData.setValue("energy", this._energy), this._energy < r.GameSetting.energy_conf.default_value && 0 == this._energy_time && (this._energy_time = Date.now(), h.LocalData.setValue("energy_time", this._energy_time)), c.App.event.emit(p.default.On_Engery_Change), 0)));
};
_.prototype.addEnergy = function (t) {
  this._energy += t;
  h.LocalData.setValue("energy", this._energy);
  if (this._energy >= r.GameSetting.energy_conf.default_value) {
    this._energy_time = 0;
    h.LocalData.setValue("energy_time", this._energy_time);
  }
  c.App.event.emit(p.default.On_Engery_Change);
};
_.prototype.addProp = function (t, e, o) {
  undefined === o && (o = false);
  switch (t) {
    case i.PropItemType.Refresh:
      this._sxNum += e;
      h.LocalData.setValue("sxNum", this._sxNum);
      this._dl_first = 1;
      h.LocalData.setValue("dl_first", this._dl_first);
      break;
    case i.PropItemType.Tips:
      this._tsNum += e;
      h.LocalData.setValue("tsNum", this._tsNum);
      this._ts_first = 1;
      h.LocalData.setValue("ts_first", this._ts_first);
      break;
    case i.PropItemType.Time:
      this._jsNum += e;
      h.LocalData.setValue("jsNum", this._jsNum);
      break;
    case i.PropItemType.Lx:
      this._lxNum += e;
      h.LocalData.setValue("lxNum", this._lxNum);
      break;
    case i.PropItemType.Dl:
      this._dlNum += e;
      h.LocalData.setValue("dlNum", this._dlNum);
      break;
    case i.PropItemType.Hb:
      this._hbNum += e;
      h.LocalData.setValue("hbNum", this._hbNum);
      break;
    case i.PropItemType.Kp:
      this._kpNum += e;
      h.LocalData.setValue("kpNum", this._kpNum);
  }
  o && d.EffectMgr.showTips2(t, e);
  c.App.event.emit(p.default.On_Prop_Num_Change);
};
_.prototype.useProp = function (t, e) {
  var o;
  var a;
  var r;
  var l;
  var u;
  var d;
  var _;
  var f;
  var m;
  var y;
  undefined === e && (e = 1);
  a = false;
  switch (t) {
    case i.PropItemType.Refresh:
      this._sxNum >= e && (this._sxNum -= e, h.LocalData.setValue("sxNum", this._sxNum), a = true, s.GameCtrl.mode == i.GameMode.Normal && null != (d = c.App.track) && d.trackEvent("refresh_" + this.ptLv), s.GameCtrl.mode == i.GameMode.Level && null != (f = c.App.track) && f.trackEvent("cg_refresh_" + this.cgLv), i.GameMode.Endless == s.GameCtrl.mode) && null != (l = c.App.track) && l.trackEvent(n.TrackEnums.ed_refresh);
      break;
    case i.PropItemType.Tips:
      this._tsNum >= e && (this._tsNum -= e, h.LocalData.setValue("tsNum", this._tsNum), a = true, s.GameCtrl.mode == i.GameMode.Normal && null != (_ = c.App.track) && _.trackEvent("tips_" + this.ptLv), i.GameMode.Endless == s.GameCtrl.mode) && null != (m = c.App.track) && m.trackEvent(n.TrackEnums.ed_tips);
      break;
    case i.PropItemType.Time:
      this._jsNum >= e && (this._jsNum -= e, h.LocalData.setValue("jsNum", this._jsNum), a = true, s.GameCtrl.mode == i.GameMode.Normal && null != (y = c.App.track) && y.trackEvent("delay_" + this.ptLv), s.GameCtrl.mode == i.GameMode.Level && null != (r = c.App.track) && r.trackEvent("cg_delay_" + this.cgLv), i.GameMode.Endless == s.GameCtrl.mode) && null != (o = c.App.track) && o.trackEvent(n.TrackEnums.ed_delay);
      break;
    case i.PropItemType.Lx:
      this._lxNum >= e && (this._lxNum -= e, h.LocalData.setValue("lxNum", this._lxNum), a = true, s.GameCtrl.mode == i.GameMode.Level) && null != (u = c.App.track) && u.trackEvent("cg_tips_" + this.cgLv);
      break;
    case i.PropItemType.Dl:
      if (this._dlNum >= e) {
        this._dlNum -= e;
        h.LocalData.setValue("dlNum", this._dlNum);
        a = true;
      }
      break;
    case i.PropItemType.Hb:
      if (this._hbNum >= e) {
        this._hbNum -= e;
        h.LocalData.setValue("hbNum", this._hbNum);
        a = true;
      }
      break;
    case i.PropItemType.Kp:
      if (this._kpNum >= e) {
        this._kpNum -= e;
        h.LocalData.setValue("kpNum", this._kpNum);
        a = true;
      }
  }
  c.App.event.emit(p.default.On_Prop_Num_Change);
  return a;
};
_.prototype.signIn = function (t, e) {
  var o;
  undefined === e && (e = 1);
  o = "";
  switch (t.type) {
    case 1:
      this.addProp(i.PropItemType.Refresh, t.value * e);
      o = "签到成功，获得打乱道具+" + t.value * e;
      break;
    case 2:
      this.addProp(i.PropItemType.Tips, t.value * e);
      o = "签到成功，获得提示道具+" + t.value * e;
      break;
    case 3:
      this.addProp(i.PropItemType.Time, t.value * e);
      o = "签到成功，获得加时道具+" + t.value * e;
      break;
    case 4:
      this.addEnergy(t.value * e);
      o = "签到成功，获得体力+" + t.value * e;
      break;
    case 5:
      a.SkinData.unlockRandomTheme() && (o = "签到成功，获得新主题");
      break;
    case 6:
      this.addProp(i.PropItemType.Lx, t.value * e);
      o = "签到成功，获得连消道具+" + t.value * e;
      break;
    case 7:
      this.addProp(i.PropItemType.Dl, t.value * e);
      o = "签到成功，获得打乱道具+" + t.value * e;
      break;
    case 8:
      this.addProp(i.PropItemType.Hb, t.value * e);
      o = "签到成功，获得回退道具+" + t.value * e;
      break;
    case 9:
      this.addProp(i.PropItemType.Kp, t.value * e);
      o = "签到成功，获得空瓶道具+" + t.value * e;
  }
  this._sign_date = Date.now();
  this._sign_num += 1;
  h.LocalData.setValue("sign_date", this._sign_date);
  h.LocalData.setValue("sign_num", this._sign_num);
  o && d.EffectMgr.showTips(o);
  c.App.event.emit(p.default.On_Sign_Update);
};
_.prototype.addScore = function (t) {
  if (t == i.GameMode.Normal) {
    this._ptScore += 1;
    h.LocalData.setValue("ptScore", this._ptScore);
  } else if (t == i.GameMode.Level) {
    this._cgScore += 1;
    h.LocalData.setValue("cgScore", this._cgScore);
    cc.sys.platform == cc.sys.WECHAT_GAME && wx.setUserCloudStorage && wx.setUserCloudStorage({
      KVDataList: [{
        key: "pt_score",
        value: this._cgScore + ""
      }]
    });
    c.App.platform.postMessage({
      cmd: "update",
      value: this._cgScore + ""
    });
  } else {
    t == i.GameMode.Endless && (this._wjScore += 1, h.LocalData.setValue("wjScore", this._wjScore), cc.sys.platform == cc.sys.WECHAT_GAME) && wx.setUserCloudStorage && wx.setUserCloudStorage({
      KVDataList: [{
        key: "wj_score",
        value: this._wjScore + ""
      }]
    });
  }
  c.App.event.emit(p.default.On_Score_Change);
};
_.prototype.pass = function (t) {
  if (t == i.GameMode.Normal) {
    this._ptLv += 1;
    h.LocalData.setValue("ptLv", this._ptLv);
    l.NetMgr.upCustoms();
  } else if (t == i.GameMode.Level) {
    this._cgLv += 1, h.LocalData.setValue("cgLv", this._cgLv), exports.UserData.addRank(4);
  }
};
_.prototype.setCgLv = function (t) {
  this._cgLv = t;
  h.LocalData.setValue("cgLv", this._cgLv);
};
_.prototype.getDayShareReward = function () {
  this._day_share = Date.now();
  h.LocalData.setValue("day_share", this._day_share);
  this.addProp(i.PropItemType.Refresh, 1);
};
_.prototype.getFavoriteReward = function () {
  var t;
  var e;
  var o;
  var n;
  this._favorite = Date.now();
  h.LocalData.setValue("favorite", this._favorite);
  t = (null == (n = r.GameSetting.tj_reward) ? undefined : n.type) || 1;
  e = (null == (o = r.GameSetting.tj_reward) ? undefined : o.value) || 1;
  switch (t) {
    case i.PropItemType.Refresh:
    case i.PropItemType.Tips:
    case i.PropItemType.Time:
    case i.PropItemType.Dl:
    case i.PropItemType.Hb:
    case i.PropItemType.Kp:
      this.addProp(t, e);
      break;
    case 100:
      this.addEnergy(e);
  }
};
_.prototype.getInviteReward = function () {
  this._inv_num += 1;
  h.LocalData.setValue("inv_num", this._inv_num);
  this.addProp(i.PropItemType.Refresh, 1);
  this.addProp(i.PropItemType.Lx, 1);
  this.addProp(i.PropItemType.Time, 1);
};
u = _;
exports.UserData = new u();