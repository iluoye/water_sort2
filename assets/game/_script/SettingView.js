var i;
var n;
var a;
var def_SettingView;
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
var K;
a = require("App");
s = require("BasePanel");
p = require("GameCtrl");
l = require("GameSetting");
i = require("LocalData");
n = require("UserData");
c = require("EventTypes");
d = require("UIHelper");
u = require("EffectMgr");
require("GameMgr");
K = require("GameStrings");
f = (h = cc._decorator).ccclass;
_ = h.property;
m = s.default;
y = function () {
  var t;
  (t = null !== m && m.apply(this, arguments) || this).panel = null;
  t.btnSoundOn = null;
  t.btnSoundOff = null;
  t.btnMusicOn = null;
  t.btnMusicOff = null;
  t.btnVibrateOn = null;
  t.btnVibrateOff = null;
  t.btnBack = null;
  t.btnReplay = null;
  t.btnClose = null;
  t.btns = null;
  t.btnFeedBack = null;
  t.versionLabel = null;
  t.idLab = null;
  t.lvEditBox = null;
  t.btnGo = null;
  t.debug = null;
  // 语言切换
  t.btnLang = null;
  t.langLab = null;
  return t;
};
__extends(y, m);
y.prototype.onEnable = function () {
  this.btnFeedBack.active = 1 == l.GameSetting.show_feedBack;
  p.GameCtrl.gamePause();
  this.updateView();
  this.idLab.string = K.default.get("player_id") + " " + a.App.http.getOpenId();
  this.debug.active = 101 == window.test;
};
y.prototype.onDisable = function () {};
y.prototype.updateView = function () {
  var t;
  var e;
  var o;
  var n;
  t = 1 == i.LocalData.getValue("sound");
  o = 1 == i.LocalData.getValue("music");
  a.App.sound.updateSetting(o, t);
  this.btnSoundOn.active = t;
  this.btnSoundOff.active = !t;
  this.btnMusicOn.active = o;
  this.btnMusicOff.active = !o;
  e = 1 == i.LocalData.getValue("vibrate");
  this.btnVibrateOn.active = e;
  this.btnVibrateOff.active = !e;
  if ("home" == (null == (n = this._viewData) ? undefined : n.from)) {
    this.btns.active = false;
    this.panel.height = 320;
  } else {
    this.btns.active = true;
    this.panel.height = 460;
  }
  this.versionLabel.string = K.default.get("version", window.version);
  // 更新语言按钮显示
  this.updateLangBtn();
};

y.prototype.updateLangBtn = function () {
  if (this.langLab) {
    var currentLang = K.default.getCurrentLang();
    if (currentLang === "zh_CN") {
      this.langLab.string = "中文";
    } else {
      this.langLab.string = "English";
    }
  }
};

