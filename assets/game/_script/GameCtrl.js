exports.GameCtrl = undefined;
var $9App = require("App");
var $9UIMgr = require("UIMgr");
var $9ArrayUtil = require("ArrayUtil");
var $9MathUtil = require("MathUtil");
var $9ConfData = require("ConfData");
var $9GameSetting = require("GameSetting");
var $9NetData = require("NetData");
var $9SkinData = require("SkinData");
var $9UserData = require("UserData");
var $9GameConst = require("GameConst");
var $9GameEnums = require("GameEnums");
var $9TrackEnums = require("TrackEnums");
var $9EventTypes = require("EventTypes");
var $9UIHelper = require("UIHelper");
var $9GameMgr = require("GameMgr");
var $9ResUtils = require("ResUtils");
var $9BottleItem = require("BottleItem");
var $9BottleItem2 = require("BottleItem2");
var $9GameView2 = require("GameView2");
var A = function () {
  function t() {
    this._gridLayer = null;
    this._lockLayer = null;
    this._pourLayer = null;
    this._bottleLayer0 = null;
    this._shadownLayer = null;
    this._bottleLayer1 = null;
    this._bottleLayer2 = null;
    this._finishLayer = null;
    this._upEffectLayer = null;
    this._downEffectLayer = null;
    this._btContent = null;
    this.stepCount = 0;
    this.isDark = false;
    this.isRefresh = false;
    this.items = [];
    this.nextBt = null;
    this._mode = $9GameEnums.GameMode.Course;
    this.score = 0;
    this.maxScore = 0;
    this.delNum = 0;
    this._revive_times = 3;
    this._playTime = 0;
    this._maxTime = 0;
    this._isPause = true;
    this.colorList = null;
    this.awaitList = [];
    this.nextBot_pos = cc.v3(0, 52);
    this.nextBot_scale = .4;
    this.useStep = 0;
    this.boxList = [];
    this.levelData = null;
    this.prevStep = null;
    this.bottleList = [];
    this.gameNode = null;
    this.checkDelay = 0;
    this.winDelay = 0;
    this.curr_item = null;
  }
  Object.defineProperty(t.prototype, "mode", {
    get: function () {
      return this._mode;
    },
    set: function (t) {
      this._mode = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "revive_times", {
    get: function () {
      return this._revive_times;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "playTime", {
    get: function () {
      if (this._playTime < 0) {
        return 0;
      } else {
        return this._playTime;
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "maxTime", {
    get: function () {
      return this._maxTime;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(t.prototype, "isPause", {
    get: function () {
      return this._isPause;
    },
    set: function (t) {
      this._isPause = t;
      console.warn("状态", this._isPause, Date.now());
    },
    enumerable: false,
    configurable: true
  });
  t.prototype.addGame = function () {
    var t;
    return __awaiter(this, undefined, undefined, function () {
      var e;
      var o;
      var a;
      var r;
      var c;
      var l;
      return __generator(this, function (u) {
        switch (u.label) {
          case 0:
            o = e = null;
            if (this._mode != $9GameEnums.GameMode.Course) {
              return [3, 2];
            } else {
              return null != (t = $9App.App.track) && t.trackEvent($9TrackEnums.TrackEnums.course), [4, $9App.App.res.getNodeFromPool("views/games/CourseView", $9GameEnums.BundleType.Game)];
            }
          case 1:
            e = u.sent();
            return [3, 7];
          case 2:
            if (this._mode != $9GameEnums.GameMode.Level) {
              return [3, 5];
            } else {
              return a = $9SkinData.SkinData.theme_skin, r = $9ConfData.ConfData.skinConf.getSkinVo(2, a), [4, $9App.App.res.getSpriteFrame("res/skin/" + r.bg, $9GameEnums.BundleType.Game)];
            }
          case 3:
            o = u.sent();
            return [4, $9App.App.res.getNodeFromPool("views/games/GameView2", $9GameEnums.BundleType.Game)];
          case 4:
            e = u.sent();
            c = e.getComponent($9GameView2.default);
            if (c) {
              c.setBg(o);
            }
            return [3, 7];
          case 5:
            return [4, $9App.App.res.getNodeFromPool("views/games/GameView1", $9GameEnums.BundleType.Game)];
          case 6:
            e = u.sent();
            u.label = 7;
          case 7:
            this.removeGame();
            this.gameNode = e;
            l = $9App.App.gui.getLayer($9UIMgr.LayerEnum.GAME_LAYER);
            this.gameNode.parent = l;
            this.initEvent();
            return [2];
        }
      });
    });
  };
  t.prototype.initEvent = function () {
    $9App.App.event.targetOff(this);
    $9App.App.event.on($9EventTypes.default.On_Wh_Effect, this.onWhEffect, this);
    $9App.App.event.on($9EventTypes.default.On_Dl_Effect, this.onDlEffect, this);
    $9App.App.event.on($9EventTypes.default.On_Add_Bottle_Effect, this.onAddBottleEffect, this);
  };
  t.prototype.removeGame = function () {
    this.gameNode && $9App.App.res.putNodeToPool(this.gameNode);
  };
  t.prototype.onWhEffect = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            return [4, $9App.App.res.getNodeFromPool($9ResUtils.ResUtils.prefabs.WhEff, $9GameEnums.BundleType.Game)];
          case 1:
            (e = o.sent()).parent = this._upEffectLayer;
            e.position = t;
            return [2];
        }
      });
    });
  };
  t.prototype.onDlEffect = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      var o;
      return __generator(this, function (n) {
        switch (n.label) {
          case 0:
            return [4, $9App.App.res.getNodeFromPool($9ResUtils.ResUtils.prefabs.DlEff, $9GameEnums.BundleType.Game)];
          case 1:
            (e = n.sent()).parent = this._upEffectLayer;
            e.position = t;
            return [4, $9App.App.res.getNodeFromPool($9ResUtils.ResUtils.prefabs.DlEff2, $9GameEnums.BundleType.Game)];
          case 2:
            (o = n.sent()).parent = this._downEffectLayer;
            o.position = t;
            return [2];
        }
      });
    });
  };
  t.prototype.onAddBottleEffect = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            return [4, $9App.App.res.getNodeFromPool($9ResUtils.ResUtils.prefabs.AppearEff0, $9GameEnums.BundleType.Game)];
          case 1:
            (e = o.sent()).parent = this._downEffectLayer;
            e.position = t;
            return [4, $9App.App.res.getNodeFromPool($9ResUtils.ResUtils.prefabs.AppearEff1, $9GameEnums.BundleType.Game)];
          case 2:
            (e = o.sent()).parent = this._upEffectLayer;
            e.position = t;
            return [2];
        }
      });
    });
  };
  t.prototype.init = function (t) {
    this._gridLayer = t.gridLayer;
    this._lockLayer = t.lockLayer;
    this._pourLayer = t.pourLayer;
    this._bottleLayer0 = t.bottleLayer0;
    this._bottleLayer1 = t.bottleLayer1;
    this._shadownLayer = t.shadownLayer;
    this._bottleLayer2 = t.bottleLayer2;
    this._finishLayer = t.finishLayer;
    this._upEffectLayer = t.upEffectLayer;
    this._downEffectLayer = t.downEffectLayer;
    this._btContent = t.btContent;
  };
  t.prototype.clearDl = function () {
    var t;
    var e;
    var o;
    for (var n = (null == (t = this._upEffectLayer) ? undefined : t.children.length) - 1; 0 <= n; n--) {
      "dlEff" == (o = this._upEffectLayer.children[n]).name && $9App.App.res.putNodeToPool(o);
    }
    for (n = (null == (e = this._downEffectLayer) ? undefined : e.children.length) - 1; 0 <= n; n--) {
      "dlEff2" == (o = this._downEffectLayer.children[n]).name && $9App.App.res.putNodeToPool(o);
    }
  };
  t.prototype.playGame = function () {
    var t;
    var e;
    var o;
    var n;
    var a;
    var r;
    var s;
    var l;
    return __awaiter(this, undefined, undefined, function () {
      var p;
      return __generator(this, function (h) {
        switch (h.label) {
          case 0:
            this.score = 0;
            this.winDelay = 0;
            this.isDark = false;
            this.isRefresh = false;
            this.awaitList.length = 0;
            this.isPause = true;
            this._revive_times = $9GameSetting.GameSetting.revive_times;
            this.stepCount = Number.MAX_SAFE_INTEGER;
            this._mode == $9GameEnums.GameMode.Normal && (this.stepCount = $9GameSetting.GameSetting.pt_conf.step_count);
            this.prevStep = null;
            this.clearGame();
            this._lockLayer.active = true;
            if (this._mode == $9GameEnums.GameMode.Normal) {
              null != (t = $9App.App.track) && t.trackEvent($9TrackEnums.TrackEnums.tz);
              null != (e = $9App.App.track) && e.trackEvent("tz_play_" + $9UserData.UserData.ptLv);
              null != (o = $9App.App.track) && o.onStart(1e3 + $9UserData.UserData.ptLv);
            } else if (this._mode == $9GameEnums.GameMode.Level) {
              null != (n = $9App.App.track) && n.trackEvent($9TrackEnums.TrackEnums.cg);
              null != (a = $9App.App.track) && a.trackEvent("cg_play_" + $9UserData.UserData.cgLv);
              null != (r = $9App.App.track) && r.onStart($9UserData.UserData.cgLv);
            } else if (this._mode == $9GameEnums.GameMode.Endless) {
              null != (s = $9App.App.track) && s.trackEvent("wj_play"), null != (l = $9App.App.track) && l.onStart(1e4);
            }
            this.bottleList.length = 0;
            return [4, this.initGame()];
          case 1:
            h.sent();
            this._lockLayer.active = false;
            this.isPause = false;
            p = $9GameEnums.GameMode.Course != this._mode;
            p = ($9GameEnums.GameMode.Level != this._mode || 1 == $9GameSetting.GameSetting.cg_show_bottle) && p;
            if (p) {
              $9App.App.gui.openUI($9UIHelper.UIEnum.PropItemView, {
                propType: $9GameEnums.PropItemType.Bottle
              });
            }
            return [2];
        }
      });
    });
  };
  t.prototype.onUpdate = function (t) {
    var e;
    var o;
    if (!(this._isPause || -1 == this._playTime)) {
      o = this._playTime;
      this._playTime -= t;
      if (60 <= o && this._playTime < 60) {
        this.gamePause(), $9App.App.gui.openUI($9UIHelper.UIEnum.PropItemView, {
          propType: $9GameEnums.PropItemType.Time
        });
      }
      0 < this.awaitList.length && this._btContent && null != (e = this.nextBt) && e.isReady && this.flyIn(this.awaitList.shift());
      if (0 < this.winDelay) {
        this.winDelay -= t, this.winDelay <= 0 && (this._lockLayer.active = false, $9App.App.gui.closeUI($9UIHelper.UIEnum.ReviveView), this.gameWin());
      } else {
        this._mode != $9GameEnums.GameMode.Level && (0 < this.checkDelay ? this.checkDelay -= t : (this.checkDelay = .5, this.endCheck()));
      }
    }
  };
  t.prototype.getWaterNums = function () {
    var t = new Map();
    for (var e = 0; e < this.items.length; e++) {
      var o = this.items[e];
      if (!o.isFull() && !o.isSteel()) {
        var i = o.getColors();
        for (var n = 0; n < i.length; n++) {
          var a = i[n];
          var r = t.get(a) || 0;
          t.set(a, r + 1);
        }
      }
    }
    return t;
  };
  t.prototype.endCheck = function () {
    if (!(this._playTime <= 0 || this.stepCount <= 0) || this.winCheck()) {
      this.winCheck();
    } else {
      this.tryRevive(this._playTime <= 0 ? 1 : 2);
    }
  };
  t.prototype.winCheck = function () {
    var t;
    return this._mode != $9GameEnums.GameMode.Endless && !(this._mode == $9GameEnums.GameMode.Normal && 0 < this.colorList.length) && (this._mode == $9GameEnums.GameMode.Level ? (this.delNum >= this.maxScore ? (this._lockLayer.active = true, this.winDelay = .5) : this.items.every(function (t) {
      var e;
      return !t.node.active || 0 == (null == (e = t.getColors()) ? undefined : e.length);
    }) && (console.log("所有瓶子没水啦"), this._lockLayer.active = true, this.winDelay = .7, this.delNum = this.maxScore), this.delNum >= this.maxScore) : ((t = this.score >= this.maxScore) && (this._lockLayer.active = true, this.winDelay = .5), t));
  };
  t.prototype.initGame = function () {
    return __awaiter(this, undefined, undefined, function () {
      var t;
      var e;
      var o;
      var n;
      var a;
      var r;
      var s;
      var l;
      var p;
      var u;
      var _;
      var m;
      var g;
      var v;
      var b;
      var w;
      var A;
      var L;
      var S;
      var C;
      return __generator(this, function (E) {
        switch (E.label) {
          case 0:
            this._playTime = Number.MAX_SAFE_INTEGER;
            if (this._mode == $9GameEnums.GameMode.Normal) {
              this._playTime = $9GameSetting.GameSetting.pt_conf.sec;
            } else if (this._mode == $9GameEnums.GameMode.Endless) {
              this._playTime = $9GameSetting.GameSetting.wj_conf.sec;
            } else if (this._mode == $9GameEnums.GameMode.Level) {
              this.levelData = this.calcCgLeveData(), this._playTime = Number.MAX_SAFE_INTEGER, this.isDark = false;
            }
            $9GameMgr.GameMgr.isGm && (this._playTime = Number.MAX_SAFE_INTEGER);
            this._maxTime = this._playTime;
            this.colorList = this.initData();
            this._btContent && (this._btContent.active = false);
            this._finishLayer.active = this._mode == $9GameEnums.GameMode.Level;
            if (this._mode != $9GameEnums.GameMode.Course) {
              return [3, 5];
            }
            p = 1;
            n = -165;
            this._gridLayer.position = cc.v3(n * p, 130);
            this._pourLayer.position = cc.v3(n * p, 130);
            this._bottleLayer0.position = cc.v3(n * p, 130);
            this._bottleLayer1.position = cc.v3(n * p, 130);
            this._bottleLayer2.position = cc.v3(n * p, 130);
            this._shadownLayer.position = cc.v3(n * p, 130);
            this._finishLayer.position = cc.v3(n * p, 130);
            this._gridLayer.scale = p;
            this._pourLayer.scale = p;
            this._bottleLayer0.scale = p;
            this._bottleLayer1.scale = p;
            this._bottleLayer2.scale = p;
            this._shadownLayer.scale = p;
            this._finishLayer.scale = p;
            t = $9GameSetting.GameSetting.new_map[0];
            v = 0;
            E.label = 1;
          case 1:
            if (v < 4) {
              return [4, this.addItem(v, t[v], cc.v3(110 * v, 0))];
            } else {
              return [3, 4];
            }
          case 2:
            E.sent();
            E.label = 3;
          case 3:
            v++;
            return [3, 1];
          case 4:
            return [3, 17];
          case 5:
            if (this._mode != $9GameEnums.GameMode.Level) {
              return [3, 10];
            }
            p = 1;
            this._gridLayer.position = cc.v3(0, 0);
            this._pourLayer.position = cc.v3(0, 0);
            this._bottleLayer0.position = cc.v3(0, 0);
            this._bottleLayer1.position = cc.v3(0, 0);
            this._bottleLayer2.position = cc.v3(0, 0);
            this._shadownLayer.position = cc.v3(0, 0);
            this._finishLayer.position = cc.v3(0, 0);
            this._gridLayer.scale = p;
            this._pourLayer.scale = p;
            this._bottleLayer0.scale = p;
            this._bottleLayer1.scale = p;
            this._bottleLayer2.scale = p;
            this._shadownLayer.scale = p;
            this._finishLayer.scale = p;
            e = this.levelData;
            v = 0;
            E.label = 6;
          case 6:
            if (v < e.length) {
              return o = e[v], [4, this.addItem(v, 1 == o.isVideo ? 2 : 1, cc.v3(o.position.x, o.position.y + 130), o.whNums, o.isLock ? {
                color: o.lockColor,
                num: o.lockNums
              } : null)];
            } else {
              return [3, 9];
            }
          case 7:
            E.sent();
            E.label = 8;
          case 8:
            v++;
            return [3, 6];
          case 9:
            console.log(this._gridLayer.getBoundingBox());
            return [3, 17];
          case 10:
            n = -335;
            a = 55;
            r = $9GameSetting.GameSetting.challenge_map;
            s = 0;
            r.forEach(function (t) {
              s = Math.max(s, t.length);
            });
            l = 20;
            p = .6041666666666666;
            u = $9GameConst.GameConst.BottleWidth * s + l * (s - 1);
            _ = $9GameConst.GameConst.BottleHeight * r.length + a * (r.length - 1);
            console.log("[ 缩放 ] >", p);
            m = .5 * _ * (p = 1.4 < p ? 1.4 : p);
            n = .5 * -u * p;
            this._gridLayer.position = cc.v3(n, m);
            this._pourLayer.position = cc.v3(n, m);
            this._bottleLayer0.position = cc.v3(n, m);
            this._bottleLayer1.position = cc.v3(n, m);
            this._bottleLayer2.position = cc.v3(n, m);
            this._shadownLayer.position = cc.v3(n, m);
            this._finishLayer.position = cc.v3(n, m);
            this._gridLayer.scale = p;
            this._pourLayer.scale = p;
            this._bottleLayer0.scale = p;
            this._bottleLayer1.scale = p;
            this._bottleLayer2.scale = p;
            this._shadownLayer.scale = p;
            this._finishLayer.scale = p;
            v = g = 0;
            E.label = 11;
          case 11:
            if (!(v < r.length)) {
              return [3, 16];
            }
            b = r[v];
            w = -($9GameConst.GameConst.BottleHeight + a) * v;
            b.length;
            A = $9GameConst.GameConst.Half_BottleWidth;
            L = 0;
            E.label = 12;
          case 12:
            if (L < b.length) {
              return [4, this.addItem(g, b[L], cc.v3(A + ($9GameConst.GameConst.BottleWidth + l) * L, w))];
            } else {
              return [3, 15];
            }
          case 13:
            E.sent();
            g += 1;
            E.label = 14;
          case 14:
            L++;
            return [3, 12];
          case 15:
            v++;
            return [3, 11];
          case 16:
            this._btContent && (S = this.items[this.items.length - 1], C = this.items[this.items.length - 9], this._btContent) && (this._btContent.position = cc.v3(this._gridLayer.x + C.node.x * p, this._gridLayer.y + (S.node.y - 110) * p));
            console.log("[ colors ] >", this.colorList);
            E.label = 17;
          case 17:
            if (this._mode == $9GameEnums.GameMode.Course || this._mode == $9GameEnums.GameMode.Level) {
              return [3, 19];
            } else {
              return [4, this.addNext()];
            }
          case 18:
            E.sent();
            this.showNextBot();
            E.label = 19;
          case 19:
            this._mode == $9GameEnums.GameMode.Normal && $9GameSetting.GameSetting.steel_conf.length;
            $9App.App.event.emit($9EventTypes.default.On_Game_Init);
            return [2];
        }
      });
    });
  };
  t.prototype.initData = function () {
    var t;
    var e;
    var o;
    var i;
    var n;
    if (this._mode == $9GameEnums.GameMode.Course) {
      return t = [], $9ArrayUtil.default.shuffle(e = [3, 5]), t[0] = [o = e[0], i = e[1], o], t[1] = [i, i], t[2] = [o, i, o], this.maxScore = 2, t;
    } else {
      return n = null, this._mode == $9GameEnums.GameMode.Normal ? n = $9GameSetting.GameSetting.pt_conf.colors : this._mode == $9GameEnums.GameMode.Endless ? n = $9GameSetting.GameSetting.wj_conf.colors : this._mode == $9GameEnums.GameMode.Level && (n = $9GameSetting.GameSetting.level_conf.colors), this._mode == $9GameEnums.GameMode.Level ? this.calcLevelBottleMap() : this.calcBottleMap(n);
    }
  };
  t.prototype.calcCgLeveData = function () {
    var t = $9UserData.UserData.cgLv;
    var e = 0;
    if (t > $9ConfData.ConfData.levelConf.cg_max_level) {
      if ($9UserData.UserData.recordLv == t) {
        e = $9UserData.UserData.recordRealLv;
      } else {
        e = $9MathUtil.default.randomRangeInt(4, $9ConfData.ConfData.levelConf.cg_max_level + 1);
        $9UserData.UserData.setLvRecord(t, e);
      }
    } else {
      e = t;
    }
    return $9ConfData.ConfData.levelConf.getCgConf(e);
  };
  t.prototype.updateSteel = function () {};
  t.prototype.addNext = function () {
    return __awaiter(this, undefined, undefined, function () {
      var t;
      return __generator(this, function (e) {
        switch (e.label) {
          case 0:
            return [4, $9App.App.res.getNodeFromPool("prefabs/next_bottle1", $9GameEnums.BundleType.Game)];
          case 1:
            (t = e.sent()).parent = this._btContent;
            t.position = this.nextBot_pos;
            t.scale = this.nextBot_scale;
            this.nextBt = t.getComponent($9BottleItem2.default);
            return [2];
        }
      });
    });
  };
  t.prototype.calcLevelBottleMap = function () {
    var t = [];
    var e = [];
    var o = this.levelData;
    var n = [];
    for (var r = 0; r < o.length; r++) {
      var s = o[r];
      var c = $9ArrayUtil.default.clone(s.colors);
      t.push(c);
      if (0 < s.lockColor) {
        for (var l = 0; l < s.lockNums; l++) {
          n.push(s.lockColor);
        }
      }
      var p = 0;
      for (var h = c; p < h.length; p++) {
        var d = h[p];
        e[d] || (e[d] = []);
        e[d].push(d);
      }
    }
    var _ = 0;
    for (r = this.boxList.length = 0; r < e.length; r++) {
      var m = e[r];
      if (0 < (null == m ? undefined : m.length)) {
        m.length % 4 != 0 && console.error("[ 数量不对 ] >", m);
        var y = m.length / 4;
        for (var g = 0; g < y; g++) {
          this.boxList.push(m[0]);
        }
        _ += y;
      }
    }
    if (1 != $9UserData.UserData.cgLv) {
      $9ArrayUtil.default.shuffle(this.boxList);
      if (0 < n.length) {
        var v = $9ArrayUtil.default.clone(this.boxList);
        for ($9ArrayUtil.default.shuffle(n); 0 < n.length;) {
          var b = n.pop();
          var w = this.boxList.lastIndexOf(b);
          -1 != w && this.boxList.splice(w, 1);
          this.boxList.unshift(b);
        }
        if (!this.compareArr(this.boxList, v)) {
          console.error("错误", this.boxList, v);
          this.boxList = v;
        }
      }
    } else {
      this.boxList = [6, 1, 2];
    }
    this.maxScore = _;
    this.delNum = 0;
    $9App.App.event.emit($9EventTypes.default.On_Box_Init);
    return t;
  };
  t.prototype.compareArr = function (t, e) {
    if (!t || !e || t.length !== e.length) {
      return false;
    }
    var o = {};
    var i = {};
    for (var n = 0; n < t.length; n++) {
      o[t[n]] = (o[t[n]] || 0) + 1;
    }
    for (n = 0; n < e.length; n++) {
      i[e[n]] = (i[e[n]] || 0) + 1;
    }
    var a = Object.keys(o);
    if (a.length !== Object.keys(i).length) {
      return false;
    }
    for (n = 0; n < a.length; n++) {
      var r = a[n];
      if (o[r] !== i[r]) {
        return false;
      }
    }
    return true;
  };
  t.prototype.calcBottleMap = function (t) {
    var e = [];
    var o = [];
    var i = 0;
    $9ArrayUtil.default.shuffle(t);
    var n = 0;
    for (var s = t.length; n < s; n++) {
      !function (e) {
        i += t[e];
        o[e] = Array.from({
          length: 4 * t[e]
        }, function () {
          return e + 1;
        });
      }(n);
    }
    if (this._mode == $9GameEnums.GameMode.Endless) {
      this.maxScore = Number.MAX_SAFE_INTEGER;
    } else {
      this.maxScore = i;
    }
    var c = function (t, e, i) {
      var n = o[e];
      if (n) {
        var a = Math.min(i, n.length);
        for (var r = 0; r < a; r++) {
          t.push(n.pop());
        }
      }
    };
    o.sort(function (t, e) {
      return e.length - t.length;
    });
    var l = [];
    for (n = 0; n < i; n++) {
      !function () {
        var t = Math.min(4, o.length);
        var i = [];
        if (1 == o.length) {
          c(i, 0, 4);
          var n = i[0];
          console.warn("[ 前面替换 ] >");
          var s = false;
          for (var p = 0; p < e.length; p++) {
            $9ArrayUtil.default.clone(e[p], l);
            for (var u = 0; u < 4; u++) {
              var h = l[u];
              if (h != n) {
                l[u] = n;
                if (!l.every(function (t) {
                  return t == n;
                })) {
                  i[0] = e[p][u];
                  e[p][u] = n;
                  s = true;
                  break;
                }
                l[u] = h;
              }
            }
            if (s) {
              break;
            }
          }
        } else {
          switch ($9MathUtil.default.randomRangeInt(0, t)) {
            case 0:
              c(i, 0, 3);
              c(i, 1, 1);
              break;
            case 1:
              c(i, 0, 2);
              c(i, 1, 2);
              break;
            case 2:
              c(i, 0, 2);
              c(i, 1, 1);
              c(i, 2, 1);
              break;
            case 3:
              c(i, 0, 1);
              c(i, 1, 1);
              c(i, 2, 1);
              c(i, 3, 1);
          }
          for (; i.length < 4;) {
            for (p = o.length - 1; 0 <= p && (0 < o[p].length && c(i, p, 1), 4 != i.length); p--) {
              ;
            }
          }
        }
        $9ArrayUtil.default.shuffle(i);
        e.push(i);
        o.sort(function (t, e) {
          return e.length - t.length;
        });
        4 < i.length && console.error("[ temp ] >", i);
        for (p = o.length - 1; 0 <= p; p--) {
          0 == o[p].length && o.pop();
        }
      }();
    }
    $9ArrayUtil.default.shuffle(e);
    return e;
  };
  t.prototype.addItem = function (t, e, o, n, a) {
    var r;
    undefined === n && (n = 0);
    return __awaiter(this, undefined, undefined, function () {
      var s;
      var c;
      var l;
      return __generator(this, function (p) {
        switch (p.label) {
          case 0:
            return [4, $9App.App.res.getNodeFromPool("prefabs/bottle_item1", $9GameEnums.BundleType.Game)];
          case 1:
            s = p.sent();
            c = s.getComponent($9BottleItem.default);
            this.items.push(c);
            l = this._mode == $9GameEnums.GameMode.Level ? this.colorList[t] : 1 == e ? null == (r = this.getNextColors()) ? undefined : r.colors : [];
            c.node.name = "item_" + t;
            c.node.position = o;
            c.node.parent = this._gridLayer;
            c.shadown.parent = this._shadownLayer;
            c.shadown.position = o.add(cc.v3(30, -190));
            c.setData(l, e, n, a);
            this.addToGridLayer(c, o);
            return [2];
        }
      });
    });
  };
  t.prototype.getNextColors = function () {
    var t = this.colorList.length;
    var e = this.colorList.shift() || [];
    if (this._mode == $9GameEnums.GameMode.Endless && 1 == this.colorList.length) {
      var o = this.calcBottleMap($9GameSetting.GameSetting.wj_conf.colors);
      for (var i = 0; i < o.length; i++) {
        this.colorList.push(o[i]);
      }
    }
    return {
      colors: e,
      nums: t
    };
  };
  t.prototype.delItem = function () {};
  t.prototype.getItemPos = function () {
    return null;
  };
  t.prototype.getColor = function (t) {
    var e = $9SkinData.SkinData.color_skin;
    var o = $9GameConst.GameConst.colorMap[e];
    if (o) {
      return o[t - 1] || console.error("error", t), o[t - 1];
    } else {
      return [cc.Color.WHITE, cc.Color.WHITE];
    }
  };
  t.prototype.onBottleDel = function (t) {
    this.awaitList.push(t);
  };
  t.prototype.flyIn = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      var o;
      return __generator(this, function (n) {
        switch (n.label) {
          case 0:
            if (0 == (e = this.nextBt.getColors()).length) {
              return [2];
            } else {
              return o = this._btContent.convertToNodeSpaceAR(t.wpos.sub(cc.v3(0, 78.54166666666666))), this.nextBt.node.scale = .6041666666666666, [4, this.nextBt.moveTo(o)];
            }
          case 1:
            n.sent();
            t.item.setData(e, 1);
            this.nextBt.node.position = this.nextBot_pos;
            this.nextBt.node.scale = this.nextBot_scale;
            this._mode != $9GameEnums.GameMode.Course && this._mode != $9GameEnums.GameMode.Level && this.showNextBot();
            $9App.App.event.emit($9EventTypes.default.On_Next_Fly_End);
            return [2];
        }
      });
    });
  };
  t.prototype.onUnlockBot = function () {
    for (var t = this._gridLayer.childrenCount - 1; 0 <= t; t--) {
      var e = this._gridLayer.children[t].getComponent($9BottleItem.default);
      if (2 == e.status) {
        e.unlock();
        break;
      }
    }
  };
  t.prototype.onShuffle = function () {
    return __awaiter(this, undefined, undefined, function () {
      var t;
      var e;
      var o;
      var n;
      return __generator(this, function (a) {
        switch (a.label) {
          case 0:
            this.prevStep = null;
            this.isRefresh = true;
            if (this.curr_item) {
              return [4, this.curr_item.setSelected(false)];
            } else {
              return [3, 2];
            }
          case 1:
            a.sent();
            this.addToGridLayer(this.curr_item, this.curr_item.node.position);
            this.curr_item = null;
            a.label = 2;
          case 2:
            for (t = 0; t < this._gridLayer.childrenCount; t++) {
              (e = this._gridLayer.children[t]).active && (o = e.getComponent($9BottleItem.default), n = o.getColors(), !o.isFull()) && !o.isEmpty() && !o.isSteel() && 1 < n.length && $9App.App.event.emit($9EventTypes.default.On_Dl_Effect, o.node.position);
            }
            return [2];
        }
      });
    });
  };
  t.prototype.onRestore = function () {
    var t;
    var e;
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            if (this.prevStep) {
              if (this.curr_item) {
                return [4, this.curr_item.setSelected(false)];
              } else {
                return [3, 2];
              }
            } else {
              return [3, 3];
            }
          case 1:
            o.sent();
            this.addToGridLayer(this.curr_item, this.curr_item.node.position);
            this.curr_item = null;
            o.label = 2;
          case 2:
            null != (t = this.prevStep.src) && t.item.setColors(this.prevStep.src.colors);
            null != (e = this.prevStep.tar) && e.item.setColors(this.prevStep.tar.colors);
            this.prevStep = null;
            o.label = 3;
          case 3:
            return [2];
        }
      });
    });
  };
  t.prototype.onAddEmptyBottle = function () {
    var t;
    return __awaiter(this, undefined, undefined, function () {
      var e;
      return __generator(this, function () {
        if (0 < this.bottleList.length) {
          null != (t = $9App.App.track) && t.onRunning($9UserData.UserData.cgLv, "空瓶道具");
          (e = this.bottleList.shift()).setData([], 0);
          $9App.App.event.emit($9EventTypes.default.On_Add_Bottle_Effect, e.node.position);
        }
        return [2];
      });
    });
  };
  t.prototype.onRefresh = function () {
    var t = this;
    var e = [];
    var o = new Map();
    var i = function (t) {
      for (var o = 0; o < t.length; o++) {
        var i = t[o] - 1;
        e[i] || (e[i] = []);
        e[i].push(t[o]);
      }
    };
    for (var n = 0; n < this._gridLayer.childrenCount; n++) {
      var s;
      var c = this._gridLayer.children[n];
      !c.active || (s = c.getComponent($9BottleItem.default)).isFull() || s.isEmpty() || 2 == s.status || 0 < (l = s.getColors()).length && (o.set(c.name, l.length), i(l), s.clear());
    }
    this.nextBt && this._mode != $9GameEnums.GameMode.Level && 0 < (l = this.nextBt.getColors()).length && i(l);
    for (n = this.colorList.length - 1; 0 <= n; n--) {
      i(l = this.colorList.pop());
    }
    e.sort(function (t, e) {
      return e.length - t.length;
    });
    var l;
    var p = function (t, o, i) {
      var n;
      var a = e[o];
      if (a) {
        for (var r = 0; r < i; r++) {
          if (0 < a.length) {
            n = a.pop();
            t.push(n);
          }
        }
      }
    };
    var u = function (o) {
      if (1 == e.length) {
        p(o, 0, 4);
        var i = o[0];
        console.warn("[ 前面替换 ] >");
        for (var n = 0; n < t.colorList.length; n++) {
          $9ArrayUtil.default.clone(t.colorList[n], m);
          for (var s = 0; s < 4; s++) {
            var c = m[s];
            if (c != i) {
              m[s] = i;
              if (!m.every(function (t) {
                return t == i;
              })) {
                o[0] = t.colorList[n][s];
                t.colorList[n][s] = i;
                break;
              }
              m[s] = c;
            }
          }
        }
      } else {
        switch ($9MathUtil.default.randomRangeInt(0, 4)) {
          case 0:
            p(o, 0, 3);
            p(o, 1, 1);
            break;
          case 1:
            p(o, 0, 2);
            p(o, 1, 2);
            break;
          case 2:
            3 < e.length && $9ArrayUtil.default.shuffle(e);
            p(o, 0, 2);
            p(o, 1, 1);
            p(o, 2, 1);
            break;
          case 3:
            4 < e.length && $9ArrayUtil.default.shuffle(e);
            p(o, 0, 1);
            p(o, 1, 1);
            p(o, 2, 1);
            p(o, 3, 1);
        }
        for (; o.length < 4;) {
          for (var l = e.length - 1; 0 <= l && (0 < e[l].length && p(o, l, 1), 4 != o.length); l--) {
            ;
          }
        }
      }
      h();
    };
    var h = function () {
      e.sort(function (t, e) {
        return e.length - t.length;
      });
      for (var t = e.length - 1; 0 <= t; t--) {
        e[t] && 0 != e[t].length || e.pop();
      }
    };
    var _ = [];
    for (n = 0; n < e.length; n++) {
      var f = e[n];
      0 < (null == f ? undefined : f.length) && _.push(f);
    }
    (e = _).sort(function (t, e) {
      return e.length - t.length;
    });
    var m = [];
    var y = this.colorList.length = 0;
    o.forEach(function (o) {
      var i = [];
      if (o < 4) {
        if (1 == e.length) {
          for (var n = 0; n < o; n++) {
            i.push(e[0].pop());
          }
        } else {
          for (n = 0; n < o; n++) {
            y = $9MathUtil.default.randomRangeInt(0, e.length);
            p(i, y, 1);
            h();
          }
        }
      } else {
        u(i);
      }
      t.colorList.push(i);
    });
    if (this._mode == $9GameEnums.GameMode.Endless || this._mode == $9GameEnums.GameMode.Normal) {
      for (n = 0; n < 100 && 0 < e.length; n++) {
        u(l = []);
        this.colorList.push(l);
      }
    }
    this.colorList.forEach(function (t) {
      $9ArrayUtil.default.shuffle(t);
    });
    o.forEach(function (e, o) {
      t._gridLayer.getChildByName(o).getComponent($9BottleItem.default).setData(t.colorList.shift(), 1);
    });
    this._mode != $9GameEnums.GameMode.Course && this._mode != $9GameEnums.GameMode.Level && this.showNextBot();
  };
  t.prototype.onLx = function () {
    var t = [];
    for (var e = 0; e < this._gridLayer.childrenCount; e++) {
      var o;
      var i;
      var n = this._gridLayer.children[e];
      n.active && (i = (o = n.getComponent($9BottleItem.default)).getColors(), !o.isFull()) && !o.isEmpty() && 0 < i.length && t.push(o);
    }
    $9ArrayUtil.default.shuffle(t);
    var r = 0;
    var s = t[0].getColors()[0];
    for (e = 0; e < 110 && (function () {
      $9ArrayUtil.default.shuffle(t);
      var e = false;
      for (var o = 0; o < t.length; o++) {
        var i = t[o];
        var n = i.getColors();
        for (var c = n.length - 1; 0 <= c; c--) {
          if (n[c] == s) {
            i.deleteColor(c);
            r++;
            e = true;
            break;
          }
        }
        if (e) {
          console.log("删除：", r);
          break;
        }
      }
    }(), !(4 <= r)); e++) {
      ;
    }
    console.warn("总共删除：", r);
    this.score += 1;
  };
  t.prototype.onTips = function () {
    var t = null;
    var e = null;
    var o = [];
    var i = [];
    var n = [];
    for (var r = 0; r < this._gridLayer.childrenCount; r++) {
      var s;
      var c;
      var l = this._gridLayer.children[r];
      l.active && 2 != (s = l.getComponent($9BottleItem.default)).status && (4 == (c = s.getLast()).emptyNum ? o : 0 < c.emptyNum ? i : n).push({
        child: l,
        data: c
      });
    }
    if (0 < o.length) {
      $9ArrayUtil.default.shuffle(o);
      t = o[0].child;
      var p = i.concat(n);
      $9ArrayUtil.default.shuffle(p);
      e = p[0].child;
    } else {
      $9ArrayUtil.default.shuffle(i);
      p = i.concat(n);
      $9ArrayUtil.default.shuffle(p);
      var u = i.length;
      var h = p.length;
      for (r = 0; r < u - 1; r++) {
        var d = i[r];
        var _ = d.data;
        for (var f = 0; f < h; f++) {
          var m = p[f];
          var y = m.data;
          if (d != m && _.color == y.color) {
            t = d.child;
            e = m.child;
            break;
          }
        }
        if (t && e) {
          break;
        }
      }
    }
    console.log("[ 匹配 ] >", t.name, e.name);
    return {
      item1: t,
      item2: e
    };
  };
  t.prototype.onAddTime = function (t, e) {
    undefined === e && (e = true);
    var o = this._playTime;
    this._playTime += t;
    $9App.App.event.emit($9EventTypes.default.On_Game_Time_Add, {
      old: o,
      now: this._playTime,
      isAudio: e
    });
  };
  t.prototype.showNextBot = function () {
    var t = this.getNextColors();
    var e = t.colors;
    this.nextBt.setData(e);
    this._btContent.active = 0 < t.nums;
    $9App.App.event.emit($9EventTypes.default.On_Bottle_Num_Change, t);
  };
  t.prototype.calcRefresh = function (t) {
    var e = t.getColors();
    var o = t.getLast();
    var i = $9ArrayUtil.default.clone(e);
    var n = [];
    for (var r = 0; r < this._gridLayer.childrenCount; r++) {
      var s = this._gridLayer.children[r];
      if (s.active && s != t.node) {
        var c = (l = s.getComponent($9BottleItem.default)).getLast();
        if (!l.isLock) {
          if (l.isEmpty() || 0 < c.emptyNum && c.color == o.color) {
            return i;
          }
          (l.isEmpty() || 0 < c.emptyNum) && n.push(l);
        }
      }
    }
    var l;
    var p;
    var u = [];
    for (r = e.length - 1; 0 <= r; r--) {
      var h = e[r];
      for (var d = 0; d < n.length; d++) {
        (c = (l = n[d]).getLast()).color == h && u.push(h);
      }
    }
    if (0 < u.length) {
      $9ArrayUtil.default.shuffle(i);
      $9ArrayUtil.default.shuffle(u);
      p = i.indexOf(h = u[0]);
      i.splice(p, 1);
      i.push(h);
    }
    return i;
  };
  t.prototype.onGridItemClick = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      var o;
      var i;
      var n;
      var a;
      return __generator(this, function (r) {
        switch (r.label) {
          case 0:
            if (this.isRefresh) {
              if (t.isEmpty() || t.isFull() || t.isSteel() || t.getColors().length <= 1) {
                return [2];
              } else {
                return this.addToPourLayer(t), this.isRefresh = false, this.clearDl(), e = this.calcRefresh(t), [4, t.onRefresh(e)];
              }
            } else {
              return [3, 2];
            }
          case 1:
            r.sent();
            this.addToGridLayer(t, t.node.position);
            return [2];
          case 2:
            o = t.getLast();
            if (this.curr_item) {
              if (this.curr_item != t) {
                return [3, 4];
              } else {
                return [4, t.setSelected(false)];
              }
            } else {
              return 4 == o.emptyNum || (this.curr_item = t, this.addToPourLayer(t), t.setSelected(true)), [2];
            }
          case 3:
            r.sent();
            this.addToGridLayer(t, t.node.position);
            this.curr_item = null;
            return [2];
          case 4:
            i = this.curr_item.getLast();
            if (0 == o.emptyNum || 0 < o.color && i.color != o.color) {
              return n = this.curr_item, this.curr_item = null, this.onGridItemClick(t), [4, n.setSelected(false)];
            } else {
              return [3, 6];
            }
          case 5:
            r.sent();
            this.addToGridLayer(n, n.node.position);
            return [2];
          case 6:
            if (!(i.color != o.color && 4 != o.emptyNum)) {
              this.curr_item.canClick = false;
              t.canClick = false;
              a = Math.min(o.emptyNum, i.sameNum);
              this.pourWater(this.curr_item, t, i.color, a);
            }
            this.curr_item = null;
            return [2];
        }
      });
    });
  };
  t.prototype.addToPourLayer = function (t) {
    t.bottle0.parent = t.layer0;
    t.bottle0.position = t.bot_pos0;
    t.bottle1.parent = t.layer1;
    t.bottle1.position = t.bot_pos1;
    t.steel.parent = t.content;
    t.steel.position = t.steelPos;
    t.node.parent = this._pourLayer;
    t.node.zIndex = 0;
  };
  t.prototype.addToGridLayer = function (t, e) {
    t.bottle0.parent = this._bottleLayer0;
    t.bottle0.position = e.add(t.bot_pos0);
    t.bottle1.parent = this._bottleLayer1;
    t.bottle1.position = e.add(t.bot_pos1);
    t.steel.parent = this._bottleLayer2;
    t.steel.position = e.add(t.steelPos);
    t.node.parent = this._gridLayer;
    t.node.zIndex = -e.y;
  };
  t.prototype.pourWater = function (t, e, o, n) {
    return __awaiter(this, undefined, undefined, function () {
      var r;
      var s;
      var l = this;
      return __generator(this, function (p) {
        switch (p.label) {
          case 0:
            $9App.App.event.emit($9EventTypes.default.On_Pour_Water_Act_Start);
            this.addToPourLayer(t);
            this.addToPourLayer(e);
            t.getWaterNum();
            r = t.node.position.x == e.node.position.x ? 600 <= t.node.convertToWorldSpaceAR(cc.v3()).x ? -1 : 1 : t.node.position.x > e.node.position.x ? 1 : -1;
            s = cc.v3(e.node.position.x, e.node.position.y);
            this.prevStep = {
              src: {
                item: t,
                colors: $9ArrayUtil.default.clone(t.getColors())
              },
              tar: {
                item: e,
                colors: $9ArrayUtil.default.clone(e.getColors())
              }
            };
            return [4, t.waterOut({
              color: o,
              num: n,
              dir: r,
              pos: s,
              callback: function () {
                e.waterIn(o, n, function () {
                  l.tarEndAct(e);
                });
              }
            })];
          case 1:
            p.sent();
            return [4, this.srcEndAct(t)];
          case 2:
            p.sent();
            this.stepCount = cc.misc.clampf(this.stepCount - 1, 0, Number.MAX_SAFE_INTEGER);
            this.useStep += 1;
            this.useStep % $9GameSetting.GameSetting.steel_step == 0 && this.updateSteel();
            $9App.App.event.emit($9EventTypes.default.On_Pour_Water_Act_End);
            return [2];
        }
      });
    });
  };
  t.prototype.srcEndAct = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function () {
        this.addToGridLayer(t, t.node.position);
        t.canClick = true;
        return [2];
      });
    });
  };
  t.prototype.tarEndAct = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            if (t.isFull()) {
              return this.prevStep = null, $9GameMgr.GameMgr.vibrateShort(), e = this._mode == $9GameEnums.GameMode.Level ? $9ResUtils.ResUtils.Audios.full2 : $9ResUtils.ResUtils.Audios.full, $9App.App.sound.playEffect(e, $9GameEnums.BundleType.Game), $9UserData.UserData.addScore(this._mode), this._mode != $9GameEnums.GameMode.Level && $9App.App.event.emit($9EventTypes.default.On_Bottle_Collect, {
                pos: t.node.position
              }), this._mode == $9GameEnums.GameMode.Endless && (this.onAddTime($9GameSetting.GameSetting.endless_add_time, false), $9App.App.event.emit($9EventTypes.default.On_Endless_Clear_One)), [4, t.disappear()];
            } else {
              return [3, 2];
            }
          case 1:
            o.sent();
            t.finish.position = t.node.position.add(cc.v3(0, -110));
            t.finish.parent = this._finishLayer;
            t.finish.active = true;
            this.score += 1;
            o.label = 2;
          case 2:
            this.addToGridLayer(t, t.node.position);
            $9App.App.event.emit($9EventTypes.default.On_Pour_Water_Act_End);
            t.canClick = true;
            return [2];
        }
      });
    });
  };
  t.prototype.clearGame = function () {
    var t;
    var e;
    var o;
    var n;
    this.curr_item = null;
    this._playTime = -1;
    var r = 0;
    for (var s = this.items.length; r < s; r++) {
      var c = this.items[r];
      $9App.App.res.putNodeToPool(c.node);
    }
    this.nextBt && $9App.App.res.putNodeToPool(this.nextBt.node);
    var l = $9ArrayUtil.default.clone(null == (t = this._upEffectLayer) ? undefined : t.children);
    for (r = l.length - 1; 0 <= r; r--) {
      var p = l[r];
      $9App.App.res.putNodeToPool(p);
    }
    for (r = (l = $9ArrayUtil.default.clone(null == (e = this._downEffectLayer) ? undefined : e.children)).length - 1; 0 <= r; r--) {
      p = l[r];
      $9App.App.res.putNodeToPool(p);
    }
    this.items.length = 0;
    this._bottleLayer0.removeAllChildren(false);
    this._bottleLayer1.removeAllChildren(false);
    this._bottleLayer2.removeAllChildren(false);
    this._shadownLayer.removeAllChildren(false);
    this._finishLayer.removeAllChildren(false);
    null != (o = this._upEffectLayer) && o.removeAllChildren(false);
    null != (n = this._downEffectLayer) && n.removeAllChildren(false);
  };
  t.prototype.gameRevive = function (t) {
    var e;
    this.isPause = false;
    --this._revive_times;
    if (1 == t) {
      this.onAddTime($9GameSetting.GameSetting.revive_sec);
    } else {
      e = this.stepCount;
      this.stepCount += $9GameSetting.GameSetting.revive_step;
      $9App.App.event.emit($9EventTypes.default.On_Game_Step_Add, {
        old: e,
        now: this.stepCount
      });
    }
  };
  t.prototype.addStep = function (t) {
    var e = this.stepCount;
    this.stepCount += t;
    $9App.App.event.emit($9EventTypes.default.On_Game_Step_Add, {
      old: e,
      now: this.stepCount
    });
  };
  t.prototype.gameWin = function () {
    var t;
    var e;
    var o;
    var n;
    var a;
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (r) {
        switch (r.label) {
          case 0:
            this.isPause = true;
            console.log("[ 游戏胜利 ] >");
            if (this._mode != $9GameEnums.GameMode.Course) {
              return [3, 2];
            } else {
              return null != (t = $9App.App.track) && t.trackEvent("course_win"), this.mode = $9GameEnums.GameMode.Level, [4, this.addGame()];
            }
          case 1:
            r.sent();
            return [3, 3];
          case 2:
            this._mode == $9GameEnums.GameMode.Level && (null != (e = $9App.App.track) && e.onEnd($9UserData.UserData.cgLv, "complete"), null != (o = $9App.App.track) && o.trackEvent("cg_win_" + $9UserData.UserData.cgLv), 1 == $9UserData.UserData.cgLv) && $9App.App.gui.closeUI($9UIHelper.UIEnum.GuideView);
            if (this._mode == $9GameEnums.GameMode.Normal) {
              null != (n = $9App.App.track) && n.onEnd(1e3 + $9UserData.UserData.ptLv, "complete");
              null != (a = $9App.App.track) && a.trackEvent("tz_win_" + $9UserData.UserData.ptLv);
              $9NetData.NetData.addTzNum(1);
            }
            $9UserData.UserData.pass(this._mode);
            $9App.App.gui.openUI($9UIHelper.UIEnum.WinView);
            r.label = 3;
          case 3:
            return [2];
        }
      });
    });
  };
  t.prototype.gameFail = function () {
    var t;
    var e;
    this._mode == $9GameEnums.GameMode.Level && null != (t = $9App.App.track) && t.onEnd($9UserData.UserData.cgLv, "fail");
    this._mode == $9GameEnums.GameMode.Normal && null != (e = $9App.App.track) && e.onEnd(1e3 + $9UserData.UserData.ptLv, "fail");
    this.isPause = true;
    console.log("[ 游戏失败 ] >");
    $9App.App.gui.openUI($9UIHelper.UIEnum.FailView);
  };
  t.prototype.tryRevive = function (t) {
    this.isPause = true;
    $9App.App.gui.openUI($9UIHelper.UIEnum.ReviveView, {
      type: t
    });
  };
  t.prototype.gamePause = function () {
    this.isPause = true;
  };
  t.prototype.gameResume = function () {
    this.isPause = false;
  };
  return t;
}();
exports.GameCtrl = new A();