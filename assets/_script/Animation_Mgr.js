Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Res_Data = require("Res_Data");
var $9Asset_Mgr = require("Asset_Mgr");
var $9Res_Mgr = require("Res_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Animation_Mgr = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  var n;
  __extends(_ctor, t);
  n = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Get_Ani_Dragon = function (t, e, n, _) {
    undefined === n && (n = "");
    return __awaiter(this, undefined, undefined, function () {
      var s;
      var c;
      var r;
      var d;
      var l;
      return __generator(this, function (u) {
        switch (u.label) {
          case 0:
            if (s = t.getComponent(dragonBones.ArmatureDisplay)) {
              if (_ && "" != _) {
                return c = s, [4, $9Asset_Mgr.default.Instance.Get_Res(_, $9Res_Data.default.RES_NAME.Animations + "/" + e + "_ske", dragonBones.DragonBonesAsset)];
              } else {
                return [3, 3];
              }
            } else {
              return [3, 8];
            }
          case 1:
            c.dragonAsset = u.sent();
            r = s;
            return [4, $9Asset_Mgr.default.Instance.Get_Res(_, $9Res_Data.default.RES_NAME.Animations + "/" + e + "_tex", dragonBones.DragonBonesAtlasAsset)];
          case 2:
            r.dragonAtlasAsset = u.sent();
            return [3, 7];
          case 3:
            if ($9Res_Mgr.default.Instance.Is_Sub($9Res_Data.default.PATH._ANIMATIONS)) {
              return d = s, [4, $9Asset_Mgr.default.Instance.Get_Res($9Res_Data.default.RES_NAME.Animations, e + "_ske", dragonBones.DragonBonesAsset)];
            } else {
              return [3, 6];
            }
          case 4:
            d.dragonAsset = u.sent();
            l = s;
            return [4, $9Asset_Mgr.default.Instance.Get_Res($9Res_Data.default.RES_NAME.Animations, e + "_tex", dragonBones.DragonBonesAtlasAsset)];
          case 5:
            l.dragonAtlasAsset = u.sent();
            return [3, 7];
          case 6:
            s.dragonAsset = $9Res_Mgr.default.Instance.Get_DragonBones_Asset($9Res_Data.default.PATH._ANIMATIONS + "_" + e + "_ske");
            s.dragonAtlasAsset = $9Res_Mgr.default.Instance.Get_DragonBones_AtlasAsset($9Res_Data.default.PATH._ANIMATIONS + "_" + e + "_tex");
            u.label = 7;
          case 7:
            s.armatureName = "" == n ? "armatureName" : n;
            return [2, s];
          case 8:
            cc.warn(t + " has not dragonBones.ArmatureDisplay");
            u.label = 9;
          case 9:
            return [2];
        }
      });
    });
  };
  _ctor.prototype.Play_Ani_Dragon = function (t, e, n, a, o) {
    undefined === o && (o = 1);
    var i = t.getComponent(dragonBones.ArmatureDisplay);
    t.active = true;
    i.armatureName = "armatureName";
    n || (n = 0);
    i.timeScale = o;
    i.playAnimation(e, n);
    i.off(dragonBones.EventObject.COMPLETE);
    0 != n && i.on(dragonBones.EventObject.COMPLETE, function () {
      a && a(i);
    }, this);
  };
  _ctor.prototype.Set_Dragon_Display = function (t, e, n, a) {
    undefined === a && (a = 1);
    t.getComponent(dragonBones.ArmatureDisplay).armature().getSlot(n).displayIndex = a;
  };
  _ctor.prototype.get_Cur_Ani_Name = function (t) {
    return t.getComponent(dragonBones.ArmatureDisplay).armature().animation.lastAnimationName;
  };
  _ctor.prototype.Ani_Dragon_Stop_Frame = function (t, e, n) {
    undefined === n && (n = 0);
    t.getComponent(dragonBones.ArmatureDisplay).armature().animation.gotoAndStopByFrame(e, n);
  };
  _ctor.prototype.Play_Ani_Dragon_Stop_Frame = function (t, e, n, a, o, i) {
    var _ = this;
    undefined === o && (o = 0);
    undefined === i && (i = 1);
    this.Play_Ani_Dragon(t, e, n, function () {
      _.Ani_Dragon_Stop_Frame(t, e, o);
    }, i);
  };
  _ctor.prototype.Play_Ani_Dragon_By_Frame = function (t, e, n, a, o, i) {
    undefined === a && (a = 0);
    undefined === i && (i = 1);
    t.getComponent(dragonBones.ArmatureDisplay).armature().animation.gotoAndPlayByFrame(e, a, n);
  };
  _ctor.instance = new n();
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Animation_Mgr;