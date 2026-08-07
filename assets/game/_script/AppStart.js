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
var f;
var m;
var y;
var def_AppStart;
var v;
var b;
var w;
var A;
var L;
i = require("App");
s = require("UIMgr");
u = require("GameCtrl");
h = require("ExptData");
c = require("GameSetting");
n = require("LocalData");
_ = require("SkinData");
a = require("UserData");
m = require("GameEnums");
y = require("EventTypes");
f = require("NetHelper");
r = require("UIHelper");
p = require("EffectMgr");
w = require("GameMgr");
l = require("NetMgr");
d = require("ResUtils");
b = (v = cc._decorator).ccclass;
v.property;
A = cc.Component;
L = function () {
  var t;
  (t = null !== A && A.apply(this, arguments) || this).isReady = false;
  return t;
};
__extends(L, A);
L.prototype.onLoad = function () {
  var t;
  t = this;
  i.App.init();
  r.default.initialize();
  f.default.initialize();
  l.NetMgr.login();
  i.App.event.on(y.default.LAUNCH_LOAD_COMPLETE, function () {
    return __awaiter(t, undefined, undefined, function () {
      return __generator(this, function () {
        this.init();
        this.initData();
        this.gameStart();
        return [2];
      });
    });
  }, this);
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.getSetting({
    withSubscriptions: true,
    success: function (t) {
      var e;
      var o;
      var i;
      var n;
      console.log("getSetting", t);
      console.log("getSetting", "SYS_MSG_TYPE_INTERACTIVE", null == (o = null == (e = null == t ? undefined : t.subscriptionsSetting) ? undefined : e.itemSettings) ? undefined : o.SYS_MSG_TYPE_INTERACTIVE);
      null == (null == (n = null == (i = null == t ? undefined : t.subscriptionsSetting) ? undefined : i.itemSettings) ? undefined : n.SYS_MSG_TYPE_WHATS_NEW) && (w.GameMgr.isDy = true);
    }
  });
};
L.prototype.init = function () {
  p.EffectMgr.initLayer(i.App.gui.getLayer(s.LayerEnum.TIPS_LAYER));
};
L.prototype.initData = function () {
  a.UserData.initData();
  _.SkinData.initData();
  h.ExptData.init();
  i.App.sound.updateSetting(1 == n.LocalData.getValue("music"), 1 == n.LocalData.getValue("sound"));
  i.App.platform.initShare(c.GameSetting.share_info, c.GameSetting.share_time);
  i.App.platform.initInterstitialAd(c.GameSetting.splash_ids[0]);
};
L.prototype.gameStart = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          if (1 == a.UserData.cgLv || c.GameSetting.is_enter_cg && (!c.GameSetting.is_use_energy || 0 < a.UserData.energy)) {
            return u.GameCtrl.mode = m.GameMode.Level, [4, u.GameCtrl.addGame()];
          } else {
            return [3, 2];
          }
        case 1:
          t.sent();
          return [3, 4];
        case 2:
          return [4, i.App.gui.openUI(r.UIEnum.HomeView)];
        case 3:
          t.sent();
          t.label = 4;
        case 4:
          i.App.sound.playMusic(d.ResUtils.Audios.bgm, m.BundleType.Game);
          i.App.event.emit(y.default.FIRST_VIEW_SHOW);
          this.isReady = true;
          return [2];
      }
    });
  });
};
L.prototype.update = function (t) {
  if (this.isReady) {
    w.GameMgr.onUpdate(t);
    n.LocalData.onUpdate(t);
  }
};
def_AppStart = __decorate([b], L);
exports.default = def_AppStart;