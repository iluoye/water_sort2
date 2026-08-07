var i;
var n;
var a;
var r;
var s;
var c;
var l;
exports.SkinData = undefined;
c = require("App");
r = require("ArrayUtil");
n = require("EventTypes");
s = require("ConfData");
a = require("LocalData");
l = function () {
  this._bot_skin = 0;
  this._theme_skin = 0;
  this._color_skin = 0;
  this._bot_list = null;
  this._theme_list = null;
  this._color_list = null;
};
Object.defineProperty(l.prototype, "bot_skin", {
  get: function () {
    return this._bot_skin;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(l.prototype, "theme_skin", {
  get: function () {
    return this._theme_skin;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(l.prototype, "color_skin", {
  get: function () {
    return this._color_skin;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(l.prototype, "bot_list", {
  get: function () {
    return this._bot_list;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(l.prototype, "theme_list", {
  get: function () {
    return this._theme_list;
  },
  enumerable: false,
  configurable: true
});
Object.defineProperty(l.prototype, "color_list", {
  get: function () {
    return this._color_list;
  },
  enumerable: false,
  configurable: true
});
l.prototype.initData = function () {
  this._bot_skin = a.LocalData.getValue("bot_skin");
  this._theme_skin = a.LocalData.getValue("theme_skin");
  this._color_skin = a.LocalData.getValue("color_skin");
  this._bot_list = a.LocalData.getValue("bot_list");
  this._theme_list = a.LocalData.getValue("theme_list");
  this._color_list = a.LocalData.getValue("color_list");
  if (4 != this._bot_skin) {
    this._bot_skin = 4;
    this._bot_list = [4];
    a.LocalData.setValue("bot_skin", this._bot_skin);
    a.LocalData.setValue("bot_list", this._bot_list);
  }
  if (0 == this._theme_skin) {
    this._theme_skin = 1;
    this._theme_list = [1];
    a.LocalData.setValue("theme_skin", this._theme_skin);
    a.LocalData.setValue("theme_list", this._theme_list);
  }
  if (0 == this._color_skin) {
    this._color_skin = 1;
    this._color_list = [1];
    a.LocalData.setValue("color_skin", this._color_skin);
    a.LocalData.setValue("color_list", this._color_list);
  }
};
l.prototype.unlockSkin = function (t, e) {
  var o;
  if (1 == t) {
    if (-1 == this._bot_list.indexOf(e)) {
      this._bot_list.push(e), a.LocalData.setValue("bot_skin", e), a.LocalData.setValue("bot_list", this._bot_list);
    }
  } else if (2 == t) {
    -1 == this._theme_list.indexOf(e) && (this._theme_list.push(e), a.LocalData.setValue("theme_skin", e), a.LocalData.setValue("theme_list", this._theme_list), null != (o = c.App.track)) && o.trackEvent("skin_unlock_bg" + e);
  } else if (3 == t && -1 == this._color_list.indexOf(e)) {
    this._color_list.push(e), a.LocalData.setValue("color_skin", e), a.LocalData.setValue("color_list", this._color_list);
  }
  this.usingSkin(t, e);
  c.App.event.emit(n.default.On_Change_Skin, {
    type: t,
    id: e
  });
};
l.prototype.unlockRandomTheme = function () {
  var t = s.ConfData.skinConf.getThemeList();
  var e = [];
  for (var o = 0; o < t.length; o++) {
    this.theme_list.includes(t[o].id) || e.push(t[o].id);
  }
  0 < e.length && r.default.shuffle(e);
  this.unlockSkin(2, e[0]);
  return 0 < e.length;
};
l.prototype.usingSkin = function (t, e) {
  if (1 == t) {
    if (this._bot_list.includes(e)) {
      this._bot_skin = e, a.LocalData.setValue("bot_skin", this._bot_skin);
    }
  } else if (2 == t) {
    if (this._theme_list.includes(e)) {
      this._theme_skin = e, a.LocalData.setValue("theme_skin", this._theme_skin);
    }
  } else if (3 == t && this._color_list.includes(e)) {
    this._color_skin = e, a.LocalData.setValue("color_skin", this._color_skin);
  }
  c.App.event.emit(n.default.On_Change_Skin, {
    type: t,
    id: e
  });
};
l.prototype.isAllUnlock = function () {
  var t = s.ConfData.skinConf.getBottleList();
  for (var e = 0; e < t.length; e++) {
    if (-1 == this._bot_list.indexOf(t[e].id)) {
      return false;
    }
  }
  t = s.ConfData.skinConf.getThemeList();
  for (e = 0; e < t.length; e++) {
    if (-1 == this._theme_list.indexOf(t[e].id)) {
      return false;
    }
  }
  t = s.ConfData.skinConf.getColorList();
  for (e = 0; e < t.length; e++) {
    if (-1 == this._color_list.indexOf(t[e].id)) {
      return false;
    }
  }
  return true;
};
l.prototype.unlockAll = function () {
  s.ConfData.skinConf.getBottleList();
  var t = s.ConfData.skinConf.getThemeList();
  for (var e = 0; e < t.length; e++) {
    this.unlockSkin(2, t[e].id);
  }
};
i = l;
exports.SkinData = new i();