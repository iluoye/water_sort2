Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9Scene_Data = require("Scene_Data");
var $9Res_Mgr = require("Res_Mgr");
var $9UI_Mgr = require("UI_Mgr");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Scene_Mgr = function () {
  function _ctor() {}
  var e;
  e = _ctor;
  Object.defineProperty(_ctor, "Instance", {
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Show_Scene = function (t, e) {
    if (this._Cur_ShowScene) {
      this._Cur_ShowScene.dispose();
      this._Cur_ShowScene = null;
    }
    if (this._Cur_Show_Node && cc.isValid(this._Cur_Show_Node)) {
      this._Cur_Show_Node.destroy();
      this._Cur_Show_Node = null;
    }
    this._Cur_ShowScene = t;
    $9Scene_Data.default.Scene_Map[t._sceneName] = t;
    this._Cur_Show_Node = this.Add_Scene(t._sceneName, e);
  };
  _ctor.prototype.Add_Scene = function (t, e) {
    undefined === t && (t = "");
    if ("" == t) {
      cc.warn('_sceneName == ""');
      return null;
    }
    var n = cc.instantiate($9Res_Mgr.default.Instance.Get_Preb(t, e));
    if (n) {
      return this.Layer_SCENE && (this.Layer_SCENE.children.length > 0 && this.Layer_SCENE.removeAllChildren(), $9UI_Mgr.default.Instance.Remove_All_Layer_Top(), this.Layer_SCENE.addChild(n), n.position = cc.v3(0, 0)), n;
    } else {
      return null;
    }
  };
  _ctor.prototype.Show_Scene_By_Prefab = function (t, e) {
    if (this._Cur_ShowScene) {
      this._Cur_ShowScene.dispose();
      this._Cur_ShowScene = null;
    }
    if (this._Cur_Show_Node && cc.isValid(this._Cur_Show_Node)) {
      this._Cur_Show_Node.destroy();
      this._Cur_Show_Node = null;
    }
    var n = $9UI_Mgr.default.Instance.Get_UI_By_Prefab(e);
    this._Cur_ShowScene = t;
    $9Scene_Data.default.Scene_Map[t._sceneName] = t;
    this._Cur_Show_Node = n;
    if (n && this.Layer_SCENE) {
      this.Layer_SCENE.removeAllChildren();
      this.Layer_SCENE.addChild(n);
    }
  };
  _ctor.prototype.Show_Scene_Loading = function () {
    e.Instance.Show_Scene_By_Prefab($9Scene_Data.default.SCENE._Loading, this._Prefab_Scene_Loading);
  };
  Object.defineProperty(_ctor.prototype, "ROOT_NODE", {
    get: function () {
      return cc.director.getScene().getChildByName("Canvas");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Layer_SCENE", {
    get: function () {
      return cc.director.getScene().getChildByName("Canvas").getChildByName("Scene");
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Layer_TOP", {
    get: function () {
      return cc.director.getScene().getChildByName("Canvas").getChildByName("TOP");
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.Scene_Handler = function (t) {
    return $9Scene_Data.default.Scene_Map.get(t._sceneName).getComponent(t._sceneName);
  };
  Object.defineProperty(_ctor.prototype, "Scene_Start_Handler", {
    get: function () {},
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Scene_Game_Handler", {
    get: function () {},
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "Scene_Game_TanKe_Handler", {
    get: function () {},
    enumerable: false,
    configurable: true
  });
  _ctor.instance = new e();
  return e = __decorate([ccp_ccclass], _ctor);
}();
exports.default = def_Scene_Mgr;