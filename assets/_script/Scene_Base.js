Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Res_Data = require("Res_Data");
var $9Scene_Data = require("Scene_Data");
var $9Asset_Mgr = require("Asset_Mgr");
var $9Res_Mgr = require("Res_Mgr");
var $9UI_Mgr = require("UI_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Scene_Base = function (t) {
  function _ctor() {
    var e = t.call(this) || this;
    e._sceneName = "";
    e._view = {};
    e._allNodes = [];
    e._Arr_Btn_Name = [];
    return e;
  }
  __extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    this._InitNode(this.node);
    $9Scene_Data.default.Scene_Map.set(this._sceneName, this);
  };
  _ctor.prototype._InitNode = function (t) {
    var e = 0;
    for (e = 0; e < t.childrenCount; e++) {
      this._allNodes.push(t.children[e]);
      this._view[t.children[e].name] = t.children[e];
      this._InitNode(t.children[e]);
    }
  };
  _ctor.prototype.init_Btn = function () {
    for (var t = 0; t < this._Arr_Btn_Name.length; t++) {
      this._view[this._Arr_Btn_Name[t]].on(cc.Node.EventType.TOUCH_END, this.on_Btn_Click, this);
    }
  };
  _ctor.prototype.on_Btn_Click = function () {};
  _ctor.prototype.init_Event = function () {};
  _ctor.prototype.set_Label = function (t, e) {
    if (t) {
      var n = t.getComponent(cc.Label);
      n && (n.string = e);
    }
  };
  _ctor.prototype.set_Label_Param = function (t, e) {
    var n = [];
    for (var a = 2; a < arguments.length; a++) {
      n[a - 2] = arguments[a];
    }
    if (t) {
      var o = t.getComponent(cc.Label);
      if (o) {
        for (var i = 0; i < n.length; i++) {
          e = e.replace("{" + i + "}", n[i] + "");
        }
        o.string = e;
      }
    }
  };
  _ctor.prototype.set_RichText_Param = function (t, e) {
    var n = [];
    for (var a = 2; a < arguments.length; a++) {
      n[a - 2] = arguments[a];
    }
    if (t) {
      var o = t.getComponent(cc.RichText);
      if (o) {
        for (var i = 0; i < n.length; i++) {
          e = e.replace("{" + i + "}", n[i] + "");
        }
        o.string = e;
      }
    }
  };
  _ctor.prototype._Set_Img = function (t, e, n) {
    return __awaiter(this, undefined, undefined, function () {
      var o;
      var s;
      var c;
      return __generator(this, function (r) {
        switch (r.label) {
          case 0:
            if (t) {
              return null == (o = t.getComponent(cc.Sprite)) && (cc.warn("_sprite == null"), o = t.addComponent(cc.Sprite)), n && "" != n ? [4, $9Asset_Mgr.default.Instance.Get_Res(n, $9Res_Data.default.RES_NAME.Images + "/" + e, cc.SpriteFrame)] : [3, 2];
            } else {
              return [2];
            }
          case 1:
            c = r.sent();
            s = c;
            this._Set_SpriteFrame(o, s);
            return [2];
          case 2:
            if ($9Res_Mgr.default.Instance.Is_Sub($9Res_Data.default.PATH._IMG)) {
              return c = $9Asset_Mgr.default.Instance.Get_Res($9Res_Data.default.RES_NAME.Images, e, cc.SpriteFrame), s = c, this._Set_SpriteFrame(o, s), [2];
            } else {
              if ($9Res_Mgr.default.Instance.Is_ResExist($9Res_Data.default.PATH._IMG + "_" + e)) {
                return s = $9Res_Mgr.default.Instance.Get_Img($9Res_Data.default.PATH._IMG + "_" + e), this._Set_SpriteFrame(o, s), [3, 5];
              } else {
                return [3, 3];
              }
            }
          case 3:
            cc.log("图片异步加载---------- promise 方式");
            return [4, $9Res_Mgr.default.Instance.LoadRes_Async($9Res_Data.default.PATH._IMG + "/" + e, cc.SpriteFrame)];
          case 4:
            c = r.sent();
            s = c;
            this._Set_SpriteFrame(o, s);
            r.label = 5;
          case 5:
            return [2];
        }
      });
    });
  };
  _ctor.prototype._Set_Img_FromList = function (t, e, n) {
    return __awaiter(this, undefined, undefined, function () {
      var o;
      var i;
      var s;
      return __generator(this, function (c) {
        switch (c.label) {
          case 0:
            if (null == (o = t.getComponent(cc.Sprite))) {
              return cc.warn("_sprite == null"), [2];
            } else {
              if ($9Res_Mgr.default.Instance.Is_ResExist($9Res_Data.default.PATH._IMG_LIST + "_" + e)) {
                return cc.log("图集同步加载----------"), i = $9Res_Mgr.default.Instance.Get_Img_From_List($9Res_Data.default.PATH._IMG_LIST + "_" + e, n), this._Set_SpriteFrame(o, i), [3, 3];
              } else {
                return [3, 1];
              }
            }
          case 1:
            return [4, $9Res_Mgr.default.Instance.LoadRes_Async($9Res_Data.default.PATH._IMG_LIST + "/" + e, cc.SpriteAtlas)];
          case 2:
            s = c.sent();
            i = s.getSpriteFrame(n);
            this._Set_SpriteFrame(o, i);
            c.label = 3;
          case 3:
            return [2];
        }
      });
    });
  };
  _ctor.prototype._Set_SpriteFrame = function (t, e) {
    if (e) {
      t.isValid && (t.spriteFrame = e);
    } else {
      cc.warn("_spFrame is null");
    }
  };
  _ctor.prototype._Set_Img_gray = function (t, e) {
    var n = e ? cc.Material.getBuiltinMaterial("2d-gray-sprite") : cc.Material.getBuiltinMaterial("2d-sprite");
    t.getComponent(cc.Sprite).setMaterial(0, n);
    t.opacity = e ? 100 : 255;
  };
  _ctor.prototype.add_Child = function (t, e) {
    this.remove_Child(t);
    var n = $9UI_Mgr.default.Instance.Get_UI(t, e);
    n.name = t._sceneName;
    this.node.addChild(n);
    if ("UI_Set" == t._sceneName) {
      n.scale = .1;
      n.opacity = 0;
      cc.tween(n).to(.1, {
        scale: 1,
        opacity: 255
      }).call(function () {}).start();
    }
    return n;
  };
  _ctor.prototype.remove_Child = function (t) {
    var e = this.node.getChildByName(t._sceneName);
    e && this.node.removeChild(e);
  };
  _ctor.prototype.dispose = function () {
    cc.isValid(this.node) && this.node.destroy();
  };
  _ctor.prototype.Recycle = function () {};
  _ctor.prototype.ocCallBack = function () {};
  Object.defineProperty(_ctor.prototype, "_RigidBody", {
    get: function () {
      return this.node.getComponent(cc.RigidBody);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_PhysicsBoxCollider", {
    get: function () {
      return this.node.getComponent(cc.PhysicsBoxCollider);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_BoxCollider", {
    get: function () {
      return this.node.getComponent(cc.BoxCollider);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "_CircleCollider", {
    get: function () {
      return this.node.getComponent(cc.CircleCollider);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.onCollisionEnter = function () {};
  _ctor.prototype.onCollisionStay = function () {};
  _ctor.prototype.onCollisionExit = function () {};
  _ctor.prototype.onBeginContact = function () {};
  _ctor.prototype.onEndContact = function () {};
  _ctor.prototype.onPreSolve = function () {};
  _ctor.prototype.onPostSolve = function () {};
  return __decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Scene_Base;