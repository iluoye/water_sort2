var i;
var n;
var a;
var def_CourseView;
var s;
var c;
var l;
var p;
var u;
var h;
var d;
var _;
n = require("App");
h = require("BaseUI");
i = require("GameCtrl");
l = require("EventTypes");
a = require("UIHelper");
u = require("Rotate");
p = (c = cc._decorator).ccclass;
s = c.property;
d = h.default;
_ = function () {
  var t;
  (t = null !== d && d.apply(this, arguments) || this).content = null;
  t.gridLayer = null;
  t.pourLayer = null;
  t.bottleLayer0 = null;
  t.bottleLayer1 = null;
  t.bottleLayer2 = null;
  t.shadownLayer = null;
  t.finishLayer = null;
  t.lockLayer = null;
  t.mask = null;
  t.btnBack0 = null;
  t.wz01 = null;
  t.wz02 = null;
  t.guide = null;
  t.gridSp = null;
  t.lightNode = null;
  t.line = null;
  t.lights = [];
  t.guidePos = [];
  t.guideList = [0, 1, 3, 1, 0, 2, 3, 2, 0, 1, 3, 1];
  t.guideIndex = 0;
  t.ctx = null;
  t.grid_rt = new cc.RenderTexture();
  return t;
};
__extends(_, d);
_.prototype.onLoad = function () {
  for (var t = 0; t < this.lightNode.childrenCount; t++) {
    this.lights.push(this.lightNode.children[t]);
  }
};
_.prototype.onEnable = function () {
  i.GameCtrl.init({
    gridLayer: this.gridLayer,
    pourLayer: this.pourLayer,
    finishLayer: this.finishLayer,
    lockLayer: this.lockLayer,
    bottleLayer0: this.bottleLayer0,
    shadownLayer: this.shadownLayer,
    bottleLayer1: this.bottleLayer1,
    bottleLayer2: this.bottleLayer2
  });
  this.updateView();
  this.onPlayGame();
  this.initEvent();
};
_.prototype.onDisable = function () {
  i.GameCtrl.clearGame();
  n.App.event.targetOff(this);
  this.clear();
};
_.prototype.update = function (t) {
  i.GameCtrl.onUpdate(t);
};
_.prototype.updateView = function () {
  this.lights.forEach(function (t) {
    t.active = false;
  });
  this.wz01.active = true;
  this.wz02.active = false;
  this.guide.active = false;
};
_.prototype.playGame = function () {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function (t) {
      switch (t.label) {
        case 0:
          return [4, i.GameCtrl.playGame()];
        case 1:
          t.sent();
          this.line.active = false;
          return [2];
      }
    });
  });
};
_.prototype.initEvent = function () {
  n.App.event.on(l.default.On_Bottle_Collect, this.onBottleCollect, this);
  n.App.event.on(l.default.On_Bottle_Item_Click, this.onGridItemClick, this);
  n.App.event.on(l.default.On_Game_Init, this.onGameInit, this);
  n.App.event.on(l.default.On_Pour_Water_Act_End, this.onGridLayerDraw, this);
  n.App.event.on(l.default.On_Bottle_Del, this.onBottleDel, this);
  this.on(this.btnBack0, this.onBtnBack0Click, this);
};
_.prototype.onBottleCollect = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      this.lights.forEach(function (t) {
        t.active = false;
      });
      this.lightNode.position = this.gridLayer.position;
      this.lightNode.scale = this.gridLayer.scale;
      this.lights[0].position = t.pos.add(cc.v3(0, -100));
      this.lights[0].active = true;
      this.lights[0].getComponent(u.default).play_sec = 1;
      return [2];
    });
  });
};
_.prototype.onBtnBack0Click = function () {
  i.GameCtrl.gamePause();
  n.App.gui.openUI(a.UIEnum.SettingView);
};
_.prototype.onBottleDel = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    return __generator(this, function () {
      this.onGridLayerDraw();
      i.GameCtrl.onBottleDel(t);
      return [2];
    });
  });
};
_.prototype.onGridItemClick = function (t) {
  return __awaiter(this, undefined, undefined, function () {
    var e;
    var o;
    o = this;
    return __generator(this, function (n) {
      switch (n.label) {
        case 0:
          e = "item_" + this.guideList[this.guideIndex];
          if (t.node.name != e) {
            return [2];
          } else {
            return this.guideIndex += 1, this.showGuide(), this.wz01.active = false, this.wz02.active = true, [4, i.GameCtrl.onGridItemClick(t, function () {
              o.onGridLayerDraw();
            })];
          }
        case 1:
          n.sent();
          this.onGridLayerDraw();
          return [2];
      }
    });
  });
};
_.prototype.onPlayGame = function () {
  this.playGame();
};
_.prototype.onGameInit = function () {
  var t;
  t = this;
  this.guidePos.length = 0;
  for (var e = this.guideIndex = 0; e < this.gridLayer.childrenCount; e++) {
    var o;
    var i;
    o = this.gridLayer.children[e].convertToWorldSpaceAR(cc.v3());
    i = this.node.convertToNodeSpaceAR(o);
    this.guidePos.push(cc.v3(i.x + 30, i.y - 130));
  }
  this.lockLayer.active = true;
  this.scheduleOnce(function () {
    cc.Tween.stopAllByTarget(t.guide);
    t.guide.active = true;
    cc.tween(t.guide).sequence(cc.tween().to(.5, {
      scale: .9
    }), cc.tween().to(.5, {
      scale: 1.1
    })).repeatForever().start();
    t.showGuide();
    t.draw();
    t.lockLayer.active = false;
  }, .1);
};
_.prototype.onGridLayerDraw = function () {
  this.draw();
};
_.prototype.draw = function () {
  var t;
  var e;
  this.gridSp.node.active = false;
  this.gridLayer.opacity = 255;
  t = this.getRenderTexture(this.gridLayer, 4, this.grid_rt, cc.RenderTexture.DepthStencilFormat.RB_FMT_D24S8);
  (e = new cc.SpriteFrame()).setTexture(t);
  this.gridSp.spriteFrame = e;
  this.gridSp.node.position = this.gridLayer.position;
  this.gridSp.node.active = true;
  this.gridLayer.opacity = 0;
};
_.prototype.getRenderTexture = function (t, e, o, i) {
  var n;
  var a;
  var r;
  var s;
  var c;
  if (cc.isValid(t)) {
    return n = t.getBoundingBox(), a = Math.floor(n.width), r = Math.floor(n.height), i ? o.initWithSize(a, r, i) : o.initWithSize(a, r), o._premultiplyAlpha = true, (s = new cc.Node()).parent = t, (c = s.addComponent(cc.Camera)).clearFlags = cc.Camera.ClearFlags.COLOR, c.backgroundColor = cc.color(255, 255, 255, 0), c.zoomRatio = cc.winSize.height / r, c.cullingMask = e, c.targetTexture = o, c.render(t), s.destroy(), o;
  } else {
    return null;
  }
};
_.prototype.showGuide = function () {
  var t;
  var e;
  if (null != (e = this.guideList[this.guideIndex]) && (t = this.guidePos[e])) {
    this.guide.position = t;
  } else {
    this.guide.active = false;
  }
};
__decorate([s(cc.Node)], _.prototype, "content", undefined);
__decorate([s(cc.Node)], _.prototype, "gridLayer", undefined);
__decorate([s(cc.Node)], _.prototype, "pourLayer", undefined);
__decorate([s(cc.Node)], _.prototype, "bottleLayer0", undefined);
__decorate([s(cc.Node)], _.prototype, "bottleLayer1", undefined);
__decorate([s(cc.Node)], _.prototype, "bottleLayer2", undefined);
__decorate([s(cc.Node)], _.prototype, "shadownLayer", undefined);
__decorate([s(cc.Node)], _.prototype, "finishLayer", undefined);
__decorate([s(cc.Node)], _.prototype, "lockLayer", undefined);
__decorate([s(cc.Mask)], _.prototype, "mask", undefined);
__decorate([s(cc.Node)], _.prototype, "btnBack0", undefined);
__decorate([s(cc.Node)], _.prototype, "wz01", undefined);
__decorate([s(cc.Node)], _.prototype, "wz02", undefined);
__decorate([s(cc.Node)], _.prototype, "guide", undefined);
__decorate([s(cc.Sprite)], _.prototype, "gridSp", undefined);
__decorate([s(cc.Node)], _.prototype, "lightNode", undefined);
__decorate([s(cc.Node)], _.prototype, "line", undefined);
def_CourseView = __decorate([p], _);
exports.default = def_CourseView;