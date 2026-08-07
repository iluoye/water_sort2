var i;
var n;
var a;
var r;
var s;
var c;
var l;
var $9Ad_Data_BaseAD_TYPE = require("Ad_Data_Base").AD_TYPE;
var $9Ad_Mgrdefault = require("Ad_Mgr").default;
exports.GameMgr = undefined;
s = require("App");
require("GameCtrl");
c = require("GameSetting");
i = require("LocalData");
a = require("UserData");
r = require("EventTypes");
(l = function () {
  this.isDy = false;
  this.guideStep = 0;
  this._isGm = false;
  this.showNum = 0;
}).prototype.onUpdate = function (t) {
  this.onEnergyUpdate(t);
};
Object.defineProperty(l.prototype, "isGm", {
  get: function () {
    return this._isGm;
  },
  set: function (t) {
    this._isGm = t;
  },
  enumerable: false,
  configurable: true
});
l.prototype.onEnergyUpdate = function () {
  if (0 < a.UserData.energy_time) {
    Date.now() - a.UserData.energy_time >= c.GameSetting.energy_conf.recovery_mil_sec && a.UserData.recoveryEnergy();
    if (0 < a.UserData.energy_time) {
      s.App.event.emit(r.default.On_Update_Energy_time, {
        ms: c.GameSetting.energy_conf.recovery_mil_sec - (Date.now() - i.LocalData.getValue("energy_time")),
        isEnd: false
      });
    } else {
      s.App.event.emit(r.default.On_Update_Energy_time, {
        ms: 0,
        isEnd: true
      });
    }
  }
};
l.prototype.vibrateShort = function () {
  1 == i.LocalData.getValue("vibrate") && s.App.platform.vibrateShort();
};
l.prototype.ocCallBack = function () {};
l.prototype.showVideoAd = function () {
  var t = this;
  return new Promise(function (e) {
    t.ocCallBack = function () {
      e(true);
    };
    $9Ad_Mgrdefault.Instance.Show_Ad($9Ad_Data_BaseAD_TYPE.Video, t, t.ocCallBack);
  });
};
l.prototype.showInterstitialAd = function () {};
n = l;
exports.GameMgr = new n();