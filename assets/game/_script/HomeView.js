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
var g;
var def_HomeView;
var b;
var w;
var A;
var L;
var S;
var C;
var E;
var K;
p = require("Breath");
f = require("App");
n = require("UIMgr");
w = require("DateUtil");
g = require("BasePanel");
a = require("GameCtrl");
S = require("GameSetting");
m = require("LocalData");
i = require("NetData");
A = require("SkinData");
r = require("UserData");
u = require("GameEnums");
h = require("TrackEnums");
s = require("EventTypes");
c = require("UIHelper");
L = require("EffectMgr");
_ = require("GameMgr");
d = require("NetMgr");
K = require("GameStrings");
y = (b = cc._decorator).ccclass;
l = b.property;
C = g.default;
E = function () {
  var t;
  (t = null !== C && C.apply(this, arguments) || this).btnSound = null;
  t.sound_op = null;
  t.sound_cl = null;
  t.btnNew = null;
  t.btnPt = null;
  t.btnWj = null;
  t.btnDay = null;
  t.btnInvite = null;
  t.btnSkin = null;
  t.btnRank = null;
  t.btnCollect = null;
  t.btnShare = null;
  t.btnSC = null;
  t.btnZm = null;
  t.btnTz = null;
  t.Tzqp = null;
  t.TzNumLab = null;
  t.dayHd = null;
  t.skin_hd = null;
  t.dayBreath = null;
  t.skinBreath = null;
  t.levelLab = null;
  t.debug = null;
  t.levelEdit = null;
  t.btnGo = null;
  t.btnDy = null;
  t.btnPy = null;
  t.btnFeedBack = null;
  t.isFirst = true;
  t.isClickPlay = false;
  t.isCheckDy = true;
  return t;
};
__extends(E, C);
E.prototype.onLoad = function () {
  var t;
  var e;
  null != (t = f.App.track) && t.trackEvent(h.TrackEnums.home);
  e = this.Tzqp.getChildByName("layout");
  cc.tween(e).sequence(cc.tween().to(.1, {
    scale: .9
  }), cc.tween().to(.1, {
    scale: 1.1
  }), cc.tween().to(.1, {
    scale: 1
  })).delay(1).union().repeatForever().start();
  this.debug.active = 101 == window.test;
  this.btnFeedBack.active = 1 == S.GameSetting.show_feedBack;
};
E.prototype.onEnable = function () {
  this.udpateView();
  this.isClickPlay = false;
  this.isFirst || this.checkSkin();
  this.checkSign();
  this.checkSkinHd();
  this.isFirst = false;
};
E.prototype.onDisable = function () {
  this.unscheduleAllCallbacks();
  this.hideAuth();
  this.hidePyq();
};
E.prototype.udpateView = function () {
  this.TzNumLab.string = i.NetData.tzNum + "";
  this.checkDy();
  this.levelLab.string = K.default.get("level_pattern", { 0: r.UserData.cgLv });
  this.onViewChange();
};
E.prototype.checkSkin = function () {
  A.SkinData.isAllUnlock() || 1 != S.GameSetting.back_show_skin || f.App.gui.openUI(c.UIEnum.SkinView);
};
E.prototype.checkSign = function () {
  var t;
  t = w.default.compare(r.UserData.sign_date, Date.now());
  this.dayHd.active = !t;
  if (t) {
    this.dayBreath.stopEff();
  } else {
    this.dayBreath.playEff();
  }
};
E.prototype.checkSkinHd = function () {
  var t;
  t = A.SkinData.isAllUnlock();
  this.skin_hd.active = !t;
  if (t) {
    this.skinBreath.stopEff();
  } else {
    this.skinBreath.playEff();
  }
};
E.prototype.initEvent = function () {
  this.on(this.btnSound, this.onBtnSoundClick, this);
  this.on(this.btnNew, this.onBtnNewClick, this);
  this.on(this.btnPt, this.onBtnPtClick, this);
  this.on(this.btnWj, this.onBtnWjClick, this);
  this.on(this.btnDay, this.onBtnDayClick, this);
  this.on(this.btnInvite, this.onBtnInviteClick, this);
  this.on(this.btnSkin, this.onBtnSkinClick, this);
  this.on(this.btnRank, this.onBtnRankClick, this);
  this.on(this.btnShare, this.onBtnShareClick, this);
  this.on(this.btnSC, this.onBtnSCClick, this);
  this.on(this.btnTz, this.onBtnTzClick, this);
  this.on(this.btnZm, this.onBtnZmClick, this);
  this.on(this.btnCollect, this.onBtnCollectClick, this);
  this.on(this.btnGo, this.onBtnGoClick, this);
  this.on(this.btnDy, this.onBtnDyClick, this);
  this.on(this.btnPy, this.onBtnPyClick, this);
  this.on(this.btnFeedBack, this.onBtnFeedBackClick, this);
  f.App.event.on(s.default.USER_AUTH, this.onUserAuth, this);
  f.App.event.on(s.default.VIEW_OPEN, this.onViewChange, this);
  f.App.event.on(s.default.VIEW_CLOSE, this.onViewChange, this);
  f.App.event.on(s.default.On_Tz_Num_Update, this.onTzUpdate, this);
  f.App.event.on(s.default.On_Sign_Update, this.checkSign, this);
  f.App.event.on(s.default.On_Change_Skin, this.checkSkinHd, this);
  f.App.event.on(s.default.On_Game_Play, this.onBtnPtClick, this);
  f.App.event.on(s.default.CLUB_BUTTON_CLICK, this.onBtnPyClick, this);
};
E.prototype.checkDy = function () {
  this.btnDy.active = _.GameMgr.isDy;
};
E.prototype.onBtnDyClick = function () {
  var t;
  var e;
  e = this;
  if (cc.sys.platform == cc.sys.WECHAT_GAME && wx.requestSubscribeSystemMessage) {
    null != (t = f.App.track) && t.trackEvent("dygx");
    wx.requestSubscribeSystemMessage({
      msgTypeList: ["SYS_MSG_TYPE_WHATS_NEW"],
      success: function (t) {
        console.log("订阅结果", t);
        _.GameMgr.isDy = false;
        e.btnDy.active = false;
        _.GameMgr.isDy = false;
      }
    });
  }
};
E.prototype.onBtnFeedBackClick = function () {};
E.prototype.onBtnPyClick = function () {
  var t;
  null != (t = f.App.track) && t.trackEvent("yxq");
};
E.prototype.onBtnGoClick = function () {
  var t;
  if (t = this.levelEdit.string) {
    r.UserData.setCgLv(parseInt(t));
    this.onBtnPtClick();
  }
};
E.prototype.onTzUpdate = function () {
  this.TzNumLab.string = i.NetData.tzNum + "";
};
E.prototype.onUserAuth = function (t) {
  m.LocalData.setValue("nick_name", t.nickName);
  m.LocalData.setValue("head_url", t.avatarUrl);
  d.NetMgr.setUserInfo();
  this.hideAuth();
};
E.prototype.onViewChange = function () {
  var t;
  t = f.App.gui.getLastNode(n.LayerEnum.TOP_LAYER);
  this.unscheduleAllCallbacks();
  if (!t && f.App.gui.hasUI(c.UIEnum.HomeView)) {
    this.showAuth();
    this.showPyq();
  } else {
    this.hideAuth();
    this.hidePyq();
  }
};
E.prototype.showAuth = function () {
  var t;
  t = this;
  m.LocalData.getValue("head_url") || this.scheduleOnce(function () {
    f.App.platform.createAuthorizeBtn(t.btnRank);
  }, .05);
};
E.prototype.hideAuth = function () {
  f.App.platform.removeAuthBtn();
};
E.prototype.showPyq = function () {
  var t;
  t = this;
  this.scheduleOnce(function () {
    f.App.platform.showClubButton(t.btnPy, {
      image: "https://cdn.gzgame99.cn/bottle/wx/icon/yxq.png"
    });
  });
};
E.prototype.hidePyq = function () {
  f.App.platform.hideClubButton();
};
E.prototype.onBtnSoundClick = function () {
  f.App.gui.openUI(c.UIEnum.SettingView, {
    from: "home"
  });
};
E.prototype.onBtnNewClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          if (this.isClickPlay) {
            return [2];
          } else {
            if (0 == r.UserData.energy) {
              return f.App.gui.openUI(c.UIEnum.EnergyView), [2];
            } else {
              return this.isClickPlay = true, a.GameCtrl.mode = u.GameMode.Course, [4, a.GameCtrl.addGame()];
            }
          }
        case 1:
          t.sent();
          f.App.gui.closeUI(c.UIEnum.HomeView);
          return [2];
      }
    });
  });
};
E.prototype.onBtnPtClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          if (this.isClickPlay) {
            return [2];
          } else {
            if (0 == r.UserData.energy) {
              return f.App.gui.openUI(c.UIEnum.EnergyView), [2];
            } else {
              return this.isClickPlay = true, a.GameCtrl.mode = u.GameMode.Level, [4, a.GameCtrl.addGame()];
            }
          }
        case 1:
          t.sent();
          f.App.gui.closeUI(c.UIEnum.HomeView);
          return [2];
      }
    });
  });
};
E.prototype.onBtnWjClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, _.GameMgr.showVideoAd()];
        case 1:
          if (1 != t.sent()) {
            return [2];
          } else {
            return a.GameCtrl.mode = u.GameMode.Endless, [4, a.GameCtrl.addGame()];
          }
        case 2:
          t.sent();
          f.App.gui.closeUI(c.UIEnum.HomeView);
          return [2];
      }
    });
  });
};
E.prototype.onBtnDayClick = function () {
  f.App.gui.openUI(c.UIEnum.SignInView);
};
E.prototype.onBtnInviteClick = function () {};
E.prototype.onBtnSkinClick = function () {
  var t;
  null != (t = f.App.track) && t.trackEvent("skin");
  f.App.gui.openUI(c.UIEnum.SkinView);
};
E.prototype.onBtnRankClick = function () {};
E.prototype.onBtnShareClick = function () {};
E.prototype.onBtnSCClick = function () {};
E.prototype.onBtnTzClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          if (r.UserData.cgLv <= S.GameSetting.tz_unlock_lv) {
            return L.EffectMgr.showTips(K.default.get("unlock_at_level", { 0: S.GameSetting.tz_unlock_lv })), [2];
          } else {
            if (this.isClickPlay) {
              return [2];
            } else {
              if (0 == r.UserData.energy) {
                return f.App.gui.openUI(c.UIEnum.EnergyView), [2];
              } else {
                return this.isClickPlay = true, a.GameCtrl.mode = u.GameMode.Normal, [4, a.GameCtrl.addGame()];
              }
            }
          }
        case 1:
          t.sent();
          f.App.gui.closeUI(c.UIEnum.HomeView);
          return [2];
      }
    });
  });
};
E.prototype.onBtnZmClick = function () {};
E.prototype.onBtnCollectClick = function () {
  var t;
  null != (t = f.App.track) && t.trackEvent("coll");
  f.App.gui.openUI(c.UIEnum.CollectView);
};
__decorate([l(cc.Node)], E.prototype, "btnSound", undefined);
__decorate([l(cc.Node)], E.prototype, "sound_op", undefined);
__decorate([l(cc.Node)], E.prototype, "sound_cl", undefined);
__decorate([l(cc.Node)], E.prototype, "btnNew", undefined);
__decorate([l(cc.Node)], E.prototype, "btnPt", undefined);
__decorate([l(cc.Node)], E.prototype, "btnWj", undefined);
__decorate([l(cc.Node)], E.prototype, "btnDay", undefined);
__decorate([l(cc.Node)], E.prototype, "btnInvite", undefined);
__decorate([l(cc.Node)], E.prototype, "btnSkin", undefined);
__decorate([l(cc.Node)], E.prototype, "btnRank", undefined);
__decorate([l(cc.Node)], E.prototype, "btnCollect", undefined);
__decorate([l(cc.Node)], E.prototype, "btnShare", undefined);
__decorate([l(cc.Node)], E.prototype, "btnSC", undefined);
__decorate([l(cc.Node)], E.prototype, "btnZm", undefined);
__decorate([l(cc.Node)], E.prototype, "btnTz", undefined);
__decorate([l(cc.Node)], E.prototype, "Tzqp", undefined);
__decorate([l(cc.Label)], E.prototype, "TzNumLab", undefined);
__decorate([l(cc.Node)], E.prototype, "dayHd", undefined);
__decorate([l(cc.Node)], E.prototype, "skin_hd", undefined);
__decorate([l(p.default)], E.prototype, "dayBreath", undefined);
__decorate([l(p.default)], E.prototype, "skinBreath", undefined);
__decorate([l(cc.Label)], E.prototype, "levelLab", undefined);
__decorate([l(cc.Node)], E.prototype, "debug", undefined);
__decorate([l(cc.EditBox)], E.prototype, "levelEdit", undefined);
__decorate([l(cc.Node)], E.prototype, "btnGo", undefined);
__decorate([l(cc.Node)], E.prototype, "btnDy", undefined);
__decorate([l(cc.Node)], E.prototype, "btnPy", undefined);
__decorate([l(cc.Node)], E.prototype, "btnFeedBack", undefined);
def_HomeView = __decorate([y], E);
exports.default = def_HomeView;