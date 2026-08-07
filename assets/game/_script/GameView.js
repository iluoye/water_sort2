var $9App = require("App");
var $9DateUtil = require("DateUtil");
var $9BasePanel = require("BasePanel");
var $9GameCtrl = require("GameCtrl");
var $9GameSetting = require("GameSetting");
var $9SkinData = require("SkinData");
var $9UserData = require("UserData");
var $9GameEnums = require("GameEnums");
var $9EventTypes = require("EventTypes");
var $9UIHelper = require("UIHelper");
var $9EffectMgr = require("EffectMgr");
var $9GameMgr = require("GameMgr");
var $9ResUtils = require("ResUtils");
var $9Rotate = require("Rotate");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_GameView = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.bg = null;
    e.top = null;
    e.content = null;
    e.gridLayer = null;
    e.pourLayer = null;
    e.lockLayer = null;
    e.lineLayer = null;
    e.lineNode = null;
    e.btContent = null;
    e.bottleNum = null;
    e.btnBack1 = null;
    e.lvLab1 = null;
    e.scoreLab1 = null;
    e.bsLab1 = null;
    e.timeLab1 = null;
    e.bar1 = null;
    e.btnSx1 = null;
    e.sx_add1 = null;
    e.sx_video1 = null;
    e.sx_plus1 = null;
    e.sx_numLab1 = null;
    e.btnXc1 = null;
    e.xc_add1 = null;
    e.xc_video1 = null;
    e.xc_plus1 = null;
    e.xc_numLab1 = null;
    e.btnTime1 = null;
    e.time_add1 = null;
    e.time_video1 = null;
    e.time_plus1 = null;
    e.time_numLab1 = null;
    e.btnLx = null;
    e.lx_add = null;
    e.lx_video = null;
    e.lx_plus = null;
    e.lx_numLab = null;
    e.bottleLayer0 = null;
    e.bottleLayer1 = null;
    e.bottleLayer2 = null;
    e.shadownLayer = null;
    e.finishLayer = null;
    e.wj_1 = null;
    e.wj_2 = null;
    e.gridSp = null;
    e.lightNode = null;
    e.warnNode = null;
    e.stepLayout = null;
    e.btnTest = null;
    e.skin_offset = new Map();
    e.lights = [];
    e.dl_utc = 0;
    e.ts_utc = 0;
    e.js_utc = 0;
    e.lx_utc = 0;
    e.lines = [];
    e.isTimeRoll = false;
    e.isStepRoll = false;
    e.isDraw = false;
    e.grid_rt = new cc.RenderTexture();
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    for (var t = 0; t < this.lightNode.childrenCount; t++) {
      this.lights.push(this.lightNode.children[t]);
    }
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
    this.lines.push(this.lineNode);
    for (t = 0; t < 12; t++) {
      var e = cc.instantiate(this.lineNode);
      e.parent = this.lineLayer;
      this.lines.push(e);
    }
  };
  _ctor.prototype.onEnable = function () {
    this.skin_offset.set(1, cc.v3(-1, 0));
    this.skin_offset.set(2, cc.v3(0, 0));
    this.skin_offset.set(3, cc.v3(0, 0));
    this.skin_offset.set(4, cc.v3());
    this.skin_offset.set(5, cc.v3());
    this.skin_offset.set(6, cc.v3(0, .5));
    $9GameCtrl.GameCtrl.init({
      gridLayer: this.gridLayer,
      pourLayer: this.pourLayer,
      lockLayer: this.lockLayer,
      bottleLayer0: this.bottleLayer0,
      finishLayer: this.finishLayer,
      bottleLayer1: this.bottleLayer1,
      bottleLayer2: this.bottleLayer2,
      shadownLayer: this.shadownLayer,
      btContent: this.btContent
    });
    this.onPlayGame();
    this.updateView();
    this.updateProp();
    this.initEvent();
  };
  _ctor.prototype.onDisable = function () {
    var t;
    if ($9GameEnums.GameMode.Endless == $9GameCtrl.GameCtrl.mode) {
      $9UserData.UserData.addRank(3);
    } else {
      $9GameEnums.GameMode.Normal == $9GameCtrl.GameCtrl.mode && $9UserData.UserData.addRank(1);
    }
    this.grid_rt.clear();
    null != (t = this.gridSp.spriteFrame) && t.destroy();
    this.gridSp.spriteFrame = null;
    $9GameCtrl.GameCtrl.clearGame();
    this.clear();
    $9App.App.event.targetOff(this);
  };
  _ctor.prototype.update = function (t) {
    $9GameCtrl.GameCtrl.onUpdate(t);
    this.updateTime();
    this.updateStepcount();
  };
  _ctor.prototype.setBg = function () {};
  _ctor.prototype.updateView = function () {
    if ($9GameEnums.GameMode.Normal == $9GameCtrl.GameCtrl.mode) {
      this.lvLab1.string = "关卡 " + $9UserData.UserData.ptLv;
    } else if ($9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode) {
      this.lvLab1.string = "关卡 " + $9UserData.UserData.cgLv;
    } else {
      this.lvLab1.string = "无尽模式";
    }
    this.lights.forEach(function (t) {
      t.active = false;
    });
    this.btnXc1.active = $9GameEnums.GameMode.Level != $9GameCtrl.GameCtrl.mode;
    this.btnLx.active = $9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode;
    this.updateStepcount();
    this.updateScore();
  };
  _ctor.prototype.updateStepcount = function () {
    if (!this.isStepRoll) {
      if ($9GameEnums.GameMode.Endless == $9GameCtrl.GameCtrl.mode) {
        this.bsLab1.string = "";
      } else {
        this.bsLab1.string = $9GameCtrl.GameCtrl.stepCount + "";
      }
      this.wj_1.active = $9GameEnums.GameMode.Endless == $9GameCtrl.GameCtrl.mode;
      this.warnCheck();
    }
  };
  _ctor.prototype.updateScore = function () {
    var t = 0;
    if ($9GameEnums.GameMode.Normal == $9GameCtrl.GameCtrl.mode) {
      t = $9UserData.UserData.ptScore;
    } else if ($9GameEnums.GameMode.Endless == $9GameCtrl.GameCtrl.mode) {
      t = $9UserData.UserData.wjScore;
    } else {
      $9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode && (t = $9UserData.UserData.cgScore);
    }
    this.scoreLab1.string = "" + t;
  };
  _ctor.prototype.updateTime = function () {
    if (!this.isTimeRoll) {
      if ($9GameMgr.GameMgr.isGm) {
        this.timeLab1.string = "";
      } else {
        this.timeLab1.string = $9DateUtil.default.secondFormat1($9GameCtrl.GameCtrl.playTime);
        if ($9GameEnums.GameMode.Course != $9GameCtrl.GameCtrl.mode) {
          this.bar1.fillRange = cc.misc.clamp01($9GameCtrl.GameCtrl.playTime / $9GameCtrl.GameCtrl.maxTime), this.warnCheck();
        }
      }
    }
  };
  _ctor.prototype.updateProp = function () {
    this.sx_numLab1.string = "" + $9UserData.UserData.sxNum;
    this.xc_numLab1.string = "" + $9UserData.UserData.tsNum;
    this.time_numLab1.string = "" + $9UserData.UserData.jsNum;
    this.lx_numLab.string = "" + $9UserData.UserData.lxNum;
    this.sx_video1.active = $9UserData.UserData.sxNum <= 0;
    this.xc_video1.active = $9UserData.UserData.tsNum <= 0;
    this.lx_video.active = $9UserData.UserData.lxNum <= 0;
    this.time_video1.active = $9UserData.UserData.jsNum <= 0;
    this.sx_add1.active = 0 < $9UserData.UserData.sxNum;
    this.xc_add1.active = 0 < $9UserData.UserData.tsNum;
    this.lx_add.active = 0 < $9UserData.UserData.lxNum;
    this.time_add1.active = 0 < $9UserData.UserData.jsNum;
    this.sx_plus1.active = $9UserData.UserData.sxNum <= 0;
    this.xc_plus1.active = $9UserData.UserData.tsNum <= 0;
    this.lx_plus.active = $9UserData.UserData.lxNum <= 0;
    this.time_plus1.active = $9UserData.UserData.jsNum <= 0;
    this.sx_numLab1.node.active = 0 < $9UserData.UserData.sxNum;
    this.xc_numLab1.node.active = 0 < $9UserData.UserData.tsNum;
    this.lx_numLab.node.active = 0 < $9UserData.UserData.lxNum;
    this.time_numLab1.node.active = 0 < $9UserData.UserData.jsNum;
  };
  _ctor.prototype.warnCheck = function () {
    if (this.warnNode.active) {
      5 < $9GameCtrl.GameCtrl.stepCount && 30 < $9GameCtrl.GameCtrl.playTime && (this.warnNode.active = false);
    } else {
      ($9GameCtrl.GameCtrl.stepCount <= 5 || $9GameCtrl.GameCtrl.playTime <= 30) && (this.warnNode.active = true);
    }
  };
  _ctor.prototype.playGame = function () {
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (t) {
        switch (t.label) {
          case 0:
            this.isStepRoll = false;
            this.isTimeRoll = false;
            this.warnNode.active = false;
            this.gridSp.node.active = false;
            this.stepLayout.parent.active = true;
            cc.Tween.stopAllByTarget(this.content);
            $9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode && 0 == $9GameSetting.GameSetting.cg_show_step && (this.stepLayout.parent.active = false);
            $9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode && (this.content.scale = 1.2);
            return [4, $9GameCtrl.GameCtrl.playGame()];
          case 1:
            t.sent();
            this.lineLayer.active = false;
            return [2];
        }
      });
    });
  };
  _ctor.prototype.initEvent = function () {
    $9App.App.event.on($9EventTypes.default.On_Bottle_Item_Click, this.onGridItemClick, this);
    $9App.App.event.on($9EventTypes.default.On_Bottle_Collect, this.onBottleCollect, this);
    $9App.App.event.on($9EventTypes.default.On_Next_Level, this.onPlayNext, this);
    $9App.App.event.on($9EventTypes.default.On_Game_Init, this.onGameInit, this);
    $9App.App.event.on($9EventTypes.default.On_Prop_Num_Change, this.onPropItemChange, this);
    $9App.App.event.on($9EventTypes.default.On_Game_Replay, this.onGameReplay, this);
    $9App.App.event.on($9EventTypes.default.On_Game_Revive, this.onGameRevive, this);
    $9App.App.event.on($9EventTypes.default.On_Bottle_Del, this.onBottleDel, this);
    $9App.App.event.on($9EventTypes.default.On_Score_Change, this.updateScore, this);
    $9App.App.event.on($9EventTypes.default.On_Bottle_Num_Change, this.onBottleNum, this);
    $9App.App.event.on($9EventTypes.default.On_Game_Unlock_Bot, this.unlockBot, this);
    $9App.App.event.on($9EventTypes.default.On_Pour_Water_Act_End, this.onPourWaterEnd, this);
    $9App.App.event.on($9EventTypes.default.On_Next_Fly_End, this.onFlyEnd, this);
    $9App.App.event.on($9EventTypes.default.On_Game_Time_Add, this.onTimeAdd, this);
    $9App.App.event.on($9EventTypes.default.On_Game_Step_Add, this.onStepAdd, this);
    $9App.App.event.on($9EventTypes.default.On_Endless_Clear_One, this.onClearAddTime, this);
    this.on(this.stepLayout, function () {
      $9GameCtrl.GameCtrl.addStep(1);
    }, this);
    this.on(this.btnSx1, this.onBtnSxClick, this, {
      sound: {}
    });
    this.on(this.btnXc1, this.onBtnXcClick, this, {
      sound: {}
    });
    this.on(this.btnLx, this.onBtnLxClick, this, {
      sound: {}
    });
    this.on(this.btnTime1, this.onBtnTimeClick, this, {
      sound: {}
    });
    this.on(this.btnBack1, this.onBtnBackClick, this);
    this.on(this.btnTest, function () {
      $9GameCtrl.GameCtrl.gameWin();
    }, this);
  };
  _ctor.prototype.onClearAddTime = function () {
    $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.short_addtime, $9GameEnums.BundleType.Game);
    $9EffectMgr.EffectMgr.showTips3("+" + $9GameSetting.GameSetting.endless_add_time + "s", this.top.position.sub(cc.v3(-150, 40)));
  };
  _ctor.prototype.onTimeAdd = function (t) {
    var e = this;
    this.warnCheck();
    this.isTimeRoll = true;
    var o = {
      value: t.old
    };
    t.isAudio && $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.add, $9GameEnums.BundleType.Game);
    cc.tween(o).to(.7, {
      value: t.now
    }, {
      onUpdate: function () {
        e.timeLab1.string = $9DateUtil.default.secondFormat1(Math.ceil(o.value));
        $9GameEnums.GameMode.Course != $9GameCtrl.GameCtrl.mode && (e.bar1.fillRange = cc.misc.clamp01(o.value / $9GameCtrl.GameCtrl.maxTime));
      }
    }).call(function () {
      e.isTimeRoll = false;
      e.updateTime();
    }).start();
    cc.tween(this.timeLab1.node).sequence(cc.tween().to(.1, {
      scale: 1.2
    }), cc.tween().to(.1, {
      scale: 1
    })).repeat(3).call(function () {
      e.timeLab1.node.scale = 1;
    }).start();
  };
  _ctor.prototype.onStepAdd = function (t) {
    var e = this;
    this.warnCheck();
    this.isStepRoll = true;
    var o = {
      value: t.old
    };
    $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.add, $9GameEnums.BundleType.Game);
    cc.tween(o).to(.7, {
      value: t.now
    }, {
      onUpdate: function () {
        e.bsLab1.string = "" + Math.ceil(o.value);
      }
    }).call(function () {
      e.isStepRoll = false;
      e.updateStepcount();
    }).start();
    cc.tween(this.stepLayout).sequence(cc.tween().to(.1, {
      scale: 1.2
    }), cc.tween().to(.1, {
      scale: 1
    })).repeat(3).call(function () {
      e.stepLayout.scale = 1;
    }).start();
  };
  _ctor.prototype.unlockBot = function () {
    $9GameCtrl.GameCtrl.onUnlockBot();
  };
  _ctor.prototype.showTipsLight = function (t) {
    var e = t.item1.convertToWorldSpaceAR(cc.v3(0, -100));
    var o = t.item2.convertToWorldSpaceAR(cc.v3(0, -100));
    this.lights[0].position = this.lightNode.convertToNodeSpaceAR(e);
    this.lights[1].position = this.lightNode.convertToNodeSpaceAR(o);
    this.lights[0].active = true;
    this.lights[1].active = true;
  };
  _ctor.prototype.onBtnSxClick = function () {
    var t;
    var e;
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            if (Date.now() - this.dl_utc < 500) {
              return [2];
            } else {
              return this.dl_utc = Date.now(), 0 != $9UserData.UserData.sxNum ? [3, 2] : ($9App.App.sound.playEffect("audios/btn_click", $9GameEnums.BundleType.Game), [4, $9GameMgr.GameMgr.showVideoAd({
                lv: $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal ? 1e3 + $9UserData.UserData.ptLv : 1e4,
                itemName: "刷新道具"
              })]);
            }
          case 1:
            if (1 != o.sent()) {
              return [2];
            }
            $9UserData.UserData.addProp($9GameEnums.PropItemType.Refresh, 1, false);
            $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal && null != (t = $9App.App.track) && t.trackEvent("tz_vd_" + $9UserData.UserData.ptLv);
            $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Endless && null != (e = $9App.App.track) && e.trackEvent("wj_vd");
            o.label = 2;
          case 2:
            $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.disruption, $9GameEnums.BundleType.Game);
            $9UserData.UserData.useProp($9GameEnums.PropItemType.Refresh);
            $9GameCtrl.GameCtrl.onRefresh();
            this.draw(.1);
            return [2];
        }
      });
    });
  };
  _ctor.prototype.onBtnLxClick = function () {
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (t) {
        switch (t.label) {
          case 0:
            if (Date.now() - this.lx_utc < 500) {
              return [2];
            } else {
              return this.lx_utc = Date.now(), 0 != $9UserData.UserData.lxNum ? [3, 2] : ($9App.App.sound.playEffect("audios/btn_click", $9GameEnums.BundleType.Game), [4, $9GameMgr.GameMgr.showVideoAd()]);
            }
          case 1:
            if (1 != t.sent()) {
              return [2];
            }
            $9UserData.UserData.addProp($9GameEnums.PropItemType.Lx, 1, false);
            t.label = 2;
          case 2:
            $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.tips, $9GameEnums.BundleType.Game);
            $9UserData.UserData.useProp($9GameEnums.PropItemType.Lx);
            $9GameCtrl.GameCtrl.onLx();
            this.draw(.1);
            return [2];
        }
      });
    });
  };
  _ctor.prototype.onBtnXcClick = function () {
    var t;
    var e;
    return __awaiter(this, undefined, undefined, function () {
      var o;
      return __generator(this, function (n) {
        switch (n.label) {
          case 0:
            if (Date.now() - this.ts_utc < 500) {
              return console.log("[ 点的有点快 ] >"), [2];
            } else {
              return this.ts_utc = Date.now(), 0 != $9UserData.UserData.tsNum ? [3, 2] : ($9App.App.sound.playEffect("audios/btn_click", $9GameEnums.BundleType.Game), [4, $9GameMgr.GameMgr.showVideoAd({
                lv: $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal ? 1e3 + $9UserData.UserData.ptLv : 1e4,
                itemName: "提示道具"
              })]);
            }
          case 1:
            if (1 != n.sent()) {
              return [2];
            }
            $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal && null != (t = $9App.App.track) && t.trackEvent("tz_vd_" + $9UserData.UserData.ptLv);
            $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Endless && null != (e = $9App.App.track) && e.trackEvent("wj_vd");
            $9UserData.UserData.addProp($9GameEnums.PropItemType.Tips, 1, false);
            n.label = 2;
          case 2:
            $9UserData.UserData.useProp($9GameEnums.PropItemType.Tips);
            if ((o = $9GameCtrl.GameCtrl.onTips()).item1 && o.item2) {
              $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.tips, $9GameEnums.BundleType.Game);
              this.showTipsLight(o);
            }
            return [2];
        }
      });
    });
  };
  _ctor.prototype.onBtnTimeClick = function () {
    var t;
    var e;
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            if (Date.now() - this.js_utc < 500) {
              return [2];
            } else {
              return this.js_utc = Date.now(), 0 != $9UserData.UserData.jsNum ? [3, 2] : ($9App.App.sound.playEffect("audios/btn_click", $9GameEnums.BundleType.Game), [4, $9GameMgr.GameMgr.showVideoAd({
                lv: $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal ? 1e3 + $9UserData.UserData.ptLv : 1e4,
                itemName: "加时道具"
              })]);
            }
          case 1:
            if (1 != o.sent()) {
              return [2];
            }
            $9UserData.UserData.addProp($9GameEnums.PropItemType.Time, 1, false);
            $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal && null != (t = $9App.App.track) && t.trackEvent("tz_vd_" + $9UserData.UserData.ptLv);
            $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Endless && null != (e = $9App.App.track) && e.trackEvent("wj_vd");
            o.label = 2;
          case 2:
            $9UserData.UserData.useProp($9GameEnums.PropItemType.Time);
            $9GameCtrl.GameCtrl.onAddTime($9GameSetting.GameSetting.add_time_sec);
            return [2];
        }
      });
    });
  };
  _ctor.prototype.onBtnBackClick = function () {
    $9GameCtrl.GameCtrl.gamePause();
    $9App.App.gui.openUI($9UIHelper.UIEnum.SettingView);
  };
  _ctor.prototype.onBottleDel = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function () {
        this.onGridLayerDraw();
        $9GameCtrl.GameCtrl.onBottleDel(t);
        return [2];
      });
    });
  };
  _ctor.prototype.onBottleCollect = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      var o;
      return __generator(this, function () {
        this.lights.forEach(function (t) {
          t.active = false;
        });
        this.lightNode.position = this.gridLayer.position;
        this.lightNode.scale = this.gridLayer.scale;
        for (e = 0; e < this.lights.length; e++) {
          if (!(o = this.lights[e]).active) {
            o.position = t.pos.add(cc.v3(0, -130));
            o.active = true;
            o.getComponent($9Rotate.default).play_sec = 1;
            break;
          }
        }
        return [2];
      });
    });
  };
  _ctor.prototype.onGridItemClick = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e = this;
      return __generator(this, function (o) {
        switch (o.label) {
          case 0:
            this.lights.forEach(function (t) {
              t.active = false;
            });
            return [4, $9GameCtrl.GameCtrl.onGridItemClick(t, function () {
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
  _ctor.prototype.onPlayNext = function () {
    this.onPlayGame();
    this.updateView();
  };
  _ctor.prototype.onPlayGame = function () {
    this.playGame();
  };
  _ctor.prototype.onBottleNum = function (t) {
    this.bottleNum.string = "" + ($9GameEnums.GameMode.Endless == $9GameCtrl.GameCtrl.mode ? "" : t.nums);
    this.wj_2.active = $9GameEnums.GameMode.Endless == $9GameCtrl.GameCtrl.mode;
    this.bottleNum.node.active = $9GameEnums.GameMode.Normal == $9GameCtrl.GameCtrl.mode;
  };
  _ctor.prototype.onGameInit = function () {
    var t = this;
    if ($9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode) {
      this.gridLayer.opacity = 255;
      $9App.App.gui.isLock(true);
      cc.tween(this.content).to(.2, {
        scale: 1
      }).call(function () {
        t.draw(.1);
        $9App.App.gui.isLock(false);
      }).start();
    } else {
      this.draw(.1);
    }
  };
  _ctor.prototype.onPropItemChange = function () {
    this.updateProp();
  };
  _ctor.prototype.onGameReplay = function () {
    this.onPlayGame();
  };
  _ctor.prototype.onGameRevive = function (t) {
    if (null != t && t.isRevive) {
      $9GameCtrl.GameCtrl.gameRevive(t.type);
    } else {
      $9GameCtrl.GameCtrl.gameFail();
    }
  };
  _ctor.prototype.lateUpdate = function () {
    if (this.isDraw) {
      this.draw();
      this.isDraw = false;
    }
  };
  _ctor.prototype.onPourWaterEnd = function () {
    this.isDraw = true;
  };
  _ctor.prototype.onFlyEnd = function () {
    this.isDraw = true;
  };
  _ctor.prototype.onGridLayerDraw = function () {
    this.isDraw = true;
  };
  _ctor.prototype.draw = function (t) {
    function e() {
      var t;
      o.gridLayer.opacity = 255;
      o.grid_rt.clear();
      null != (t = o.gridSp.spriteFrame) && t.destroy();
      o.gridSp.node.active || (o.gridSp.node.active = true);
      var e = o.getRenderTexture(o.gridLayer, 4, o.grid_rt, cc.gfx.RB_FMT_S8);
      var i = new cc.SpriteFrame();
      i.setTexture(e);
      o.gridSp.spriteFrame = i;
      var n = o.skin_offset.get($9SkinData.SkinData.bot_skin) || cc.v3();
      o.gridSp.node.position = o.gridLayer.position.add(n);
      o.gridLayer.opacity = 0;
    }
    var o = this;
    undefined === t && (t = 0);
    this.isDraw = false;
    this.unscheduleAllCallbacks();
    if (0 < t) {
      this.scheduleOnce(function () {
        e();
      }, t);
    } else {
      e();
    }
  };
  _ctor.prototype.getRenderTexture = function (t, e, o, i) {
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
  __decorate([ccp_property(cc.Sprite)], _ctor.prototype, "bg", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "top", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "content", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "gridLayer", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "pourLayer", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lockLayer", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lineLayer", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lineNode", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btContent", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "bottleNum", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btnBack1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "lvLab1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "scoreLab1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "bsLab1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "timeLab1", undefined);
  __decorate([ccp_property(cc.Sprite)], _ctor.prototype, "bar1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btnSx1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "sx_add1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "sx_video1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "sx_plus1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "sx_numLab1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btnXc1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "xc_add1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "xc_video1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "xc_plus1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "xc_numLab1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btnTime1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "time_add1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "time_video1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "time_plus1", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "time_numLab1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btnLx", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lx_add", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lx_video", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lx_plus", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "lx_numLab", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "bottleLayer0", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "bottleLayer1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "bottleLayer2", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "shadownLayer", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "finishLayer", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "wj_1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "wj_2", undefined);
  __decorate([ccp_property(cc.Sprite)], _ctor.prototype, "gridSp", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "lightNode", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "warnNode", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "stepLayout", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "btnTest", undefined);
  return __decorate([ccp_ccclass], _ctor);
}($9BasePanel.default);
exports.default = def_GameView;