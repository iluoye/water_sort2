var $9SpineEffect = require("SpineEffect");
var $9App = require("App");
var $9ArrayUtil = require("ArrayUtil");
var $9MathUtil = require("MathUtil");
var $9BaseUI = require("BaseUI");
var $9GameCtrl = require("GameCtrl");
var $9UserData = require("UserData");
var $9GameConst = require("GameConst");
var $9GameEnums = require("GameEnums");
var $9EventTypes = require("EventTypes");
var $9GameMgr = require("GameMgr");
var $9ResUtils = require("ResUtils");
var $9Cover = require("Cover");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_BottleItem = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.content = null;
    e.shuizhu = null;
    e.shuizhuBody = null;
    e.mask = null;
    e.video = null;
    e.waters = [];
    e.whs = [];
    e.bottle0 = null;
    e.bottle1 = null;
    e.heightLight = null;
    e.steel = null;
    e.full = null;
    e.shadown = null;
    e.finish = null;
    e.finishEff = null;
    e.layout = null;
    e.gou = null;
    e.steelBiao = null;
    e.steelNumLab = null;
    e.shadownSp = null;
    e.shadownList = [];
    e.cover = null;
    e.effect = null;
    e.zdEff = null;
    e.sdEff = null;
    e.itemPos = [];
    e.colorList = [];
    e.basePos = cc.v3();
    e.steelPos = cc.v3();
    e._canClick = true;
    e.tempPoints = [];
    e._status = 0;
    e.darkNum = 0;
    e.isRefresh = false;
    e._isFinshed = false;
    e.timeMap = new Map();
    e.bot_pos0 = null;
    e.bot_pos1 = null;
    e.floatTw = null;
    e.layer0 = null;
    e.layer1 = null;
    e.gouTw = null;
    e.scale = 1;
    e.steelColor = 0;
    e.steelNum = 0;
    e.shakeTw = null;
    return e;
  }
  __extends(_ctor, t);
  Object.defineProperty(_ctor.prototype, "canClick", {
    set: function (t) {
      this._canClick = t;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "status", {
    get: function () {
      return this._status;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isLock", {
    get: function () {
      return 2 == this._status;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isFinshed", {
    get: function () {
      return this._isFinshed;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.onLoad = function () {
    var t = this;
    this.layer0 = this.content.getChildByName("layer0");
    this.layer1 = this.content.getChildByName("layer1");
    this.heightLight.active = false;
    this.steel.active = false;
    this.bot_pos0 = $9MathUtil.default.v3Copy(this.bottle0.position);
    this.bot_pos1 = $9MathUtil.default.v3Copy(this.bottle1.position);
    this.steelPos = $9MathUtil.default.v3Copy(this.steel.position);
    this.timeMap.set(1, .3);
    this.timeMap.set(2, .5);
    this.timeMap.set(3, .65);
    this.timeMap.set(4, .8);
    for (var e = 0; e < this.waters.length; e++) {
      this.itemPos[e] = $9MathUtil.default.v3Copy(this.waters[e].position);
    }
    this.floatTw = cc.tween(this.content).sequence(cc.tween(this.content).to(.5, {
      position: cc.v3(0, 4),
      angle: -3
    }), cc.tween(this.content).to(.5, {
      position: cc.v3(0, 8),
      angle: 0
    }), cc.tween(this.content).to(.5, {
      position: cc.v3(0, 4),
      angle: 3
    }), cc.tween(this.content).to(.5, {
      position: cc.v3(0, 0),
      angle: 0
    })).repeatForever();
    this.gouTw = cc.tween(this.gou).call(function () {
      t.gou.scale = 1;
    }).sequence(cc.tween(this.gou).to(.7, {
      scale: 1.5
    }), cc.tween(this.gou).to(.3, {
      scale: 1
    }));
  };
  _ctor.prototype.setSelected = function (t) {
    return __awaiter(this, undefined, undefined, function () {
      var e;
      var o = this;
      return __generator(this, function (i) {
        switch (i.label) {
          case 0:
            if (t) {
              return $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.pickUp, $9GameEnums.BundleType.Game), this.heightLight.active = true, this.stopShake(), $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Level && (e = $9GameCtrl.GameCtrl.getColor(this.colorList[this.colorList.length - 1]), this.zdEff.color = e[1], this.shakeTw = cc.tween(this.node).delay(.7).call(function () {
                o.zdEff.active = false;
              }), t) && cc.tween(this.content).to(.06, {
                scale: 1.06,
                position: cc.v3(0, 15)
              }).to(.03, {
                scale: 1,
                position: cc.v3(0, 0)
              }).start(), this.shadownSp.spriteFrame = this.shadownList[2], cc.tween(this.shadown).to(.08, {
                position: cc.v3(this.basePos.x + 30 + 25, this.basePos.y - 190 + 30)
              }).start(), [4, this.moveTo(cc.v3(this.basePos.x, this.basePos.y + 40), .06, 0, false, function () {
                var t;
                var e;
                if ($9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Level) {
                  o.zdEff.active = true;
                  null != (t = o.shakeTw) && t.start();
                } else {
                  null != (e = o.floatTw) && e.start();
                }
              })];
            } else {
              return [3, 2];
            }
          case 1:
            i.sent();
            return [3, 4];
          case 2:
            this.stopFloat();
            cc.tween(this.shadown).to(.08, {
              position: cc.v3(this.basePos.x + 30, this.basePos.y - 190)
            }).call(function () {
              o.shadownSp.spriteFrame = o.shadownList[0];
            }).start();
            this.heightLight.active = false;
            return [4, this.moveTo(cc.v3(this.basePos.x, this.basePos.y), .06, 0, false, function () {
              var t;
              $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Level && (o.zdEff.active = true, null != (t = o.shakeTw)) && t.start();
            })];
          case 3:
            i.sent();
            i.label = 4;
          case 4:
            return [2];
        }
      });
    });
  };
  _ctor.prototype.stopFloat = function () {
    var t;
    null != (t = this.floatTw) && t.stop();
    cc.Tween.stopAllByTarget(this.content);
    this.content.position = cc.v3(0, 0);
    this.content.angle = 0;
  };
  _ctor.prototype.onEnable = function () {
    var t = this;
    this.zdEff.active = false;
    this.sdEff.active = false;
    this.heightLight.active = false;
    this.unscheduleAllCallbacks();
    this.content.angle = 0;
    this.scheduleOnce(function () {
      t.basePos.x = t.node.position.x;
      t.basePos.y = t.node.position.y;
      t.on(t.content, t.onNodeClick, t, {
        sound: {}
      });
      t.isMask = false;
    });
    $9App.App.event.on($9EventTypes.default.On_Bottle_Collect_End, this.onBottleCollectEnd, this);
  };
  _ctor.prototype.onBottleCollectEnd = function (t) {
    if (0 < this.steelNum && (0 === this.steelColor || this.steelColor == t.color) && (--this.steelNum, this.steelNumLab.string = this.steelNum.toString(), 0 == this.steelNum)) {
      this.steelNumLab.string = "";
      this.shadown.opacity = 255;
      this.steelFlyout();
    }
  };
  Object.defineProperty(_ctor.prototype, "isMask", {
    set: function () {},
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.getWaterNum = function () {
    return this.colorList.length;
  };
  _ctor.prototype.setSteel = function (t, e) {
    this.steelColor = t;
    this.steelNum = e;
    this.steel.active = 0 < e;
    this.steelNumLab.string = e.toString();
    this.steelBiao.color = 0 != t ? $9GameCtrl.GameCtrl.getColor(t)[0] : cc.Color.WHITE;
  };
  _ctor.prototype.getColors = function () {
    return this.colorList;
  };
  _ctor.prototype.calcPoints = function () {
    for (var t = 0; t < $9GameConst.GameConst.b1_points.length; t++) {
      this.tempPoints[t] || (this.tempPoints[t] = cc.v3());
      var e = $9GameConst.GameConst.b1_points[t];
      var o = this.mask.node.convertToWorldSpaceAR(e);
      this.tempPoints[t].x = o.x;
      this.tempPoints[t].y = o.y;
    }
    return this.tempPoints;
  };
  _ctor.prototype.onDisable = function () {
    this.off(this.content);
    this.clear();
    $9App.App.event.targetOff(this);
  };
  _ctor.prototype.clear = function () {
    this.colorList.length = 0;
    this.showWaterItems();
  };
  _ctor.prototype.onNodeClick = function () {
    var t;
    var e;
    var o;
    var i;
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (a) {
        switch (a.label) {
          case 0:
            if (2 != this._status) {
              return [3, 2];
            } else {
              return [4, $9GameMgr.GameMgr.showVideoAd()];
            }
          case 1:
            if (1 == a.sent()) {
              if ($9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Normal) {
                null != (t = $9App.App.track) && t.trackEvent("tz_vd_" + $9UserData.UserData.ptLv);
              } else if ($9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Endless) {
                null != (e = $9App.App.track) && e.trackEvent("wj_vd");
              } else {
                $9GameCtrl.GameCtrl.mode == $9GameEnums.GameMode.Level && (null != (o = $9App.App.track) && o.trackEvent("cg_vd_" + $9UserData.UserData.cgLv), null != (i = $9App.App.track) && i.trackEvent("cg_kongping_" + $9UserData.UserData.cgLv));
              }
              this.unlock();
            }
            return [2];
          case 2:
            !this._canClick || this.isFull() || 0 < this.steelNum || this.isRefresh || $9App.App.event.emit($9EventTypes.default.On_Bottle_Item_Click, this);
            return [2];
        }
      });
    });
  };
  _ctor.prototype.unlock = function () {
    if (2 == this._status) {
      this._status = 0;
      this.video.active = false;
    }
  };
  _ctor.prototype.setScale = function (t) {
    this.scale = t;
  };
  _ctor.prototype.setData = function (t, e, o, i) {
    undefined === o && (o = 0);
    this.finish.active = false;
    this.finish.parent = this.content;
    this.finish.position = cc.v3();
    this.steel.active = false;
    this._isFinshed = false;
    this.heightLight.active = false;
    this.darkNum = o;
    this._status = e;
    this.video.active = 2 == this._status;
    this.shuizhu.active = false;
    this.full.active = false;
    this._canClick = true;
    this.isRefresh = false;
    this.stopFloat();
    this.appear();
    this.steelNum = 0;
    this.steelColor = 0;
    this.layout.node.active = true;
    cc.Tween.stopAllByTarget(this.node);
    $9ArrayUtil.default.clone(t, this.colorList);
    this.initWaterColor();
    this.updateWaterHeight($9GameConst.GameConst.WaterMaxY[t.length]);
    this.showWaterItems();
    if (i) {
      this.setSteel(i.color, i.num);
      this.shadownSp.spriteFrame = this.shadownList[1];
    } else {
      this.shadownSp.spriteFrame = this.shadownList[0];
    }
  };
  _ctor.prototype.initWaterColor = function () {
    var t = this;
    this.whs.forEach(function (t) {
      t.active = false;
    });
    var e = false;
    var o = this.darkNum;
    this.darkNum = Math.min(this.darkNum, this.colorList.length - 1);
    var i = -1;
    if (0 < o && this.darkNum < o) {
      i = this.darkNum;
      $9App.App.event.emit($9EventTypes.default.On_Wh_Effect, this.node.position);
    }
    var a = this;
    for (var r = this.colorList.length - 1; 0 <= r; r--) {
      !function (o) {
        var n = a.colorList[o];
        var r = -1;
        0 < o && (r = a.colorList[o - 1]);
        !e && o < a.darkNum && (e = true);
        var s = $9GameCtrl.GameCtrl.getColor(n);
        a.waters[o] || console.log("[BottleItem]-->[line:314]:");
        a.waters[o] && a.waters[o].children.forEach(function (a) {
          if (e) {
            a.color = cc.Color.BLACK.fromHEX("#3E3E3E");
            t.whs[o].active = true;
            "bot" == a.name && (a.opacity = 255);
          } else {
            if ("top" != a.name) {
              a.color = s[0], "bot" == a.name && (!(0 < t.darkNum) || o > t.darkNum ? a.opacity = r == n ? 255 : 0 : a.opacity = 0);
            } else {
              a.color = s[1];
            }
            if (o == i) {
              a.color = cc.Color.BLACK.fromHEX("#3E3E3E"), ("top" != a.name ? cc.tween(a).to(.2, {
                color: s[0]
              }).call(function () {
                a.color = s[0];
              }) : cc.tween(a).to(.2, {
                color: s[1]
              }).call(function () {
                a.color = s[1];
              })).start();
            }
          }
        });
      }(r);
    }
  };
  _ctor.prototype.rotateTo = function (t) {
    this.content.angle = t;
    var e = 0;
    var o = 4 * $9GameConst.GameConst.GridHeight + 20;
    var i = o / 4 - 3;
    var n = o / 3 - 6;
    var a = o / 2 - 9;
    var r = o / 2 + 60;
    t >= $9GameConst.GameConst.BottleAngles[3] && (this.waters[3].active = false);
    t >= $9GameConst.GameConst.BottleAngles[2] && (this.waters[2].active = false);
    t >= $9GameConst.GameConst.BottleAngles[1] && (this.waters[1].active = false);
    t <= 30 && (e = $9GameConst.GameConst.GridHeight + 4 * cc.misc.clamp01(t / 15));
    for (var s = 3; 0 <= s; s--) {
      var c;
      var l;
      var u = this.waters[s];
      u.skewY = cc.misc.clampf(-t, -86, 0);
      if (u.active) {
        if (t <= 30) {
          u.height = e;
        } else if (t <= $9GameConst.GameConst.BottleAngles[3]) {
          l = (c = $9GameConst.GameConst.BottleAngles[3]) - $9GameConst.GameConst.BottleAngles[4];
          u.height = 3 == s ? i * cc.misc.clamp01((c - t) / l) : cc.misc.lerp(i, n, cc.misc.clamp01((t - $9GameConst.GameConst.BottleAngles[4]) / l));
        } else if (t <= $9GameConst.GameConst.BottleAngles[2]) {
          l = (c = $9GameConst.GameConst.BottleAngles[2]) - $9GameConst.GameConst.BottleAngles[3];
          u.height = 2 == s ? n * cc.misc.clamp01((c - t) / l) : cc.misc.lerp(n, a, cc.misc.clamp01((t - $9GameConst.GameConst.BottleAngles[3]) / l));
        } else if (t <= $9GameConst.GameConst.BottleAngles[1]) {
          l = (c = $9GameConst.GameConst.BottleAngles[1]) - $9GameConst.GameConst.BottleAngles[2];
          u.height = 1 == s ? a * cc.misc.clamp01((c - t) / l) : cc.misc.lerp(a, r, cc.misc.clamp01((t - $9GameConst.GameConst.BottleAngles[2]) / l));
        } else {
          l = (c = $9GameConst.GameConst.BottleAngles[0]) - $9GameConst.GameConst.BottleAngles[1];
          u.height = r * cc.misc.clamp01((c - t) / l);
          u.x = 84 < t ? (t - 84) / 5.5 * -40 : 0;
        }
      }
    }
  };
  _ctor.prototype.moveTo = function (t, e, o, i, n) {
    var a = this;
    undefined === i && (i = false);
    return new Promise(function (r) {
      var s;
      if (!e) {
        s = t.sub(a.node.position).mag();
        e = s / 1600;
      }
      o && (e -= o);
      e = cc.misc.clampf(e, .1, 5);
      cc.Tween.stopAllByTarget(a.node);
      var c = cc.tween(a.node);
      if (i) {
        c.to(e, {
          position: t
        }, {
          easing: function (t, e) {
            return t * t * (((e = undefined === e ? -4 : e) + 1) * t - e);
          }
        });
      } else {
        c.to(e, {
          position: t
        });
      }
      c.call(function () {
        n && n();
        r();
      }).start();
    });
  };
  _ctor.prototype.moveBack = function (t) {
    undefined === t && (t = 0);
    return __awaiter(this, undefined, undefined, function () {
      return __generator(this, function (e) {
        switch (e.label) {
          case 0:
            return [4, this.moveTo(this.basePos, t, 0, true)];
          case 1:
            e.sent();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.calculateTriangleSides = function (t) {
    var e = $9MathUtil.default.calculateTriangleSides(t, 20, false);
    var o = e.adjacent;
    e.hypotenuse;
    return {
      angle: t,
      opposite: $9MathUtil.default.calculateRightTriangleSides(t, o).opposite,
      adjacent: o
    };
  };
  _ctor.prototype.stopShake = function () {
    var t;
    null != (t = this.shakeTw) && t.stop();
    this.zdEff.active = false;
  };
  _ctor.prototype.waterOut = function (t) {
    var e = this;
    return new Promise(function (o) {
      var i = t.color;
      var a = t.num;
      var s = t.dir;
      var c = t.pos;
      var l = t.callback;
      e.shuizhu.active = false;
      e.node.scaleX = s;
      e.bottle0.scaleX = s;
      e.bottle1.scaleX = s;
      e.whs[0].parent.scaleX = s;
      e.heightLight.active = false;
      e.stopFloat();
      e.stopShake();
      var h = e.colorList.length - a;
      var d = $9GameConst.GameConst.BottleAngles[h];
      var f = [78, 66, 54, 42, 30][e.colorList.length - 1];
      var m = e.calculateTriangleSides(f);
      var y = cc.v3(c.x + m.opposite * t.dir, c.y + 150);
      $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.remove, $9GameEnums.BundleType.Game);
      var g = 1 == a ? .2 : .17 * a;
      var v = {
        angle: 0
      };
      var b = $9MathUtil.default.getDistance(c, y) / 1200;
      var w = y.sub(e.node.position);
      var A = e.shadown.position.add(w);
      cc.tween(e.shadown).to(b, {
        position: A
      }).start();
      e.moveTo(y, b);
      var L = e.colorList.length - a;
      cc.tween(v).to(b, {
        angle: f
      }, {
        onUpdate: function () {
          e.rotateTo(v.angle);
        }
      }).call(function () {
        l();
        cc.tween(v).to(g, {
          angle: d
        }, {
          onUpdate: function () {
            e.rotateTo(v.angle);
            var o = e.calculateTriangleSides(v.angle);
            var n = cc.v3(c.x + o.opposite * t.dir, c.y + 150);
            e.node.position = n;
            e.showShuiZhu(i, e.content.angle, g, L * $9GameConst.GameConst.GridHeight);
          }
        }).call(function () {
          e.shuizhu.active = false;
          for (var t = 0; t < a; t++) {
            e.colorList.pop();
          }
          e.showWaterItems();
        }).delay(.1).call(function () {
          __awaiter(e, undefined, undefined, function () {
            var t = this;
            return __generator(this, function (e) {
              switch (e.label) {
                case 0:
                  cc.tween(v).to(b, {
                    angle: 0
                  }, {
                    onUpdate: function () {
                      t.rotateTo(v.angle);
                    }
                  }).start();
                  cc.tween(this.shadown).to(.1 + b, {
                    position: cc.v3(this.basePos.x + 30, this.basePos.y - 190)
                  }).call(function () {
                    t.shadownSp.spriteFrame = t.shadownList[0];
                  }).start();
                  return [4, this.moveBack(.1 + b)];
                case 1:
                  e.sent();
                  this.initWaterColor();
                  this.node.position = this.basePos;
                  this.node.scaleX = 1;
                  this.bottle0.scaleX = 1;
                  this.bottle1.scaleX = 1;
                  this.whs[0].parent.scaleX = 1;
                  o();
                  return [2];
              }
            });
          });
        }).start();
      }).start();
    });
  };
  _ctor.prototype.showShuiZhu = function (t, e, o, i) {
    undefined === i && (i = 0);
    this.shuizhu.angle = -e;
    if (!this.shuizhu.active) {
      this.shuizhu.children.forEach(function (e) {
        e.color = $9GameCtrl.GameCtrl.getColor(t)[1];
      });
      this.shuizhu.active = true;
      this.shuizhuBody.height = 0;
      cc.Tween.stopAllByTarget(this.shuizhuBody);
      cc.tween(this.shuizhuBody).to(.1, {
        height: 300
      }).start();
    }
  };
  _ctor.prototype.showWaterItems = function () {
    var t;
    for (var e = 0; e < 4; e++) {
      this.waters[e].active = e < this.colorList.length;
    }
    null != (t = this.layout) && t.updateLayout();
  };
  _ctor.prototype.waterIn = function (t, e, o) {
    var i = this;
    return new Promise(function (a) {
      i.stopShake();
      var s = i.colorList.length;
      for (var l = 0; l < e && i.colorList.length < 5; l++) {
        i.colorList.push(t);
      }
      i.initWaterColor();
      i.updateWaterHeight($9GameConst.GameConst.WaterMaxY[s]);
      var h = .2 * e;
      var d = {
        height: $9GameConst.GameConst.WaterMaxY[s]
      };
      var f = $9ResUtils.ResUtils.Audios.pour + "" + $9MathUtil.default.randomRangeInt(1, 5);
      cc.tween(d).delay(.1).call(function () {
        $9App.App.sound.playEffect(f, $9GameEnums.BundleType.Game, 2);
      }).to(h, {
        height: $9GameConst.GameConst.WaterMaxY[i.colorList.length]
      }, {
        onUpdate: function () {
          var e;
          if (!i.sdEff.active) {
            e = $9GameCtrl.GameCtrl.getColor(t);
            i.sdEff.color = e[1];
            i.sdEff.active = true;
          }
          i.updateWaterHeight(d.height);
        }
      }).call(function () {
        i.sdEff.active = false;
      }).delay(.1).call(function () {
        i.initWaterColor();
        i.updateWaterHeight($9GameConst.GameConst.WaterMaxY[i.colorList.length]);
        $9App.App.sound.stopEffect(f);
        o();
        a();
      }).start();
    });
  };
  _ctor.prototype.updateWaterHeight = function (t) {
    var e;
    this.waters.forEach(function (e, o) {
      e.position = cc.v3();
      var i = cc.misc.clampf(t - $9GameConst.GameConst.WaterMaxY[o], 0, 46);
      e.height = i;
      e.active = 0 < i;
    });
    null != (e = this.layout) && e.updateLayout();
  };
  _ctor.prototype.show = function () {};
  _ctor.prototype.hide = function () {
    this.clear();
    this.node.active = false;
    this.bottle0.active = false;
    this.bottle1.active = false;
    this.steel.active = false;
    this.layout.node.active = false;
    this.finish.active = false;
    this.shadown.active = false;
    $9GameCtrl.GameCtrl.bottleList.push(this);
  };
  _ctor.prototype.disappear = function () {
    var t = this;
    return new Promise(function (e) {
      var o;
      var i;
      t.bottle0.parent = t.layer0;
      t.bottle1.parent = t.layer1;
      t.steel.parent = t.content;
      t.bottle0.position = t.bot_pos0;
      t.bottle1.position = t.bot_pos1;
      cc.Tween.stopAllByTarget(t.content);
      cc.Tween.stopAllByTarget(t.finish);
      t.finish.parent = t.content;
      t.finish.position = cc.v3(0, -110);
      t.finish.active = $9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode;
      if (t.finish.active) {
        null != (o = t.gouTw) && o.start();
        null != (i = t.finishEff) && i.playEff({
          act: "animation",
          isLoop: false,
          complete: function () {}
        });
        t.cover.playEff();
      }
      cc.tween(t.content).delay(.5).call(function () {
        var e = $9GameCtrl.GameCtrl.getColor(t.colorList[0]);
        t.full.active = true;
        t.full.color = e[0];
        t.layout.node.active = true;
        t.shadown.active = $9GameEnums.GameMode.Level == $9GameCtrl.GameCtrl.mode;
      }).to(.3, {
        opacity: $9GameEnums.GameMode.Level != $9GameCtrl.GameCtrl.mode ? 0 : 255
      }).delay(.2).call(function () {
        if ($9GameEnums.GameMode.Level != $9GameCtrl.GameCtrl.mode) {
          t.clear();
          $9App.App.event.emit($9EventTypes.default.On_Bottle_Del, {
            item: t,
            wpos: t.node.convertToWorldSpaceAR(cc.v3())
          });
          t.node.active = false;
          t.bottle0.active = false;
          t.bottle1.active = false;
          t.steel.active = false;
          t.layout.node.active = true;
        }
        t.full.active = false;
        t._isFinshed = true;
        e();
      }).start();
    });
  };
  _ctor.prototype.appear = function () {
    this.content.opacity = 255;
    this.full.active = false;
    this.node.active = true;
    this.bottle0.active = true;
    this.bottle1.active = true;
    this.shadown.active = true;
  };
  _ctor.prototype.deleteColor = function (t) {
    this.colorList.splice(t, 1);
    this.initWaterColor();
    this.showWaterItems();
  };
  _ctor.prototype.setColors = function (t) {
    this.colorList = t;
    this.initWaterColor();
    this.updateWaterHeight($9GameConst.GameConst.WaterMaxY[this.colorList.length]);
    this.showWaterItems();
  };
  _ctor.prototype.getLast = function () {
    var t = -1;
    var e = 0;
    if (0 < this.colorList.length) {
      t = this.colorList[this.colorList.length - 1];
      var o = Math.min(this.darkNum, this.colorList.length - 1);
      for (var i = this.colorList.length - 1; o <= i && this.colorList[i] == t; i--) {
        e++;
      }
    }
    return {
      color: t,
      sameNum: e,
      emptyNum: 4 - this.colorList.length
    };
  };
  _ctor.prototype.onRefresh = function (t) {
    var e = this;
    return new Promise(function (o) {
      e.isRefresh || e.getLast().sameNum != e.colorList.length && (e.isRefresh = true, cc.tween(e.node).delay(.06).call(function () {
        var t;
        var o;
        if (2 == e.colorList.length) {
          t = e.colorList[0];
          o = e.colorList[1];
          e.colorList[0] = o;
          e.colorList[1] = t;
        } else {
          $9ArrayUtil.default.shuffle(e.colorList);
        }
        e.initWaterColor();
        e.showWaterItems();
      }).union().repeat(10).call(function () {
        if (t && 0 != t.length) {
          $9ArrayUtil.default.clone(t, e.colorList);
        } else {
          var i = e.colorList[e.colorList.length - 1];
          var n = -1;
          $9ArrayUtil.default.shuffle(e.colorList);
          for (var r = 0; r < e.colorList.length; r++) {
            if (e.colorList[r] != i) {
              n = e.colorList[r];
              e.colorList.splice(r, 1);
              break;
            }
          }
          e.colorList.push(n);
        }
        e.initWaterColor();
        e.showWaterItems();
        e.isRefresh = false;
        o();
      }).start());
    });
  };
  _ctor.prototype.steelFlyout = function () {
    var t = this;
    this.shadownSp.spriteFrame = this.shadownList[0];
    $9App.App.sound.playEffect($9ResUtils.ResUtils.Audios.flyout, $9GameEnums.BundleType.Game);
    cc.tween(this.steel).by(.1, {
      position: cc.v3(0, 900)
    }).call(function () {
      t.steel.active = false;
      t.steel.setPosition(t.steelPos.x, t.steelPos.y);
    }).start();
  };
  _ctor.prototype.isFull = function () {
    var t = this.getLast();
    return 0 < t.color && 4 == t.sameNum;
  };
  _ctor.prototype.isEmpty = function () {
    return 0 == this.colorList.length;
  };
  _ctor.prototype.isSteel = function () {
    return 0 < this.steelNum;
  };
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "content", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "shuizhu", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "shuizhuBody", undefined);
  __decorate([ccp_property(cc.Mask)], _ctor.prototype, "mask", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "video", undefined);
  __decorate([ccp_property([cc.Node])], _ctor.prototype, "waters", undefined);
  __decorate([ccp_property([cc.Node])], _ctor.prototype, "whs", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "bottle0", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "bottle1", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "heightLight", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "steel", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "full", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "shadown", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "finish", undefined);
  __decorate([ccp_property($9SpineEffect.default)], _ctor.prototype, "finishEff", undefined);
  __decorate([ccp_property(cc.Layout)], _ctor.prototype, "layout", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "gou", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "steelBiao", undefined);
  __decorate([ccp_property(cc.Label)], _ctor.prototype, "steelNumLab", undefined);
  __decorate([ccp_property(cc.Sprite)], _ctor.prototype, "shadownSp", undefined);
  __decorate([ccp_property([cc.SpriteFrame])], _ctor.prototype, "shadownList", undefined);
  __decorate([ccp_property($9Cover.default)], _ctor.prototype, "cover", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "effect", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "zdEff", undefined);
  __decorate([ccp_property(cc.Node)], _ctor.prototype, "sdEff", undefined);
  return __decorate([ccp_ccclass], _ctor);
}($9BaseUI.default);
exports.default = def_BottleItem;