y.prototype.onBtnLangClick = function () {
  var newLang = K.default.toggleLang();
  this.updateLangBtn();
  // 刷新版本号显示（因为它使用本地化文本）
  this.versionLabel.string = K.default.get("version", window.version);
  // 提示语言已切换
  u.EffectMgr.showTips(newLang === "zh_CN" ? "已切换为中文" : "Language changed to English");
};
y.prototype.playIn = function () {
  return __awaiter(this, undefined, Promise, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, u.EffectMgr.viewOpenAnim(this.panel, 1.8)];
        case 1:
          t.sent();
          m.prototype.playIn.call(this);
          return [2];
      }
    });
  });
};
y.prototype.initEvent = function () {
  this.on(this.btnSoundOn, this.onBtnSoundClick, this);
  this.on(this.btnSoundOff, this.onBtnSoundClick, this);
  this.on(this.btnMusicOn, this.onBtnMusicClick, this);
  this.on(this.btnMusicOff, this.onBtnMusicClick, this);
  this.on(this.btnVibrateOn, this.onBtnVibrateClick, this);
  this.on(this.btnVibrateOff, this.onBtnVibrateClick, this);
  this.on(this.btnBack, this.onBtnBackClick, this);
  this.on(this.btnReplay, this.onBtnReplayClick, this);
  this.on(this.btnClose, this.onBtnCloseClick, this);
  this.on(this.btnFeedBack, this.onBtnFeedBackClick, this);
  this.on(this.idLab.node, this.onIdLabClick, this);
  this.on(this.btnGo, this.onBtnGoClick, this);
  // 语言切换按钮
  if (this.btnLang) {
    this.on(this.btnLang, this.onBtnLangClick, this);
  }
};
y.prototype.onIdLabClick = function () {
  cc.sys.platform == cc.sys.WECHAT_GAME && wx.setClipboardData({
    data: a.App.http.getOpenId(),
    success: function () {
      console.log("复制到粘贴板");
    }
  });
};
y.prototype.onBtnGoClick = function () {
  var t;
  t = parseInt(this.lvEditBox.string);
  n.UserData.setCgLv(t = t < 1 ? 1 : t);
  a.App.gui.closeUI(d.UIEnum.SettingView);
  a.App.event.emit(c.default.On_Game_Play);
};
y.prototype.onBtnVibrateClick = function () {
  var t;
  t = i.LocalData.getValue("vibrate");
  i.LocalData.setValue("vibrate", 1 == t ? 0 : 1);
  this.updateView();
};
y.prototype.onBtnBackClick = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, a.App.gui.openUI(d.UIEnum.HomeView)];
        case 1:
          t.sent();
          p.GameCtrl.removeGame();
          a.App.gui.closeUI(d.UIEnum.SettingView);
          return [2];
      }
    });
  });
};
y.prototype.onBtnReplayClick = function () {
  var t;
  t = this;
  if (n.UserData.useEnergy()) {
    a.App.gui.closeUI(d.UIEnum.SettingView);
    a.App.event.emit(c.default.On_Game_Replay);
  } else {
    a.App.gui.openUI(d.UIEnum.EnergyView, {
      callback: function (e) {
        return __awaiter(t, undefined, undefined, function () {
          return __generator(this, function () {
            e && this.onBtnReplayClick();
            return [2];
          });
        });
      }
    });
  }
};
y.prototype.onBtnCloseClick = function () {
  var t;
  "home" != (null == (t = this._viewData) ? undefined : t.from) && p.GameCtrl.gameResume();
  a.App.gui.closeUI(d.UIEnum.SettingView);
};
y.prototype.onBtnFeedBackClick = function () {};
y.prototype.onBtnSoundClick = function () {
  var t;
  t = i.LocalData.getValue("sound");
  i.LocalData.setValue("sound", 1 == t ? 0 : 1);
  this.updateView();
};
y.prototype.onBtnMusicClick = function () {
  var t;
  t = i.LocalData.getValue("music");
  i.LocalData.setValue("music", 1 == t ? 0 : 1);
  this.updateView();
};
__decorate([_(cc.Node)], y.prototype, "panel", undefined);
__decorate([_(cc.Node)], y.prototype, "btnSoundOn", undefined);
__decorate([_(cc.Node)], y.prototype, "btnSoundOff", undefined);
__decorate([_(cc.Node)], y.prototype, "btnMusicOn", undefined);
__decorate([_(cc.Node)], y.prototype, "btnMusicOff", undefined);
__decorate([_(cc.Node)], y.prototype, "btnVibrateOn", undefined);
__decorate([_(cc.Node)], y.prototype, "btnVibrateOff", undefined);
__decorate([_(cc.Node)], y.prototype, "btnBack", undefined);
__decorate([_(cc.Node)], y.prototype, "btnReplay", undefined);
__decorate([_(cc.Node)], y.prototype, "btnClose", undefined);
__decorate([_(cc.Node)], y.prototype, "btns", undefined);
__decorate([_(cc.Node)], y.prototype, "btnFeedBack", undefined);
__decorate([_(cc.Label)], y.prototype, "versionLabel", undefined);
__decorate([_(cc.Label)], y.prototype, "idLab", undefined);
__decorate([_(cc.EditBox)], y.prototype, "lvEditBox", undefined);
__decorate([_(cc.Node)], y.prototype, "btnGo", undefined);
__decorate([_(cc.Node)], y.prototype, "debug", undefined);
__decorate([_(cc.Node)], y.prototype, "btnLang", undefined);
__decorate([_(cc.Label)], y.prototype, "langLab", undefined);
def_SettingView = __decorate([f], y);
exports.default = def_SettingView;