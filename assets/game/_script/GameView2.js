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
var def_GameView2;
var g;
var v;
var b;
var w;
u = require("App");
_ = require("ArrayUtil");
n = require("BasePanel");
v = require("GameCtrl");
m = require("GameSetting");
r = require("UserData");
p = require("GameEnums");
d = require("EventTypes");
f = require("UIHelper");
g = require("GameMgr");
s = require("BottleItem");
a = require("BottleItem2");
h = require("BoxItem");
c = (l = cc._decorator).ccclass;
i = l.property;
b = n.default;
w = function () {
  var t;
  (t = null !== b && b.apply(this, arguments) || this).bg = null;
  t.content = null;
  t.gridLayer = null;
  t.pourLayer = null;
  t.lockLayer = null;
  t.effectLayer0 = null;
  t.effectLayer = null;
  t.btnBack1 = null;
  t.lvLab1 = null;
  t.btnDl = null;
  t.dl_add1 = null;
  t.dl_video1 = null;
  t.dl_numLab1 = null;
  t.btnHt = null;
  t.ht_add1 = null;
  t.ht_video1 = null;
  t.ht_gray = null;
  t.ht_numLab1 = null;
  t.btnNewBottle = null;
  t.bottle_add1 = null;
  t.bottle_video1 = null;
  t.bottle_numLab1 = null;
  t.bt_gray = null;
  t.bottleLayer0 = null;
  t.bottleLayer1 = null;
  t.bottleLayer2 = null;
  t.shadownLayer = null;
  t.finishLayer = null;
  t.gridSp = null;
  t.warnNode = null;
  t.btnTest = null;
  t.boxs = [];
  t.ui = null;
  t.hand = null;
  t.dl_utc = 0;
  t.ts_utc = 0;
  t.js_utc = 0;
  t.bottles = [];
  t.hand_utc = 0;
  t.check_delay = .1;
  t.guide_delay = 0;
  t.hand_tips_delay = 0;
  t.isSoftGuide = false;
  t.boxNum = 0;
  t.isDraw = false;
  t.grid_rt = new cc.RenderTexture();
  return t;
};
__extends(w, b);
w.prototype.onLoad = function () {
  var t;
  cc.tween(this.warnNode).sequence(cc.tween(this.warnNode).to(.5, {
    opacity: 100
  }), cc.tween(this.warnNode).to(.5, {
    opacity: 255
  })).repeatForever().start();
  this.btnTest.active = 101 == window.test;
  if (101 == window.opacity) {
    this.btnTest.opacity = 0;
  } else {
    this.btnTest.opacity = 255;
  }
  t = this.hand.getChildByName("sz_icon");
  cc.tween(t).sequence(cc.tween().to(.5, {
    position: cc.v3(10, -10)
  }), cc.tween().to(.5, {
    position: cc.v3(0, 0)
  })).repeatForever().start();
};
w.prototype.onEnable = function () {
  v.GameCtrl.init({
    gridLayer: this.gridLayer,
    upEffectLayer: this.effectLayer,
    downEffectLayer: this.effectLayer0,
    pourLayer: this.pourLayer,
    lockLayer: this.lockLayer,
    bottleLayer0: this.bottleLayer0,
    finishLayer: this.finishLayer,
    bottleLayer1: this.bottleLayer1,
    bottleLayer2: this.bottleLayer2,
    shadownLayer: this.shadownLayer
  });
  this.initEvent();
  this.onPlayGame();
  this.updateView();
  this.updateProp();
};
w.prototype.setBg = function (t) {
  this.bg.spriteFrame = t;
};
w.prototype.onDisable = function () {
  var t;
  this.grid_rt.clear();
  null != (t = this.gridSp.spriteFrame) && t.destroy();
  this.gridSp.spriteFrame = null;
  v.GameCtrl.clearGame();
  this.clear();
  u.App.event.targetOff(this);
};
w.prototype.update = function (t) {
  v.GameCtrl.onUpdate(t);
  if (v.GameCtrl.prevStep && this.ht_gray.active) {
    this.ht_gray.active = false;
  } else {
    v.GameCtrl.prevStep || this.ht_gray.active || (this.ht_gray.active = true);
  }
  if (0 < v.GameCtrl.bottleList.length && this.bt_gray.active) {
    this.bt_gray.active = false;
  } else {
    0 != v.GameCtrl.bottleList.length || this.bt_gray.active || (this.bt_gray.active = true);
  }
  this.check_delay -= t;
  if (this.check_delay <= 0) {
    this.checkBoxs();
    this.check_delay = .1;
  }
  if (!v.GameCtrl.isPause) {
    if (0 < this.hand_tips_delay && 1 == m.GameSetting.show_hand_tips) {
      this.hand_tips_delay -= t;
      this.hand_tips_delay <= 0 && this.showHandTips();
    } else {
      !this.hand.active && 15e3 < Date.now() - this.hand_utc && this.showHand();
      this.hand.active && (this.guide_delay += t, 5 <= this.guide_delay) && this.hideHand();
    }
  }
};
w.prototype.checkBoxs = function () {
  var t = false;
  for (var e = 0; e < this.bottles.length; e++) {
    var o;
    if ((o = this.bottles[e]).node.active && o.isFinshed) {
      for (var i = 0; i < this.boxs.length; i++) {
        var n;
        if (!(n = this.boxs[i]).isLock && n.isReady && !n.isOccupied && n.getColor() == o.getColors()[0]) {
          n.isOccupied = true;
          this.bottleFly(o, n);
          o.hide();
          t = true;
          break;
        }
      }
    }
    if (t) {
      break;
    }
  }
};
w.prototype.bottleFly = function (t, e) {
  var o;
  return __awaiter(this, undefined, undefined, function () {
    var i;
    var n;
    var s;
    s = this;
    return __generator(this, function (c) {
      switch (c.label) {
        case 0:
          n = t.getColors()[0];
          return [4, u.App.res.getNodeFromPool("prefabs/next_bottle1", p.BundleType.Game)];
        case 1:
          (i = c.sent()).parent = this.effectLayer;
          i.setPosition(t.node.position);
          i.getComponent(a.default).setData([n, n, n, n]);
          e.open();
          g.GameMgr.vibrateShort();
          if (1 == r.UserData.cgLv) {
            this.boxNum++;
            null != (o = u.App.track) && o.trackEvent("cg_box_" + this.boxNum);
          }
          this.hideHand();
          this.hand_tips_delay = 0;
          console.warn("22222222222");
          cc.tween(i).then(cc.jumpTo(.3, e.node.position.x, e.node.position.y + 200, 280, 1)).call(function () {
            return __awaiter(s, undefined, undefined, function () {
              return __generator(this, function (t) {
                switch (t.label) {
                  case 0:
                    return [4, e.addBottle(i)];
                  case 1:
                    t.sent();
                    if (2 != g.GameMgr.guideStep) {
                      return [3, 3];
                    } else {
                      return u.App.event.emit(d.default.On_Guide_Next_Step), [4, this.delay(2)];
                    }
                  case 2:
                    t.sent();
                    u.App.event.emit(d.default.On_Guide_Next_Step);
                    t.label = 3;
                  case 3:
                    6 == g.GameMgr.guideStep && u.App.event.emit(d.default.On_Guide_Next_Step);
                    return [4, e.boxOut()];
                  case 4:
                    t.sent();
                    u.App.event.emit(d.default.On_Bottle_Collect_End, {
                      color: n
                    });
                    v.GameCtrl.delNum++;
                    v.GameCtrl.winCheck();
                    if (0 < v.GameCtrl.boxList.length && v.GameCtrl.delNum < v.GameCtrl.maxScore) {
                      return this.updateBox(e), [4, e.boxIn()];
                    } else {
                      return [3, 6];
                    }
                  case 5:
                    t.sent();
                    u.App.event.emit(d.default.On_Guide_Next_Step);
                    t.label = 6;
                  case 6:
                    5 == g.GameMgr.guideStep && this.scheduleOnce(function () {
                      u.App.event.emit(d.default.On_Guide_Next_Step);
                    }, .5);
                    this.checkTips(2.5);
                    return [2];
                }
              });
            });
          }).start();
          return [2];
      }
    });
  });
};
w.prototype.updateView = function () {
  this.lvLab1.string = "关卡 " + r.UserData.cgLv;
};
w.prototype.updateProp = function () {
  this.dl_numLab1.string = "" + r.UserData.dlNum;
  this.ht_numLab1.string = "" + r.UserData.hbNum;
  this.bottle_numLab1.string = "" + r.UserData.kpNum;
  this.dl_video1.active = r.UserData.dlNum <= 0;
  this.ht_video1.active = r.UserData.hbNum <= 0;
  this.bottle_video1.active = r.UserData.kpNum <= 0;
  this.dl_add1.active = 0 < r.UserData.dlNum;
  this.ht_add1.active = 0 < r.UserData.hbNum;
  this.bottle_add1.active = 0 < r.UserData.kpNum;
  this.dl_numLab1.node.active = 0 < r.UserData.dlNum;
  this.ht_numLab1.node.active = 0 < r.UserData.hbNum;
  this.bottle_numLab1.node.active = 0 < r.UserData.kpNum;
};
w.prototype.playGame = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          this.ui.active = 1 != r.UserData.cgLv;
          this.hand.active = false;
          this.warnNode.active = false;
          this.gridSp.node.active = false;
          this.boxNum = 0;
          this.hand_tips_delay = 0;
          cc.Tween.stopAllByTarget(this.content);
          p.GameMode.Level == v.GameCtrl.mode && (this.content.scale = 1.2);
          this.hideHand();
          return [4, v.GameCtrl.playGame()];
        case 1:
          t.sent();
          if (1 != r.UserData.cgLv) {
            return [3, 3];
          } else {
            return [4, u.App.gui.openUI(f.UIEnum.GuideView)];
          }
        case 2:
          t.sent();
          t.label = 3;
        case 3:
          return [2];
      }
    });
  });
};
w.prototype.initEvent = function () {
  u.App.event.on(d.default.On_Bottle_Item_Click, this.onGridItemClick, this);
  u.App.event.on(d.default.On_Next_Level, this.onPlayNext, this);
  u.App.event.on(d.default.On_Game_Init, this.onGameInit, this);
  u.App.event.on(d.default.On_Box_Init, this.onBoxsInit, this);
  u.App.event.on(d.default.On_Prop_Num_Change, this.onPropItemChange, this);
  u.App.event.on(d.default.On_Game_Replay, this.onGameReplay, this);
  u.App.event.on(d.default.On_Game_Revive, this.onGameRevive, this);
  u.App.event.on(d.default.On_Bottle_Del, this.onBottleDel, this);
  u.App.event.on(d.default.On_Game_Unlock_Bot, this.unlockBot, this);
  u.App.event.on(d.default.On_Pour_Water_Act_End, this.onPourWaterEnd, this);
  u.App.event.on(d.default.On_Pour_Water_Act_Start, this.onPourWaterStart, this);
  u.App.event.on(d.default.On_Next_Fly_End, this.onFlyEnd, this);
  u.App.event.on(d.default.On_Box_Click, this.onBoxClick, this);
  this.on(this.btnDl, this.onBtnDlClick, this, {
    sound: {}
  });
  this.on(this.btnHt, this.onBtnHtClick, this, {
    sound: {}
  });
  this.on(this.btnNewBottle, this.onBtnNewBottleClick, this, {
    sound: {}
  });
  this.on(this.btnBack1, this.onBtnBackClick, this);
  this.on(this.btnTest, function () {
    v.GameCtrl.gameWin();
  }, this);
};
w.prototype.unlockBot = function () {
  v.GameCtrl.onUnlockBot();
};
w.prototype.onBoxClick = function (t) {
  var e;
  var o;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (i) {
      switch (i.label) {
        case 0:
          if (t.isLock) {
            return [4, g.GameMgr.showVideoAd({
              lv: r.UserData.cgLv,
              itemName: "解锁袋子"
            })];
          } else {
            return [2];
          }
        case 1:
          if (1 == i.sent()) {
            null != (e = u.App.track) && e.trackEvent("cg_vd_" + r.UserData.cgLv);
            null != (o = u.App.track) && o.trackEvent("cg_daizi_" + r.UserData.cgLv);
            this.hideHand();
            t.setStatus(false);
            this.updateBox(t, true, true);
            this.checkTips(2.5);
          }
          return [2];
      }
    });
  });
};
w.prototype.onBtnDlClick = function () {
  var t;
  var e;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          if (Date.now() - this.dl_utc < 500 || v.GameCtrl.isRefresh) {
            return [2];
          } else {
            return this.hideHand(), this.dl_utc = Date.now(), 0 != r.UserData.dlNum ? [3, 2] : (u.App.sound.playEffect("audios/btn_click", p.BundleType.Game), [4, g.GameMgr.showVideoAd({
              lv: r.UserData.cgLv,
              itemName: "打乱道具"
            })]);
          }
        case 1:
          if (1 != o.sent()) {
            return [2];
          } else {
            return null != (t = u.App.track) && t.trackEvent("cg_vd_" + r.UserData.cgLv), null != (e = u.App.track) && e.trackEvent("cg_props1_" + r.UserData.cgLv), [3, 3];
          }
        case 2:
          r.UserData.useProp(p.PropItemType.Dl);
          o.label = 3;
        case 3:
          return [4, v.GameCtrl.onShuffle()];
        case 4:
          o.sent();
          this.isDraw = true;
          this.hideHand();
          return [2];
      }
    });
  });
};
w.prototype.onBtnHtClick = function () {
  var t;
  var e;
  return __awaiter(this, undefined, undefined, function () {
    var o;
    o = this;
    return __generator(this, function (i) {
      switch (i.label) {
        case 0:
          if (Date.now() - this.ts_utc < 500) {
            return console.log("[ 点的有点快 ] >"), [2];
          } else {
            return this.hideHand(), v.GameCtrl.prevStep ? (this.ts_utc = Date.now(), 0 != r.UserData.hbNum ? [3, 2] : (u.App.sound.playEffect("audios/btn_click", p.BundleType.Game), [4, g.GameMgr.showVideoAd({
              lv: r.UserData.cgLv,
              itemName: "回退道具"
            })])) : [2];
          }
        case 1:
          if (1 != i.sent()) {
            return [2];
          } else {
            return null != (t = u.App.track) && t.trackEvent("cg_vd_" + r.UserData.cgLv), null != (e = u.App.track) && e.trackEvent("cg_props2_" + r.UserData.cgLv), [3, 3];
          }
        case 2:
          r.UserData.useProp(p.PropItemType.Hb);
          i.label = 3;
        case 3:
          return [4, v.GameCtrl.onRestore()];
        case 4:
          i.sent();
          this.scheduleOnce(function () {
            o.isDraw = true;
          }, .1);
          this.hideHand();
          return [2];
      }
    });
  });
};
w.prototype.onBtnNewBottleClick = function () {
  var t;
  var e;
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          if (Date.now() - this.js_utc < 500 || 0 == v.GameCtrl.bottleList.length) {
            return [2];
          } else {
            return this.hideHand(), this.js_utc = Date.now(), 0 != r.UserData.kpNum ? [3, 2] : (u.App.sound.playEffect("audios/btn_click", p.BundleType.Game), [4, g.GameMgr.showVideoAd({
              lv: r.UserData.cgLv,
              itemName: "空瓶道具"
            })]);
          }
        case 1:
          if (1 != o.sent()) {
            return [2];
          } else {
            return null != (t = u.App.track) && t.trackEvent("cg_vd_" + r.UserData.cgLv), null != (e = u.App.track) && e.trackEvent("cg_props3_" + r.UserData.cgLv), [3, 3];
          }
        case 2:
          r.UserData.useProp(p.PropItemType.Kp);
          o.label = 3;
        case 3:
          return [4, v.GameCtrl.onAddEmptyBottle()];
        case 4:
          o.sent();
          this.hideHand();
          this.isDraw = true;
          return [2];
      }
    });
  });
};
w.prototype.showHand = function () {
  var t;
  var e;
  if (!this.hand.active) {
    this.hand.active = true;
    this.guide_delay = 0;
    t = [this.btnDl];
    v.GameCtrl.prevStep && t.push(this.btnHt);
    0 < v.GameCtrl.bottleList.length && t.push(this.btnNewBottle);
    this.isSoftGuide = true;
    _.default.shuffle(t);
    e = t[0].convertToWorldSpaceAR(cc.v3(0, -25));
    e = this.node.convertToNodeSpaceAR(e);
    this.hand.position = e;
  }
};
w.prototype.hideHand = function () {
  if (this.isSoftGuide) {
    this.hand.active = false;
    this.hand_utc = Date.now();
  }
};
w.prototype.onBtnBackClick = function () {
  v.GameCtrl.gamePause();
  u.App.gui.openUI(f.UIEnum.SettingView);
};
w.prototype.onBottleDel = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      this.onGridLayerDraw();
      v.GameCtrl.onBottleDel(t);
      return [2];
    });
  });
};
w.prototype.onGridItemClick = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    var e;
    e = this;
    return __generator(this, function (o) {
      switch (o.label) {
        case 0:
          this.hideHand();
          return [4, v.GameCtrl.onGridItemClick(t, function () {
            e.onGridLayerDraw();
          })];
        case 1:
          o.sent();
          this.onGridLayerDraw();
          return [2];
      }
    });
  });
};
w.prototype.onPlayNext = function () {
  this.onPlayGame();
  this.updateView();
};
w.prototype.onPlayGame = function () {
  this.playGame();
};
w.prototype.onBoxsInit = function () {
  for (var t = 0; t < this.boxs.length; t++) {
    this.boxs[t].setStatus(1 < t);
    t < 2 && this.updateBox(this.boxs[t], true);
  }
};
w.prototype.onGameInit = function () {
  var t;
  t = this;
  this.gridLayer.opacity = 255;
  u.App.gui.isLock(true);
  for (var e = this.bottles.length = 0; e < this.gridLayer.childrenCount; e++) {
    var o;
    o = this.gridLayer.children[e].getComponent(s.default);
    this.bottles.push(o);
  }
  cc.tween(this.content).to(.2, {
    scale: 1
  }).call(function () {
    t.draw(.1);
    u.App.gui.isLock(false);
    t.hand_utc = Date.now();
  }).start();
};
w.prototype.updateBox = function (t, e, o) {
  var i;
  var n;
  undefined === e && (e = false);
  a = 0;
  if (o = undefined !== o && o) {
    n = v.GameCtrl.getWaterNums();
    i = 0;
    n.forEach(function (t, e) {
      4 <= t && 0 == i && (i = e);
    });
    if (0 == i) {
      a = v.GameCtrl.boxList.shift();
    } else {
      var a = i;
      for (var r = 0; r < v.GameCtrl.boxList.length; r++) {
        if (v.GameCtrl.boxList[r] == i) {
          v.GameCtrl.boxList.splice(r, 1);
          break;
        }
      }
    }
  } else {
    a = v.GameCtrl.boxList.shift();
  }
  if (a) {
    t.node.active = true;
    t.setColor(a);
    e && (t.isReady = true);
  } else {
    t.node.active = false;
  }
};
w.prototype.onPropItemChange = function () {
  this.updateProp();
};
w.prototype.onGameReplay = function () {
  this.onPlayGame();
};
w.prototype.onGameRevive = function (t) {
  if (null != t && t.isRevive) {
    v.GameCtrl.gameRevive(t.type);
  } else {
    v.GameCtrl.gameFail();
  }
};
w.prototype.lateUpdate = function () {
  if (this.isDraw) {
    this.draw();
    this.isDraw = false;
  }
};
w.prototype.checkTips = function (t) {
  undefined === t && (t = 0);
  var e = v.GameCtrl.getWaterNums();
  var o = true;
  for (var i = 0; i < this.boxs.length; i++) {
    var n;
    var a;
    if (!(n = this.boxs[i]).isLock && n.isReady && !n.isOccupied && (a = n.getColor(), 4 <= (e.get(a) || 0))) {
      o = false;
      break;
    }
  }
  if (o) {
    this.hand_tips_delay = t;
  } else {
    this.hand_tips_delay = 0;
    this.hand.active = false;
  }
  this.hand_utc = Date.now();
};
w.prototype.showHandTips = function () {
  this.hand_utc = Date.now();
  var t = false;
  for (var e = 2; e < this.boxs.length; e++) {
    var o;
    if ((o = this.boxs[e]).isLock) {
      var i;
      this.isSoftGuide = false;
      this.hand.active = true;
      i = o.node.convertToWorldSpaceAR(cc.v3(0, -45));
      i = this.node.convertToNodeSpaceAR(i);
      this.hand.position = i;
      t = true;
      break;
    }
  }
  if (!t && 0 < v.GameCtrl.bottleList.length) {
    this.isSoftGuide = false;
    this.hand.active = true;
    i = this.btnNewBottle.convertToWorldSpaceAR(cc.v3(0, -25));
    i = this.node.convertToNodeSpaceAR(i);
    this.hand.position = i;
  }
};
w.prototype.onPourWaterStart = function () {};
w.prototype.onPourWaterEnd = function () {
  this.isDraw = true;
  this.checkTips(2.5);
};
w.prototype.onFlyEnd = function () {
  this.isDraw = true;
};
w.prototype.onGridLayerDraw = function () {
  this.isDraw = true;
};
w.prototype.draw = function () {};
w.prototype.getRenderTexture = function (t, e, o, i) {
  var n;
  var a;
  var r;
  var s;
  var c;
  if (cc.isValid(t)) {
    return n = t.getBoundingBox(), a = Math.floor(n.width), r = Math.floor(n.height), i ? o.initWithSize(a, r, i) : o.initWithSize(a, r), (s = new cc.Node()).parent = t, (c = s.addComponent(cc.Camera)).clearFlags = cc.Camera.ClearFlags.COLOR, c.backgroundColor = cc.color(255, 255, 255, 0), c.zoomRatio = cc.winSize.height / r, c.cullingMask = e, c.targetTexture = o, c.render(t), s.destroy(), o;
  } else {
    return null;
  }
};
__decorate([i(cc.Sprite)], w.prototype, "bg", undefined);
__decorate([i(cc.Node)], w.prototype, "content", undefined);
__decorate([i(cc.Node)], w.prototype, "gridLayer", undefined);
__decorate([i(cc.Node)], w.prototype, "pourLayer", undefined);
__decorate([i(cc.Node)], w.prototype, "lockLayer", undefined);
__decorate([i(cc.Node)], w.prototype, "effectLayer0", undefined);
__decorate([i(cc.Node)], w.prototype, "effectLayer", undefined);
__decorate([i(cc.Node)], w.prototype, "btnBack1", undefined);
__decorate([i(cc.Label)], w.prototype, "lvLab1", undefined);
__decorate([i(cc.Node)], w.prototype, "btnDl", undefined);
__decorate([i(cc.Node)], w.prototype, "dl_add1", undefined);
__decorate([i(cc.Node)], w.prototype, "dl_video1", undefined);
__decorate([i(cc.Label)], w.prototype, "dl_numLab1", undefined);
__decorate([i(cc.Node)], w.prototype, "btnHt", undefined);
__decorate([i(cc.Node)], w.prototype, "ht_add1", undefined);
__decorate([i(cc.Node)], w.prototype, "ht_video1", undefined);
__decorate([i(cc.Node)], w.prototype, "ht_gray", undefined);
__decorate([i(cc.Label)], w.prototype, "ht_numLab1", undefined);
__decorate([i(cc.Node)], w.prototype, "btnNewBottle", undefined);
__decorate([i(cc.Node)], w.prototype, "bottle_add1", undefined);
__decorate([i(cc.Node)], w.prototype, "bottle_video1", undefined);
__decorate([i(cc.Label)], w.prototype, "bottle_numLab1", undefined);
__decorate([i(cc.Node)], w.prototype, "bt_gray", undefined);
__decorate([i(cc.Node)], w.prototype, "bottleLayer0", undefined);
__decorate([i(cc.Node)], w.prototype, "bottleLayer1", undefined);
__decorate([i(cc.Node)], w.prototype, "bottleLayer2", undefined);
__decorate([i(cc.Node)], w.prototype, "shadownLayer", undefined);
__decorate([i(cc.Node)], w.prototype, "finishLayer", undefined);
__decorate([i(cc.Sprite)], w.prototype, "gridSp", undefined);
__decorate([i(cc.Node)], w.prototype, "warnNode", undefined);
__decorate([i(cc.Node)], w.prototype, "btnTest", undefined);
__decorate([i([h.default])], w.prototype, "boxs", undefined);
__decorate([i(cc.Node)], w.prototype, "ui", undefined);
__decorate([i(cc.Node)], w.prototype, "hand", undefined);
def_GameView2 = __decorate([c], w);
exports.default = def_GameView2;